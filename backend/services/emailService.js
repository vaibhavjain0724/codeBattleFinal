const { Resend } = require("resend")
const nodemailer = require("nodemailer")

const FROM_ADDRESS = process.env.EMAIL_FROM || "CodeBattle <onboarding@resend.dev>"

/**
 * Send an OTP verification email to the user
 * @param {string} to - recipient email
 * @param {string} otp - 6-digit code
 * @param {string} username - user's display name
 */
async function sendOTPEmail(to, otp, username) {
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Verify your CodeBattle account</title>
</head>
<body style="margin:0;padding:0;background:#f5f0e8;font-family:'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f0e8;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="480" cellpadding="0" cellspacing="0" style="background:#fff8f0;border:3px solid #1a1a2e;border-radius:12px;box-shadow:5px 5px 0 #1a1a2e;overflow:hidden;">
          
          <!-- Header -->
          <tr>
            <td style="background:#1a1a2e;padding:28px 36px;text-align:center;">
              <span style="font-size:28px;font-weight:900;color:#f5f0e8;letter-spacing:-1px;font-family:Georgia,serif;">⚔️ CodeBattle</span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px 36px 24px;">
              <p style="margin:0 0 8px;font-size:13px;color:#888;font-family:'Courier New',monospace;letter-spacing:1px;">✏️ VERIFY YOUR EMAIL</p>
              <h1 style="margin:0 0 20px;font-size:26px;font-weight:800;color:#1a1a2e;font-family:Georgia,serif;">Hey ${username}, almost there!</h1>
              <p style="margin:0 0 28px;font-size:15px;color:#444;line-height:1.6;">
                Use the code below to verify your CodeBattle account. It expires in <strong>15 minutes</strong>.
              </p>

              <!-- OTP Box -->
              <div style="background:#1a1a2e;border-radius:10px;padding:28px;text-align:center;margin-bottom:28px;border:3px solid #1a1a2e;box-shadow:4px 4px 0 #e63946;">
                <p style="margin:0 0 8px;font-size:12px;color:#aaa;letter-spacing:2px;text-transform:uppercase;">Your verification code</p>
                <span style="font-size:48px;font-weight:900;color:#f5f0e8;letter-spacing:12px;font-family:'Courier New',monospace;">${otp}</span>
              </div>

              <p style="margin:0 0 8px;font-size:13px;color:#888;line-height:1.6;">
                If you didn't create a CodeBattle account, you can safely ignore this email.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 36px 28px;border-top:2px dashed #ddd;">
              <p style="margin:0;font-size:12px;color:#aaa;text-align:center;">
                &copy; ${new Date().getFullYear()} CodeBattle &mdash; Competitive Coding Battles
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

    // Log OTP to console for easy testing and debugging
    console.log(`\n🔑 [OTP Verification] Code for ${to}: ${otp}\n`);

    // 1. If Gmail SMTP details are provided, send via Gmail
    if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
        try {
            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: process.env.GMAIL_USER,
                    pass: process.env.GMAIL_APP_PASSWORD
                }
            })

            const info = await transporter.sendMail({
                from: `"CodeBattle" <${process.env.GMAIL_USER}>`,
                to,
                subject: `${otp} is your CodeBattle verification code`,
                html
            })

            console.log(`✉️ Email successfully sent to ${to} via Gmail SMTP.`);
            return info;
        } catch (err) {
            console.error(`Gmail SMTP Service Error: ${err.message}`);
            // Fallthrough to Resend or console
        }
    }

    // 2. Otherwise fall back to Resend API
    if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "re_your_resend_api_key_here") {
        try {
            const resend = new Resend(process.env.RESEND_API_KEY)
            const { data, error } = await resend.emails.send({
                from: FROM_ADDRESS,
                to,
                subject: `${otp} is your CodeBattle verification code`,
                html,
            })

            if (error) {
                console.error(`Resend API Error: ${error.message}`);
            } else {
                console.log(`✉️ Email successfully sent to ${to} via Resend API.`);
            }
            return data;
        } catch (err) {
            console.error(`Resend Service Error: ${err.message}`);
        }
    }

    return { id: "console-fallback" };
}

module.exports = { sendOTPEmail }
