import { useEffect, useState } from "react";
import { Link } from "react-router";


const Feauture = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/groups") // বা যেটা তোমার API URL
      .then(res => res.json())
      .then(data => {
        const today = new Date();
        const filtered = data.filter(group => new Date(group.startDate) > today);
        setGroups(filtered.slice(0, 6)); // সর্বোচ্চ ৬টা
      });
  }, []);

  return (
    <section className="py-12 max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-green-600 mb-8">
        🌟 Featured Groups
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {groups.map(group => (
          <div
            key={group._id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-4"
          >
            <img
              src={group.imageUrl}
              alt={group.groupName}
              className="h-40 w-full object-cover rounded"
            />
            <h3 className="mt-4 text-xl font-semibold text-gray-800 dark:text-white">
              {group.groupName}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">{group.hobbyCategory}</p>
            <p className="text-gray-700 dark:text-gray-400 mt-2">{group.description}</p>
            <p className="text-xs mt-1 text-gray-500 dark:text-gray-400">
              Start Date: {group.startDate}
            </p>
            <Link
              to={`/details/${group._id}`}
              className="inline-block mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
            >
              Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Feauture;
