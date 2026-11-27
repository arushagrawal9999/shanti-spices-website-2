# Shanti Spices — Premium Achaar Masala Website

A responsive, single-page product and brand website for Shanti Spices, established in Jabalpur in 1972.

## Project files

- `index.html` — page content and structure
- `styles.css` — minimalist visual design, responsive layouts, transitions and motion styling
- `script.js` — hero entrance, GSAP/ScrollTrigger motion, scroll-reactive gradient layers, navigation state, magnetic controls, ingredient selector, recipe tabs, product selector and WhatsApp enquiry form
- `assets/shanti-logo.png` — original Shanti logo supplied by the business
- `assets/achaar-masala-front.webp` — original front product photograph supplied by the business
- `assets/achaar-masala-back.webp` — original back-of-pack photograph supplied by the business

Only the supplied logo and product photographs are used. No fabricated shop, manufacturing or lifestyle photographs are included.

## Product variants

All three product variants use the same supplied product photograph, as requested:

- 100g — MRP ₹32
- 200g — MRP ₹60
- 500g — MRP ₹130

The product enquiry link updates with the selected size and MRP.

## Interactive content

- Ingredient selector displays the ingredient names appearing on the product label.
- Preparation tabs organise the label's mango, lemon and other-pickle notes. The mango instructions reflect the amounts printed on the back of the pack.
- Wholesale form validates the required fields and opens WhatsApp with an enquiry message. It does not store or transmit form data to a website server.
- WhatsApp enquiries use +91 9630258055.

## Motion and accessibility

GSAP and ScrollTrigger are loaded from a CDN. If they are unavailable, a JavaScript fallback keeps page content visible and the basic interactions usable. Reduced-motion preferences are respected. Magnetic controls and cursor aura are limited to fine-pointer devices.

## Preview locally without installing an editor

You can preview the site by opening `index.html` in a modern browser. For best results, use a local static web server or upload the files to a GitHub repository and enable GitHub Pages.

## Publish on GitHub Pages

1. Create a new public repository, for example `shanti-spices-premium`.
2. Upload the contents of this folder to the repository root. Do not upload the containing folder as a nested directory.
3. In repository Settings → Pages, choose `Deploy from a branch`.
4. Select branch `main` and folder `/(root)`, then Save.
5. Wait for the Pages deployment to complete and open the published URL.

## Business contact details used on the website

- WhatsApp: +91 9630258055
- Email: shantispicesjabalpur@gmail.com
- Phone: 0761 401 2713
- Address: Shahi Naka, Gada, Jabalpur, Madhya Pradesh, India
