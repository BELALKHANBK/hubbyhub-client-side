// src/components/Feature.jsx
import { useEffect, useState } from "react";


import { AuthContext } from "../provider/AuthContext";


const Belal = () => {
  const [groups, setGroups] = useState([]);
  
 

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setGroups(data.slice(0, 6)));
  }, []);

 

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
            
          </div>
        ))}
      </div>
    </section>
  );
};

export default Belal;
