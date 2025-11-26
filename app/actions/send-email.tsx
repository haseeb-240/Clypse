"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

interface ContactFormData {
  name: string
  email: string
  projectDetails: string
}

export async function sendContactEmail(data: ContactFormData, captchaToken: string) {
  try {
    const captchaVerification = await fetch("https://hcaptcha.com/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `response=${captchaToken}&secret=${process.env.HCAPTCHA_SECRET_KEY}`,
    })

    const captchaResult = await captchaVerification.json()

    if (!captchaResult.success) {
      console.error("[v0] CAPTCHA verification failed:", captchaResult)
      return { success: false, error: "CAPTCHA verification failed. Please try again." }
    }

    const result = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "haseebmahboob7865@gmail.com",
      replyTo: data.email,
      subject: `New Contact Form Submission from ${data.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #e50914;">New Contact Form Submission</h2>
          <div style="background-color: #f4f4f4; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Project Details:</strong></p>
            <p style="white-space: pre-wrap; color: #333;">${data.projectDetails}</p>
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">
            Reply directly to this email to respond to the client.
          </p>
        </div>
      `,
    })

    if (result.error) {
      console.error("[v0] Resend error:", result.error)
      return { success: false, error: result.error.message }
    }

    return { success: true, data: result.data }
  } catch (error) {
    console.error("[v0] Email send error:", error)
    return { success: false, error: "Failed to send email" }
  }
}

export async function getHcaptchaSiteKey() {
  return process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY || ""
}
