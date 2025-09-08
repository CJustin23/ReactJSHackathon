import React, { useState,useEffect } from 'react'
import './header.scss'


interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export default function Header() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Code a todo-list", done: true },
    { id: 2, text: "Learn React Typescript", done: false }
  ]);
  const [input, setInput] = useState("");
  const [moveDoneToEnd, setMoveDoneToEnd] = useState(true);

  const handleAdd = () => {
    if (input.trim() === "") return;
    setTodos([
      ...todos,
      { id: Date.now(), text: input, done: false }
    ]);
    setInput("");
  };

  const handleToggle = (id: number) => {
    setTodos(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };
  const handleUpdate = (id: number) => {
    const todoToUpdate = todos.find(todo => todo.id === id);
    if (todoToUpdate) {
        const newText = prompt("Cập nhật toDoList:", todoToUpdate.text);
        if (newText !== null && newText.trim() !== "") {
            setTodos(todos.map(todo => todo.id === id ? { ...todo, text: newText } : todo));
        }
    }
  }

  const handleDelete = (id: number) => {
    setTodos(todos => todos.filter(todo => todo.id !== id));
  };

  const sortedTodos = moveDoneToEnd
    ? [...todos].sort((a, b) => Number(a.done) - Number(b.done))
    : todos;
    
    
  return (
    <div className="todo-container">
      <div className="todo-box">
        <div className="todo-header">
          <h2>Todo List</h2>
          <p>Get things done, one item at a time</p>
        </div>
        <ul className="todo-list">
          {sortedTodos.map(todo => (
            <li key={todo.id} className={todo.done ? "done" : ""}>
              <span>{todo.text}</span>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => handleToggle(todo.id)}
                />
                
                <button
                className='update-btn'
                  onClick={() => handleUpdate(todo.id)}
                   
                  >
                    <i className="fa fa-pencil" aria-hidden="true"></i>
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(todo.id)}
    
                >
                 <i className="fa fa-trash" aria-hidden="true"></i>
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="todo-toggle">
          <span>Move done items at the end?</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={moveDoneToEnd}
              onChange={() => setMoveDoneToEnd(v => !v)}
            />
            <span className="slider"></span>
          </label>
        </div>
        <h4>Add to the todo list</h4>
        <div className="todo-input">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleAdd()}
          />
          <button onClick={handleAdd}>ADD ITEM</button>
        </div>
      </div>
    </div>
  )
}
