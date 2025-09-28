const Banner = () => {
  return (
    <div className="flex flex-col md:flex-row-reverse py-16 justify-between items-center">
      <div className="md:w-1/2 w-full flex items-center md:justify-end">
        <img
          src="https://static.vecteezy.com/system/resources/previews/000/702/015/non_2x/online-digital-library-education-vector.jpg"
          alt=""
        />
      </div>
      <div className="md:w-1/2 w-full">
        <h1 className="md:text-5xl text-2xl font-medium mb-7">New Book</h1>
        <p className="mb-10">...............</p>
        <button className="btn-primary">subcribe</button>
      </div>
    </div>
  );
};
export default Banner;
