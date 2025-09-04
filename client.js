const axios = require('axios');

const API_URL = 'http://localhost:3000';

// Task 10: Get the list of all books using async-await
async function getAllBooks() {
  try {
    const response = await axios.get(`${API_URL}/books`);
    console.log("--- All Books (Task 10) ---");
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching all books:", error.message);
  }
}

// Task 11: Search by ISBN using Promises with .then()
function getBookByISBN(isbn) {
  axios.get(`${API_URL}/isbn/${isbn}`)
    .then(response => {
      console.log(`--- Book with ISBN ${isbn} (Task 11) ---`);
      console.log(response.data);
    })
    .catch(error => {
      console.error(`Error fetching book with ISBN ${isbn}:`, error.message);
    });
}

// Task 12: Search by Author using async-await
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${API_URL}/author/${author}`);
    console.log(`--- Books by ${author} (Task 12) ---`);
    console.log(response.data);
  } catch (error) {
    console.error(`Error fetching books by ${author}:`, error.message);
  }
}

// To test a function, uncomment it and comment out the others

// getAllBooks();
// getBookByISBN(1);
getBooksByAuthor("Unknown");