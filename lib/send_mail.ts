import nodemailer from 'nodemailer';
import Mail from 'nodemailer/lib/mailer';

export async function SendMail(text: string, email: string, subject: string) {
    const transport = nodemailer.createTransport({
        host: process.env.MAIL_HOSTNAME,
        port: Number(process.env.MAIL_PORT),
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASSWORD
        }
    });

    await transport.verify();

    const mailOptions: Mail.Options = {
        from: process.env.MAIL_USER,
        to: email,
        subject: subject,
        html: text
    };

    await transport.sendMail(mailOptions);
}