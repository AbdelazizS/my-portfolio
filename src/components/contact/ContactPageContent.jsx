import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { ArrowRight, Mail, MapPin, Phone, Send } from 'lucide-react'
import { site, getFormspreeContactUrl } from '@/config/site'
import { submitToFormspree } from '@/utils/formspree'
import { cn } from '@/lib/utils'
import { t } from '@/lib/copy'

const BRAND = '#42c77a'
const MAX_FILES = 4
const MAX_MB = 10

/**
 * @param {{ className?: string, showHeader?: boolean, titleAsH2?: boolean }} props
 */
export function ContactPageContent({ className, showHeader = true, titleAsH2 = false }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('idle')

  const onFileChange = (e) => {
    const picked = Array.from(e.target.files || [])
    const next = []
    for (const f of picked.slice(0, MAX_FILES)) {
      if (f.size > MAX_MB * 1024 * 1024) {
        toast.error(`${f.name} is larger than ${MAX_MB}MB`)
        continue
      }
      if (!/^image\//.test(f.type)) {
        toast.error(`${f.name} is not an image`)
        continue
      }
      next.push(f)
    }
    setFiles(next)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const subject = form.subject.trim()
    const message = form.message.trim()
    if (!name || !email || !message) {
      setStatus('error')
      toast.error(t('contact.error'))
      return
    }

    setStatus('sending')
    const endpoint = getFormspreeContactUrl()
    if (endpoint) {
      const res = await submitToFormspree(
        endpoint,
        {
          name,
          email,
          subject,
          message,
          _subject: subject || 'Portfolio contact',
        },
        files.length ? files : null
      )
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
        setFiles([])
        toast.success(t('contact.success'))
      } else {
        setStatus('error')
        toast.error(t('contact.error'))
      }
      return
    }

    if (files.length) {
      toast.message('Add VITE_FORMSPREE_CONTACT to send attachments, or remove images to use mailto.')
      setStatus('error')
      return
    }

    const sub = encodeURIComponent(subject || 'Portfolio contact')
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${site.email}?subject=${sub}&body=${body}`
    setStatus('success')
    setForm({ name: '', email: '', subject: '', message: '' })
    toast.success(t('contact.success'))
  }

  const HeadingTag = titleAsH2 ? 'h2' : 'h1'

  return (
    <div className={cn('mx-auto max-w-5xl', className)}>
      {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="text-muted-foreground text-xs font-semibold uppercase tracking-[0.2em]">{t('contact.pageEyebrow')}</p>
          <HeadingTag className="font-heading text-foreground mt-2 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            {t('contact.pageTitle')}{' '}
            <span style={{ color: BRAND }}>{t('contact.pageTitleAccent')}</span>
          </HeadingTag>
          <p className="text-muted-foreground mx-auto mt-4 max-w-3xl text-lg">{t('contact.pageSubtitle')}</p>
        </motion.div>
      )}

      <div className="grid gap-10 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <div className="mb-6 flex items-center gap-2">
            <div className="h-6 w-1 rounded-full" style={{ backgroundColor: BRAND }} />
            <h2 className="text-xl font-bold text-foreground">{t('contact.infoTitle')}</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-xl">
                <Mail className="size-[18px]" style={{ color: BRAND }} />
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: BRAND }}>
                  {t('contact.email')}
                </p>
                <a href={`mailto:${site.email}`} className="font-medium text-foreground hover:underline">
                  {site.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-xl">
                <Phone className="size-[18px]" style={{ color: BRAND }} />
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: BRAND }}>
                  {t('contact.phone')}
                </p>
                <a href={`tel:${site.phoneTel}`} className="font-medium text-foreground hover:underline">
                  {site.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-xl">
                <MapPin className="size-[18px]" style={{ color: BRAND }} />
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: BRAND }}>
                  {t('contact.location')}
                </p>
                <p className="font-medium text-foreground">{site.location}</p>
              </div>
            </div>
          </div>

          <div className="bg-muted mt-8 rounded-2xl border border-border p-6">
            <h3 className="font-bold text-foreground">{t('contact.promoTitle')}</h3>
            <p className="text-muted-foreground mt-1 text-sm">{t('contact.promoDesc')}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-black hover:opacity-90"
                style={{ backgroundColor: BRAND }}
              >
                {t('contact.viewPortfolio')} <ArrowRight className="size-3.5" />
              </Link>
              <Link
                to="/services"
                className="border-border text-foreground hover:bg-accent inline-flex items-center gap-1 rounded-full border px-4 py-2 text-sm font-medium transition-colors"
                style={{ borderColor: `${BRAND}55`, color: BRAND }}
              >
                {t('contact.viewServicesBtn')} <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
          <div className="mb-6 flex items-center gap-2">
            <div className="h-6 w-1 rounded-full" style={{ backgroundColor: BRAND }} />
            <h2 className="text-xl font-bold text-foreground">{t('contact.formTitle')}</h2>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">{t('contact.name')} *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border-input bg-background text-foreground focus-visible:ring-ring mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none focus-visible:ring-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">{t('contact.email')} *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="border-input bg-background text-foreground focus-visible:ring-ring mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none focus-visible:ring-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">{t('contact.subject')}</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="border-input bg-background text-foreground focus-visible:ring-ring mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none focus-visible:ring-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">{t('contact.message')} *</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="border-input bg-background text-foreground focus-visible:ring-ring mt-1 w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none focus-visible:ring-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">{t('contact.attach')}</label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                multiple
                onChange={onFileChange}
                className="border-input bg-background text-foreground focus-visible:ring-ring mt-1 w-full cursor-pointer rounded-xl border px-3 py-2 text-sm outline-none file:me-3 file:rounded-lg file:border-0 file:bg-muted file:px-3 file:py-1.5 file:text-sm focus-visible:ring-2"
              />
              <p className="text-muted-foreground mt-1 text-xs">{t('contact.attachHint')}</p>
            </div>
            {status === 'error' && <p className="text-destructive text-sm">{t('contact.error')}</p>}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-black transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: BRAND }}
            >
              {status === 'sending' ? t('contact.sending') : t('contact.send')}
              <Send className="size-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
