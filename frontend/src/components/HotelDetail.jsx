import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const HotelDetail = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [reviews, setReviews] = useState([]);
  
  // Get logged-in user from local storage
  const user = JSON.parse(localStorage.getItem("user")); 

  // Form State
  const[comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [guestName, setGuestName] = useState(""); 

  const [isEditing, setIsEditing] = useState(false);
  const [editReviewId, setEditReviewId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const hotelRes = await axios.get(`http://localhost:5000/api/hotels/${id}`);
        setHotel(hotelRes.data);
        const reviewsRes = await axios.get(`http://localhost:5000/api/hotels/${id}/reviews`);
        setReviews(reviewsRes.data);
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, [id]);

  // --- HELPER: Calculate Average Rating ---
  const calculateAverage = () => {
    if (reviews.length === 0) return "New";
    const total = reviews.reduce((acc, curr) => acc + curr.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  const handleDelete = async (reviewId) => {
    if(!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/reviews/${reviewId}`);
      setReviews(reviews.filter(review => review.id !== reviewId));
    } catch (err) { console.error(err); }
  };

  const handleEditClick = (review) => {
    setIsEditing(true);
    setEditReviewId(review.id);
    setComment(review.comment);
    setRating(review.rating);
    document.getElementById("reviewForm").scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/api/reviews/${editReviewId}`, { rating, comment });
        setReviews(reviews.map(r => r.id === editReviewId ? {...r, comment, rating} : r));
        setIsEditing(false);
      } else {
        // If user is logged in, use their ID. Otherwise, use the Guest Name.
        const payload = user 
            ? { user_id: user.id, comment, rating }
            : { visitor_name: guestName || "Anonymous Guest", comment, rating };

        const response = await axios.post(`http://localhost:5000/api/hotels/${id}/add-review`, payload);
        setReviews([...reviews, response.data]);
      }
      // Reset form
      setComment(""); 
      setRating(5); 
      setGuestName("");
    } catch (err) { console.error(err); }
  };

  const renderStars = (count) => <span className="text-yellow-400 text-lg">{"★".repeat(count)}</span>;

  if (!hotel) return <div className="text-center mt-20">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6">
      <Link to="/" className="text-gray-500 hover:text-blue-600 mb-6 inline-block transition">&larr; Back to Hotels</Link>
      
      {/* --- HERO SECTION --- */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10 border border-gray-100">
        <div className="h-80 w-full overflow-hidden relative">
            <img 
                src={hotel.image_url} 
                alt={hotel.name} 
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = "https://placehold.co/800x400?text=Hotel+Image"; }}
            />
            <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-1 rounded-full text-sm font-bold backdrop-blur-md">
                {hotel.category || "Hotel"}
            </div>
        </div>

        <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{hotel.name}</h1>
                    <div className="text-gray-500 font-medium flex items-center">
                        📍 {hotel.location}
                    </div>
                </div>
                
                <div className="mt-4 md:mt-0 flex items-center bg-yellow-50 px-4 py-2 rounded-xl border border-yellow-200">
                    <span className="text-yellow-500 text-3xl mr-2">★</span>
                    <div>
                        <div className="text-2xl font-bold text-gray-900">{calculateAverage()}</div>
                        <div className="text-xs text-gray-500">{reviews.length} Reviews</div>
                    </div>
                </div>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed border-t border-gray-100 pt-6">
                {hotel.description || "No description available."}
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* --- REVIEW FORM --- */}
        <div id="reviewForm" className={`p-8 rounded-3xl shadow-inner h-fit ${isEditing ? "bg-yellow-50 border border-yellow-200" : "bg-gray-50 border border-gray-100"}`}>
            <h3 className="text-2xl font-bold mb-6 text-gray-800">{isEditing ? "✏️ Edit Review" : "✍️ Write a Review"}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* 
                  ONLY SHOW NAME INPUT IF GUEST (NOT LOGGED IN).
                  If logged in, we show nothing here. 
                */}
                {!user && (
                    <div>
                        <label className="block text-gray-500 text-sm mb-1 ml-1">Your Name</label>
                        <input 
                          type="text" 
                          placeholder="e.g. John Doe" 
                          value={guestName} 
                          onChange={e => setGuestName(e.target.value)} 
                          required 
                          className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                        />
                    </div>
                )}

                <div>
                    <label className="block text-gray-500 text-sm mb-1 ml-1">Rating</label>
                    <select value={rating} onChange={e => setRating(e.target.value)} className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                        <option value="5">5 Stars (Excellent)</option>
                        <option value="4">4 Stars (Good)</option>
                        <option value="3">3 Stars (Average)</option>
                        <option value="2">2 Stars (Poor)</option>
                        <option value="1">1 Star (Terrible)</option>
                    </select>
                </div>
                
                <textarea placeholder="Share your experience..." value={comment} onChange={e => setComment(e.target.value)} required rows="4" className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                
                <button type="submit" className={`w-full text-white py-4 rounded-xl font-bold transition transform hover:scale-[1.02] ${isEditing ? "bg-yellow-500 hover:bg-yellow-600" : "bg-black hover:bg-gray-800"}`}>
                    {isEditing ? "Update Review" : "Post Review"}
                </button>
            </form>
        </div>

        {/* --- REVIEWS LIST --- */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-gray-800">Guest Reviews</h3>
          <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
            {reviews.length === 0 ? (
                <div className="text-center py-10 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    No reviews yet. Be the first!
                </div>
            ) : (
                reviews.map((r) => (
                    <div key={r.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex flex-col">
                            <h4 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                                {r.name || "Anonymous"} 
                                {r.user_id && <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">Verified</span>}
                            </h4>
                            <div className="mt-1">{renderStars(r.rating)}</div>
                        </div>
                        
                        {/* SHOW EDIT/DELETE BUTTONS ONLY IF USER OWNS THE REVIEW */}
                        {user && user.id === r.user_id && (
                            <div className="flex gap-2">
                                <button onClick={() => handleEditClick(r)} className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition" title="Edit">✏️</button>
                                <button onClick={() => handleDelete(r.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition" title="Delete">🗑️</button>
                            </div>
                        )}
                    </div>
                    <p className="text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl text-sm">"{r.comment}"</p>
                    </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default HotelDetail;