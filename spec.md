# Lumière Fashion

## Current State
Backend exists with products, cart, orders, reviews, categories (dresses, tops, hoodies, streetwear, casual), and authorization. No frontend exists.

## Requested Changes (Diff)

### Add
- Full frontend for a luxury men's & women's fashion ecommerce site
- Hero banner: "Modern Style for Men & Women" tagline with male/female model imagery
- 6 category sections: Women's Dresses, Women's Tops, Men's Hoodies, Men's Streetwear, Matching Sets, Accessories
- Pages: Home, Shop, Men, Women, About, Contact, Cart
- Product cards with image, name, price, New/Best Seller badge, Add to Cart button
- Featured collections on homepage
- Mobile-friendly design

### Modify
- Backend categories to include `sets` and `accessories` for new category needs (frontend-only workaround using existing categories + local data)

### Remove
- Nothing

## Implementation Plan
1. Generate product data in frontend (using existing backend categories mapped to 6 visual categories)
2. Build homepage with hero, featured collections, category grid
3. Build Shop, Men, Women pages with product grids and category filters
4. Build Cart page synced with backend cart
5. Build About and Contact pages
6. Neutral color palette: white, beige (#F5F0E8), black — minimal luxury aesthetic
7. Typography: elegant serif display + clean sans-serif body
8. Mobile-responsive layout throughout
