import heroImage from './assets/hero.png'

type Category = 'Mutton' | 'Chicken' | 'Seafood'

type Product = {
  id: string
  name: string
  weight: string
  price: number
  image: string
  category: Category
}

const phone = '+919876543210'
const whatsappLinkBase = `https://wa.me/${phone.replace('+', '')}`

function createSvgDataUrl(svg: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function createCategoryArt(
  title: string,
  subtitle: string,
  accent: string,
  accentSoft: string,
  iconPath: string,
) {
  return createSvgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff8ef"/>
          <stop offset="100%" stop-color="${accentSoft}"/>
        </linearGradient>
      </defs>
      <rect width="480" height="320" rx="32" fill="url(#bg)"/>
      <circle cx="390" cy="72" r="54" fill="${accent}" opacity="0.14"/>
      <circle cx="88" cy="256" r="72" fill="${accent}" opacity="0.08"/>
      <rect x="32" y="32" width="116" height="34" rx="17" fill="${accent}"/>
      <text x="90" y="54" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#fff">FRESH CUTS</text>
      <text x="34" y="116" font-family="Georgia, serif" font-size="38" font-weight="700" fill="#2c160e">${title}</text>
      <text x="34" y="150" font-family="Arial, sans-serif" font-size="18" fill="#6b4b3d">${subtitle}</text>
      <g transform="translate(318 138)">
        <rect x="-62" y="-62" width="124" height="124" rx="28" fill="#fff" opacity="0.8"/>
        <path d="${iconPath}" fill="${accent}"/>
      </g>
    </svg>
  `)
}

function createProductArt(
  title: string,
  accent: string,
  accentSoft: string,
  detail: string,
  iconPath: string,
) {
  return createSvgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260">
      <defs>
        <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffaf4"/>
          <stop offset="100%" stop-color="${accentSoft}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" rx="28" fill="url(#panel)"/>
      <circle cx="314" cy="68" r="48" fill="${accent}" opacity="0.16"/>
      <circle cx="80" cy="215" r="54" fill="${accent}" opacity="0.10"/>
      <g transform="translate(200 110)">
        <rect x="-56" y="-56" width="112" height="112" rx="24" fill="#fff" opacity="0.92"/>
        <path d="${iconPath}" fill="${accent}"/>
      </g>
      <text x="32" y="208" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#2c160e">${title}</text>
      <text x="32" y="234" font-family="Arial, sans-serif" font-size="15" fill="#6b4b3d">${detail}</text>
    </svg>
  `)
}

const categoryImages: Record<Category, string> = {
  Mutton: heroImage,
  Chicken: createCategoryArt(
    'Chicken',
    'Clean, tender, kitchen-ready portions',
    '#d97706',
    '#fde6bf',
    'M-8-6c12-20 37-28 59-16 17 10 28 26 30 45 3 20-3 35-13 50-12 17-33 28-55 28-25 0-49-14-58-35-10-24-1-50 18-72l15 11c-12 17-18 34-13 52 5 17 21 28 40 28 18 0 34-8 43-21 8-11 13-22 11-37-1-12-9-24-20-30-15-8-32-5-42 9z',
  ),
  Seafood: createCategoryArt(
    'Seafood',
    'Fresh catch with bright coastal flavor',
    '#0f766e',
    '#cdeeed',
    'M-62 6c18-14 36-20 57-18 27 3 50 18 67 39-18 21-40 36-67 39-21 2-39-4-57-18 10-8 16-18 16-21S-52 14-62 6zm43-1a16 16 0 1 0 0 32 16 16 0 0 0 0-32zm-75 1 28-20 3 40-31-20zm130 0 31-20-3 40-28-20z',
  ),
}

const products: Product[] = [
  {
    id: 'm1',
    name: 'Mutton Curry Cut',
    weight: '1 kg',
    price: 949,
    image: createProductArt(
      'Mutton Curry Cut',
      '#952f20',
      '#f4dfcf',
      'Bone-in pieces for rich gravies',
      'M-40 30c8-18 25-31 45-35 16-3 34 1 47 12 13 10 21 26 21 43 0 16-7 31-19 42-14 12-33 18-52 15-21-3-36-15-46-31l18-10c7 12 19 20 31 22 12 2 24-1 33-9 8-7 13-17 13-28 0-10-5-19-13-25-8-7-21-10-31-8-13 3-25 11-30 23z',
    ),
    category: 'Mutton',
  },
  {
    id: 'm2',
    name: 'Mutton Boneless',
    weight: '1 kg',
    price: 1149,
    image: createProductArt(
      'Mutton Boneless',
      '#7c2d12',
      '#f7d7cb',
      'Lean cubes for fry and biryani',
      'M-42-2c13-25 47-34 73-17 16 10 25 25 30 42-7 10-18 18-32 22 11 8 18 20 21 35-15 8-32 12-49 8-22-5-38-19-47-40 8-17 3-36 4-50zm18 4c2 11 9 19 19 24 11 5 23 5 35 0-3-7-8-14-15-18-13-9-29-10-39-6zm1 28c6 10 16 17 29 20 11 2 22 2 32-2-5-10-13-17-24-21-11-4-25-4-37 3z',
    ),
    category: 'Mutton',
  },
  {
    id: 'm3',
    name: 'Mutton Mince',
    weight: '1 kg',
    price: 1099,
    image: createProductArt(
      'Mutton Mince',
      '#b45309',
      '#fae0c2',
      'Fine grind for kebabs and keema',
      'M-46 18c15-10 32-17 49-17 23 0 45 9 61 24l-18 18c-13-10-28-16-43-16-10 0-20 2-29 6l13 12c10-3 22-3 33 1 11 3 22 10 28 20-16 11-35 17-55 17-21 0-41-7-58-18 3-17 7-33 19-47z',
    ),
    category: 'Mutton',
  },
  {
    id: 'c1',
    name: 'Chicken Curry Cut',
    weight: '1 kg',
    price: 319,
    image: createProductArt(
      'Chicken Curry Cut',
      '#d97706',
      '#fde6bf',
      'Balanced pieces for everyday meals',
      'M-22-40c18-4 36 2 49 12 13 9 23 24 27 41 3 13 1 28-6 40-18 3-35 8-49 17-8-12-13-27-14-42-2-19 9-36 24-49 5 12 10 20 18 28 8-6 17-9 28-10-3-9-9-16-16-21-8-6-19-8-31-7z',
    ),
    category: 'Chicken',
  },
  {
    id: 'c2',
    name: 'Chicken Boneless',
    weight: '1 kg',
    price: 529,
    image: createProductArt(
      'Chicken Boneless',
      '#ea580c',
      '#fee2d1',
      'Quick-cook strips for grills and wraps',
      'M-41-18c11-18 28-31 48-36 17-4 34-2 49 6 15 8 28 23 32 39-7 8-16 15-28 19 9 7 15 17 16 29-14 7-30 10-45 7-20-4-37-15-50-33 4-11 10-21 18-31 6 5 13 8 20 10-4-6-7-13-10-20z',
    ),
    category: 'Chicken',
  },
  {
    id: 's1',
    name: 'Fresh Prawns',
    weight: '1 kg',
    price: 499,
    image: createProductArt(
      'Fresh Prawns',
      '#0f766e',
      '#cdeeed',
      'Sweet coastal prawns, cleaned fresh',
      'M-40-3c10-18 30-31 52-33 18-1 37 6 50 20-13 9-24 19-32 31 12 4 23 11 30 21-13 12-31 20-50 21-23 2-43-6-59-21 1-14 4-27 9-39zm34 2a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-63-2 23-15 2 30-25-15z',
    ),
    category: 'Seafood',
  },
]

const categories: Category[] = ['Mutton', 'Chicken', 'Seafood']

function openWhatsApp(message: string) {
  const encodedMessage = encodeURIComponent(message)
  window.open(`${whatsappLinkBase}?text=${encodedMessage}`, '_blank', 'noopener,noreferrer')
}

const panelClassName =
  'overflow-hidden rounded-[28px] border border-[rgba(128,67,38,0.14)] bg-[rgba(255,252,247,0.86)] shadow-[0_24px_60px_rgba(99,49,27,0.09)]'

export default function VillageMutton() {
  return (
    <main className="min-h-screen text-brand-700">
      <div className="mx-auto w-[min(1120px,calc(100%-32px))] py-8 pb-14">
        <section className="mb-7 grid items-stretch gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className={`${panelClassName} p-7 md:p-10`}>
            <span className="mb-4 inline-block rounded-full bg-leaf-500 px-3 py-2 text-[0.82rem] font-bold uppercase tracking-[0.08em] text-white">
              Fresh cuts delivered
            </span>
            <h1 className="font-display mb-3 text-[clamp(2.2rem,5vw,4.4rem)] leading-[0.98] text-ink-900">
              Village Mutton
            </h1>
            <p className="mb-6 max-w-[52ch] text-[1.04rem] leading-[1.65] text-ink-700">
              Fresh mutton, chicken, and seafood prepared for everyday cooking,
              family feasts, and quick WhatsApp orders.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="cursor-pointer rounded-full bg-brand-500 px-5 py-3.5 font-semibold text-white transition hover:brightness-105"
                onClick={() =>
                  openWhatsApp('Hi Village Mutton, I would like to place an order.')
                }
              >
                Order on WhatsApp
              </button>
              <a
                className="rounded-full bg-brand-200 px-5 py-3.5 font-semibold text-brand-700 no-underline transition hover:bg-[#edd0ba]"
                href={`tel:${phone}`}
              >
                Call {phone}
              </a>
            </div>
          </div>
          <div className={panelClassName}>
            <img
              src={heroImage}
              alt="Village Mutton hero"
              className="block h-full w-full object-cover"
            />
          </div>
        </section>

        <section>
          <h2 className="mb-3.5 font-display text-2xl text-ink-900">Shop by category</h2>
          <div className="mb-7 grid gap-[18px] md:grid-cols-3">
            {categories.map((category) => (
              <article key={category} className={panelClassName}>
                <img
                  src={categoryImages[category]}
                  alt={category}
                  className="block h-[180px] w-full object-cover"
                />
                <div className="p-[18px]">
                  <h3 className="mb-2 font-display text-xl text-ink-900">{category}</h3>
                  <p className="leading-[1.55] text-ink-700">
                    Freshly prepared cuts with doorstep convenience.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3.5 font-display text-2xl text-ink-900">Popular products</h2>
          <div className="grid gap-[18px] md:grid-cols-3">
            {products.map((product) => (
              <article key={product.id} className={panelClassName}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="block h-[220px] w-full object-cover"
                />
                <div className="p-[18px]">
                  <h3 className="mb-2 font-display text-xl text-ink-900">{product.name}</h3>
                  <p className="leading-[1.55] text-ink-700">
                    {product.category} - {product.weight}
                  </p>
                  <span className="mt-3.5 inline-flex rounded-full bg-brand-200 px-3 py-2 font-semibold text-brand-700">
                    Rs. {product.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
