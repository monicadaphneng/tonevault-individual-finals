
window.HomeView = function ({ onBrowse }) {
    return (
        <main className="home-page">
            <section className="hero">
                <p className="eyebrow">THE TONEVAULT COLLECTION</p>

                <h1>
                    Find your sound.
                    <br />
                    Own a piece of history.
                </h1>

                <p className="hero-description">
                    Discover exceptional pre-owned and vintage guitars
                    through a marketplace built around clarity,
                    confidence, and craftsmanship.
                </p>

                <button className="primary-button" onClick={onBrowse}>
                    Explore the collection
                </button>
            </section>

            <section className="home-intro">
                <p className="eyebrow">WHY TONEVAULT</p>
                <h2>Buy with greater confidence.</h2>
                <p>
                    Explore detailed guitar listings with clear pricing,
                    condition information, and a more transparent
                    buying experience.
                </p>
            </section>
        </main>
    );
};
