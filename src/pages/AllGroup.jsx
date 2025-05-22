import { useEffect, useState } from "react";
import { Link } from "react-router";


const AllGroup = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/groups")
      .then(res => res.json())
      .then(data => setGroups(data));
  }, []);

  return (
    <section className="py-12 max-w-7xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-6">📚 All Groups</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {groups.map(group => (
          <div key={group._id} className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <img
              src={group.imageUrl}
              alt={group.groupName}
              className="h-48 w-full object-cover rounded"
              onError={(e) => { e.target.src = "https://via.placeholder.com/400x200?text=No+Image" }}
            />
            <h3 className="mt-4 text-xl font-bold">{group.groupName}</h3>
            <p className="text-gray-500">{group.hobbyCategory}</p>
            <p className="text-gray-600 mt-1">
              {group.description?.slice(0, 100)}...
            </p>
            <Link
              to={`/details/${group._id}`}
              className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded"
            >
              Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AllGroup;
