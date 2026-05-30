import { useState, useEffect } from "react";
import { Link } from "react-router";

type Task = {
  id: number;
  text: string;
  done: boolean;
};

function loadTasks(): Task[] {
  const raw = localStorage.getItem("todo-tasks");
  return raw ? JSON.parse(raw) : [];
}

function saveTasks(tasks: Task[]) {
  localStorage.setItem("todo-tasks", JSON.stringify(tasks));
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [input, setInput] = useState("");

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function handleAdd() {
    const text = input.trim();
    if (!text) return;
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setInput("");
  }

  function handleToggle(id: number) {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function handleDelete(id: number) {
    setTasks(tasks.filter(t => t.id !== id));
  }

  const done = tasks.filter(t => t.done).length;

  return (
    <div>
      <h1>//TODO list</h1>
      <p>{done} out of {tasks.length} tasks done</p>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && handleAdd()}
        placeholder="New task..."
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <Link to={`/tasks/${task.id}`}>{task.text}</Link>
            <button onClick={() => handleToggle(task.id)}>
              {task.done ? "↩" : "✓"}
            </button>
            <button onClick={() => handleDelete(task.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}