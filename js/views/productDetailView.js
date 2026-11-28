
window.ProductDetailView = function ({
    product,
    loading,
    error,
    loadProduct,
    onBack
}) {
    return (
        <main className="detail-page">
            <button className="back-button" onClick={onBack}>
                ← Back to collection
            </button>

            {loading && (
                <p role="status">Loading guitar details...</p>
            )}

            {!loading && error && (
                <section className="state-message" role="alert">
                    <h2>We couldn't load this guitar.</h2>
                    <p>{error}</p>
                    <button onClick={loadProduct}>Try again</button>
                </section>
            )}

            {!loading && !error && !product && (
                <section className="state-message">
                    <h2>Guitar not found.</h2>
                    <p>
                        This listing may no longer exist or the link
                        may be incorrect.
                    </p>
                    <button onClick={onBack}>
                        Return to collection
                    </button>
                </section>
            )}

            {!loading && !error && product && (
                <section className="product-detail">
                    <div className="detail-image">
                        {product.image_url && (
                            <img
                                src={product.image_url}
                                alt={product.name}
                            />
                        )}
                    </div>

                    <div className="detail-information">
                        <p className="eyebrow">{product.category}</p>
                        <h1>{product.name}</h1>

                        <p className="detail-price">
                            ₱{Number(product.price).toLocaleString("en-PH")}
                        </p>

                        <p>
                            A distinctive instrument from the
                            ToneVault collection.
                        </p>

                        <div className="detail-specifications">
                            <div>
                                <span>SKU</span>
                                <strong>{product.sku}</strong>
                            </div>

                            <div>
                                <span>Category</span>
                                <strong>{product.category}</strong>
                            </div>

                            <div>
                                <span>Availability</span>
                                <strong>
                                    {product.stock > 0
                                        ? "In stock"
                                        : "Out of stock"}
                                </strong>
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
};
