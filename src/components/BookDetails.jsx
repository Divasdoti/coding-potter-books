import React, { useEffect, useRef, useState } from 'react';
import { publicationYear } from '../books.js';

export default function BookDetails({ book, onClose }) {
  const dialog = useRef(null);
  const [coverFailed, setCoverFailed] = useState(false);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => { if (element.open) element.close(); };
  }, []);

  return <dialog ref={dialog} onClose={onClose} aria-labelledby="book-title">
    <div className="dialog-actions">
      <span className="eyebrow">Ficha do livro</span>
      <button className="close" onClick={() => dialog.current.close()} autoFocus>Fechar <span aria-hidden="true">×</span></button>
    </div>
    <div className="detail-grid">
      <div className="cover">{book.cover && !coverFailed
        ? <img src={book.cover} alt={`Capa de ${book.title}`} onError={() => setCoverFailed(true)} />
        : <span>Capa indisponível</span>}</div>
      <div>
        <h2 id="book-title">{book.title}</h2>
        <dl><div><dt>Publicação</dt><dd>{publicationYear(book.releaseDate)}</dd></div>
          {book.pages != null && <div><dt>Páginas</dt><dd>{book.pages}</dd></div>}
        </dl>
        <h3>Sinopse</h3>
        <p>{book.description || 'Sinopse indisponível.'}</p>
      </div>
    </div>
  </dialog>;
}
