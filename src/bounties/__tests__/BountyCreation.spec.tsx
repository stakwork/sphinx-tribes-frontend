import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BountyCreation } from '../BountyCreation';
import { useCreateBountyMutation } from 'bounties/services/useCreateBountyMutation';
import { MemoryRouter, useNavigate } from 'react-router-dom';

// Mock the useCreateBountyMutation hook
jest.mock('bounties/services/useCreateBountyMutation');

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('BountyCreation', () => {
  it('should render bounty form initially', () => {
    (useCreateBountyMutation as jest.Mock).mockReturnValue({
      mutateAsync: jest.fn(),
    });

    render(
      <MemoryRouter>
        <BountyCreation />
      </MemoryRouter>
    );

    expect(screen.getByText('Create Bounty')).toBeInTheDocument();
  });

  it('should show pending state after submitting bounty', async () => {
    (useCreateBountyMutation as jest.Mock).mockReturnValue({
      mutateAsync: jest.fn().mockResolvedValue({ id: '123' }),
    });

    render(
      <MemoryRouter>
        <BountyCreation />
      </MemoryRouter>
    );

    // Simulate form submission
    const submitButton = screen.getByRole('button', { name: /submit/i });
    submitButton.click();

    // Check if pending state is shown
    await waitFor(() => {
      expect(screen.getByText('Bounty Creation in Progress')).toBeInTheDocument();
    });
  });

  it('should navigate to bounty page after successful creation', async () => {
    (useCreateBountyMutation as jest.Mock).mockReturnValue({
      mutateAsync: jest.fn().mockResolvedValue({ id: '123' }),
    });

    render(
      <MemoryRouter>
        <BountyCreation />
      </MemoryRouter>
    );

    // Simulate form submission
    const submitButton = screen.getByRole('button', { name: /submit/i });
    submitButton.click();

    // Check if navigation occurred
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/bounties/123');
    });
  });
});
