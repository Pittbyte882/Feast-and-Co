import { NextRequest, NextResponse } from 'next/server'
import { siteConfig } from '@/lib/siteConfig'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const {
      name, email, phone, eventType, guestCount,
      eventDate, venue, packageInterest, budgetRange,
      hearAboutUs, notes,
    } = body

    if (!name || !email || !eventType) {
      return NextResponse.json(
        { error: 'Name, email, and event type are required.' },
        { status: 400 }
      )
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Email service not configured.' },
        { status: 500 }
      )
    }

    const formattedDate = eventDate
      ? new Date(eventDate).toLocaleDateString('en-US', {
          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        })
      : 'Not specified'

    // ── 1. Notify the business owner ────────────────────────
    const notifyHtml = `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1A1A18;">
        <div style="background: #2D5016; padding: 32px 40px;">
          <h1 style="color: #fff; font-size: 24px; font-weight: 400; margin: 0; font-style: italic;">${siteConfig.name}</h1>
          <p style="color: rgba(255,255,255,0.65); font-size: 13px; margin: 6px 0 0; font-family: sans-serif; letter-spacing: 0.08em;">New Inquiry Received</p>
        </div>
        <div style="padding: 40px; background: #FAF6F0; border: 1px solid #e8ddd0;">
          <table style="width: 100%; border-collapse: collapse; font-family: sans-serif; font-size: 14px;">
            ${row('Name',              name)}
            ${row('Email',             email)}
            ${row('Phone',             phone || 'Not provided')}
            ${row('Event Type',        eventType)}
            ${row('Guest Count',       guestCount || 'Not specified')}
            ${row('Event Date',        formattedDate)}
            ${row('Venue',             venue || 'Not specified')}
            ${row('Package Interest',  packageInterest || 'Not specified')}
            ${row('Budget Range',      budgetRange || 'Not specified')}
            ${row('How They Found Us', hearAboutUs || 'Not specified')}
          </table>
          ${notes ? `
          <div style="margin-top: 24px; padding: 20px; background: #fff; border-left: 3px solid #C8A96E;">
            <p style="font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #6B6357; font-family: sans-serif; margin: 0 0 8px;">Additional Notes</p>
            <p style="font-size: 14px; color: #1A1A18; line-height: 1.7; margin: 0; font-family: sans-serif;">${notes}</p>
          </div>` : ''}
          <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #e8ddd0;">
            <a href="mailto:${email}" style="display: inline-block; background: #2D5016; color: #fff; padding: 12px 28px; font-family: sans-serif; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none;">Reply to ${name.split(' ')[0]}</a>
          </div>
        </div>
        <p style="font-family: sans-serif; font-size: 11px; color: #A89E88; text-align: center; padding: 20px;">
          This inquiry was submitted via the ${siteConfig.name} website.
        </p>
      </div>
    `

    // ── 2. Auto-reply to the client ─────────────────────────
    const clientHtml = `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1A1A18;">
        <div style="background: #2D5016; padding: 32px 40px;">
          <h1 style="color: #fff; font-size: 24px; font-weight: 400; margin: 0; font-style: italic;">${siteConfig.name}</h1>
          <p style="color: rgba(255,255,255,0.65); font-size: 13px; margin: 6px 0 0; font-family: sans-serif; letter-spacing: 0.08em; text-transform: uppercase;">Thank you for your inquiry</p>
        </div>
        <div style="padding: 40px; background: #FAF6F0; border: 1px solid #e8ddd0;">
          <p style="font-size: 18px; font-style: italic; color: #1A1A18; margin: 0 0 16px;">Dear ${name.split(' ')[0]},</p>
          <p style="font-family: sans-serif; font-size: 14px; line-height: 1.8; color: #6B6357; margin: 0 0 16px;">
            Thank you for reaching out to ${siteConfig.name}. We are thrilled to hear about your upcoming
            ${eventType.toLowerCase()} and would love to be part of making it an unforgettable experience.
          </p>
          <p style="font-family: sans-serif; font-size: 14px; line-height: 1.8; color: #6B6357; margin: 0 0 24px;">
            A member of our events team will review your inquiry and be in touch within
            <strong style="color: #2D5016;">24 hours</strong> to discuss your vision and next steps.
          </p>
          <div style="padding: 20px 24px; background: #fff; border-left: 3px solid #C8A96E; margin-bottom: 32px;">
            <p style="font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #6B6357; font-family: sans-serif; margin: 0 0 12px;">Your Inquiry Summary</p>
            <table style="width: 100%; font-family: sans-serif; font-size: 13px; color: #6B6357; border-collapse: collapse;">
              ${row('Event Type',  eventType,                        true)}
              ${row('Event Date',  formattedDate,                    true)}
              ${row('Guest Count', guestCount || 'Not specified',    true)}
              ${row('Package',     packageInterest || 'Not specified', true)}
            </table>
          </div>
          <p style="font-family: sans-serif; font-size: 14px; line-height: 1.8; color: #6B6357; margin: 0 0 8px;">
            In the meantime, feel free to reach out directly:
          </p>
          <p style="font-family: sans-serif; font-size: 14px; color: #2D5016; margin: 0;">
            <a href="tel:${siteConfig.phone}" style="color: #2D5016; text-decoration: none;">${siteConfig.phone}</a>
            &nbsp;|&nbsp;
            <a href="mailto:${siteConfig.email}" style="color: #2D5016; text-decoration: none;">${siteConfig.email}</a>
          </p>
        </div>
        <div style="padding: 24px 40px; background: #2D5016; text-align: center;">
          <p style="font-style: italic; color: rgba(255,255,255,0.8); font-size: 15px; margin: 0;">
            Warmly, the ${siteConfig.name} team
          </p>
        </div>
      </div>
    `

    // ── Send both emails via Resend ──────────────────────────
    const [notifyRes, clientRes] = await Promise.all([
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          from:     `${siteConfig.name} <${siteConfig.fromEmail}>`,
          to:       [siteConfig.notifyEmail],
          subject:  `New Inquiry: ${eventType} — ${name}`,
          html:     notifyHtml,
          reply_to: email,
        }),
      }),
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          from:    `${siteConfig.name} <${siteConfig.fromEmail}>`,
          to:      [email],
          subject: `We received your inquiry — ${siteConfig.name}`,
          html:    clientHtml,
        }),
      }),
    ])

    if (!notifyRes.ok || !clientRes.ok) {
      const err = await notifyRes.json()
      console.error('Resend error:', err)
      return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 })
    }

    return NextResponse.json({ success: true })

  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Unexpected server error.' }, { status: 500 })
  }
}

function row(label: string, value: string, compact = false) {
  return `
    <tr>
      <td style="padding: ${compact ? '4px 12px 4px 0' : '8px 16px 8px 0'}; color: #A89E88; white-space: nowrap; vertical-align: top;">${label}</td>
      <td style="padding: ${compact ? '4px 0' : '8px 0'}; color: #1A1A18;">${value}</td>
    </tr>
  `
}