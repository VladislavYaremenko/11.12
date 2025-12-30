import { useState } from "react";
import type { IBook } from "../types/IBook";
import { FaThumbsUp, FaThumbsDown } from "react-icons/fa";
import "./Book.css";

interface Props {
  book: IBook;
}

const Book = ({ book }: Props) => {
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    if (!liked) setDisliked(false);
  };

  const handleDislike = () => {
    setDisliked(!disliked);
    if (!disliked) setLiked(false);
  };

  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} />

      <h3>{book.title}</h3>

      <p className="author">
        <b>Автор:</b> {book.author}
      </p>

      <p className="description">{book.description}</p>

      <p className="price">
        <b>Ціна:</b> {book.price} грн
      </p>

      <p className="isbn">
        <b>ISBN:</b> {book.isbn}
      </p>

      <div className="actions">
        <button
          onClick={handleLike}
          className={liked ? "active like" : ""}
        >
          <FaThumbsUp /> {liked ? 1 : 0}
        </button>

        <button
          onClick={handleDislike}
          className={disliked ? "active dislike" : ""}
        >
          <FaThumbsDown /> {disliked ? 1 : 0}
        </button>
      </div>
    </div>
  );
};

export default Book;
