const { enqueueForReview } = require('./review-queue');

const handlers = {
  'order.created': enqueueForReview,
};

function dispatchEvent(name, payload) {
  handlers[name](payload);
}

module.exports = { dispatchEvent };
