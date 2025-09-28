import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { useCreateBorrowMutation } from '../redux/features/borrows/borrowApi';
import { useFetchAllBooksQuery, useFetchBookByIdQuery } from '../redux/features/books/bookApi';

const Borrow = () => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchParams] = useSearchParams();
  const bookId = searchParams.get('bookId');
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [createBorrow, { isLoading }] = useCreateBorrowMutation();
  const { data: books = [], isLoading: booksLoading } = useFetchAllBooksQuery();
  const { data: specificBook } = useFetchBookByIdQuery(bookId, { skip: !bookId });

  // Tự động chọn sách nếu có bookId trong URL
  useEffect(() => {
    if (bookId && specificBook?.book) {
      setSelectedBook(specificBook.book);
      setShowForm(true);
    }
  }, [bookId, specificBook]);

  const onSubmit = async (data) => {
    try {
      const borrowData = {
        user: data.user,
        bookId: selectedBook._id,
        returnDate: data.returnDate,
        notes: data.notes || ''
      };
      
      await createBorrow(borrowData).unwrap();
      alert('Mượn sách thành công!');
      setShowForm(false);
      setSelectedBook(null);
      reset();
    } catch (error) {
      alert(error.data?.message || 'Có lỗi xảy ra khi mượn sách');
    }
  };

  const handleBorrowClick = (book) => {
    if (book.quantity <= 0) {
      alert('Sách đã hết, không thể mượn');
      return;
    }
    setSelectedBook(book);
    setShowForm(true);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('vi-VN');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Mượn Sách</h1>
      
      {!showForm ? (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {booksLoading ? (
              <div className="col-span-full text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Đang tải danh sách sách...</p>
              </div>
            ) : books.length === 0 ? (
              <div className="col-span-full text-center py-8">
                <p className="text-gray-600">Không có sách nào</p>
              </div>
            ) : (
              books.map((book) => (
                <div key={book._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-48 bg-gray-200 flex items-center justify-center">
                    <img
                      src="https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781787550360/classic-book-cover-foiled-journal-9781787550360_hr.jpg"
                      alt={book.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {book.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-3">
                      {book.description}
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {book.category}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        book.quantity > 0 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {book.quantity > 0 ? `Còn ${book.quantity} cuốn` : 'Hết sách'}
                      </span>
                    </div>
                    <button
                      onClick={() => handleBorrowClick(book)}
                      disabled={book.quantity <= 0}
                      className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
                        book.quantity > 0
                          ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {book.quantity > 0 ? 'Mượn Sách' : 'Hết Sách'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Đơn Mượn Sách</h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setSelectedBook(null);
                  reset();
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Thông tin sách */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-4">
                <img
                  src="https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781787550360/classic-book-cover-foiled-journal-9781787550360_hr.jpg"
                  alt={selectedBook?.title}
                  className="w-16 h-20 object-cover rounded"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedBook?.title}</h3>
                  <p className="text-sm text-gray-600">{selectedBook?.category}</p>
                  <p className="text-sm text-gray-500">
                    Số lượng còn: {selectedBook?.quantity} cuốn
                  </p>
                </div>
              </div>
            </div>

            {/* Form mượn sách */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email hoặc tên người mượn *
                </label>
                <input
                  {...register('user', { required: 'Vui lòng nhập thông tin người mượn' })}
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Nhập email hoặc tên"
                />
                {errors.user && (
                  <p className="text-red-500 text-sm mt-1">{errors.user.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ngày hẹn trả *
                </label>
                <input
                  {...register('returnDate', { required: 'Vui lòng chọn ngày hẹn trả' })}
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {errors.returnDate && (
                  <p className="text-red-500 text-sm mt-1">{errors.returnDate.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ghi chú
                </label>
                <textarea
                  {...register('notes')}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Ghi chú thêm (không bắt buộc)"
                />
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
                >
                  {isLoading ? 'Đang xử lý...' : 'Xác nhận mượn sách'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setSelectedBook(null);
                    reset();
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Hủy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Borrow;
