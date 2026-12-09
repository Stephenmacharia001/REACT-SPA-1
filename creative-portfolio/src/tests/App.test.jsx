import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import App from '../App';

describe('Portfolio Platform SPA', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  test('renders header and initial projects on the landing page', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByText('Nairobi Tech Hub Rebrand')).toBeInTheDocument();
    expect(screen.getByText('Savanna E-Commerce App')).toBeInTheDocument();
    expect(screen.getByText('Kilimani Architecture Web')).toBeInTheDocument();
  });

  test('filters projects dynamically when typing in the search bar', () => {
    render(<App />);
    const searchInput = screen.getByLabelText('Search Projects');

    fireEvent.change(searchInput, { target: { value: 'Savanna' } });

    expect(screen.getByText('Savanna E-Commerce App')).toBeInTheDocument();
    expect(screen.queryByText('Nairobi Tech Hub Rebrand')).not.toBeInTheDocument();
  });

  test('filters projects when clicking category filter pills', () => {
    render(<App />);
    const brandingPill = screen.getByRole('button', { name: 'Branding' });

    fireEvent.click(brandingPill);

    expect(screen.getByText('Nairobi Tech Hub Rebrand')).toBeInTheDocument();
    expect(screen.queryByText('Savanna E-Commerce App')).not.toBeInTheDocument();
    expect(screen.queryByText('Kilimani Architecture Web')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    expect(screen.getByText('Savanna E-Commerce App')).toBeInTheDocument();
  });

  test('displays empty state when no projects match search and category', () => {
    render(<App />);
    const searchInput = screen.getByLabelText('Search Projects');

    fireEvent.change(searchInput, { target: { value: 'NonExistentProject123' } });

    expect(screen.getByText(/no projects found/i)).toBeInTheDocument();
  });

  test('adds a new project dynamically and persists it to localStorage', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/project title/i), {
      target: { value: 'Solar Grid Monitor' },
    });
    fireEvent.change(screen.getByLabelText(/client name/i), {
      target: { value: 'KPLC Innovation' },
    });
    fireEvent.change(screen.getByLabelText('Category'), {
      target: { value: 'Web Development' },
    });
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: 'Real-time energy analytics dashboard.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /publish project/i }));

    expect(screen.getByText('Solar Grid Monitor')).toBeInTheDocument();
    expect(screen.getByText('KPLC Innovation')).toBeInTheDocument();

    const storedProjects = JSON.parse(localStorage.getItem('agency_projects'));
    expect(storedProjects[0].title).toBe('Solar Grid Monitor');
  });

  test('opens and closes the project detail modal when clicking a project card', () => {
    render(<App />);

    fireEvent.click(screen.getByText('Nairobi Tech Hub Rebrand'));

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveTextContent('iHub Innovation');

    fireEvent.click(screen.getByRole('button', { name: /close modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
