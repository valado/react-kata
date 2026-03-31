import { type Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

// REFACTORING CANDIDATE #3: Nested ternaries for priority — should use a lookup map
function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const priorityLabel =
    todo.priority === 'high'
      ? '🔴 High'
      : todo.priority === 'medium'
        ? '🟡 Medium'
        : todo.priority === 'low'
          ? '🟢 Low'
          : '⚪ Unknown';

  const priorityClass =
    todo.priority === 'high'
      ? 'priority-high'
      : todo.priority === 'medium'
        ? 'priority-medium'
        : todo.priority === 'low'
          ? 'priority-low'
          : 'priority-unknown';

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      <span className="todo-text">{todo.text}</span>
      <span className={`todo-priority ${priorityClass}`}>{priorityLabel}</span>
      <button
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.text}"`}
      >
        ✕
      </button>
    </li>
  );
}

export default TodoItem;
