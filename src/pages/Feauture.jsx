import { useEffect, useState } from "react";
import { Link } from "react-router";


const Feature = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/groups")
      .then(res => res.json())
      .then(data => {
        const today = new Date();

        // ✅ Start Date ভবিষ্যতের যেগুলো
        const ongoing = data.filter(group => {
          const date = new Date(group.startDate);
          return date > today;
        });

        // ✅ সর্বোচ্চ ৬টা নেবে
        setGroups(ongoing.slice(0, 6));
      });
  }, []);

  return (
    <section className="py-12 max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-green-600 mb-8">
         Brows Groups
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {groups.map(group => (
          <div key={group._id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
            <img
              src={group.imageUrl}
              alt={group.groupName}
              className="h-40 w-full object-cover rounded"
              onError={(e) => { e.target.src = "https://via.placeholder.com/400x200?text=No+Image" }}
            />
            <h3 className="mt-4 text-xl font-semibold">{group.groupName}</h3>
            <p className="text-sm text-gray-500">{group.hobbyCategory}</p>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              {group.description?.slice(0, 80)}...
            </p>
            <Link
              to={`/details/${group._id}`}
              className="inline-block mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
            >
              Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Feature;
