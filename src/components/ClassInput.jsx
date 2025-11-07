/* eslint-disable react/destructuring-assignment */
import React, { Component } from "react";

class ClassInput extends Component {
  constructor(props) {
    super(props);

    this.state = {
      todos: [
        { id: crypto.randomUUID(), text: "Just some demo tasks" },
        { id: crypto.randomUUID(), text: "As an example" },
      ],
      inputVal: "",
      editingId: null,
      editValue: "",
    };

    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.deleteItem = this.deleteItem.bind(this);
    this.editItem = this.editItem.bind(this);
    this.resubmit = this.resubmit.bind(this);
  }

  handleInputChange(e) {
    this.setState({ inputVal: e.target.value });
  }

  handleSubmit(e) {
    e.preventDefault();
    this.setState((state) => ({
      todos: [
        ...state.todos,
        { id: crypto.randomUUID(), text: state.inputVal },
      ],
      inputVal: "",
    }));
  }

  editItem(id) {
    const item = this.state.todos.find((t) => t.id === id);
    this.setState({
      editingId: id,
      editValue: item.text,
    });
  }

  resubmit() {
    this.setState((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === state.editingId ? { ...todo, text: state.editValue } : todo
      ),
      editingId: null,
      editValue: "",
    }));
  }

  deleteItem(id) {
    this.setState((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    }));
  }

  render() {
    return (
      <section>
        {/* eslint-disable-next-line react/prop-types */}
        <h3>{this.props.name}</h3>
        {/* The input field to enter To-Do's */}
        <form onSubmit={this.handleSubmit}>
          {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
          <label htmlFor="task-entry">Enter a task: </label>
          <input
            type="text"
            name="task-entry"
            value={this.state.inputVal}
            onChange={this.handleInputChange}
          />
          <button type="submit">Submit</button>
        </form>
        <h4>All the tasks!</h4>

        <Count count={this.state.todos.length} />

        {/* The list of all the To-Do's, displayed */}
        <ul>
          {this.state.todos.map((todo) =>
            this.state.editingId === todo.id ? (
              <li key={todo.id}>
                <input
                  value={this.state.editValue}
                  onChange={(e) => this.setState({ editValue: e.target.value })}
                />
                <button onClick={this.resubmit}>Resubmit</button>
              </li>
            ) : (
              <li key={todo.id}>
                {todo.text}
                <button type="button" onClick={() => this.deleteItem(todo.id)}>
                  Delete
                </button>
                <button onClick={() => this.editItem(todo.id)}>Edit</button>
              </li>
            )
          )}
        </ul>
      </section>
    );
  }
}

export default ClassInput;

export class Count extends Component {
  render() {
    return <p>Total tasks: {this.props.count}</p>;
  }
}
