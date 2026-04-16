/*
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const HotelList = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/hotels");
        setHotels(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h2>Available Hotels</h2>
      <div style={{ display: "grid", gap: "10px" }}>
        {hotels.map((hotel) => (
          <div key={hotel.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <h3>{hotel.name}</h3>
            <p>Location: {hotel.location}</p>
            <p>Price: {"$".repeat(hotel.price_range)}</p>
            <Link to={`/hotels/${hotel.id}`}>
              <button>View Reviews</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HotelList;

*/

/*
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const HotelList = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/hotels");
        setHotels(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h2>Available Hotels</h2>
      <div style={{ display: "grid", gap: "10px" }}>
        {hotels.map((hotel) => (
          <div key={hotel.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <h3>{hotel.name}</h3>
            <p>Location: {hotel.location}</p>
            <p>Price: {"$".repeat(hotel.price_range)}</p>
            <Link to={`/hotels/${hotel.id}`}>
              <button>View Reviews</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HotelList;

*/


/*

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const HotelList = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/hotels");
        setHotels(response.data);
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4">
      <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">🏨 Available Hotels</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {hotels.map((hotel) => (
          <div key={hotel.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100 overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{hotel.name}</h3>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full uppercase">
                  {"$".repeat(hotel.price_range)}
                </span>
              </div>
              <p className="text-gray-500 mb-6 flex items-center">
                📍 <span className="ml-2">{hotel.location}</span>
              </p>
              
              <Link to={`/hotels/${hotel.id}`}>
                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-300">
                  View Reviews
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HotelList;

*/


import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const HotelList = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/hotels");
        setHotels(response.data);
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  const formatRating = (rating) => Number(rating).toFixed(1); 

  return (
    <div className="max-w-6xl mx-auto mt-10 px-6">
      <div className="flex justify-between items-end mb-8">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Discover Hotels</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {hotels.map((hotel) => (
          <Link to={`/hotels/${hotel.id}`} key={hotel.id} className="group">
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100 h-full flex flex-col">
              
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={hotel.image_url} 
                  alt={hotel.name} 
                // nError={(e) => { e.target.src = "https://via.placeholder.com/400x300?text=No+Image"; }}
            //     onError={(e) => { e.target.src = "https://placehold.co/600x400?text=Hotel+Image"; }}
          onError={(e) => { e.target.src = "https://placehold.co/600x400?text=Hotel+Image"; }}
            className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                />
                {/* CATEGORY BADGE */}
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-white/20">
                  {hotel.category || "Hotel"}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{hotel.name}</h3>
                  <p className="text-gray-500 text-sm flex items-center">📍 {hotel.location}</p>
                </div>
                <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-400 text-2xl">★</span>
                    <span className="font-bold text-xl text-gray-900">{formatRating(hotel.average_rating)}</span>
                    <span className="text-gray-400 text-sm">({hotel.review_count} reviews)</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
export default HotelList;
