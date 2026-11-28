
# Predict, Then Run

## Function selected

`getProductById(id)` from `js/models/productModel.js`.

This function requests a product from Supabase using its ID. It returns the matching product object or `null` if no product is found.

## Predictions before running

| Input | Predicted output |
|---|---|
| `1` | The product object with database ID 1, if it exists. |
| `999999` | `null`, because no product is expected to have this ID. |
| `2` | The product object with database ID 2, if it exists. |

## Actual results

| Input | Actual output |
|---|---|
| `1` | Product object: TV-001, 1965 Fender Stratocaster - Olympic White, ₱485,000, stock 1. |
| `999999` | `null` — no matching product was found. |
| `2` | Product object: TV-002, 1959 Gibson Les Paul Standard - Cherry Sunburst, ₱2,850,000, stock 1. |

*Note: These actual results reflect the database values at the time of the original test. Product stock values were updated afterward as part of the final storefront setup.*

## Explanation of mismatches

There were no mismatches between my predictions and the actual function results. The two existing IDs returned their corresponding product objects, while the nonexistent ID returned `null`.

During testing, my initial Console command using `console.log()` displayed `undefined` because `console.log()` itself returns `undefined`. Using `await getProductById(999999)` confirmed that the actual function result was `null`.
