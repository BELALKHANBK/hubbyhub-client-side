import { useEffect, useState } from "react";

const MyGroup = () => {
    ///revove card
const handleRemove = (id) => {
  const stored = JSON.parse(localStorage.getItem("joinedGroups")) || [];
  const updated = stored.filter(group => group.id !== id);
  localStorage.setItem("joinedGroups", JSON.stringify(updated));
  setGroups(updated);
};
/////
const [editingGroup, setEditingGroup] = useState(null);
const [editData, setEditData] = useState({ name: "", description: "" });

const handleEditClick = (group) => {
  setEditingGroup(group.id);
  setEditData({ name: group.name, description: group.description });
};

const handleUpdate = (id) => {
  const stored = JSON.parse(localStorage.getItem("joinedGroups")) || [];
  const updated = stored.map(group =>
    group.id === id ? { ...group, name: editData.name, description: editData.description } : group
  );
  localStorage.setItem("joinedGroups", JSON.stringify(updated));
  setGroups(updated);
  setEditingGroup(null);
};



/////
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("joinedGroups")) || [];
    setGroups(stored);
  }, []);

  if (groups.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-lg text-gray-500"> Please joine your group.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6">My Joined Groups</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map((group) => (
          <div key={group.id} className="bg-white rounded shadow p-4">
            <img src={group.image} alt={group.name} className="h-40 w-full object-cover rounded mb-3" />
            <h3 className="text-xl font-semibold">{group.name}</h3>
            <p className="text-gray-600">{group.description}</p>
            <button onClick={() => handleRemove(group.id)} className="mt-3 px-3 py-1 bg-red-500 text-white rounded"> Remove</button>
         {editingGroup === group.id ? (
  <div className="mt-3 text-black">
    <input
      type="text"
      value={editData.name}
      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
      className="border p-1 w-full mb-2"
    />
    <textarea
      value={editData.description}
      onChange={(e) => setEditData({ ...editData, description: e.target.value })}
      className="border p-1 w-full mb-2"
    />
    <button onClick={() => handleUpdate(group.id)} className="bg-green-500 text-white px-3 py-1 rounded">
      Save
    </button>
  </div>
) : (
  <button
    onClick={() => handleEditClick(group)}
    className="mt-3 px-6 py-1 ml-4 bg-blue-500 text-white rounded"
  >
    Edit
  </button>
)}

          </div>
        ))}
      </div>



    </div>
  );
};

export default MyGroup;
