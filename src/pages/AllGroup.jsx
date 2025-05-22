// src/components/AllGroup.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router";


const AllGroup = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/groups")
      .then(res => res.json())
      .then(data => {
        setGroups(data);
      })
      .catch(error => console.error("Error fetching groups:", error));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">🌍 All Hobby Groups</h2>

      {groups.length === 0 ? (
        <p className="text-center text-gray-500">No groups available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {groups.map(group => (
            <div
              key={group._id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4"
            >
              <img
                src={group.imageUrl}
                alt={group.groupName}
                className="h-48 w-full object-cover rounded"
                onError={(e) => { e.target.src = "https://via.placeholder.com/400x200?text=No+Image" }}
              />
              <h3 className="mt-4 text-xl font-semibold text-gray-800 dark:text-white">
                {group.groupName}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                {group.hobbyCategory}
              </p>
              <p className="text-gray-700 dark:text-gray-400 mb-2">
                {group.description?.slice(0, 80)}...
              </p>
              <Link
                to={`/details/${group._id}`}
                className="inline-block mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
              >
                See More
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllGroup;
