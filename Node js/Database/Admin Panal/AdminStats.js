const mongoose = require('mongoose')
const Schema = mongoose.Schema

const adminStatsSchema = new Schema({
    totalPatients: {
        type: Number,
        default: 0
    },
    totalDoctors: {
        type: Number,
        default: 0
    },
    totalAppointments: {
        type: Number,
        default: 0
    },
    pendingAppointments: {
        type: Number,
        default: 0
    },
    confirmedAppointments: {
        type: Number,
        default: 0
    },
    completedAppointments: {
        type: Number,
        default: 0
    },
    cancelledAppointments: {
        type: Number,
        default: 0
    },
    totalRevenue: {
        type: Number,
        default: 0
    },
    monthlyRevenue: {
        type: Number,
        default: 0
    },
    weeklyRevenue: {
        type: Number,
        default: 0
    },
    averageConsultationFee: {
        type: Number,
        default: 0
    },
    patientSatisfactionRate: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    },
    doctorUtilizationRate: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    },
    lastUpdated: {
        type: Date,
        default: Date.now
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

// Update the lastUpdated field before saving
adminStatsSchema.pre('save', function(next) {
    this.lastUpdated = Date.now()
    next()
})

const AdminStats = mongoose.model('AdminStats', adminStatsSchema)
module.exports = AdminStats

