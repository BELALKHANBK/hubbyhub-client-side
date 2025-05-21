import { useEffect, useState } from "react";
import { getAllGroups } from "../components/Server";
import { Link } from "react-router";


const AllGroup = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    getAllGroups().then(data => setGroups(data));
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {groups.map(group => (
        <div key={group._id} className="border rounded shadow overflow-hidden">
          <img src={group.image} alt={group.name}
            className="h-48 w-full object-cover" />
          <div className="p-4">
            <h3 className="text-xl font-semibold">{group.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{group.category}</p>
            <Link to={`/group/${group._id}`}
              className="text-blue-600 hover:underline">
              See Details
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AllGroup;
