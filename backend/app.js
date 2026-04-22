import express from 'express';
import customerRoutes from './src/routes/customers.js';
import driverRoutes from './src/routes/driver.js';
import loginDriverRoutes from './src/routes/loginDriver.js';
import registerDriverController  from './src/controller/registerDriverController.js';
import registerCustomerRoutes from './src/routes/registerCustomer.js';

const app = express();
app.use(express.json());

app.use("/api/login", loginDriverRoutes);
app.use("/api/customers", customerRoutes);
app.use ("/api/drivers", driverRoutes);
app.use("/api/registerDriver", registerDriverController);
app.use("/api/registerCustomer", registerCustomerRoutes)


export default app;

