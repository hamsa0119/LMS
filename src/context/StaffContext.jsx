import React, { createContext, useContext, useState, useEffect } from 'react';

const StaffContext = createContext();

export const StaffProvider = ({ children }) => {
    const [staffLevels, setStaffLevels] = useState([
        { id: 1, name: 'Staff', code: 'STF', status: 'Active' },
        { id: 2, name: 'Sub Staff', code: 'SSTF', status: 'Active' }
    ]);

    const [staffSubLevels, setStaffSubLevels] = useState([
        { id: 1, parentId: 1, name: 'Permanent Staff', code: 'PS', status: 'Active' },
        { id: 2, parentId: 1, name: 'Temporary Staff', code: 'TS', status: 'Active' },
        { id: 3, parentId: 1, name: 'Domestic Staff', code: 'DS', status: 'Active' },
        { id: 4, parentId: 1, name: 'Supervisor', code: 'SUP', status: 'Active' },
        { id: 5, parentId: 2, name: 'Junior Staff', code: 'JS', status: 'Active' }
    ]);

    const addStaffLevel = (level) => {
        setStaffLevels(prev => [...prev, { ...level, id: Date.now() }]);
    };

    const updateStaffLevel = (id, updatedLevel) => {
        setStaffLevels(prev => prev.map(lvl => lvl.id === id ? { ...lvl, ...updatedLevel } : lvl));
    };

    const deleteStaffLevel = (id) => {
        setStaffLevels(prev => prev.filter(lvl => lvl.id !== id));
        setStaffSubLevels(prev => prev.filter(sub => sub.parentId !== id));
    };

    const addStaffSubLevel = (subLevel) => {
        setStaffSubLevels(prev => [...prev, { ...subLevel, id: Date.now() }]);
    };

    const updateStaffSubLevel = (id, updatedSubLevel) => {
        setStaffSubLevels(prev => prev.map(sub => sub.id === id ? { ...sub, ...updatedSubLevel } : sub));
    };

    const deleteStaffSubLevel = (id) => {
        setStaffSubLevels(prev => prev.filter(sub => sub.id !== id));
    };

    return (
        <StaffContext.Provider value={{
            staffLevels,
            staffSubLevels,
            addStaffLevel,
            updateStaffLevel,
            deleteStaffLevel,
            addStaffSubLevel,
            updateStaffSubLevel,
            deleteStaffSubLevel
        }}>
            {children}
        </StaffContext.Provider>
    );
};

export const useStaff = () => {
    const context = useContext(StaffContext);
    if (!context) {
        throw new Error('useStaff must be used within a StaffProvider');
    }
    return context;
};
