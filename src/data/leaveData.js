export const LEAVE_REQUESTS = [
  { 
    id: 'LR-1001', 
    employee: 'Sarah Johnson', 
    type: 'Annual Leave', 
    startDate: '2025-12-20', 
    endDate: '2025-12-24', 
    days: 5, 
    reason: 'Family vacation', 
    status: 'Approved', 
    createdAt: 'Dec 19, 2024 9:00 AM',
    toName: 'David Lee',
    toEmail: 'david.lee@company.com',
    ccEmails: [{ name: 'HR Department', email: 'hr@company.com' }]
  },
  { 
    id: 'LR-1002', 
    employee: 'Michael Chen', 
    type: 'Sick Leave', 
    startDate: '2025-12-18', 
    endDate: '2025-12-19', 
    days: 2, 
    reason: 'Medical appointment', 
    status: 'Approved', 
    createdAt: 'Dec 17, 2024 3:15 PM',
    toName: 'David Lee',
    toEmail: 'david.lee@company.com',
    ccEmails: [{ name: 'HR Department', email: 'hr@company.com' }]
  },
  { 
    id: 'LR-1003', 
    employee: 'Emily Davis', 
    type: 'Personal Leave', 
    startDate: '2025-12-22', 
    endDate: '2025-12-23', 
    days: 2, 
    reason: 'Personal matters', 
    status: 'Pending', 
    createdAt: 'Dec 21, 2024 11:30 AM',
    toName: 'David Lee',
    toEmail: 'david.lee@company.com',
    ccEmails: [{ name: 'HR Department', email: 'hr@company.com' }]
  },
  { 
    id: 'LR-1004', 
    employee: 'James Wilson', 
    type: 'Annual Leave', 
    startDate: '2026-04-10', 
    endDate: '2026-04-12', 
    days: 3, 
    reason: 'Holiday', 
    status: 'Approved', 
    createdAt: 'Apr 05, 2026 10:00 AM',
    toName: 'David Lee',
    toEmail: 'david.lee@company.com',
    ccEmails: [{ name: 'HR Department', email: 'hr@company.com' }]
  }
];
