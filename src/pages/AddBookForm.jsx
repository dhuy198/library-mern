import { useState } from "react";
import { Plus } from "lucide-react";
import axios from "axios";
const AddBookForm = ({ onBookAdded }) => {
  const [showForm, setShowForm] = useState(false);

  // state cho form
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    quantity: 1,
    trending: false,
  });

  // handle thay đổi input
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Debug: Check token
    const token = localStorage.getItem("token");
    console.log("Token from localStorage:", token);
    console.log("Token exists:", !!token);
    console.log("Token length:", token?.length);
    
    if (!token) {
      alert("No authentication token found. Please login as admin first.\n\nGo to /admin to login.");
      return;
    }
    
    // Check if token looks valid (JWT format)
    const tokenParts = token.split('.');
    if (tokenParts.length !== 3) {
      alert("Invalid token format. Please login again as admin.");
      localStorage.removeItem("token");
      return;
    }
    
    // Check if token is expired
    try {
      const payload = JSON.parse(atob(tokenParts[1]));
      const isExpired = Date.now() > payload.exp * 1000;
      if (isExpired) {
        alert("Your session has expired. Please login again as admin.");
        localStorage.removeItem("token");
        return;
      }
    } catch (e) {
      alert("Please login again as admin.");
      navigate("/admin");
      localStorage.removeItem("token");
      return;
    }
    
    try {
      const response = await axios.post(
        "http://localhost:3000/api/books/create",
        formData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // reset form
      setFormData({
        title: "",
        description: "",
        category: "",
        quantity: 1,
        trending: false,
      });
      setShowForm(false);
      
      // call callback if provided
      if (onBookAdded) {
        onBookAdded(response.data.book);
      }
      
      alert("Book added successfully!");
    } catch (err) {
      console.error("Full error:", err);
      console.error("Error response:", err.response?.data);
      console.error("Error status:", err.response?.status);
      
      if (err.response?.status === 401) {
        alert("Unauthorized. Please login as admin first. Your token may be expired or invalid.");
      } else if (err.response?.status === 403) {
        alert("Forbidden. You don't have admin privileges.");
      } else if (err.response?.status === 500) {
        alert("Server error. Please try again later.");
      } else {
        alert(`Error adding book: ${err.response?.data?.message || err.message}`);
      }
    }
  };

  // Debug function to check auth status
  const checkAuthStatus = () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        console.log("Token payload:", payload);
        console.log("Token expires at:", new Date(payload.exp * 1000));
        console.log("Token is expired:", Date.now() > payload.exp * 1000);
      } catch (e) {
        console.log("Error parsing token:", e);
      }
    }
    console.log("======================");
  };

  return (
    <div>
  
      
      <button
        onClick={() => setShowForm(!showForm)}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Book
      </button>

      {/* Form thêm sách */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-4 p-4 bg-white rounded-lg shadow space-y-3"
        >
          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="w-full border rounded p-2"
            min="1"
            required
          />
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 rounded hover:bg-green-700"
          >
            Save
          </button>
        </form>
      )}
    </div>
  );
};

export default AddBookForm;
