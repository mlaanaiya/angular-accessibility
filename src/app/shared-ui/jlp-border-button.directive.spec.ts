import { render, screen } from '@testing-library/angular';
import { JlpBorderButtonDirective } from './jlp-border-button.directive';

describe('JlpBorderButtonDirective', () => {
  it('should apply to host element', async () => {
    await render('<button appJlpBorderButton>Submit</button>', {
      imports: [JlpBorderButtonDirective],
    });
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });
});
