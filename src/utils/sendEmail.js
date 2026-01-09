import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const sendEmail = async (options) => {
    // 1. Credentials ko saaf karna (Spaces hatana)
    // Agar .env me galti se space aa gaya to ye .trim() usse hata dega
    const userEmail = process.env.EMAIL_USER ? process.env.EMAIL_USER.trim() : "";
    const appPassword = process.env.EMAIL_PASS ? process.env.EMAIL_PASS.trim() : "";

    if (!userEmail || !appPassword) {
        throw new Error("Email credentials missing in .env file");
    }

    console.log(`📨 Attempting to send email from: ${userEmail}`);

    // 2. Transporter Setup
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: userEmail,
            pass: appPassword
        }
    });

    // 3. Mail Options
    const mailOptions = {
        from: `"AASMO App" <${userEmail}>`, // Sahi format
        to: options.email,
        subject: options.subject,
        html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee;">
                <h2 style="color: #333;">Hello,</h2>
                <p style="font-size: 16px;">${options.message}</p>
                <p style="color: #777; font-size: 12px;">This is an automated message from AASMO.</p>
            </div>
        `
    };

    // 4. Sending Email
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log(`✅ Email Sent Successfully! ID: ${info.messageId}`);
    } catch (error) {
        console.error("❌ Email Sending Failed:", error.message);
        
        // Error ko throw karna zaroori hai taaki Controller ko pata chale ki fail hua
        throw new Error(error.message);
    }
};

export default sendEmail;