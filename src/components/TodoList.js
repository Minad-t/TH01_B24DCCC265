import React, { useState } from "react";

function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  const removeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ marginBottom: "40px" }}>
      <h2>Bài 3: Danh sách công việc</h2>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Nhập công việc..."
        style={{ padding: "8px", width: "200px" }}
      />
      <button onClick={addTask} style={{ marginLeft: "10px" }}>
        Thêm
      </button>
      <ul>
        {tasks.map((t, index) => (
          <li key={index}>
            {t}{" "}
            <button onClick={() => removeTask(index)} style={{ color: "red" }}>
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
