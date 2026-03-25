"use client";

import { useEffect, useState } from "react";

type Task = {
  id: number;
  text: string;
  completed: boolean;
};

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  // Load from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  const addTask = () => {
    if (!task.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTask("");
  };

  // Toggle complete
  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Delete task
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-black text-center mb-6">
        Task Manager
      </h1>

      {/* Input */}
      <div className="flex justify-center gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter a task..."
          className="text-black p-2 border rounded w-64"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <div className="text-black max-w-md mx-auto space-y-2">
        {tasks.length === 0 && (
          <p className="text-center text-gray-950">No tasks yet</p>
        )}

        {tasks.map((t) => (
          <div
            key={t.id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            <span
              onClick={() => toggleTask(t.id)}
              className={`cursor-pointer ${
                t.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {t.text}
            </span>

            <button
              onClick={() => deleteTask(t.id)}
              className="text-red-400 font-bold"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}