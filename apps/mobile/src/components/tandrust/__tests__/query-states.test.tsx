import { fireEvent, render, screen } from '@testing-library/react-native';

import { EmptyState, ErrorState, SkeletonRows } from '../query-states';

describe('screen states', () => {
  it('empty state shows its message and runs the action', async () => {
    const onAction = jest.fn();
    await render(
      <EmptyState
        title="No stores deliver here yet"
        message="Try another address."
        action="Change location"
        onAction={onAction}
      />,
    );
    expect(screen.getByText('No stores deliver here yet')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Change location' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('error state retries', async () => {
    const onRetry = jest.fn();
    await render(<ErrorState message="Network error" onRetry={onRetry} />);
    expect(screen.getByText('Could not load')).toBeOnTheScreen();
    expect(screen.getByText('Network error')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('loading state is announced', async () => {
    await render(<SkeletonRows count={3} />);
    expect(screen.getByLabelText('Loading')).toBeOnTheScreen();
  });
});
