
const { useState } = React;

function App() {
    const [currentScreen, setCurrentScreen] = useState("home");
    const [selectedProductId, setSelectedProductId] = useState(null);

    // Connect to both ViewModels
    const listViewModel = window.useProductListViewModel();
    const detailViewModel =
        window.useProductDetailViewModel(selectedProductId);

    function openProduct(id) {
        setSelectedProductId(id);
        setCurrentScreen("detail");
    }

    function goToBrowse() {
        setCurrentScreen("browse");
    }

    function goHome() {
        setCurrentScreen("home");
        setSelectedProductId(null);
    }

    return (
        <div className="app">
            <header className="site-header">
                <button className="brand" onClick={goHome}>
                    TONEVAULT
                </button>

                <nav aria-label="Main navigation">
                    <button onClick={goHome}>Home</button>
                    <button onClick={goToBrowse}>Browse</button>
                </nav>
            </header>

            {currentScreen === "home" && (
                <HomeView onBrowse={goToBrowse} />
            )}

            {currentScreen === "browse" && (
                <ProductListView
                    {...listViewModel}
                    onSelectProduct={openProduct}
                />
            )}

            {currentScreen === "detail" && (
                <ProductDetailView
                    {...detailViewModel}
                    onBack={goToBrowse}
                />
            )}

            <footer className="site-footer">
                <p>© 2026 ToneVault. Find your sound.</p>
            </footer>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
