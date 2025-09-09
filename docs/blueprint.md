# **App Name**: ShopSphere

## Core Features:

- Product Fetch: Fetch products from the https://fakestoreapi.com/products API endpoint.
- Product Tile Generation: Generate a tile-based display of the products, including image, title, and price.
- Category Filtering: Implement basic UI controls to filter the tiles shown based on the category that the products belong to. Initially, offer only the categories returned by the external API itself.
- AI Product Suggestion: Suggest additional keywords or categories related to the shown products via an LLM tool, and offer a UI control to add these keywords/categories to the filtering.

## Style Guidelines:

- Primary color: HSL(45, 90%, 50%) - Gold (#FACC15) for a sense of value and reliability in the marketplace.
- Background color: HSL(45, 20%, 95%) - Light Beige (#F2F1E7) for a soft, neutral backdrop.
- Accent color: HSL(15, 70%, 50%) - Coral (#F2542D) to draw attention to key interactive elements.
- Body and headline font: 'Inter', a grotesque-style sans-serif with a modern look, suitable for both headlines and body text.
- Use clean, minimalist icons to represent product categories and filter options.
- Responsive grid layout for product tiles, adapting to different screen sizes.
- Subtle fade-in animations for product tiles when loading new products.