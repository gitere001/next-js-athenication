import nodemailer from "nodemailer";
import User from "@/models/userModel";
import bcryptjs from "bcryptjs";

export  const sendEmail = async (email:string, emailType:string, userId:string)=>{
    try {
        const hashedTokes = await bcryptjs.hash(userId.toString(), 10);

        switch (emailType) {
            case "VERIFY_EMAIL":
                await User.findByIdAndUpdate(userId, {
                    verificationToken: hashedTokes,
                    verificationTokenExpiry: new Date(Date.now() + 3600000),
                });

                break;
            case "RESET_PASSWORD":
                await User.findByIdAndUpdate(userId, {
                    forgotPasswordToken: hashedTokes,
                    forgotPasswordTokenExpiry: new Date(Date.now() + 3600000),
                });

                break;
            default:
                break;
        }

       // Looking to send emails in production? Check out our Email API/SMTP product!
            const transport = nodemailer.createTransport({
                host: "sandbox.smtp.mailtrap.io",
                port: 2525,
                auth: {
                user: process.env.MAILTRAP_USERNAME,
                pass: process.env.MAILTRAP_PASSWORD
                }
            });
            const subject = emailType === "VERIFY_EMAIL" ? "Verify your email address" : "Reset your password";

            const mailOptions = {
                from: 'James Gitere <james@jepaks.systems>',
                to: email,
                subject: subject,
                html: `
                <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                  <h2 style="color: #2c3e50;">
                    ${emailType === "VERIFY_EMAIL" ? "Verify Your Email Address" : "Reset Your Password"}
                  </h2>
                  <p>
                    Please click the button below to
                    ${emailType === "VERIFY_EMAIL" ? "verify your email address" : "reset your password"}:
                  </p>

                  <p style="text-align: center; margin: 20px 0;">
                    <a href="${process.env.DOMAIN}/verify-email?token=${hashedTokes}"
                       style="background-color: #4CAF50; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-size: 16px;">
                      ${emailType === "VERIFY_EMAIL" ? "Verify Email" : "Reset Password"}
                    </a>
                  </p>

                  <p>If the button above doesn't work, copy and paste the following link into your browser:</p>
                  <p style="word-break: break-word; color: #0066cc;">
                    ${process.env.DOMAIN}/verify-email?token=${hashedTokes}
                  </p>

                  <p style="margin-top: 30px; font-size: 14px; color: #777;">
                    If you did not request this, you can safely ignore this email.
                  </p>
                </div>
              `,
              };

            const mailResponse = await transport.sendMail(mailOptions);
            console.log(mailResponse);
            return mailResponse;


    } catch (error:unknown) {
        console.log(error);
        throw error;

    }

}
