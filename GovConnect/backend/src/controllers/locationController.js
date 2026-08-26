const pool = require('../config/database')

exports.getNearbyServices = async (req, res) => {
  try {
    const { latitude, longitude, radius = 5 } = req.query

    // In a real application, you would use PostGIS for geospatial queries
    // For now, return all government offices
    const result = await pool.query(
      'SELECT * FROM government_offices ORDER BY name'
    )

    res.json({ services: result.rows })
  } catch (error) {
    console.error('Get nearby services error:', error)
    res.status(500).json({ error: 'Server error' })
  }
}

exports.getGovernmentOffices = async (req, res) => {
  try {
    const { type, state } = req.query

    let query = 'SELECT * FROM government_offices WHERE 1=1'
    const params = []

    if (type) {
      params.push(type)
      query += ` AND type = $${params.length}`
    }

    if (state) {
      params.push(state)
      query += ` AND state = $${params.length}`
    }

    query += ' ORDER BY name'

    const result = await pool.query(query, params)

    res.json({ offices: result.rows })
  } catch (error) {
    console.error('Get government offices error:', error)
    res.status(500).json({ error: 'Server error' })
  }
}
