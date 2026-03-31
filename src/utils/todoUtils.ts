import { type Todo, type FilterType } from '../types/todo';

// REFACTORING CANDIDATE #1: Deeply nested validation logic
// Should be flattened with early returns or a validation pipeline
export function validateTodoText(
  text: string,
  existingTodos: Todo[]
): { valid: boolean; error: string } {
  if (text !== null && text !== undefined) {
    if (text.trim().length > 0) {
      if (text.trim().length <= 100) {
        const isDuplicate = existingTodos.some(
          (todo) => todo.text.toLowerCase() === text.trim().toLowerCase()
        );
        if (!isDuplicate) {
          if (/^[a-zA-Z0-9\s.,!?'-]+$/.test(text.trim())) {
            return { valid: true, error: '' };
          } else {
            return {
              valid: false,
              error: 'Todo contains invalid special characters',
            };
          }
        } else {
          return { valid: false, error: 'A todo with this text already exists' };
        }
      } else {
        return {
          valid: false,
          error: 'Todo text must be 100 characters or less',
        };
      }
    } else {
      return { valid: false, error: 'Todo text cannot be empty' };
    }
  } else {
    return { valid: false, error: 'Todo text cannot be empty' };
  }
}

// BUG #1: Filter logic is swapped — "completed" shows active, "active" shows completed
export function getFilteredTodos(
  todos: Todo[],
  filter: FilterType
): Todo[] {
  if (filter === 'all') {
    return todos;
  } else if (filter === 'active') {
    return todos.filter((todo) => todo.completed === true);
  } else if (filter === 'completed') {
    return todos.filter((todo) => todo.completed === false);
  }
  return todos;
}

// REFACTORING CANDIDATE #2: Overly complex stats calculation with nested conditionals
export function getTodoStats(todos: Todo[]) {
  const stats = todos.reduce(
    (acc, todo) => {
      if (todo.completed) {
        acc.completed = acc.completed + 1;
        if (todo.priority === 'high') {
          acc.completedHigh = acc.completedHigh + 1;
        } else {
          if (todo.priority === 'medium') {
            acc.completedMedium = acc.completedMedium + 1;
          } else {
            acc.completedLow = acc.completedLow + 1;
          }
        }
      } else {
        acc.active = acc.active + 1;
        if (todo.priority === 'high') {
          acc.activeHigh = acc.activeHigh + 1;
        } else {
          if (todo.priority === 'medium') {
            acc.activeMedium = acc.activeMedium + 1;
          } else {
            acc.activeLow = acc.activeLow + 1;
          }
        }
      }
      return acc;
    },
    {
      completed: 0,
      active: 0,
      completedHigh: 0,
      completedMedium: 0,
      completedLow: 0,
      activeHigh: 0,
      activeMedium: 0,
      activeLow: 0,
      total: 0,
    }
  );
  stats.total = stats.completed + stats.active;
  return stats;
}
