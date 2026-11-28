const endpoint = 'https://potterapi-fedeperin.vercel.app/pt/books';

export async function fetchBooks() {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error('Falha na consulta à PotterAPI.');
  const books = await response.json();
  if (!Array.isArray(books)) throw new Error('Resposta de catálogo inválida.');
  return books;
}

export function publicationYear(releaseDate) {
  return String(releaseDate ?? '').match(/\b\d{4}\b/)?.[0] ?? 'Ano indisponível';
}
