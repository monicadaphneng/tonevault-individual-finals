# ToneVault — Individual Finals

**Authenticated Guitars. Standardized Grading. Risk-Free Deals.**

ToneVault is a premium pre-owned and vintage guitar storefront designed to help collectors, musicians, and guitar enthusiasts discover instruments with clearer product information.

## Features

- Home screen introducing ToneVault and its value proposition.
- Product listing screen displaying products retrieved from Supabase.
- Search and category filtering.
- Individual product detail screen.
- Loading, empty, error, and ready states for data retrieval.
- Responsive layout for desktop and mobile screens.

## Technology

- React 18 using the CDN
- JSX compiled using Babel Standalone
- JavaScript
- HTML and CSS
- Supabase PostgreSQL and REST API
- Git and GitHub

## Architecture

The application follows the Model-View-ViewModel (MVVM) pattern:

- **Model:** `js/models/productModel.js` handles Supabase product requests.
- **ViewModel:** `js/viewmodels/` manages screen state, filtering, and data-loading actions.
- **View:** `js/views/` contains the JSX presentation components.
- **Application:** `app.js` coordinates navigation and renders the screens.

## Setup

1. Clone this repository.
2. Create your local `config.js` using `config.example.js` as a guide.
3. Add your Supabase project URL and publishable key to `config.js`.
4. Start a local HTTP server from the project directory:

   ```bash
   python3 -m http.server 3000
   ```

5. Open `http://localhost:3000` in your browser.

Do not commit `config.js` or any secret credentials.

## Database

The database scripts are located in `db/`:

- `schema.sql` defines the database tables and security policies.
- `seed.sql` inserts or updates the eight sample guitar products.

The storefront reads product records from Supabase. Order and order-item tables are included in the database schema but are not used for checkout in this prototype.

## Image Credits and Disclaimer

Product photographs are reference images used for an academic prototype. They do not necessarily depict the exact fictional vintage listings. Image rights remain with their respective owners. No license, endorsement, or authentication claim is implied.

## Project Purpose

This project demonstrates a three-screen storefront, database integration, frontend state handling, and separation of responsibilities through MVVM architecture.