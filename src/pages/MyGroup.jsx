import { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../provider/AuthContext";
import { useNavigate } from "react-router";

const MyGroup = () => {
  const { user } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);
  const navigate = useNavigate();

  //  গ্রুপ লোড
  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await fetch("http://localhost:5000/groups");
        const data = await res.json();

        const myGroups = data.filter(
          g => g.userEmail?.toLowerCase() === user.email?.toLowerCase()
        );
        setGroups(myGroups);
      } catch (error) {
        console.error("Error fetching groups:", error);
        Swal.fire("Error", "Failed to load your groups", "error");
      }
    };

    if (user?.email) {
      fetchGroups();
    }
  }, [user]);

  //  ডিলিট হ্যান্ডলার
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "This will permanently delete the group.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`http://localhost:5000/groups/${id}`, {
          method: "DELETE",
        });
        const data = await res.json();

        if (data.deletedCount > 0) {
          Swal.fire("Deleted!", "Your group has been deleted.", "success");
          setGroups(prev => prev.filter(group => group._id !== id));
        } else {
          Swal.fire("Error", "Failed to delete the group.", "error");
        }
      } catch (error) {
        console.error("Error deleting group:", error);
        Swal.fire("Error", "Something went wrong while deleting.", "error");
      }
    }
  };

  //  আপডেট রিডাইরেক্ট
  const handleUpdate = (id) => {
    navigate(`/updateGro/${id}`);
  };

  return (
    <div className="p-4 min-h-screen dark:bg-gray-900 dark:text-white">
      <h2 className="text-3xl font-bold mb-6 text-center"> My Created Groups</h2>

      {groups.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400">
          You haven't created any groups yet.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map(group => (
            <div
              key={group._id}
              className="border rounded-xl shadow-lg p-4 bg-white dark:bg-gray-800"
            >
              <img
                src={group.imageUrl}
                alt={group.groupName}
                className="w-full h-48 object-cover rounded mb-4"
              />
              <h3 className="text-xl font-bold mb-1">{group.groupName}</h3>
              <p><span className="font-semibold">Hobby:</span> {group.hobbyCategory}</p>
              <p><span className="font-semibold">Description:</span> {group.description}</p>
              <p><span className="font-semibold">Location:</span> {group.meetingLocation}</p>
              <p><span className="font-semibold">Max Members:</span> {group.maxMembers}</p>
              <p><span className="font-semibold">Start Date:</span> {group.startDate}</p>
              <p><span className="font-semibold">Created By:</span> {group.userName} ({group.userEmail})</p>

              <div className="flex justify-between mt-4">
                <button
                  onClick={() => handleUpdate(group._id)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                >
                   Update
                </button>
                <button
                  onClick={() => handleDelete(group._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                   Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyGroup;
