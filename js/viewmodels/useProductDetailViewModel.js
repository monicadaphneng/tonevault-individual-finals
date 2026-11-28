
{
const { useEffect, useState } = React;

window.useProductDetailViewModel = function (productId) {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load one product from Supabase
    async function loadProduct() {
        setLoading(true);
        setError("");

        try {
            const data = await getProductById(productId);

            // Calculate stock status using a numeric stock value
            if (data) {
                const stockCount = Number(data.stock);

                data.stockStatus =
                    stockCount === 0
                        ? "Sold out"
                        : stockCount === 1
                            ? "Low stock"
                            : "In stock";
            }

            setProduct(data);
        } catch (err) {
            setError(err.message || "Unable to load this guitar.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (productId === null || productId === undefined) {
            setProduct(null);
            setLoading(false);
            return;
        }

        loadProduct();
    }, [productId]);

    return {
        product,
        loading,
        error,
        loadProduct
    };
};
}
