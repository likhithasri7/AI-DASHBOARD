import { useState } from "react";
import mockData from "./data/mockIncidents.json";

function App() {
  const [incidents, setIncidents] = useState(mockData.incidents);
  const [filter, setFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");
  const [expandedIds, setExpandedIds] = useState(new Set());
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [newIncident, setNewIncident] = useState({
    title: "",
    description: "",
    severity: "Low",
    category: "Bias",
    status: "Under Investigation",
    impact: "",
    resolution: "",
  });

  // Filter incidents based on severity and category
  const filteredIncidents = incidents.filter(
    (incident) =>
      (filter === "All" ? true : incident.severity === filter) &&
      (categoryFilter === "All" ? true : incident.category === categoryFilter)
  );

  // Sort incidents by date
  const sortedIncidents = [...filteredIncidents].sort((a, b) => {
    const dateA = new Date(a.reported_at);
    const dateB = new Date(b.reported_at);
    return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  // Pagination logic
  const totalPages = Math.ceil(sortedIncidents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentIncidents = sortedIncidents.slice(startIndex, endIndex);

  // Toggle incident details visibility
  const toggleDetails = (id) => {
    const newExpandedIds = new Set(expandedIds);
    if (newExpandedIds.has(id)) {
      newExpandedIds.delete(id);
    } else {
      newExpandedIds.add(id);
    }
    setExpandedIds(newExpandedIds);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewIncident((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newIncident.title || !newIncident.description) return;

    const newIncidentData = {
      id: incidents.length + 1,
      ...newIncident,
      reported_at: new Date().toISOString(),
    };

    setIncidents((prev) => [...prev, newIncidentData]);
    setNewIncident({
      title: "",
      description: "",
      severity: "Low",
      category: "Bias",
      status: "Under Investigation",
      impact: "",
      resolution: "",
    });
    setShowForm(false);
  };

  // Get severity color
  const getSeverityColor = (severity) => {
    switch (severity) {
      case "High":
        return "bg-gradient-to-r from-red-500 to-red-600 text-white";
      case "Medium":
        return "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white";
      case "Low":
        return "bg-gradient-to-r from-green-500 to-green-600 text-white";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case "Critical":
        return "bg-gradient-to-r from-red-500 to-red-600 text-white";
      case "Under Investigation":
        return "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white";
      case "Resolved":
        return "bg-gradient-to-r from-green-500 to-green-600 text-white";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Get category image
  const getCategoryImage = (category) => {
    const images = {
      Bias: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      Hallucination:
        "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      Privacy:
        "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "Computer Vision":
        "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      Financial:
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "Content Moderation":
        "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      Healthcare:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "Autonomous Systems":
        "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      Security:
        "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      Legal:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "Customer Service":
        "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "Voice Recognition":
        "https://images.unsplash.com/photo-1589254065878-42c9da997008?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "Supply Chain":
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      Marketing:
        "https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "Document Management":
        "https://images.unsplash.com/photo-1512314889357-e157c22f938d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    };
    return (
      images[category] ||
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with Hero Image */}
        <div className="relative rounded-2xl overflow-hidden mb-8 group">
          <img
            src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            alt="AI Safety Dashboard"
            className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/50 to-transparent flex items-center p-8">
            <div className="max-w-2xl">
              <h1 className="text-5xl font-bold text-white mb-4">
                AI Safety Incident Dashboard
              </h1>
              <p className="text-xl text-gray-300">
                Track and manage AI safety incidents in real-time
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-8 border border-gray-800">
          <div className="flex flex-wrap gap-4">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm"
            >
              <option value="All">All Severities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm"
            >
              <option value="All">All Categories</option>
              {mockData.categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>

            <button
              onClick={() => setShowForm(!showForm)}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              {showForm ? "Cancel" : "Report New Incident"}
            </button>
          </div>
        </div>

        {/* New Incident Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-8 border border-gray-800"
          >
            <h2 className="text-2xl font-semibold text-white mb-6">
              Report New Incident
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={newIncident.title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 backdrop-blur-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Category
                </label>
                <select
                  name="category"
                  value={newIncident.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 backdrop-blur-sm"
                >
                  {mockData.categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Severity
                </label>
                <select
                  name="severity"
                  value={newIncident.severity}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 backdrop-blur-sm"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Status
                </label>
                <select
                  name="status"
                  value={newIncident.status}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 backdrop-blur-sm"
                >
                  {mockData.statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={newIncident.description}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 backdrop-blur-sm"
                  rows="3"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Impact
                </label>
                <input
                  type="text"
                  name="impact"
                  value={newIncident.impact}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 backdrop-blur-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Resolution
                </label>
                <input
                  type="text"
                  name="resolution"
                  value={newIncident.resolution}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 backdrop-blur-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Submit Incident
            </button>
          </form>
        )}

        {/* Incidents List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentIncidents.map((incident) => (
            <div
              key={incident.id}
              className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 border border-gray-800 group"
            >
              <div className="flex flex-col h-full">
                <div className="relative h-48 rounded-xl overflow-hidden mb-4">
                  <img
                    src={getCategoryImage(incident.category)}
                    alt={incident.category}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {incident.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(
                            incident.severity
                          )}`}
                        >
                          {incident.severity}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                            incident.status
                          )}`}
                        >
                          {incident.status}
                        </span>
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-700 text-white">
                          {incident.category}
                        </span>
                        <span className="text-sm text-gray-400">
                          {new Date(incident.reported_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleDetails(incident.id)}
                      className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
                    >
                      {expandedIds.has(incident.id)
                        ? "Hide Details"
                        : "View Details"}
                    </button>
                  </div>
                  {expandedIds.has(incident.id) && (
                    <div className="mt-4 space-y-3">
                      <p className="text-gray-300">{incident.description}</p>
                      {incident.impact && (
                        <p className="text-sm">
                          <span className="font-medium text-gray-400">
                            Impact:
                          </span>{" "}
                          <span className="text-gray-300">
                            {incident.impact}
                          </span>
                        </p>
                      )}
                      {incident.resolution && (
                        <p className="text-sm">
                          <span className="font-medium text-gray-400">
                            Resolution:
                          </span>{" "}
                          <span className="text-gray-300">
                            {incident.resolution}
                          </span>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white shadow-sm hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 backdrop-blur-sm"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 rounded-xl transition-all duration-200 ${
                      currentPage === page
                        ? "bg-blue-500 text-white shadow-md"
                        : "bg-gray-800/50 border border-gray-700 text-white shadow-sm hover:bg-gray-700 backdrop-blur-sm"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-gray-700 rounded-xl bg-gray-800/50 text-white shadow-sm hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 backdrop-blur-sm"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
