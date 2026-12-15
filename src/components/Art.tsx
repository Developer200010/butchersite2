/* Hand-drawn style line-art illustrations & icons (inline SVG, no external assets). */
import type { SVGProps } from 'react'

const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const Cow = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 160 100" aria-hidden="true" {...p}>
    <g {...line}>
      <path d="M40 40c-6-4-16-2-22 6-4 6-4 14 2 16 6 2 12-2 16-6" />
      <path d="M30 38c-2-6-6-8-10-7M36 38c1-6 4-8 8-8" />
      <path d="M38 42c6-4 10-2 8 2" />
      <path d="M40 40c20-7 60-8 86-4 12 2 16 14 12 26" />
      <path d="M36 56c4 4 6 6 8 6 16 8 56 8 76 4" />
      <path d="M46 62v28M54 66v24M122 64l2 26M132 62v28" />
      <path d="M44 90h4M52 90h4M122 90h4M130 90h4" />
      <path d="M140 44c6 10 6 22 4 30l3 4" />
      <path d="M80 42c6-2 12 2 10 8s-10 6-12 0 0-6 2-8zM104 40c5 0 8 4 6 8-2 3-8 3-9 0" />
      <path d="M98 66c2 4 8 4 10 0" />
      <path d="M58 52l4 6M64 52l4 6M70 53l4 6M110 52l3 6M116 51l3 6" opacity=".5" />
      <path d="M12 94c30-2 110-2 140 0" opacity=".45" />
    </g>
    <circle cx="26" cy="48" r="1.3" fill="currentColor" />
  </svg>
)

export const Sheep = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 160 100" aria-hidden="true" {...p}>
    <g {...line}>
      <path d="M48 46a8 8 0 0 1 12-8 9 9 0 0 1 16-4 9 9 0 0 1 16 0 9 9 0 0 1 16 4 8 8 0 0 1 10 10 8 8 0 0 1 0 14 8 8 0 0 1-10 8 9 9 0 0 1-16 2 9 9 0 0 1-16 0 9 9 0 0 1-16-2 8 8 0 0 1-10-10" />
      <path d="M48 46c-8-4-18 0-20 8-2 8 2 16 8 18 6 1 10-4 12-10" />
      <path d="M30 50c-6-2-10 0-10 4 4 2 8 1 10-1M44 44c4-5 9-5 10-1" />
      <path d="M64 72v20M74 74v18M104 72v20M114 70v22" />
      <path d="M62 92h4M72 92h4M102 92h4M112 92h4" />
      <path d="M62 48c2 2 4 2 6 0M80 44c2 2 4 2 6 0M96 50c2 2 4 2 6 0M72 58c2 2 4 2 6 0M90 60c2 2 4 2 6 0" opacity=".55" />
      <path d="M12 95c30-2 110-2 140 0" opacity=".45" />
    </g>
    <circle cx="35" cy="56" r="1.3" fill="currentColor" />
  </svg>
)

export const Hen = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 160 100" aria-hidden="true" {...p}>
    <g {...line}>
      <path d="M70 84c-20-2-26-24-12-34 6-4 10-12 8-20-1-8 8-12 14-8 4 3 4 10 2 16-2 8 8 14 22 10 8-4 12-14 18-18 2 14-2 34-14 46-8 8-24 10-38 8z" />
      <path d="M70 20c2-6 6-6 7-1 2-5 7-4 6 2" />
      <path d="M66 28l-7 3 7 2M68 34c-2 4 0 7 2 6" />
      <path d="M74 60c8-6 24-4 30 4-8 4-20 6-30-4zM80 62c6 0 12 1 16 3" />
      <path d="M80 86v8M92 86v8M76 94h8M88 94h8" />
      <path d="M118 30c6 2 10 0 12-4M116 40c6 2 10 0 14-2" opacity=".6" />
      <path d="M12 96c30-2 110-2 140 0" opacity=".45" />
    </g>
    <circle cx="73" cy="27" r="1.3" fill="currentColor" />
  </svg>
)

export const Fish = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 160 100" aria-hidden="true" {...p}>
    <g {...line}>
      <path d="M22 50c20-20 70-22 100 0-30 22-80 20-100 0z" />
      <path d="M122 50l18-14-4 14 4 14z" />
      <path d="M44 38c6 6 6 18 0 24" />
      <path d="M60 46c3 2 3 6 0 8M70 46c3 2 3 6 0 8M80 46c3 2 3 6 0 8M90 46c3 2 3 6 0 8M65 40c3 2 3 5 0 7M75 40c3 2 3 5 0 7M85 40c3 2 3 5 0 7" opacity=".55" />
      <path d="M70 30c6-6 16-6 22 0M70 70c6 4 12 4 18 0" />
      <path d="M12 86c30-2 110-2 140 0" opacity=".45" />
    </g>
    <circle cx="34" cy="47" r="1.6" fill="currentColor" />
  </svg>
)

export const Tractor = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 260 110" aria-hidden="true" {...p}>
    <g {...line}>
      <circle cx="150" cy="78" r="24" />
      <circle cx="150" cy="78" r="9" />
      <path d="M150 54v15M150 87v15M126 78h15M159 78h15M133 61l10 10M157 85l10 10M167 61l-10 10M143 85l-10 10" opacity=".6" />
      <circle cx="210" cy="88" r="14" />
      <circle cx="210" cy="88" r="5" />
      <path d="M132 56V24h34l6 30M128 24h44M140 30h20v20h-20z" />
      <path d="M172 54h32c8 0 12 6 12 12v8M176 62h26M180 68h22" />
      <path d="M196 54V36M193 36h6" />
      <path d="M118 74c-6 0-10-4-10-10M100 64h24" />
      <ellipse cx="54" cy="82" rx="22" ry="18" />
      <path d="M38 76c10-4 22-4 32 0M36 86c12 4 24 4 36 0M54 64v36" opacity=".55" />
      <path d="M0 102c80-4 180-4 260 0" opacity=".5" />
      <path d="M10 98l3-6M20 98l2-7M90 99l2-6M240 99l3-6" opacity=".5" />
    </g>
  </svg>
)

export const Squiggle = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 40 10" aria-hidden="true" {...p}>
    <path d="M1 7l5-4 5 4 5-4 5 4 5-4 5 4 5-4" {...line} strokeWidth={2} />
  </svg>
)

export const BadgeLogo = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 140 150" role="img" aria-label="Iqbal Foods — Halal Meat House" {...p}>
    <path d="M10 0h120v108l-60 40-60-40z" fill="#fff" />
    <path d="M18 6h104v98l-52 35-52-35z" fill="none" stroke="#1f2a44" strokeWidth="1.2" />
    <path d="M22 10h96v92l-48 32-48-32z" fill="none" stroke="#1f2a44" strokeWidth=".6" />
    <path id="arcTop" d="M36 44a34 34 0 0 1 68 0" fill="none" />
    <text fontFamily="Poppins, sans-serif" fontSize="7.5" letterSpacing="2.4" fill="#1f2a44">
      <textPath href="#arcTop" startOffset="50%" textAnchor="middle">
        PREMIUM HALAL
      </textPath>
    </text>
    <text x="70" y="66" textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight="900" fontSize="22" fill="#1f2a44">
      IQBAL
    </text>
    <text x="70" y="80" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="8" letterSpacing="4" fill="#8b1e24" fontWeight="600">
      FOODS
    </text>
    <path d="M40 72h12M88 72h12" stroke="#1f2a44" strokeWidth=".8" />
    <g transform="translate(52 86) scale(.24)" color="#1f2a44">
      <Cow width={160} height={100} />
    </g>
  </svg>
)

/* ---------- UI icons ---------- */
const ico = (d: string) =>
  function Icon(p: SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true" {...p}>
        <path d={d} {...line} strokeWidth={1.8} />
      </svg>
    )
  }
export const IconSearch = ico('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4')
export const IconCart = ico('M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2M10 21h.01M18 21h.01')
export const IconUser = ico('M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z')
export const IconPin = ico('M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z')
export const IconChevL = ico('M15 18l-6-6 6-6')
export const IconChevR = ico('M9 6l6 6-6 6')
export const IconClose = ico('M6 6l12 12M18 6L6 18')
export const IconMenu = ico('M4 7h16M4 12h16M4 17h16')
export const IconCheck = ico('M5 12l5 5L20 7')
export const IconClock = ico('M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2')
export const IconPhone = ico('M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z')
export const IconTrash = ico('M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6')
export const IconHome = ico('M3 11l9-7 9 7M5 9.5V20h5v-6h4v6h5V9.5')
export const IconBarn = ico('M3 21V10l9-6 9 6v11M2 10.5h20M8 21v-7h8v7M8 14l8 7M16 14l-8 7M10.5 8h3')
export const IconBag = ico('M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8zM9 10V6.5a3 3 0 0 1 6 0V10')
export const IconStore = ico('M4 10.5V20h16v-9.5M3 10l1.8-6h14.4L21 10M3 10c0 1.7 1.3 2.7 3 2.7S9 11.7 9 10c0 1.7 1.3 2.7 3 2.7s3-1 3-2.7c0 1.7 1.3 2.7 3 2.7s3-1 3-2.7M10 20v-4.5h4V20')
export const IconReceipt = ico('M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6M9 16h3.5')
export const IconLayers = ico('M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5')
