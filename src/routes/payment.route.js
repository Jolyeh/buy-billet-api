import express from "express";
import { createPayment, paymentCallback } from "../controllers/payment.controller.js";

const paymentRoutes = express.Router();


paymentRoutes.post("/:ticketId", createPayment);
paymentRoutes.get("/callback/:id", paymentCallback);
export default paymentRoutes;