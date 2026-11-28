
window.ProductListView = function ({
    products,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredProducts,
    loadProducts,
    onSelectProduct
}) {
    return (
        <main className="products-page">
            <section className="page-heading">
                <p className="eyebrow">THE TONEVAULT COLLECTION</p>
                <h1>Explore the guitars</h1>
                <p>
                    Discover instruments with character, history,
                    and their own distinctive sound.
                </p>
            </section>

            <section className="product-controls">
                <input
                    type="search"
                    placeholder="Search guitars..."
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    aria-label="Search guitars"
                />

                <select
                    value={selectedCategory}
                    onChange={(event) =>
                        setSelectedCategory(event.target.value)
                    }
                    aria-label="Filter by category"
                >
                    <option value="All">All categories</option>
                    <option value="Electric Guitar">Electric Guitar</option>
                    <option value="Semi-Hollow Guitar">
                        Semi-Hollow Guitar
                    </option>
                </select>
            </section>

            {loading && <p role="status">Loading guitars...</p>}

            {!loading && error && (
                <section className="state-message" role="alert">
                    <h2>We couldn't load the collection.</h2>
                    <p>{error}</p>
                    <button onClick={loadProducts}>Try again</button>
                </section>
            )}

            {!loading && !error && filteredProducts.length === 0 && (
                <section className="state-message">
                    <h2>No guitars found.</h2>
                    <p>
                        Try another search term or choose a different category.
                    </p>
                </section>
            )}

            {!loading && !error && filteredProducts.length > 0 && (
                <>
                    <p className="results-count">
                        {filteredProducts.length} guitars available
                    </p>

                    <section className="product-grid">
                        {filteredProducts.map((product) => (
                            <article className="product-card" key={product.id}>
                                <button
                                    className="product-card-button"
                                    onClick={() => onSelectProduct(product.id)}
                                >
                                    <img
                                        src={product.image_url}
                                        alt={product.name}
                                    />

                                    <div className="product-card-info">
                                        <p className="product-category">
                                            {product.category}
                                        </p>
                                        <h2>{product.name}</h2>
                                        <p className="product-price">
                                            ₱{Number(product.price).toLocaleString("en-PH")}
                                        </p>
                                        <span>View details →</span>
                                    </div>
                                </button>
                            </article>
                        ))}
                    </section>
                </>
            )}
        </main>
    );
};
