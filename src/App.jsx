import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import BookCard from "./components/BookCard";
import AddBookForm from "./components/AddBookForm";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "Atomic Habits", author: "Sumatra Pal", year: 2018 },
    { id: 2, title: "Clean Code", author: "Robert C. Martin", year: 2008 }
  ]);

  const [search, setSearch] = useState("");

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  const addBook = (newBook) => {
  setBooks([...books, newBook]);
  };
  return (
   <div className="container">
  <h1>Library Management System</h1>
  <Header search={search} setSearch={setSearch} />
  <AddBookForm onAdd={addBook} />

  {filteredBooks.map((book) => (
    <BookCard key={book.id} book={book} onDelete={deleteBook} />
  ))}
</div>
  );
}

export default App;