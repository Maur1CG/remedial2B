import express from 'express';
import customerRoutes from './src/routes/customers.js';

const app = express();
app.use(express.json());


app.use("/api/customers", customerRoutes);


export default app;

