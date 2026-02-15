const mongoose = require('mongoose')
const Schema = mongoose.Schema

const adminPatientSchema = new Schema({
    appointmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Appointment',
        required: true
    },
    patientName: {
        type: String,
        required: true,
        trim: true
    },
    patientEmail: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    patientPhone: {
        type: String,
        required: true
    },
    appointmentDate: {
        type: String,
        required: true
    },
    appointmentTime: {
        type: String,
        required: true
    },
    doctorName: {
        type: String,
        required: true
    },
    reason: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true,
        enum: ['male', 'female', 'other']
    },
    insurance: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'rejected', 'completed'],
        default: 'pending'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium'
    },
    adminNotes: {
        type: String,
        default: ''
    },
    confirmedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin',
        default: null
    },
    confirmedAt: {
        type: Date,
        default: null
    },
    rejectionReason: {
        type: String,
        default: ''
    },
    followUpRequired: {
        type: Boolean,
        default: false
    },
    followUpDate: {
        type: String,
        default: ''
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'partial', 'refunded'],
        default: 'pending'
    },
    consultationFee: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
})

// Update the updatedAt field before saving
adminPatientSchema.pre('save', function(next) {
    this.updatedAt = Date.now()
    next()
})

// Index for better query performance
adminPatientSchema.index({ patientEmail: 1 })
adminPatientSchema.index({ appointmentDate: 1 })
adminPatientSchema.index({ status: 1 })
adminPatientSchema.index({ doctorName: 1 })

const AdminPatient = mongoose.model('AdminPatient', adminPatientSchema)
module.exports = AdminPatient

