import React from 'react'
import { Link } from 'react-router-dom'
import HeroArt from '../components/HeroArt'
import { ArrowRightIcon, HeartPulseIcon, HospitalIcon, LocationIcon, ShieldCheckIcon, UsersIcon } from '../components/Icons'

export default function Dashboard(){
  const metrics = [
    { label: 'Active donors', value: '1.2k+', icon: UsersIcon },
    { label: 'Urgent requests', value: '34', icon: HeartPulseIcon },
    { label: 'Donations recorded', value: '8.4k', icon: ShieldCheckIcon },
    { label: 'Cities covered', value: '18', icon: LocationIcon },
  ]

  const workflow = [
    {
      title: 'Register donors',
      copy: 'Capture verified contact details, blood group, and location for rapid outreach.',
    },
    {
      title: 'Log urgent requests',
      copy: 'Track patient, hospital, city, and units required for faster matching.',
    },
    {
      title: 'Coordinate donations',
      copy: 'Record successful donations and maintain a clear supply history.',
    },
  ]

  return (
    <div className="page">
      <section className="hero">
        <div className="card hero-copy">
          <div className="hero-kicker">
            <span className="hero-badge"><ShieldCheckIcon /></span>
            <span>Community readiness</span>
          </div>
          <h2 className="hero-title">A faster, more human way to coordinate life-saving blood support.</h2>
          <p className="hero-lead">
            LifeLink connects donors, hospitals, and urgent requests in one place so the right blood
            reaches the right patient without delay.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/donors/add">
              <UsersIcon title="" />
              Register donor
              <ArrowRightIcon title="" />
            </Link>
            <Link className="button button-secondary" to="/requests/add">
              <HospitalIcon title="" />
              Post urgent need
            </Link>
          </div>
          <div className="hero-points">
            <div><ShieldCheckIcon title="" /><span>Verified donor workflow</span></div>
            <div><LocationIcon title="" /><span>Location-aware outreach</span></div>
            <div><HeartPulseIcon title="" /><span>Emergency request pipeline</span></div>
          </div>
        </div>

        <div className="card hero-visual">
          <HeroArt />
          <div className="hero-visual-panel">
            <div className="hero-visual-row">
              <span className="status-chip status-success">Live coverage</span>
              <span className="pill">24/7 response</span>
            </div>
            <h3>Real-time readiness board</h3>
            <p className="section-copy">
              Monitor donor availability, request urgency, and response momentum from a single operational view.
            </p>
          </div>
          <ul className="detail-list">
            <li><span className="badge badge-success">Ready</span><span>Emergency donor outreach is active for O- and A- matches.</span></li>
            <li><span className="badge badge-warning">High priority</span><span>Two hospital requests need same-day coordination.</span></li>
            <li><span className="badge">Verified</span><span>Recent donations are logged with donor and hospital details.</span></li>
          </ul>
        </div>
      </section>

      <section className="metrics">
        {metrics.map(metric => (
          <article key={metric.label} className="metric">
            <metric.icon title="" />
            <span className="metric-label">{metric.label}</span>
            <span className="metric-value">{metric.value}</span>
          </article>
        ))}
      </section>

      <section className="content-grid">
        <article className="card">
          <div className="section-heading">
            <ShieldCheckIcon title="" />
            <h3 className="section-title">Why this system works</h3>
          </div>
          <ul className="insight-list">
            <li><strong className="badge">1</strong><span>Centralized donor and request records reduce coordination time.</span></li>
            <li><strong className="badge">2</strong><span>Location-aware listings help teams reach the nearest compatible donor.</span></li>
            <li><strong className="badge">3</strong><span>Donation history supports reporting, planning, and accountability.</span></li>
          </ul>
        </article>

        <article className="card callout">
          <div className="section-heading">
            <HeartPulseIcon title="" />
            <h3 className="section-title">Campaign focus</h3>
          </div>
          <p className="section-copy">
            Promote repeat donation, celebrate community partners, and keep urgent cases visible.
          </p>
          <ul className="feature-list">
            <li><span className="badge badge-success">A+</span><span>Encourage regular voluntary donors to stay active year-round.</span></li>
            <li><span className="badge badge-success">O-</span><span>Highlight universal donors for emergency response readiness.</span></li>
            <li><span className="badge badge-warning">24/7</span><span>Maintain contact pathways for after-hours hospital requests.</span></li>
          </ul>
        </article>
      </section>

      <section className="card">
        <div className="section-toolbar">
          <div>
            <div className="section-heading">
              <HospitalIcon title="" />
              <h3 className="section-title">Operational workflow</h3>
            </div>
            <p className="section-copy">Simple steps that keep the donor-to-patient pipeline organized.</p>
          </div>
        </div>
        <div className="workflow" style={{marginTop: 16}}>
          {workflow.map(step => (
            <div key={step.title} className="workflow-step">
              <strong>{step.title}</strong>
              <span className="section-copy">{step.copy}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
