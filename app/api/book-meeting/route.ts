// // /app/api/book-meeting/route.ts
// import { NextResponse } from "next/server";
// import nodemailer from "nodemailer";

// export async function POST(req: Request) {
//   const { name, email, phone, date, time } = await req.json();

//   // Ensure all required fields are present
//   if (!name || !email || !phone || !date || !time) {
//     return NextResponse.json(
//       { message: "Missing required fields" },
//       { status: 400 }
//     );
//   }

//   // Create a transporter object using SMTP transport
//   const transporter = nodemailer.createTransport({
//     service: "gmail", // Use your preferred email service
//     host: process.env.SMTP_HOST, // e.g., 'smtp.gmail.com'
//     port: 587,
//     secure: false, // true for 465, false for other ports
//     auth: {
//       user: process.env.SMTP_USER, // Your email address
//       pass: process.env.SMTP_PASS, // Your email app password
//     },
//   });

//   // Email content
//   const mailOptions = {
//     from: `"Prime Softworks Booking" <${process.env.SMTP_USER}>`,
//     to: process.env.SITE_MAIL_RECEIVER, // The email where you want to receive notifications
//     subject: `🚀 New Meeting Booked: ${name} on ${date}`,
//     html: `
//       <div style="font-family: Arial, sans-serif; line-height: 1.6;">
//         <h1 style="color: #3562f4;">New Meeting Request</h1>
//         <p>You have a new meeting request from your website's contact form.</p>
//         <hr>
//         <h2>Client Details:</h2>
//         <ul>
//           <li><strong>Name:</strong> ${name}</li>
//           <li><strong>Email:</strong> <a href="mailto:${email}">${email}</a></li>
//           <li><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></li>
//         </ul>
//         <h2>Meeting Details:</h2>
//         <ul>
//           <li><strong>Date:</strong> ${date}</li>
//           <li><strong>Time:</strong> ${time}</li>
//         </ul>
//         <hr>
//         <p style="font-size: 0.9em; color: #777;">This email was sent from your Prime Softworks website.</p>
//       </div>
//     `,
//   };

//   try {
//     // Send the email
//     await transporter.sendMail(mailOptions);
//     return NextResponse.json(
//       { message: "Meeting booked successfully!" },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error("Error sending email:", error);
//     return NextResponse.json(
//       { message: "Error sending email", error },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { writeFile, readFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { Instance } from "@react-three/drei";

// Simple file-based booking storage (replace with database in production)
const BOOKINGS_FILE = path.join(process.cwd(), "data", "bookings.json");

interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  projectType: string;
  projectDescription: string;
  budget: string;
  timeline: string;
  attachment?: string;
  createdAt: string;
}

// Ensure data directory exists
async function ensureDataDir() {
  const dataDir = path.join(process.cwd(), "data");
  if (!existsSync(dataDir)) {
    await mkdir(dataDir, { recursive: true });
  }
}

// Load existing bookings
async function loadBookings(): Promise<Booking[]> {
  try {
    await ensureDataDir();
    if (existsSync(BOOKINGS_FILE)) {
      const data = await readFile(BOOKINGS_FILE, "utf-8");
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error("Error loading bookings:", error);
    return [];
  }
}

// Save bookings
async function saveBookings(bookings: Booking[]) {
  try {
    await ensureDataDir();
    await writeFile(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
  } catch (error) {
    console.error("Error saving bookings:", error);
  }
}

// Check for overlapping bookings
function hasOverlap(
  newDate: string,
  newTimeSlot: string,
  existingBookings: Booking[]
): boolean {
  const newDateTime = new Date(`${newDate} ${newTimeSlot.split(" - ")[0]}`);
  const newEndTime = new Date(`${newDate} ${newTimeSlot.split(" - ")[1]}`);

  return existingBookings.some((booking) => {
    if (booking.date !== newDate) return false;

    const existingStart = new Date(
      `${booking.date} ${booking.timeSlot.split(" - ")[0]}`
    );
    const existingEnd = new Date(
      `${booking.date} ${booking.timeSlot.split(" - ")[1]}`
    );

    // Check for any overlap
    return newDateTime < existingEnd && newEndTime > existingStart;
  });
}

// Handle file upload
async function saveUploadedFile(file: File): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = new Uint8Array(bytes);

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  if (!existsSync(uploadsDir)) {
    await mkdir(uploadsDir, { recursive: true });
  }

  const filename = `${Date.now()}-${file.name}`;
  const filepath = path.join(uploadsDir, filename);

  await writeFile(filepath, buffer);
  return `/uploads/${filename}`;
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const date = formData.get("date") as string;
    const timeSlot = formData.get("timeSlot") as string;
    const projectType = formData.get("projectType") as string;
    const projectDescription = formData.get("projectDescription") as string;
    const budget = formData.get("budget") as string;
    const timeline = formData.get("timeline") as string;
    const attachment = formData.get("attachment") as File | null;

    // Validation
    if (
      !name ||
      !email ||
      !phone ||
      !date ||
      !timeSlot ||
      !projectType ||
      !projectDescription
    ) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Load existing bookings and check for overlaps
    const existingBookings = await loadBookings();
    if (hasOverlap(date, timeSlot, existingBookings)) {
      return NextResponse.json(
        {
          message:
            "This time slot is already booked. Please select a different time.",
        },
        { status: 409 }
      );
    }

    // Handle file attachment
    let attachmentPath = "";
    if (attachment && attachment.size > 0) {
      attachmentPath = await saveUploadedFile(attachment);
    }

    // Create new booking
    const newBooking: Booking = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      date,
      timeSlot,
      projectType,
      projectDescription,
      budget,
      timeline,
      attachment: attachmentPath,
      createdAt: new Date().toISOString(),
    };

    // Save booking
    existingBookings.push(newBooking);
    await saveBookings(existingBookings);

    // Create enhanced email transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      host: process.env.SMTP_HOST,
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Enhanced email template
    const enhancedHtmlTemplate = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Meeting Booking - Prime Softworks</title>
        <style>
            body {
                margin: 0;
                padding: 0;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: #333;
            }
            .container {
                max-width: 600px;
                margin: 0 auto;
                background: #ffffff;
                border-radius: 20px;
                overflow: hidden;
                box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            }
            .header {
                background: linear-gradient(135deg, #3562f4 0%, #9435f4 100%);
                padding: 40px 30px;
                text-align: center;
                color: white;
            }
            .header h1 {
                margin: 0;
                font-size: 28px;
                font-weight: 700;
            }
            .header .emoji {
                font-size: 48px;
                margin-bottom: 15px;
                display: block;
            }
            .content {
                padding: 40px 30px;
            }
            .section {
                margin-bottom: 30px;
                padding: 25px;
                background: #f8fafc;
                border-radius: 15px;
                border-left: 5px solid #3562f4;
            }
            .section h2 {
                margin: 0 0 20px 0;
                color: #3562f4;
                font-size: 20px;
                font-weight: 600;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .detail-row {
                display: flex;
                justify-content: space-between;
                margin-bottom: 12px;
                padding: 8px 0;
                border-bottom: 1px solid #e2e8f0;
            }
            .detail-row:last-child {
                border-bottom: none;
                margin-bottom: 0;
            }
            .label {
                font-weight: 600;
                color: #4a5568;
                min-width: 120px;
            }
            .value {
                color: #1a202c;
                font-weight: 500;
                flex: 1;
                text-align: right;
            }
            .project-description {
                background: #ffffff;
                padding: 20px;
                border-radius: 10px;
                border: 2px solid #e2e8f0;
                margin-top: 15px;
                line-height: 1.6;
            }
            .priority-badge {
                display: inline-block;
                background: linear-gradient(135deg, #ff6b6b, #ee5a52);
                color: white;
                padding: 8px 16px;
                border-radius: 20px;
                font-size: 12px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin-bottom: 20px;
            }
            .cta-section {
                background: linear-gradient(135deg, #3562f4, #9435f4);
                color: white;
                padding: 30px;
                border-radius: 15px;
                text-align: center;
                margin-top: 30px;
            }
            .cta-button {
                display: inline-block;
                background: white;
                color: #3562f4;
                padding: 15px 30px;
                border-radius: 10px;
                text-decoration: none;
                font-weight: 700;
                margin-top: 15px;
                transition: transform 0.2s;
            }
            .footer {
                padding: 30px;
                background: #1a202c;
                color: #a0aec0;
                text-align: center;
                font-size: 14px;
            }
            .attachment-info {
                background: #e6fffa;
                border: 2px dashed #38b2ac;
                padding: 20px;
                border-radius: 10px;
                text-align: center;
                margin-top: 15px;
            }
            @media (max-width: 600px) {
                .container { margin: 10px; }
                .header, .content { padding: 20px; }
                .detail-row { flex-direction: column; }
                .value { text-align: left; margin-top: 5px; }
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <span class="emoji">🚀</span>
                <h1>New Project Booking!</h1>
                <p>You have received a new project inquiry</p>
            </div>
            
            <div class="content">
                <div class="priority-badge">🔥 High Priority</div>
                
                <div class="section">
                    <h2>👤 Client Information</h2>
                    <div class="detail-row">
                        <span class="label">Full Name:</span>
                        <span class="value"><strong>${name}</strong></span>
                    </div>
                    <div class="detail-row">
                        <span class="label">Email:</span>
                        <span class="value"><a href="mailto:${email}" style="color: #3562f4; text-decoration: none;">${email}</a></span>
                    </div>
                    <div class="detail-row">
                        <span class="label">Phone:</span>
                        <span class="value"><a href="tel:${phone}" style="color: #3562f4; text-decoration: none;">${phone}</a></span>
                    </div>
                </div>

                <div class="section">
                    <h2>📅 Meeting Schedule</h2>
                    <div class="detail-row">
                        <span class="label">Date:</span>
                        <span class="value"><strong>${date}</strong></span>
                    </div>
                    <div class="detail-row">
                        <span class="label">Time Slot:</span>
                        <span class="value"><strong>${timeSlot}</strong></span>
                    </div>
                </div>

                <div class="section">
                    <h2>💼 Project Details</h2>
                    <div class="detail-row">
                        <span class="label">Project Type:</span>
                        <span class="value"><strong>${projectType}</strong></span>
                    </div>
                    <div class="detail-row">
                        <span class="label">Budget Range:</span>
                        <span class="value"><strong>${
                          budget || "Not specified"
                        }</strong></span>
                    </div>
                    <div class="detail-row">
                        <span class="label">Timeline:</span>
                        <span class="value"><strong>${
                          timeline || "Not specified"
                        }</strong></span>
                    </div>
                    
                    <h3 style="color: #3562f4; margin-top: 25px; margin-bottom: 15px;">📝 Project Description:</h3>
                    <div class="project-description">
                        ${projectDescription}
                    </div>
                    
                    ${
                      attachmentPath
                        ? `
                    <div class="attachment-info">
                        <h3 style="color: #38b2ac; margin: 0 0 10px 0;">📎 Attachment Included</h3>
                        <p style="margin: 0; color: #2d3748;">The client has uploaded a file: <strong>${attachmentPath
                          .split("/")
                          .pop()}</strong></p>
                        <p style="margin: 5px 0 0 0; font-size: 12px; color: #4a5568;">Check the uploads folder in your project directory</p>
                    </div>
                    `
                        : ""
                    }
                </div>

                <div class="cta-section">
                    <h3 style="margin: 0 0 10px 0;">🎯 Next Steps</h3>
                    <p style="margin: 0 0 15px 0;">A high-value client is waiting for your response!</p>
                    <a href="mailto:${email}" class="cta-button">Respond to Client</a>
                </div>
            </div>
            
            <div class="footer">
                <p>🏢 <strong>Prime Softworks</strong> - Professional Booking System</p>
                <p>This email was automatically generated from your website booking form</p>
                <p style="margin-top: 15px; font-size: 12px;">
                    📧 <a href="mailto:${
                      process.env.SMTP_USER
                    }" style="color: #9ca3af;">${process.env.SMTP_USER}</a> | 
                    🌐 <a href="https://primesoftworks.com" style="color: #9ca3af;">primesoftworks.com</a>
                </p>
            </div>
        </div>
    </body>
    </html>
    `;

    // Email options with attachment
    const mailOptions: any = {
      from: `"Prime Softworks Booking System" <${process.env.SMTP_USER}>`,
      to: process.env.SITE_MAIL_RECEIVER,
      subject: `🚀 NEW ${projectType.toUpperCase()} PROJECT - ${name} (${
        budget || "Budget TBD"
      })`,
      html: enhancedHtmlTemplate,
      attachments: [],
    };

    // Add attachment if exists
    if (attachment && attachment.size > 0) {
      mailOptions.attachments.push({
        filename: attachment.name,
        content: Buffer.from(await attachment.arrayBuffer()),
        contentType: attachment.type,
      });
    }

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      {
        message: "Meeting booked successfully!",
        bookingId: newBooking.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in booking process:", error);
    return NextResponse.json(
      { message: "Error processing booking", error: error },
      { status: 500 }
    );
  }
}

// GET endpoint to check available time slots
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date");

    if (!date) {
      return NextResponse.json(
        { message: "Date parameter required" },
        { status: 400 }
      );
    }

    const existingBookings = await loadBookings();
    const bookedSlots = existingBookings
      .filter((booking) => booking.date === date)
      .map((booking) => booking.timeSlot);

    return NextResponse.json({ bookedSlots }, { status: 200 });
  } catch (error) {
    console.error("Error fetching booked slots:", error);
    return NextResponse.json(
      { message: "Error fetching data" },
      { status: 500 }
    );
  }
}
