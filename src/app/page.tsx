import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white/90 backdrop-blur-sm shadow-2xl rounded-3xl p-10 max-w-lg w-full text-center border border-gray-200 animate-fade-in-up">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            School Management
          </span> 
          <span className="ml-2 text-4xl">🏫</span>
        </h1>
        <p className="text-gray-600 text-lg mb-8 max-w-xs mx-auto">
          Manage your schools with ease and efficiency.
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <Link href="/AddSchool">
            <span className="inline-block flex-1 bg-blue-600 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 ease-in-out hover:bg-blue-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 min-w-[200px]">
              ➕ Add School
            </span>
          </Link>
          
          <Link href="/ShowSchools">
            <span className="inline-block flex-1 bg-emerald-500 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 ease-in-out hover:bg-emerald-600 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 min-w-[200px]">
              📚 Show Schools
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}