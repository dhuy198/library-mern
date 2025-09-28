import { FiShoppingCart } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { add } from "../../redux/features/cart/cartSlice";
import { Link } from "react-router-dom";
const BookCard = ({ book }) => {
  const dispatch = useDispatch();
  const handleAdd = (book) => {
    dispatch(add(book));
  };

  return (
    <div className=" rounded-lg transition-shadow duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center sm:h-72  sm:justify-center gap-4">
        <div className="sm:h-72 sm:flex-shrink-0 border rounded-md ">
          <a href="/">
            <img
              src="https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781787550360/classic-book-cover-foiled-journal-9781787550360_hr.jpg"
              alt=""
              className="w-full bg-cover p-2 rounded-md cursor-pointer hover:scale-105 transition-all duration-200 size-64"
            />
          </a>
        </div>

        <div>
          <Link to={`/books/${book._id}`}>
            <h3 className="text-xl font-semibold hover:text-blue-600 mb-3">
              {book.title}
            </h3>
          </Link>
          <p className="text-gray-600 mb-5">
            {book.description.length > 80
              ? `${book.description.slice(0, 80)} ....`
              : book.description}
          </p>
          <p className="font-medium mb-5">
            {book.newPrice}{" "}
            <span className="line-through font-normal ml-2">
              {book.oldPrice}
            </span>
          </p>
           
        </div>
      </div>
    </div>
  );
};

export default BookCard;
