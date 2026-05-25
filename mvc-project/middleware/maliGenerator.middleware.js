import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter =
nodemailer.createTransport({

    service:"gmail",

    port:
    587,

    secure:
    false,

    auth: {

        user:"0105cb221055@oriental.ac.in",

        pass:"ynow gsxn fwna degg"
        
    }

});

export default transporter;