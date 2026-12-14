# ShopKart — React starter prototype

## Run locally
1. Install Node.js (LTS): https://nodejs.org/
2. Extract this ZIP.
3. Open a terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Build
```bash
npm run build
```
The production static files are generated in `dist/`.

## Important limitations
This is a front-end demonstration, not a production e-commerce system:
- Orders, cart, customer details and settings are stored only in the current browser's localStorage.
- There is no real customer authentication, owner-only admin access, shared database, SMS OTP, payment gateway, payment verification, shipping integration, email/SMS notifications, or refund processing.
- Checkout creates a clearly-labelled demo order and does not collect money.
- The Admin panel is not secured. Do not put real customer data or use it to operate a real store.
- The gallery and camera controls only select an image; product image recognition is not included.
- Voice search depends on browser support and microphone permission.

Before accepting real orders or payments, implement a trusted backend and database, server-side role-based access control, verified SMS OTP, gateway checkout + signed webhook verification, HTTPS, privacy/terms/return policies, backups, and test the complete flow. Never place payment secret keys in frontend code.

For public commercial deployment, check the hosting provider's current plan terms. Free hosting does not mean payment processing is free.
