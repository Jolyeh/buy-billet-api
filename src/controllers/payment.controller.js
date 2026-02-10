import { FedaPay, Transaction } from "fedapay";
import { sendResponse } from "../utils/response.js";
import { prisma } from "../config/prisma.js";

export const createPayment = async (req, res) => {
    FedaPay.setApiKey(process.env.FEDAPAY_SECRET_KEY);
    FedaPay.setEnvironment(process.env.FEDAPAY_ENV || 'sandbox');

    try {
        const { ticketId } = req.params;
        const { name, surname, email } = req.body;

        const ticket = await prisma.ticket.findFirst({
            where: { id: ticketId },
        });

        const user = await prisma.user.create({
            data: {
                name,
                surname,
                email
            }
        });

        const transaction = await Transaction.create({
            description: "Achat de ticket : " + ticket.nom,
            amount: ticket.prixUnitaire,
            currency: { iso: "XOF" },
            //callback_url: "http://0.0.0.0:3000/api/payment/callback",
            callback_url: "https://buy-billet.vercel.app/",
            customer: {
                email: email,
                firstname: name,
                lastname: surname,
            },
        });

        const token = await transaction.generateToken();
        const paymentUrl = token.url;
        await prisma.transaction.create({
            data: {
                transactionId: transaction.id,
                status: transaction.status,
                ticketId: ticket.id,
                userId: user.id,
            }
        });

        const data = {
            transactionId: transaction.id,
            status: transaction.status,
            paymentUrl: paymentUrl,
        };
        return sendResponse(res, true, "Paiement créé avec succès", data);
    } catch (error) {
        console.error(error);
        return sendResponse(res, false, "Erreur lors de la création du paiement");
    }
};

export const paymentCallback = async (req, res) => {
    FedaPay.setApiKey(process.env.FEDAPAY_SECRET_KEY);
    FedaPay.setEnvironment(process.env.FEDAPAY_ENV || "sandbox");

    const { id } = req.params;

    if (!id) {
        return sendResponse(res, false, "ID de transaction manquant");
    }

    try {
        const transaction = await Transaction.retrieve(id);

        await prisma.transaction.updateMany({
            where: { transactionId: transaction.id },
            data: { status: transaction.status },
        });

        switch (transaction.status) {
            case "approved":
                return sendResponse(res, true, "Paiement validé");
            case "pending":
                return sendResponse(res, false, "Paiement en attente");
            case "declined":
                return sendResponse(res, false, "Paiement refusé");
            case "canceled":
                return sendResponse(res, false, "Paiement annulé");
            case "expired":
                return sendResponse(res, false, "Paiement expiré");
            default:
                return sendResponse(res, false, `Statut inconnu: ${transaction.status}`, transaction);
        }

    } catch (error) {
        console.error(error);
        return sendResponse(res, false, "Erreur lors du callback FedaPay");
    }
};