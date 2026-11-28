
{
const { useEffect, useState } = React;

window.useProductListViewModel = function () {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Search input is what the user is currently typing
    const [searchInput, setSearchInput] = useState("");

    // Search query is what gets sent to Supabase
    const [searchQuery, setSearchQuery] = useState("");

    const [selectedCategory, setSelectedCategory] = useState("All");

    // Load products from Supabase
    async function loadProducts(query = searchQuery) {
        setLoading(true);
        setError("");

        try {
            const data = await getProducts(query);
            setProducts(data);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    // Fetch products only when the submitted search changes
    useEffect(() => {
        loadProducts(searchQuery);
    }, [searchQuery]);

    // Submit the search when the user presses Enter or Search
    function submitSearch() {
        setSearchQuery(searchInput);
    }

    // Apply category filtering and calculate stock status
    const filteredProducts = products
        .filter(product => {
            return selectedCategory === "All" ||
                product.category === selectedCategory;
        })
        .map(product => ({
            ...product,
            stockStatus:
                product.stock === 0
                    ? "Sold out"
                    : product.stock === 1
                        ? "Low stock"
                        : "In stock"
        }));

    return {
        products,
        loading,
        error,
        searchInput,
        setSearchInput,
        searchQuery,
        setSearchQuery,
        submitSearch,
        selectedCategory,
        setSelectedCategory,
        filteredProducts,
        loadProducts
    };
};
}
