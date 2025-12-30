import { books } from "../data/books";
import Book from "./Book";
import "./BookList.css";

const BookList = () => {
  return (
    <div className="book-list">
      {books.map((book) => (
        <Book key={book.isbn} book={book} />
      ))}
    </div>
  );
};

export default BookList;
