import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { donorsApi, requestsApi } from '../api'
import { BLOOD_GROUPS, REQUEST_STATUSES, getDonorStatus, recommendDonors, summarizeRequestStatus } from '../utils/bloodSupport'

const initialStatusDrafts = {}

export default function BloodRequests(){
  const [requests, setRequests] = useState([])
  const [donors, setDonors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [statusDrafts, setStatusDrafts] = useState(initialStatusDrafts)
  const [updatingId, setUpdatingId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => { fetchData() }, [])

  async function fetchData(){
    setLoading(true)
    setError('')
    try {
      const [requestResponse, donorResponse] = await Promise.all([
        requestsApi.list(),
        donorsApi.list(),
      ])
      setRequests(requestResponse.data)
      setDonors(donorResponse.data)
    } catch (e) {
      setError('We could not load blood requests right now.')
    } finally {
      setLoading(false)
    }
  }

  async function updateRequestStatus(request){
    const nextStatus = statusDrafts[request.id] || request.status || 'open'
    setUpdatingId(request.id)
    setError('')
    try {
      const response = await requestsApi.update(request.id, { ...request, status: nextStatus })
      setRequests(prev => prev.map(item => item.id === request.id ? response.data : item))
      setStatusDrafts(prev => {
        const next = { ...prev }
        delete next[request.id]
        return next
      })
    } catch (e) {
      setError('Unable to update request status right now.')
    } finally {
      setUpdatingId(null)
    }
  }

  async function deleteRequest(request){
    const ok = window.confirm(`Delete request for ${request.patientName}? This cannot be undone.`)
    if (!ok) return
    setDeletingId(request.id)
    setError('')
    try {
      await requestsApi.remove(request.id)
      setRequests(prev => prev.filter(r => r.id !== request.id))
    } catch (e) {
      setError('Unable to delete request right now.')
    } finally {
      setDeletingId(null)
    }
  }

  const filteredRequests = useMemo(() => {
    if (statusFilter === 'all') return requests
    return requests.filter(request => (request.status || 'open') === statusFilter)
  }, [requests, statusFilter])

  const metrics = useMemo(() => {
    const open = requests.filter(request => (request.status || 'open') === 'open').length
    const progress = requests.filter(request => (request.status || 'open') === 'in progress').length
    const fulfilled = requests.filter(request => (request.status || 'open') === 'fulfilled').length
    return { open, progress, fulfilled }
  }, [requests])

  return (
    <div className="page">
      <section className="card card-subtle">
        <div className="section-toolbar">
          <div>
            <p className="eyebrow">Urgent care queue</p>
            <h2 className="section-title">Track request status and match them to the best donors.</h2>
            <p className="section-copy">
              Open requests can move through in progress and fulfilled states while coordinators see likely matches.
            </p>
          </div>
          <Link className="button button-primary" to="/requests/add">Add request</Link>
        </div>
      </section>

      <section className="metrics">
        <article className="metric">
          <span className="metric-label">Open</span>
          <span className="metric-value">{metrics.open}</span>
        </article>
        <article className="metric">
          <span className="metric-label">In progress</span>
          <span className="metric-value">{metrics.progress}</span>
        </article>
        <article className="metric">
          <span className="metric-label">Fulfilled</span>
          <span className="metric-value">{metrics.fulfilled}</span>
        </article>
        <article className="metric">
          <span className="metric-label">Active donors</span>
          <span className="metric-value">{donors.filter(donor => donor.available).length}</span>
        </article>
      </section>

      <section className="card">
        <div className="filter-grid">
          <div className="field">
            <label htmlFor="request-status-filter">Status filter</label>
            <select
              id="request-status-filter"
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="all">All statuses</option>
              {REQUEST_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Matching groups</label>
            <div className="chip-row wrap">
              {BLOOD_GROUPS.map(group => <span className="pill" key={group}>{group}</span>)}
            </div>
          </div>
          <div className="field">
            <label>Recommendation scope</label>
            <span className="field-hint">Only available donors with compatible blood groups are suggested.</span>
          </div>
        </div>
      </section>

      <section className="card list-card">
        <div className="list-header">
          <h3 className="section-title">Open blood requests</h3>
          <p className="section-copy">Each request can be moved through the care pipeline and matched to donors below.</p>
        </div>
        {loading ? (
          <div className="empty-state">Loading blood requests...</div>
        ) : error ? (
          <div className="empty-state">{error}</div>
        ) : filteredRequests.length === 0 ? (
          <div className="empty-state">No requests match the selected filter.</div>
        ) : (
          <ul className="list">
            {filteredRequests.map(request => {
              const recommendations = recommendDonors(request, donors).slice(0, 3)
              const requestStatus = summarizeRequestStatus(request.status)
              const draftValue = statusDrafts[request.id] || request.status || 'open'

              return (
                <li key={request.id} className="list-item request-card">
                  <div className="list-title-row">
                    <h4 className="list-title">{request.patientName}</h4>
                    <div className="chip-row">
                      <span className="badge badge-warning">{request.bloodGroup}</span>
                      <span className={`status-chip status-${requestStatus.tone}`}>{requestStatus.label}</span>
                    </div>
                  </div>
                  <div className="meta">
                    {request.hospitalName || 'Hospital not specified'}
                    {request.city ? ` · ${request.city}` : ''}
                    {request.unitsRequired ? ` · ${request.unitsRequired} unit${request.unitsRequired === 1 ? '' : 's'}` : ''}
                    {request.urgency ? ` · ${request.urgency}` : ''}
                  </div>

                  <div className="card-footer">
                    <div className="field">
                      <label className="field-hint" htmlFor={`status-${request.id}`}>Request status</label>
                      <select
                        id={`status-${request.id}`}
                        className="status-select"
                        value={draftValue}
                        onChange={e => setStatusDrafts(prev => ({ ...prev, [request.id]: e.target.value }))}
                      >
                        {REQUEST_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
                      </select>
                    </div>
                    <div className="card-actions">
                      <button
                        className="button button-secondary mini-button"
                        type="button"
                        onClick={() => updateRequestStatus(request)}
                        disabled={updatingId === request.id}
                      >
                        {updatingId === request.id ? 'Saving...' : 'Save status'}
                      </button>
                      <button
                        className="button button-danger mini-button"
                        type="button"
                        onClick={() => deleteRequest(request)}
                        disabled={deletingId === request.id}
                      >
                        {deletingId === request.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>

                  <div className="recommendation-block">
                    <div className="section-toolbar compact">
                      <div>
                        <h5 className="subsection-title">Recommended donors</h5>
                        <p className="field-hint">Ranked by blood compatibility, city, and current availability.</p>
                      </div>
                    </div>
                    {recommendations.length === 0 ? (
                      <div className="empty-inline">No available donors match this request yet.</div>
                    ) : (
                      <div className="match-grid">
                        {recommendations.map(({ donor, score }) => {
                          const donorStatus = getDonorStatus(donor)
                          return (
                            <article key={donor.id} className="match-card">
                              <div className="list-title-row">
                                <strong>{donor.name}</strong>
                                <span className="match-score">{score} pts</span>
                              </div>
                              <div className="meta">
                                {donor.bloodGroup}
                                {donor.city ? ` · ${donor.city}` : ''}
                                {donor.phone ? ` · ${donor.phone}` : ''}
                              </div>
                              <div className="chip-row">
                                <span className={`status-chip status-${donorStatus.tone}`}>{donorStatus.label}</span>
                                <span className="pill">{donor.email ? 'Contact ready' : 'No email'}</span>
                              </div>
                            </article>
                          )
                        })}
                      </div>
                    )}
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
