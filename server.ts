import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config({ override: true });

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Serve robots.txt and sitemap.xml explicitly
  app.get("/robots.txt", (req, res) => {
    res.type("text/plain");
    res.sendFile(path.join(process.cwd(), "robots.txt"));
  });

  app.get("/sitemap.xml", (req, res) => {
    res.type("application/xml");
    res.sendFile(path.join(process.cwd(), "sitemap.xml"));
  });

  // API route for contact form
  app.post("/api/contact", async (req, res) => {
    const { name, email, phone, company, service, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      const emailUser = (process.env.EMAIL_USER || "").trim();
      const emailPass = (process.env.EMAIL_PASS || "").trim().replace(/\s+/g, "");

      // Check if credentials are provided
      if (!emailUser || !emailPass) {
        console.error("Email credentials (EMAIL_USER, EMAIL_PASS) are missing from environment variables.");
        return res.status(500).json({ error: "Server email configuration is incomplete. Please set EMAIL_USER and EMAIL_PASS." });
      }

      // Configure nodemailer transporter
      const smtpHost = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
      const smtpPort = parseInt(process.env.SMTP_PORT || "465");
      const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;
      const isGmail = smtpHost.includes("gmail.com") || smtpHost.includes("googlemail.com");

      console.log(`SMTP Config: Host=${smtpHost}, Port=${smtpPort}, Secure=${smtpSecure}, User=${emailUser}`);

      const transporterConfig: any = isGmail 
        ? {
            service: 'gmail',
            auth: {
              user: emailUser,
              pass: emailPass,
            }
          }
        : {
            host: smtpHost,
            port: smtpPort,
            secure: smtpSecure,
            auth: {
              user: emailUser,
              pass: emailPass,
            },
            tls: {
              rejectUnauthorized: false
            }
          };

      const transporter = nodemailer.createTransport(transporterConfig);

      const mailOptions = {
        from: emailUser,
        to: process.env.CONTACT_DESTINATION || "leads@mjxlabs.com",
        replyTo: email,
        subject: `New Contact Form Submission: ${service}`,
        text: `
          Name: ${name}
          Email: ${email}
          Phone: ${phone || "N/A"}
          Company: ${company || "N/A"}
          Service: ${service}
          
          Message:
          ${message}
        `,
        html: `
          <h3>New Contact Form Submission</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "N/A"}</p>
          <p><strong>Company:</strong> ${company || "N/A"}</p>
          <p><strong>Service:</strong> ${service}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br>")}</p>
        `,
      };

      console.log("Sending mail to leads@mjxlabs.com...");
      const info = await transporter.sendMail(mailOptions);
      console.log("Email sent result:", info.messageId);
      res.status(200).json({ message: "Email sent successfully" });
    } catch (error: any) {
      console.error("Error sending email:", error);
      
      let errorMessage = "Failed to send email. Please check server configuration.";
      if (error.code === 'ETIMEDOUT') {
        errorMessage = "Email connection timed out. Please check your SMTP host and port settings.";
      } else if (error.code === 'EAUTH') {
        errorMessage = "Email authentication failed. Please check your EMAIL_USER and EMAIL_PASS.";
      }

      res.status(500).json({ 
        error: errorMessage,
        googleHelp: error.message.includes('535') ? "This usually means the 'App Password' is incorrect. Ensure you have 2FA enabled, and use a 16-character App Password without spaces. Regular passwords will not work." : undefined,
        details: process.env.NODE_ENV !== 'production' ? error.message : undefined 
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
