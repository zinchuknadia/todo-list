import { Link } from "react-router";

export default function Home() {
  return (
    <div>
      <h1>Home</h1>
      <Link to="/tasks">Go to task list</Link>
    </div>
  );
}
