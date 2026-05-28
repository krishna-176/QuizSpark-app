import { createContext, useContext, useState, useEffect } from 'react';

const RoleContext = createContext(null);

export function RoleProvider({ children }) {
  const [role, setRole] = useState(() => {
    return sessionStorage.getItem('quizspark_role') || null;
  });

  useEffect(() => {
    if (role) {
      sessionStorage.setItem('quizspark_role', role);
    } else {
      sessionStorage.removeItem('quizspark_role');
    }
  }, [role]);

  const switchRole = (newRole) => setRole(newRole);
  const clearRole = () => setRole(null);

  return (
    <RoleContext.Provider value={{ role, switchRole, clearRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
