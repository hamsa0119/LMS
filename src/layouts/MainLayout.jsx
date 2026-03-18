import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    Calendar,
    FileText,
    History,
    Building2,
    Users2,
    Award,
    Shield,
    FileCheck,
    Clock,
    Mail,
    Bell,
    BarChart2,
    Layers,
    LogOut,
    ChevronDown,
    Menu,
    ChevronLeft,
    Settings,
    BookOpen,
    Briefcase
} from 'lucide-react';
import './Layout.css';

const MainLayout = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [openSubMenus, setOpenSubMenus] = useState({});
    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    // Close dropdowns when clicking outside could be implemented globally,
    // but for simplicity we rely on targeted toggle buttons.
    const toggleSubMenu = (key) => {
        setOpenSubMenus(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const mainItems = [
        { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
        {
            key: 'user',
            label: 'User',
            path: '/employees',
            icon: <Users size={18} />,
            subMenu: [
                {
                    key: 'staff',
                    label: 'Staff',
                    path: '/employees?type=Staff',
                    subMenu: [
                        { path: '/employees?type=Staff&sub=Permanent Staff', label: 'Permanent Staff' },
                        { path: '/employees?type=Staff&sub=Temporary Staff', label: 'Temporary Staff' },
                        { path: '/employees?type=Staff&sub=Domestic Staff', label: 'Domestic Staff' },
                        { path: '/employees?type=Staff&sub=Supervisor', label: 'Supervisor' },
                    ]
                },
                {
                    key: 'trainees',
                    label: 'Trainees',
                    path: '/employees?type=Trainees',
                    subMenu: [
                        { path: '/employees?type=Trainees&sub=Trainee', label: 'Trainee' },
                        { path: '/employees?type=Trainees&sub=Internship', label: 'Internship' },
                    ]
                }
            ]
        },
    ];

    const leaveManagementItems = [
        { path: '/leave/apply', label: 'Apply Leave', icon: <Calendar size={18} /> },
        { path: '/leave/requests', label: 'Leave Requests', icon: <FileCheck size={18} /> },
        { path: '/leave/history', label: 'Leave History', icon: <History size={18} /> },
    ];

    const configurationItems = [
        { path: '/configuration/company', label: 'Company Details', icon: <Building2 size={18} /> },
        { path: '/configuration/departments', label: 'Departments', icon: <Users2 size={18} /> },
        { path: '/configuration/designations', label: 'Designations', icon: <Award size={18} /> },
        { path: '/configuration/staff-management', label: 'Staff Management', icon: <Briefcase size={18} /> },
        { path: '/configuration/roles', label: 'Roles & Privileges', icon: <Shield size={18} /> },
        { path: '/configuration/user-privilege', label: 'User Privilege', icon: <Shield size={18} /> },
        { path: '/configuration/leave-types', label: 'Leave Types', icon: <Layers size={18} /> },
        { path: '/configuration/policy-mgmt', label: 'Policy Management', icon: <FileText size={18} /> },
        { path: '/configuration/leave-policy-mgmt', label: 'Leave Policy Management', icon: <BookOpen size={18} /> },
        { path: '/configuration/email', label: 'Email Config', icon: <Mail size={18} /> },
    ];

    const reportsItem = { path: '/reports', label: 'Reports', icon: <BarChart2 size={18} /> };

    const renderNavLink = (item) => {
        if (item.path && !item.subMenu) {
            const isConfig = item.path.startsWith('/configuration');
            return (
                <li key={item.path}>
                    <Link to={item.path} className={`nav-link ${location.pathname === item.path ? (isConfig ? 'active-config' : 'active') : ''}`}>
                        {item.icon}
                        {sidebarOpen && <span>{item.label}</span>}
                    </Link>
                </li>
            );
        }

        const isOpen = openSubMenus[item.key];
        const isActive = item.path && (
            (item.path.includes('?') ? (location.pathname + location.search).includes(item.path) : location.pathname === item.path)
        );

        return (
            <li key={item.key} className="nav-item-dropdown">
                <div className="flex-between">
                    <Link
                        to={item.path || '#'}
                        className={`nav-link flex-1 ${isActive ? 'active' : ''} ${isOpen ? 'dropdown-open' : ''}`}
                        onClick={(e) => {
                            if (!item.path) e.preventDefault();
                            if (!isOpen) toggleSubMenu(item.key);
                        }}
                    >
                        {item.icon}
                        {sidebarOpen && <span>{item.label}</span>}
                    </Link>
                    {sidebarOpen && item.subMenu && (
                        <button
                            className="dropdown-toggle-btn"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleSubMenu(item.key);
                            }}
                        >
                            <ChevronDown size={14} className={`dropdown-arrow ${isOpen ? 'rotated' : ''}`} />
                        </button>
                    )}
                </div>
                {isOpen && sidebarOpen && item.subMenu && (
                    <ul className="sub-menu">
                        {item.subMenu.map(subItem => {
                            if (subItem.subMenu) {
                                const isSubOpen = openSubMenus[subItem.key];
                                const isSubActive = subItem.path && (
                                    (subItem.path.includes('?') ? (location.pathname + location.search).includes(subItem.path) : location.pathname === subItem.path)
                                );
                                return (
                                    <li key={subItem.key} className="nav-item-sub-dropdown">
                                        <div className="flex-between">
                                            <Link
                                                to={subItem.path || '#'}
                                                className={`nav-link sub-nav-link flex-1 ${isSubActive ? 'active' : ''}`}
                                                onClick={(e) => {
                                                    if (!subItem.path) e.preventDefault();
                                                    if (!isSubOpen) toggleSubMenu(subItem.key);
                                                }}
                                            >
                                                <span>{subItem.label}</span>
                                            </Link>
                                            <button
                                                className="dropdown-toggle-btn"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    toggleSubMenu(subItem.key);
                                                }}
                                            >
                                                <ChevronDown size={12} className={`dropdown-arrow ${isSubOpen ? 'rotated' : ''}`} />
                                            </button>
                                        </div>
                                        {isSubOpen && (
                                            <ul className="sub-menu nested">
                                                {subItem.subMenu.map(nestedItem => (
                                                    <li key={nestedItem.path}>
                                                        <Link
                                                            to={nestedItem.path}
                                                            className={`nav-link nested-nav-link ${(location.pathname + location.search).includes(nestedItem.path) ? 'active' : ''}`}
                                                        >
                                                            {nestedItem.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                );
                            }
                            return (
                                <li key={subItem.path}>
                                    <Link
                                        to={subItem.path}
                                        className={`nav-link sub-nav-link ${(location.pathname + location.search).includes(subItem.path) ? 'active' : ''}`}
                                    >
                                        {subItem.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </li>
        );
    };

    const handleLogout = () => {
        logout();
    };

    return (
        <div className="app-container">
            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <div className="brand-logo">LM</div>
                    {sidebarOpen && <span className="brand-title">LeaveManagement</span>}
                </div>

                <nav className="sidebar-nav">
                    <ul>
                        {mainItems.filter(item => item.path === '/').map(item => renderNavLink(item))}

                        {/* Admin-only main items */}
                        {user?.role === 'Admin' && mainItems.filter(item => item.path !== '/').map(item => renderNavLink(item))}

                        <div className="nav-heading">{sidebarOpen ? 'LEAVE MANAGEMENT' : '...'}</div>
                        {leaveManagementItems
                            .filter(item => !(user?.role === 'Admin' && item.path === '/leave/apply'))
                            .map(item => (
                                <li key={item.path}>
                                    <Link to={item.path} className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}>
                                        {item.icon}
                                        {sidebarOpen && <span>{item.label}</span>}
                                    </Link>
                                </li>
                            ))}

                        {user?.role === 'Admin' && (
                            <>
                                <div className="nav-heading">{sidebarOpen ? 'CONFIGURATION' : '...'}</div>
                                {configurationItems.map(item => (
                                    <li key={item.path}>
                                        <Link to={item.path} className={`nav-link ${location.pathname === item.path ? 'active-config' : ''}`}>
                                            {item.icon}
                                            {sidebarOpen && <span>{item.label}</span>}
                                        </Link>
                                    </li>
                                ))}

                                {renderNavLink(reportsItem)}
                            </>
                        )}
                    </ul>
                </nav>

                <div className="sidebar-footer">
                    <button className="logout-btn" onClick={handleLogout}>
                        <LogOut size={18} />
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="main-wrapper">
                <header className="top-header">
                    <div className="header-left">
                        <button className="mobile-menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
                            <Menu size={24} color="#64748b" />
                        </button>
                        <div className="system-logo">L</div>
                        <div className="header-titles">
                            <span className="main-title">Leave Management</span>
                            <span className="sub-title">System</span>
                        </div>
                    </div>

                    <div className="header-right">
                        {/* Invisible Fullscreen Overlay for Dropdown click-away */}
                        {(notificationsOpen || profileOpen) && (
                            <div
                                className="dropdown-overlay"
                                onClick={() => {
                                    setNotificationsOpen(false);
                                    setProfileOpen(false);
                                }}
                            ></div>
                        )}

                        <div className="notification-container">
                            <button
                                className="icon-btn notification-btn"
                                onClick={() => {
                                    setNotificationsOpen(!notificationsOpen);
                                    setProfileOpen(false);
                                }}
                            >
                                <Bell size={20} />
                                <span className="notification-dot"></span>
                            </button>

                            {notificationsOpen && (
                                <div className="dropdown-menu notification-dropdown fade-in">
                                    <div className="dropdown-header">
                                        <h3>Notifications</h3>
                                    </div>
                                    <div className="dropdown-content">
                                        <div className="notification-item">
                                            <p className="notif-text">Leaves approved for Sarah Johnson.</p>
                                            <span className="notif-time">2 mins ago</span>
                                        </div>
                                        <div className="notification-item">
                                            <p className="notif-text">System update scheduled for 10 PM.</p>
                                            <span className="notif-time">1 hour ago</span>
                                        </div>
                                    </div>
                                    <div className="dropdown-footer">
                                        <button className="view-all-btn">View All</button>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="user-profile-container">
                            <div
                                className="user-profile cursor-pointer"
                                onClick={() => {
                                    setProfileOpen(!profileOpen);
                                    setNotificationsOpen(false);
                                }}
                            >
                                <div className="avatar avatar-user">
                                    {user?.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'AU'}
                                </div>
                                <div className="user-info">
                                    <span className="user-name">{user?.name || 'Admin User'}</span>
                                    <span className="role-badge">{user?.role?.toLowerCase() || 'admin'}</span>
                                </div>
                            </div>

                            {profileOpen && (
                                <div className="dropdown-menu profile-dropdown fade-in">
                                    <div className="profile-header">
                                        <div className="profile-header-info">
                                            <h3>{user?.name || 'Admin User'}</h3>
                                            <p>{user?.email || 'admin@company.com'}</p>
                                            <div className="profile-badges">
                                                <span className="badge-primary">{user?.role?.toUpperCase() || 'ADMIN'}</span>
                                                <span className="badge-secondary">Management</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="profile-links">
                                        <a href="#settings">Profile Settings</a>
                                        <a href="#preferences">Preferences</a>
                                        <a href="#help">Help & Support</a>
                                    </div>
                                    <div className="profile-footer">
                                        <button className="sign-out-btn" onClick={handleLogout}>
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                <main className="main-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
