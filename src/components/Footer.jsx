const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Logo / Brand */}
        <div className="text-lg font-semibold mb-4 md:mb-0">
          MyWebsite © {new Date().getFullYear()}
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6">
          <a href="/about" className="hover:text-gray-400 transition">
            About
          </a>
          <a href="/contact" className="hover:text-gray-400 transition">
            Contact
          </a>
          <a href="/privacy" className="hover:text-gray-400 transition">
            Privacy Policy
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <i className="fab fa-facebook-f hover:text-gray-400"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <i className="fab fa-twitter hover:text-gray-400"></i>
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <i className="fab fa-github hover:text-gray-400"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
