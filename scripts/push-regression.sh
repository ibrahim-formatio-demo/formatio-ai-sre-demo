#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

if ! grep -q "Array.isArray(cart?.items)" discount.js; then
  echo "Regression commit is already applied in discount.js."
  exit 0
fi

cat > discount.js <<'EOF'
'use strict';

function cartTotal(cart) {
  return cart.items.reduce((total, item) => total + item.cents, 0);
}

module.exports = { cartTotal };
EOF

git add discount.js
git commit -m "refactor: simplify cartTotal reducer"
git push origin main

echo ""
echo "Pushed regression commit to origin/main."
echo "Next: deploy this commit on Formatio, then run:"
echo "  curl -i https://<your-app-domain>/ai-sre/cart-total?empty=1"
