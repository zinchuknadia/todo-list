import { useParams, Link } from "react-router";
import styles from "./task.module.css";

type Task = {
  id: number;
  text: string;
  done: boolean;
};

export default function Task() {
  const { id } = useParams();

  const raw = localStorage.getItem("todo-tasks");
  const tasks: Task[] = raw ? JSON.parse(raw) : [];
  const task = tasks.find(t => t.id === Number(id));

  if (!task) {
    return (
      <div className={styles.container}>
        <p>No task found</p>
        <Link to="/tasks" className={styles.back}>← Back to list</Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{task.text}</h1>
      <p className={styles.status}>Status: {task.done ? "Done ✓" : "In progress"}</p>
      <Link to="/tasks" className={styles.back}>← Back to list</Link>
    </div>
  );
}