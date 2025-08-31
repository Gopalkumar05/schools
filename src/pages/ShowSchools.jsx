import React, { useEffect, useState } from "react";
import axios from "axios";
import '../app/globals.css';

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [filteredSchools, setFilteredSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await axios.get("/api/schools/get");
        setSchools(res.data);
        setFilteredSchools(res.data);
      } catch (err) {
        console.error("Error fetching schools:", err);
        setError("Failed to fetch schools. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchSchools();
  }, []);

  // Filter and sort schools based on user selection
  useEffect(() => {
    let result = [...schools];
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(school => 
        school.name.toLowerCase().includes(term) ||
        school.city.toLowerCase().includes(term) ||
        school.state.toLowerCase().includes(term)
      );
    }
    
    // Apply location filter
    if (locationFilter !== "all") {
      result = result.filter(school => school.state === locationFilter);
    }
    
    // Apply sorting
    result.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      } else if (sortBy === "city") {
        return a.city.localeCompare(b.city);
      }
      return 0;
    });
    
    setFilteredSchools(result);
  }, [schools, searchTerm, locationFilter, sortBy]);

  // Get unique states for filter dropdown
  const states = [...new Set(schools.map(school => school.state))].sort();

  // Conditional rendering for different states
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-lg font-medium text-gray-600">Loading schools...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="text-center p-8 bg-white rounded-xl shadow-lg max-w-md">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <p className="text-xl text-red-600 font-semibold mb-2">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
      <div className="max-w-7xl mx-auto py-8">
        <h1 className="text-4xl font-extrabold mb-2 text-center text-gray-900">
          Discover Schools 🏫
        </h1>
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          Find the perfect educational institution with our comprehensive directory of schools across the country.
        </p>

        {/* Filters Section */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                Search Schools
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type="text"
                  id="search"
                  placeholder="Search by name, city..."
                  className="pl-10 w-full rounded-lg border-gray-300 border py-2 px-4 focus:ring-indigo-500 focus:border-indigo-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Filter by State
              </label>
              <select
                id="location"
                className="w-full rounded-lg border-gray-300 border py-2 px-4 focus:ring-indigo-500 focus:border-indigo-500"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              >
                <option value="all">All States</option>
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-1">
                Sort By
              </label>
              <select
                id="sort"
                className="w-full rounded-lg border-gray-300 border py-2 px-4 focus:ring-indigo-500 focus:border-indigo-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Name (A-Z)</option>
                <option value="city">City</option>
              </select>
            </div>
          </div>
          
          <div className="mt-4 flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Showing {filteredSchools.length} of {schools.length} schools
            </p>
            {(searchTerm || locationFilter !== "all") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setLocationFilter("all");
                }}
                className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {filteredSchools.length === 0 ? (
          <div className="text-center p-12 bg-white rounded-2xl shadow-lg">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">No schools found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search or filters to find what you're looking for.</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setLocationFilter("all");
              }}
              className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSchools.map((school) => (
              <div
                key={school.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 flex flex-col"
              >
                <div className="relative">
                  <img
                    src={
                      school.image
                        ? school.image
                        : "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
                    }
                    alt={`Image of ${school.name}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                  <h2 className="absolute bottom-4 left-4 text-xl font-bold text-white drop-shadow-md">
                    {school.name}
                  </h2>
                </div>
                
                <div className="p-5 flex-grow">
                  <div className="flex items-start text-gray-600 text-sm mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{school.address}, {school.city}, {school.state}</span>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-3 mt-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">State</span>
                      <span className="font-medium text-gray-700">{school.state}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-2">
                      <span className="text-gray-500">City</span>
                      <span className="font-medium text-gray-700">{school.city}</span>
                    </div>
                  </div>
                </div>
                
                <div className="px-5 pb-4">
                  <button className="w-full py-2 bg-indigo-50 text-indigo-600 rounded-lg font-medium hover:bg-indigo-100 transition-colors text-sm">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

