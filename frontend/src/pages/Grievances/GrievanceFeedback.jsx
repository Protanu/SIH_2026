import React, { useState } from 'react'
import Card from '../../components/Card'
import Button from '../../components/Button'

const GrievanceFeedback = () => {
  const [grievances, setGrievances] = useState([
    { id: 1, title: 'Road maintenance issue', category: 'Infrastructure', status: 'In Progress', date: '2024-01-20' },
    { id: 2, title: 'Water supply problem', category: 'Utilities', status: 'Resolved', date: '2024-01-15' },
    { id: 3, title: 'Garbage collection', category: 'Sanitation', status: 'Pending', date: '2024-01-10' }
  ])

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location: ''
  })

  const [showForm, setShowForm] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newGrievance = {
      id: grievances.length + 1,
      title: formData.title,
      category: formData.category,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    }
    setGrievances([newGrievance, ...grievances])
    setShowForm(false)
    setFormData({ title: '', category: '', description: '', location: '' })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved': return '#43e97b'
      case 'In Progress': return '#4facfe'
      case 'Pending': return '#f093fb'
      default: return '#ccc'
    }
  }

  return (
    <div className="grievances-page">
      <div className="grievances-header">
        <h1>Grievance Portal</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'File Grievance'}
        </Button>
      </div>

      {showForm && (
        <Card title="File New Grievance" className="grievance-form-card">
          <form onSubmit={handleSubmit} className="grievance-form">
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Infrastructure">Infrastructure</option>
                <option value="Utilities">Utilities</option>
                <option value="Sanitation">Sanitation</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Education">Education</option>
              </select>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                required
              />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <Button type="submit">Submit Grievance</Button>
          </form>
        </Card>
      )}

      <Card title="My Grievances" className="grievances-list-card">
        <div className="grievances-list">
          {grievances.map(grievance => (
            <div key={grievance.id} className="grievance-item">
              <div className="grievance-info">
                <h3 className="grievance-title">{grievance.title}</h3>
                <div className="grievance-meta">
                  <span className="grievance-category">{grievance.category}</span>
                  <span className="grievance-date">{grievance.date}</span>
                </div>
              </div>
              <div className="grievance-status">
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(grievance.status) }}
                >
                  {grievance.status}
                </span>
              </div>
              <Button variant="outline" size="small">View Details</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default GrievanceFeedback
