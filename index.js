const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
const PORT = 3000;

// In-memory "database" for books
let books = {
    1: {"author": "Chinua Achebe","title": "Things Fall Apart", "reviews": {} },
    2: {"author": "Hans Christian Andersen","title": "Fairy tales", "reviews": {} },
    3: {"author": "Dante Alighieri","title": "The Divine Comedy", "reviews": {} },
    4: {"author": "Unknown","title": "The Epic Of Gilgamesh", "reviews": {} },
    5: {"author": "Unknown","title": "The Book Of Job", "reviews": {} },
    6: {"author": "Unknown","title": "One Thousand and One Nights", "reviews": {} },
    7: {"author": "Njál's Saga","title": "Njál's Saga", "reviews": {} },
    8: {"author": "Jane Austen","title": "Pride and Prejudice", "reviews": {} },
    9: {"author": "Honoré de Balzac","title": "Le Père Goriot", "reviews": {} },
    10: {"author": "Samuel Beckett","title": "Molloy, Malone Dies, The Unnamable, a trilogy", "reviews": {} }
};

// In-memory array for registered users
let users = [];

// Middleware to parse JSON request bodies
app.use(express.json());

// Task 1: GET route for fetching all books
app.get('/books', (req, res) => {
  res.send(JSON.stringify(books, null, 4));
});

// Task 2: GET route for fetching a book by ISBN
app.get('/isbn/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.json(books[isbn]);
  } else {
    res.status(404).json({message: "Book not found"});
  }
});

// Task 3: GET route for fetching books by author
app.get('/author/:author', (req, res) => {
    const author = req.params.author;
    const authorBooks = [];
    for (const key in books) {
        if (books[key].author.toLowerCase() === author.toLowerCase()) {
            authorBooks.push(books[key]);
        }
    }
    if (authorBooks.length > 0) {
        res.json(authorBooks);
    } else {
        res.status(404).json({message: "No books by that author found"});
    }
});

// Task 4: GET route for fetching books by title
app.get('/title/:title', (req, res) => {
    const title = req.params.title;
    const titleBooks = [];
    for (const key in books) {
        if (books[key].title.toLowerCase() === title.toLowerCase()) {
            titleBooks.push(books[key]);
        }
    }
    if (titleBooks.length > 0) {
        res.json(titleBooks);
    } else {
        res.status(404).json({message: "No books with that title found"});
    }
});

// Task 5: GET route for fetching reviews of a book by ISBN
app.get('/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    if (books[isbn]) {
        res.json(books[isbn].reviews);
    } else {
        res.status(404).json({message: "Book not found"});
    }
});

// Task 6: POST route for user registration
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
    }
    const userExists = users.some(user => user.username === username);
    if (userExists) {
        return res.status(409).json({ message: "Username already exists" });
    }
    users.push({ username, password });
    res.status(201).json({ message: "User registered successfully" });
});

// Task 7: POST route for user login
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
    }
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
        return res.status(401).json({ message: "Invalid username or password" });
    }
    // Generate a JWT
    const accessToken = jwt.sign({ username: user.username }, 'your_secret_key', { expiresIn: '1h' });
    res.json({ message: "Login successful", accessToken });
});

// Middleware for authenticating JWT
const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
        const token = authHeader.split(' ')[1]; // Bearer <token>
        jwt.verify(token, 'your_secret_key', (err, user) => {
            if (err) {
                return res.sendStatus(403); // Forbidden
            }
            req.user = user;
            next();
        });
    } else {
        res.sendStatus(401); // Unauthorized
    }
};

// Task 8: PUT route to add or modify a book review for the logged-in user
app.put('/review/:isbn', authMiddleware, (req, res) => {
    const isbn = req.params.isbn;
    const reviewText = req.body.review;
    const username = req.user.username; // Extracted from the token by the middleware

    if (!reviewText) {
        return res.status(400).json({ message: "Review text is required" });
    }

    if (books[isbn]) {
        books[isbn].reviews[username] = reviewText; // Add or update the review
        return res.status(200).json({ message: "Review added/updated successfully" });
    } else {
        return res.status(404).json({ message: "Book not found" });
    }
});

// Task 9: DELETE route to delete a book review for the logged-in user
app.delete('/review/:isbn', authMiddleware, (req, res) => {
    const isbn = req.params.isbn;
    const username = req.user.username;

    if (books[isbn]) {
        if (books[isbn].reviews[username]) {
            delete books[isbn].reviews[username];
            return res.status(200).json({ message: "Review deleted successfully" });
        } else {
            return res.status(404).json({ message: "Review by this user not found" });
        }
    } else {
        return res.status(404).json({ message: "Book not found" });
    }
});

// Start the server
app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
});