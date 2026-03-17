import React, { useState } from 'react';
import { Download, Filter, BarChart2, PieChart as PieChartIcon, TrendingUp } from 'lucide-react';
import './Reports.css';

const Reports = () => {
    const [reportType, setReportType] = useState('company');
    const [isFiltering, setIsFiltering] = useState(false);
    const [filters, setFilters] = useState({ userType: 'all', subType: '' });

    const handleExport = () => {
        alert('Generating report... Your download will start shortly.');
        // Simulate download
        setTimeout(() => {
            console.log('Report exported as CSV');
        }, 1500);
    };

    const handleFilter = () => {
        setIsFiltering(true);
        setTimeout(() => {
            setIsFiltering(false);
            alert('Filters applied successfully.');
        }, 800);
    };

    return (
        <div className="page-container fade-in">
            <div className="page-header flex-between">
                <div className="header-text-group">
                    <h1>Leave Reports & Analytics</h1>
                    <p>Generate and view comprehensive leave data across the organization.</p>
                </div>
                <div className="header-actions">
                    <button className="btn-primary-standard" onClick={handleExport}>
                        <Download size={18} /> Export CSV
                    </button>
                </div>
            </div>

            <div className="reports-controls-premium card">
                <div className="filters-grid-row">
                    <div className="control-group">
                        <label>Report Type</label>
                        <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
                            <option value="company">Company Summary</option>
                            <option value="department">Dept Analytics</option>
                            <option value="employee">User Balances</option>
                        </select>
                    </div>
                    <div className="control-group">
                        <label>Time Period</label>
                        <select>
                            <option value="current_month">Current Month</option>
                            <option value="last_month">Last Month</option>
                            <option value="ytd">Year to Date</option>
                            <option value="custom">Custom Range</option>
                        </select>
                    </div>
                    <div className="control-group">
                        <label>User Type</label>
                        <select value={filters.userType} onChange={(e) => setFilters({ ...filters, userType: e.target.value, subType: '' })}>
                            <option value="all">All Types</option>
                            <option value="Staff">Staff Members</option>
                            <option value="Trainees">Trainees</option>
                        </select>
                    </div>
                    <div className="control-group">
                        <label>Department</label>
                        <select disabled={reportType === 'employee'}>
                            <option value="all">All Departments</option>
                            <option value="engineering">Engineering</option>
                            <option value="hr">HR</option>
                        </select>
                    </div>
                    <div className="filter-actions-group">
                        <button className="btn-apply-filters" onClick={handleFilter} disabled={isFiltering}>
                            <Filter size={18} /> {isFiltering ? 'Filtering...' : 'Apply Filters'}
                        </button>
                    </div>
                </div>
            </div>

            <div className="reports-content">
                {/* Mock Charts Section */}
                <div className="charts-grid">
                    <div className="card chart-card fade-in">
                        <div className="chart-header">
                            <h3>Leave Types Distribution</h3>
                            <PieChartIcon size={20} className="text-muted" />
                        </div>
                        <div className="chart-placeholder">
                            <div className="mock-pie-chart"></div>
                            <div className="chart-legend">
                                <span><span className="dot blue"></span> Annual (45%)</span>
                                <span><span className="dot orange"></span> Sick (30%)</span>
                                <span><span className="dot purple"></span> Casual (25%)</span>
                            </div>
                        </div>
                    </div>
                    <div className="card chart-card fade-in">
                        <div className="chart-header">
                            <h3>Monthly Leave Trends</h3>
                            <TrendingUp size={20} className="text-muted" />
                        </div>
                        <div className="chart-placeholder">
                            <div className="mock-bar-chart">
                                <div className="bar" style={{ height: '40%' }}></div>
                                <div className="bar" style={{ height: '60%' }}></div>
                                <div className="bar" style={{ height: '30%' }}></div>
                                <div className="bar" style={{ height: '80%' }}></div>
                                <div className="bar" style={{ height: '50%' }}></div>
                            </div>
                            <div className="chart-labels">
                                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Data Table Section */}
                <div className="table-card mt-4 fade-in">
                    <div className="table-header flex-between mb-4">
                        <h2>Detailed Report Data ({reportType === 'company' ? 'Company-wide' : reportType === 'department' ? 'Department-wise' : 'Employee-wise'})</h2>
                    </div>
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>{reportType === 'employee' ? 'Employee Name' : reportType === 'department' ? 'Department' : 'Category'}</th>
                                    <th>Total Employees</th>
                                    <th>Total Leaves (YTD)</th>
                                    <th>Pending Approvals</th>
                                    <th>Avg Balance</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="font-medium">Engineering</td>
                                    <td>45</td>
                                    <td>120 days</td>
                                    <td>3</td>
                                    <td>14 days</td>
                                </tr>
                                <tr>
                                    <td className="font-medium">Human Resources</td>
                                    <td>12</td>
                                    <td>35 days</td>
                                    <td>0</td>
                                    <td>18 days</td>
                                </tr>
                                <tr>
                                    <td className="font-medium">Design</td>
                                    <td>8</td>
                                    <td>22 days</td>
                                    <td>1</td>
                                    <td>16 days</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
