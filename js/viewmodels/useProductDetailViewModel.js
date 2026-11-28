{
const { useEffect, useState } = React;

window.useProductDetailViewModel = function (productId) {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadProduct() {
        setLoading(true);
        setError("");

        try {
            const data = await getProductById(productId);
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