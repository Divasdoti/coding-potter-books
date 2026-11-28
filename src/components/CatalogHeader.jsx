import React from 'react';

export default function CatalogHeader() {
  return <header className="banner">
    <div className="banner-inner">
      <div className="masthead"><span aria-hidden="true">✧</span> Biblioteca de Hogwarts</div>
      <div className="hero">
        <div>
          <p className="eyebrow">Catálogo de livros</p>
          <h1>Harry <em>Potter</em></h1>
          <p className="intro">Explore os títulos, as capas e as histórias do mundo bruxo.</p>
        </div>
        <div className="illustration" aria-hidden="true">
          <div className="orbit"></div><i className="star star-a">✦</i><i className="star star-b">✧</i>
          <div className="stack">
            <i className="volume top"></i><i className="volume middle"></i><i className="volume bottom"></i>
          </div>
        </div>
      </div>
    </div>
  </header>;
}
