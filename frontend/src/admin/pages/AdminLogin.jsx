import React from "react";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { login, setToken } from '../../services/api';

export default function AdminLogin({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const { accessToken, admin } = await login(email, password);
      setToken(accessToken);
      onSuccess(admin);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="kn-login">
      <motion.form className="kn-login__card" onSubmit={submit}
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <h1>خيرات النيل</h1>
        <p>تسجيل دخول لوحة التحكم</p>
        {error && <div className="kn-error" role="alert">{error}</div>}
        <label className="kn-field">البريد الإلكتروني
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" dir="ltr" />
        </label>
        <label className="kn-field">كلمة المرور
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" dir="ltr" />
        </label>
        <button className="kn-btn kn-btn--block" disabled={loading}>{loading ? 'جارٍ الدخول…' : 'دخول'}</button>
      </motion.form>
    </div>
  );
}
