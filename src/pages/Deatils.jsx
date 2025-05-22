
import { useEffect, useState, useContext } from "react";


import JoinGroup from "./JoinGroup"; // তোমার custom hook বা service

import { Link, useNavigate, useParams } from "react-router";
import { AuthContext } from "../provider/AuthContext";

const Details = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const { joinGroup } = JoinGroup();

  const { id } = useParams();
  const [group, setGroup] = useState(null);

  // data featch
  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.id === parseInt(id));
        setGroup(found);
      });
  }, [id]);

//joine button han
  const handleJoin = () => {
    if (!user) {
      navigate("/register");
      return;
    }
    joinGroup(group);
    alert(" You’ve joined the group!");
  };

  // loading
  if (!group) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-xl text-gray-600">🔄 লোড হচ্ছে...</p>
      </div>
    );
  }


  const isExpired = new Date(group.startDate) < new Date();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <img
        src={group.image}
        alt={group.name}
        className="w-full h-64 object-cover rounded-xl mb-6"
      />
      <h2 className="text-4xl font-bold mb-2">{group.name}</h2>
      <p className="text-blue-600 font-semibold mb-4">
        ক্যাটাগরি: {group.category}
      </p>
      <p className="text-gray-700 text-lg mb-4">{group.description}</p>
      <p className="text-sm text-gray-500 mb-6">
        Start Date: {group.startDate}
      </p>

      <div className="mt-6 flex items-center gap-4">
        {isExpired ? (
          <p className="text-red-500 font-semibold text-lg">
             This group is no longer active.
          </p>
        ) : (
          <button
            onClick={handleJoin}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Join Group
          </button>
        )}

        <Link
          to="/"
          className="px-6 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Details;
