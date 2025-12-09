import nodemailer from "nodemailer";

/**
 * Email transporter configuration
 * Uses environment variables for authentication
 */
const createTransporter = () => {
    const userMail = process.env.MAIL_USER;
    const passMail = process.env.MAIL_PASS;

    if (!userMail || !passMail) {
        throw new Error("Email configuration is incomplete. MAIL_USER and MAIL_PASS are required.");
    }

    return nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: userMail,
            pass: passMail,
        },
    });
};

/**
 * Interface for email options
 */
interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    attachments?: Array<{
        filename: string;
        content: Buffer;
    }>;
}

/**
 * Function to send email
 * @param options - Email options (to, subject, html, optional attachments)
 * @returns Promise with send result
 */
export const sendEmail = async (options: EmailOptions): Promise<void> => {
    try {
        const transporter = createTransporter();
        const userMail = process.env.MAIL_USER || "";

        const mailOptions = {
            from: `"HelpDeskPro" <${userMail}>`,
            to: options.to,
            subject: options.subject,
            html: options.html,
            attachments: options.attachments || [],
        };

        await transporter.sendMail(mailOptions);
    } catch (error: any) {
        console.error("Error sending email:", error);
        throw new Error(`Error sending email: ${error.message}`);
    }
};

