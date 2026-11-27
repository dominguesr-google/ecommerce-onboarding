# NovaGear — E-commerce Onboarding Storefront

Static e-commerce demo storefront designed for GitHub Pages hosting and Google Tag Manager (GTM) / Google Tag Gateway (GTG) / GA4 e-commerce onboarding.

## Included GA4 `dataLayer` Events

All events follow the GA4 recommended e-commerce schema (resetting `{ ecommerce: null }` before each push):

- `view_item_list` — on page load and category switches
- `select_item` and `view_item` — when opening a product detail modal
- `add_to_cart` and `remove_from_cart` — from catalog cards, product modal, and cart drawer
- `view_cart` — when opening the shopping cart drawer
- `begin_checkout` — when starting checkout
- `add_shipping_info` — on completing the shipping step
- `add_payment_info` and `purchase` — on completing the demo order (with generated `transaction_id`, `tax`, `shipping`, and optional `coupon` using promo code `WELCOME10`)

## Hosting on GitHub Pages

1. Commit and push these files to the `main` branch of `https://github.com/dominguesr-google/ecommerce-onboarding.git`.
2. In GitHub, open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. Paste your GTM or GTG container snippet in the `<head>` placeholder inside `index.html` when ready to test tagging.
