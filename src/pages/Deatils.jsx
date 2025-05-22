// src/pages/Details.jsx
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { useEffect, useState, useContext } from "react";
import JoinGroup from "./JoinGroup";
import { AuthContext } from "../provider/AuthContext";
import { Link, useNavigate, useParams } from "react-router";

const Details = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const { joinGroup } = JoinGroup();

  const { id } = useParams();
  const [group, setGroup] = useState(null);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.id === parseInt(id));
        setGroup(found);
      });
  }, [id]);

  const handleJoin = () => {
    if (!user) {
      navigate("/register");
      return;
    }
    joinGroup(group);
    alert(" You’ve joined the group!");
  };

  if (!group) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-xl text-gray-600">🔄 লোড হচ্ছে...</p>
      </div>
    );
  }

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
      <p className="text-gray-700 text-lg">{group.description}</p>

      <div className="mt-6 flex items-center gap-4">
        <button
  data-tooltip-id="join-tooltip"
  data-tooltip-content={user ? "Click to join!" : "Please login first!"}
  onClick={handleJoin}
>
  Join Group
</button>
<Tooltip id="join-tooltip" />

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
