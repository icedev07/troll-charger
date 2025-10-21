# Wi-Fi Charge - Жарт про зарядку через Wi-Fi 📶⚡

Яскравий мінімалістичний сайт-жарт про "зарядку пристроїв через Wi-Fi" за підпискою $2/місяць. Після "оплати" користувач отримує кумедну інструкцію, яка розкриває секрет 😉

## 🚀 Технології

- **Next.js 14** (App Router) - React framework для production
- **TypeScript** - типізація для надійності коду
- **React 18** - останні можливості React
- **Node.js 18.17+** (LTS) - рекомендована версія

## 📦 Встановлення

1. **Клонуйте репозиторій:**
```bash
git clone <your-repo-url>
cd troll-charger
```

2. **Встановіть залежності:**
```bash
npm install
```

3. **Налаштуйте Stripe Payment Link:**
   - Відкрийте `src/app/page.tsx`
   - Знайдіть рядок: `const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/XXXXXXXX'`
   - Замініть на ваше посилання Stripe Payment Link
   - У налаштуваннях Stripe Payment Link:
     - Увімкніть **adjustable quantity** (для вибору кількості пристроїв)
     - Налаштуйте **success URL** на: `https://your-domain.com/#success`

4. **Запустіть локально:**
```bash
npm run dev
```

Відкрийте [http://localhost:3000](http://localhost:3000) у браузері.

## 🌐 Розгортання

### На Vercel (рекомендовано для Next.js)

1. **Через Vercel Dashboard:**
   - Перейдіть на [vercel.com](https://vercel.com)
   - Натисніть "New Project"
   - Імпортуйте свій GitHub/GitLab/Bitbucket репозиторій
   - Vercel автоматично визначить налаштування Next.js
   - Натисніть "Deploy"

2. **Через Vercel CLI:**
```bash
npm install -g vercel
vercel
```

### На Netlify

1. **Через Netlify Dashboard:**
   - Перейдіть на [netlify.com](https://netlify.com)
   - Натисніть "Add new site" → "Import an existing project"
   - Підключіть свій Git репозиторій
   - Build settings заповнять автоматично з `netlify.toml`
   - Натисніть "Deploy site"

2. **Через Netlify CLI:**
```bash
npm install -g netlify-cli
netlify init
netlify deploy --prod
```

## 🔧 Налаштування

### Environment Variables (опціонально)

Якщо ви хочете зберігати Stripe Payment Link у змінних оточення:

1. Створіть файл `.env.local`:
```env
NEXT_PUBLIC_STRIPE_PAYMENT_LINK=https://buy.stripe.com/your-link
```

2. Оновіть `src/app/page.tsx`:
```typescript
const STRIPE_PAYMENT_LINK = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || 'https://buy.stripe.com/XXXXXXXX'
```

3. Додайте змінну в Vercel/Netlify Dashboard:
   - **Vercel:** Settings → Environment Variables
   - **Netlify:** Site settings → Environment variables

## 📁 Структура проєкту

```
troll-charger/
├── src/
│   └── app/
│       ├── layout.tsx      # Layout з метаданими та шрифтами
│       ├── page.tsx        # Головна сторінка з логікою
│       └── globals.css     # Глобальні стилі
├── .gitignore
├── .nvmrc                  # Версія Node.js
├── eslintrc.json
├── netlify.toml            # Налаштування Netlify
├── next.config.js          # Конфігурація Next.js (static export)
├── package.json
├── tsconfig.json
├── vercel.json             # Налаштування Vercel
└── README.md
```

## 🛠️ Доступні команди

```bash
npm run dev      # Запустити dev сервер (http://localhost:3000)
npm run build    # Збілдити для production
npm start        # Запустити production сервер (після build)
npm run lint     # Перевірити код на помилки
```

## 🎨 Особливості

- ✨ Сучасний дизайн з градієнтами та анімаціями
- 📱 Повністю адаптивний (mobile-first)
- ⚡ Оптимізовано для performance
- 🌍 Українська локалізація
- 🎭 Модальне вікно з "інструкцією" після оплати
- 💳 Інтеграція з Stripe Payment Links
- 🚀 Готово до deploy на Vercel/Netlify

## 📝 Як це працює

1. Користувач обирає кількість "пристроїв" для зарядки
2. Натискає "Підключити зарядку"
3. Переходить на Stripe для оплати
4. Після успішної оплати повертається з `#success` у URL
5. Відкривається модальне вікно з кумедною інструкцією 😄

## ⚠️ Важливо

Це **жарт-проєкт** для розваги! Реальна зарядка пристроїв через Wi-Fi неможлива. 
Після оплати користувач отримує гумористичну інструкцію про підключення звичайного кабелю до розетки.

## 📄 Ліцензія

MIT - використовуйте на здоров'я!

## 🤝 Контрибуція

Якщо у вас є ідеї для покращення цього жарту - pull requests вітаються! 😊

---

**Створено з гумором і любов'ю ❤️**

