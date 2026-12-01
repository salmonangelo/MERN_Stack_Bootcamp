async function request(path, options) {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const payload = await response.json()

  if (!response.ok) {
    throw new Error(payload.error || 'The request could not be completed.')
  }

  return payload
}

export function getStudents() {
  return request('/api/students')
}

export function createStudent(student) {
  return request('/api/students', {
    method: 'POST',
    body: JSON.stringify(student),
  })
}