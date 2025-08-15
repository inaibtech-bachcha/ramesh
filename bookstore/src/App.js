import React from 'react';
import BookList from './components/BookList';
import books from './data/books';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Online Bookstore</h1>
      </header>
      <main>
        <BookList books={books} />
      </main>
    </div>
  );
}

export default App;
