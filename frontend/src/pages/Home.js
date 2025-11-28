import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center w-[400px]">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Welcome to the App
        </h1>

        <div className="flex flex-col gap-4">
          <Link
            to="/login"
            className="bg-blue-600 text-white py-2 rounded-lg text-lg hover:bg-blue-700 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-green-600 text-white py-2 rounded-lg text-lg hover:bg-green-700 transition"
          >
            Register
          </Link>

          <Link
            to="/dashboard"
            className="bg-purple-600 text-white py-2 rounded-lg text-lg hover:bg-purple-700 transition"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
