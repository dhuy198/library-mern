import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFetchBookByIdQuery } from "../../redux/features/books/bookApi";
import { useDispatch } from "react-redux";
import { add } from "../../redux/features/cart/cartSlice";
const SingleBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: book, isLoading, isError } = useFetchBookByIdQuery(id);
  const dispatch = useDispatch();
  
  const handleAdd = (book) => {
    dispatch(add(book));
  };

  const handleBorrowClick = () => {
    if (book.book.quantity <= 0) {
      alert('Sách đã hết, không thể mượn');
      return;
    }
    navigate(`/borrow?bookId=${id}`);
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error...</div>;
  return (
    <div className=" rounded-lg transition-shadow duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center sm:h-72  sm:justify-center gap-4">
        <div className="sm:h-72 sm:flex-shrink-0 border rounded-md ">
          <img
            src="https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781787550360/classic-book-cover-foiled-journal-9781787550360_hr.jpg"
            alt=""
            className="w-full bg-cover p-2 rounded-md cursor-pointer hover:scale-105 transition-all duration-200 size-64"
          />
        </div>

        <div>
          <p className="text-gray-900 mb-5">{book.book.title}</p>
          <p className="text-gray-900 mb-5">{book.book.category}</p>

          <p className="text-gray-600 mb-5">{book.book.description}</p>

          <div className="flex items-center gap-4 mb-4">
            <span className={`px-3 py-1 rounded-full text-sm ${
              book.book.quantity > 0 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {book.book.quantity > 0 ? `Còn ${book.book.quantity} cuốn` : 'Hết sách'}
            </span>
          </div>

          <div className="flex gap-4">
          
            
            <button
              onClick={handleBorrowClick}
              disabled={book.book.quantity <= 0}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                book.book.quantity > 0
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {book.book.quantity > 0 ? 'Mượn Sách' : 'Hết Sách'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleBook;
