import { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../provider/AuthContext";
import { Link, useNavigate } from "react-router";

const AllGroup = () => {
  const [groups, setGroups] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // সব গ্রুপ লোড করার জন্য
  useEffect(() => {
    fetch("http://localhost:5000/groups")
      .then(res => res.json())
      .then(data => setGroups(data));
  }, []);

  // গ্রুপে জয়েন করার ফাংশন
  const handleJoin = (group) => {
    if (!user) {
      navigate("/login"); // লগইন না থাকলে রিডাইরেক্ট করবে
      return;
    }

    const stored = JSON.parse(localStorage.getItem("joinedGroups")) || [];
    const alreadyJoined = stored.find(item => item._id === group._id);

    if (alreadyJoined) {
      Swal.fire("Already Joined", "তুমি ইতোমধ্যে এই গ্রুপে জয়েন করেছো!", "info");
      return;
    }

    stored.push(group);
    localStorage.setItem("joinedGroups", JSON.stringify(stored));
    Swal.fire("Joined!", "তুমি সফলভাবে গ্রুপে জয়েন করেছো।", "success");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">সকল গ্রুপ</h2>

      {/* রেস্পনসিভ গ্রিড */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map(group => {
          const today = new Date();
          const startDate = new Date(group.startDate);
          const isExpired = startDate < today; // গ্রুপের সময় পেরিয়ে গেছে কিনা

          return (
            <div
              key={group._id}
              className="bg-white dark:bg-gray-800 p-4 rounded shadow flex flex-col justify-between"
            >
              <img
                src={group.imageUrl}
                alt={group.groupName}
                className="h-48 w-full object-cover rounded"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/400x200?text=No+Image";
                }}
              />

              <div className="mt-4 flex-grow">
                <h3 className="text-xl font-bold mb-1">{group.groupName}</h3>
                <p className="text-blue-600 font-medium mb-1">{group.hobbyCategory}</p>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                  {group.description?.slice(0, 100)}...
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <Link
                  to={`/deatils/${group._id}`}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded"
                >
                  বিস্তারিত দেখুন
                </Link>

                {isExpired ? (
                  <p className="text-red-500 font-medium text-center">
                     এই গ্রুপটি শেষ হয়ে গেছে
                  </p>
                ) : (
                  <button
                    onClick={() => handleJoin(group)}
                    className="bg-green-600 hover:bg-green-700 text-white py-2 rounded"
                  >
                    জয়েন করুন
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllGroup;
