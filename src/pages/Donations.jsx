import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { donationsApi } from '../api'

export default function Donations(){
  const [donations, setDonations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  useEffect(()=>{ fetchDonations() },[])

  function fetchDonations(){
    setLoading(true)
    setError('')
    donationsApi.list()
      .then(r=>setDonations(r.data))
      .catch(()=>setError('We could not load donation records right now.'))
      .finally(()=>setLoading(false))
  }

  async function deleteDonation(donation){
    const ok = window.confirm(`Delete donation record for ${donation.donorName}? This cannot be undone.`)
    if (!ok) return
    setDeletingId(donation.id)
    setError('')
    try {
      await donationsApi.remove(donation.id)
      setDonations(prev => prev.filter(item => item.id !== donation.id))
    } catch (e) {
      setError('Unable to delete donation right now.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="page">
      <section className="card">
        <div className="section-toolbar">
          <div>
            <p className="eyebrow">Donation history</p>
            <h2 className="section-title">Record completed donations and strengthen supply visibility.</h2>
            <p className="section-copy">
              Logged donations make it easier to report activity, recognize donors, and plan future drives.
            </p>
          </div>
          <Link className="button button-primary" to="/donations/add">Add donation</Link>
        </div>
      </section>

      <section className="card list-card">
        <div className="list-header">
          <h3 className="section-title">Donation log</h3>
          <p className="section-copy">Each entry shows who donated, which blood group was collected, and how much.</p>
        </div>
        {loading ? (
          <div className="empty-state">Loading donation records...</div>
        ) : error ? (
          <div className="empty-state">{error}</div>
        ) : donations.length === 0 ? (
          <div className="empty-state">
            No donations have been recorded yet. Add the first donation to start the activity log.
          </div>
        ) : (
          <ul className="list">
            {donations.map(d=> (
              <li key={d.id} className="list-item">
                <div className="list-title-row">
                  <h4 className="list-title">{d.donorName}</h4>
                  <span className="badge badge-success">{d.units} unit{d.units === 1 ? '' : 's'}</span>
                </div>
                <div className="meta">
                  {d.bloodGroup}
                  {d.hospitalName ? ` · ${d.hospitalName}` : ''}
                  {d.donationDate ? ` · ${d.donationDate}` : ''}
                </div>
                <div className="list-actions">
                  <Link className="button button-secondary mini-button" to={`/donations/edit/${d.id}`}>Edit</Link>
                  <button className="button button-danger mini-button" type="button" onClick={() => deleteDonation(d)} disabled={deletingId === d.id}>
                    {deletingId === d.id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
