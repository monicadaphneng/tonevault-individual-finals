# Individual Finals Reflection

### 1. What does Row Level Security do that hiding the key does not?

Row Level Security (RLS) controls database access. Hiding a key only makes it less visible; it does not prevent unauthorized access if someone obtains it. A publishable key is designed for browser use, so RLS is the actual security boundary. My project allows public product reads but has no public read policies for orders or order items.

### 2. Your one computed field: why does it belong in the ViewModel instead of a column in the table?

My computed value is `filteredProducts`. It depends on the search query and selected category, so it changes with user interaction. It belongs in the ViewModel because it is derived from existing data, not permanent database information. This keeps the View focused on presentation.

### 3. A search with no matches came back 200 with an empty array. Why is that correct?

The request succeeded, but no products matched. This is not a server error. The application should show an empty state instead of an error message.

### 4. Which of the four states was hardest to build, and what did you learn?

The error state was hardest because it required handling failed requests, displaying a clear message, and providing a working Retry button. I learned that an interface should guide users when something goes wrong instead of leaving them with a blank screen.

### 5. Name the file holding each layer in your repo, and give one line each on what it does.

- **Model — `js/models/productModel.js`:** Handles Supabase requests and retrieves product data.
- **ViewModel — `js/viewmodels/useProductListViewModel.js` and `js/viewmodels/useProductDetailViewModel.js`:** Manage screen state, filtering, and data loading.
- **View — `js/views/homeView.js`, `js/views/productListView.js`, and `js/views/productDetailView.js`:** Display the Home, List, and Detail screens.
- **Application — `app.js`:** Coordinates navigation and connects ViewModels to Views.

### 6. Name one thing that is worse about this build than your group's GC2 build, specifically.

This individual build does not include the owner dashboard and analytics available in our group's GC2 project. It focuses on browsing products and viewing details, while the group project also supports owner-side order monitoring and business performance tracking. Building this version helped me better understand database integration and separation of responsibilities.