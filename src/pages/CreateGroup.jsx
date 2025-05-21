import { useContext, useState } from "react";
import toast from "react-hot-toast";

import { createGroup } from "../components/Server";
import { AuthContext } from "../provider/AuthContext";

const CreateGroup = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    location: "",
    maxMembers: "",
    startDate: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      userName: user.displayName,
      userEmail: user.email,
    };
    try {
      const result = await createGroup(payload);
      if (result.insertedId) {
        toast.success("Group created successfully!");
        setFormData({
          name: "", category: "", description: "",
          location: "", maxMembers: "", startDate: "", image: "",
        });
      } else {
        toast.error("Failed to create group.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error. Try again later.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white text-black shadow rounded mt-6">
      <h2 className="text-2xl font-bold mb-4">➕ Create a New Group</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        <input name="name" value={formData.name} onChange={handleChange}
          type="text" placeholder="Group Name"
          className="border p-2 rounded w-full" required />

        <select name="category" value={formData.category}
          onChange={handleChange} className="border p-2 rounded w-full" required>
          <option value="">Select Hobby Category</option>
          <option>Drawing & Painting</option>
          <option>Photography</option>
          <option>Video Gaming</option>
          <option>Fishing</option>
          <option>Running</option>
          <option>Cooking</option>
          <option>Reading</option>
          <option>Writing</option>
        </select>

        <textarea name="description" value={formData.description}
          onChange={handleChange} placeholder="Description"
          className="border p-2 rounded w-full" required />

        <input name="location" value={formData.location}
          onChange={handleChange} type="text"
          placeholder="Meeting Location"
          className="border p-2 rounded w-full" required />

        <input name="maxMembers" value={formData.maxMembers}
          onChange={handleChange} type="number"
          placeholder="Max Members"
          className="border p-2 rounded w-full" required />

        <input name="startDate" value={formData.startDate}
          onChange={handleChange} type="date"
          className="border p-2 rounded w-full" required />

        <input name="image" value={formData.image}
          onChange={handleChange} type="url"
          placeholder="Image URL"
          className="border p-2 rounded w-full" required />

        <button type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
          Create Group
        </button>
      </form>
    </div>
  );
};

export default CreateGroup;
