import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, FileText, CheckCircle, XCircle, Search, ChevronLeft, ChevronRight, Send, User, CalendarRange, CheckSquare, History } from 'lucide-react';
import { HOLIDAYS } from '../data/holidays';
import { LEAVE_REQUESTS } from '../data/leaveData';
import './LeaveManagement.css';

// Mock History Data moved outside to avoid recalculation and scope issues
const MOCK_HISTORY_DATA = [
    { id: 'LH-1001', employee: 'Sarah Johnson', type: 'Annual Leave', status: 'Approved', days: 6, startDate: '2024-11-15', endDate: '2024-11-20', reason: 'Annual year end vacation', allowance: { annual: { total: 20, used: 12 }, sick: { total: 10, used: 2 }, personal: { total: 5, used: 1 } } },
    { id: 'LH-1002', employee: 'Michael Chen', type: 'Sick Leave', status: 'Approved', days: 2, startDate: '2024-10-05', endDate: '2024-10-06', reason: 'Severe flu and fever', allowance: { annual: { total: 20, used: 5 }, sick: { total: 10, used: 4 }, personal: { total: 5, used: 2 } } },
    { id: 'LH-1003', employee: 'Emily Davis', type: 'Personal Leave', status: 'Approved', days: 2, startDate: '2024-08-12', endDate: '2024-08-13', reason: 'Family emergency', allowance: { annual: { total: 20, used: 8 }, sick: { total: 10, used: 1 }, personal: { total: 5, used: 3 } } },
    { id: 'LH-1004', employee: 'John Smith', type: 'Annual Leave', status: 'Approved', days: 6, startDate: '2024-06-20', endDate: '2024-06-25', reason: 'Personal holiday', allowance: { annual: { total: 20, used: 15 }, sick: { total: 10, used: 0 }, personal: { total: 5, used: 1 } } },
    { id: 'LH-1005', employee: 'Sarah Johnson', type: 'Sick Leave', status: 'Rejected', days: 2, startDate: '2024-04-10', endDate: '2024-04-11', reason: 'Dental appointment', allowance: { annual: { total: 20, used: 12 }, sick: { total: 10, used: 2 }, personal: { total: 5, used: 1 } } },
    { id: 'LH-1006', employee: 'Michael Chen', type: 'Personal Leave', status: 'Approved', days: 1, startDate: '2024-02-28', endDate: '2024-02-28', reason: 'Bank work', allowance: { annual: { total: 20, used: 5 }, sick: { total: 10, used: 4 }, personal: { total: 5, used: 2 } } },
    { id: 'LH-1007', employee: 'Sarah Johnson', type: 'Annual Leave', status: 'Approved', days: 3, startDate: '2024-01-15', endDate: '2024-01-17', reason: 'Wedding attendance', allowance: { annual: { total: 20, used: 12 }, sick: { total: 10, used: 2 }, personal: { total: 5, used: 1 } } },
];

const getLeavePolicy = (type) => {
    switch (type) {
        case 'Annual Leave':
            return {
                title: 'Annual Leave Policy',
                conditions: [
                    'Available for confirmed staff only.',
                    'Requires at least 14 days prior notice.',
                    'Maximum carry-over for next year is 5 days.',
                    'Eligibility: 20 days per calendar year.'
                ]
            };
        case 'Sick Leave':
            return {
                title: 'Sick Leave Policy',
                conditions: [
                    'Medical certificate required for more than 2 consecutive days.',
                    'Supervisor must be informed within 4 hours of work start time.',
                    'Eligibility: 10 days per calendar year.'
                ]
            };
        case 'Personal Leave':
            return {
                title: 'Personal Leave Policy',
                conditions: [
                    'Subject to departmental workload and manager approval.',
                    'Can be taken for family emergencies or urgent personal matters.',
                    'Eligibility: 5 days per calendar year.'
                ]
            };
        default:
            return {
                title: 'General Leave Policy',
                conditions: [
                    'All leaves must be submitted via the LMS.',
                    'Final approval depends on the organizational hierarchy.'
                ]
            };
    }
};

const LeaveManagement = () => {
    const { user } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const isAdmin = user?.role === 'Admin';
    const [activeTab, setActiveTab] = useState(isAdmin ? 'requests' : 'apply');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [selectedAction, setSelectedAction] = useState(null);
    const [historySearch, setHistorySearch] = useState('');
    const [historyYear, setHistoryYear] = useState('All Years');
    const [historyType, setHistoryType] = useState('All Types');
    const [selectedHistoryItem, setSelectedHistoryItem] = useState(null);

    // Mock Data
    const [requests, setRequests] = useState(LEAVE_REQUESTS);

    // Calendar State
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());

    // Sync state with URL path
    useEffect(() => {
        const path = location.pathname.split('/').pop();
        if (['apply', 'requests', 'history'].includes(path)) {
            if (isAdmin && path === 'apply') {
                navigate('/leave/requests', { replace: true });
                return;
            }
            setTimeout(() => {
                setActiveTab(path);
            }, 0);
        }
    }, [location, setActiveTab, isAdmin, navigate]);



    const handleApplyLeave = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newRequest = {
            id: `LR-${Math.floor(Math.random() * 9000) + 1000}`,
            employee: user?.name || 'Admin User',
            type: formData.get('type') || 'Annual Leave',
            startDate: formData.get('startDate'),
            endDate: formData.get('endDate'),
            days: 3,
            reason: formData.get('reason'),
            status: 'Pending'
        };
        setRequests([newRequest, ...requests]);
        alert('Leave request submitted successfully.');
        navigate('/leave/history');
    };

    const handleAction = (id, action) => {
        setRequests(requests.map(req => req.id === id ? { ...req, status: action } : req));
    };

    const handleActionClick = (req, action) => {
        handleAction(req.id, action);
        setSelectedAction(action);
        // We stay in detail view to show the result in timeline
    };

    const getPageTitle = () => {
        switch (activeTab) {
            case 'requests': return { title: 'Leave Requests', subtitle: 'Review and manage leave requests' };
            case 'history': return { title: 'Leave History', subtitle: 'View your previous leave applications' };
            case 'apply':
            default: return { title: 'Apply for Leave', subtitle: 'Submit a new leave request' };
        }
    };

    const getTypeBadgeClass = (type) => {
        if (type === 'Annual Leave') return 'badge-annual';
        if (type === 'Sick Leave') return 'badge-sick';
        if (type === 'Personal Leave') return 'badge-personal';
        return 'badge-secondary';
    };

    // Calendar Helpers
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const prevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const nextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (month, year) => new Date(year, month, 1).getDay();

    const isDateInLeave = (day) => {
        const currentDateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        // Check if this date falls within any of the user's leaves (we'll check all requests for demo purposes, 
        // ideally filter by logged in user)
        return requests.some(req => {
            if (req.status === 'Rejected') return false;
            return currentDateStr >= req.startDate && currentDateStr <= req.endDate;
        });
    };

    const { title, subtitle } = getPageTitle();

    return (
        <div className="page-container fade-in">
            <div className="page-header">
                <h1>{title}</h1>
                <p>{subtitle}</p>
            </div>


            <div className="leave-content">
                {activeTab === 'apply' && (
                    <div className="fade-in">
                        <div className="balances-row">
                            <div className="balance-card-simple">
                                <h4>Annual Leave</h4>
                                <div className="balance-stats">
                                    <div className="stat-line"><span className="stat-label">Available:</span><span className="stat-value text-success">15 days</span></div>
                                    <div className="stat-line"><span className="stat-label">Used:</span><span className="stat-value">5 days</span></div>
                                </div>
                            </div>
                            <div className="balance-card-simple">
                                <h4>Sick Leave</h4>
                                <div className="balance-stats">
                                    <div className="stat-line"><span className="stat-label">Available:</span><span className="stat-value text-success">10 days</span></div>
                                    <div className="stat-line"><span className="stat-label">Used:</span><span className="stat-value">2 days</span></div>
                                </div>
                            </div>
                            <div className="balance-card-simple">
                                <h4>Personal Leave</h4>
                                <div className="balance-stats">
                                    <div className="stat-line"><span className="stat-label">Available:</span><span className="stat-value text-success">5 days</span></div>
                                    <div className="stat-line"><span className="stat-label">Used:</span><span className="stat-value">1 days</span></div>
                                </div>
                            </div>
                        </div>

                        <div className="leave-split-layout mt-4">
                            <div className="card form-pane">
                                <h2>Leave Request Form</h2>
                                <form className="leave-form mt-4" onSubmit={handleApplyLeave}>
                                    <div className="form-group-premium full-width mb-4">
                                        <label>Leave Type</label>
                                        <div className="select-wrapper-premium">
                                            <select name="type" required>
                                                <option value="">Select leave type</option>
                                                <option value="Annual Leave">Annual Leave</option>
                                                <option value="Sick Leave">Sick Leave</option>
                                                <option value="Personal Leave">Personal Leave</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-group-premium full-width mb-4">
                                        <label>To</label>
                                        <input type="email" className="form-control-premium" name="toEmail" required placeholder="manager@company.com" />
                                    </div>

                                    <div className="form-group-premium full-width mb-4">
                                        <label>CC</label>
                                        <input type="text" className="form-control-premium" name="ccEmail" defaultValue="hr@company.com" placeholder="hr@company.com, team@company.com" />
                                    </div>

                                    <div className="form-group-premium full-width mb-4">
                                        <label>Leave Request From – To</label>
                                        <div className="date-picker-group">
                                            <div className="input-with-icon">
                                                <input type="text" placeholder="dd/mm/yyyy" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => e.target.value === '' ? e.target.type = 'text' : null} required />
                                                <CalendarRange size={16} />
                                            </div>
                                            <div className="input-with-icon">
                                                <input type="text" placeholder="dd/mm/yyyy" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => e.target.value === '' ? e.target.type = 'text' : null} required />
                                                <CalendarRange size={16} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group-premium full-width mb-4">
                                        <label>Reason</label>
                                        <textarea name="reason" rows="4" className="form-textarea" required placeholder="Please provide a reason for your leave request..."></textarea>
                                    </div>

                                    <button type="submit" className="btn-save-premium w-full flex-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                                        Submit Request
                                    </button>
                                </form>
                            </div>

                            <div className="card calendar-pane">
                                <div className="cal-header-flex">
                                    <h2>Leave Calendar</h2>
                                    <div className="cal-nav">
                                        <button type="button" className="cal-nav-btn" onClick={prevMonth}>&lt;</button>
                                        <span className="cal-month-year">{monthNames[currentMonth]} {currentYear}</span>
                                        <button type="button" className="cal-nav-btn" onClick={nextMonth}>&gt;</button>
                                    </div>
                                </div>
                                <div className="calendar-grid mt-4">
                                    <div className="cal-header">Sun</div>
                                    <div className="cal-header">Mon</div>
                                    <div className="cal-header">Tue</div>
                                    <div className="cal-header">Wed</div>
                                    <div className="cal-header">Thu</div>
                                    <div className="cal-header">Fri</div>
                                    <div className="cal-header">Sat</div>

                                    {/* Empty cells for starting offset */}
                                    {Array.from({ length: getFirstDayOfMonth(currentMonth, currentYear) }).map((_, i) => (
                                        <div key={`empty-${i}`} className="cal-day empty"></div>
                                    ))}

                                    {/* Actual days */}
                                    {Array.from({ length: getDaysInMonth(currentMonth, currentYear) }, (_, i) => i + 1).map(day => {
                                        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                                        const holiday = HOLIDAYS[dateStr];
                                        return (
                                            <div 
                                                key={day} 
                                                className={`cal-day ${isDateInLeave(day) ? 'selected' : ''} ${holiday ? `holiday-${holiday.type}` : ''}`}
                                                title={holiday ? `${holiday.name} (${holiday.type.toUpperCase()})` : ''}
                                            >
                                                {day}
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="calendar-legend mt-4 holiday-legend-grid">
                                    <div className="legend-item">
                                        <span className="color-box selected-box"></span>
                                        <span>Applied Dates</span>
                                    </div>
                                    <div className="legend-item">
                                        <span className="color-box holiday-gov-box"></span>
                                        <span>Gov Holiday</span>
                                    </div>
                                    <div className="legend-item">
                                        <span className="color-box holiday-common-box"></span>
                                        <span>Common</span>
                                    </div>
                                    <div className="legend-item">
                                        <span className="color-box holiday-company-box"></span>
                                        <span>Company</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'status' && (
                    <div className="fade-in">
                        <div className="balances-grid mb-4">
                            {[
                                { type: 'Annual Leave', total: 20, used: 5, color: '#3b82f6' },
                                { type: 'Sick Leave', total: 10, used: 2, color: '#10b981' },
                                { type: 'Casual Leave', total: 5, used: 1, color: '#f59e0b' }
                            ].map(item => (
                                <div key={item.type} className="balance-card">
                                    <div className="flex-between mb-2">
                                        <h4>{item.type}</h4>
                                        <span className="balance-val">{item.total - item.used} Left</span>
                                    </div>
                                    <div className="progress-bg">
                                        <div className="progress-bar" style={{
                                            width: `${(item.used / item.total) * 100}%`,
                                            backgroundColor: item.color
                                        }}></div>
                                    </div>
                                    <div className="balance-stats mt-2">
                                        <span className="text-muted text-small">{item.used} of {item.total} Used</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="card">
                            <div className="section-header flex-between">
                                <h2>My Recent Applications</h2>
                            </div>
                            <table className="data-table mt-4">
                                <thead>
                                    <tr>
                                        <th>Type</th>
                                        <th>Dates</th>
                                        <th>Days</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { type: 'Sick Leave', dates: 'Mar 05-06, 2026', days: 2, status: 'Approved' },
                                        { type: 'Annual Leave', dates: 'Feb 10-14, 2026', days: 5, status: 'Approved' },
                                        { type: 'Casual Leave', dates: 'Jan 20, 2026', days: 1, status: 'Approved' }
                                    ].map((app, i) => (
                                        <tr key={i}>
                                            <td className="font-medium">{app.type}</td>
                                            <td>{app.dates}</td>
                                            <td>{app.days}</td>
                                            <td><span className={`badge status-${app.status.toLowerCase()}`}>{app.status}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'requests' && (
                    <div className="card fade-in">
                        <div className="req-card-header">
                            <h2>Pending Requests</h2>
                            <div className="req-search-wrapper">
                                <Search size={16} className="req-search-icon" />
                                <input
                                    type="text"
                                    className="req-search-input"
                                    placeholder="Search requests..."
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="request-cards-list mt-4">
                            {requests
                                .filter(r => r.status === 'Pending')
                                .filter(() => {
                                    // Show pending requests to Admin and HR
                                    const isAdminOrHR = user?.role === 'Admin' || user?.department === 'HR';
                                    return isAdminOrHR;
                                })
                                .filter(r => r.employee.toLowerCase().includes(searchQuery.toLowerCase()) || r.type.toLowerCase().includes(searchQuery.toLowerCase()))
                                .length === 0 ? (
                                <p className="text-center text-muted" style={{ padding: '40px 0' }}>No pending requests found.</p>
                            ) : requests
                                .filter(r => r.status === 'Pending')
                                .filter(r => r.employee.toLowerCase().includes(searchQuery.toLowerCase()) || r.type.toLowerCase().includes(searchQuery.toLowerCase()))
                                .map(req => (
                                    <div 
                                        key={req.id} 
                                        className="request-card clickable"
                                        onClick={() => { setSelectedRequest(req); setSelectedAction(null); }}
                                    >
                                        <div className="request-card-top">
                                            <div className="request-card-identity">
                                                <span className="req-employee-name">{req.employee}</span>
                                                <span className={`req-type-badge ${getTypeBadgeClass(req.type)}`}>{req.type}</span>
                                            </div>
                                            <div className="req-card-hint">
                                                <span className="text-muted" style={{ fontSize: '12px' }}>Click to review details →</span>
                                            </div>
                                        </div>
                                        <div className="request-card-details">
                                            <span className="req-detail"><span className="req-detail-label">Duration:</span> <strong>{req.days} days</strong></span>
                                            <span className="req-detail req-detail-dates"><span className="req-detail-label">Dates:</span> <strong>{req.startDate} to {req.endDate}</strong></span>
                                        </div>
                                        <div className="request-card-reason">
                                            <span className="req-detail-label">Reason:</span> {req.reason}
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                )}

                {/* Detail View Modal */}
                {activeTab === 'requests' && selectedRequest && (
                    <div className="req-modal-overlay fade-in" onClick={() => { setSelectedRequest(null); setSelectedAction(null); }}>
                        <div className="req-modal-content" onClick={e => e.stopPropagation()}>
                            <button className="req-modal-close" onClick={() => { setSelectedRequest(null); setSelectedAction(null); }}>×</button>
                            
                            <div className="req-detail-card no-border">
                                <div className="req-detail-header">
                                    <div className="req-detail-avatar">{selectedRequest.employee.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                                    <div className="req-detail-identity">
                                        <h3>{selectedRequest.employee}</h3>
                                        <span>Leave Request</span>
                                    </div>
                                    <span className={`req-detail-status-badge ${selectedAction === 'Approved' ? 'status-approved-badge' : selectedAction === 'Rejected' ? 'status-rejected-badge' : 'status-pending-badge'}`}>
                                        {selectedAction || 'Pending'}
                                    </span>
                                </div>
                            </div>
                            <div className="req-meta-row">
                                <div className="req-meta-item">
                                    <span className="req-meta-label">Leave Type</span>
                                    <span className={`req-type-badge ${getTypeBadgeClass(selectedRequest.type)}`}>{selectedRequest.type}</span>
                                </div>
                                <div className="req-meta-item">
                                    <span className="req-meta-label">Duration</span>
                                    <span className="req-meta-value">⏱ {selectedRequest.days} {selectedRequest.days === 1 ? 'day' : 'days'}</span>
                                </div>
                                <div className="req-meta-item">
                                    <span className="req-meta-label">Start Date</span>
                                    <span className="req-meta-value">📅 {selectedRequest.startDate}</span>
                                </div>
                                <div className="req-meta-item">
                                    <span className="req-meta-label">End Date</span>
                                    <span className="req-meta-value">📅 {selectedRequest.endDate}</span>
                                </div>
                            </div>
                        

                        <div className="req-detail-card">
                            <h4 className="req-detail-section-title">Reason</h4>
                            <p className="req-detail-reason-text">{selectedRequest.reason}</p>
                        </div>

                        <div className="req-detail-two-col">
                            <div className="req-detail-card">
                                <div className="req-email-header"><span style={{ fontSize: '16px' }}>✉</span> <strong>To</strong></div>
                                <div className="req-email-row mt-3">
                                    <div className="req-mini-avatar">{selectedRequest.toName?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'HR'}</div>
                                    <div>
                                        <div className="req-contact-name">{selectedRequest.toName}</div>
                                        <div className="req-contact-email">{selectedRequest.toEmail}</div>
                                    </div>
                                </div>
                            </div>
                            <div className="req-detail-card">
                                <div className="req-email-header"><span style={{ fontSize: '16px' }}>👥</span> <strong>Cc</strong></div>
                                {(selectedRequest.ccEmails || []).map((cc, i) => (
                                    <div key={i} className="req-email-row mt-3">
                                        <div className="req-mini-avatar req-mini-avatar-blue">{cc.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                                        <div>
                                            <div className="req-contact-name">{cc.name}</div>
                                            <div className="req-contact-email">{cc.email}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="req-detail-card">
                            <h4 className="req-detail-section-title">Approval Timeline</h4>
                            <div className="timeline-list mt-3">
                                <div className="timeline-item">
                                    <div className={`timeline-icon ${selectedAction === 'Approved' ? 'timeline-icon-green' : selectedAction === 'Rejected' ? 'timeline-icon-red' : 'timeline-icon-pending'}`}>
                                        {selectedAction === 'Approved' ? '✓' : selectedAction === 'Rejected' ? '✗' : '⏱'}
                                    </div>
                                    <div className="timeline-connector"></div>
                                    <div className="timeline-info">
                                        <span className="timeline-name">{selectedRequest.toName}</span>
                                        <span className="timeline-role">Primary Approver</span>
                                    </div>
                                    <span className={`timeline-status ${selectedAction === 'Approved' ? 'status-approved-badge' : selectedAction === 'Rejected' ? 'status-rejected-badge' : 'status-pending-badge'}`}>{selectedAction || 'Pending'}</span>
                                </div>
                                {(selectedRequest.ccEmails || []).map((cc, i) => (
                                    <div key={i} className="timeline-item">
                                        <div className="timeline-icon timeline-icon-pending">⏱</div>
                                        {i < (selectedRequest.ccEmails || []).length - 1 && <div className="timeline-connector"></div>}
                                        <div className="timeline-info">
                                            <span className="timeline-name">{cc.name}</span>
                                            <span className="timeline-role">Reviewer (CC)</span>
                                        </div>
                                        <span className="timeline-status status-pending-badge">Pending</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Policy Section */}
                        <div className="req-detail-card">
                            <h4 className="req-detail-section-title">Leave Policy Verification</h4>
                            <div className="policy-card-premium">
                                {(() => {
                                    const policy = getLeavePolicy(selectedRequest.type);
                                    return (
                                        <>
                                            <div className="policy-title-premium">
                                                <span style={{ color: '#3b82f6' }}>ℹ</span> {policy.title}
                                            </div>
                                            <ul className="policy-list-premium">
                                                {policy.conditions.map((cond, idx) => (
                                                    <li key={idx} className="policy-item-premium">
                                                        <span className="policy-bullet">•</span> {cond}
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    );
                                })()}
                            </div>
                        </div>

                        {/* Detail Actions - Only show if not already acted upon */}
                        {!selectedAction ? (
                            <div className="req-detail-actions">
                                <button className="btn-detail-reject" onClick={() => handleActionClick(selectedRequest, 'Rejected')}>Reject Request</button>
                                <button className="btn-detail-approve" onClick={() => handleActionClick(selectedRequest, 'Approved')}>Approve Request</button>
                            </div>
                        ) : (
                            <div className="req-detail-card" style={{ textAlign: 'center', background: selectedAction === 'Approved' ? '#f0fdf4' : '#fef2f2' }}>
                                <p style={{ fontWeight: '700', color: selectedAction === 'Approved' ? '#16a34a' : '#ef4444' }}>
                                    This request has been {selectedAction.toLowerCase()}.
                                </p>
                            </div>
                        )}

                        <div className="req-detail-timestamps">
                            <span>Created: {selectedRequest.createdAt}</span>
                                <span>Last Updated: {new Date().toLocaleString('en-SG', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'history' && !selectedHistoryItem && (
                    <div className="card fade-in">
                        <div className="history-card-header">
                            <h2 className="history-card-title">Historical Records</h2>
                            <div className="history-filters">
                                <div className="history-search-wrapper">
                                    <Search size={16} className="history-search-icon" />
                                    <input
                                        type="text"
                                        className="history-search-input"
                                        placeholder="Search by name or type..."
                                        value={historySearch}
                                        onChange={e => setHistorySearch(e.target.value)}
                                    />
                                </div>
                                <div className="history-selects">
                                    <select className="history-select" value={historyYear} onChange={e => setHistoryYear(e.target.value)}>
                                        <option>All Years</option>
                                        <option>2024</option>
                                        <option>2023</option>
                                        <option>2022</option>
                                    </select>
                                    <select className="history-select" value={historyType} onChange={e => setHistoryType(e.target.value)}>
                                        <option>All Types</option>
                                        <option>Annual Leave</option>
                                        <option>Sick Leave</option>
                                        <option>Personal Leave</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="history-table-wrapper mt-4">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Leave Type</th>
                                        <th>Start Date</th>
                                        <th>End Date</th>
                                        <th>Total Days</th>
                                        <th>Reason</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {MOCK_HISTORY_DATA.filter(h => {
                                        const matchSearch = h.employee.toLowerCase().includes(historySearch.toLowerCase()) || 
                                                           h.type.toLowerCase().includes(historySearch.toLowerCase());
                                        const matchYear = historyYear === 'All Years' || h.startDate.startsWith(historyYear);
                                        const matchType = historyType === 'All Types' || h.type === historyType;
                                        return matchSearch && matchYear && matchType;
                                    }).length === 0 ? (
                                        <tr>
                                            <td colSpan="7" className="text-center text-muted" style={{ padding: '40px 0' }}>No records found.</td>
                                        </tr>
                                    ) : MOCK_HISTORY_DATA.filter(h => {
                                        const matchSearch = h.employee.toLowerCase().includes(historySearch.toLowerCase()) || 
                                                           h.type.toLowerCase().includes(historySearch.toLowerCase());
                                        const matchYear = historyYear === 'All Years' || h.startDate.startsWith(historyYear);
                                        const matchType = historyType === 'All Types' || h.type === historyType;
                                        return matchSearch && matchYear && matchType;
                                    }).map((h, i) => (
                                        <tr key={h.id || i}>
                                            <td className="clickable-name" onClick={() => setSelectedHistoryItem({ 
                                                ...h, 
                                                allRecords: MOCK_HISTORY_DATA.filter(rec => rec.employee === h.employee) 
                                            })}>{h.employee}</td>
                                            <td>
                                                <span className={`badge ${getTypeBadgeClass(h.type)}`}>{h.type}</span>
                                            </td>
                                            <td>{h.startDate}</td>
                                            <td>{h.endDate}</td>
                                            <td className="font-bold">{h.days}</td>
                                            <td className="reason-cell">{h.reason}</td>
                                            <td>
                                                <span className={`badge status-${h.status.toLowerCase()}`}>{h.status}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Detailed View for History Items - Employee Profile */}
                {activeTab === 'history' && selectedHistoryItem && (
                    <div className="req-detail-overlay fade-in">
                        <button className="req-detail-back" onClick={() => setSelectedHistoryItem(null)}>
                            ← Back to History List
                        </button>

                        <div className="req-detail-card history-profile-card">
                            <div className="req-detail-header">
                                <div className="req-detail-avatar">
                                    {selectedHistoryItem.employee ? selectedHistoryItem.employee.split(' ').map(n => n[0]).join('').slice(0, 2) : '??'}
                                </div>
                                <div className="req-detail-identity">
                                    <h3>{selectedHistoryItem.employee}</h3>
                                    <span>Employee Leave Profile</span>
                                </div>
                            </div>

                            <div className="history-allowance-section mt-4">
                                <h4 className="section-title-premium">Current Leave Allowances</h4>
                                <div className="allowance-grid-premium">
                                    {selectedHistoryItem.allowance ? [
                                        { label: 'Annual Leave', key: 'annual', color: '#3b82f6' },
                                        { label: 'Sick Leave', key: 'sick', color: '#10b981' },
                                        { label: 'Personal Leave', key: 'personal', color: '#f59e0b' }
                                    ].map(item => {
                                        const data = selectedHistoryItem.allowance[item.key] || { total: 0, used: 0 };
                                        return (
                                            <div key={item.key} className="allowance-item-premium">
                                                <div className="allowance-info">
                                                    <span className="allowance-label">{item.label}</span>
                                                    <span className="allowance-val">{data.total - data.used} / {data.total} Left</span>
                                                </div>
                                                <div className="allowance-progress-bg">
                                                    <div className="allowance-progress-bar" style={{ width: `${data.total > 0 ? (data.used / data.total) * 100 : 0}%`, backgroundColor: item.color }}></div>
                                                </div>
                                            </div>
                                        );
                                    }) : <p className="text-muted">No allowance data available.</p>}
                                </div>
                            </div>
                        </div>

                        <div className="req-detail-card">
                            <h4 className="section-title-premium">Complete Leave History</h4>
                            <div className="history-mini-table-wrapper mt-3">
                                <table className="mini-data-table">
                                    <thead>
                                        <tr>
                                            <th>Type</th>
                                            <th>Duration</th>
                                            <th>Dates</th>
                                            <th>Reason</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {(selectedHistoryItem.allRecords || []).map((rec, idx) => (
                                            <tr key={idx}>
                                                <td><span className={`badge ${getTypeBadgeClass(rec.type)}`}>{rec.type}</span></td>
                                                <td className="font-bold">{rec.days} days</td>
                                                <td>{rec.startDate} to {rec.endDate}</td>
                                                <td className="reason-text-sm">{rec.reason}</td>
                                                <td><span className={`badge status-${(rec.status || 'Pending').toLowerCase()}`}>{rec.status}</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LeaveManagement;
