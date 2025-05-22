import { useEffect, useState, useContext } from "react";

import Swal from "sweetalert2";
import { AuthContext } from "../provider/AuthContext";
import { Link, useNavigate } from "react-router";

const AllGroup = () => {
  const [groups, setGroups] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/groups")
      .then(res => res.json())
      .then(data => setGroups(data));
  }, []);

  const handleJoin = (group) => {
    if (!user) {
      navigate("/login");
      return;
    }

    const stored = JSON.parse(localStorage.getItem("joinedGroups")) || [];
    const alreadyJoined = stored.find(item => item._id === group._id);

    if (alreadyJoined) {
      Swal.fire("Already Joined", "You already joined this group!", "info");
      return;
    }

    stored.push(group);
    localStorage.setItem("joinedGroups", JSON.stringify(stored));
    Swal.fire("Joined!", "You’ve successfully joined the group.", "success");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-6">📚 All Groups</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {groups.map(group => {
          const today = new Date();
          const startDate = new Date(group.startDate);
          const isExpired = startDate < today;

          return (
            <div key={group._id} className="bg-white dark:bg-gray-800 p-4 rounded shadow">
              <img
                src={group.imageUrl}
                alt={group.groupName}
                className="h-48 w-full object-cover rounded"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/400x200?text=No+Image";
                }}
              />
              <h3 className="mt-4 text-xl font-bold">{group.groupName}</h3>
              <p className="text-gray-500">{group.hobbyCategory}</p>
              <p className="text-gray-600 mt-1">
                {group.description?.slice(0, 100)}...
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <Link
                  to={`/deatils/${group._id}`}
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded text-center"
                >
                  Details
                </Link>

               
                
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllGroup;
