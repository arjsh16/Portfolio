import fs from "fs"
import path from "path"
import nodemailer from "nodemailer"

const DATA_DIR = path.join(process.cwd(), "data")
const DATA_FILE = path.join(DATA_DIR, "visitors.json")

export type VisitorStats = {
  month: string
  count: number
  lastEmailSentAt?: string
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

function ensureDataFile() {
  ensureDataDir()
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ month: currentMonthKey(), count: 0 }, null, 2))
  }
}

export function currentMonthKey() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
}

export function getVisitorStats(): VisitorStats {
  ensureDataFile()
  const raw = fs.readFileSync(DATA_FILE, "utf-8")
  try {
    const parsed = JSON.parse(raw) as VisitorStats
    if (!parsed.month) {
      parsed.month = currentMonthKey()
    }
    if (parsed.month !== currentMonthKey()) {
      parsed.month = currentMonthKey()
      parsed.count = 0
      parsed.lastEmailSentAt = undefined
      fs.writeFileSync(DATA_FILE, JSON.stringify(parsed, null, 2))
    }
    return parsed
  } catch {
    const fallback: VisitorStats = { month: currentMonthKey(), count: 0 }
    fs.writeFileSync(DATA_FILE, JSON.stringify(fallback, null, 2))
    return fallback
  }
}

export function incrementVisitorCount(): VisitorStats {
  const stats = getVisitorStats()
  const next = { ...stats, count: stats.count + 1 }
  fs.writeFileSync(DATA_FILE, JSON.stringify(next, null, 2))
  return next
}

export async function maybeSendMonthlyVisitorReport() {
  const stats = getVisitorStats()
  const currentMonth = currentMonthKey()

  if (!process.env.PORTFOLIO_NOTIFY_EMAIL) {
    return { sent: false, reason: "PORTFOLIO_NOTIFY_EMAIL missing" }
  }

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return { sent: false, reason: "SMTP config missing" }
  }

  if (stats.month !== currentMonth || stats.lastEmailSentAt === currentMonth) {
    return { sent: false, reason: "report not due" }
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT || 587) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const monthLabel = new Date().toLocaleString("en-US", { month: "long", year: "numeric" })
  const mail = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.PORTFOLIO_NOTIFY_EMAIL,
    subject: `Portfolio monthly visitors: ${monthLabel}`,
    text: `Monthly portfolio visitors for ${monthLabel}: ${stats.count}\n\nThis is an automated report from your portfolio site.`,
  }

  await transporter.sendMail(mail)

  const updated = {
    ...stats,
    month: currentMonth,
    lastEmailSentAt: currentMonth,
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(updated, null, 2))

  return { sent: true, count: stats.count }
}
