
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n/config';
import { LanguageProvider } from '../contexts/LanguageContext';
import TaskForm from '../components/TaskForm';

describe('TaskForm', () => {
  const mockOnSubmit = vi.fn();
  const mockOnCancel = vi.fn();

  const renderWithProviders = (ui: React.ReactElement) => {
    return render(
      <I18nextProvider i18n={i18n}>
        <LanguageProvider>
          {ui}
        </LanguageProvider>
      </I18nextProvider>
    );
  };

  it('renders form fields', () => {
    renderWithProviders(
      <TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />
    );

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
  });

  it('validates required title field', () => {
    renderWithProviders(
      <TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />
    );

    const submitButton = screen.getByText(/create task/i);
    fireEvent.click(submitButton);

    expect(mockOnSubmit).not.toHaveBeenCalled();
    expect(screen.getByText(/title is required/i)).toBeInTheDocument();
  });

  it('calls onSubmit with form data', () => {
    renderWithProviders(
      <TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />
    );

    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: 'Test Task' }
    });

    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: 'Test Description' }
    });

    fireEvent.click(screen.getByText(/create task/i));

    expect(mockOnSubmit).toHaveBeenCalledWith({
      title: 'Test Task',
      description: 'Test Description',
      status: 'pending'
    });
  });
});
