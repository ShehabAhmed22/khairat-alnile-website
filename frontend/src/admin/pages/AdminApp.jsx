import React from "react";
import { useEffect, useState } from 'react';
import { getToken, clearToken } from '../../services/api';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import '../styles/admin.scss';

export default function AdminApp() {
  const [admin, setAdmin] = useState(() => (getToken() ? { name: '' } : null));

  useEffect(() => {
    const out = () => { clearToken(); setAdmin(null); };
    window.addEventListener('kn-logout', out);
    return () => window.removeEventListener('kn-logout', out);
  }, []);

  return (
    <div className="kn-admin">
      {admin ? <AdminDashboard admin={admin} onLogout={() => setAdmin(null)} /> : <AdminLogin onSuccess={setAdmin} />}
    </div>
  );
}
