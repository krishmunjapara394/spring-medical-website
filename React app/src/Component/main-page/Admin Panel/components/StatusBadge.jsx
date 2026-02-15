import React from 'react'
import './CommonComponents.css'

const StatusBadge = ({ status, className = '' }) => {
    const getStatusClass = (status) => {
        const statusLower = status?.toLowerCase()
        switch (statusLower) {
            case 'pending':
                return 'admin-status-pending'
            case 'confirmed':
                return 'admin-status-confirmed'
            case 'cancelled':
                return 'admin-status-cancelled'
            case 'rejected':
                return 'admin-status-rejected'
            case 'completed':
                return 'admin-status-completed'
            case 'active':
                return 'admin-status-confirmed'
            case 'inactive':
                return 'admin-status-cancelled'
            default:
                return 'admin-status-pending'
        }
    }

    const formatStatus = (status) => {
        if (!status) return ''
        return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()
    }

    return (
        <span className={`admin-status-badge ${getStatusClass(status)} ${className}`}>
            {formatStatus(status)}
        </span>
    )
}

export default StatusBadge

