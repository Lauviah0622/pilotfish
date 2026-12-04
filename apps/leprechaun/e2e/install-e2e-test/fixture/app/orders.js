const { dispatchEvent } = require('./event-bindings');

function createOrder(order) {
  dispatchEvent('order.created', order);
  return order;
}

module.exports = { createOrder };
