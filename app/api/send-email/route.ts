import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const { email, phone, projectType } = await request.json();

    if (!email || !projectType || !phone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // ترجمة نوع المشروع
    const projectTypeText =
      projectType === "ios"
        ? "iOS"
        : projectType === "android"
        ? "Android"
        : "Web";

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "mohamedOSFekry@gmail.com",
        pass: "owab blol zvgi qqeh", // ⚠️ غيّر ده لـ process.env.EMAIL_PASS في الإنتاج
      },
    });

    // اللوجو كـ attachment مشترك
    const logoAttachment = {
      filename: "logo.png",
      path: "https://www.primesoftworks.com/logoo.png",
      cid: "logo@primesoftworks",
    };

    // 1. إيميل التأكيد للعميل
    await transporter.sendMail({
      from: '"Prime Softworks" <ahmadhema2015@gmail.com>',
      to: email,
      subject: "شكراً لاهتمامك باستشارتنا المجانية 🚀",
      text: `
مرحباً!

تلقينا طلب استشارتك المجانية بنجاح.

تفاصيل طلبك:
- نوع المشروع: ${projectTypeText}
- رقم التليفون: ${phone}

سنتواصل معك خلال 24 ساعة إن شاء الله.

تحياتنا,
فريق Prime Softworks
ahmadhema2015@gmail.com

Hello World! 🌍
      `.trim(),
      html: `
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="cid:logo@primesoftworks" alt="Prime Softworks Logo" style="width: 150px; height: auto;" />
        </div>
        <h2 style="color: #05fa88; text-align: center;">شكراً لاهتمامك بنا! 🚀</h2>
        <p>تلقينا طلب استشارتك المجانية بنجاح.</p>
        <ul>
          <li><strong>نوع المشروع:</strong> ${projectTypeText}</li>
          <li><strong>رقم التليفون:</strong> ${phone}</li>
        </ul>
        <p>هنتواصل معاك خلال 24 ساعة إن شاء الله.</p>
        <br>
        <p>تحياتنا،<br><strong>فريق Prime Softworks</strong></p>
        <p style="color: #05fa88; text-align: center;"><strong>Hello World! 🌍</strong></p>
      `,
      attachments: [logoAttachment],
    });

    // 2. إيميل الإشعار ليك أنت (Ahmad)
    await transporter.sendMail({
      from: '"Prime Softworks" <ahmadhema2015@gmail.com>',
      to: "ahmadhema2015@gmail.com",
      subject: "🔔 حجز استشارة مجانية جديدة!",
      text: `
حجز جديد وصل!

تفاصيل العميل:
- الإيميل: ${email}
- رقم التليفون: ${phone}
- نوع المشروع: ${projectTypeText}

تواصل معاه في أقرب وقت خلال 24 ساعة.

تحيات السيستم 😎
      `.trim(),
      html: `
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="cid:logo@primesoftworks" alt="Prime Softworks Logo" style="width: 150px; height: auto;" />
        </div>
        <h2 style="color: #ff0000; text-align: center;">🔔 حجز استشارة جديدة!</h2>
        <p><strong>إيميل العميل:</strong> ${email}</p>
        <p><strong>رقم التليفون:</strong> <strong dir="ltr">${phone}</strong></p>
        <p><strong>نوع المشروع:</strong> ${projectTypeText}</p>
        <br>
        <p>تواصل معاه خلال 24 ساعة عشان ما يفوتكش العميل 🚀</p>
        <p>تحيات السيستم الآلي,</p>
        <p style="text-align: center;"><strong>Prime Softworks</strong></p>
      `,
      attachments: [logoAttachment],
    });

    return NextResponse.json({ success: true, message: "تم الإرسال بنجاح" });
  } catch (error: any) {
    console.error("خطأ في إرسال الإيميل:", error);
    return NextResponse.json(
      { error: "فشل في الإرسال", details: error.message },
      { status: 500 }
    );
  }
}
