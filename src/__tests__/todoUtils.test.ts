import { describe, it, expect } from 'vitest';
import { validateTodoText, getFilteredTodos, getTodoStats } from '../utils/todoUtils';
import { type Todo } from '../types/todo';

const makeTodo = (overrides: Partial<Todo> = {}): Todo => ({
  id: 1,
  text: 'Test todo',
  completed: false,
  priority: 'medium',
  createdAt: new Date(),
  ...overrides,
});

describe('validateTodoText', () => {
  it('accepts valid text', () => {
    const result = validateTodoText('Buy groceries', []);
    expect(result.valid).toBe(true);
    expect(result.error).toBe('');
  });

  it('rejects empty text', () => {
    const result = validateTodoText('', []);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('empty');
  });

  it('rejects text that is too long', () => {
    const longText = 'a'.repeat(101);
    const result = validateTodoText(longText, []);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('100');
  });

  it('rejects duplicate todos', () => {
    const existing = [makeTodo({ text: 'Buy milk' })];
    const result = validateTodoText('Buy milk', existing);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('already exists');
  });
});

describe('getFilteredTodos', () => {
  const todos: Todo[] = [
    makeTodo({ id: 1, text: 'Active task', completed: false }),
    makeTodo({ id: 2, text: 'Done task', completed: true }),
    makeTodo({ id: 3, text: 'Another active', completed: false }),
  ];

  it('returns all todos when filter is "all"', () => {
    const result = getFilteredTodos(todos, 'all');
    expect(result).toHaveLength(3);
  });

  it('returns only active todos when filter is "active"', () => {
    const result = getFilteredTodos(todos, 'active');
    expect(result).toHaveLength(2);
    expect(result.every((t) => !t.completed)).toBe(true);
  });

  it('returns only completed todos when filter is "completed"', () => {
    const result = getFilteredTodos(todos, 'completed');
    expect(result).toHaveLength(1);
    expect(result.every((t) => t.completed)).toBe(true);
  });
});

describe('getTodoStats', () => {
  it('counts active and completed todos', () => {
    const todos: Todo[] = [
      makeTodo({ id: 1, completed: false, priority: 'high' }),
      makeTodo({ id: 2, completed: true, priority: 'medium' }),
      makeTodo({ id: 3, completed: false, priority: 'low' }),
    ];

    const stats = getTodoStats(todos);
    expect(stats.total).toBe(3);
    expect(stats.active).toBe(2);
    expect(stats.completed).toBe(1);
  });

  it('returns zeros for empty list', () => {
    const stats = getTodoStats([]);
    expect(stats.total).toBe(0);
    expect(stats.active).toBe(0);
    expect(stats.completed).toBe(0);
  });
});
