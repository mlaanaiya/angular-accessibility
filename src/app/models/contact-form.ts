export interface ContactForm {
  fullName: string;
  email: string;
  phone: string;
  comment: string;
  subject: string;
  preferredContact: 'email' | 'phone';
  newsletterOptIn: boolean;
  termsAccepted: boolean;
}
