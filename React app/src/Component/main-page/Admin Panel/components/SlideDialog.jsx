import React, { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import './SlideDialog.css';

const SlideDialog = ({ 
    isOpen, 
    onClose, 
    title, 
    children, 
    size = 'medium',
    highlight = false,
    showClose = true 
}) => {
    useEffect(() => {
        // Disable body scroll when dialog is open
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="slide-dialog-overlay" onClick={onClose}>
            <div 
                className={`slide-dialog ${size} ${highlight ? 'highlight' : ''} ${isOpen ? 'open' : ''}`}
                onClick={e => e.stopPropagation()}
            >
                <div className="slide-dialog-header">
                    <h2>{title}</h2>
                    {showClose && (
                        <button className="close-button" onClick={onClose}>
                            <FaTimes />
                        </button>
                    )}
                </div>
                <div className="slide-dialog-content">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default SlideDialog;

