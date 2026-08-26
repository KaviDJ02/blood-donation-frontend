import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { donationsApi } from '../api'

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const statuses = ['created', 'completed', 'cancelled']
const emptyForm = { donorId:'', donorName:'', bloodGroup:'', hospitalName:'', units:1, status:'created', donationDate:'' }

function toLocalInputValue(instant) {
  if (!instant) return ''
  const date = new Date(instant)
  if (Number.isNaN(date.getTime())) return ''
  const offset = date.getTimezoneOffset() * 60000
  return new Date(date.getTime() - offset).toISOString().slice(0, 16)
}

export default function AddDonation(){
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
    donationsApi.get(id)
      .then(response => {
        const donation = response.data
        setForm({
          donorId: donation.donorId ? String(donation.donorId) : '',
          donorName: donation.donorName || '',
          bloodGroup: donation.bloodGroup || '',
          hospitalName: donation.hospitalName || '',
          units: donation.units || 1,
          status: donation.status || 'created',
          donationDate: toLocalInputValue(donation.donationDate),
        })
      })
      .catch(() => setError('Unable to load donation details right now.'))
      .finally(() => setLoading(false))
  }, [editing, id])

  function submit(e){
    e.preventDefault()
    setError('')
    setSaving(true)
    const donorIdValue = String(form.donorId ?? '').trim()
    const payload = {
      ...form,
      donorId: donorIdValue === '' ? null : Number(donorIdValue),
      donationDate: form.donationDate ? new Date(form.donationDate).toISOString() : null,
    }

    const request = editing ? donationsApi.update(id, payload) : donationsApi.create(payload)
    request
      .then(() => nav('/donations'))
      .catch(() => setError(`Unable to ${editing ? 'update' : 'save'} the donation right now. Please try again.`))
      .finally(() => setSaving(false))
  }

  if (loading) {
    return <div className="page"><section className="card empty-state">Loading donation details...</section></div>
  }

  return (
    <div className="page">
      <section className="card">
        <p className="eyebrow">Donation entry</p>
        <h2 className="section-title">{editing ? 'Update donation record.' : 'Log completed donations in a consistent format.'}</h2>
        <p className="section-copy">
          Accurate donation logs help with supply planning, donor recognition, and reporting.
        </p>
      </section>

      <section className="card form-card">
        <form onSubmit={submit} className="form-grid">
          <div className="field">
            <label htmlFor="donation-donor-id">Donor ID</label>
            <input id="donation-donor-id" type="number" min="1" inputMode="numeric" placeholder="Optional donor identifier" value={form.donorId} onChange={e=>setForm(current=>({...current,donorId:e.target.value}))}/>
          </div>
          <div className="field">
            <label htmlFor="donation-donor-name">Donor name</label>
            <input id="donation-donor-name" placeholder="e.g. Isuru Perera" value={form.donorName} onChange={e=>setForm({...form,donorName:e.target.value})} required/>
          </div>
          <div className="field">
            <label htmlFor="donation-blood-group">Blood group</label>
            <select id="donation-blood-group" value={form.bloodGroup} onChange={e=>setForm({...form,bloodGroup:e.target.value})} required>
              <option value="">Select blood group</option>
              {bloodGroups.map(group => <option key={group} value={group}>{group}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="donation-hospital">Hospital</label>
            <input id="donation-hospital" placeholder="e.g. Central Blood Bank" value={form.hospitalName} onChange={e=>setForm({...form,hospitalName:e.target.value})}/>
          </div>
          <div className="field">
            <label htmlFor="donation-units">Units collected</label>
            <input id="donation-units" type="number" min="1" value={form.units} onChange={e=>setForm({...form,units:parseInt(e.target.value||1)})} required/>
          </div>
          <div className="field">
            <label htmlFor="donation-status">Status</label>
            <select id="donation-status" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
              {statuses.map(status => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>
          <div className="field" style={{gridColumn:'1 / -1'}}>
            <label htmlFor="donation-date">Donation date</label>
            <input id="donation-date" type="datetime-local" value={form.donationDate} onChange={e=>setForm({...form,donationDate:e.target.value})}/>
          </div>
          <div className="form-actions" style={{gridColumn:'1 / -1'}}>
            <button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : (editing ? 'Update donation' : 'Save donation')}</button>
          </div>
          {error ? <div className="error-banner" style={{gridColumn:'1 / -1'}}>{error}</div> : null}
        </form>
      </section>
    </div>
  )
}
