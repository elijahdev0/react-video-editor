import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { SceneApproval, type Scene } from './SceneApproval';

describe('SceneApproval', () => {
  it('renders scenes and updates status on approve/deny', async () => {
    const scenes: Scene[] = [
      { id: '1', description: 'Intro' },
      { id: '2', description: 'Outro' },
    ];

    render(<SceneApproval initialScenes={scenes} />);

    const items = screen.getAllByTestId('scene-item');
    expect(items).toHaveLength(2);

    await userEvent.click(
      within(items[0]).getByRole('button', { name: /approve/i }),
    );
    expect(
      within(items[0]).getByTestId('scene-status'),
    ).toHaveTextContent('approved');

    await userEvent.click(
      within(items[1]).getByRole('button', { name: /deny/i }),
    );
    expect(within(items[1]).getByTestId('scene-status')).toHaveTextContent(
      'denied',
    );
  });
});
