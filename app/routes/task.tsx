import { useParams } from "react-router";

export default function Task() {
  const { id } = useParams();
  return <h1>Task #{id}</h1>;
}