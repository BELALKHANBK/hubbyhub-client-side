import { useEffect, useState } from "react";
import { Link } from "react-router";

const AllGroup = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch("/data.json")
      .then(res => res.json())
      .then(data => setGroups(data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">📋 All Hobby Groups</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-black bg-white border rounded shadow">
          <thead>
            <tr className="bg-blue-100 text-left">
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Description</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {groups.map(group => (
              <tr key={group.id} className="border-t hover:bg-blue-50">
                <td className="p-3">
                  <img src={group.image} alt={group.name} className="w-20 h-14 object-cover rounded" />
                </td>
                <td className="p-3 font-medium">{group.name}</td>
                <td className="p-3">{group.category}</td>
                <td className="p-3">{group.description}</td>
                <td className="p-3">
                <Link to={`/deatils/${group}`}><button className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600">See More</button></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllGroup;
