import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const Update = () => {
  const { id } = useParams();
  const [group, setGroup] = useState(null);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((g) => g.id === parseInt(id));
        setGroup(found);
      });
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const updatedGroup = {
      name: form.name.value,
      category: form.category.value,
      description: form.description.value,
    };

    console.log("Updated Group Data:", updatedGroup);

    // ekhane backend update call korbe future-e
    alert("Group updated successfully (Demo only)!");
  };

  if (!group) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="max-w-xl text-black mx-auto px-4 py-10">
      <h2 className="text-2xl font-semibold mb-6 text-white text-center"> Update Group</h2>
      <form onSubmit={handleUpdate} className="space-y-4 bg-white p-6 rounded shadow">
        <div>
          <label className="block font-medium">Group Name</label>
          <input
            defaultValue={group.name}
            name="name"
            type="text"
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div>
          <label className="block font-medium">Category</label>
          <input
            defaultValue={group.category}
            name="category"
            type="text"
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div>
          <label className="block font-medium">Description</label>
          <textarea
            defaultValue={group.description}
            name="description"
            rows="3"
            className="w-full border px-3 py-2 rounded"
          ></textarea>
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Update Group
        </button>
      </form>
    </div>
  );
};

export default Update;
