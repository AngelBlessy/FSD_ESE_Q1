import { useState, useEffect } from "react";
import "./App.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    director: "",
    genre: "",
    release_year: "",
    rating: "",
  });

  // Fetch all movies
  const fetchMovies = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/movies`);
      const data = await response.json();

      if (data.success) {
        setMovies(data.data);
      } else {
        setError("Failed to fetch movies");
      }
    } catch (err) {
      setError("Error connecting to server: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Add or update movie
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingMovie
        ? `${API_BASE_URL}/movies/${editingMovie.id}`
        : `${API_BASE_URL}/movies`;

      const method = editingMovie ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          release_year: parseInt(formData.release_year),
          rating: formData.rating ? parseFloat(formData.rating) : null,
        }),
      });

      const data = await response.json();

      if (data.success) {
        await fetchMovies();
        resetForm();
        setShowForm(false);
      } else {
        setError(data.message || "Failed to save movie");
      }
    } catch (err) {
      setError("Error saving movie: " + err.message);
    }
  };

  // Delete movie
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) {
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        await fetchMovies();
      } else {
        setError(data.message || "Failed to delete movie");
      }
    } catch (err) {
      setError("Error deleting movie: " + err.message);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      director: "",
      genre: "",
      release_year: "",
      rating: "",
    });
    setEditingMovie(null);
  };

  // Edit movie
  const handleEdit = (movie) => {
    setFormData({
      title: movie.title,
      director: movie.director,
      genre: movie.genre,
      release_year: movie.release_year.toString(),
      rating: movie.rating?.toString() || "",
    });
    setEditingMovie(movie);
    setShowForm(true);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
  <div className="min-h-screen bg-gradient-to-br from-red-500 via-pink-400 to-red-600 relative">
      {/* Centered Broad Box with Red and Pink Gradient */}
      <div className="w-full flex justify-center items-center mt-8 mb-12">
        <div className="w-3/4 max-w-3xl h-28 bg-gradient-to-r from-red-500 via-pink-400 to-red-600 rounded-3xl shadow-2xl flex items-center justify-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mr-6 shadow-lg">
            <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16l13-8-13-8z" />
            </svg>
          </div>
          <span className="text-white text-4xl font-extrabold tracking-wide drop-shadow-lg">CinemaVault</span>
        </div>
      </div>
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 text-white shadow-2xl">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2 tracking-tight">
              🎬 CinemaVault
            </h1>
            <p className="text-purple-200 text-lg font-light">
              Your personal movie collection
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Error Display */}
        {error && (
          <div className="bg-pink-50 border-2 border-pink-400 text-pink-800 px-6 py-4 rounded-2xl mb-8 shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-7 h-7 bg-pink-200 rounded-full">
                <svg className="h-4 w-4 text-pink-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </span>
              <p className="font-medium text-pink-700">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="w-10 h-10 bg-pink-200 rounded-xl flex items-center justify-center hover:bg-pink-400 transition-colors"
              aria-label="Close error"
            >
              <svg className="h-6 w-6 text-pink-700" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        )}

        {/* Add Movie Button */}
        <div className="mb-8 text-center">
          <button
            onClick={() => {
              resetForm();
              setShowForm(!showForm);
            }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 hover:from-pink-500 hover:to-red-600 text-white font-semibold rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            {showForm ? "Cancel" : "Add New Movie"}
          </button>
        </div>

        {/* Movie Form */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-2 mr-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 4v16l13-8-13-8z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                {editingMovie ? "Edit Movie" : "Add New Movie"}
              </h2>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Movie Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter movie title"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Director *
                </label>
                <input
                  type="text"
                  name="director"
                  value={formData.director}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter director name"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Genre *
                </label>
                <input
                  type="text"
                  name="genre"
                  value={formData.genre}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="e.g., Drama, Action, Comedy"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Release Year *
                </label>
                <input
                  type="number"
                  name="release_year"
                  value={formData.release_year}
                  onChange={handleInputChange}
                  required
                  min="1900"
                  max="2030"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="e.g., 2023"
                />
              </div>

              <div className="lg:col-span-2 space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Rating (0-10)
                </label>
                <input
                  type="number"
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  min="0"
                  max="10"
                  step="0.1"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="e.g., 8.5"
                />
              </div>

              <div className="lg:col-span-2 flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  {editingMovie ? "Update Movie" : "Add Movie"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                  className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 hover:from-pink-500 hover:to-red-600 text-white font-semibold py-3 px-6 rounded-xl border-2 border-white transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Movies List */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-8 py-6">
            <div className="flex items-center">
              <div className="bg-pink-500 rounded-lg p-2 mr-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white">
                Your Movie Collection
              </h2>
              <div className="ml-auto">
                <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {movies.length} {movies.length === 1 ? "Movie" : "Movies"}
                </span>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-200 border-t-purple-600 mb-4"></div>
              <p className="text-gray-600 font-medium">
                Loading your movie collection...
              </p>
            </div>
          ) : movies.length === 0 ? (
            <div className="p-12 text-center">
              <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 4v16l13-8-13-8z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                No movies yet
              </h3>
              <p className="text-gray-600">
                Add your first movie to start building your collection!
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Movie
                    </th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Director
                    </th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Genre
                    </th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Year
                    </th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Rating
                    </th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {movies.map((movie, index) => (
                    <tr
                      key={movie.id}
                      className={`hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-25"
                      }`}
                    >
                      <td className="px-8 py-6">
                        <div className="text-lg font-semibold text-gray-900">
                          {movie.title}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="text-gray-700 font-medium">
                          {movie.director}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-purple-100 text-purple-800">
                          {movie.genre}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-gray-700 font-medium">
                        {movie.release_year}
                      </td>
                      <td className="px-8 py-6">
                        {movie.rating ? (
                          <div className="flex items-center">
                            <span
                              className={`inline-flex px-3 py-1 text-sm font-bold rounded-full ${
                                movie.rating >= 8
                                  ? "bg-yellow-100 text-yellow-800"
                                  : movie.rating >= 6
                                  ? "bg-pink-100 text-pink-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              ⭐ {movie.rating}/10
                            </span>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm italic">
                            No rating
                          </span>
                        )}
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex space-x-3">
                          <button
                            onClick={() => handleEdit(movie)}
                            className="inline-flex items-center px-3 py-1.5 bg-purple-100 hover:bg-purple-200 text-purple-700 text-sm font-medium rounded-lg transition-colors"
                          >
                            <svg
                              className="w-4 h-4 mr-1"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(movie.id)}
                            className="inline-flex items-center px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 text-sm font-medium rounded-lg transition-colors"
                          >
                            <svg
                              className="w-4 h-4 mr-1"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
