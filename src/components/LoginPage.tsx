import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  loginWithEmail,
  signInWithGoogleDeveloperOnly,
  type CloudSyncState,
  type EmailAuthMode,
} from '../lib/cloudSync';

interface LoginPageProps {
  cloudState: CloudSyncState;
  onClose: () => void;
}

const field =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 dark:border-[#313644] dark:bg-[#1b1e24] dark:text-slate-100';

export const LoginPage: React.FC<LoginPageProps> = ({ cloudState, onClose }) => {
  const [mode, setMode] = useState<EmailAuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');

  const submit = async (next: EmailAuthMode) => {
    setNotice('');
    const ok = await loginWithEmail(next, email.trim(), password);
    if (ok && next === 'reset') setNotice('Check your email (and spam) for the reset link.');
    else if (ok) onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-[#f5f6fa] px-6 py-12 dark:bg-[#111318]">
      <form
        className="mx-auto flex max-w-sm flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          void submit(mode);
        }}
      >
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {mode === 'signup' ? 'Create account' : 'Log in'}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Save your study progress and restore it on any phone.
        </p>
        <input className={field} type="email" required autoComplete="email" placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className={field} type="password" required minLength={6} placeholder="Password (6+ characters)"
          autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
          value={password} onChange={(e) => setPassword(e.target.value)} />
        {cloudState.error && <p role="alert" className="text-sm text-rose-600">{cloudState.error}</p>}
        {notice && <p className="text-sm text-emerald-600">{notice}</p>}
        <button type="submit" disabled={cloudState.busy}
          className="rounded-xl bg-[#0099FF] py-3 font-semibold text-white disabled:opacity-60">
          {cloudState.busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Log in'}
        </button>
        <button type="button" className="py-1 text-sm text-[#0099FF]"
          onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}>
          {mode === 'signup' ? 'I already have an account' : 'New here? Create an account'}
        </button>
        <button type="button" className="py-1 text-sm text-slate-500" disabled={cloudState.busy || !email}
          onClick={() => void submit('reset')}>
          Forgot password? (type your email first)
        </button>
        <button type="button" disabled={cloudState.busy}
          className="rounded-xl border border-slate-300 py-3 text-sm font-semibold text-slate-800 dark:border-[#313644] dark:text-slate-100"
          onClick={() => void signInWithGoogleDeveloperOnly()}>
          Continue with Google
        </button>
        <button type="button" className="py-2 text-sm text-slate-500" onClick={onClose}>
          Back
        </button>
        <p className="text-center text-xs text-slate-400">Login version 4</p>
      </form>
    </div>,
    document.body
  );
};
