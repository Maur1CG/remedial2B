import { Schema, model } from "mongoose";

    const driverSchema = new Schema({
        trackingNumber: {type: Number},
        weight: {type: Number},
        dimensions: {type: String},
        description: {type: String},
        senderld: {type: String},
        receiverld: {type: String},
        status: {type: String},
    }, {
        timestamps: true,
        strict: false
    });

    export default model("Driver", driverSchema);