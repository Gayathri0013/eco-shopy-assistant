# Backend Folder Structure

This backend follows a clean e-commerce API structure with separate concerns for each layer.

## Folder structure

- `models/`
  - Stores Mongoose schema definitions and data models.
  - Each model represents a collection, such as `User`, `Product`, `Order`, or `Cart`.

- `routes/`
  - Defines Express route handlers and maps URL paths to controller actions.
  - Keeps routing logic separated from business logic and model access.

- `controllers/`
  - Contains the business logic for each route.
  - Controllers receive request data, interact with models, and return responses.
  - This makes the app easier to test and maintain.

- `middleware/`
  - Includes reusable request-processing functions.
  - Examples: error handling, 404 handling, authentication, logging, validation.

## Example flow

1. `routes` receives the incoming request.
2. `routes` delegates to a `controller`.
3. `controller` uses a `model` to query/update the database.
4. `middleware` can run before or after the route to handle validation or errors.
