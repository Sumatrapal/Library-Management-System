import { useState } from "react";

function AddBookForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    year: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.author) return;

    onAdd({
      ...form,
      id: Date.now()
    });

    setForm({ title: "", author: "", year: "" });
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />
      <input
        name="author"
        placeholder="Author"
        value={form.author}
        onChange={handleChange}
      />
      <input
        name="year"
        placeholder="Year"
        value={form.year}
        onChange={handleChange}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddBookForm;