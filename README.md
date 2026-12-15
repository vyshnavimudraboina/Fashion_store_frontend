# Fashion Store Frontend

React 19 + Vite frontend using Redux Toolkit and Axios.

## Run the app

1. Start the JSON Server API in `../backend` (`npm install`, then `npm start`).
2. Copy `.env.example` to `.env` and set `VITE_API_URL=http://localhost:3000`.
3. Run `npm install` and `npm run dev` in this folder.

## API-backed pages and actions

- Home and Products: load products and categories from the API.
- Product Details: uses API-loaded product data.
- Register and Login: call the users API (demo-only authentication).
- Cart: fetch, add, update quantity, remove and clear via `/carts`.
- Wishlist: fetch, add and remove via `/wishlists`.
- Checkout and Orders: create and retrieve orders via `/orders`.
- Admin Add/Edit/Delete Product: use product POST/PUT/DELETE endpoints.
- Order Success: reloads order details from the orders API after a page refresh.

Cart and wishlist contents are stored in the backend `db.json`, scoped by account email or a guest identifier. LocalStorage is used only for session metadata and the guest identifier.

See `../backend/README.md` for API endpoints and important demo-backend security limitations.
