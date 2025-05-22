import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import Swal from "sweetalert2";

const UpdateGroup = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);

  // Load current group data
  useEffect(() => {
    fetch(`http://localhost:5000/groups/${id}`)
      .then(res => res.json())
      .then(data => setGroup(data));
  }, [id]);

  const handleChange = e => {
    setGroup({ ...group, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
     const { _id, ...updateData } = group; // ✅ _id বাদ দিয়ে বাকি ফিল্ড রাখলাম

  const res = await fetch(`http://localhost:5000/groups/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updateData),
  });

  const result = await res.json();

  if (res.ok && result.modifiedCount > 0) {
    Swal.fire("Updated!", "Group has been updated.", "success");
    navigate("/mygroup");
  } else {
    Swal.fire("Error", "Update failed.", "error");
  }
  };

  if (!group) return <p className="text-center mt-10">Loading group...</p>;

  return (
    <div className="max-w-lg mx-auto mt-8 bg-white p-6 rounded shadow dark:bg-gray-800 dark:text-white">
      <h2 className="text-2xl font-bold mb-4">Update Group</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="groupName"
          value={group.groupName}
          onChange={handleChange}
          placeholder="Group Name"
          required
          className="w-full border p-2 rounded"
        />
        <select
          name="hobbyCategory"
          value={group.hobbyCategory}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        >
          <option>Drawing & Painting</option>
          <option>Photography</option>
          <option>Video Gaming</option>
          <option>Cooking</option>
          <option>Reading</option>
          <option>Writing</option>
        </select>
        <textarea
          name="description"
          value={group.description}
          onChange={handleChange}
          placeholder="Description"
          required
          className="w-full border p-2 rounded"
        />
        <input
          name="meetingLocation"
          value={group.meetingLocation}
          onChange={handleChange}
          placeholder="Meeting Location"
          required
          className="w-full border p-2 rounded"
        />
        <input
          name="maxMembers"
          type="number"
          value={group.maxMembers}
          onChange={handleChange}
          placeholder="Max Members"
          required
          className="w-full border p-2 rounded"
        />
        <input
          name="startDate"
          type="date"
          value={group.startDate}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />
        <input
          name="imageUrl"
          value={group.imageUrl}
          onChange={handleChange}
          placeholder="Image URL"
          required
          className="w-full border p-2 rounded"
        />

        <input
          value={group.userName}
          readOnly
          className="w-full border p-2 rounded bg-gray-100"
        />
        <input
          value={group.userEmail}
          readOnly
          className="w-full border p-2 rounded bg-gray-100"
        />

        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded">
          Update Group
        </button>
      </form>
    </div>
  );
};

export default UpdateGroup;
