const nodemailer = require("nodemailer")
const { Resend } = require("resend")

// ── Resend client (primary) ──────────────────────────────────────────────────
const resendClient = process.env.RESEND_API_KEY
    ? new Resend(process.env.RESEND_API_KEY)
    : null

// ── Gmail SMTP transporter (fallback) ────────────────────────────────────────
const gmailTransporter = (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD)
    ? nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD
        }
    })
    : null

// ── OTP Email Template ────────────────────────────────────────────────────────
const buildOtpEmail = (otp, expiryMinutes = 10) => ({
    subject: `Your CodeBattle Verification Code: ${otp}`,
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { margin: 0; padding: 0; background: #faf8f4; font-family: 'Georgia', serif; }
    .wrapper { max-width: 520px; margin: 40px auto; background: #fffdf7;
      border: 3px solid #1a1a2e; border-radius: 18px 22px 16px 20px;
      box-shadow: 5px 5px 0 #1a1a2e; padding: 40px 36px; }
    .logo { font-size: 28px; font-weight: 700; color: #1a1a2e;
      letter-spacing: -0.5px; margin-bottom: 8px; }
    .logo span { color: #e84855; }
    .subtitle { font-size: 13px; color: #6b7280; margin-bottom: 28px;
      font-family: 'Courier New', monospace; }
    h2 { font-size: 22px; color: #1a1a2e; margin: 0 0 12px; font-weight: 700; }
    p { color: #374151; font-size: 15px; line-height: 1.6; margin: 0 0 20px; }
    .otp-box { background: #1a1a2e; border-radius: 14px 16px 12px 15px;
      padding: 24px; text-align: center; margin: 24px 0;
      border: 3px solid #e84855; box-shadow: 4px 4px 0 #e84855; }
    .otp-code { font-size: 42px; font-weight: 700; letter-spacing: 12px;
      color: #f5e642; font-family: 'Courier New', monospace; }
    .otp-expiry { font-size: 13px; color: #9ca3af; margin-top: 8px;
      font-family: 'Courier New', monospace; }
    .footer { margin-top: 32px; padding-top: 20px; border-top: 2px dashed #d1d5db;
      font-size: 12px; color: #9ca3af; line-height: 1.5; }
    .warning { background: #fff3cd; border: 2px solid #ffc107; border-radius: 8px;
      padding: 12px 16px; font-size: 13px; color: #856404; margin-bottom: 20px; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="logo">⚔️ Code<span>Battle</span></div>
    <div class="subtitle">// your verification code has arrived</div>

    <h2>Verify your email address</h2>
    <p>Someone (hopefully you!) signed up for a CodeBattle account using this email.
       Enter the code below to confirm your identity:</p>

    <div class="otp-box">
      <div class="otp-code">${otp}</div>
      <div class="otp-expiry">⏱ Expires in ${expiryMinutes} minutes</div>
    </div>

    <div class="warning">
      🔒 <strong>Never share this code.</strong> CodeBattle staff will never ask for it.
    </div>

    <p>If you didn't request this, you can safely ignore this email — no account will be created.</p>

    <div class="footer">
      CodeBattle · Competitive Coding Platform<br>
      This is an automated message, please do not reply.
    </div>
  </div>
</body>
</html>`,
    text: `Your CodeBattle verification code is: ${otp}\n\nThis code expires in ${expiryMinutes} minutes. Do not share it with anyone.`
})

// ── Send OTP email ────────────────────────────────────────────────────────────
const sendOtpEmail = async (toEmail, otp) => {
    const emailContent = buildOtpEmail(otp)
    const fromAddress = process.env.EMAIL_FROM || "CodeBattle <onboarding@resend.dev>"

    // Always print to console (useful in dev/testing mode)
    console.log(`\n🔑 [OTP Verification] Code for ${toEmail}: ${otp}\n`)

    // ── Try Resend (preferred) ────────────────────────────────────────────────
    if (resendClient) {
        try {
            const { error } = await resendClient.emails.send({
                from: fromAddress,
                to: [toEmail],
                subject: emailContent.subject,
                html: emailContent.html,
                text: emailContent.text
            })
            if (!error) {
                console.log(`[Email] Sent via Resend to ${toEmail}`)
                return { success: true, provider: "resend" }
            }
            console.warn("[Email] Resend error:", error.message)
        } catch (err) {
            console.warn("[Email] Resend threw:", err.message)
        }
    }

    // ── Try Gmail SMTP (fallback) ─────────────────────────────────────────────
    if (gmailTransporter) {
        try {
            await gmailTransporter.sendMail({
                from: fromAddress,
                to: toEmail,
                subject: emailContent.subject,
                html: emailContent.html,
                text: emailContent.text
            })
            console.log(`[Email] Sent via Gmail SMTP to ${toEmail}`)
            return { success: true, provider: "gmail" }
        } catch (err) {
            console.warn("[Email] Gmail SMTP threw:", err.message)
        }
    }

    // ── Dev fallback: OTP printed to console — no email sent ─────────────────
    console.warn("[Email] No email provider configured — OTP logged to console only")
    return { success: true, provider: "console-only" }
}

module.exports = { sendOtpEmail }
