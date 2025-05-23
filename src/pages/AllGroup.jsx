import { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../provider/AuthContext";
import { Link, useNavigate } from "react-router";


const AllGroup = () => {
  const [groups, setGroups] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // group load korar jonno
  useEffect(() => {
    fetch("http://localhost:5000/groups")
      .then(res => res.json())
      .then(data => setGroups(data));
  }, []);

  // group join korar function
  const handleJoin = (group) => {
    if (!user) {
      navigate("/login"); //login na thakle redirect korbe
      return;
    }

    const stored = JSON.parse(localStorage.getItem("joinedGroups")) || [];
    const alreadyJoined = stored.find(item => item._id === group._id);

    if (alreadyJoined) {
      Swal.fire("Already Joined", "আপনি ইতিমধ্যেই এই গ্রুপে জয়েন করেছেন!", "info");
      return;
    }

    stored.push(group);
    localStorage.setItem("joinedGroups", JSON.stringify(stored));
    Swal.fire("Joined!", "গ্রুপে জয়েন সফল হয়েছে।", "success");
  };

  //jodhi user login nathake tahole 
  if (!user) {
    return (
      <div className="text-center mt-10">
        <p className="text-lg text-red-500 mb-2">
          দয়া করে গ্রুপগুলো দেখতে <Link to="/login" className="text-blue-600 underline">লগইন</Link> করুন।
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8 dark:text-white"> All Group</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map(group => {
          const today = new Date();
          const startDate = new Date(group.startDate);
          const isExpired = startDate < today;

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
                <h3 className="text-xl font-bold mb-1 dark:text-white">{group.groupName}</h3>
                <p className="text-blue-600 font-medium mb-1">{group.hobbyCategory}</p>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                  {group.description?.slice(0, 100)}...
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                {isExpired ? (
                  <p className="text-red-500 font-medium text-center">⛔ এই গ্রুপের সময়সীমা শেষ</p>
                ) : (
                  <>
                    <Link
                      to={`/deatils/${group._id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded"
                    >
                      বিস্তারিত দেখুন
                    </Link>
                  
                  </>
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
