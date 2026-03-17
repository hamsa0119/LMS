import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, FileText, Clock, CheckCircle, Plus, Eye, BarChart2, ChevronLeft, ChevronRight } from 'lucide-react';
import { HOLIDAYS } from '../data/holidays';
import { LEAVE_REQUESTS } from '../data/leaveData';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const [currentDate, setCurrentDate] = useState(new Date());

    const stats = [
        { title: 'Total Employees', value: '156', icon: <Users size={20} />, color: 'blue' },
        { title: 'Leave Requests', value: '23', icon: <FileText size={20} />, color: 'blue-alt' },
        { title: 'Pending Approvals', value: '8', icon: <Clock size={20} />, color: 'orange' },
        { title: 'Active Leaves', value: '12', icon: <CheckCircle size={20} />, color: 'green' },
    ];

    // Calendar Helper Functions
    const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const isDateInLeave = (day, month, year) => {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return LEAVE_REQUESTS.some(req => {
            if (req.status === 'Rejected') return false;
            return dateStr >= req.startDate && dateStr <= req.endDate;
        });
    };

    const renderCalendar = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);
        const today = new Date();
        const days = [];

        // Padding for first day of month
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const holiday = HOLIDAYS[dateStr];
            const isToday = today.getDate() === d &&
                today.getMonth() === month &&
                today.getFullYear() === year;
            const hasLeave = isDateInLeave(d, month, year);
            
            days.push(
                <div 
                    key={d} 
                    className={`calendar-day ${isToday ? 'today' : ''} ${hasLeave ? 'leave-applied' : ''} ${holiday ? `holiday-${holiday.type}` : ''}`}
                    title={holiday ? `${holiday.name} (${holiday.type.toUpperCase()})` : (hasLeave ? 'Leave Applied' : '')}
                >
                    {d}
                </div>
            );
        }

        return days;
    };

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];

    return (
        <div className="dashboard-container fade-in">
            <div className="welcome-banner">
                <div className="banner-content">
                    <h1>Welcome back, Admin User!</h1>
                    <p>Manage your organization efficiently.</p>
                </div>
                <div className="banner-badge">ADMIN</div>
            </div>

            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <div className="stat-card-header">
                            <h3>{stat.title}</h3>
                            <div className={`stat-icon-wrapper color-${stat.color}`}>
                                {stat.icon}
                            </div>
                        </div>
                        <p className="stat-value">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="quick-actions-bar card">
                <h3>Quick Actions</h3>
                <div className="actions-row">
                    <button className="btn-action-primary" onClick={() => navigate('/leave/apply')}>
                        <Plus size={18} /> Apply Leave
                    </button>
                    <button className="btn-action-dark" onClick={() => navigate('/employees')}>
                        <Users size={18} /> Manage Employees
                    </button>
                    <button className="btn-action-info" onClick={() => navigate('/reports')}>
                        <BarChart2 size={18} /> View Reports
                    </button>
                </div>
            </div>

            <div className="dashboard-bottom-grid">
                <div className="recent-section card">
                    <div className="section-header">
                        <h3>Recent Leave Requests</h3>
                        <button className="view-all-link" onClick={() => navigate('/leave/requests')}>
                            <Eye size={16} /> View All
                        </button>
                    </div>
                    <div className="recent-list">
                        {[
                            { name: 'Sarah Johnson', type: 'Annual Leave', dates: 'Dec 20-24, 2024', status: 'Pending' },
                            { name: 'Michael Chen', type: 'Sick Leave', dates: 'Dec 18-19, 2024', status: 'Approved' },
                            { name: 'Emily Davis', type: 'Personal Leave', dates: 'Dec 22-23, 2024', status: 'Pending' },
                            { name: 'James Wilson', type: 'Annual Leave', dates: 'Dec 27-31, 2024', status: 'Approved' },
                            { name: 'Lisa Anderson', type: 'Sick Leave', dates: 'Dec 19, 2024', status: 'Rejected' }
                        ].map((req, i) => (
                            <div key={i} className="recent-list-item">
                                <div className="item-main">
                                    <span className="name">{req.name}</span>
                                    <span className="metadata">{req.type} • {req.dates}</span>
                                </div>
                                <span className={`pill status-${req.status.toLowerCase()}`}>{req.status}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="calendar-section card">
                    <div className="calendar-header">
                        <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
                        <div className="calendar-nav">
                            <button onClick={prevMonth}><ChevronLeft size={18} /></button>
                            <button onClick={nextMonth}><ChevronRight size={18} /></button>
                        </div>
                    </div>
                    <div className="calendar-grid">
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                            <div key={day} className="weekday">{day}</div>
                        ))}
                        {renderCalendar()}
                    </div>
                    <div className="calendar-legend-mini">
                        <div className="legend-item">
                            <span className="legend-dot gov"></span>
                            <span>Gov</span>
                        </div>
                        <div className="legend-item">
                            <span className="legend-dot common"></span>
                            <span>Common</span>
                        </div>
                        <div className="legend-item">
                            <span className="legend-dot company"></span>
                            <span>Company</span>
                        </div>
                        <div className="legend-item">
                            <span className="legend-dot leave"></span>
                            <span>Leave</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
