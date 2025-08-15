import React from 'react';

const Book = ({ book }) => {
  return (
    <div className="book">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>${book.price}</p>
    </div>
  );
};

export default Book;
