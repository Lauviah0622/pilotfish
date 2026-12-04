const reviewQueue = [];

function enqueueForReview(order) {
  reviewQueue.push(order.id);
}

module.exports = { enqueueForReview };
