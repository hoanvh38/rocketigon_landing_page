import { useState } from 'react'
import './App.css'

const NAV = [
  ['Dịch vụ', '/#services'],
  ['Ứng dụng', '/#app'],
  ['Cách hoạt động', '/#how'],
  ['Tính năng', '/#features'],
  ['Món ngon', '/#menu'],
  ['Đánh giá', '/#reviews'],
  ['Hỏi đáp', '/#faq'],
]

export function Logo({ full = false }) {
  if (full) {
    return (
      <a href="/#top" className="logo" aria-label="Rocketigo">
        <img src="/logo-full.png" alt="Rocketigo" className="logo-full" />
      </a>
    )
  }
  return (
    <a href="/#top" className="logo" aria-label="Rocketigo">
      <img src="/logo-footer.png" alt="" className="logo-img" />
      <span>Rocketigo</span>
    </a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo full />
        <nav className={`nav ${open ? 'open' : ''}`}>
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="/#download" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Tải ứng dụng
          </a>
        </nav>
        <button
          className="menu-btn"
          aria-label="Mở menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Logo />
          <p>Giao đồ ăn siêu tốc - nóng hổi trong 20 phút. Đang phục vụ tại Hà Tĩnh.</p>
        </div>
        <div>
          <strong>Khám phá</strong>
          {NAV.slice(0, 3).map(([l, h]) => <a key={h} href={h}>{l}</a>)}
        </div>
        <div>
          <strong>Pháp lý</strong>
          <a href="/dieu-khoan/">Điều khoản sử dụng</a>
          <a href="/chinh-sach/">Chính sách bảo mật</a>
        </div>
        <div>
          <strong>Liên hệ</strong>
          <a href="mailto:rocketigo.38@gmail.com">rocketigo.38@gmail.com</a>
          <a href="tel:0378425435">Hotline: 037 8425435</a>
        </div>
      </div>
      <div className="container copy">© {new Date().getFullYear()} Rocketigo. Bảo lưu mọi quyền.</div>
    </footer>
  )
}
