import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { donorsApi } from '../api'
import { BLOOD_GROUPS, getDonorStatus, matchesDonorFilters } from '../utils/bloodSupport'

export default function Donors(){
  const [donors, setDonors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [bloodFilter, setBloodFilter] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => { fetchDonors() }, [])

  function fetchDonors(){
    setLoading(true)
    setError('')
    donorsApi.list()
      .then(r => setDonors(r.data || []))
      .catch(() => setError('We could not load donors right now.'))
      .finally(() => setLoading(false))
  }

  async function deleteDonor(donor){
    const ok = window.confirm(`Delete donor ${donor.name || donor.email || donor.id}? This cannot be undone.`)
    if (!ok) return
    setDeletingId(donor.id)
    setError('')
    try {
      await donorsApi.remove(donor.id)
      setDonors(prev => prev.filter(d => d.id !== donor.id))
    } catch (e) {
      setError('Unable to delete donor right now.')
    } finally {
      setDeletingId(null)
    }
  }

  const filtered = useMemo(() => {
    const q = (query || '').trim().toLowerCase()
    return donors.filter(d => {
      if (bloodFilter && d.bloodGroup !== bloodFilter) return false
      if (q){
        const hay = `${d.name || ''} ${d.email || ''} ${d.city || ''} ${d.phone || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [donors, query, bloodFilter])

  return (
    <div className="page">
      <section className="card">
        <div className="section-toolbar">
          <div>
            <p className="eyebrow">Donor directory</p>
            <h2 className="section-title">Manage donors and their availability.</h2>
            <p className="section-copy">Search, filter, edit, or remove donor profiles used for matching and outreach.</p>
          </div>
          <Link className="button button-primary" to="/donors/add">Register donor</Link>
        </div>
      </section>

      <section className="card">
        <div className="filter-grid">
          <div className="field">
            <label htmlFor="donor-search">Search</label>
            <input id="donor-search" placeholder="Search by name, city, phone or email" value={query} onChange={e => setQuery(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="blood-filter">Blood group</label>
            <select id="blood-filter" value={bloodFilter} onChange={e => setBloodFilter(e.target.value)}>
              <option value="">All groups</option>
              {BLOOD_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Hint</label>
            <span className="field-hint">Filter donors to make fast matches during emergencies.</span>
          </div>
        </div>
      </section>

      <section className="card list-card">
        <div className="list-header">
          <h3 className="section-title">Donor list</h3>
          <p className="section-copy">Tap an item to edit or remove a donor profile.</p>
        </div>

        {loading ? (
          <div className="empty-state">Loading donors...</div>
        ) : error ? (
          <div className="empty-state">{error}</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">No donors found. Try a different filter or add a donor.</div>
        ) : (
          <ul className="list">
            {filtered.map(donor => {
              const status = getDonorStatus(donor)
              return (
                <li key={donor.id} className="list-item">
                  <div className="list-title-row">
                    <h4 className="list-title">{donor.name || donor.email}</h4>
                    <div className="chip-row">
                      <span className={`status-chip status-${status.tone}`}>{status.label}</span>
                      <span className="badge">{donor.bloodGroup}</span>
                    </div>
                  </div>
                  <div className="meta">
                    {donor.city ? `${donor.city} · ` : ''}{donor.phone || donor.email || ''}
                  </div>
                  <div className="list-actions">
                    <Link className="button button-secondary mini-button" to={`/donors/edit/${donor.id}`}>Edit</Link>
                    <button className="button button-danger mini-button" type="button" onClick={() => deleteDonor(donor)} disabled={deletingId === donor.id}>
                      {deletingId === donor.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
