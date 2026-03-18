import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
    Building2, Users as UsersIcon, Award, Shield,
    FileText, Mail, Bell, Plus, Search, ArrowLeft,
    MoreVertical, Edit2, Trash2, X, Briefcase, Layers, List, Settings, Save, Clock, Check
} from 'lucide-react';
import { useStaff } from '../context/StaffContext';
import { INITIAL_EMPLOYEES } from '../data/employeeData';
import './Configuration.css';

const Configuration = () => {
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('company');
    const [showModal, setShowModal] = useState(false);
    const [modalData, setModalData] = useState(null);
    const [formFields, setFormFields] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [policyLevelFilter, setPolicyLevelFilter] = useState('Company');
    const [selectedLogoFile, setSelectedLogoFile] = useState(null);
    const [formColor, setFormColor] = useState('#3b82f6');
    const [colorHSV, setColorHSV] = useState({ h: 220, s: 76, v: 96 });
    const [showColorPicker, setShowColorPicker] = useState(false);

    // Mock Data State
    const [companies, setCompanies] = useState([
        { id: 1, name: 'SGIC (Pvt) Ltd', code: 'SGIC', logo: 'S', departments: 4, status: 'Active', address: '123 Main St, Colombo' },
        { id: 2, name: 'OceanView Systems', code: 'OVS', logo: 'O', departments: 2, status: 'Active', address: '456 Sea View, Galle' },
    ]);

    const [departments, setDepartments] = useState([
        { id: 1, name: 'Engineering', code: 'ENG', company: 'SGIC (Pvt) Ltd', head: 'John Doe', status: 'Active' },
        { id: 2, name: 'Human Resources', code: 'HR', company: 'SGIC (Pvt) Ltd', head: 'Jane Smith', status: 'Active' },
        { id: 3, name: 'Marketing', code: 'MKT', company: 'OceanView Systems', head: 'Mike Ross', status: 'Active' },
    ]);

    const [designations, setDesignations] = useState([
        { id: 1, name: 'Software Engineer', code: 'SE', department: 'Engineering', level: 'L2', status: 'Active' },
        { id: 2, name: 'Senior Developer', code: 'SRD', department: 'Engineering', level: 'L4', status: 'Active' },
    ]);

    const [staffManagement, setStaffManagement] = useState([
        { id: 1, name: 'Permanent Staff', type: 'Staff', status: 'Active', assignment: 'Designation' },
        { id: 2, name: 'Contract Staff', type: 'Staff', status: 'Active', assignment: 'Department' },
        { id: 3, name: 'Junior Staff', type: 'Sub Staff', status: 'Active', assignment: 'Individual' }
    ]);

    const [roles, setRoles] = useState([
        { id: 1, name: 'Admin', code: 'ADM', users: 2, permissions: 'Full System Access', status: 'Active' },
        { id: 2, name: 'Manager', code: 'MGR', users: 8, permissions: 'Approval & Reports', status: 'Active' },
        { id: 3, name: 'Employee', code: 'EMP', users: 45, permissions: 'Leave Application', status: 'Active' },
        { id: 4, name: 'Supervisor', code: 'SUP', users: 0, permissions: 'Team Approval', status: 'Active' }
    ]);

    // Policy Templates (Rule Definitions)
    const [policyTemplates, setPolicyTemplates] = useState([
        {
            id: 1, name: 'Standard Full-Time Policy',
            annual: 20, sick: 10, maxLeaveDays: 30,
            accrual: true, accrualRules: 'Monthly', carryForward: true, maxCarry: 5,
            expiry: 'Dec 31', eligibility: 'Permanent', advanceLeave: true, status: 'Active'
        },
        {
            id: 2, name: 'Trainee/Probation Policy',
            annual: 5, sick: 5, maxLeaveDays: 10,
            accrual: false, accrualRules: 'N/A', carryForward: false, maxCarry: 0,
            expiry: 'Year End', eligibility: 'Trainees', advanceLeave: false, status: 'Active'
        },
        {
            id: 3, name: 'Executive Management Policy',
            annual: 25, sick: 15, maxLeaveDays: 45,
            accrual: true, accrualRules: 'Quarterly', carryForward: true, maxCarry: 10,
            expiry: 'Dec 31', eligibility: 'Permanent', advanceLeave: true, status: 'Active'
        }
    ]);

    // Policy Assignments (Level-based mapping)
    const [policyAssignments, setPolicyAssignments] = useState([
        { id: 1, templateId: 1, level: 'Company', scope: 'SGIC (Pvt) Ltd', status: 'Active' },
        { id: 2, templateId: 1, level: 'Department', scope: 'Engineering', status: 'Active' },
        { id: 3, templateId: 2, level: 'Role', scope: 'Trainees', status: 'Active' },
        { id: 4, templateId: 3, level: 'Individual', scope: 'John Doe (EMP045)', status: 'Active' },
    ]);

    const [leaveTypes, setLeaveTypes] = useState([
        { id: 1, name: 'Annual Leave', code: 'AL', days: 14, color: '#3b82f6', status: 'Active' },
        { id: 2, name: 'Sick Leave', code: 'SL', days: 7, color: '#ef4444', status: 'Active' },
        { id: 3, name: 'Casual Leave', code: 'CL', days: 7, color: '#10b981', status: 'Active' },
        { id: 4, name: 'Maternity Leave', code: 'ML', days: 84, color: '#f59e0b', status: 'Active' },
        { id: 5, name: 'Lieu Leave', code: 'LL', days: 5, color: '#dc2626', status: 'Active' },
        { id: 6, name: 'No Pay Leave', code: 'NPL', days: 0, color: '#6b7280', status: 'Active' },
        { id: 7, name: 'Paternity Leave', code: 'PL', days: 7, color: '#8b5cf6', status: 'Active' },
    ]);

    const [isPolicyFormOpen, setIsPolicyFormOpen] = useState(false);
    const [selectedPolicyTypeId, setSelectedPolicyTypeId] = useState(1);
    const [policySettings, setPolicySettings] = useState({
        1: { yearlyDays: 20, earlyDays: 5, carryForward: true, cfLimit: 5, maxPerMonth: 3, paid: true, approvalLevel: 'Manager', medicalProof: false, medicalAfter: 0, eligibilityDays: 90, applicableLevel: 'All', status: 'Active' },
        2: { yearlyDays: 10, earlyDays: 0, carryForward: false, cfLimit: 0, maxPerMonth: 2, paid: true, approvalLevel: 'HR', medicalProof: true, medicalAfter: 3, eligibilityDays: 0, applicableLevel: 'All', status: 'Active' },
        3: { yearlyDays: 6, earlyDays: 0, carryForward: false, cfLimit: 0, maxPerMonth: 1, paid: true, approvalLevel: 'Manager', medicalProof: false, medicalAfter: 0, eligibilityDays: 30, applicableLevel: 'All', status: 'Active' },
        4: { yearlyDays: 84, earlyDays: 0, carryForward: false, cfLimit: 0, maxPerMonth: 84, paid: true, approvalLevel: 'Director', medicalProof: true, medicalAfter: 1, eligibilityDays: 365, applicableLevel: 'All', status: 'Active' },
        5: { yearlyDays: 5, earlyDays: 0, carryForward: false, cfLimit: 0, maxPerMonth: 5, paid: true, approvalLevel: 'Manager', medicalProof: false, medicalAfter: 0, eligibilityDays: 0, applicableLevel: 'All', status: 'Active' },
        6: { yearlyDays: 0, earlyDays: 0, carryForward: false, cfLimit: 0, maxPerMonth: 0, paid: false, approvalLevel: 'Manager', medicalProof: false, medicalAfter: 0, eligibilityDays: 0, applicableLevel: 'All', status: 'Active' },
        7: { yearlyDays: 7, earlyDays: 0, carryForward: false, cfLimit: 0, maxPerMonth: 7, paid: true, approvalLevel: 'Manager', medicalProof: false, medicalAfter: 0, eligibilityDays: 180, applicableLevel: 'All', status: 'Active' },
    });

    const {
        staffLevels, staffSubLevels,
        addStaffLevel, updateStaffLevel, deleteStaffLevel,
        addStaffSubLevel, updateStaffSubLevel, deleteStaffSubLevel
    } = useStaff();

    const [emailTriggers, setEmailTriggers] = useState({
        submit: true,
        approval: true,
        rejection: true,
        cancellation: true
    });

    const [levelEmailConfigs, setLevelEmailConfigs] = useState([
        { id: 1, level: 'Company', personId: 'SGIC (Pvt) Ltd', toEmail: 'admin@sgic.com', ccEmail: 'hr@sgic.com', triggers: { submit: true, approve: true, reject: true, cancel: true } },
        { id: 2, level: 'Department', personId: 'Engineering', toEmail: 'eng-lead@sgic.com', ccEmail: '', triggers: { submit: true, approve: false, reject: false, cancel: false } },
    ]);
    const [formLevelEmail, setFormLevelEmail] = useState({ id: null, level: '', personId: '', toEmail: '', ccEmail: '', triggers: { submit: false, approve: false, reject: false, cancel: false } });
    const [isEditingLevelEmail, setIsEditingLevelEmail] = useState(false);

    const [smtpConfig, setSmtpConfig] = useState({
        smtpServer: 'smtp.gmail.com',
        smtpPort: '587',
        senderEmail: 'exam.sgic@gmail.com',
        displayName: 'Sammuel Gnanam IT Centre',
        username: 'exam.sgic@gmail.com',
        password: 'password123'
    });

    // Prevent background scroll when modal is open
    useEffect(() => {
        if (showModal) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [showModal]);

    // Sync state with URL path
    useEffect(() => {
        const path = location.pathname.split('/').pop();
        const validTabs = ['company', 'departments', 'designations', 'staff-management', 'roles', 'user-privilege', 'staff-levels', 'leave-types', 'policy-mgmt', 'leave-policy-mgmt', 'email'];
        if (validTabs.includes(path)) {
            setTimeout(() => {
                setActiveTab(path);
                setIsPolicyFormOpen(false);
                setShowModal(false);
                setModalData(null);
                setShowColorPicker(false);
            }, 0);
        }
    }, [location]);


    const PRIVILEGE_COLUMNS = [
        { key: 'viewEmployees', label: 'View Employees' },
        { key: 'addEmployees', label: 'Add Employees' },
        { key: 'editEmployees', label: 'Edit Employees' },
        { key: 'approveLeave', label: 'Approve Leave' },
        { key: 'applyLeave', label: 'Apply Leave' },
        { key: 'leaveRequest', label: 'Leave Request' },
        { key: 'viewReports', label: 'View Reports' },
        { key: 'manageSettings', label: 'Manage Settings' },
        { key: 'leaveHistory', label: 'Leave History' },
        { key: 'configuration', label: 'Configuration' }
    ];

    const [userPrivileges, setUserPrivileges] = useState({});

    // Color Utilities
    const hexToHSV = (hex) => {
        let r = parseInt(hex.slice(1, 3), 16) / 255;
        let g = parseInt(hex.slice(3, 5), 16) / 255;
        let b = parseInt(hex.slice(5, 7), 16) / 255;
        let max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, v = max;
        let d = max - min;
        s = max === 0 ? 0 : d / max;
        if (max === min) {
            h = 0;
        } else {
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        return { h: h * 360, s: s * 100, v: v * 100 };
    };

    const hsvToHex = (h, s, v) => {
        s /= 100; v /= 100;
        const i = Math.floor(h / 60);
        const f = h / 60 - i;
        const p = v * (1 - s);
        const q = v * (1 - f * s);
        const t = v * (1 - (1 - f) * s);
        let r, g, b;
        switch (i % 6) {
            case 0: r = v; g = t; b = p; break;
            case 1: r = q; g = v; b = p; break;
            case 2: r = p; g = v; b = t; break;
            case 3: r = p; g = q; b = v; break;
            case 4: r = t; g = p; b = v; break;
            case 5: r = v; g = p; b = q; break;
        }
        const toHex = x => Math.round(x * 255).toString(16).padStart(2, '0');
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    };

    const handlePaletteClick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const y = Math.max(0, Math.min(100, (1 - (e.clientY - rect.top) / rect.height) * 100));
        const newHSV = { ...colorHSV, s: x, v: y };
        setColorHSV(newHSV);
        setFormColor(hsvToHex(newHSV.h, newHSV.s, newHSV.v));
    };

    const handleHueClick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const newHSV = { ...colorHSV, h: (x / 100) * 360 };
        setColorHSV(newHSV);
        setFormColor(hsvToHex(newHSV.h, newHSV.s, newHSV.v));
    };

    const handlePolicyChange = (typeId, field, value) => {
        setPolicySettings(prev => ({
            ...prev,
            [typeId]: {
                ...prev[typeId],
                [field]: value
            }
        }));
    };

    const handlePrivilegeToggle = (key, checked) => {
        const newState = { ...userPrivileges };
        newState[key] = checked;
        setUserPrivileges(newState);
    };

    const handlePolicyAssignment = (level, scope, templateId) => {
        setPolicyAssignments(prev => {
            // Remove any existing assignment for this specific level and scope
            const filtered = prev.filter(a => !(a.level === level && a.scope === scope));

            if (templateId === null) return filtered;

            // Add new assignment
            const newId = prev.length > 0 ? Math.max(...prev.map(a => a.id)) + 1 : 1;
            return [...filtered, {
                id: newId,
                templateId,
                level,
                scope,
                status: 'Active'
            }];
        });
    };

    const handlePolicyRowToggle = (type, ids, templateId) => {
        const { companyId, deptId, desgId } = ids;

        if (type === 'company') {
            const company = companies.find(c => c.id === companyId);
            if (company) {
                handlePolicyAssignment('Company', company.name, templateId);
                departments.filter(d => d.company === company.name).forEach(dept => {
                    handlePolicyAssignment('Department', dept.name, templateId);
                    designations.filter(des => des.department === dept.name).forEach(des => {
                        handlePolicyAssignment('Designation', des.name, templateId);
                        INITIAL_EMPLOYEES.filter(emp => (emp.company === 'SCIG' || emp.company === company.name) && emp.department === dept.name && (emp.designation === 'Manager' || emp.designation === 'Employee')).forEach(emp => {
                            handlePolicyAssignment('Individual', emp.name, templateId);
                        });
                    });
                });
            }
        } else if (type === 'dept') {
            const company = companies.find(c => c.id === companyId);
            const dept = departments.find(d => d.id === deptId);
            if (dept) {
                handlePolicyAssignment('Department', dept.name, templateId);
                designations.filter(des => des.department === dept.name).forEach(des => {
                    handlePolicyAssignment('Designation', des.name, templateId);
                    INITIAL_EMPLOYEES.filter(emp => (emp.company === 'SCIG' || (company && emp.company === company.name)) && emp.department === dept.name && (emp.designation === 'Manager' || emp.designation === 'Employee')).forEach(emp => {
                        handlePolicyAssignment('Individual', emp.name, templateId);
                    });
                });
            }
        } else if (type === 'desg') {
            const company = companies.find(c => c.id === companyId);
            const dept = departments.find(d => d.id === deptId);
            const desg = designations.find(d => d.id === desgId);
            if (desg) {
                handlePolicyAssignment('Designation', desg.name, templateId);
                INITIAL_EMPLOYEES.filter(emp => (emp.company === 'SCIG' || (company && emp.company === company.name)) && (dept ? emp.department === dept.name : true) && (emp.designation === (desg.name === 'Senior Developer' ? 'Manager' : 'Employee'))).forEach(emp => {
                    handlePolicyAssignment('Individual', emp.name, templateId);
                });
            }
        }
    };

    const handleRowToggle = (type, ids, checked) => {
        const newState = { ...userPrivileges };
        const { roleId, deptId } = ids;

        PRIVILEGE_COLUMNS.forEach(col => {
            if (type === 'role') {
                newState[`role-${roleId}-${col.key}`] = checked;
                departments.forEach(dept => {
                    newState[`role-${roleId}-dept-${dept.id}-${col.key}`] = checked;
                    designations.filter(des => des.department === dept.name).forEach(des => {
                        newState[`role-${roleId}-dept-${dept.id}-desg-${des.id}-${col.key}`] = checked;
                    });
                });
            } else if (type === 'dept') {
                newState[`role-${roleId}-dept-${deptId}-${col.key}`] = checked;
                const deptObj = departments.find(d => d.id === deptId);
                if (deptObj) {
                    designations.filter(des => des.department === deptObj.name).forEach(des => {
                        newState[`role-${roleId}-dept-${deptId}-desg-${des.id}-${col.key}`] = checked;
                    });
                }
            }
        });
        setUserPrivileges(newState);
    };

    const handleDelete = (id) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;

        switch (activeTab) {
            case 'company':
                setCompanies(prev => prev.filter(item => item.id !== id));
                break;
            case 'departments':
                setDepartments(prev => prev.filter(item => item.id !== id));
                break;
            case 'designations':
                setDesignations(prev => prev.filter(item => item.id !== id));
                break;
            case 'roles':
                setRoles(prev => prev.filter(item => item.id !== id));
                break;
            case 'leave-types':
                setLeaveTypes(prev => prev.filter(item => item.id !== id));
                break;
            case 'policy-mgmt':
                setPolicyAssignments(prev => prev.filter(item => item.id !== id));
                break;
            case 'leave-policy-mgmt':
                setPolicyTemplates(prev => prev.filter(item => item.id !== id));
                break;
            case 'staff-management':
                setStaffManagement(prev => prev.filter(item => item.id !== id));
                break;
            case 'staff-levels':
                const isSub = staffSubLevels.some(s => s.id === id);
                if (isSub) deleteStaffSubLevel(id);
                else deleteStaffLevel(id);
                break;
            default:
                break;
        }
    };

    const handleSave = (e) => {
        if (e) e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);
        const newData = Object.fromEntries(formData.entries());

        // Merge controlled select values from formFields (these won't appear in FormData correctly
        // when using defaultValue=undefined in Add mode)
        Object.keys(formFields).forEach(key => {
            if (formFields[key] !== undefined && formFields[key] !== null) {
                newData[key] = formFields[key];
            }
        });

        // Handle numeric parsing & checkboxes for precise schemas
        if (activeTab === 'leave-policy-mgmt') {
            newData.accrual = form.accrual?.checked || false;
            newData.carryForward = form.carryForward?.checked || false;
            newData.advanceLeave = form.advanceLeave?.checked || false;
            newData.annual = parseInt(newData.annual, 10) || 0;
            newData.sick = parseInt(newData.sick, 10) || 0;
            newData.maxLeaveDays = parseInt(newData.maxLeaveDays, 10) || 0;
            if (!newData.templateId) newData.templateId = Date.now();
        } else if (activeTab === 'leave-types') {
            newData.days = parseInt(newData.days, 10) || 0;
        } else if (activeTab === 'policy-mgmt') {
            // Map the entered 'name' from form to 'scope' in assignment
            newData.scope = newData.name;
        }

        const isEdit = !!(modalData?.id);
        const newId = isEdit ? modalData.id : Date.now();
        const payload = { ...modalData, ...newData, id: newId };

        switch (activeTab) {
            case 'company':
                if (selectedLogoFile) {
                    payload.logo = URL.createObjectURL(selectedLogoFile);
                } else if (!isEdit) {
                    payload.logo = newData.logo || newData.name?.substring(0, 2).toUpperCase() || 'CP';
                } else if (newData.logo) {
                    payload.logo = newData.logo;
                }

                if (!isEdit) {
                    payload.departments = 0;
                    payload.code = ''; // Companies don't use code anymore
                }
                setCompanies(prev => isEdit ? prev.map(item => item.id === newId ? payload : item) : [...prev, payload]);
                setSelectedLogoFile(null); // Reset after save
                break;
            case 'departments':
                if (!isEdit) {
                    payload.head = 'Unassigned';
                }
                setDepartments(prev => isEdit ? prev.map(item => item.id === newId ? payload : item) : [...prev, payload]);
                break;
            case 'designations':
                if (!isEdit) {
                    payload.employees = 0;
                }
                setDesignations(prev => isEdit ? prev.map(item => item.id === newId ? payload : item) : [...prev, payload]);
                break;
            case 'roles':
                if (!isEdit) {
                    payload.users = 0;
                    payload.permissions = 'Custom';
                }
                setRoles(prev => isEdit ? prev.map(item => item.id === newId ? payload : item) : [...prev, payload]);
                break;
            case 'leave-types':
                if (!isEdit) {
                    payload.applicableTo = 'All';
                }
                setLeaveTypes(prev => isEdit ? prev.map(item => item.id === newId ? payload : item) : [...prev, payload]);
                break;
            case 'policy-mgmt':
                payload.templateId = parseInt(payload.templateId, 10);
                payload.scope = payload.name; // Map "Policy Name" to scope
                payload.level = policyLevelFilter; // Map current level filter to level
                if (!isEdit) {
                    payload.assignedEmployees = 0;
                    if (!payload.status) payload.status = 'Active';
                }
                setPolicyAssignments(prev => isEdit ? prev.map(item => item.id === newId ? payload : item) : [...prev, payload]);
                break;
            case 'leave-policy-mgmt':
                setPolicyTemplates(prev => isEdit ? prev.map(item => item.id === newId ? payload : item) : [...prev, payload]);
                break;
            case 'staff-levels':
                const exists = !!(modalData && modalData.id);
                const isSubItem = (modalData && 'parentId' in modalData) || !!newData.parentId;

                if (exists) {
                    if ('parentId' in modalData) updateStaffSubLevel(modalData.id, newData);
                    else updateStaffLevel(modalData.id, newData);
                } else {
                    if (newData.parentId) {
                        newData.parentId = parseInt(newData.parentId, 10);
                        addStaffSubLevel(newData);
                    } else {
                        addStaffLevel(newData);
                    }
                }
                break;
            case 'staff-management':
                setStaffManagement(prev => isEdit ? prev.map(item => item.id === newId ? payload : item) : [...prev, payload]);
                break;
            default:
                break;
        }

        setShowModal(false);
    };

    const openAddModal = (initialData = null) => {
        setModalData(initialData);
        setSelectedLogoFile(null);
        setFormColor('#3b82f6');
        setColorHSV({ h: 220, s: 76, v: 96 });
        // Initialize controlled select fields with defaults for Add mode
        setFormFields({
            company: '',
            department: '',
            status: 'Active',
            type: initialData?.type || 'Staff',
            assignment: initialData?.assignment || 'Designation',
            assignType: '',
            templateId: '',
            eligibility: 'All',
            accrualRules: 'Monthly',
            approvalLevel: 'Manager',
            applicableLevel: 'All',
        });
        setShowModal(true);
    };

    const openEditModal = (item) => {
        setModalData(item);
        setSelectedLogoFile(null);
        if (activeTab === 'leave-types' && item.color) {
            setFormColor(item.color);
            setColorHSV(hexToHSV(item.color));
        }
        // Initialize controlled select fields from the existing item
        setFormFields({
            company: item.company || '',
            department: item.department || '',
            status: item.status || 'Active',
            type: item.type || 'Staff',
            assignment: item.assignment || 'Designation',
            assignType: item.assignType || '',
            templateId: item.templateId || '',
            eligibility: item.eligibility || 'All',
            accrualRules: item.accrualRules || 'Monthly',
            approvalLevel: item.approvalLevel || 'Manager',
            applicableLevel: item.applicableLevel || 'All',
        });
        setShowModal(true);
    };

    const renderGridHeader = (title, count, btnText) => (
        <div className="tab-header-actions">
            <div className="header-info">
                <h2 className="section-title">{title}</h2>
                <span className="count-badge">{count} Total</span>
            </div>
            <div className="header-controls">
                <div className="search-box-mini">
                    <Search size={16} className="search-icon-mini" />
                    <input
                        type="text"
                        placeholder={`Search ${title.toLowerCase()}...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button className="btn-primary flex-items gap-2" onClick={openAddModal}>
                    <Plus size={18} /> {btnText}
                </button>
            </div>
        </div>
    );

    const renderCompanyTab = () => (
        <div className="config-section fade-in">
            {renderGridHeader('Companies', companies.length, 'Add Company')}
            <div className="config-table-wrapper">
                <table className="config-table">
                    <thead>
                        <tr>
                            <th>Logo</th>
                            <th>Name & Address</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {companies.map(company => (
                            <tr key={company.id}>
                                <td>
                                    <div className="table-logo" style={{ overflow: 'hidden' }}>
                                        {company.logo?.startsWith('http') || company.logo?.startsWith('blob:') || company.logo?.startsWith('data:') ? (
                                            <img src={company.logo} alt="logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            company.logo
                                        )}
                                    </div>
                                </td>
                                <td>
                                    <div className="font-semibold">{company.name}</div>
                                    <div className="text-muted text-xs">{company.address}</div>
                                </td>
                                <td><span className={`status-pill ${company.status.toLowerCase()}`}>{company.status}</span></td>
                                <td>
                                    <div className="table-actions">
                                        <button className="action-btn edit" onClick={() => openEditModal(company)}><Edit2 size={16} /></button>
                                        <button className="action-btn delete" onClick={() => handleDelete(company.id)}><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderDepartmentTab = () => (
        <div className="config-section fade-in">
            {renderGridHeader('Departments', departments.length, 'Add Department')}
            <div className="config-table-wrapper">
                <table className="config-table">
                    <thead>
                        <tr>
                            <th>Icon</th>
                            <th>Name</th>
                            <th>Company</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {departments.map(dept => (
                            <tr key={dept.id}>
                                <td><div className="table-logo dept"><Briefcase size={16} /></div></td>
                                <td className="font-semibold">{dept.name}</td>
                                <td>{dept.company}</td>
                                <td><span className={`status-pill ${dept.status.toLowerCase()}`}>{dept.status}</span></td>
                                <td>
                                    <div className="table-actions">
                                        <button className="action-btn edit" onClick={() => openEditModal(dept)}><Edit2 size={16} /></button>
                                        <button className="action-btn delete" onClick={() => handleDelete(dept.id)}><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderDesignationTab = () => (
        <div className="config-section fade-in">
            {renderGridHeader('Designations', designations.length, 'Add Designation')}
            <div className="config-table-wrapper">
                <table className="config-table">
                    <thead>
                        <tr>
                            <th>Icon</th>
                            <th>Name</th>
                            <th>Department</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {designations.map(desg => (
                            <tr key={desg.id}>
                                <td><div className="table-logo desg"><Award size={16} /></div></td>
                                <td className="font-semibold">{desg.name}</td>
                                <td>{desg.department}</td>
                                <td><span className={`status-pill ${desg.status.toLowerCase()}`}>{desg.status}</span></td>
                                <td>
                                    <div className="table-actions">
                                        <button className="action-btn edit" onClick={() => openEditModal(desg)}><Edit2 size={16} /></button>
                                        <button className="action-btn delete" onClick={() => handleDelete(desg.id)}><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderRoleTab = () => (
        <div className="config-section fade-in">
            {renderGridHeader('Roles', roles.length, 'Add Role')}
            <div className="config-table-wrapper">
                <table className="config-table">
                    <thead>
                        <tr>
                            <th>Icon</th>
                            <th>Name</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {roles.map(role => (
                            <tr key={role.id}>
                                <td><div className="table-logo role"><Shield size={16} /></div></td>
                                <td className="font-semibold">{role.name}</td>
                                <td><span className={`status-pill ${role.status.toLowerCase()}`}>{role.status}</span></td>
                                <td>
                                    <div className="table-actions">
                                        <button className="action-btn edit" onClick={() => openEditModal(role)}><Edit2 size={16} /></button>
                                        <button className="action-btn delete" onClick={() => handleDelete(role.id)}><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="config-section fade-in" style={{ marginTop: '2rem' }}>
                <div className="section-header">
                    <div className="section-title">
                        <Shield size={20} className="primary-color" />
                        <div>
                            <h2>Role Privileges</h2>
                            <p className="text-muted text-small">Manage access privileges for each role.</p>
                        </div>
                    </div>
                </div>
                <div className="config-table-wrapper">
                    <table className="config-table">
                        <thead>
                            <tr>
                                <th>Role</th>
                                <th style={{ textAlign: 'center' }}>View Employees</th>
                                <th style={{ textAlign: 'center' }}>Add Employees</th>
                                <th style={{ textAlign: 'center' }}>Edit Employees</th>
                                <th style={{ textAlign: 'center' }}>Approve Leave</th>
                                <th style={{ textAlign: 'center' }}>Apply Leave</th>
                                <th style={{ textAlign: 'center' }}>Leave Request</th>
                                <th style={{ textAlign: 'center' }}>View Reports</th>
                                <th style={{ textAlign: 'center' }}>Manage Settings</th>
                                <th style={{ textAlign: 'center' }}>Leave History</th>
                                <th style={{ textAlign: 'center' }}>Configuration</th>
                            </tr>
                        </thead>
                        <tbody>
                            {roles.map(role => (
                                <tr key={`${role.id}-privileges`}>
                                    <td className="font-semibold">{role.name}</td>
                                    <td style={{ textAlign: 'center' }}><input type="checkbox" defaultChecked={role.id === 1} className="custom-checkbox" /></td>
                                    <td style={{ textAlign: 'center' }}><input type="checkbox" defaultChecked={role.id === 1} className="custom-checkbox" /></td>
                                    <td style={{ textAlign: 'center' }}><input type="checkbox" defaultChecked={role.id === 1} className="custom-checkbox" /></td>
                                    <td style={{ textAlign: 'center' }}><input type="checkbox" defaultChecked={role.id === 1 || role.id === 2} className="custom-checkbox" /></td>
                                    <td style={{ textAlign: 'center' }}><input type="checkbox" defaultChecked={true} className="custom-checkbox" /></td>
                                    <td style={{ textAlign: 'center' }}><input type="checkbox" defaultChecked={true} className="custom-checkbox" /></td>
                                    <td style={{ textAlign: 'center' }}><input type="checkbox" defaultChecked={role.id === 1 || role.id === 2} className="custom-checkbox" /></td>
                                    <td style={{ textAlign: 'center' }}><input type="checkbox" defaultChecked={role.id === 1} className="custom-checkbox" /></td>
                                    <td style={{ textAlign: 'center' }}><input type="checkbox" defaultChecked={true} className="custom-checkbox" /></td>
                                    <td style={{ textAlign: 'center' }}><input type="checkbox" defaultChecked={role.id === 1} className="custom-checkbox" /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );

    const renderLeaveTypeTab = () => (
        <div className="config-section fade-in">
            {renderGridHeader('Leave Types', leaveTypes.length, 'Add Type')}
            <div className="config-table-wrapper">
                <table className="config-table">
                    <thead>
                        <tr>
                            <th>Color</th>
                            <th>Name</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaveTypes.map(type => (
                            <tr key={type.id}>
                                <td>
                                    <div className="table-logo type" style={{ color: type.color, background: `${type.color}15` }}>
                                        <Layers size={16} />
                                    </div>
                                </td>
                                <td className="font-semibold">{type.name}</td>
                                <td><span className={`status-pill ${type.status.toLowerCase()}`}>{type.status}</span></td>
                                <td>
                                    <div className="table-actions">
                                        <button className="action-btn edit" onClick={() => openEditModal(type)}><Edit2 size={16} /></button>
                                        <button className="action-btn delete" onClick={() => handleDelete(type.id)}><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderPolicyManagementTab = () => {
        const POLICY_COLUMNS = policyTemplates.map(t => ({ id: t.id, label: t.name }));

        return (
            <div className="config-section fade-in">
                <div className="tab-header-actions mb-6">
                    <div className="header-info">
                        <h2 className="section-title">Policy Assignment Grid</h2>
                        <p className="text-muted text-small">Hierarchical policy management from Company level down to individual Employees.</p>
                    </div>
                    <div className="header-controls">
                        <button className="btn-primary flex-items gap-2" onClick={() => setActiveTab('leave-policy-mgmt')}>
                            <Plus size={18} /> Manage Templates
                        </button>
                    </div>
                </div>

                <div className="config-table-wrapper privilege-table-wrapper" style={{ overflowX: 'auto' }}>
                    <table className="config-table privilege-table">
                        <thead>
                            <tr>
                                <th style={{ minWidth: '320px', position: 'sticky', left: 0, zIndex: 3, background: '#f8fafc' }}>Company / Dept / Desg / Person</th>
                                <th style={{ textAlign: 'center', minWidth: '100px', background: '#fef3c7', position: 'sticky', left: '320px', zIndex: 2 }}>Clear All</th>
                                {POLICY_COLUMNS.map(col => (
                                    <th key={col.id} style={{ textAlign: 'center', minWidth: '220px' }}>{col.label}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {companies.map(company => (
                                <React.Fragment key={company.id}>
                                    {/* Company Level */}
                                    <tr className="role-row">
                                        <td className="sticky-col" style={{ position: 'sticky', left: 0, zIndex: 1, background: '#f0f7ff', paddingLeft: '1.5rem', fontWeight: 'bold' }}>
                                            <Building2 size={16} className="inline mr-2 text-primary" /> {company.name}
                                        </td>
                                        <td style={{ textAlign: 'center', background: '#fffbeb', position: 'sticky', left: '320px', zIndex: 1 }}>
                                            <input
                                                type="checkbox"
                                                className="custom-checkbox group-checkbox"
                                                onChange={() => handlePolicyRowToggle('company', { companyId: company.id }, null)}
                                            />
                                        </td>
                                        {POLICY_COLUMNS.map(col => (
                                            <td key={col.id} style={{ textAlign: 'center' }}>
                                                <input
                                                    type="checkbox"
                                                    className="custom-checkbox"
                                                    checked={policyAssignments.some(a => a.level === 'Company' && a.scope === company.name && a.templateId === col.id)}
                                                    onChange={(e) => handlePolicyRowToggle('company', { companyId: company.id }, e.target.checked ? col.id : null)}
                                                />
                                            </td>
                                        ))}
                                    </tr>

                                    {/* Department Level */}
                                    {departments.filter(d => d.company === company.name).map(dept => (
                                        <React.Fragment key={`${company.id}-${dept.id}`}>
                                            <tr className="dept-row">
                                                <td className="sticky-col" style={{ position: 'sticky', left: 0, zIndex: 1, background: '#fafafa', paddingLeft: '3rem', color: '#475569' }}>
                                                    <UsersIcon size={14} className="inline mr-2 text-muted" /> {dept.name}
                                                </td>
                                                <td style={{ textAlign: 'center', background: '#fffbeb', position: 'sticky', left: '320px', zIndex: 1 }}>
                                                    <input
                                                        type="checkbox"
                                                        className="custom-checkbox group-checkbox"
                                                        onChange={() => handlePolicyRowToggle('dept', { companyId: company.id, deptId: dept.id }, null)}
                                                    />
                                                </td>
                                                {POLICY_COLUMNS.map(col => (
                                                    <td key={col.id} style={{ textAlign: 'center' }}>
                                                        <input
                                                            type="checkbox"
                                                            className="custom-checkbox"
                                                            checked={policyAssignments.some(a => a.level === 'Department' && a.scope === dept.name && a.templateId === col.id)}
                                                            onChange={(e) => handlePolicyRowToggle('dept', { companyId: company.id, deptId: dept.id }, e.target.checked ? col.id : null)}
                                                        />
                                                    </td>
                                                ))}
                                            </tr>

                                            {/* Designation Level */}
                                            {designations.filter(des => des.department === dept.name).map(des => (
                                                <React.Fragment key={`${company.id}-${dept.id}-${des.id}`}>
                                                    <tr className="desg-row">
                                                        <td className="sticky-col" style={{ position: 'sticky', left: 0, zIndex: 1, background: '#ffffff', paddingLeft: '4.5rem', fontSize: '13px', color: '#64748b' }}>
                                                            <Award size={14} className="inline mr-2 text-muted" /> {des.name}
                                                        </td>
                                                        <td style={{ background: '#fdfcf7', textAlign: 'center', position: 'sticky', left: '320px', zIndex: 1 }}>
                                                            <input
                                                                type="checkbox"
                                                                className="custom-checkbox group-checkbox"
                                                                onChange={() => handlePolicyRowToggle('desg', { companyId: company.id, deptId: dept.id, desgId: des.id }, null)}
                                                            />
                                                        </td>
                                                        {POLICY_COLUMNS.map(col => (
                                                            <td key={col.id} style={{ textAlign: 'center' }}>
                                                                <input
                                                                    type="checkbox"
                                                                    className="custom-checkbox"
                                                                    checked={policyAssignments.some(a => a.level === 'Designation' && a.scope === des.name && a.templateId === col.id)}
                                                                    onChange={(e) => handlePolicyRowToggle('desg', { companyId: company.id, deptId: dept.id, desgId: des.id }, e.target.checked ? col.id : null)}
                                                                />
                                                            </td>
                                                        ))}
                                                    </tr>

                                                    {/* Person Level */}
                                                    {INITIAL_EMPLOYEES.filter(emp => (emp.company === 'SCIG' || emp.company === company.name) && emp.department === dept.name && (emp.designation === (des.name === 'Senior Developer' ? 'Manager' : 'Employee'))).map(person => (
                                                        <tr key={`${company.id}-${dept.id}-${des.id}-${person.id}`} className="person-row-premium">
                                                            <td className="sticky-col" style={{ position: 'sticky', left: 0, zIndex: 1, background: '#fcfdff', paddingLeft: '6rem', fontSize: '12px', color: '#94a3b8' }}>
                                                                <Briefcase size={12} className="inline mr-2 text-primary opacity-50" /> {person.name}
                                                            </td>
                                                            <td style={{ background: '#f8fafc', position: 'sticky', left: '320px', zIndex: 1 }}></td>
                                                            {POLICY_COLUMNS.map(col => (
                                                                <td key={col.id} style={{ textAlign: 'center' }}>
                                                                    <input
                                                                        type="checkbox"
                                                                        className="custom-checkbox"
                                                                        checked={policyAssignments.some(a => a.level === 'Individual' && a.scope === person.name && a.templateId === col.id)}
                                                                        onChange={(e) => handlePolicyAssignment('Individual', person.name, e.target.checked ? col.id : null)}
                                                                    />
                                                                </td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </React.Fragment>
                                            ))}
                                        </React.Fragment>
                                    ))}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    };

    const handleDeletePolicy = (id) => {
        if (window.confirm('Are you sure you want to delete this leave policy?')) {
            setLeaveTypes(prev => prev.filter(t => t.id !== id));
            // Also clean up settings
            const newSettings = { ...policySettings };
            delete newSettings[id];
            setPolicySettings(newSettings);
        }
    };

    const renderLeavePolicyManagementTab = () => {
        const settings = policySettings[selectedPolicyTypeId] || {};

        if (!isPolicyFormOpen) {
            return (
                <div className="config-section fade-in">
                    <div className="tab-header-actions">
                        <div className="header-info">
                            <h2 className="section-title">Leave Policy Management</h2>
                            <span className="count-badge">{leaveTypes.length} Policies Available</span>
                        </div>
                        <div className="header-controls">
                            <button className="btn-primary blue-theme" onClick={() => setIsPolicyFormOpen(true)}>
                                <Plus size={18} /> Apply Leave Policy
                            </button>
                        </div>
                    </div>

                    <div className="policy-table-wrapper-refined">
                        <table className="policy-summary-table">
                            <thead>
                                <tr>
                                    <th>Leave Type</th>
                                    <th>Yearly Days</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leaveTypes.map(type => (
                                    <tr key={type.id}>
                                        <td className="font-semibold">{type.name}</td>
                                        <td>{policySettings[type.id]?.yearlyDays || 0} Days</td>
                                        <td>
                                            <span className={`status-pill ${policySettings[type.id]?.status?.toLowerCase() || 'active'}`}>
                                                {policySettings[type.id]?.status || 'Active'}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="table-actions">
                                                <button
                                                    className="action-btn edit"
                                                    title="Edit Policy"
                                                    onClick={() => {
                                                        setSelectedPolicyTypeId(type.id);
                                                        setIsPolicyFormOpen(true);
                                                    }}
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                                <button
                                                    className="action-btn delete"
                                                    title="Delete Policy"
                                                    onClick={() => handleDeletePolicy(type.id)}
                                                >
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
            );
        }

        return (
            <div className="config-section fade-in">
                <div className="policy-management-container selection-layout refined-form">
                    <div className="form-header-row">
                        <button className="back-btn" onClick={() => setIsPolicyFormOpen(false)}>
                            <ArrowLeft size={18} /> Back to List
                        </button>
                        <h2 className="form-title">Apply Leave Policy</h2>
                    </div>

                    <div className="policy-config-header refined">
                        <div className="input-group">
                            <label className="required-label">Leave Type</label>
                            <select
                                className="policy-template-select theme-blue"
                                value={selectedPolicyTypeId}
                                onChange={(e) => setSelectedPolicyTypeId(parseInt(e.target.value))}
                            >
                                {leaveTypes.map(type => (
                                    <option key={type.id} value={type.id}>{type.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="policy-form-card premium">
                        <div className="policy-form-grid">
                            {/* Early Days */}
                            <div className="policy-field-row premium">
                                <label>Early Days</label>
                                <input
                                    type="number"
                                    className="policy-input-premium"
                                    value={settings.earlyDays}
                                    onChange={(e) => handlePolicyChange(selectedPolicyTypeId, 'earlyDays', parseInt(e.target.value) || 0)}
                                />
                            </div>

                            {/* Carry Forward */}
                            <div className="policy-field-row premium">
                                <label>Carry Forward</label>
                                <div className="toggle-wrapper">
                                    <label className="toggle-switch blue">
                                        <input
                                            type="checkbox"
                                            checked={settings.carryForward}
                                            onChange={(e) => handlePolicyChange(selectedPolicyTypeId, 'carryForward', e.target.checked)}
                                        />
                                        <span className="toggle-slider"></span>
                                    </label>
                                    <span className="toggle-label">{settings.carryForward ? 'Yes' : 'No'}</span>
                                </div>
                            </div>

                            {/* CF Limit - Only shown if Carry Forward is enabled */}
                            {settings.carryForward && (
                                <div className="policy-field-row premium">
                                    <label>CF Limit</label>
                                    <input
                                        type="number"
                                        className="policy-input-premium"
                                        value={settings.cfLimit}
                                        onChange={(e) => handlePolicyChange(selectedPolicyTypeId, 'cfLimit', parseInt(e.target.value) || 0)}
                                    />
                                </div>
                            )}

                            {/* Max / Month */}
                            <div className="policy-field-row premium">
                                <label>Max / Month</label>
                                <input
                                    type="number"
                                    className="policy-input-premium"
                                    value={settings.maxPerMonth}
                                    onChange={(e) => handlePolicyChange(selectedPolicyTypeId, 'maxPerMonth', parseInt(e.target.value) || 0)}
                                />
                            </div>

                            {/* Paid / Unpaid */}
                            <div className="policy-field-row premium">
                                <label>Paid / Unpaid</label>
                                <div className="radio-group-premium">
                                    <label className="radio-item-premium">
                                        <input
                                            type="radio"
                                            name="paid-status"
                                            checked={settings.paid === true}
                                            onChange={() => handlePolicyChange(selectedPolicyTypeId, 'paid', true)}
                                        />
                                        <div className="radio-custom blue"></div>
                                        <span>Paid</span>
                                    </label>
                                    <label className="radio-item-premium">
                                        <input
                                            type="radio"
                                            name="paid-status"
                                            checked={settings.paid === false}
                                            onChange={() => handlePolicyChange(selectedPolicyTypeId, 'paid', false)}
                                        />
                                        <div className="radio-custom blue"></div>
                                        <span>Unpaid</span>
                                    </label>
                                </div>
                            </div>

                            {/* Approval Level */}
                            <div className="policy-field-row premium">
                                <label>Approval Level</label>
                                <select
                                    className="policy-select-premium theme-blue"
                                    value={settings.approvalLevel}
                                    onChange={(e) => handlePolicyChange(selectedPolicyTypeId, 'approvalLevel', e.target.value)}
                                >
                                    <option value="Manager">Manager</option>
                                    <option value="HR">HR</option>
                                    <option value="Director">Director</option>
                                </select>
                            </div>

                            {/* Medical Proof */}
                            <div className="policy-field-row premium">
                                <label>Medical Proof</label>
                                <div className="medical-field-group">
                                    <div className="toggle-wrapper">
                                        <label className="toggle-switch blue">
                                            <input
                                                type="checkbox"
                                                checked={settings.medicalProof}
                                                onChange={(e) => handlePolicyChange(selectedPolicyTypeId, 'medicalProof', e.target.checked)}
                                            />
                                            <span className="toggle-slider"></span>
                                        </label>
                                        <span className="toggle-label">{settings.medicalProof ? 'Yes' : 'No'}</span>
                                    </div>
                                    {settings.medicalProof && (
                                        <div className="medical-after-inline">
                                            <input
                                                type="number"
                                                className="policy-input-premium mini"
                                                value={settings.medicalAfter}
                                                onChange={(e) => handlePolicyChange(selectedPolicyTypeId, 'medicalAfter', parseInt(e.target.value) || 0)}
                                            />
                                            <span className="sub-text">After N days</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Eligibility (Days) */}
                            <div className="policy-field-row premium">
                                <label>Eligibility (Days)</label>
                                <div className="input-with-label">
                                    <input
                                        type="number"
                                        className="policy-input-premium"
                                        value={settings.eligibilityDays}
                                        onChange={(e) => handlePolicyChange(selectedPolicyTypeId, 'eligibilityDays', parseInt(e.target.value) || 0)}
                                    />
                                    <span className="unit-label">days</span>
                                </div>
                            </div>

                            {/* Applicable Level */}
                            <div className="policy-field-row premium">
                                <label>Applicable Level</label>
                                <select
                                    className="policy-select-premium theme-blue"
                                    value={settings.applicableLevel}
                                    onChange={(e) => handlePolicyChange(selectedPolicyTypeId, 'applicableLevel', e.target.value)}
                                >
                                    <option value="All">All</option>
                                    <option value="Department">Department</option>
                                    <option value="Designation">Designation</option>
                                    <option value="Individual">Individual</option>
                                </select>
                            </div>

                            {/* Status */}
                            <div className="policy-field-row premium">
                                <label>Status</label>
                                <select
                                    className="policy-select-premium theme-blue"
                                    value={settings.status || 'Active'}
                                    onChange={(e) => handlePolicyChange(selectedPolicyTypeId, 'status', e.target.value)}
                                >
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const renderUserPrivilegeTab = () => {
        return (
            <div className="config-section fade-in">
                <div className="tab-header-actions mb-6">
                    <div className="header-info">
                        <h2 className="section-title">User Privilege Settings</h2>
                        <p className="text-muted text-small">Hierarchical view of privileges across Roles, Departments, and Designations.</p>
                    </div>
                </div>

                <div className="config-table-wrapper privilege-table-wrapper" style={{ overflowX: 'auto' }}>
                    <table className="config-table privilege-table">
                        <thead>
                            <tr>
                                <th style={{ minWidth: '250px', position: 'sticky', left: 0, zIndex: 2, background: '#f8fafc' }}>Role / Dept / Desg</th>
                                <th style={{ textAlign: 'center', minWidth: '100px', background: '#fef3c7' }}>Select All</th>
                                {PRIVILEGE_COLUMNS.map(col => (
                                    <th key={col.key} style={{ textAlign: 'center', minWidth: '120px' }}>{col.label}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {roles.map(role => (
                                <React.Fragment key={role.id}>
                                    {/* Role Row */}
                                    <tr className="role-row">
                                        <td className="sticky-col" style={{ position: 'sticky', left: 0, zIndex: 1, background: '#f0f7ff', paddingLeft: '1.5rem', fontWeight: 'bold' }}>
                                            <Shield size={16} className="inline mr-2 text-primary" /> {role.name}
                                        </td>
                                        <td style={{ textAlign: 'center', background: '#fffbeb' }}>
                                            <input
                                                type="checkbox"
                                                className="custom-checkbox group-checkbox"
                                                onChange={(e) => handleRowToggle('role', { roleId: role.id }, e.target.checked)}
                                            />
                                        </td>
                                        {PRIVILEGE_COLUMNS.map(col => (
                                            <td key={col.key} style={{ textAlign: 'center' }}>
                                                {/* Individual checkboxes removed from role rows as per requirement */}
                                            </td>
                                        ))}
                                    </tr>
                                    {/* Department Rows */}
                                    {departments.map(dept => (
                                        <React.Fragment key={`${role.id}-${dept.id}`}>
                                            <tr className="dept-row">
                                                <td className="sticky-col" style={{ position: 'sticky', left: 0, zIndex: 1, background: '#fafafa', paddingLeft: '3rem', color: '#475569' }}>
                                                    <UsersIcon size={14} className="inline mr-2 text-muted" /> {dept.name}
                                                </td>
                                                <td style={{ textAlign: 'center', background: '#fffbeb' }}>
                                                    <input
                                                        type="checkbox"
                                                        className="custom-checkbox group-checkbox"
                                                        onChange={(e) => handleRowToggle('dept', { roleId: role.id, deptId: dept.id }, e.target.checked)}
                                                    />
                                                </td>
                                                {PRIVILEGE_COLUMNS.map(col => (
                                                    <td key={col.key} style={{ textAlign: 'center' }}>
                                                        <input
                                                            type="checkbox"
                                                            className="custom-checkbox"
                                                            checked={!!userPrivileges[`role-${role.id}-dept-${dept.id}-${col.key}`]}
                                                            onChange={(e) => handlePrivilegeToggle(`role-${role.id}-dept-${dept.id}-${col.key}`, e.target.checked)}
                                                        />
                                                    </td>
                                                ))}
                                            </tr>
                                            {/* Designation Rows */}
                                            {designations.filter(des => des.department === dept.name).map(des => (
                                                <tr key={`${role.id}-${dept.id}-${des.id}`} className="desg-row">
                                                    <td className="sticky-col" style={{ position: 'sticky', left: 0, zIndex: 1, background: '#ffffff', paddingLeft: '4.5rem', fontSize: '13px', color: '#64748b' }}>
                                                        <Award size={14} className="inline mr-2 text-muted" /> {des.name}
                                                    </td>
                                                    <td style={{ background: '#fdfcf7' }}></td>
                                                    {PRIVILEGE_COLUMNS.map(col => (
                                                        <td key={col.key} style={{ textAlign: 'center' }}>
                                                            <input
                                                                type="checkbox"
                                                                className="custom-checkbox"
                                                                checked={!!userPrivileges[`role-${role.id}-dept-${dept.id}-desg-${des.id}-${col.key}`]}
                                                                onChange={(e) => handlePrivilegeToggle(`role-${role.id}-dept-${dept.id}-desg-${des.id}-${col.key}`, e.target.checked)}
                                                            />
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </React.Fragment>
                                    ))}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    };

    const renderStaffLevelsTab = () => {
        return (
            <div className="config-section fade-in staff-levels-section">
                <div className="tab-header-actions mb-6">
                    <div className="header-info">
                        <h2 className="section-title">Staff Level Management</h2>
                        <p className="text-muted text-small">Configure primary staff categories and their specific sub-levels.</p>
                    </div>
                    <div className="header-buttons">
                        <button className="btn-primary flex-items gap-2" onClick={() => { setModalData(null); setShowModal(true); }}>
                            <Plus size={18} /> Add New Level
                        </button>
                    </div>
                </div>

                <div className="staff-levels-grid">
                    {staffLevels.map(level => (
                        <div key={level.id} className="staff-level-card mb-6">
                            <div className="level-card-header">
                                <div className="level-info">
                                    <h3 className="level-name">{level.name}</h3>
                                    <span className="level-code">{level.code}</span>
                                </div>
                                <div className="level-actions">
                                    <button className="action-btn edit" onClick={() => { setModalData(level); setShowModal(true); }}>
                                        <Edit2 size={16} />
                                    </button>
                                    <button className="action-btn delete" onClick={() => handleDelete(level.id)}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            <div className="sub-levels-list">
                                <div className="sub-levels-header">
                                    <h4>Sub Levels</h4>
                                    <button className="btn-text-primary" onClick={() => { setModalData({ parentId: level.id }); setShowModal(true); }}>
                                        + Add Sub Level
                                    </button>
                                </div>
                                {staffSubLevels.filter(sub => sub.parentId === level.id).length > 0 ? (
                                    <div className="sub-level-items">
                                        {staffSubLevels.filter(sub => sub.parentId === level.id).map(sub => (
                                            <div key={sub.id} className="sub-level-item">
                                                <div className="sub-info">
                                                    <span className="sub-name">{sub.name}</span>
                                                    <span className="sub-code-pill">{sub.code}</span>
                                                </div>
                                                <div className="sub-actions">
                                                    <button className="icon-only-btn" onClick={() => { setModalData(sub); setShowModal(true); }}>
                                                        <Edit2 size={14} />
                                                    </button>
                                                    <button className="icon-only-btn delete" onClick={() => handleDelete(sub.id)}>
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="empty-sub-levels">No sub-levels defined</div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const handleSaveLevelEmail = () => {
        if (!formLevelEmail.level || !formLevelEmail.personId || !formLevelEmail.toEmail) {
            alert('Please fill all required fields');
            return;
        }

        if (isEditingLevelEmail) {
            setLevelEmailConfigs(levelEmailConfigs.map(config =>
                config.id === formLevelEmail.id ? formLevelEmail : config
            ));
        } else {
            const newId = levelEmailConfigs.length > 0 ? Math.max(...levelEmailConfigs.map(c => c.id)) + 1 : 1;
            setLevelEmailConfigs([...levelEmailConfigs, { ...formLevelEmail, id: newId }]);
        }

        setFormLevelEmail({ id: null, level: '', personId: '', toEmail: '', ccEmail: '', triggers: { submit: false, approve: false, reject: false, cancel: false } });
        setIsEditingLevelEmail(false);
    };

    const handleEditLevelEmail = (config) => {
        setFormLevelEmail(config);
        setIsEditingLevelEmail(true);
    };

    const handleDeleteLevelEmail = (id) => {
        if (window.confirm('Are you sure you want to delete this level configuration?')) {
            setLevelEmailConfigs(levelEmailConfigs.filter(config => config.id !== id));
        }
    };

    const renderLevelPersonOptions = () => {
        switch (formLevelEmail.level) {
            case 'Company':
                return companies.map(c => <option key={c.id} value={c.name}>{c.name}</option>);
            case 'Department':
                return departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>);
            case 'Designation':
                return designations.map(d => <option key={d.id} value={d.name}>{d.name}</option>);
            case 'Role':
                return roles.map(r => <option key={r.id} value={r.name}>{r.name}</option>);
            default:
                return <option value="">Select Level first</option>;
        }
    };

    const renderEmailTab = () => (
        <div className="config-section email-config-section fade-in">
            <h2 className="section-title mb-6">Email Settings</h2>
            <div className="email-config-container card-outline">

                {/* Level-wise Email Sending */}
                <div className="config-group">
                    <div className="flex-items justify-between mb-4">
                        <div>
                            <h3>Level-wise Email Sending</h3>
                            <p className="text-muted text-small">Configure destination email addresses based on organizational levels.</p>
                        </div>
                    </div>

                    {/* Level-wise Form */}
                    <div className="form-grid" style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                        <div className="input-group">
                            <label className="required-label">Level</label>
                            <select
                                value={formLevelEmail.level}
                                onChange={(e) => setFormLevelEmail({ ...formLevelEmail, level: e.target.value, personId: '' })}
                            >
                                <option value="">Select Level</option>
                                <option value="Company">Company</option>
                                <option value="Department">Department</option>
                                <option value="Designation">Designation</option>
                                <option value="Role">Role</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label className="required-label">Target Name</label>
                            <select
                                value={formLevelEmail.personId}
                                onChange={(e) => setFormLevelEmail({ ...formLevelEmail, personId: e.target.value })}
                                disabled={!formLevelEmail.level}
                            >
                                <option value="">Select Target</option>
                                {renderLevelPersonOptions()}
                            </select>
                        </div>
                        <div className="input-group">
                            <label className="required-label">To Email</label>
                            <input
                                type="email"
                                placeholder="Enter To email address"
                                value={formLevelEmail.toEmail}
                                onChange={(e) => setFormLevelEmail({ ...formLevelEmail, toEmail: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label>CC Email</label>
                            <input
                                type="email"
                                placeholder="Enter CC email addresses (comma separated)"
                                value={formLevelEmail.ccEmail}
                                onChange={(e) => setFormLevelEmail({ ...formLevelEmail, ccEmail: e.target.value })}
                            />
                        </div>
                        <div className="input-group full-width" style={{ marginTop: '12px' }}>
                            <label className="required-label">Notification Triggers</label>
                            <div className="checkbox-grid-compact" style={{ background: 'white', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '8px' }}>
                                <label className="checkbox-item-compact">
                                    <input type="checkbox" checked={formLevelEmail.triggers.submit} onChange={(e) => setFormLevelEmail({ ...formLevelEmail, triggers: { ...formLevelEmail.triggers, submit: e.target.checked } })} />
                                    <span>Submit</span>
                                </label>
                                <label className="checkbox-item-compact">
                                    <input type="checkbox" checked={formLevelEmail.triggers.approve} onChange={(e) => setFormLevelEmail({ ...formLevelEmail, triggers: { ...formLevelEmail.triggers, approve: e.target.checked } })} />
                                    <span>Approve</span>
                                </label>
                                <label className="checkbox-item-compact">
                                    <input type="checkbox" checked={formLevelEmail.triggers.reject} onChange={(e) => setFormLevelEmail({ ...formLevelEmail, triggers: { ...formLevelEmail.triggers, reject: e.target.checked } })} />
                                    <span>Reject</span>
                                </label>
                                <label className="checkbox-item-compact">
                                    <input type="checkbox" checked={formLevelEmail.triggers.cancel} onChange={(e) => setFormLevelEmail({ ...formLevelEmail, triggers: { ...formLevelEmail.triggers, cancel: e.target.checked } })} />
                                    <span>Cancel</span>
                                </label>
                            </div>
                        </div>
                        <div className="input-group full-width" style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginTop: '16px' }}>
                            <button className="btn-primary" onClick={handleSaveLevelEmail}>
                                {isEditingLevelEmail ? 'Update Configuration' : 'Add Configuration'}
                            </button>
                            {isEditingLevelEmail && (
                                <button className="btn-secondary" style={{ marginLeft: '12px' }} onClick={() => {
                                    setFormLevelEmail({ id: null, level: '', personId: '', toEmail: '', ccEmail: '', triggers: { submit: false, approve: false, reject: false, cancel: false } });
                                    setIsEditingLevelEmail(false);
                                }}>
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Saved Configurations Table */}
                    <div className="config-table-wrapper mt-6">
                        <table className="config-table">
                            <thead>
                                <tr>
                                    <th>Level</th>
                                    <th>Target Name</th>
                                    <th>To & CC Email</th>
                                    <th>Triggers</th>
                                    <th style={{ textAlign: 'center' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {levelEmailConfigs.length > 0 ? (
                                    levelEmailConfigs.map(config => (
                                        <tr key={config.id}>
                                            <td><span className="level-badge">{config.level}</span></td>
                                            <td style={{ fontWeight: '500' }}>{config.personId}</td>
                                            <td>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                    <span><strong>To:</strong> {config.toEmail}</span>
                                                    {config.ccEmail && <span className="text-muted text-small"><strong>CC:</strong> {config.ccEmail}</span>}
                                                </div>
                                            </td>
                                            <td>
                                                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                                    {config.triggers?.submit && <span className="trigger-tag">Submit</span>}
                                                    {config.triggers?.approve && <span className="trigger-tag">Approve</span>}
                                                    {config.triggers?.reject && <span className="trigger-tag">Reject</span>}
                                                    {config.triggers?.cancel && <span className="trigger-tag">Cancel</span>}
                                                    {(!config.triggers?.submit && !config.triggers?.approve && !config.triggers?.reject && !config.triggers?.cancel) && <span className="text-muted text-small">-</span>}
                                                </div>
                                            </td>
                                            <td>
                                                <div className="action-buttons justify-center">
                                                    <button className="action-btn edit" onClick={() => handleEditLevelEmail(config)}><Edit2 size={16} /></button>
                                                    <button className="action-btn delete" onClick={() => handleDeleteLevelEmail(config.id)}><Trash2 size={16} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: 'center', padding: '24px', color: '#64748b' }}>
                                            No level-wise email configurations defined yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Notification Triggers */}
                <div className="config-group divider-top pt-6">
                    <h3>Notification Triggers</h3>
                    <p className="text-muted text-small mb-4">Select the actions that will trigger an email notification.</p>
                    <div className="checkbox-grid">
                        <label className="checkbox-item">
                            <input
                                type="checkbox"
                                checked={emailTriggers.submit}
                                onChange={(e) => setEmailTriggers({ ...emailTriggers, submit: e.target.checked })}
                            />
                            <span>Notify on Leave Submission</span>
                        </label>
                        <label className="checkbox-item">
                            <input
                                type="checkbox"
                                checked={emailTriggers.approval}
                                onChange={(e) => setEmailTriggers({ ...emailTriggers, approval: e.target.checked })}
                            />
                            <span>Notify on Approval</span>
                        </label>
                        <label className="checkbox-item">
                            <input
                                type="checkbox"
                                checked={emailTriggers.rejection}
                                onChange={(e) => setEmailTriggers({ ...emailTriggers, rejection: e.target.checked })}
                            />
                            <span>Notify on Rejection</span>
                        </label>
                        <label className="checkbox-item">
                            <input
                                type="checkbox"
                                checked={emailTriggers.cancellation}
                                onChange={(e) => setEmailTriggers({ ...emailTriggers, cancellation: e.target.checked })}
                            />
                            <span>Notify on Cancellation</span>
                        </label>
                    </div>
                </div>

                {/* Email Configuration (SMTP) */}
                <div className="config-group divider-top pt-6">
                    <h3>SMTP Email Configuration</h3>
                    <p className="text-muted text-small mb-4">Configure the SMTP server settings used for sending all system emails.</p>
                    <div className="form-grid">
                        <div className="input-group full-width">
                            <label>SMTP Server</label>
                            <input
                                type="text"
                                value={smtpConfig.smtpServer}
                                onChange={(e) => setSmtpConfig({ ...smtpConfig, smtpServer: e.target.value })}
                            />
                        </div>
                        <div className="input-group full-width">
                            <label>SMTP Port</label>
                            <input
                                type="text"
                                value={smtpConfig.smtpPort}
                                onChange={(e) => setSmtpConfig({ ...smtpConfig, smtpPort: e.target.value })}
                            />
                        </div>

                        <div className="input-group full-width">
                            <label>Sender Email (From Address)</label>
                            <input
                                type="email"
                                value={smtpConfig.senderEmail}
                                onChange={(e) => setSmtpConfig({ ...smtpConfig, senderEmail: e.target.value })}
                            />
                        </div>
                        <div className="input-group full-width">
                            <label>Display Name (Sender Name)</label>
                            <input
                                type="text"
                                value={smtpConfig.displayName}
                                onChange={(e) => setSmtpConfig({ ...smtpConfig, displayName: e.target.value })}
                            />
                        </div>

                        <div className="input-group full-width">
                            <label>Username</label>
                            <input
                                type="text"
                                value={smtpConfig.username}
                                onChange={(e) => setSmtpConfig({ ...smtpConfig, username: e.target.value })}
                            />
                            <span className="text-muted text-small mt-1 block">For Gmail, this must be your full email address.</span>
                        </div>
                        <div className="input-group full-width">
                            <label>Password / App Password</label>
                            <input
                                type="password"
                                value={smtpConfig.password}
                                onChange={(e) => setSmtpConfig({ ...smtpConfig, password: e.target.value })}
                                style={{ letterSpacing: '2px', fontWeight: 'bold' }}
                            />
                        </div>
                    </div>
                </div>

                <div className="email-preview-note mt-6">
                    <p><strong>Note:</strong> Emails include employee details, leave type, dates, and balance summary by default.</p>
                </div>

                <div className="config-footer pt-6" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <button className="btn-secondary flex-items gap-2" style={{ visibility: 'hidden' }}>
                        Test Connection
                    </button>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button className="btn-secondary flex-items gap-2" onClick={() => alert('Connection tested successfully!')}>
                            Test Connection
                        </button>
                        <button className="btn-primary flex-items gap-2" onClick={() => handleSave()}>
                            <Save size={18} /> Save Email Configuration
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderStaffTable = (title, data, btnText, defaultType) => (
        <div className="config-group divider-top pt-6" style={{ marginTop: '20px' }}>
            <div className="tab-header-actions mb-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="header-info">
                    <h3 className="section-title" style={{ fontSize: '1.2rem', fontWeight: '600' }}>{title}</h3>
                    <span className="count-badge">{data.length} Total</span>
                </div>
                <button className="btn-primary flex-items gap-2" onClick={() => openAddModal({ type: defaultType })}>
                    <Plus size={18} /> {btnText}
                </button>
            </div>
            <div className="config-table-wrapper">
                <table className="config-table">
                    <thead>
                        <tr>
                            <th>Icon</th>
                            <th>Name</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.length > 0 ? data.map(staff => (
                            <tr key={staff.id}>
                                <td><div className="table-logo desg"><Briefcase size={16} /></div></td>
                                <td className="font-semibold">{staff.name}</td>
                                <td><span className={`status-pill ${staff.status.toLowerCase()}`}>{staff.status}</span></td>
                                <td>
                                    <div className="table-actions">
                                        <button className="action-btn edit" onClick={() => openEditModal(staff)}><Edit2 size={16} /></button>
                                        <button className="action-btn delete" onClick={() => handleDelete(staff.id)}><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="4" className="text-center py-8 text-muted" style={{ textAlign: 'center' }}>
                                    No {title} records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderStaffManagementTab = () => {
        const staffList = staffManagement.filter(s => s.type === 'Staff');
        const subStaffList = staffManagement.filter(s => s.type === 'Sub Staff');

        return (
            <div className="config-section fade-in">
                <div className="tab-header-actions mb-6" style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '15px' }}>
                    <div className="header-info">
                        <h2 className="section-title" style={{ fontSize: '1.5rem' }}>Staff Management</h2>
                        <p className="text-muted text-small">Manage staff and sub-staff categories.</p>
                    </div>
                </div>
                {renderStaffTable('Staff', staffList, 'Add Staff', 'Staff')}
                {renderStaffTable('Sub Staff', subStaffList, 'Add Sub Staff', 'Sub Staff')}
            </div>
        );
    };

    return (
        <div className="page-container fade-in config-container">
            <div className="config-content card">
                {activeTab === 'company' && renderCompanyTab()}
                {activeTab === 'departments' && renderDepartmentTab()}
                {activeTab === 'designations' && renderDesignationTab()}
                {activeTab === 'staff-management' && renderStaffManagementTab()}
                {activeTab === 'roles' && renderRoleTab()}
                {activeTab === 'user-privilege' && renderUserPrivilegeTab()}
                {activeTab === 'staff-levels' && renderStaffLevelsTab()}
                {activeTab === 'leave-types' && renderLeaveTypeTab()}
                {activeTab === 'policy-mgmt' && renderPolicyManagementTab()}
                {activeTab === 'leave-policy-mgmt' && renderLeavePolicyManagementTab()}
                {activeTab === 'email' && renderEmailTab()}

                {/* Email and Notifications remain as placeholders */}
                {/* Content switching handled above */}
            </div>

            {/* Modal Overlay */}
            {showModal && (
                <div className="modal-overlay fade-in">
                    <div className="modal-container config-modal slide-up">
                        <div className="modal-header">
                            <div>
                                <h2>
                                    {modalData?.id ? 'Edit ' : (activeTab === 'policy-mgmt' ? 'Add ' : 'Add New ')}
                                    {activeTab === 'policy-mgmt' ? 'Assign Policy' :
                                        activeTab === 'leave-policy-mgmt' ? 'Leave Rule Set' :
                                            activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace('-', ' ')}
                                </h2>
                                <p className="text-muted text-small">Fill in the details below.</p>
                            </div>
                            <button className="close-btn" onClick={() => setShowModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <form className="modal-form" onSubmit={handleSave}>
                            <div className="modal-body">
                                <div className="form-grid">
                                    {activeTab === 'staff-levels' && (
                                        <>
                                            <div className="input-group full-width">
                                                <label>Assign To</label>
                                                <select
                                                    name="assignType"
                                                    value={formFields.assignType || ''}
                                                    onChange={(e) => setFormFields(f => ({ ...f, assignType: e.target.value, assignment: '' }))}
                                                    required
                                                >
                                                    <option value="">Select Assignment</option>
                                                    <option value="Company">Company</option>
                                                    <option value="Department">Department</option>
                                                    <option value="Designation">Designation</option>
                                                    <option value="Individual">Individual</option>
                                                </select>
                                            </div>
                                            {formFields.assignType && (
                                                <div className="input-group full-width">
                                                    <label>Select {formFields.assignType}</label>
                                                    <select
                                                        name="assignment"
                                                        value={formFields.assignment || ''}
                                                        onChange={(e) => setFormFields(f => ({ ...f, assignment: e.target.value }))}
                                                        required
                                                    >
                                                        <option value="">Select {formFields.assignType}</option>
                                                        {formFields.assignType === 'Company' && companies.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                                                        {formFields.assignType === 'Department' && departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                                                        {formFields.assignType === 'Designation' && designations.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                                                        {formFields.assignType === 'Individual' && INITIAL_EMPLOYEES.map(emp => <option key={emp.id} value={emp.name}>{emp.name}</option>)}
                                                    </select>
                                                </div>
                                            )}
                                        </>
                                    )}
                                    {(activeTab === 'departments' || activeTab === 'designations') && (
                                        <div className="input-group full-width">
                                            <label>Company Name</label>
                                            <select
                                                name="company"
                                                value={formFields.company || ''}
                                                onChange={(e) => setFormFields(f => ({ ...f, company: e.target.value }))}
                                                required
                                            >
                                                <option value="">Select Company</option>
                                                {companies.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                                            </select>
                                        </div>
                                    )}
                                    {activeTab === 'designations' && (
                                        <div className="input-group full-width">
                                            <label>Department</label>
                                            <select
                                                name="department"
                                                value={formFields.department || ''}
                                                onChange={(e) => setFormFields(f => ({ ...f, department: e.target.value }))}
                                                required
                                            >
                                                <option value="">Select Department</option>
                                                {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                                            </select>
                                        </div>
                                    )}
                                    <div className="input-group full-width">
                                        <label>{activeTab === 'policy-mgmt' ? 'Policy Name' : `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace('-', ' ')} Name`}</label>
                                        <input type="text" name="name" placeholder="Enter name" defaultValue={modalData?.name || modalData?.scope} required />
                                    </div>
                                    {activeTab === 'staff-management' && (
                                        <>
                                            <div className="input-group">
                                                <label>Staff Type</label>
                                                <select
                                                    name="type"
                                                    value={formFields.type || 'Staff'}
                                                    onChange={(e) => setFormFields(f => ({ ...f, type: e.target.value }))}
                                                    required
                                                >
                                                    <option value="Staff">Staff</option>
                                                    <option value="Sub Staff">Sub Staff</option>
                                                </select>
                                            </div>
                                            <div className="input-group">
                                                <label>Assignment Level</label>
                                                <select
                                                    name="assignment"
                                                    value={formFields.assignment || 'Designation'}
                                                    onChange={(e) => setFormFields(f => ({ ...f, assignment: e.target.value }))}
                                                    required
                                                >
                                                    <option value="Company">Company</option>
                                                    <option value="Department">Department</option>
                                                    <option value="Designation">Designation</option>
                                                    <option value="Individual">Individual</option>
                                                </select>
                                            </div>
                                        </>
                                    )}
                                    {activeTab !== 'company' && activeTab !== 'departments' && activeTab !== 'designations' && activeTab !== 'staff-management' && activeTab !== 'roles' && activeTab !== 'leave-types' && activeTab !== 'policy-mgmt' && (
                                        <div className="input-group">
                                            <label>Code / Prefix</label>
                                            <input type="text" name="code" placeholder="e.g. SGIC" defaultValue={modalData?.code} required />
                                        </div>
                                    )}

                                    {activeTab === 'company' && (
                                        <>
                                            <div className="input-group full-width">
                                                <label>Company Logo (URL or Profile Photo)</label>
                                                <div className="combined-logo-input" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                                    {selectedLogoFile && (
                                                        <img
                                                            src={URL.createObjectURL(selectedLogoFile)}
                                                            alt="Preview"
                                                            style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }}
                                                        />
                                                    )}
                                                    <input
                                                        type="text"
                                                        name="logo"
                                                        placeholder="Enter URL or initials"
                                                        defaultValue={modalData?.logo}
                                                        style={{ flex: 1 }}
                                                    />
                                                    <div className="file-upload-wrapper" style={{ position: 'relative', overflow: 'hidden', display: 'inline-block' }}>
                                                        <button type="button" className={`btn-${selectedLogoFile ? 'primary' : 'secondary'}`} style={{ padding: '8px 16px', fontSize: '12px', width: '120px', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                                                            {selectedLogoFile ? 'Change Photo' : 'Upload Photo'}
                                                        </button>
                                                        <input
                                                            type="file"
                                                            name="logoFile"
                                                            accept="image/*"
                                                            onChange={(e) => {
                                                                if (e.target.files && e.target.files[0]) {
                                                                    setSelectedLogoFile(e.target.files[0]);
                                                                }
                                                            }}
                                                            style={{ position: 'absolute', left: 0, top: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="input-group full-width">
                                                <label>Company Address</label>
                                                <textarea
                                                    name="address"
                                                    placeholder="Enter full address"
                                                    defaultValue={modalData?.address}
                                                    rows="3"
                                                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #e5e7eb', resize: 'vertical' }}
                                                ></textarea>
                                            </div>
                                        </>
                                    )}
                                    {activeTab === 'leave-types' && (
                                        <>
                                            <div className="input-group full-width">
                                                <label>Color Selection</label>
                                                <div className={`premium-color-picker-v3 ${showColorPicker ? 'picker-open' : ''}`}>
                                                    <div className="color-header-row">
                                                        <div
                                                            className="color-main-preview"
                                                            style={{ backgroundColor: formColor }}
                                                            onClick={() => setShowColorPicker(!showColorPicker)}
                                                            title="Click to select color"
                                                        ></div>
                                                        <div className="color-hex-display" onClick={() => setShowColorPicker(!showColorPicker)} style={{ cursor: 'pointer' }}>
                                                            <span className="hex-label">Selected:</span>
                                                            <span className="hex-value">{formColor.toUpperCase()}</span>
                                                            <Settings size={14} className={`toggle-icon ${showColorPicker ? 'rotate' : ''}`} />
                                                        </div>
                                                    </div>

                                                    {showColorPicker && (
                                                        <div className="picker-container fade-in">
                                                            {/* Saturation/Value Palette */}
                                                            <div
                                                                className="sv-palette"
                                                                style={{ backgroundColor: `hsl(${colorHSV.h}, 100%, 50%)` }}
                                                                onClick={handlePaletteClick}
                                                            >
                                                                <div className="sv-gradient-white"></div>
                                                                <div className="sv-gradient-black"></div>
                                                                <div className="sv-pointer" style={{ left: `${colorHSV.s}%`, top: `${100 - colorHSV.v}%` }}></div>
                                                            </div>

                                                            {/* Hue Slider and Controls */}
                                                            <div className="picker-controls">
                                                                <div className="picker-actions">
                                                                    <button type="button" className="eyedropper-btn"><Search size={16} /></button>
                                                                    <div className="circle-preview" style={{ backgroundColor: formColor }}></div>
                                                                    <div className="hue-slider-wrapper">
                                                                        <div className="hue-slider" onClick={handleHueClick}>
                                                                            <div className="hue-pointer" style={{ left: `${(colorHSV.h / 360) * 100}%` }}></div>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="rgb-inputs">
                                                                    {(() => {
                                                                        // Simple Hex to RGB for display
                                                                        const r = parseInt(formColor.slice(1, 3), 16) || 0;
                                                                        const g = parseInt(formColor.slice(3, 5), 16) || 0;
                                                                        const b = parseInt(formColor.slice(5, 7), 16) || 0;
                                                                        return (
                                                                            <>
                                                                                <div className="rgb-field">
                                                                                    <input type="text" value={r} readOnly />
                                                                                    <label>R</label>
                                                                                </div>
                                                                                <div className="rgb-field">
                                                                                    <input type="text" value={g} readOnly />
                                                                                    <label>G</label>
                                                                                </div>
                                                                                <div className="rgb-field">
                                                                                    <input type="text" value={b} readOnly />
                                                                                    <label>B</label>
                                                                                </div>
                                                                            </>
                                                                        );
                                                                    })()}
                                                                    <div className="rgb-toggle">
                                                                        <Settings size={14} />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Hidden input for form submission */}
                                                    <input type="hidden" name="color" value={formColor} />
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {activeTab === 'staff-levels' && (
                                        <>
                                            {'parentId' in (modalData || {}) || (modalData === null && activeTab === 'staff-levels' && false) ? (
                                                <input type="hidden" name="parentId" defaultValue={modalData?.parentId} />
                                            ) : null}
                                            {modalData && 'parentId' in modalData && (
                                                <div className="input-group full-width">
                                                    <label>Parent Level</label>
                                                    <select name="parentId" defaultValue={modalData.parentId} disabled>
                                                        {staffLevels.map(l => (
                                                            <option key={l.id} value={l.id}>{l.name}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            )}
                                        </>
                                    )}

                                    {activeTab === 'policy-mgmt' && (
                                        <>
                                            <div className="input-group full-width">
                                                <label>Select Template</label>
                                                <select name="templateId" defaultValue={modalData?.templateId} className="full-width">
                                                    <option value="">Select Template</option>
                                                    {policyTemplates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                                </select>
                                            </div>
                                        </>
                                    )}

                                    {activeTab === 'leave-policy-mgmt' && (
                                        <>
                                            <div className="input-group">
                                                <label>Staff Category Eligibility</label>
                                                <select name="eligibility" defaultValue={modalData?.eligibility || 'All'}>
                                                    <option value="All">All Staff</option>
                                                    <option value="Permanent">Permanent Only</option>
                                                    <option value="Trainees">Trainees Only</option>
                                                </select>
                                            </div>
                                            <div className="input-group">
                                                <label>Annual Days</label>
                                                <input type="number" name="annual" defaultValue={modalData?.annual || 20} />
                                            </div>
                                            <div className="input-group">
                                                <label>Sick Days</label>
                                                <input type="number" name="sick" defaultValue={modalData?.sick || 10} />
                                            </div>
                                            <div className="input-group">
                                                <label>Max Total Leave Days</label>
                                                <input type="number" name="maxLeaveDays" defaultValue={modalData?.maxLeaveDays || 30} />
                                            </div>
                                            <div className="input-group">
                                                <label>Policy Expiry Date</label>
                                                <input type="text" name="expiry" placeholder="e.g. Dec 31" defaultValue={modalData?.expiry} />
                                            </div>
                                            <div className="input-group">
                                                <label>Accrual Rules</label>
                                                <select name="accrualRules" defaultValue={modalData?.accrualRules || 'Monthly'}>
                                                    <option value="Monthly">Monthly Accrual</option>
                                                    <option value="Quarterly">Quarterly Accrual</option>
                                                    <option value="Annual">Annual Accrual</option>
                                                    <option value="N/A">None (Fixed)</option>
                                                </select>
                                            </div>
                                            <div className="input-group flex-items gap-2 pt-4">
                                                <input type="checkbox" name="accrual" defaultChecked={modalData?.accrual} id="enable-accrual" />
                                                <label htmlFor="enable-accrual" className="mb-0">Enable Auto-Accrual</label>
                                            </div>
                                            <div className="input-group flex-items gap-2 pt-4">
                                                <input type="checkbox" name="carryForward" defaultChecked={modalData?.carryForward} id="enable-carry" />
                                                <label htmlFor="enable-carry" className="mb-0">Enable Carry-forward</label>
                                            </div>
                                            <div className="input-group flex-items gap-2 pt-4">
                                                <input type="checkbox" name="advanceLeave" defaultChecked={modalData?.advanceLeave} id="enable-advance" />
                                                <label htmlFor="enable-advance" className="mb-0">Allow Advance Leave</label>
                                            </div>
                                        </>
                                    )}
                                    <div className="input-group">
                                        <label>Status</label>
                                        <select
                                            name="status"
                                            value={formFields.status || 'Active'}
                                            onChange={(e) => setFormFields(f => ({ ...f, status: e.target.value }))}
                                        >
                                            <option value="Active">Active</option>
                                            <option value="Inactive">Inactive</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary">
                                    {modalData?.id ? 'Update Details' :
                                        activeTab === 'policy-mgmt' ? 'Assign Policy' :
                                            activeTab === 'leave-policy-mgmt' ? 'Create Rule Set' :
                                                `Create ${activeTab.replace('-', ' ')}`}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Configuration;
