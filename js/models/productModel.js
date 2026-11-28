
 // MODEL: Handles product data access from Supabase

const SUPABASE_URL = window.APP_CONFIG.SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY =
    window.APP_CONFIG.SUPABASE_PUBLISHABLE_KEY;

// Retrieve products, optionally filtered by search query
async function getProducts(searchQuery = "") {
    let url = `${SUPABASE_URL}/rest/v1/products?select=*`;

    // Add a Supabase search filter when the user enters a search term
    if (searchQuery.trim()) {
        const searchTerm = encodeURIComponent(searchQuery.trim());
        url += `&name=ilike.*${searchTerm}*`;
    }

    const response = await fetch(url, {
        headers: {
            apikey: SUPABASE_PUBLISHABLE_KEY
        }
    });

    if (!response.ok) {
        throw new Error("Unable to load products. Please try again.");
    }

    return await response.json();
}

// Retrieve one product by its database ID
async function getProductById(id) {
    const response = await fetch(
        `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}&select=*`,
        {
            headers: {
                apikey: SUPABASE_PUBLISHABLE_KEY
            }
        }
    );

    if (!response.ok) {
        throw new Error("Unable to load this product. Please try again.");
    }

    const products = await response.json();

    return products.length > 0 ? products[0] : null;
}
