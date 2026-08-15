import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, message } = body;

    /* ── Validate required fields ─────────────────────────── */
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    /* ── Create Nodemailer transporter (Custom SMTP) ───────── */
    const transporter = nodemailer.createTransport({
      host: "trivovalve.com",
      port: 587,
      secure: false, // use TLS
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        // do not fail on invalid certs if necessary, but omitting is standard
      }
    });

    /* ── Email content ────────────────────────────────────── */
    const mailOptions = {
      from: `"Trivo Valve Website" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER, // send to yourself
      replyTo: email, // so you can reply directly to the sender
      subject: `[Website Enquiry] ${subject}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0;">
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #0066CC 0%, #0052a3 100%); padding: 32px 28px; text-align: center;">
            <h1 style="color: #ffffff; font-size: 22px; margin: 0 0 6px; font-weight: 800; letter-spacing: -0.3px;">
              New Contact Form Enquiry
            </h1>
            <p style="color: rgba(255,255,255,0.8); font-size: 13px; margin: 0;">
              Received from trivovalve.com
            </p>
          </div>

          <!-- Body -->
          <div style="padding: 28px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 16px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px 8px 0 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b; width: 120px;">
                  Name
                </td>
                <td style="padding: 12px 16px; background: #ffffff; border: 1px solid #e2e8f0; border-left: none; border-radius: 0 8px 0 0; font-size: 14px; color: #1e293b; font-weight: 600;">
                  ${name}
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; background: #ffffff; border: 1px solid #e2e8f0; border-top: none; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b;">
                  Email
                </td>
                <td style="padding: 12px 16px; background: #ffffff; border: 1px solid #e2e8f0; border-left: none; border-top: none; font-size: 14px; color: #1e293b;">
                  <a href="mailto:${email}" style="color: #0066CC; text-decoration: none; font-weight: 600;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; background: #ffffff; border: 1px solid #e2e8f0; border-top: none; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b;">
                  Phone
                </td>
                <td style="padding: 12px 16px; background: #ffffff; border: 1px solid #e2e8f0; border-left: none; border-top: none; font-size: 14px; color: #1e293b; font-weight: 500;">
                  ${phone || "Not provided"}
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; background: #ffffff; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 0 8px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b;">
                  Subject
                </td>
                <td style="padding: 12px 16px; background: #ffffff; border: 1px solid #e2e8f0; border-left: none; border-top: none; border-radius: 0 0 8px 0; font-size: 14px; color: #1e293b; font-weight: 600;">
                  ${subject}
                </td>
              </tr>
            </table>

            <!-- Message -->
            <div style="margin-top: 20px;">
              <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b; margin-bottom: 8px;">
                Message
              </div>
              <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; font-size: 14px; color: #334155; line-height: 1.7; white-space: pre-wrap;">
${message}
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div style="background: #f1f5f9; padding: 16px 28px; text-align: center; border-top: 1px solid #e2e8f0;">
            <p style="font-size: 11px; color: #94a3b8; margin: 0;">
              This email was sent from the contact form on trivovalve.com
            </p>
          </div>
        </div>
      `,
    };

    /* ── Send the email ───────────────────────────────────── */
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { success: true, message: "Email sent successfully!" },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}
