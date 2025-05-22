// src/components/Feature.jsx
import { useEffect, useState, useContext } from "react";


import { AuthContext } from "../provider/AuthContext";
import { useNavigate } from "react-router";

const Feature = () => {
  const [groups, setGroups] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setGroups(data.slice(0, 6)));
  }, []);

  const handleDetailsClick = (id) => {
    if (!user) {
      navigate("/register");
    } else {
      navigate(`/deatils/${id}`);
    }
  };

  return (
    <section className="py-12 max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-green-600 mb-8">
        Featured Groups
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {groups.map((group) => (
          <div
            key={group.id}
            className="bg-white rounded-lg shadow p-4 hover:shadow-md transition"
          >
            <img
              src={group.image}
              alt={group.name}
              className="h-40 w-full object-cover rounded"
            />
            <h3 className="mt-4 text-xl font-semibold text-gray-700">
              {group.name}
            </h3>
            <p className="text-gray-500 text-sm">{group.category}</p>
            <p className="text-gray-600 mt-2">{group.description}</p>
            <button
              onClick={() => handleDetailsClick(group.id)}
              className="inline-block mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              Details
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Feature;
