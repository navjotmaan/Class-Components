import React, { useState } from "react";

// eslint-disable-next-line react/function-component-definition, react/prop-types
const FunctionalInput = ({ name }) => {
  /*
    We declare two state variables and their setters,
    one to store the To-Do's
    and the other to store the value of the input field
  */
  const [todos, setTodos] = useState([
    { id: crypto.randomUUID(), text: "Just some demo tasks" },
    { id: crypto.randomUUID(), text: "As an example" },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const handleInputChange = (e) => {
    setInputVal(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTodos((todo) => [...todo, { id: crypto.randomUUID(), text: inputVal }]);
    setInputVal("");
  };

  const resubmit = () => {
    setTodos(
      todos.map((todo) =>
        todo.id === editingId ? { ...todo, text: editValue } : todo
      )
    );
    setEditingId(null);
    setEditValue("");
  };

  function editItem(id) {
    const item = todos.find((t) => t.id === id);
    setEditingId(id);
    setEditValue(item.text);
  }

  function deleteItem(key) {
    console.log(key);
    const arr = todos.filter((todo) => todo.id !== key);
    setTodos([...arr]);
  }

  return (
    <section>
      <h3>{name}</h3>
      {/* The input field to enter To-Do's */}
      <form onSubmit={handleSubmit}>
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
        <label htmlFor="task-entry">Enter a task: </label>
        <input
          type="text"
          name="task-entry"
          value={inputVal}
          onChange={handleInputChange}
        />
        <button type="submit">Submit</button>
      </form>
      <h4>All the tasks!</h4>
      <p>Total tasks: {todos.length}</p>
      {/* The list of all the To-Do's, displayed */}
      <ul>
        {todos.map((todo) =>
          editingId === todo.id ? (
            <li>
              <input
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
              />

              <button onClick={resubmit}>Resubmit</button>
            </li>
          ) : (
            <li key={todo.id}>
              {todo.text}
              <button onClick={() => deleteItem(todo.id)}>Delete</button>
              <button onClick={() => editItem(todo.id)}>Edit</button>
            </li>
          )
        )}
      </ul>
    </section>
  );
};

export default FunctionalInput;
