import express from "express";
import { getAllTicket, sendTicketByEmail } from "../controllers/ticket.controller.js";

const ticketRoutes = express.Router();

ticketRoutes.get('/', getAllTicket);
ticketRoutes.post('/send', sendTicketByEmail);

export default ticketRoutes;