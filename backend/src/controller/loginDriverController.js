import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";

import {config} from "../../config.js";

import customerModel from "../models/driver.js";

//Array de funciones 

const loginDriversController = {};

loginDriversController.login = async (req, res) => {
    try {
        
        const {email, password} = req.body;

        //Verificar si el correo existe en la base de datos
        const customerFound = await customerModel.findOne({email})

        //Si no existe el correo
        if(!customerFound){
            return res.status(400).json({message: "customer not found"})
        }

        //Verificamos que la cuenta no este bloqueada
        if(customerFound.timeOut && customerFound.timeOut > Date.now()){
            return res.status(403).json({message: "Blocked account"})
        }

        //Validar la contraseña
        const isMatch = await bcrypt.compare(password, customerFound.password)

        //Si la contraseña esta incorrecta
        if(!isMatch){
            //Sumar 1 ala cantidad de intentos fallidos
            driverFound.loginAttempts = (driverFound.loginAttempts || 0)+1
            if(driverFound.loginAttempts >= 5){
                driverFound.timeOut = Date.now() + 15*60*1000;
                driverFound.loginAttempts = 0;

                await customerFound.save();

                return res.status(403).json({message: "Blocked account for many attemmps"})

            }
            await driverFound.save();

            return res.status(401).json({message: "wrong password"})
       }

       driverFound.loginAttempts = 0;
       driverFound.timeOut = null;

       //Generar el token
       const token = jsonwebtoken.sign(
          //#1-Que vamos a gurdar?
          {id: driverFound._id, useType: "driver"},
            //#2-Secret key
           config.JWT.secret,
           //#3- Cuando expira
           {expiresIn: "30d"}
          
       )
       res.cookie("authCookie", token);

       return res.status(200).json({message: "Login successful", token});
    } catch (error) {
        console.log("error"+error)
        return res.status(500).json({message: "Internal server error"})
       
    }
};

export default loginDriversController;