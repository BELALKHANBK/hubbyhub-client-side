import { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../provider/AuthContext";
import { useNavigate, useParams } from "react-router";

const Deatils = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [group, setGroup] = useState(null);

  useEffect(() => {
    fetch(`https://hobbyhub-pi.vercel.app/groups/${id}`)
      .then(res => res.json())
      .then(data => setGroup(data));
  }, [id]);

  const handleJoin = () => {
    if (!user) {
      navigate("/register"); 
      return;
    }
    else{
      navigate('/')
    }

    const stored = JSON.parse(localStorage.getItem("joinedGroups")) || [];
    const alreadyJoined = stored.find(item => item._id === group._id);

    if (alreadyJoined) {
      Swal.fire("Already Joined", "You have already joined this group!", "info");
      return;
    }

    stored.push(group);
    localStorage.setItem("joinedGroups", JSON.stringify(stored));

    Swal.fire("Success!", "You’ve successfully joined the group.", "success");

    navigate("/allgroup"); //  Navigate after successful join
  };

  if (!group) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-lg text-gray-600">Loading group details...</p>
      </div>
    );
  }

  const today = new Date();
  const startDate = new Date(group.startDate);
  const isExpired = startDate < today;

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 md:p-8 bg-white dark:bg-gray-800 rounded shadow my-10">
      <img
        src={group.imageUrl}
        alt={group.groupName}
        className="w-full h-56 sm:h-64 md:h-72 lg:h-80 object-cover rounded mb-4"
      />

      <h2 className="text-2xl sm:text-3xl font-bold mb-2">{group.groupName}</h2>
      <p className="text-blue-600 font-semibold mb-2 text-sm sm:text-base">{group.hobbyCategory}</p>
      <p className="text-gray-700 dark:text-gray-300 mb-2 text-sm sm:text-base">{group.description}</p>
      <p className="text-gray-500 text-sm">
        <strong>Location:</strong> {group.meetingLocation}
      </p>
      <p className="text-gray-500 text-sm">
        <strong>Start Date:</strong> {group.startDate}
      </p>
      <p className="text-gray-500 mb-4 text-sm">
        <strong>Created By:</strong> {group.userName} ({group.userEmail})
      </p>

      <div className="mt-6">
        {isExpired ? (
          <p className="text-red-500 font-medium text-center text-sm sm:text-base">
             This group is no longer active.
          </p>
        ) : (
          <button
            onClick={handleJoin}
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded text-center text-sm sm:text-base"
          >
            Join Now
          </button>
        )}
      </div>
    </div>
  );
};

export default Deatils;
