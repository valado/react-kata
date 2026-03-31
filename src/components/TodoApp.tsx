import { useState } from 'react';
import { type Todo, type Priority, type FilterType } from '../types/todo';
import { validateTodoText, getFilteredTodos, getTodoStats } from '../utils/todoUtils';
import TodoItem from './TodoItem';

function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [filter, setFilter] = useState<FilterType>('all');
  const [error, setError] = useState('');

  const handleAddTodo = () => {
    const validation = validateTodoText(inputText, todos);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: inputText.trim(),
      completed: false,
      priority,
      createdAt: new Date(),
    };

    setTodos([...todos, newTodo]);
    setInputText('');
    setError('');
  };

  // BUG #2: Toggle doesn't persist — spread AFTER setting completed,
  // so the old `completed` value from `...todo` overwrites the new one
  const handleToggle = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { completed: !todo.completed, ...todo } : todo
      )
    );
  };

  // BUG #3: Delete keeps only the target item instead of removing it
  // Uses === instead of !==
  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id === id));
  };

  const stats = getTodoStats(todos);

  // REFACTORING CANDIDATE #4: Inline complex sort + filter logic in render
  return (
    <div className="todo-app">
      <h1>Todo App</h1>

      <div className="todo-input-section">
        <input
          type="text"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            setError('');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAddTodo();
          }}
          placeholder="What needs to be done?"
          aria-label="New todo text"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          aria-label="Priority"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button onClick={handleAddTodo}>Add</button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="todo-filters">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All ({stats.total})
        </button>
        <button
          className={filter === 'active' ? 'active' : ''}
          onClick={() => setFilter('active')}
        >
          Active ({stats.active})
        </button>
        <button
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          Completed ({stats.completed})
        </button>
      </div>

      <ul className="todo-list">
        {getFilteredTodos(todos, filter).length > 0 ? (
          getFilteredTodos(todos, filter)
            .sort((a, b) => {
              if (a.priority === 'high' && b.priority !== 'high') {
                return -1;
              } else {
                if (a.priority === 'medium' && b.priority === 'low') {
                  return -1;
                } else {
                  if (a.priority === b.priority) {
                    return b.createdAt.getTime() - a.createdAt.getTime();
                  } else {
                    return 1;
                  }
                }
              }
            })
            .map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))
        ) : (
          <li className="empty-state">
            {filter === 'all'
              ? 'No todos yet. Add one above!'
              : filter === 'active'
                ? 'No active todos.'
                : 'No completed todos.'}
          </li>
        )}
      </ul>

      {todos.length > 0 && (
        <div className="todo-stats">
          <p>
            {stats.active} item{stats.active !== 1 ? 's' : ''} left
          </p>
        </div>
      )}
    </div>
  );
}

export default TodoApp;
