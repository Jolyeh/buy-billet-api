import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import paymentRoutes from './routes/payment.route.js';
import ticketRoutes from './routes/ticket.route.js';


const app = express();

app.use(express.json({ limit: '50mb' }));
app.use(morgan('dev'));
app.use(cors());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.get('/', (req, res) => {
    res.send('Bienvenue sur l\'API de l\'application de billetterie en ligne');
});

app.use("/api/payment", paymentRoutes);
app.use("/api/ticket", ticketRoutes);

app.all(/.*/, (req, res) => {
    res.send({ status: false, message: 'Route non trouvée.' });
});

export default app;