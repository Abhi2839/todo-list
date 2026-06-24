import React, { useState } from 'react';

export default function AddTodos(props) {

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = (e) => {

    e.preventDefault();

    if (!title || !desc) {
      alert("Title or Description cannot be blank");
      return;
    }

    props.addTodo(title, desc);

    setTitle("");
    setDesc("");
  };

  return (
    <div className="container my-4">

      <div className="card shadow p-4">

        <h3 className="text-primary mb-3">
          Add New Todo
        </h3>

        <form onSubmit={submit}>

          <div className="mb-3">
            <label className="form-label">
              Todo Title
            </label>

            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Description
            </label>

            <textarea
              className="form-control"
              rows="3"
              value={desc}
              onChange={(e) =>
                setDesc(e.target.value)
              }
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Add Todo
          </button>

        </form>

      </div>

    </div>
  );
}