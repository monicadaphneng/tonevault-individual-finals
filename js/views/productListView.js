
function ProductListView({
    loading,
    error,
    searchInput,
    setSearchInput,
    submitSearch,
    selectedCategory,
    setSelectedCategory,
    filteredProducts,
    loadProducts,
    onSelectProduct
}) {
    if (loading) {
        return (
            <main className="page-container">
                <p>Loading guitars...</p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="page-container">
                <h1>We couldn't load the collection</h1>
                <p>{error}</p>
                <button onClick={() => loadProducts()}>
                    Retry
                </button>
            </main>
        );
    }

    return (
        <main className="page-container">
            <section className="collection-heading">
                <p className="eyebrow">THE TONEVAULT COLLECTION</p>
                <h1>Find Your Sound</h1>
                <p>Explore authenticated and carefully selected guitars.</p>
            </section>

            <section className="collection-controls">
                <div className="search-controls">
                    <input
                        type="search"
                        placeholder="Search guitars..."
                        value={searchInput}
                        onChange={(event) => setSearchInput(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") {
                                submitSearch();
                            }
                        }}
                        aria-label="Search guitars"
                    />

                    <button onClick={submitSearch}>
                        Search
                    </button>
                </div>

                <select
                    value={selectedCategory}
                    onChange={(event) => setSelectedCategory(event.target.value)}
                    aria-label="Filter by category"
                >
                    <option value="All">All categories</option>
                    <option value="Electric Guitar">Electric Guitar</option>
                    <option value="Semi-Hollow Guitar">Semi-Hollow Guitar</option>
                </select>
            </section>

            {filteredProducts.length === 0 ? (
                <p>No guitars found. Try another search.</p>
            ) : (
                <section className="product-grid">
                    {filteredProducts.map((product) => (
                        <button
                            className="product-card-button"
                            key={product.id}
                            onClick={() => onSelectProduct(product.id)}
                        >
                            <img
                                src={product.image_url}
                                alt={product.name}
                            />
                            <div className="product-card-content">
                                <h2>{product.name}</h2>
                                <p>{product.category}</p>
                                <p>
                                    ₱{Number(product.price).toLocaleString("en-PH")}
                                </p>
                                <span>
                                    {product.stockStatus}
                                </span>
                            </div>
                        </button>
                    ))}
                </section>
            )}
        </main>
    );
}
