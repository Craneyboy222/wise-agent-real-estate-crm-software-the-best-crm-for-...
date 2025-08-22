import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your_email@example.com',
    pass: 'your_email_password'
  }
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string): Promise<void> {
    try {
      await transporter.sendMail({ from: 'no-reply@example.com', to, subject, text });
    } catch (error) {
      console.error('Error sending email:', error);
      throw new Error('Failed to send email');
    }
  }
}