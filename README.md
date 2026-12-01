# G.S.H Sports

A lightweight storefront prototype for G.S.H Sports, a sportswear and equipment shop in Garissa, Kenya.

## Current scope

- G.S.H Sports branding and shop information.
- Sports product categories prepared for the owner-managed catalogue.
- Product catalogue intentionally empty until genuine product details and prices are supplied.
- Browser-side cart scaffold.
- Shop collection only; no delivery workflow.
- Cash or M-Pesa payment at the shop. Full payment is required before goods are released.
- WhatsApp order-enquiry integration using a temporary configurable business number.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Browser Local Storage
- WhatsApp Click-to-Chat

## Project structure

```text
whatsapp-order-system/
├── index.html
├── css/style.css
├── js/app.js
├── images/gsh-sports-logo.jpeg
├── tests/TESTING.md
└── README.md
```

## Run locally

Open the project with a local static web server (for example, VS Code Live Server), then visit the local address shown by that server.

## WhatsApp configuration

In `js/app.js`, update `BUSINESS_WHATSAPP_NUMBER` when the permanent business number is confirmed. Use international format without a plus sign, spaces or hyphens (for example, `2547XXXXXXXX`). The current value is temporary.

## Catalogue status

The catalogue is intentionally empty. Do not add placeholder products, images, prices, sizes, colours or stock quantities as if they were real shop inventory. Add products only after the owner supplies and confirms the details.

## Fulfilment and payment

Launch fulfilment is shop collection only. Customers collect from the G.S.H Sports shop in Garissa. Payment is made at the shop by cash or M-Pesa, and full payment is required before goods are released. This frontend does not process payments.

## Important limitations

- There is no backend, database, owner login, admin catalogue, or central inventory.
- Cart data is stored in the customer's browser only.
- Orders are not saved to a server before WhatsApp opens.
- The website does not reserve stock or confirm product availability.
- The WhatsApp message is an order enquiry, not proof of a confirmed order or payment.
- No M-Pesa API integration is included.

## Testing

See [tests/TESTING.md](tests/TESTING.md). Mark tests as passed only after performing them.

## Publishing

This repository may be configured for GitHub Pages separately. This change branch does not change Pages settings and does not deploy the site.
