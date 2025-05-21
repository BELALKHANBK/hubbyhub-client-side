import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import Swal from "sweetalert2";

const UpdateGroup = () => {
  const { id } = useParams();
  const navigate = useNavigate();
const [formData, setFormData] = useState({
  name: "",
  hobby: "",
  description: "",
  meetingLocation: "",
  maxMembers: 0,
  startDate: "",
  image: ""
});


  // ✅ Load previous data for editing
  useEffect(() => {
    fetch(`http://localhost:5000/groups/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data._id) {
          setFormData(data);
        } else {
          Swal.fire("Error", "Group not found", "error");
          navigate("/mygroup");
        }
      })
      .catch(() => {
        Swal.fire("Error", "Failed to load group", "error");
        navigate("/mygroup");
      });
  }, [id, navigate]);

  // ✅ Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ✅ Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
   try {
    const res = await fetch(`http://localhost:5000/groups/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      const errorData = await res.json();
      console.error("❌ Server error:", errorData);
      return;
    }

    const data = await res.json();
    console.log("✅ Updated:", data);
  } catch (err) {
    console.error("❌ Network error:", err);
  }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Update Group</h2>
      <form onSubmit={handleSubmit} className="space-y-4 text-black bg-white p-6 rounded-xl shadow-lg">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Group Name"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="hobby"
          value={formData.hobby}
          onChange={handleChange}
          placeholder="Hobby Type"
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Group Description"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="meetingLocation"
          value={formData.meetingLocation}
          onChange={handleChange}
          placeholder="Meeting Location"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="number"
          name="maxMembers"
          value={formData.maxMembers}
          onChange={handleChange}
          placeholder="Max Members"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="w-full border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Update Group
        </button>
      </form>
    </div>
  );
};

export default UpdateGroup;
