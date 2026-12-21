import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { submitMessage } from '../../services/api';
import './contact.scss';

const PHONE_RE = /^\+?[0-9\s-]{8,15}$/;
const toLatinDigits = (s) => s.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
const EMPTY = { name: '', phone: '', comment: '' };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'الاسم مطلوب (حرفان على الأقل)';
  if (!PHONE_RE.test(toLatinDigits(f.phone.trim()))) e.phone = 'رقم الهاتف غير صالح';
  if (f.comment.trim().length < 5) e.comment = 'اكتب رسالة لا تقل عن 5 أحرف';
  return e;
}

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    setServerError('');
    if (Object.keys(errs).length) return;
    setLoading(true);
    try {
      await submitMessage({
        name: form.name.trim(),
        phone: toLatinDigits(form.phone.trim()),
        comment: form.comment.trim(),
      });
      setForm(EMPTY);
      setDone(true);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      id="contact-form"
      className="kn-form-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      {done ? (
        <div className="kn-form__done">
          <CheckCircle2 size={56} />
          <h3>تم إرسال رسالتك بنجاح</h3>
          <p>شكرًا لتواصلك مع خيرات النيل، سنراجع رسالتك ونتواصل معك قريبًا.</p>
          <button type="button" className="btn btn-gold" onClick={() => setDone(false)}>
            إرسال رسالة أخرى
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <h3>أرسل تعليقًا أو اقتراحًا</h3>
          <p className="kn-form__sub">يسعدنا استقبال آرائكم وملاحظاتكم.</p>

          {serverError && <div className="kn-form__alert" role="alert">{serverError}</div>}

          <div className="kn-form__grid">
            <label>الاسم
              <input value={form.name} onChange={set('name')} maxLength={100} autoComplete="name" />
              {errors.name && <small>{errors.name}</small>}
            </label>
            <label>رقم الهاتف
              <input value={form.phone} onChange={set('phone')} inputMode="tel" dir="ltr" maxLength={20} autoComplete="tel" />
              {errors.phone && <small>{errors.phone}</small>}
            </label>
            <label className="kn-form__full">التعليق أو الرسالة
              <textarea rows={4} value={form.comment} onChange={set('comment')} maxLength={2000} />
              {errors.comment && <small>{errors.comment}</small>}
            </label>
          </div>

          <button type="submit" className="btn btn-gold" disabled={loading}>
            {loading ? 'جارٍ الإرسال…' : 'إرسال'}
          </button>
        </form>
      )}
    </motion.div>
  );
}
