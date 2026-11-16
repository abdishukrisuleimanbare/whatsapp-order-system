
# WhatsApp Order System

A responsive online storefront that allows customers to browse products, manage a shopping cart, enter delivery details and submit orders through WhatsApp.

## Project Overview

The WhatsApp Order System is a lightweight e-commerce website built using HTML, CSS and JavaScript.

It is designed for small businesses that want a simple way for customers to select products and communicate their orders through WhatsApp.

## Features

- Product catalogue
- Product photographs
- Product search
- Category filtering
- Shopping cart
- Quantity management
- Automatic cart total calculation
- Local Storage cart persistence
- Customer checkout form
- Kenyan mobile number validation
- WhatsApp Click-to-Chat integration
- Responsive design

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser Local Storage
- WhatsApp Click-to-Chat
- Git and GitHub
- GitHub Pages

## Project Structure

```text
whatsapp-order-system/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── images/
├── tests/
│   └── TESTING.md
├── README.md
└── .gitignore
```

## How to Run Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server.
4. Browse the products.
5. Add products to the cart.
6. Complete the checkout form.
7. Test the WhatsApp order integration.

## WhatsApp Configuration

The business must configure its WhatsApp number in `js/app.js`.

Use the international number format without a plus sign, spaces or hyphens.

Example format: `2547XXXXXXXX`.

## Testing

Manual testing is documented in:

`tests/TESTING.md`

Only verified test results should be marked as passed.

## Deployment

This project can be published using GitHub Pages.

## Current Project Limitations

- No backend database.
- Cart data is stored locally in the browser.
- Orders are submitted through WhatsApp.
- No integrated online payment gateway.
- No central inventory management system.

## Future Improvements

- Business administration dashboard
- Database integration
- Order management
- Inventory management
- M-Pesa integration
- Sales reports

## Author

Developed as a practical web development project.
