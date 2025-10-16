import React, { useState } from "react";

function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div style={{ textAlign: "center", background: "#e6f0ff", minHeight: "100vh", padding: "50px" }}>
      <h2 style={{ color: "#3366ff" }}>📝 To-Do List</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
        style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
      />
      <button
        onClick={addTask}
        style={{
          marginLeft: "8px",
          padding: "8px 12px",
          borderRadius: "6px",
          border: "none",
          background: "#3366ff",
          color: "white",
          cursor: "pointer",
        }}
      >
        Add
      </button>

      <ul style={{ listStyle: "none", marginTop: "20px", padding: 0 }}>
        {tasks.map((item, i) => (
          <li key={i} style={{ background: "white", margin: "6px auto", padding: "8px", borderRadius: "8px", width: "250px" }}>
            {i + 1}. {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;