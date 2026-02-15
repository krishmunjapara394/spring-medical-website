import React from 'react'
import './CommonComponents.css'

const StatCard = ({ 
    title, 
    value, 
    change, 
    changeType = 'success', // 'success', 'warning', 'danger', 'muted'
    icon,
    headerColor = '#0077B6',
    valueColor,
    className = ''
}) => {
    const headerBgColor = headerColor
    const headerTextColor = ['#FECC53', '#FFC107'].includes(headerColor) ? '#000' : '#fff'
    const displayValueColor = valueColor || headerColor

    return (
        <div className={`admin-stat-card card ${className}`} style={{borderColor: headerColor}}>
            <div 
                className="admin-stat-card-header card-header d-flex justify-content-between align-items-center" 
                style={{
                    background: headerBgColor,
                    color: headerTextColor
                }}
            >
                <h6 className="admin-stat-card-title mb-0">{title}</h6>
                {icon && <span className="stat-card-icon" style={{fontSize: '1.15rem', flexShrink: 0}}>{icon}</span>}
            </div>
            <div className="card-body">
                <h3 className="admin-stat-card-value" style={{color: displayValueColor}}>
                    {value}
                </h3>
                {change && (
                    <p className={`admin-stat-card-change text-${changeType} mb-0`}>
                        {changeType === 'success' && <i className="bi bi-arrow-up me-1"></i>}
                        {changeType === 'warning' && <i className="bi bi-arrow-down me-1"></i>}
                        {changeType === 'danger' && <i className="bi bi-arrow-down me-1"></i>}
                        {changeType === 'muted' && <i className="bi bi-dash me-1"></i>}
                        {change}
                    </p>
                )}
            </div>
        </div>
    )
}

export default StatCard

