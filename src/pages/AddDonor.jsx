import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { donorsApi } from '../api'
import { BLOOD_GROUPS } from '../utils/bloodSupport'

const emptyForm = { name:'', email:'', bloodGroup:'', city:'', phone:'', dateOfBirth:'', available:true }

export default function AddDonor(){
  const { id } = useParams()
  const editing = Boolean(id)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(editing)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)
  const nav = useNavigate()

  useEffect(() => {
    if (!editing) return
    setLoading(true)
    donorsApi.get(id)
      .then(response => {
        const donor = response.data
        setForm({
          name: donor.name || '',
          email: donor.email || '',
          bloodGroup: donor.bloodGroup || '',
          city: donor.city || '',
          phone: donor.phone || '',
          dateOfBirth: donor.dateOfBirth || '',
          available: donor.available !== false,
        })
      })
      .catch(() => setError('Unable to load donor details right now.'))
      .finally(() => setLoading(false))
  }, [editing, id])

  function submit(e){
    e.preventDefault()
    setError('')
    setSaving(true)
    const payload = {
      ...form,
      dateOfBirth: form.dateOfBirth || null,
    }

    const request = editing ? donorsApi.update(id, payload) : donorsApi.create(payload)

    request
      .then(() => nav('/donors'))
      .catch(() => setError(`Unable to ${editing ? 'update' : 'save'} the donor right now. Please try again.`))
      .finally(() => setSaving(false))
  }

  async function deleteDonor(){
    if (!editing) return
    const ok = window.confirm('Delete this donor profile? This action cannot be undone.')
    if (!ok) return
    setDeleting(true)
    setError('')
    try {
      await donorsApi.remove(id)
      nav('/donors')
    } catch (e) {
      setError('Unable to delete donor right now.')
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return <div className="page"><section className="card empty-state">Loading donor details...</section></div>
  }

  return (
    <div className="page">
      <section className="card">
        <p className="eyebrow">Donor registration</p>
        <h2 className="section-title">{editing ? 'Update donor profile.' : 'Create a verified donor profile.'}</h2>
        <p className="section-copy">
          Accurate donor information supports emergency matching, community drives, and timely follow-up.
        </p>
      </section>

      <section className="card form-card">
        <form onSubmit={submit} className="form-grid">
          <div className="field">
            <label htmlFor="donor-name">Full name</label>
            <input id="donor-name" placeholder="e.g. Isuru Perera" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
          </div>
          <div className="field">
            <label htmlFor="donor-email">Email</label>
            <input id="donor-email" type="email" placeholder="e.g. isuru@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
          </div>
          <div className="field">
            <label htmlFor="donor-blood-group">Blood group</label>
            <select id="donor-blood-group" value={form.bloodGroup} onChange={e=>setForm({...form,bloodGroup:e.target.value})} required>
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map(group => <option key={group} value={group}>{group}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="donor-city">City</label>
            <input id="donor-city" placeholder="e.g. Galle" value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/>
          </div>
          <div className="field">
            <label htmlFor="donor-dob">Date of birth</label>
            <input id="donor-dob" type="date" value={form.dateOfBirth} onChange={e=>setForm({...form,dateOfBirth:e.target.value})}/>
            <span className="field-hint">Used to estimate donor eligibility (18+).</span>
          </div>
          <div className="field">
            <label className="checkbox-row" htmlFor="donor-available">
              <input id="donor-available" type="checkbox" checked={form.available} onChange={e=>setForm({...form,available:e.target.checked})}/>
              <span>Available for donation</span>
            </label>
            <span className="field-hint">Uncheck when the donor is temporarily unavailable.</span>
          </div>
          <div className="field" style={{gridColumn:'1 / -1'}}>
            <label htmlFor="donor-phone">Phone</label>
            <input id="donor-phone" placeholder="e.g. 0765432101" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
            <span className="field-hint">Use a reachable number so coordinators can call quickly during urgent matches.</span>
          </div>
          <div className="form-actions" style={{gridColumn:'1 / -1'}}>
            <button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : (editing ? 'Update donor' : 'Save donor')}</button>
            {editing ? (
              <button type="button" className="button button-danger" onClick={deleteDonor} disabled={deleting} style={{marginLeft:12}}>
                {deleting ? 'Deleting...' : 'Delete donor'}
              </button>
            ) : null}
          </div>
          {error ? <div className="error-banner" style={{gridColumn:'1 / -1'}}>{error}</div> : null}
        </form>
      </section>
    </div>
  )
}
