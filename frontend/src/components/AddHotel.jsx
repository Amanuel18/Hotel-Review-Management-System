import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddHotel = () => {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleAddHotel = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/hotels", {
        name,
        location,
        price_range: 3, // Default value (hidden from user)
        // You could add an image URL input here later if you want!
      });
      alert("Hotel Added Successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Error adding hotel");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">🏨 Add a New Hotel</h2>
      <form onSubmit={handleAddHotel} className="space-y-4">
        <div>
          <label className="block text-gray-600 mb-1">Hotel Name</label>
          <input 
            type="text" 
            placeholder="e.g. Skylight Hotel" 
            value={name} 
            onChange={e => setName(e.target.value)} 
            required 
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-gray-600 mb-1">Location</label>
          <input 
            type="text" 
            placeholder="e.g. Bole, Addis Ababa" 
            value={location} 
            onChange={e => setLocation(e.target.value)} 
            required 
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition">
          Add Hotel
        </button>
      </form>
    </div>
  );
};

export default AddHotel;