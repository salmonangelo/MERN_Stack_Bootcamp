import { useEffect, useState } from 'react'
import { createStudent, getStudents } from './services/student_api.js'
import './App.css'

const emptyForm = { name: '', course: '', year: '' }

function App() {
  const [form, setForm] = useState(emptyForm)
  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true

    getStudents()
      .then((records) => {
        if (active) setStudents(records)
      })
      .catch((requestError) => {
        if (active) setError(requestError.message)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
    setNotice('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSaving(true)
    setError('')
    setNotice('')

    try {
      const student = await createStudent(form)
      setStudents((current) => [student, ...current])
      setForm(emptyForm)
      setNotice(`${student.name} was added to the student records.`)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Campus records home">
          <span className="brand-mark" aria-hidden="true">CR</span>
          <span>Campus records</span>
        </a>
        <span className="topbar-note">Student directory</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">STUDENT MANAGEMENT</p>
        <h1 id="page-title">Add a student</h1>
        <p className="intro-copy">
          Create a student record and keep your directory up to date.
        </p>
      </section>

      <div className="workspace">
        <section className="form-panel" aria-labelledby="form-title">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">NEW RECORD</p>
              <h2 id="form-title">Student details</h2>
            </div>
            <span className="required-note">* Required</span>
          </div>

          <form onSubmit={handleSubmit}>
            <label className="field">
              <span>Full name <span aria-hidden="true">*</span></span>
              <input
                autoComplete="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Maya Chen"
                maxLength="100"
                required
              />
            </label>

            <label className="field">
              <span>Course <span aria-hidden="true">*</span></span>
              <input
                name="course"
                value={form.course}
                onChange={handleChange}
                placeholder="e.g. Computer Science"
                maxLength="100"
                required
              />
            </label>

            <label className="field">
              <span>Year <span aria-hidden="true">*</span></span>
              <input
                inputMode="numeric"
                name="year"
                value={form.year}
                onChange={handleChange}
                placeholder="e.g. 2"
                maxLength="20"
                required
              />
            </label>

            {error && <p className="message message-error" role="alert">{error}</p>}
            {notice && <p className="message message-success" role="status">{notice}</p>}

            <button className="submit-button" type="submit" disabled={isSaving}>
              {isSaving ? 'Saving record...' : 'Save student'}
              {!isSaving && <span aria-hidden="true">→</span>}
            </button>
            <p className="form-footnote">Student details are saved to the connected database.</p>
          </form>
        </section>

        <section className="records-panel" aria-labelledby="records-title">
          <div className="records-heading">
            <div>
              <p className="eyebrow">DIRECTORY</p>
              <h2 id="records-title">Recent students</h2>
            </div>
            <span className="record-count" aria-label={`${students.length} recent records`}>
              {students.length}
            </span>
          </div>

          {isLoading ? (
            <div className="record-skeleton" aria-label="Loading student records">
              <span />
              <span />
              <span />
            </div>
          ) : error && students.length === 0 ? (
            <div className="empty-state">
              <p className="empty-title">Records are unavailable</p>
              <p>{error}</p>
            </div>
          ) : students.length === 0 ? (
            <div className="empty-state">
              <span className="empty-mark" aria-hidden="true">+</span>
              <p className="empty-title">No students yet</p>
              <p>Your saved student records will appear here.</p>
            </div>
          ) : (
            <ul className="student-list">
              {students.map((student) => (
                <li className="student-row" key={student._id}>
                  <span className="student-avatar" aria-hidden="true">
                    {student.name.trim().charAt(0).toUpperCase()}
                  </span>
                  <span className="student-info">
                    <span className="student-name">{student.name}</span>
                    <span className="student-course">{student.course} · Year {student.year}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <footer className="page-footer">Campus records <span>•</span> Student information</footer>
    </main>
  )
}

export default App
