import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  async function setup() {
    const utils = await render(ContactComponent);
    const user = userEvent.setup();
    return { ...utils, user };
  }

  it('should create', async() => {
    const { fixture } = await setup();
    expect(fixture).toBeTruthy();
  });

  it('uses semantic groups and legends', async () => {
    await setup();
    // main legends
    expect(screen.getByText('Your details', { selector: 'legend' })).toBeInTheDocument();
    expect(screen.getByText('Message', { selector: 'legend' })).toBeInTheDocument();
    expect(screen.getByText('Preferences', { selector: 'legend' })).toBeInTheDocument();
    // nested legend
    expect(screen.getByText('Preferred contact method', { selector: 'legend' })).toBeInTheDocument();
  });

  it('associates labels to inputs', async () => {
    await setup();
    expect(screen.getByRole('textbox', { name: 'Full name' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Phone' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Subject' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Comment' })).toBeInTheDocument();
  });

  it('enables submit when form is valid', async () => {
    const { user } = await setup();
    const submit = screen.getByRole('button', { name: /submit/i });

    await user.type(screen.getByRole('textbox', { name: 'Full name' }), 'Ada Lovelace');
    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'ada@example.com');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Subject' }), 'support');
    await user.type(screen.getByRole('textbox', { name: 'Comment' }), 'Hello');
    await user.click(screen.getByLabelText('I agree to the terms'));

    expect(submit).toBeEnabled();
  });

  it('requires phone when preferred contact is phone', async () => {
    const { user } = await setup();
    const submit = screen.getByRole('button', { name: /submit/i });

    await user.type(screen.getByRole('textbox', { name: 'Full name' }), 'Ada Lovelace');
    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'ada@example.com');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Subject' }), 'support');
    await user.type(screen.getByRole('textbox', { name: 'Comment' }), 'Hello');
    await user.click(screen.getByLabelText('I agree to the terms'));

    // choose phone -> phone required
    await user.click(screen.getByRole('radio', { name: 'Phone' }));

    expect(submit).toBeDisabled();
    await user.type(screen.getByRole('textbox', { name: 'Phone' }), '1234567890');
    expect(submit).toBeEnabled();
  });

  it('submits via ngSubmit and shows sending state', async () => {
    const { user } = await setup();

    await user.type(screen.getByRole('textbox', { name: 'Full name' }), 'Ada Lovelace');
    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'ada@example.com');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Subject' }), 'support');
    await user.type(screen.getByRole('textbox', { name: 'Comment' }), 'Hello');
    await user.click(screen.getByLabelText('I agree to the terms'));

    await user.click(screen.getByRole('button', { name: /submit/i }));

    // spinner view shows status role
    expect(await screen.findByRole('status')).toBeInTheDocument();
  });
});
