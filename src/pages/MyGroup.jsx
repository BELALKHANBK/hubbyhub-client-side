import { useEffect, useState, useContext } from "react";

import Swal from "sweetalert2";

import { AuthContext } from "../provider/AuthContext";
import { Link, useNavigate } from "react-router";

const MyGroup = () => {
  const { user } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGroups = async () => {
      const res = await fetch(`http://localhost:5000/groups?userEmail=${user.email}`);
      const data = await res.json();
      setGroups(data);
    };

    if (user?.email) {
      fetchGroups();
    }
  }, [user]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      const res = await fetch(`http://localhost:5000/groups/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.deletedCount > 0) {
        Swal.fire('Deleted!', 'Your group has been deleted.', 'success');
        setGroups(groups.filter(group => group._id !== id));
      }
    }
  };

  const handleUpdate = (id) => {
    navigate(`/updateGroup/${id}`);
  };

  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold mb-6 text-center">My Created Groups</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map(group => (
          <div key={group._id} className="border rounded-xl shadow-lg p-4 bg-white dark:bg-gray-800">
            <img src={group.image} alt={group.name} className="w-full h-48 object-cover rounded mb-4" />
            <h3 className="text-xl font-bold mb-1">{group.name}</h3>
            <p><span className="font-semibold">Hobby:</span> {group.hobby}</p>
            <p><span className="font-semibold">Description:</span> {group.description}</p>
            <p><span className="font-semibold">Location:</span> {group.meetingLocation}</p>
            <p><span className="font-semibold">Max Members:</span> {group.maxMembers}</p>
            <p><span className="font-semibold">Start Date:</span> {group.startDate}</p>
            <p><span className="font-semibold">Created By:</span> {group.userName} ({group.userEmail})</p>

            <div className="flex justify-between mt-4">
             <Link to={`/update/${group.id}`}>
              <button
                className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition"
                onClick={() => handleUpdate(group._id)}
              >
                Update
              </button>
              </Link>
              <button
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
                onClick={() => handleDelete(group._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyGroup;