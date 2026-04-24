import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    axios
      .post("http://localhost:3000/create-post", formData)
      .then(() => {
        navigate("/feed");
      });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-red-100 via-rose-200 to-pink-100 flex items-center justify-center">

      <section className="bg-white shadow-2xl rounded-3xl p-8 w-87.5 h-80 flex flex-col gap-5 justify-around">
        
        <h1 className="text-2xl font-bold text-center text-gray-800">
          Create Post
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 justify-center items-center">

          {/* File Upload */}
          <label className="flex flex-col w-[88%] h-14 items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-4 cursor-pointer hover:border-red-400 transition">
            <span className="text-gray-500 text-sm mb-2">
              Click to upload image
            </span>
            <input
              type="file"
              name="image"
              accept="image/*"
              className="hidden"
            />
          </label>

          {/* Caption */}
          <input
            type="text"
            name="caption"
            placeholder="Enter your caption..."
            required
            className="w-[88%] h-10 border border-gray-300 rounded-xl placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-300"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-red-500 w-[88%] h-10 text-white py-2 rounded-xl hover:bg-red-600 transition font-medium shadow-md"
          >
            Share Post
          </button>
        </form>

      </section>
    </div>
  );
};

export default CreatePost;