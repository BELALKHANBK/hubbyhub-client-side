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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous error

    if (!user) {
      setError("Please login to create a group.");
      return;
    }

    if (parseInt(form.maxMembers) <= 0) {
      setError("Max Members must be greater than 0.");
      return;
    }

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

      if (!res.ok) throw new Error("Failed to create group");

      await res.json();
      Swal.fire("Successful!", "Your group has been created.", "success");
      navigate("/mygroup");
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong.");
    }
  };

  // Show message if user is not logged in
  if (!user) {
    return (
      <div className="max-w-lg mx-auto p-6 mt-6 bg-white dark:bg-gray-900 dark:text-white rounded shadow">
        <h2 className="text-2xl font-bold mb-4 text-center">Create a New Hobby Group</h2>
        <p className="text-red-500 text-center">গ্রুপ তৈরি করতে হলে আপনাকে লগইন করতে হবে।</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto p-6 mt-6 bg-white dark:bg-gray-900 dark:text-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Create a New Hobby Group</h2>
      {error && <p className="text-red-500 mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="groupName"
          onChange={handleChange}
          placeholder="Group Name"
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />

        <select
          name="hobbyCategory"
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
          onChange={handleChange}
          placeholder="Group Description"
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />

        <input
          name="meetingLocation"
          onChange={handleChange}
          placeholder="Meeting Location"
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />

        <input
          name="maxMembers"
          type="number"
          min="1"
          onChange={handleChange}
          placeholder="Max Members"
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />

        <input
          name="startDate"
          type="date"
          onChange={handleChange}
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />

        <input
          name="imageUrl"
          onChange={handleChange}
          placeholder="Image URL"
          required
          className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        />

        <input
          name="userName"
          value={user?.displayName || ""}
          readOnly
          className="w-full border p-2 rounded bg-gray-100 dark:bg-gray-700"
        />
        <input
          name="userEmail"
          value={user?.email || ""}
          readOnly
          className="w-full border p-2 rounded bg-gray-100 dark:bg-gray-700"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded"
        >
          ➕ Create Group
        </button>
      </form>
    </div>
  );
};

export default CreateGroup;
