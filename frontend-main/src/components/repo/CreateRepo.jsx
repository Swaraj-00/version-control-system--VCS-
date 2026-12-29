import React, { useState } from "react";
import Navbar from "../Navbar";

const CreateRepo = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${import.meta.env.VITE_API_URL}/repo/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        owner: localStorage.getItem("userId"),
        name: name,
        description: description,
        visibility: true,
      }),
    });

    if (res.ok) {
      window.location.href = "/";
    } else {
      alert("Could not create repository");
    }
  };

  return (
    <>
      <Navbar />
      <form onSubmit={handleSubmit}>
        <h2>Create a Repository</h2>
        <input
          placeholder="Repository name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Create</button>
      </form>
    </>
  );
};

export default CreateRepo;