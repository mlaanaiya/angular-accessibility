import { render, screen } from '@testing-library/angular';
import { JlpButtonDirective } from './jlp-button.directive';

describe('JlpButtonDirective', () => {
  it('should apply to host element', async () => {
    await render('<button appJlpButton>Click</button>', {
      imports: [JlpButtonDirective],
    });
    expect(screen.getByRole('button', { name: 'Click' })).toBeInTheDocument();
  });
});
