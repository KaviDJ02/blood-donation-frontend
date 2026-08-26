import React from 'react'

function SvgIcon({ children, title }) {
  return (
    <svg className="ui-icon" viewBox="0 0 24 24" aria-hidden={title ? 'false' : 'true'} role={title ? 'img' : 'presentation'}>
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  )
}

export function DropletIcon({ title = 'Blood donation' }) {
  return (
    <SvgIcon title={title}>
      <path d="M12 2.5C12 2.5 6 9 6 13.2A6 6 0 0 0 18 13.2C18 9 12 2.5 12 2.5Z" fill="currentColor" />
      <path d="M9.5 13.2c0-1.1.3-2.1.8-3" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
    </SvgIcon>
  )
}

export function HeartPulseIcon({ title = 'Urgent request' }) {
  return (
    <SvgIcon title={title}>
      <path d="M3.5 13h4l1.7-3.7L12 16l2.1-4 1.4 3h4.9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 21s-7.5-4.4-9.4-9.4C1.4 8 3.1 5.5 6 5.5c1.7 0 3 .8 4 2 1-1.2 2.3-2 4-2 2.9 0 4.6 2.5 3.4 6.1C19.5 16.6 12 21 12 21Z" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".25" />
    </SvgIcon>
  )
}

export function ShieldCheckIcon({ title = 'Verified donor' }) {
  return (
    <SvgIcon title={title}>
      <path d="M12 2.5 5.2 5.5v5.1c0 4.2 2.8 8.2 6.8 10.9 4-2.7 6.8-6.7 6.8-10.9V5.5L12 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="m8.8 12.2 2.1 2.1 4.4-4.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </SvgIcon>
  )
}

export function UsersIcon({ title = 'Donors' }) {
  return (
    <SvgIcon title={title}>
      <path d="M9 12a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 12Zm6.2-1.1a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8ZM3.5 19c.5-3.1 2.8-5 5.5-5s5 1.9 5.5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M14.4 12.9c2.3.3 4.1 1.9 4.6 4.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </SvgIcon>
  )
}

export function HospitalIcon({ title = 'Hospitals' }) {
  return (
    <SvgIcon title={title}>
      <path d="M4 20h16M6 20V9l6-4 6 4v11M10 20v-4h4v4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8v4M10 10h4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </SvgIcon>
  )
}

export function ArrowRightIcon({ title = 'Continue' }) {
  return (
    <SvgIcon title={title}>
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </SvgIcon>
  )
}

export function LocationIcon({ title = 'Location' }) {
  return (
    <SvgIcon title={title}>
      <path d="M12 21s5.5-5.1 5.5-10A5.5 5.5 0 0 0 6.5 11c0 4.9 5.5 10 5.5 10Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="11" r="2.2" fill="currentColor" />
    </SvgIcon>
  )
}

