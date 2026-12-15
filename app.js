'use strict';

const express = require('express');
const { cartTotal } = require('./discount');

const app = express();
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    service: 'checkout-pricing-service',
    routes: ['/healthz', '/ai-sre/cart-total', '/ai-sre/cart-total?empty=1'],
  });
});

app.get('/healthz', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'checkout-pricing-service',
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

app.get('/ai-sre/cart-total', (req, res) => {
  const cart =
    req.query.empty === '1'
      ? {}
      : {
          items: [
            { sku: 'pro-seat', cents: 2500 },
            { sku: 'addon-sso', cents: 500 },
          ],
        };
  res.json({ totalCents: cartTotal(cart) });
});

const port = Number(process.env.PORT) || 3000;
const server = app.listen(port, '0.0.0.0', () => {
  console.log(`checkout-pricing-service listening on 0.0.0.0:${port}`);
});

process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 5000).unref();
});
