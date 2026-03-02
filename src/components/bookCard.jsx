function BookCard({ book, onDelete }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Year:</strong> {book.year}</p>
      <button onClick={() => onDelete(book.id)}>Remove</button>
    </div>
  );
}

export default BookCard;