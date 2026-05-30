import { useState, useEffect } from "react";
import { Link } from "react-router";
import styles from "./tasks.module.css";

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
    <div className={styles.container}>
      <h1>//TODO list</h1>
      <p className={styles.counter}>{done} out of {tasks.length} tasks done</p>

      <div className={styles.inputRow}>
        <input
          className={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAdd()}
          placeholder="New task..."
        />
        <button className={styles.addBtn} onClick={handleAdd}>Add</button>
      </div>

      <ul className={styles.list}>
        {tasks.map(task => (
          <li key={task.id} className={`${styles.item} ${task.done ? styles.done : ""}`}>
            <Link to={`/tasks/${task.id}`} className={styles.link}>{task.text}</Link>
            <button className={styles.btn} onClick={() => handleToggle(task.id)}>
              {task.done ? "↩" : "✓"}
            </button>
            <button className={styles.btn} onClick={() => handleDelete(task.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}