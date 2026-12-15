'use strict';

function cartTotal(cart) {
  const items = Array.isArray(cart?.items) ? cart.items : [];
  return items.reduce((total, item) => total + item.cents, 0);
}

module.exports = { cartTotal };
