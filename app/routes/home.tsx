import { Link } from "react-router";
import styles from "./home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Home</h1>
      <Link to="/tasks" className={styles.link}>Go to task list</Link>
    </div>
  );
}
