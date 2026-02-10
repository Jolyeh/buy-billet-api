import { sendResponse } from "../utils/response.js";
import { prisma } from "../config/prisma.js";
import { sendEmail } from "../utils/mail.js";

export const getAllTicket = async (req, res) => {
    try {
        const tickets = await prisma.ticket.findMany({});
        return sendResponse(res, true, "Récupérées avec succès", tickets);
    } catch (error) {
        console.error(error);
        return sendResponse(res, false, "Erreur lors de la récupération des tickets");
    }
}

// Nouvelle fonction pour gérer l'envoi du ticket
export const sendTicketByEmail = async (req, res) => {
    try {
        const { email, name, eventName, pdfBase64 } = req.body;

        if (!email || !pdfBase64) {
            return sendResponse(res, false, "Données incomplètes (email ou PDF manquant)");
        }

        // Préparation du contenu HTML du mail
        const html = `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h1 style="color: #221e6f;">Merci pour votre achat, ${name} !</h1>
                <p>Votre paiement pour l'événement <strong>${eventName}</strong> a été validé.</p>
                <p>Veuillez trouver votre billet électronique avec son QR Code en pièce jointe de ce mail.</p>
                <p>À très bientôt !</p>
                <hr>
                <small>Merci de ne pas y répondre.</small>
            </div>
        `;

        // Extraction du contenu Base64 (on retire l'entête data:application/pdf;base64,)
        const base64Content = pdfBase64.split(",")[1];

        // Définition de la pièce jointe
        const attachments = [
            {
                filename: `Ticket_${eventName.replace(/\s+/g, '_')}.pdf`,
                content: base64Content,
                encoding: 'base64'
            }
        ];

        // Envoi via ton utilitaire
        const emailSent = await sendEmail(
            email,
            `Votre Ticket : ${eventName}`,
            html,
            attachments
        );

        if (emailSent) {
            return sendResponse(res, true, "Le ticket a été envoyé par mail avec succès");
        } else {
            return sendResponse(res, false, "L'envoi du mail a échoué");
        }

    } catch (error) {
        console.error("Erreur contrôleur mail:", error);
        return sendResponse(res, false, "Une erreur est survenue lors de l'envoi du ticket");
    }
}