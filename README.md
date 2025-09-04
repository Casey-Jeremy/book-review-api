# Book Review API

This project is a fully functional RESTful API for a book review application, built with Node.js and Express.js. It provides endpoints for public users to browse books and for registered users to log in, post, and delete reviews using JSON Web Token (JWT) authentication.

The project also includes a separate Node.js client script that demonstrates how to interact with the API programmatically using both async/await and traditional Promises.

## Key Features

- **Public Endpoints:**
  - Get a list of all books.
  - Search for books by ISBN, author, or title.
  - View reviews for a specific book.

- **Authenticated Endpoints:**
  - User registration and login system.
  - Secure, token-based authentication using JWT.
  - Authenticated users can add, modify, or delete their own book reviews.
