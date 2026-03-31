import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoApp from '../components/TodoApp';

describe('TodoApp', () => {
  it('renders the app title', () => {
    render(<TodoApp />);
    expect(screen.getByText('Todo App')).toBeDefined();
  });

  it('renders input and add button', () => {
    render(<TodoApp />);
    expect(screen.getByPlaceholderText('What needs to be done?')).toBeDefined();
    expect(screen.getByText('Add')).toBeDefined();
  });

  it('can add a new todo', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByPlaceholderText('What needs to be done?');
    await user.type(input, 'Buy groceries');
    await user.click(screen.getByText('Add'));

    expect(screen.getByText('Buy groceries')).toBeDefined();
  });

  it('shows error for empty input', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    await user.click(screen.getByText('Add'));
    expect(screen.getByText(/empty/i)).toBeDefined();
  });

  it('shows filter buttons', () => {
    render(<TodoApp />);
    expect(screen.getByText(/All/)).toBeDefined();
    expect(screen.getByText(/Active/)).toBeDefined();
    expect(screen.getByText(/Completed/)).toBeDefined();
  });
});
