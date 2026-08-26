const express = require('express')
const router = express.Router()
const locationController = require('../controllers/locationController')

// Public routes
router.get('/nearby', locationController.getNearbyServices)
router.get('/government-offices', locationController.getGovernmentOffices)

module.exports = router
