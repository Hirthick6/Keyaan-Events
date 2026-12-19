import { siteConfig } from '../data/siteConfig.js'

/**
 * ============================================================
 * CENTRALIZED WHATSAPP INTEGRATION — Keyaan Events (Chennai & Madurai, Tamil Nadu)
 * Official WhatsApp Numbers: 7639785915 / 9585753365
 * Official Click-to-Chat Path: https://wa.me/917639785915
 * ============================================================
 */

export const DEFAULT_WHATSAPP_DISPLAY = '7639785915'
export const SECONDARY_WHATSAPP_DISPLAY = '9585753365'
export const DEFAULT_WHATSAPP_DIGITS = '917639785915'
export const SECONDARY_WHATSAPP_DIGITS = '919585753365'

/**
 * Strips all non-digit characters to return the standardized international digits string for wa.me.
 * Handles inputs like:
 *   "7639785915" -> "917639785915"
 *   "07988 827057"    -> "917639785915" (UK local to international)
 *   "https://wa.me/917639785915" -> "917639785915"
 */
export function getCleanWhatsAppNumber(rawNumber) {
  if (!rawNumber) return DEFAULT_WHATSAPP_DIGITS

  const str = String(rawNumber).trim()

  // If a full wa.me URL was passed
  if (str.includes('wa.me/')) {
    const segment = str.split('wa.me/')[1] || ''
    const extracted = segment.split(/[?#/]/)[0].replace(/[^0-9]/g, '')
    if (extracted) return extracted
  }

  const digits = str.replace(/[^0-9]/g, '')

  // Handle standard Indian 10-digit local format: 7639785915 -> 917639785915
  if (digits.length === 10) {
    return '91' + digits
  }

  // Handle 11-digit with leading 0: 07639785915 -> 917639785915
  if (digits.startsWith('0') && digits.length === 11) {
    return '91' + digits.slice(1)
  }

  return digits || DEFAULT_WHATSAPP_DIGITS
}

/**
 * Generates the official WhatsApp click-to-chat URL per WhatsApp documentation.
 * URL format: https://wa.me/<number>?text=<encoded_text>
 *
 * @param {string} rawNumber - Phone number string or studio setting
 * @param {string} messageText - Optional unencoded text message
 * @returns {string} Fully encoded https://wa.me click-to-chat URL
 */
export function getWhatsAppUrl(rawNumber, messageText = '') {
  const cleanNumber = getCleanWhatsAppNumber(rawNumber)
  if (messageText && typeof messageText === 'string' && messageText.trim().length > 0) {
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(messageText.trim())}`
  }
  return `https://wa.me/${cleanNumber}`
}

/**
 * Formats a clean, professional booking inquiry message for WhatsApp
 * containing all 8 customer-entered celebration details.
 */
export function formatBookingInquiryMessage({
  name = '',
  phone = '',
  email = '',
  eventType = 'Wedding Ceremony & Reception',
  date = '',
  location = '',
  guestCount = '',
  message = '',
} = {}) {
  const lines = [
    '*New Booking Inquiry — Keyaan Events*',
    '',
    `• *Customer Name:* ${name ? name.trim() : 'Not specified'}`,
    `• *Phone Number:* ${phone ? phone.trim() : 'Not specified'}`,
    `• *Email Address:* ${email ? email.trim() : 'Not specified'}`,
    `• *Event Type:* ${eventType ? eventType.trim() : 'General Photography'}`,
    `• *Event Date(s):* ${date ? String(date).trim() : 'To be confirmed'}`,
    `• *Venue / City:* ${location ? location.trim() : 'To be confirmed'}`,
    `• *Estimated Guest Count:* ${guestCount && guestCount.trim() ? guestCount.trim() : 'Not specified'}`,
    `• *Vision & Special Requests:* ${message && message.trim() ? message.trim() : 'None provided'}`,
  ]

  return lines.join('\n')
}

export function getServiceWhatsAppUrl(serviceName, rawNumber = DEFAULT_WHATSAPP_DIGITS) {
  const s = String(serviceName || '').trim()
  const lower = s.toLowerCase()
  let message

  if (lower.includes('wedding photography')) {
    message = 'Hi Keyaan Events, I am interested in your Wedding Photography services. Could you please share the packages, availability, and further details?'
  } else if (lower.includes('birthday')) {
    message = 'Hi Keyaan Events, I would like to enquire about Birthday Photography. Please share your photography packages and availability.'
  } else if (lower.includes('event management') || lower.includes('planning') || lower.includes('stage design') || lower.includes('production & execution')) {
    message = `Hi Keyaan Events, I am interested in your ${s || 'Event Management'} services. I would like to know about event planning, stage decoration, coordination, and available packages.`
  } else if (lower.includes('led wall') && !lower.includes('rental')) {
    message = `Hi Keyaan Events, I would like to enquire about ${s || 'LED Wall installation and event display'} services. Please share the available options and pricing details.`
  } else if (lower.includes('multi-camera') || lower.includes('live')) {
    message = `Hi Keyaan Events, I am interested in your ${s || 'Multi-Camera Live Event Production'} services. Please share the coverage options and pricing details.`
  } else if (lower.includes('rental') || lower.includes('frame') || lower.includes('360') || lower.includes('pyro') || lower.includes('paper blast')) {
    message = `Hi Keyaan Events, I would like to enquire about ${s || 'equipment rentals'}. Please share the availability, rental charges, and booking details for the selected equipment.`
  } else {
    message = `Hi Keyaan Events, I am interested in ${s || 'your event services'}. Please share availability and pricing details.`
  }

  return getWhatsAppUrl(rawNumber, message)
}

export function openWhatsAppEnquiry(serviceName, phoneNumber = DEFAULT_WHATSAPP_DIGITS) {
  openWhatsAppChat(getServiceWhatsAppUrl(serviceName, phoneNumber))
}

/**
 * Cross-platform WhatsApp opener (desktop browser & mobile apps).
 * Attempts to open in a new tab first; falls back to window.location
 * if a popup blocker or mobile browser blocks the new window.
 */
export function openWhatsAppChat(url) {
  if (typeof window === 'undefined' || !url) return
  try {
    const win = window.open(url, '_blank', 'noopener,noreferrer')
    if (!win || win.closed || typeof win.closed === 'undefined') {
      window.location.href = url
    }
  } catch (err) {
    window.location.href = url
  }
}
