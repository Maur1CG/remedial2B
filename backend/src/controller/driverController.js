import driverModel from '../models/driver.js';

//creo un arrey de funciones

const driverController = {};


//SELECT
driverController.getAllDrivers = async (req, res) => {
    try {
        const drivers = await driverModel.findAll();  
        return res.status(200).json(drivers);
    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error' });
    };
};

//UPDATE
driverController.updateDriver = async (req, res) => {
    try {
        // 1 Solicitar todos los datos nuevos
        let { name, lastName, licenseNumber, phone, email, password, isActive, isVerified} = req.body;

        //Validar
        //Sanitizar
        name = name.trim();
        email = email.trim();

        //validar campos requeridos
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        //longitud de campos
        if (name.length < 3 || name.length > 15) {
            return res.status(400).json({ message: 'Name must be between 3 and 15 characters' });
        }

        //Actualizar el cliente
        const driverUpdated = await driverModel.findByIdAndUpdate(req.params.id, {
            name,
            lastName,
            licenseNumber,
            phone,
            email,
            password,
            isActive,
            isVerified
        }, { new: true });

        if (!driverUpdated) {
            return res.status(404).json({ message: 'Driver not found' });
        }



        return res.status(200).json({message: 'Driver updated successfully'});

    } catch (error) {
        console.log("error", error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

//DELETE
driverController.deleteDriver = async (req, res) => {
    try {
        const driverDeleted = await driverModel.findByIdAndDelete(req.params.id);

        if (!driverDeleted) {
            return res.status(404).json({ message: 'Driver not found' });
        }
        
        return res.status(200).json({ message: 'Customer deleted successfully' });

    } catch (error) {
        console.log("error", error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

export default driverController;