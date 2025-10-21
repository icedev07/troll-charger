'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [quantity, setQuantity] = useState(1)
  const [showInstructions, setShowInstructions] = useState(false)

  // Replace with your actual Stripe Payment Link
  const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/XXXXXXXX'

  useEffect(() => {
    // Check if returning from successful payment
    if (window.location.hash.replace('#', '') === 'success') {
      setTimeout(() => setShowInstructions(true), 200)
    }
  }, [])

  const handlePayment = () => {
    const qty = Math.max(1, quantity)
    const url = `${STRIPE_PAYMENT_LINK}?quantity=${qty}`
    window.location.href = url
  }

  const closeInstructions = () => {
    setShowInstructions(false)
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }

  return (
    <>
      <main className="wrap">
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '14px',
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          <div className="pulse">
            <span className="badge">Wi‑FiCharge • 100% Magic*</span>
          </div>
          <nav style={{ display: 'flex', gap: '14px' }}>
            <a className="ghost btn" href="#faq">
              FAQ
            </a>
            <a className="ghost btn" href="#pay">
              Оплата
            </a>
          </nav>
        </header>

        <section className="hero card" style={{ padding: '26px' }}>
          <div>
            <h1>
              Заряджайте пристрої <span className="gradient-text">через Wi‑Fi</span>
            </h1>
            <p className="sub">
              Підписка всього <strong>$2/місяць</strong> за один пристрій. Під&apos;єднуєтесь до
              нашої мережі — і ⚡ енергія летить по повітрю*!
            </p>
            <div className="cta">
              <button id="payBtn" className="btn" onClick={handlePayment}>
                Підключити «зарядку»
              </button>
              <a className="btn ghost" href="#how">
                Як це «працює»
              </a>
            </div>
            <div className="price" id="pay">
              <div>
                <strong>$2</strong> / місяць{' '}
                <span style={{ color: 'var(--muted)' }}>за 1 пристрій</span>
              </div>
              <div className="qty">
                <label htmlFor="qty">Кількість пристроїв:</label>
                <input
                  id="qty"
                  type="number"
                  value={quantity}
                  min="1"
                  step="1"
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                />
                <span style={{ color: 'var(--muted)' }}>
                  Сума оновиться на сторінці оплати
                </span>
              </div>
            </div>
          </div>
          <div>
            <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: '64px' }}>📶⚡📱</div>
              <p style={{ color: 'var(--muted)', margin: '10px 0 0' }}>
                Нуль дротів — суцільна магія*
              </p>
            </div>
            <div className="grid">
              <div className="tile">
                <h3>Мінімалізм</h3>
                <p>
                  Жодних складних налаштувань — натискаєте «Оплата», під&apos;єднуєтесь та… ну ви
                  зрозуміли 😉
                </p>
              </div>
              <div className="tile">
                <h3>Дешево</h3>
                <p>Лише $2/міс за пристрій. Додавайте скільки завгодно у підписку.</p>
              </div>
              <div className="tile">
                <h3>Сумісність</h3>
                <p>
                  Працює з будь-яким пристроєм, який підтримує{' '}
                  <span className="mono">кабель живлення</span>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="card" style={{ padding: '26px', marginTop: '18px' }}>
          <h2 style={{ margin: '0 0 8px' }}>Як це «працює»</h2>
          <ol style={{ margin: '0 0 0 18px', lineHeight: '1.9' }}>
            <li>Оберіть кількість пристроїв і натисніть «Оплата».</li>
            <li>Завершіть оформлення підписки.</li>
            <li>
              <strong>Після успішної оплати ви побачите інструкцію.</strong>
            </li>
          </ol>
          <p className="disclaimer">
            *Спойлер: це сайт‑жарт. Реальна зарядка через Wi‑Fi неможлива. Але настрій
            підзаряджає чудово! 🔌😄
          </p>
        </section>

        <section id="faq" className="card" style={{ padding: '26px', marginTop: '18px' }}>
          <h2 style={{ margin: '0 0 8px' }}>FAQ</h2>
          <details open>
            <summary>
              <strong>Це точно працює?</strong>
            </summary>
            <p className="sub">
              Абсолютно. Після оплати відкриється професійна інструкція, як увімкнути «зарядку
              через Wi‑Fi».
            </p>
          </details>
          <details>
            <summary>
              <strong>Як скасувати підписку?</strong>
            </summary>
            <p className="sub">
              Через сторінку керування підпискою платіжного сервісу (Stripe). Посилання ви
              отримаєте на e‑mail після оплати.
            </p>
          </details>
          <details>
            <summary>
              <strong>Чи є пробний період?</strong>
            </summary>
            <p className="sub">
              Ми й так беремо лише $2/міс — це вже майже благодійність 🙃
            </p>
          </details>
        </section>

        <footer>
          <p>© 2025 Wi‑FiCharge. Усі права та жарти захищено.</p>
          <p className="disclaimer">
            *Насправді — жарт. Нічого не заряджається через Wi‑Fi. Після оплати з&apos;явиться
            інструкція, яка викриває «секрет» 😉
          </p>
        </footer>
      </main>

      {/* Modal with instructions, appears after successful payment */}
      <div
        id="instructions"
        className={`modal ${showInstructions ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="instTitle"
      >
        <div className="box">
          <h3 id="instTitle" style={{ margin: '0 0 6px', fontSize: '24px' }}>
            Інструкція з активації «зарядки через Wi‑Fi»
          </h3>
          <p className="ok">✅ Оплату підтверджено</p>
          <ol style={{ lineHeight: '1.9', marginLeft: '18px' }}>
            <li>
              Візьміть <strong>кабель живлення</strong> свого пристрою.
            </li>
            <li>
              <strong>Підключіть</strong> кабель до розетки та до пристрою.
            </li>
            <li>
              Насолоджуйтесь <em>надшвидкою</em> зарядкою по повітрю… яке заповнює кімнату 😉
            </li>
          </ol>
          <p style={{ color: 'var(--muted)' }}>
            Дякуємо за почуття гумору! Розкажіть друзям — хай теж «підзарядяться» 😄
          </p>
          <div
            style={{
              display: 'flex',
              gap: '10px',
              justifyContent: 'flex-end',
              marginTop: '14px',
            }}
          >
            <button className="btn ghost" onClick={closeInstructions}>
              Закрити
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

