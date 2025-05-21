// src/pages/CreateGroup.jsx
import { useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../provider/AuthContext";
import { useNavigate } from "react-router";


const CreateGroup = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    groupName: "",
    hobbyCategory: "",
    description: "",
    meetingLocation: "",
    maxMembers: "",
    startDate: "",
    imageUrl: ""
  });
  const [error, setError] = useState("");

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        userName: user.displayName,
        userEmail: user.email
      };
      const res = await fetch("http://localhost:5000/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Failed to create");
      await res.json();
      navigate("/mygroup"); // বা wherever
           Swal.fire('Successful!', 'Your group has been create.', 'success');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white text-black mt-4 rounded shadow">
      <h2 className="text-2xl mb-4">Create Group</h2>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="groupName" onChange={handleChange} placeholder="Group Name" required className="w-full border p-2 rounded" />
        <select name="hobbyCategory" onChange={handleChange} required className="w-full border p-2 rounded">
          <option value="">Select Category</option>
          <option>Drawing & Painting</option>
          <option>Photography</option>
          <option>Video Gaming</option>
          <option>Cooking</option>
          {/* etc */}
        </select>
        <textarea name="description" onChange={handleChange} placeholder="Description" required className="w-full border p-2 rounded" />
        <input name="meetingLocation" onChange={handleChange} placeholder="Meeting Location" required className="w-full border p-2 rounded" />
        <input name="maxMembers" type="number" onChange={handleChange} placeholder="Max Members" required className="w-full border p-2 rounded" />
        <input name="startDate" type="date" onChange={handleChange} required className="w-full border p-2 rounded" />
        <input name="imageUrl" onChange={handleChange} placeholder="Image URL" required className="w-full border p-2 rounded" />

        <input name="userName" value={user.displayName} readOnly className="w-full border p-2 rounded bg-gray-100" />
        <input name="userEmail" value={user.email} readOnly className="w-full border p-2 rounded bg-gray-100" />

        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
          Create
        </button>
      </form>
    </div>
  );
};

export default CreateGroup;
