import React, { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  // Load from localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      dueDate: dueDate,
      priority: priority
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setDueDate("");
    setPriority("Medium");
  };

  // Complete Task
  const completeTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Clear All
  const clearAllTasks = () => {
    setTasks([]);
  };

  // Filter Logic
  const filteredTasks = tasks.filter((t) => {
    if (filter === "Completed") return t.completed;
    if (filter === "Pending") return !t.completed;
    return true;
  });

  return (
    <div
      style={{
        textAlign: "center",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
        padding: "30px"
      }}
    >
      <h1>Smart Task Manager</h1>

      <p>Total Tasks: {tasks.length}</p>
      <p>
        Completed Tasks: {tasks.filter((t) => t.completed).length}
      </p>

      {/* Input */}
      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addTask();
        }}
        style={{
          padding: "10px",
          width: "200px",
          marginRight: "10px"
        }}
      />

      {/* Due Date */}
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        style={{
          padding: "10px",
          marginRight: "10px"
        }}
      />

      {/* Priority */}
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        style={{
          padding: "10px",
          marginRight: "10px"
        }}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button
        onClick={addTask}
        style={{
          padding: "10px",
          backgroundColor: "blue",
          color: "white",
          border: "none"
        }}
      >
        Add Task
      </button>

      <button
        onClick={clearAllTasks}
        style={{
          marginLeft: "10px",
          padding: "10px",
          backgroundColor: "red",
          color: "white",
          border: "none"
        }}
      >
        Clear All
      </button>

      {/* Filters */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setFilter("All")}>All</button>
        <button
          onClick={() => setFilter("Completed")}
          style={{ marginLeft: "10px" }}
        >
          Completed
        </button>
        <button
          onClick={() => setFilter("Pending")}
          style={{ marginLeft: "10px" }}
        >
          Pending
        </button>
      </div>

      {/* Task List */}
      <div style={{ marginTop: "30px" }}>
        {filteredTasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          filteredTasks.map((t) => (
            <div
              key={t.id}
              style={{
                margin: "10px auto",
                width: "500px",
                padding: "15px",
                backgroundColor: "white",
                borderRadius: "10px",
                boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
              }}
            >
              <h3
                style={{
                  textDecoration: t.completed
                    ? "line-through"
                    : "none"
                }}
              >
                {t.text}
              </h3>

              <p>Due Date: {t.dueDate || "Not Set"}</p>
              <p>Priority: {t.priority}</p>

              <button
                onClick={() => completeTask(t.id)}
                style={{
                  backgroundColor: "green",
                  color: "white",
                  border: "none",
                  padding: "8px"
                }}
              >
                Complete
              </button>

              <button
                onClick={() => deleteTask(t.id)}
                style={{
                  marginLeft: "10px",
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "8px"
                }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;