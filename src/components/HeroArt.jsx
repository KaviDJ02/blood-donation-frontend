import React from 'react'

const heroSvg = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 520" fill="none">
  <rect width="720" height="520" rx="36" fill="#FFF7F7"/>
  <defs>
    <linearGradient id="g1" x1="104" y1="90" x2="608" y2="452" gradientUnits="userSpaceOnUse">
      <stop stop-color="#B91C1C"/>
      <stop offset="1" stop-color="#7F1D1D"/>
    </linearGradient>
    <linearGradient id="g2" x1="214" y1="160" x2="500" y2="412" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FEE2E2"/>
      <stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
  </defs>
  <circle cx="564" cy="116" r="88" fill="#FDE8E8"/>
  <circle cx="168" cy="392" r="110" fill="#FDE8E8"/>
  <path d="M184 176c0-46 37-83 83-83h141c46 0 83 37 83 83v122c0 46-37 83-83 83H267c-46 0-83-37-83-83V176Z" fill="url(#g2)" stroke="#F3CACA"/>
  <path d="M346 152c-36 0-65 29-65 65 0 49 65 112 65 112s65-63 65-112c0-36-29-65-65-65Z" fill="url(#g1)"/>
  <circle cx="346" cy="217" r="19" fill="#FFF"/>
  <rect x="432" y="214" width="150" height="92" rx="24" fill="#FFFFFF" stroke="#F0D7D7"/>
  <path d="M454 254h22m-11-11v22" stroke="#B91C1C" stroke-width="10" stroke-linecap="round"/>
  <path d="M492 251h70" stroke="#17324D" stroke-width="8" stroke-linecap="round" opacity=".4"/>
  <path d="M492 276h42" stroke="#17324D" stroke-width="8" stroke-linecap="round" opacity=".25"/>
  <rect x="110" y="146" width="122" height="54" rx="27" fill="#FFF" stroke="#F0D7D7"/>
  <circle cx="141" cy="173" r="13" fill="#B91C1C"/>
  <path d="M136 173h10m-5-5v10" stroke="#FFF" stroke-width="2" stroke-linecap="round"/>
  <path d="M560 346c0 44-36 80-80 80H250" stroke="#F0A8A8" stroke-width="18" stroke-linecap="round"/>
  <path d="M238 392h190" stroke="#F59E9E" stroke-width="10" stroke-linecap="round" opacity=".7"/>
  <path d="M274 418h120" stroke="#F59E9E" stroke-width="10" stroke-linecap="round" opacity=".4"/>
</svg>
`)

export default function HeroArt() {
  return (
    <img
      className="hero-art"
      alt="Stylized blood donation coordination illustration"
      src={`data:image/svg+xml;charset=UTF-8,${heroSvg}`}
    />
  )
}
