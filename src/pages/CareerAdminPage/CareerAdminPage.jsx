import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../supabaseClient'
import { Eye, EyeOff, Trash2, Edit, Plus, ArrowLeft } from 'lucide-react'
import { checkAdminSession, verifyAdminPassword } from '../../utils/adminAuth'
import '../TeamEmployeesAdminPage/TeamEmployeesAdminPage.css'
import './CareerAdminPage.css'

const emptyForm = {
  title: '',
  jobId: '',
  worksite: '',
  description: '',
  responsibilities: '',
  requirements: '',
  applyMethod: 'email',
  applyDetails: '',
  sortOrder: 0,
  isPublished: true
}

function CareerAdminPage () {
  const [loggedIn, setLoggedIn] = useState(false)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(true)
  const [rows, setRows] = useState([])
  const [view, setView] = useState('list')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (checkAdminSession()) setLoggedIn(true)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (loggedIn) fetchRows()
  }, [loggedIn])

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const fetchRows = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('careers')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('id', { ascending: true })
      if (error) throw error
      setRows(data || [])
    } catch (err) {
      console.error(err)
      setMessage({
        type: 'error',
        text: 'Could not load job openings. Run sql/create_careers.sql on the VPS Postgres (dgmts_static_db) and allow table careers in the Flask API, then reload.'
      })
      setRows([])
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage({ type: '', text: '' })
    if (await verifyAdminPassword(password)) {
      setLoggedIn(true)
      setPassword('')
    } else {
      setMessage({ type: 'error', text: 'Invalid password' })
    }
    setLoading(false)
  }

  const resetForm = () => {
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleEdit = (row) => {
    setEditingId(row.id)
    setForm({
      title: row.title || '',
      jobId: row.job_id || '',
      worksite: row.worksite || '',
      description: row.description || '',
      responsibilities: row.responsibilities || '',
      requirements: row.requirements || '',
      applyMethod: row.apply_method || 'email',
      applyDetails: row.apply_details || '',
      sortOrder: row.sort_order ?? 0,
      isPublished: row.is_published !== false
    })
    setView('edit')
    setMessage({ type: '', text: '' })
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      setMessage({ type: 'error', text: 'Job title is required' })
      return
    }
    if (!form.applyDetails.trim()) {
      setMessage({ type: 'error', text: 'Add how to apply (an email address or instructions)' })
      return
    }

    const payload = {
      title: form.title.trim(),
      job_id: form.jobId.trim() || null,
      worksite: form.worksite.trim() || null,
      description: form.description.trim() || null,
      responsibilities: form.responsibilities.trim() || null,
      requirements: form.requirements.trim() || null,
      apply_method: form.applyMethod,
      apply_details: form.applyDetails.trim(),
      sort_order: Number(form.sortOrder) || 0,
      is_published: !!form.isPublished
    }

    setSaving(true)
    setMessage({ type: '', text: '' })
    try {
      if (editingId != null) {
        const { error } = await supabase.from('careers').update(payload).eq('id', editingId)
        if (error) throw error
        setMessage({ type: 'success', text: 'Job opening updated' })
      } else {
        const { error } = await supabase.from('careers').insert([payload])
        if (error) throw error
        setMessage({ type: 'success', text: 'Job opening added' })
      }
      resetForm()
      setView('list')
      await fetchRows()
    } catch (err) {
      setMessage({ type: 'error', text: err.message || String(err) })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (row) => {
    if (!window.confirm(`Delete the job opening "${row.title}"? This cannot be undone.`)) return
    try {
      const { error } = await supabase.from('careers').delete().eq('id', row.id)
      if (error) throw error
      setMessage({ type: 'success', text: 'Job opening deleted' })
      await fetchRows()
    } catch (err) {
      setMessage({ type: 'error', text: err.message || String(err) })
    }
  }

  if (!loggedIn) {
    return (
      <div className="team-employees-admin-page">
        <div className="team-employees-login">
          <h2>Career Management</h2>
          <p className="login-hint">Admin password required</p>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="pw">Password</label>
              <div className="password-row">
                <input
                  id="pw"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoFocus
                />
                <button type="button" className="icon-toggle" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            {message.text && <div className={`banner banner-${message.type}`}>{message.text}</div>}
            <button type="submit" className="btn-primary" disabled={loading}>{loading ? '…' : 'Login'}</button>
          </form>
          <Link to="/admin" className="back-dash">← Admin dashboard</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="team-employees-admin-page career-admin-page">
      <div className="team-employees-inner">
        <header className="team-employees-header">
          <div>
            <Link to="/admin" className="back-link"><ArrowLeft size={18} /> Dashboard</Link>
            <h1>Career Management</h1>
            <p>
              Add, edit, and remove the job openings shown on the Careers page.
              Only openings marked <strong>Published</strong> appear on the website.
            </p>
          </div>
          {view === 'list' && (
            <button type="button" className="btn-primary" onClick={() => { resetForm(); setView('add'); setMessage({ type: '', text: '' }) }}>
              <Plus size={18} /> Add job opening
            </button>
          )}
        </header>

        {message.text && view === 'list' && (
          <div className={`banner banner-${message.type}`}>{message.text}</div>
        )}

        {view === 'list' && (
          <div className="panel">
            {loading ? (
              <p className="muted">Loading…</p>
            ) : rows.length === 0 ? (
              <p className="muted">No job openings yet. Click “Add job opening” to post one.</p>
            ) : (
              <table className="team-table">
                <thead>
                  <tr>
                    <th>Job title</th>
                    <th>Job ID</th>
                    <th>Worksite</th>
                    <th>Order</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <td>{row.title}</td>
                      <td>{row.job_id || <span className="muted">—</span>}</td>
                      <td>{row.worksite || <span className="muted">—</span>}</td>
                      <td>{row.sort_order ?? 0}</td>
                      <td>{row.is_published === false ? 'Hidden' : 'Published'}</td>
                      <td className="actions">
                        <button type="button" className="btn-ghost" onClick={() => handleEdit(row)} aria-label="Edit"><Edit size={18} /></button>
                        <button type="button" className="btn-ghost danger" onClick={() => handleDelete(row)} aria-label="Delete"><Trash2 size={18} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {(view === 'add' || view === 'edit') && (
          <div className="panel form-panel">
            <h2>{editingId ? 'Edit' : 'Add'} job opening</h2>
            {message.text && <div className={`banner banner-${message.type}`}>{message.text}</div>}
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Job title *</label>
                <input value={form.title} onChange={(e) => setField('title', e.target.value)} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Job ID</label>
                  <input value={form.jobId} onChange={(e) => setField('jobId', e.target.value)} placeholder="GE0319" />
                </div>
                <div className="form-group">
                  <label>Display order</label>
                  <input type="number" value={form.sortOrder} onChange={(e) => setField('sortOrder', e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label>Worksite</label>
                <input value={form.worksite} onChange={(e) => setField('worksite', e.target.value)} placeholder="2024 Exploration Way, Hampton, VA, 23666" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows={6} value={form.description} onChange={(e) => setField('description', e.target.value)} />
                <small className="field-hint">Leave a blank line between paragraphs.</small>
              </div>
              <div className="form-group">
                <label>Responsibilities</label>
                <textarea rows={6} value={form.responsibilities} onChange={(e) => setField('responsibilities', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Requirements</label>
                <textarea rows={4} value={form.requirements} onChange={(e) => setField('requirements', e.target.value)} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>How to apply</label>
                  <select value={form.applyMethod} onChange={(e) => setField('applyMethod', e.target.value)}>
                    <option value="email">Email resumes to an address</option>
                    <option value="other">Other instructions (e.g. mail a CV)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>{form.applyMethod === 'email' ? 'Email address *' : 'Instructions *'}</label>
                  <input
                    value={form.applyDetails}
                    onChange={(e) => setField('applyDetails', e.target.value)}
                    placeholder={form.applyMethod === 'email' ? 'info@dullesgeotechnical.com' : 'Mail your CV with Job ID# to …'}
                    required
                  />
                </div>
              </div>
              <div className="form-group checkbox-group">
                <label>
                  <input type="checkbox" checked={form.isPublished} onChange={(e) => setField('isPublished', e.target.checked)} />
                  Published (shown on the Careers page)
                </label>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
                <button type="button" className="btn-secondary" onClick={() => { resetForm(); setView('list'); setMessage({ type: '', text: '' }) }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}

export default CareerAdminPage
