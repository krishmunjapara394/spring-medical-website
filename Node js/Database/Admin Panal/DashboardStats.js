const mongoose = require('mongoose')
const Schema = mongoose.Schema

const dashboardStatsSchema = new Schema({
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
    dailyRevenue: {
        type: Number,
        default: 0
    },
    lastUpdated: {
        type: Date,
        default: Date.now
    }
})

const DashboardStats = mongoose.model('DashboardStats', dashboardStatsSchema)
module.exports = DashboardStats

