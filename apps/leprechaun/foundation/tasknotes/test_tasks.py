import json
import subprocess
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).with_name("tasks.py").resolve()


class Vault(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.folder = self.root / "docs/tasknotes"
        self.call("create", "咖啡 A", body="正文\n")
        self.path = self.folder / "咖啡 A.md"

    def call(self, *args, body=None, fail=False):
        cmd = ["uv", "run", str(SCRIPT), *args]
        if body is not None:
            cmd.append("--body-stdin")
        result = subprocess.run(cmd, cwd=self.root, text=True, capture_output=True, input=body)
        if fail:
            self.assertNotEqual(result.returncode, 0)
            return result.stderr
        self.assertEqual(result.returncode, 0, result.stderr)
        return json.loads(result.stdout)


class Discovery(Vault):
    def test_relations_and_filters(self):
        parent, = self.call("list", "--query", "正文")
        self.call("create", "child", "--fields", '{"projects":["[[docs/tasknotes/咖啡 A]]"],"priority":"high"}')
        child = self.folder / "child.md"
        child.write_text(child.read_text().replace("status:", "blockedBy:\n  - uid: " + parent["id"] + "\nstatus:"))
        row, = self.call("list", "--priority", "high", "--project", "[[docs/tasknotes/咖啡 A]]")
        links = self.call("read", parent["id"])["related"]
        self.assertEqual(links["children"], [row["path"]])
        self.assertEqual(links["blocks"], [row["path"]])

    def test_blockers_round_trip_and_invalid_edits(self):
        parent, = self.call("list")
        fields = json.dumps({"blockedBy": [{"uid": parent["id"]}]})
        child = self.call("create", "child", "--fields", fields, body="驗收條件\n")
        self.assertEqual(self.call("read", child["id"])["related"]["blockers"], [parent["path"]])
        self.assertEqual(self.call("read", parent["id"])["related"]["blocks"], [child["path"]])
        original = self.path.read_bytes()
        for uid in (parent["id"], child["id"], "missing"):
            patch = json.dumps({"blockedBy": [{"uid": uid}]})
            self.call("update", parent["id"], "--fields", patch, fail=True)
            self.assertEqual(self.path.read_bytes(), original)
        self.call("update", child["id"], "--fields", '{"blockedBy":[]}')
        self.assertEqual(self.call("read", parent["id"])["related"]["blocks"], [])
        self.assertTrue(self.call("read", child["id"])["note"].endswith("驗收條件\n"))

    def test_missing_and_duplicate(self):
        self.assertIn("not found", self.call("read", "missing", fail=True))
        self.call("create", "咖啡 A", fail=True)
        sub = self.folder / "other"
        sub.mkdir()
        (sub / self.path.name).write_bytes(self.path.read_bytes())
        self.assertIn("Ambiguous", self.call("complete", "咖啡 A", fail=True))
        self.assertIn("正文", self.call("read", "docs/tasknotes/咖啡 A.md")["note"])


class Editing(Vault):
    def test_partial_update_and_body(self):
        extra = "custom: {number: 3} # keep\n"
        self.path.write_text(self.path.read_text().replace("status:", extra + "status:"))
        self.call("update", "咖啡 A", "--fields", '{"priority":"high","scheduled":"2026-12-22"}')
        self.assertTrue(self.path.read_text().endswith("正文\n"))
        self.call("update", "咖啡 A", body="新正文")
        self.assertIn(extra, self.path.read_text())
        self.assertTrue(self.path.read_text().endswith("新正文"))
        self.assertEqual(len(self.call("list", "--scheduled", "2026-12-22", "--priority", "high")), 1)

    def test_invalid_updates_leave_file_untouched(self):
        original = self.path.read_bytes()
        for patch in ('{"status":"done"}', '{"due":"bad"}', '{"id":"changed"}'):
            self.call("update", "咖啡 A", "--fields", patch, fail=True)
        self.assertEqual(original, self.path.read_bytes())
        self.call("create", "../escape", fail=True)

    def test_complete_and_reopen(self):
        self.assertEqual(self.call("complete", "咖啡 A")["status"], "done")
        done = self.path.read_text()
        self.assertIn("completedDate:", done)
        self.call("complete", "咖啡 A")
        self.assertEqual(done, self.path.read_text())
        self.call("update", "咖啡 A", "--fields", '{"status":"open"}')
        self.assertNotIn("completedDate:", self.path.read_text())


class Archiving(Vault):
    def test_links_and_visibility(self):
        self.call("update", "咖啡 A", body="[asset](images/a.png)")
        self.call("create", "child", "--fields", '{"projects":["[[docs/tasknotes/咖啡 A]]"]}')
        ref = self.root / "ref.md"
        ref.write_text("[[docs/tasknotes/咖啡 A#part|name]] [a](docs/tasknotes/咖啡%20A.md)")
        result = self.call("archive", "咖啡 A")
        self.assertEqual(result["status"], "open")
        self.assertFalse(self.path.exists())
        self.assertIn("../images/a.png", (self.root / result["path"]).read_text())
        self.assertEqual(ref.read_text().count("archive/"), 2)
        self.assertIn("archive/咖啡 A", (self.folder / "child.md").read_text())
        self.assertEqual(len(self.call("list")), 1)
        self.assertEqual(len(self.call("list", "--all")), 2)

    def test_collision(self):
        dest = self.folder / "archive" / self.path.name
        dest.parent.mkdir()
        dest.write_text("keep")
        self.call("archive", "咖啡 A", fail=True)
        self.assertEqual(dest.read_text(), "keep")
        self.assertTrue(self.path.exists())


if __name__ == "__main__":
    unittest.main()
