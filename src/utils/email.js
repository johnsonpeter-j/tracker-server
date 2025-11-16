import nodemailer from 'nodemailer';
import config from '../config/index.js';
import { assert, isValidEmail } from './validators.js';

let transporter;

const getTransporter = () => {
  if (transporter) {
    return transporter;
  }
console.log(config.email);
  assert(config.email.host, 'SMTP host is not configured on the server', 500);
  assert(config.email.port, 'SMTP port is not configured on the server', 500);
  assert(config.email.user, 'SMTP user is not configured on the server', 500);
  assert(config.email.pass, 'SMTP password is not configured on the server', 500);

  transporter = nodemailer.createTransport({
    host: config.email.host,
    port: config.email.port,
    secure: config.email.secure,
    auth: {
      user: config.email.user,
      pass: config.email.pass
    }
  });

  return transporter;
};

export const sendEmail = async ({ to, subject, text, html }) => {
  assert(isValidEmail(to), 'A valid recipient email is required to send mail');
  assert(subject && subject.trim(), 'Email subject is required');
  assert((text && text.trim()) || (html && html.trim()), 'Email body is required');

  const mailOptions = {
    from: config.email.from,
    to,
    subject,
    text,
    html
  };

  const mailer = getTransporter();
  await mailer.sendMail(mailOptions);
};

export default {
  sendEmail
};





