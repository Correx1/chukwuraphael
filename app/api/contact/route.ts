import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const contactEmail = process.env.CONTACT_EMAIL || "raphaelp795@gmail.com";
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

    // 1. Send to Google Sheets & Apps Script (handles spreadsheet logging + automated emails)
    const googleScriptUrl =
      process.env.GOOGLE_SCRIPT_URL ||
      process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

    if (googleScriptUrl) {
      try {
        await fetch(googleScriptUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message }),
          redirect: "follow",
        });
      } catch (sheetErr) {
        console.error("Google Apps Script forwarding error:", sheetErr);
      }
    }

    // 2. Send Resend Email Notifications (Admin notification + Client Auto-Reply)
    if (resendApiKey) {
      try {
        // A. Send notification to Raphael
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: `Portfolio Inquiry <${fromEmail}>`,
            to: [contactEmail],
            reply_to: email,
            subject: `🚀 New Project Inquiry from ${name}`,
            html: `
              <div style="font-family: Arial, sans-serif; background: #0c0c0c; color: #ffffff; padding: 24px; border-radius: 12px; max-width: 600px; margin: auto; border: 1px solid #222;">
                <h2 style="color: #f59e0b; margin-top: 0; font-size: 20px;">New Portfolio Inquiry</h2>
                <hr style="border: 0; border-top: 1px solid #222; margin: 16px 0;" />
                <p style="margin: 8px 0;"><strong style="color: #f59e0b;">Name:</strong> ${name}</p>
                <p style="margin: 8px 0;"><strong style="color: #f59e0b;">Email:</strong> <a href="mailto:${email}" style="color: #38bdf8;">${email}</a></p>
                <div style="margin-top: 16px;">
                  <strong style="color: #f59e0b;">Project Message:</strong>
                  <div style="background: #181818; padding: 16px; border-radius: 8px; border: 1px solid #2a2a2a; margin-top: 8px; line-height: 1.6; white-space: pre-wrap;">${message}</div>
                </div>
                <div style="margin-top: 24px; font-size: 12px; color: #888;">
                  Received from chukwuraphael.vercel.app portfolio contact form.
                </div>
              </div>
            `,
          }),
        });

        // B. Send Auto-Reply confirmation to the Client
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: `Chukwu Raphael <${fromEmail}>`,
            to: [email],
            subject: `Thank you for reaching out, ${name}!`,
            html: `
              <div style="font-family: Arial, sans-serif; background: #0c0c0c; color: #ffffff; padding: 24px; border-radius: 12px; max-width: 600px; margin: auto; border: 1px solid #222;">
                <h2 style="color: #f59e0b; margin-top: 0; font-size: 20px;">Message Received</h2>
                <p style="color: #ccc; line-height: 1.6;">Hi ${name},</p>
                <p style="color: #ccc; line-height: 1.6;">Thank you for reaching out regarding your project! I've received your message and will review the details and get back to you shortly.</p>
                <div style="background: #181818; padding: 14px; border-radius: 8px; border: 1px solid #2a2a2a; margin: 18px 0;">
                  <p style="margin: 0 0 6px 0; color: #888; font-size: 12px; text-transform: uppercase;">Your Message Summary:</p>
                  <p style="margin: 0; color: #eee; font-style: italic;">"${message.slice(0, 200)}${message.length > 200 ? "..." : ""}"</p>
                </div>
                <p style="color: #ccc; line-height: 1.6;">If it's urgent, feel free to connect with me directly on <a href="https://wa.link/n7yp6l" style="color: #10b981; font-weight: bold; text-decoration: none;">WhatsApp</a>.</p>
                <br />
                <p style="margin: 0; color: #ffffff; font-weight: bold;">Chukwu Raphael</p>
                <p style="margin: 4px 0 0 0; color: #f59e0b; font-size: 13px;">Web Developer & IT / Technical support specialist</p>
              </div>
            `,
          }),
        });
      } catch (emailErr) {
        console.error("Resend email delivery error:", emailErr);
      }
    }

    // 2. Send Telegram Bot Notification
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (token && chatId) {
      try {
        const telegramText =
          `🚀 <b>NEW PORTFOLIO INQUIRY</b>\n\n` +
          `<b>Name:</b> ${name}\n` +
          `<b>Email:</b> ${email}\n\n` +
          `<b>Message:</b>\n${message}`;

        await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: telegramText,
            parse_mode: "HTML",
          }),
        });
      } catch (tgErr) {
        console.error("Telegram notification error:", tgErr);
      }
    }

    return NextResponse.json({ success: true, message: "Inquiry sent successfully!" });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or reach out via WhatsApp/email." },
      { status: 500 }
    );
  }
}
