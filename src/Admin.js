import React from "react";

export default function Admin() {

  const addProject = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    await fetch("http://localhost:5000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    alert("Project added");
    e.target.reset();
  };

  const addClient = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    await fetch("http://localhost:5000/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    alert("Client added");
    e.target.reset();
  };

  return (
    <div style={{padding:20}}>
      <h1>Admin Panel</h1>

      <h3>Add Project</h3>
      <form onSubmit={addProject}>
        <input name="name" placeholder="Name" required /><br/>
        <input name="description" placeholder="Description" required /><br/>
        <input name="image" placeholder="Image URL" /><br/>
        <button>Add Project</button>
      </form>

      <h3>Add Client</h3>
      <form onSubmit={addClient}>
        <input name="name" placeholder="Name" required /><br/>
        <input name="designation" placeholder="Designation" required /><br/>
        <input name="description" placeholder="Description" required /><br/>
        <input name="image" placeholder="Image URL" /><br/>
        <button>Add Client</button>
      </form>
    </div>
  );
}
