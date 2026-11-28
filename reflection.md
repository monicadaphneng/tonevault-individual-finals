# Individual Finals Reflection

### 1. What does Row Level Security do that hiding the key does not?

Row Level Security (RLS) controls what users can access in the database. Hiding a key only makes it less visible; it does not prevent unauthorized access if someone obtains it. Since a publishable key is designed for browser use, RLS is the actual security boundary. My project allows public product reads but does not provide public read policies for orders or order items.

### 2. Your one computed field: why does it belong in the ViewModel instead of a column in the table?

My computed value is `filteredProducts`. It depends on the search query and selected category, so it changes with user interaction. It belongs in the ViewModel because it is derived from existing data, not permanent information that needs to be stored in the database. This also keeps the View focused on presentation.

### 3. A search with no matches came back 200 with an empty array. Why is that correct?

The request succeeded, but no products matched the search. This is not a server error. The application should display an empty state explaining that no products match instead of showing an error message.

### 4. Which of the four states was hardest to build, and what did you learn?

The error state was hardest because it required handling failed requests, displaying a clear message, and providing a working Retry button. I learned that an interface should guide users when something goes wrong instead of leaving them with a blank screen.

### 5. Name the file holding each layer in your repo, and give one line each on what it does.

- **Model — `js/models/productModel.js`:** Handles Supabase requests and retrieves product data.
- **ViewModel — `js/viewmodels/`:** Manages application state, filtering, and data-loading actions.
- **View — `js/views/`:** Contains JSX components that display the Home, List, and Detail screens.

### 6. Name one thing that is worse about this build than your group's GC2 build, specifically.

This individual version has fewer features than our group's GC2 project. It focuses on browsing products and viewing details rather than offering the broader functionality of the group application. However, building it individually helped me understand the database connection and separation of responsibilities more directly.