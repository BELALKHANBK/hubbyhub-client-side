import { useState } from "react";

const CreateGroup = () => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    location: "",
    maxMembers: "",
    startDate: "",
    image: "",
    userName: "Demo User", // 🔁 Later: From Auth
    userEmail: "demo@hobbyhub.com", // 🔁 Later: From Auth
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Group Created:", formData); // 🔁 Later: Post to server
    alert("Group created successfully (UI only)");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded mt-6">
      <h2 className="text-2xl font-bold mb-4">📌 Create a New Group</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        <input type="text" name="name" placeholder="Group Name" className="input" onChange={handleChange} required />
        
        <select name="category" onChange={handleChange} className="input" required>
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

        <textarea name="description" placeholder="Description" className="input" onChange={handleChange} required />

        <input type="text" name="location" placeholder="Meeting Location" className="input" onChange={handleChange} required />
        <input type="number" name="maxMembers" placeholder="Max Members" className="input" onChange={handleChange} required />
        <input type="date" name="startDate" className="input" onChange={handleChange} required />
        <input type="url" name="image" placeholder="Image URL" className="input" onChange={handleChange} required />

        <input type="text" name="userName" value={formData.userName} readOnly className="input bg-gray-100" />
        <input type="email" name="userEmail" value={formData.userEmail} readOnly className="input bg-gray-100" />

        <button type="submit" className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
          ➕ Create Group
        </button>
      </form>
    </div>
  );
};

export default CreateGroup;
