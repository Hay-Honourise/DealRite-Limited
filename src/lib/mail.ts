import nodemailer from 'nodemailer'

export interface InquiryData {
  name: string
  email: string
  phone: string
  whatsapp?: string | null
  interestedIn?: string | null
  referredBy?: string | null
  message: string
  propertyId?: string | null
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatWhatsAppDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/[^0-9]/g, '')
  if (!digits) return ''
  if (digits.startsWith('0')) return '234' + digits.substring(1)
  if (digits.startsWith('234')) return digits
  return '234' + digits
}

export async function sendInquiryEmail(data: InquiryData) {
  const smtpHost = process.env.SMTP_HOST?.trim()
  const smtpPort = process.env.SMTP_PORT?.trim()
  const smtpUser = process.env.SMTP_USER?.trim()
  const smtpPass = process.env.SMTP_PASS?.trim()
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim() || 'dealriterealtyoperations@gmail.com'

  const hasCredentials = Boolean(smtpHost && smtpPort && smtpUser && smtpPass)

  const interestedLabel = data.interestedIn?.trim() || data.propertyId?.trim() || 'General Inquiry'
  const whatsappDisplay = data.whatsapp?.trim() || data.phone
  const referralDisplay = data.referredBy?.trim() || 'Not specified'

  const subject = `New Website Inquiry from ${data.name} (${interestedLabel})`
  const text = `
New Inquiry Received:
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
WhatsApp: ${whatsappDisplay}
Interested In: ${interestedLabel}
How They Heard About Us: ${referralDisplay}

Message:
${data.message || 'No message content provided.'}
`.trim()

  const whatsappDigits = formatWhatsAppDigits(whatsappDisplay)
  const safeName = escapeHtml(data.name)
  const safeEmail = escapeHtml(data.email)
  const safePhone = escapeHtml(data.phone)
  const safeWhatsapp = escapeHtml(whatsappDisplay)
  const safeInterested = escapeHtml(interestedLabel)
  const safeReferral = escapeHtml(referralDisplay)
  const safeMessage = escapeHtml(data.message || 'No message content provided.')

  const html = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #334155; max-width: 600px; margin: 0 auto; border: 1px solid #f1f5f9; border-radius: 24px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);">
      <div style="background-color: #0c1d33; padding: 32px 24px; text-align: center; border-bottom: 4px solid #FC6600;">
        <h2 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 900; letter-spacing: 0.05em;">DEALRITE REALTY LIMITED</h2>
        <p style="color: #ff8533; margin: 8px 0 0 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.15em;">New Customer Inquiry Alert</p>
      </div>
      <div style="padding: 32px 24px; background-color: #ffffff;">
        <p style="font-size: 15px; font-weight: 600; color: #1e293b; margin: 0 0 16px 0;">Hello Operations Team,</p>
        <p style="font-size: 14px; color: #64748b; margin: 0 0 24px 0;">A visitor has just submitted an inquiry on the DealRite Realty website. Below are the full details:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; font-weight: 700; color: #0c1d33; width: 34%;">Full Name</td>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; color: #334155;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; font-weight: 700; color: #0c1d33;">Email Address</td>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; color: #334155;"><a href="mailto:${safeEmail}" style="color: #FC6600; text-decoration: none; font-weight: 600;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; font-weight: 700; color: #0c1d33;">Phone Number</td>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; color: #334155;"><a href="tel:${safePhone}" style="color: #FC6600; text-decoration: none; font-weight: 600;">${safePhone}</a></td>
          </tr>
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; font-weight: 700; color: #0c1d33;">WhatsApp</td>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; color: #334155;">${safeWhatsapp}</td>
          </tr>
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; font-weight: 700; color: #0c1d33;">Interested In</td>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; color: #334155; font-weight: 700;">${safeInterested}</td>
          </tr>
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; font-weight: 700; color: #0c1d33;">Referral Source</td>
            <td style="padding: 12px; border-bottom: 1px solid #f1f5f9; color: #334155;">${safeReferral}</td>
          </tr>
        </table>

        <div style="background-color: #f8fafc; border-left: 4px solid #FC6600; padding: 20px; border-radius: 0 16px 16px 0; margin-bottom: 32px;">
          <h4 style="margin: 0 0 8px 0; color: #0c1d33; font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em;">Visitor Message / Request:</h4>
          <p style="margin: 0; font-size: 14px; color: #475569; white-space: pre-wrap; line-height: 1.5;">${safeMessage}</p>
        </div>
        
        <div style="text-align: center; margin-top: 10px;">
          <a href="mailto:${safeEmail}" style="background-color: #0c1d33; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 12px; font-weight: 700; font-size: 12px; display: inline-block; text-transform: uppercase; letter-spacing: 0.05em; margin-right: 10px; border: 1px solid #0c1d33; box-shadow: 0 4px 6px -1px rgba(12, 29, 51, 0.15);">Reply via Email</a>
          ${whatsappDigits ? `<a href="https://wa.me/${whatsappDigits}" target="_blank" style="background-color: #16a34a; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 12px; font-weight: 700; font-size: 12px; display: inline-block; text-transform: uppercase; letter-spacing: 0.05em; border: 1px solid #16a34a; box-shadow: 0 4px 6px -1px rgba(22, 163, 74, 0.15);">WhatsApp Client</a>` : ''}
        </div>
      </div>
      <div style="background-color: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #f1f5f9; font-size: 11px; color: #94a3b8; font-weight: 500;">
        This notification was automatically dispatched from the DealRite Realty portal server.
      </div>
    </div>
  `

  if (!hasCredentials) {
    console.warn('SMTP credentials are not configured in .env. Inquiry email was logged locally instead of sent.')
    console.log('--- LOCAL SMTP FALLBACK LOG ---')
    console.log('Recipient:', receiverEmail)
    console.log('Subject:', subject)
    console.log('Content:', text)
    console.log('--------------------------------')
    return { success: true, delivered: false, logged: true }
  }

  const parsedPort = parseInt(smtpPort!, 10)
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: parsedPort,
    secure: parsedPort === 465, // true for port 465 (SMTPS), false for 587 (STARTTLS)
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  try {
    const info = await transporter.sendMail({
      from: `"DealRite Inquiries Portal" <${smtpUser}>`,
      to: receiverEmail,
      subject,
      text,
      html,
      replyTo: data.email,
    })
    console.log('Inquiry email successfully delivered:', info.messageId)
    return { success: true, delivered: true, messageId: info.messageId }
  } catch (err) {
    console.error('SMTP email transmission failed:', err)
    throw err
  }
}
