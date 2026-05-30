import { useParams, Link } from "react-router";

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
      <div>
        <p>No task found</p>
        <Link to="/tasks">← Back to list</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{task.text}</h1>
      <p>Status: {task.done ? "Done ✓" : "In progress"}</p>
      <Link to="/tasks">← Back to list</Link>
    </div>
  );
}