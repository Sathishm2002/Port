const nodemailer = require('nodemailer');
const Contact = require('../models/Contact');

/**
 * Send an optional email notification when SMTP environment variables are configured.
 */
const sendContactNotification = async ({ name, email, message }) => {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_NOTIFY_TO } =
    process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: SMTP_SECURE === 'true',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${SMTP_USER}>`,
    to: CONTACT_NOTIFY_TO || SMTP_USER,
    replyTo: email,
    subject: `New Portfolio Inquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <h3>New Portfolio Contact Message</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br />')}</p>
    `,
  });
};

/**
 * POST /api/contact
 * Public endpoint to submit a contact message.
 */
const submitContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required',
      });
    }

    const contact = await Contact.create({ name, email, message });

    try {
      await sendContactNotification({
        name: contact.name,
        email: contact.email,
        message: contact.message,
      });
    } catch (mailError) {
      // Do not fail the API request if email notification fails
      console.warn('Email notification failed:', mailError.message);
    }

    res.status(201).json({
      success: true,
      message: 'Message sent successfully!',
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/contact
 * Admin-only endpoint to list all contact messages sorted newest first.
 */
const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitContact, getContacts };

