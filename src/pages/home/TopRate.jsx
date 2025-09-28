import { useEffect, useState } from "react";
import BookCard from "./BookCard";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "../../index.css";
import { useFetchAllBooksQuery } from "../../redux/features/books/bookApi";

const TopRate = () => {
  const [category, setCategory] = useState("Choose a genre");
  const categories = [
    "Choose a genre",
    "Business",
    "Fiction",
    "Horror",
    "Adventure",
  ];

  // const [books, setBooks] = useState([]);
  // useEffect(() => {
  //   fetch("books.json")
  //     .then((res) => res.json())
  //     .then((data) => setBooks(data));
  // }, []);
  const { data: books = [] } = useFetchAllBooksQuery();

  const filterBooks =
    category === "Choose a genre"
      ? books
      : books.filter((item) => item.category === category.toLowerCase());
  return (
    <div className="py-10">
      <h2 className="text-3xl font-semibold mb-6">Top Rate</h2>
      <div className="mb-8 flex items-center">
        <select
          onChange={(e) => setCategory(e.target.value)}
          name="category"
          id="category"
          className="border bg-[#EAEAEA] rounded-md focus:outline-none px-4 py-2"
        >
          {categories.map((item, index) => (
            <option key={index} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div>
        <Swiper
          slidesPerView={3}
          spaceBetween={30}
          centeredSlides={false}
          //   autoplay={{
          //     delay: 2500,
          //     disableOnInteraction: false,
          //   }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper"
        >
          {filterBooks.length > 0 &&
            filterBooks.map((book, index) => (
              <SwiperSlide key={index}>
                <BookCard book={book} />
              </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </div>
  );
};

export default TopRate;
