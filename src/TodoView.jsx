import { useParams } from "react-router-dom";
import TodoList from "./TodoList.jsx";

// This component is rendered by the "/:filter" route.
// It reads the filter from the URL and displays the matching todos.
export default function TodoView({ todos, onToggle, onDelete }) {
  // Get the current filter from the URL
  const { filter } = useParams();

  // Show todos based on the selected filter
  const visible = todos.filter((todo) => {
    if (filter === "active") {
      return !todo.done;
    }

    if (filter === "completed") {
      return todo.done;
    }

    return true; // "all" displays every todo
  });

  // Pass the filtered todos and event handlers to TodoList
  return (
    <TodoList
      todos={visible}
      onToggle={onToggle}
      onDelete={onDelete}
    />
  );
}