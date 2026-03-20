import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { Search, Plus, Filter, Edit2, Trash2, X, ChevronRight, ChevronDown } from 'lucide-react';
import { INITIAL_EMPLOYEES } from '../data/employeeData';
import './EmployeeManagement.css';

const EmployeeManagement = () => {
    const location = useLocation();
    const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);


    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentEmployee, setCurrentEmployee] = useState(null);
    const [filters, setFilters] = useState({
        department: 'all',
        role: 'all',
        status: 'all',
        userType: '',
        subType: ''
    });

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const type = params.get('type');
        const sub = params.get('sub');
        setFilters(prev => ({ ...prev, userType: type || '', subType: sub || '' }));
    }, [location.search]);

    const userTypeOptions = {
        'Staff': ['Permanent Staff', 'Temporary Staff', 'Domestic Staff', 'Supervisor'],
        'Trainees': ['Trainee', 'Internship']
    };

    const handleOpenModal = (defaults = null) => {
        const baseEmployee = {
            id: '', name: '', email: '', department: '', designation: '', company: 'SCIG', role: 'User',
            userType: 'Staff', subType: 'Permanent Staff', privileges: '', policy: '', status: 'Active',
            assignment: 'System Assign'
        };

        if (defaults && !defaults.id) {
            setCurrentEmployee({ ...baseEmployee, ...defaults });
        } else if (defaults && defaults.id) {
            setCurrentEmployee(defaults);
        } else {
            setCurrentEmployee(baseEmployee);
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setCurrentEmployee(null);
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (currentEmployee.id && employees.find(emp => emp.id === currentEmployee.id)) {
            setEmployees(employees.map(emp => emp.id === currentEmployee.id ? currentEmployee : emp));
        } else {
            const newId = currentEmployee.id || `EMP${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
            setEmployees([...employees, { ...currentEmployee, id: newId }]);
        }
        handleCloseModal();
    };

    const handleDelete = (id) => {
        setEmployees(employees.filter(emp => emp.id !== id));
    };

    const handleUserTypeChange = (e) => {
        const type = e.target.value;
        setCurrentEmployee({
            ...currentEmployee,
            userType: type,
            subType: userTypeOptions[type][0]
        });
    };

    const filteredEmployees = employees.filter(emp => {
        const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = filters.department === 'all' || emp.department === filters.department;
        const matchesRole = filters.role === 'all' || emp.designation === filters.role;
        const matchesStatus = filters.status === 'all' || emp.status === filters.status;
        const matchesType = !filters.userType || emp.userType === filters.userType;
        const matchesSub = !filters.subType || emp.subType === filters.subType;
        return matchesSearch && matchesDept && matchesRole && matchesStatus && matchesType && matchesSub;
    });

    const getPageTitle = () => {
        if (filters.subType) return filters.subType;
        if (filters.userType) return `${filters.userType} Members`;
        return 'User Management';
    };

    const getEntityName = () => {
        if (filters.subType) {
            if (filters.subType.endsWith('s')) return filters.subType.slice(0, -1);
            return filters.subType;
        }
        if (filters.userType) {
            if (filters.userType.endsWith('s')) return filters.userType.slice(0, -1);
            return filters.userType;
        }
        return 'User';
    };

    const getPageDescription = () => {
        if (filters.subType) return `List of all users categorized as ${filters.subType}.`;
        if (filters.userType) return `Overview of all users in the ${filters.userType} category.`;
        return "Manage your organization's users";
    };

    const isEditing = currentEmployee?.id && employees.some(emp => emp.id === currentEmployee.id);

    return (
        <div className="page-container fade-in">
            <div className="page-header flex-between">
                <div>
                    <h1>{getPageTitle()}</h1>
                    <p>{getPageDescription()}</p>
                </div>
                <button className="btn-action-primary-main" onClick={() => handleOpenModal({
                    userType: filters.userType || 'Staff',
                    subType: filters.subType || (filters.userType === 'Trainees' ? 'Trainee' : 'Permanent Staff')
                })}>
                    <Plus size={18} /> Add {getEntityName()}
                </button>
            </div>

            <div className="card list-card">
                <div className="list-controls-bar">
                    <div className="filter-group">
                        <div className="dropdown-filter">
                            <span className="filter-icon"><Filter size={14} /></span>
                            <select value={filters.department} onChange={(e) => setFilters({ ...filters, department: e.target.value })}>
                                <option value="all">All Departments</option>
                                <option value="Engineering">Engineering</option>
                                <option value="Marketing">Marketing</option>
                                <option value="HR">HR</option>
                                <option value="Sales">Sales</option>
                            </select>
                        </div>
                        <div className="dropdown-filter">
                            <select value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
                                <option value="all">All Roles</option>
                                <option value="Manager">Manager</option>
                                <option value="Employee">Employee</option>
                            </select>
                        </div>
                        <div className="dropdown-filter">
                            <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
                                <option value="all">All Status</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                    <div className="search-box-premium">
                        <Search size={18} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="table-wrapper">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>User ID</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEmployees.map(emp => (
                                <tr key={emp.id}>
                                    <td className="font-semibold">{emp.name}</td>
                                    <td className="text-secondary">{emp.id}</td>
                                    <td className="text-secondary">{emp.email}</td>
                                    <td>{emp.department}</td>
                                    <td>{emp.designation}</td>
                                    <td>
                                        <span className={`pill-badge status-${emp.status?.toLowerCase()}`}>
                                            {emp.status}
                                        </span>
                                    </td>
                                    <td className="text-right">
                                        <div className="action-buttons">
                                            <button className="icon-btn-action edit-btn" onClick={() => handleOpenModal(emp)}>
                                                <Edit2 size={16} />
                                            </button>
                                            <button className="icon-btn-action delete-btn" onClick={() => handleDelete(emp.id)}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && createPortal(
                <div className="modal-overlay">
                    <div className="modal-content-premium">
                        <div className="modal-header-premium">
                            <div className="header-text">
                                <h2>{isEditing ? 'Edit' : 'Add New'} {getEntityName()}</h2>
                                <p>Please fill in the details below</p>
                            </div>
                            <button className="close-btn-premium" onClick={handleCloseModal}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSave} className="modal-form-premium">
                            <div className="form-scroll-area">
                                <div className="form-row-two">
                                    <div className="form-group-premium">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            value={currentEmployee.name || ''}
                                            onChange={e => setCurrentEmployee({ ...currentEmployee, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-group-premium">
                                        <label>User ID</label>
                                        <input
                                            type="text"
                                            placeholder="USR006"
                                            value={currentEmployee.id || ''}
                                            onChange={e => setCurrentEmployee({ ...currentEmployee, id: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group-premium full-width">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        placeholder="john.doe@company.com"
                                        value={currentEmployee.email || ''}
                                        onChange={e => setCurrentEmployee({ ...currentEmployee, email: e.target.value })}
                                        required
                                    />
                                </div>

                                {!filters.subType && (
                                <div className="form-row-two">
                                    <div className="form-group-premium">
                                        <label>Staff Type</label>
                                        <div className="select-wrapper-premium">
                                            <select value={currentEmployee.userType || 'Staff'} onChange={handleUserTypeChange} required>
                                                {Object.keys(userTypeOptions).map(type => (
                                                    <option key={type} value={type}>{type}</option>
                                                ))}
                                            </select>
                                            <ChevronDown size={18} className="select-icon-right" />
                                        </div>
                                    </div>
                                    <div className="form-group-premium">
                                        <label>Sub Type</label>
                                        <div className="select-wrapper-premium">
                                            <select value={currentEmployee.subType || ''} onChange={e => setCurrentEmployee({ ...currentEmployee, subType: e.target.value })} required>
                                                {userTypeOptions[currentEmployee.userType]?.map(sub => (
                                                    <option key={sub} value={sub}>{sub}</option>
                                                ))}
                                            </select>
                                            <ChevronDown size={18} className="select-icon-right" />
                                        </div>
                                    </div>
                                </div>
                                )}

                                <div className="form-row-two">
                                    <div className="form-group-premium">
                                        <label>Company</label>
                                        <input
                                            type="text"
                                            placeholder="Enter company"
                                            value={currentEmployee.company || ''}
                                            onChange={e => setCurrentEmployee({ ...currentEmployee, company: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group-premium">
                                        <label>Department</label>
                                        <div className="select-wrapper-premium">
                                            <select value={currentEmployee.department || ''} onChange={e => setCurrentEmployee({ ...currentEmployee, department: e.target.value })} required>
                                                <option value="">Select department</option>
                                                <option value="Engineering">Engineering</option>
                                                <option value="Marketing">Marketing</option>
                                                <option value="HR">HR</option>
                                                <option value="Sales">Sales</option>
                                            </select>
                                            <ChevronDown size={18} className="select-icon-right" />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-row-two">
                                    <div className="form-group-premium">
                                        <label>Designation</label>
                                        <div className="select-wrapper-premium">
                                            <select value={currentEmployee.designation || ''} onChange={e => setCurrentEmployee({ ...currentEmployee, designation: e.target.value })} required>
                                                <option value="">Select designation</option>
                                                <option value="Manager">Manager</option>
                                                <option value="Employee">Employee</option>
                                            </select>
                                            <ChevronDown size={18} className="select-icon-right" />
                                        </div>
                                    </div>
                                    <div className="form-group-premium">
                                        <label>Join Date</label>
                                        <input
                                            type="date"
                                            value={currentEmployee.joinDate || ''}
                                            onChange={e => setCurrentEmployee({ ...currentEmployee, joinDate: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group-premium full-width">
                                    <label>Role / Permissions</label>
                                    <div className="select-wrapper-premium">
                                        <select value={currentEmployee.role || 'Employee'} onChange={e => setCurrentEmployee({ ...currentEmployee, role: e.target.value })} required>
                                            <option value="Employee">Standard Employee</option>
                                            <option value="Manager">Managerial Access</option>
                                            <option value="Admin">System Administrator</option>
                                        </select>
                                        <ChevronDown size={18} className="select-icon-right" />
                                    </div>
                                </div>

                                 <div className="form-group-premium full-width">
                                    <label>Assign</label>
                                    <div className="select-wrapper-premium">
                                        <select value={currentEmployee.assignment || 'Select Assignment'} onChange={e => setCurrentEmployee({ ...currentEmployee, assignment: e.target.value })}>
                                            <option value="Select Assignment">Select Assignment</option>
                                            {employees.map(emp => (
                                                <option key={emp.id} value={emp.name}>{emp.name}</option>
                                            ))}
                                        </select>
                                        <ChevronDown size={18} className="select-icon-right" />
                                    </div>
                                </div>

                                <div className="form-group-premium full-width">
                                    <label>Status</label>
                                    <div className="select-wrapper-premium">
                                        <select value={currentEmployee.status || 'Active'} onChange={e => setCurrentEmployee({ ...currentEmployee, status: e.target.value })}>
                                            <option value="Active">Active</option>
                                            <option value="Inactive">Inactive</option>
                                        </select>
                                        <ChevronDown size={18} className="select-icon-right" />
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer-premium">
                                <button type="button" className="btn-cancel-premium" onClick={handleCloseModal}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-save-premium">
                                    {isEditing ? 'Update User' : 'Register User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

export default EmployeeManagement;
