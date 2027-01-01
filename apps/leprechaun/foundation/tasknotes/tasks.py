# /// script
# requires-python = ">=3.11"
# dependencies = ["pyyaml>=6,<7"]
# ///
"""TaskNotes operations, run from the vault root."""
import argparse
import json
import os
import re
import sys
import tempfile
import uuid
from datetime import datetime
from pathlib import Path
from urllib.parse import quote, unquote
from zoneinfo import ZoneInfo

import yaml

ROOT = Path.cwd()
CONFIG = ROOT / ".obsidian/plugins/tasknotes/data.json"

def load_settings():
    manifest = ROOT / "leprechaun.yaml"
    project = yaml.load(manifest.read_text(), Loader=yaml.BaseLoader) if manifest.exists() else {}
    if project is not None and not isinstance(project, dict):
        raise ValueError("Expected a mapping in leprechaun.yaml")
    paths = (project or {}).get("taskNotes", {})
    if not isinstance(paths, dict) or any(key not in ("tasksFolder", "archiveFolder")
                                          or not isinstance(value, str) for key, value in paths.items()):
        raise ValueError("Expected taskNotes.tasksFolder and/or taskNotes.archiveFolder")
    plugin = json.loads(CONFIG.read_text()) if CONFIG.exists() else {}
    if not isinstance(plugin, dict):
        raise ValueError("Expected a mapping in TaskNotes settings")
    for key, value in paths.items():
        if key in plugin and plugin[key] != value:
            raise ValueError(f"Conflicting {key} in leprechaun.yaml and TaskNotes settings")
    if "tasksFolder" in paths and "archiveFolder" not in paths and "archiveFolder" not in plugin:
        paths["archiveFolder"] = str(Path(paths["tasksFolder"]) / "archive")
    return {**paths, **plugin}


try:
    settings = load_settings()
except (ValueError, TypeError, OSError, yaml.YAMLError) as error:
    sys.exit(str(error))
TAG = settings.get("taskTag", "task")
ARCHIVED = settings.get("fieldMapping", {}).get("archiveTag", "archived")
STATUS = ("none", "open", "in-progress", "done")
PRIORITY = ("none", "low", "normal", "high")


def local(path):
    path = Path(path)
    if not path.parts or path.is_absolute() or ".." in path.parts or (ROOT / path).resolve() != ROOT / path:
        raise ValueError(f"Unsafe vault path: {path}")
    return path


def load(path):
    return path.read_bytes().decode("utf-8")


class Note:
    def __init__(self, path):
        self.path = local(path)
        self.raw = load(path)
        self.fields = {}
        match = re.match(r"\A---\r?\n(.*?)^---[ \t]*(?:\r?\n|$)", self.raw, re.M | re.S)
        if not match:
            return
        header = match[1]
        self.body = self.raw[match.end():]
        self.nl = "\r\n" if self.raw.startswith("---\r") else "\n"
        self.lines = header.splitlines(keepends=True)
        self.nodes = {}
        tree = yaml.compose(header, Loader=yaml.BaseLoader)
        if not isinstance(tree, yaml.MappingNode):
            return
        self.fields = yaml.load(header, Loader=yaml.BaseLoader)
        for key, value in tree.value:
            if key.value in self.nodes:
                raise ValueError(f"Duplicate key in {path}: {key.value}")
            self.nodes[key.value] = (key, value)
        self.flow = tree.flow_style

    @property
    def tags(self):
        tags = self.fields.get("tags", [])
        return tags if isinstance(tags, list) else tags.split()

    @property
    def archived(self):
        return ARCHIVED in self.tags or archive in self.path.parents

    def summary(self):
        return dict(path=str(self.path), archived=self.archived, **{
            k: self.fields[k] for k in ("id", "title", "status", "priority", "scheduled", "due", "projects")
            if k in self.fields})

    def render(self, changes, body=None):
        # Replace only requested key ranges. Unknown YAML, comments and body stay verbatim.
        if self.flow:
            raise ValueError("Expected block-style frontmatter")
        lines = self.lines.copy()
        for name, value in changes.items():
            entry = "" if value is None else yaml.safe_dump(
                {name: value}, allow_unicode=True, sort_keys=False, line_break=self.nl)
            if name not in self.nodes:
                lines.append(entry)
                continue
            key, node = self.nodes[name]
            start = key.start_mark.line
            end = node.end_mark.line + int(node.end_mark.column > 0)
            if key.start_mark.column or end <= start or node.start_mark.index < key.end_mark.index:
                raise ValueError(f"Unsupported YAML for {name}")
            while end > start + 1 and (not lines[end-1].strip() or lines[end-1].lstrip().startswith("#")):
                end -= 1
            lines[start:end] = [entry] + [""] * (end - start - 1)
        fence = "---" + self.nl
        return fence + "".join(lines) + fence + (self.body if body is None else body)


def select(notes, target):
    for matches in ([n for n in notes if str(n.path) == target or n.fields.get("id") == target],
                    [n for n in notes if target in (n.path.stem, n.fields.get("title"))]):
        if len(matches) == 1:
            return matches[0]
        if matches:
            raise ValueError("Ambiguous task: " + ", ".join(str(n.path) for n in matches))
    raise ValueError(f"Task not found: {target}")


def related(task, notes):
    def children(parent, child):
        return any(link.split("|")[0].removeprefix("[[").removesuffix("]]").removesuffix(".md")
                   in (parent.path.stem, str(parent.path.with_suffix("")))
                   for link in child.fields.get("projects", []))

    def blocks(parent, child):
        return any(parent.fields.get("id") and dep.get("uid") == parent.fields["id"]
                   for dep in child.fields.get("blockedBy", []))

    return {key: [str(n.path) for n in notes if predicate(n)] for key, predicate in {
        "children": lambda n: children(task, n), "parents": lambda n: children(n, task),
        "blocks": lambda n: blocks(task, n), "blockers": lambda n: blocks(n, task)
    }.items()}


def replace(path, data):
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as tmp:
        tmp.write(data.encode())
    temp = Path(tmp.name)
    try:
        temp.chmod(path.stat().st_mode)
        temp.replace(path)
    finally:
        temp.unlink(missing_ok=True)


def create(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("xb") as stream:
        stream.write(data.encode())


def validate_blockers(blockers, notes, target):
    if not isinstance(blockers, list) or any(
        not isinstance(dep, dict) or dep.keys() != {"uid"}
        or not isinstance(dep["uid"], str) or not dep["uid"].strip()
        for dep in blockers
    ):
        raise ValueError("blockedBy requires an array of {uid: task ID}")
    ids = [dep["uid"] for dep in blockers]
    if len(ids) != len(set(ids)):
        raise ValueError("Duplicate blocker")
    pending = list(ids)
    visited = set()
    while pending:
        uid = pending.pop()
        if uid == target:
            raise ValueError("Circular dependency")
        if uid in visited:
            continue
        visited.add(uid)
        matches = [note for note in notes if note.fields.get("id") == uid]
        if len(matches) != 1 or matches[0].archived:
            raise ValueError(f"Missing, ambiguous or archived blocker: {uid}")
        pending.extend(dep["uid"] for dep in matches[0].fields.get("blockedBy", []))


def patch(args, now, notes, target=None):
    fields = json.loads(args.fields)
    allowed = {"priority", "status", "scheduled", "due", "projects", "contexts", "timeEstimate", "tags", "blockedBy"}
    if not isinstance(fields, dict) or fields.keys() - allowed:
        raise ValueError(f"Supported fields: {sorted(allowed)}")
    if args.action == "create":
        fields.setdefault("status", settings.get("defaultTaskStatus", "open"))
        fields.setdefault("priority", settings.get("defaultTaskPriority", "normal"))
        fields.setdefault("tags", [TAG])
        fields.update(id=str(uuid.uuid4()), dateCreated=now)
    if fields.get("status", "open") not in STATUS[:-1] or fields.get("priority", "normal") not in PRIORITY:
        raise ValueError("Invalid priority or status. Use complete for done.")
    for key in ("due", "scheduled"):
        if fields.get(key) is not None:
            datetime.fromisoformat(fields[key])
    for key in ("projects", "contexts", "tags"):
        items = fields.get(key)
        if items is not None and (not isinstance(items, list) or not all(isinstance(i, str) for i in items)):
            raise ValueError(f"{key} requires an array of strings")
    if "tags" in fields and (TAG not in (fields["tags"] or []) or ARCHIVED in fields["tags"]):
        raise ValueError("Keep the task tag. Use archive for archiving.")
    if "blockedBy" in fields:
        validate_blockers(fields["blockedBy"], notes, target)
    estimate = fields.get("timeEstimate")
    if estimate is not None and (type(estimate) is not int or estimate < 0):
        raise ValueError("Expected non-negative minutes")
    return fields


def relink(text, source, dest, old, new):
    def rewrite(match):
        if match["wiki"]:
            target = match["wiki"]
            if target.removesuffix(".md") == str(old.with_suffix("")):
                return "[[" + str(new if target.endswith(".md") else new.with_suffix(""))
        elif match["md"]:
            target = unquote(match["md"])
            if ":" in target or target.startswith("/"):
                return match[0]
            resolved = Path(os.path.normpath(source.parent / target))
            if resolved == old:
                resolved = new
            elif source == dest:
                return match[0]
            return "](" + quote(os.path.relpath(resolved, dest.parent))
        return match[0]

    return re.sub(r"(?ms)^ *(\x60{3,}|~{3,}).*?^ *\1 *$|\x60[^\x60\n]*\x60|"
                  r"\[\[(?P<wiki>[^\]|#\n]+)(?=[|#]|\]\])|\]\((?P<md>[^#()\s]+)(?=[#)])", rewrite, text)


def markdown_files():
    for base, folders, files in os.walk("."):
        folders[:] = [name for name in folders if not name.startswith(".")
                      and name not in ("node_modules", "_mdbase", "build")]
        for name in files:
            path = Path(base) / name
            if name.endswith(".md") and not name.startswith(".") and not path.is_symlink():
                yield path


def move(note, target, data):
    edits = {}
    for path in markdown_files():
        if path == note.path:
            continue
        raw = load(local(path))
        new = relink(raw, path, path, note.path, target)
        if new != raw:
            edits[path] = (raw, new)
    create(target, relink(data, note.path, target, note.path, target))
    applied = []
    try:
        for path, (old, new) in edits.items():
            if load(path) != old:
                raise ValueError(f"Concurrent edit: {path}")
            replace(path, new)
            applied.append(path)
        if load(note.path) != note.raw:
            raise ValueError("Task changed while archiving")
        note.path.unlink()
    except Exception:
        for path in applied:
            replace(path, edits[path][0])
        target.unlink()
        raise
    return list(map(str, edits))


def main():
    global archive
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="action", required=True)
    commands.add_parser("status")
    for name in ("list", "read", "create", "update", "complete", "archive"):
        command = commands.add_parser(name)
        if name == "list":
            command.add_argument("--all", action="store_true")
            command.add_argument("--query", default="")
            for key in ("status", "priority", "scheduled", "due", "project"):
                command.add_argument("--" + key)
        else:
            command.add_argument("target")
        if name in ("create", "update"):
            command.add_argument("--fields", default="{}")
            command.add_argument("--body-stdin", action="store_true")
    args = parser.parse_args()
    folder = local(settings.get("tasksFolder", "docs/tasknotes"))
    archive = local(settings.get("archiveFolder", "docs/tasknotes/archive"))
    if settings.get("taskIdentificationMethod", "tag") != "tag" or any(
        k != v for k, v in settings.get("fieldMapping", {}).items()
        if k in {"id", "title", "status", "priority", "projects", "scheduled", "due", "contexts",
                 "dateCreated", "dateModified", "completedDate", "timeEstimate", "blockedBy", "recurrence"}
    ):
        raise ValueError("Expected tag identification and standard TaskNotes field names")
    paths = sorted(set(folder.rglob("*.md")) | set(archive.rglob("*.md")))
    notes = [n for n in map(Note, paths) if TAG in n.tags]
    if args.action == "status":
        return {"folder": str(folder), "archive": str(archive), "count": len(notes)}
    if args.action == "list":
        return [n.summary() for n in notes if (args.all or not n.archived)
                and args.query.casefold() in (str(n.path) + "\n" + n.raw).casefold()
                and all(not getattr(args, k) or n.fields.get(k) == getattr(args, k)
                        for k in ("priority", "status", "due", "scheduled"))
                and (not args.project or args.project in n.fields.get("projects", []))]
    now = datetime.now(ZoneInfo(settings.get("timeZone", "UTC"))).isoformat(timespec="milliseconds")
    body = sys.stdin.read() if getattr(args, "body_stdin", False) else None
    if args.action == "create":
        if not args.target.strip() or re.search(r'[\\/:*?"<>|#\[\]\r\n]', args.target) or args.target.startswith("."):
            raise ValueError("Expected a plain note title")
        path = local(folder / (args.target + ".md"))
        fields = patch(args, now, notes)
        fields["dateModified"] = now
        header = yaml.safe_dump({k: v for k, v in fields.items() if v is not None},
                                allow_unicode=True, sort_keys=False)
        create(path, "---\n" + header + "---\n" + (body or ""))
        return Note(path).summary()
    note = select(notes, args.target)
    if args.action == "read":
        return dict(note=note.raw, path=str(note.path), related=related(note, notes))
    if args.action == "archive" and note.archived:
        return note.summary()
    if note.archived:
        raise ValueError("Archived task is read-only")
    if args.action == "archive":
        fields = {"tags": note.tags + [ARCHIVED]}
    elif args.action == "complete":
        if note.fields.get("recurrence") or note.fields.get("recurrence_parent"):
            raise ValueError("Use TaskNotes for recurring tasks")
        if note.fields.get("status") == "done":
            return note.summary()
        fields = dict(status="done", completedDate=now[:10])
    else:
        fields = patch(args, now, notes, note.fields.get("id"))
        if not fields and body is None:
            raise ValueError("Specify fields or body")
        if "status" in fields and note.fields.get("status") == "done":
            fields["completedDate"] = None
    fields["dateModified"] = now
    data = note.render(fields, body)
    if args.action == "archive" and settings.get("moveArchivedTasks", True):
        target = local(archive / note.path.name)
        links = move(note, target, data)
        return dict(Note(target).summary(), updatedLinks=links)
    if load(note.path) != note.raw:
        raise ValueError("Concurrent edit")
    replace(note.path, data)
    return Note(note.path).summary()


if __name__ == "__main__":
    try:
        print(json.dumps(main(), ensure_ascii=False, indent=2))
    except (ValueError, TypeError, OSError, yaml.YAMLError) as error:
        sys.exit(str(error))
