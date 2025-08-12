// src/components/CreateGroup.jsx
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
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!user) {
      setError("Please Login");
      return;
    }
    if (parseInt(form.maxMembers) <= 0) {
      setError("Max Members 1");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...form,
        userName: user.displayName,
        userEmail: user.email
      };
      const res = await fetch("https://hobbyhub-pi.vercel.app/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("group not create");
      await res.json();
      Swal.fire("successs!", "group create successful", "success");
      navigate("/mygroup");
    } catch (err) {
      console.error(err);
      setError(err.message || "please current information");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto p-6 mt-6 bg-white dark:bg-gray-900 dark:text-white rounded shadow">
        <h2 className="text-2xl font-bold mb-4 text-center">Create a New Hobby Group</h2>
        <p className="text-red-500 text-center">group create korte login korun।</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 mt-6 bg-white dark:bg-gray-900 dark:text-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Create a New Hobby Group</h2>
      {error && <p className="text-red-500 mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="groupName"
          value={form.groupName}
          onChange={handleChange}
          placeholder="Group Name"
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />
        <select
          name="hobbyCategory"
          value={form.hobbyCategory}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        >
          <option value="">Select Hobby Category</option>
          <option>Drawing & Painting</option>
          <option>Photography</option>
          <option>Video Gaming</option>
          <option>Cooking</option>
          <option>Music</option>
          <option>Gardening</option>
        </select>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Group Description"
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />
        <input
          name="meetingLocation"
          value={form.meetingLocation}
          onChange={handleChange}
          placeholder="Meeting Location"
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />
        <input
          name="maxMembers"
          type="number"
          min="1"
          value={form.maxMembers}
          onChange={handleChange}
          placeholder="Max Members"
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />
        <input
          name="startDate"
          type="date"
          value={form.startDate}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />
        <input
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
          placeholder="Image URL"
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded"
        >
          {loading ? "Creating..." : "➕ Create Group"}
        </button>
      </form>
    </div>
  );
};

export default CreateGroup;
