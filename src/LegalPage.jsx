import { useEffect, useState } from 'react'
import './Legal.css'
import { Header, Footer } from './Layout.jsx'
import { LEGAL, UPDATED } from './legalContent.js'

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-90px 0px -65% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [ids])
  return active
}

export default function LegalPage({ page }) {
  const doc = LEGAL[page]
  const other = LEGAL[page === 'terms' ? 'privacy' : 'terms']
  const ids = doc.sections.map((s) => s.id)
  const active = useActiveSection(ids)

  useEffect(() => {
    document.title = `${doc.title} - Rocketigo`
  }, [doc.title])

  return (
    <>
      <a href="#noi-dung" className="skip-link">Bỏ qua đến nội dung</a>
      <Header />
      <main id="noi-dung">
        <section className="legal-hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Điều hướng phân cấp">
              <a href="/">Trang chủ</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{doc.title}</span>
            </nav>
            <span className="kicker">{doc.kicker}</span>
            <h1>{doc.title}</h1>
            <p>{doc.intro}</p>
            <small>Cập nhật lần cuối: <time dateTime="2026-12-04">{UPDATED}</time></small>
          </div>
        </section>

        <div className="container legal-layout">
          <aside className="toc">
            <nav aria-label="Mục lục">
              <strong>Nội dung</strong>
              <ol>
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
                      {s.title.replace(/^\d+\.\s*/, '')}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="legal-body">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.title}</h2>
                {s.body.map((p) => <p key={p}>{p}</p>)}
                {s.list && (
                  <ul>
                    {s.list.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                )}
              </section>
            ))}

            <div className="legal-contact">
              <h2>Liên hệ</h2>
              <p>Nếu có câu hỏi về {doc.title.toLowerCase()}, vui lòng liên hệ Rocketigo:</p>
              <p>
                <a href="mailto:rocketigo.38@gmail.com">rocketigo.38@gmail.com</a>
                {' · '}
                <a href="tel:0378425435">037 8425435</a>
              </p>
              <a className="btn btn-ghost" href={other.path}>Xem {other.title.toLowerCase()} →</a>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
