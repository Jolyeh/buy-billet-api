import { transporter } from "../config/mailer.js";

export const sendEmail = async (to, subject, html, attachments = []) => {
  try {
    const info = await transporter.sendMail({
      from: `"Ticket" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
      attachments, // Ajout des pièces jointes ici
    });

    console.log("✅ Email envoyé :", info.messageId);
    return true;
  } catch (error) {
    console.error("❌ Erreur envoi email :", error);
    return false;
  }
};