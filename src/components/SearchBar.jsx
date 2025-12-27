import React, { useState, useEffect, useRef } from "react";
import { Search, MapPin, X, Clock } from "lucide-react";

const SearchBar = ({
  onSearch,
  onGeolocation,
  searchResults,
  onLocationSelect,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [recentSearches, setRecentSearches] = useState(() => {
    return JSON.parse(localStorage.getItem("weatherRecentSearches")) || [];
  });
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
      updateRecentSearches(inputValue.trim());
      setShowResults(false);
    }
  };

  const updateRecentSearches = (searchTerm) => {
    const updatedSearches = [
      searchTerm,
      ...recentSearches.filter(
        (s) => s.toLowerCase() !== searchTerm.toLowerCase()
      ),
    ].slice(0, 5);

    setRecentSearches(updatedSearches);
    localStorage.setItem(
      "weatherRecentSearches",
      JSON.stringify(updatedSearches)
    );
  };

  const handleRecentSearch = (searchTerm) => {
    setInputValue("");
    onSearch(searchTerm);
    setShowResults(false);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem("weatherRecentSearches");
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    if (e.target.value.trim()) {
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  };

  const handleResultClick = (city) => {
    setInputValue("");
    onLocationSelect(city);
    updateRecentSearches(city.name);
    setShowResults(false);
  };

  return (
    <div
      className="relative w-full bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
      ref={searchRef}
    >
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Search for a city (e.g., London, Tokyo)..."
            className="w-full pl-12 pr-32 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 text-gray-800 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 backdrop-blur-sm"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-2">
            {inputValue && (
              <button
                type="button"
                onClick={() => setInputValue("")}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
            <button
              type="button"
              onClick={onGeolocation}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Use my current location"
            >
              <MapPin className="w-4 h-4 text-blue-500" />
            </button>
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
            >
              Search
            </button>
          </div>
        </div>
      </form>

      {/* Search Results Dropdown */}
      {showResults &&
        (searchResults.length > 0 || recentSearches.length > 0) && (
          <div className="absolute top-full mt-2 w-full bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg rounded-xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 z-50 max-h-96 overflow-y-auto">
            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="p-2">
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Search Results
                </div>
                {searchResults.map((city, index) => (
                  <button
                    key={`${city.name}-${city.latitude}-${city.longitude}`}
                    onClick={() => handleResultClick(city)}
                    className="w-full px-4 py-3 text-left hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-medium text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                        {city.name}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {city.admin1 && `${city.admin1}, `}
                        {city.country}
                      </div>
                    </div>
                    <MapPin className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                  </button>
                ))}
              </div>
            )}

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div className="p-2 border-t border-gray-100 dark:border-gray-700">
                <div className="flex justify-between items-center px-3 py-2">
                  <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    Recent Searches
                  </div>
                  <button
                    onClick={clearRecentSearches}
                    className="text-xs text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
                {recentSearches.map((searchTerm, index) => (
                  <button
                    key={index}
                    onClick={() => handleRecentSearch(searchTerm)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center justify-between group"
                  >
                    <span className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {searchTerm}
                    </span>
                    <Search className="w-3 h-3 text-gray-400 group-hover:text-blue-500" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
    </div>
  );
};

export default SearchBar;
