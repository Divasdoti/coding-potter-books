import React from 'react';
import { publicationYear } from '../books.js';

export default function BookList({ books, onSelect }) {
  return <ul className="book-list" aria-label="Livros encontrados">
    {books.map(book => <li key={book.index ?? book.title}>
      <button className="book-row" onClick={() => onSelect(book)}>
        <span>{book.title}</span>
        <span className="year">{publicationYear(book.releaseDate)}</span>
      </button>
    </li>)}
  </ul>;
}
