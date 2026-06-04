'use client'

import { Instagram, Mail, MessageCircle, MapPin } from 'lucide-react'

function ContactItem({ href, icon, label, sub }: { href: string; icon: React.ReactNode; label: string; sub?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', textDecoration: 'none', group: 'true' } as React.CSSProperties}
      onMouseEnter={(e) => {
        const label = e.currentTarget.querySelector<HTMLElement>('.label')
        if (label) label.style.color = '#ffffff'
      }}
      onMouseLeave={(e) => {
        const label = e.currentTarget.querySelector<HTMLElement>('.label')
        if (label) label.style.color = 'rgba(255,255,255,0.6)'
      }}
    >
      <span style={{ color: 'rgba(255,255,255,0.25)', marginTop: '1px', flexShrink: 0 }}>{icon}</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span className="label" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: 400, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.02em', transition: 'color 0.2s' }}>
          {label}
        </span>
        {sub && (
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 300, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.04em' }}>
            {sub}
          </span>
        )}
      </span>
    </a>
  )
}

function ColLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '9px', fontWeight: 500, letterSpacing: '0.4em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)', margin: '0 0 28px' }}>
      {children}
    </p>
  )
}

export default function FooterSection() {
  return (
    <footer style={{ width: '100%', background: '#000', borderTop: '1px solid rgba(255,255,255,0.06)' }}>

      {/* Top section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1.6fr',
          gap: '0',
          padding: 'clamp(48px, 7vh, 88px) clamp(40px, 7vw, 120px)',
        }}
      >
        {/* Col 1 — Brand */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingRight: '48px', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <span style={{ fontFamily: '"Great Vibes", cursive', fontSize: 'clamp(52px, 5.5vw, 80px)', color: '#c00000', lineHeight: 1, display: 'block' }}>
              Lambs
            </span>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: '11px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.28em', textTransform: 'uppercase', margin: '12px 0 0' }}>
              Vista o que te move
            </p>
          </div>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: '12px', color: 'rgba(255,255,255,0.2)', lineHeight: 1.7, margin: '40px 0 0', maxWidth: '240px' }}>
            Moda que nasce da rua.<br />
            Feita em Niterói, vestida em todo lugar.
          </p>
        </div>

        {/* Col 2 — Links */}
        <div style={{ padding: '0 40px', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          <ColLabel>Contato</ColLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <ContactItem
              href="https://instagram.com/lambs.clothing"
              icon={<Instagram size={14} />}
              label="@lambs.clothing"
              sub="Instagram"
            />
            <ContactItem
              href="mailto:contato@lambsclothing.com"
              icon={<Mail size={14} />}
              label="contato@lambsclothing.com"
              sub="E-mail"
            />
            <ContactItem
              href="https://wa.me/5521999999999"
              icon={<MessageCircle size={14} />}
              label="+55 (21) 99999-9999"
              sub="WhatsApp"
            />
            <ContactItem
              href="#"
              icon={<MapPin size={14} />}
              label="Niterói, RJ"
              sub="Brasil"
            />
          </div>
        </div>

        {/* Col 3 — Map */}
        <div style={{ paddingLeft: '48px', display: 'flex', flexDirection: 'column' }}>
          <ColLabel>Localização</ColLabel>
          <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)', flex: 1, minHeight: '200px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117988.42418143397!2d-43.20169375!3d-22.8838885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997240b47e07ef%3A0xf42ba6e36ec3e13!2sNiter%C3%B3i%2C%20RJ!5e0!3m2!1spt-BR!2sbr!4v1717518000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 'none', display: 'block', minHeight: '200px', filter: 'invert(92%) hue-rotate(180deg) brightness(0.8) saturate(0.5)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Niterói, RJ"
            />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '0 clamp(40px, 7vw, 120px)' }} />

      {/* Bottom bar */}
      <div
        style={{
          padding: '20px clamp(40px, 7vw, 120px)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 300, color: 'rgba(255,255,255,0.18)', letterSpacing: '0.04em' }}>
          © 2026 Lambs Clothing — Todos os direitos reservados.
        </span>
        <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.12)', letterSpacing: '0.2em' }}>
          DROP 001
        </span>
      </div>
    </footer>
  )
}
