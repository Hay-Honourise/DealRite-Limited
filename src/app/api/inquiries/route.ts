import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { sendInquiryEmail } from '@/lib/mail'
import { z } from 'zod'

const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Name is required.'),
  email: z.string().trim().email('Please provide a valid email address.'),
  phone: z.string().trim().min(5, 'Phone number is required.'),
  whatsapp: z.string().trim().optional().nullable(),
  interestedIn: z.string().trim().optional().nullable(),
  referredBy: z.string().trim().optional().nullable(),
  message: z.string().trim().optional().default(''),
  rawMessage: z.string().trim().optional(),
  propertyId: z.string().trim().optional().nullable(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validation = inquirySchema.safeParse(body)

    if (!validation.success) {
      const errorMessage = validation.error.issues[0]?.message || 'Invalid inquiry data.'
      return NextResponse.json({ error: errorMessage }, { status: 400 })
    }

    const { name, email, phone, whatsapp, interestedIn, referredBy, message, rawMessage, propertyId } = validation.data

    const inquiry = await prisma.inquiry.create({
      data: {
        name,
        email,
        phone,
        message: message || '',
        propertyId: propertyId || null,
        status: 'Pending',
      },
    })

    // Send email notification to operations team (dealriterealtyoperations@gmail.com)
    let mailResult: { success: boolean; delivered?: boolean; logged?: boolean; messageId?: string }
    try {
      mailResult = await sendInquiryEmail({
        name,
        email,
        phone,
        whatsapp,
        interestedIn,
        referredBy,
        message: rawMessage ?? message,
        propertyId,
      })
    } catch (mailError) {
      console.error('Failed to send notification email:', mailError)
      return NextResponse.json(
        {
          error: 'Inquiry saved, but failed to deliver notification email. Please check SMTP configuration.',
          data: inquiry,
        },
        { status: 502 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        emailDelivered: Boolean(mailResult.delivered),
        data: inquiry,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating inquiry:', error)
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 })
  }
}
