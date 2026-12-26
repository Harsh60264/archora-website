import { useEffect, useState, type FormEvent } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router';
import type { Session, SupabaseClient } from '@supabase/supabase-js';
import { AdminPage } from './AdminPage';
import {
  loadArticles,
  loadInquiries,
  saveArticles,
  saveInquiries,
  type ConsultationInquiry,
} from '../lib/archoraStore';
import { getSupabaseClient } from '../lib/supabase';
import type { JournalArticle } from '../data/archoraData';
import '../index.css';

export function AdminRoute() {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [articles, setArticles] = useState<JournalArticle[]>([]);
  const [inquiries, setInquiries] = useState<ConsultationInquiry[]>([]);
  const [dataError, setDataError] = useState('');
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    let client: SupabaseClient;
    try {
      client = getSupabaseClient();
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Supabase is not configured.');
      setCheckingSession(false);
      return;
    }
    let active = true;
    client.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setAuthError(error.message);
      setSession(data.session);
      setCheckingSession(false);
    });

    const { data } = client.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setIsAdmin(false);
      setAuthError('');
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session) {
      setIsAdmin(false);
      return;
    }
    let active = true;
    setCheckingAdmin(true);
    getSupabaseClient()
      .rpc('is_archora_admin')
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setAuthError(`Could not verify admin access: ${error.message}`);
          setIsAdmin(false);
        } else if (!data) {
          setAuthError('This account is not authorized for ARCHORA Admin. Add its user ID to archora_admins in Supabase.');
          setIsAdmin(false);
        } else {
          setIsAdmin(true);
          setAuthError('');
        }
        setCheckingAdmin(false);
      });
    return () => {
      active = false;
    };
  }, [session]);

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    setLoadingData(true);
    Promise.all([loadArticles(), loadInquiries()])
      .then(([loadedArticles, loadedInquiries]) => {
        if (!active) return;
        setArticles(loadedArticles);
        setInquiries(loadedInquiries);
        setDataError('');
      })
      .catch((error: unknown) => {
        if (active) setDataError(error instanceof Error ? error.message : 'Could not load admin data.');
      })
      .finally(() => {
        if (active) setLoadingData(false);
      });
    return () => {
      active = false;
    };
  }, [isAdmin]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError('');
    setBusy(true);
    try {
      const { data, error } = await getSupabaseClient().auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      setSession(data.session);
      setPassword('');
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Could not sign in.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    const { error } = await getSupabaseClient().auth.signOut();
    if (error) setAuthError(`Could not sign out: ${error.message}`);
    else {
      setSession(null);
      setIsAdmin(false);
    }
  };

  const handleArticlesChange = async (next: JournalArticle[]) => {
    const persisted = await saveArticles(next);
    setArticles(persisted);
  };

  const handleInquiriesChange = async (next: ConsultationInquiry[]) => {
    await saveInquiries(next);
    setInquiries(next);
  };

  if (checkingSession || (session && checkingAdmin)) {
    return <div className="archora-admin-root min-h-screen grid place-items-center text-slate-300">Checking admin access…</div>;
  }

  if (!session || !isAdmin) {
    return (
      <div className="archora-admin-root min-h-screen grid place-items-center px-4 py-10">
        <Helmet>
          <meta name="robots" content="noindex, nofollow" />
          <title>Admin Sign In | ARCHORA</title>
        </Helmet>
        <section className="glass-panel w-full max-w-md rounded-3xl p-7 sm:p-9">
          <h1 className="text-2xl font-semibold text-white">ARCHORA Admin</h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">Sign in with the admin account created in Supabase Authentication.</p>
          {session && !isAdmin ? (
            <>
              {authError && <p role="alert" className="mt-4 rounded-lg bg-rose-500/10 p-3 text-sm text-rose-200">{authError}</p>}
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="btn-gold mt-6 w-full rounded-full py-3 font-semibold"
              >
                Sign out
              </button>
            </>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <label className="block text-sm text-slate-300">
                Email
                <input
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sky-200/20 bg-[#0a1830] px-4 py-3 text-white"
                />
              </label>
              <label className="block text-sm text-slate-300">
                Password
                <input
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sky-200/20 bg-[#0a1830] px-4 py-3 text-white"
                />
              </label>
              {authError && <p role="alert" className="rounded-lg bg-rose-500/10 p-3 text-sm text-rose-200">{authError}</p>}
              <button type="submit" disabled={busy} className="btn-gold w-full rounded-full py-3 font-semibold disabled:opacity-60">
                {busy ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="archora-admin-root min-h-screen">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
        <title>Admin Studio | ARCHORA</title>
      </Helmet>
      {dataError ? (
        <div role="alert" className="mx-auto mt-10 max-w-3xl rounded-xl border border-rose-400/40 bg-rose-500/10 p-4 text-rose-100">
          {dataError}
        </div>
      ) : loadingData ? (
        <div className="grid min-h-screen place-items-center text-slate-300">Loading admin data…</div>
      ) : (
        <AdminPage
          articles={articles}
          inquiries={inquiries}
          onArticlesChange={handleArticlesChange}
          onInquiriesChange={handleInquiriesChange}
          onNavigate={(route) => navigate(route)}
          onPreviewArticle={(article) => navigate(`/journal/${article.slug}`)}
          onLogout={() => void handleLogout()}
          userEmail={session.user.email ?? 'admin'}
        />
      )}
    </div>
  );
}
