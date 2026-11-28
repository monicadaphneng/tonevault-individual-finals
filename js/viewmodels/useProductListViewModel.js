{
const { useEffect, useState } = React;

window.useProductListViewModel = function () {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    // Load products from the Model
    async function loadProducts() {
        setLoading(true);
        setError("");

        try {
            const data = await getProducts();
            setProducts(data);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    // Fetch products when the screen first opens
    useEffect(() => {
        loadProducts();
    }, []);

    // Single computed field: filtered products
    const filteredProducts = products.filter((product) => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return {
        products,
        loading,
        error,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        filteredProducts,
        loadProducts
    };
};
}