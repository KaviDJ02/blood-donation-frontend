import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { requestsApi } from '../api'
import { BLOOD_GROUPS, REQUEST_STATUSES } from '../utils/bloodSupport'

const urgencyLevels = ['low', 'medium', 'high', 'critical']
const emptyForm = { patientName:'', hospitalName:'', bloodGroup:'', unitsRequired:1, city:'', urgency:'medium', status:'open' }

export default function AddBloodRequest(){
  const { id } = useParams()
  const editing = Boolean(id)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(editing)
  const [saving, setSaving] = useState(false)
  const nav = useNavigate()

  useEffect(() => {
    if (!editing) return
    setLoading(true)
    requestsApi.get(id)
      .then(response => {
        const request = response.data
        setForm({
          patientName: request.patientName || '',
          hospitalName: request.hospitalName || '',
          bloodGroup: request.bloodGroup || '',
          unitsRequired: request.unitsRequired || 1,
          city: request.city || '',
          urgency: request.urgency || 'medium',
          status: request.status || 'open',
        })
      })
      .catch(() => setError('Unable to load request details right now.'))
      .finally(() => setLoading(false))
  }, [editing, id])

  function submit(e){
    e.preventDefault()
    setError('')
    setSaving(true)
    const request = editing ? requestsApi.update(id, form) : requestsApi.create(form)
    request
      .then(() => nav('/requests'))
      .catch(() => setError(`Unable to ${editing ? 'update' : 'save'} the request right now. Please try again.`))
      .finally(() => setSaving(false))
  }

  if (loading) {
    return <div className="page"><section className="card empty-state">Loading request details...</section></div>
  }

  return (
    <div className="page">
      <section className="card card-subtle">
        <p className="eyebrow">Urgent request intake</p>
        <h2 className="section-title">{editing ? 'Update a blood request.' : 'Create a blood request with the details responders need.'}</h2>
        <p className="section-copy">
          Include hospital, blood group, units, and urgency so coordinators can act quickly and precisely.
        </p>
      </section>

      <section className="card form-card">
        <form onSubmit={submit} className="form-grid">
          <div className="field">
            <label htmlFor="request-patient">Patient name</label>
            <input id="request-patient" placeholder="e.g. Isuru Perera" value={form.patientName} onChange={e=>setForm({...form,patientName:e.target.value})} required/>
          </div>
          <div className="field">
            <label htmlFor="request-hospital">Hospital</label>
            <input id="request-hospital" placeholder="e.g. City Care Hospital" value={form.hospitalName} onChange={e=>setForm({...form,hospitalName:e.target.value})} required/>
          </div>
          <div className="field">
            <label htmlFor="request-blood-group">Blood group</label>
            <select id="request-blood-group" value={form.bloodGroup} onChange={e=>setForm({...form,bloodGroup:e.target.value})} required>
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map(group => <option key={group} value={group}>{group}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="request-units">Units required</label>
            <input id="request-units" type="number" min="1" value={form.unitsRequired} onChange={e=>setForm({...form,unitsRequired:parseInt(e.target.value||1)})} required/>
          </div>
          <div className="field">
            <label htmlFor="request-city">City</label>
            <input id="request-city" placeholder="e.g. Galle" value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/>
          </div>
          <div className="field">
            <label htmlFor="request-urgency">Urgency</label>
            <select id="request-urgency" value={form.urgency} onChange={e=>setForm({...form,urgency:e.target.value})}>
              {urgencyLevels.map(level => <option key={level} value={level}>{level}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="request-status">Status</label>
            <select id="request-status" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
              {REQUEST_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>
          <div className="form-actions" style={{gridColumn:'1 / -1'}}>
            <button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : (editing ? 'Update request' : 'Save request')}</button>
          </div>
          {error ? <div className="error-banner" style={{gridColumn:'1 / -1'}}>{error}</div> : null}
        </form>
      </section>
    </div>
  )
}
