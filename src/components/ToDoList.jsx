import React, { useState } from "react";

const ToDoList = () => {
  const title = "My To-Do List";
  const user = { name: "Fawwaz", role: "Student" };

  // Gunakan useState agar React tahu kalau data berubah
  const [tasks, setTasks] = useState([
    "Belajar React",
    "Latihan ES6",
    "Bikin To-Do List",
  ]);

  const { name, role } = user;
  const [newTask, setNewTask] = useState("");

  // ✅ Arrow function + spread operator
  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]); // gabungkan task lama + task baru
    setNewTask("");
  };

  return (
    <div>
      <h2>{`${title} milik ${name} (${role})`}</h2>

      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Tambahkan tugas baru..."
      />
      <button onClick={addTask}>Tambah</button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{`${index + 1}. ${task}`}</li>
        ))}
      </ul>
    </div>
  );
};

export default ToDoList;
