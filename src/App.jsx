import React, { useState } from 'react';
import { fetchBooks } from './books.js';
import BookDetails from './components/BookDetails.jsx';
import BookList from './components/BookList.jsx';
import CatalogHeader from './components/CatalogHeader.jsx';

export default function App() {
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState('idle');
  const [selected, setSelected] = useState(null);

  async function search() {
    setStatus('loading');
    try {
      setBooks(await fetchBooks());
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }

  const captions = {
    idle: 'Busque os livros para abrir o acervo.',
    loading: 'Buscando livros...',
    ready: books.length ? `${books.length} ${books.length === 1 ? 'livro disponível' : 'livros disponíveis'}` : 'Nenhum livro encontrado.',
    error: 'Não foi possível buscar os livros. Clique em Buscar Livros para tentar novamente.'
  };

  return <>
    <CatalogHeader />
    <main>
      <section aria-labelledby="collection-heading">
        <div className="toolbar">
          <div><h2 id="collection-heading">O acervo</h2>
            <p className={status === 'error' ? 'error' : 'caption'} role="status">{captions[status]}</p>
          </div>
          <button className="search" onClick={search} disabled={status === 'loading'}>
            <span className="lens" aria-hidden="true"></span>Buscar Livros
          </button>
        </div>
        {books.length > 0 && <BookList books={books} onSelect={setSelected} />}
      </section>
    </main>
    <footer><span>Fonte do acervo</span><a href="https://github.com/fedeperin/potterapi">PotterAPI</a></footer>
    {selected && <BookDetails book={selected} onClose={() => setSelected(null)} />}
  </>;
}
