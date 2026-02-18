"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

async function fetchSession() {
    try {
        const res = await fetch('/api/auth/session');
        if (!res.ok) return null;
        const json = await res.json();
        return json.ok ? json.profile : null;
    } catch (e) {
        return null;
    }
}

export default function AuthNav() {
    const router = useRouter();
    const [profile, setProfile] = useState<{ id?: string; name?: string; email?: string; profilePhoto?: string } | null>(null);

    useEffect(() => {
        let mounted = true;
        fetchSession().then(p => { if (mounted) setProfile(p); }).catch(() => { });
        return () => { mounted = false };
    }, []);

    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        function onDoc(e: MouseEvent) {
            if (!ref.current) return;
            if (!(e.target instanceof Node)) return;
            if (!ref.current.contains(e.target)) setOpen(false);
        }
        document.addEventListener('click', onDoc);
        return () => document.removeEventListener('click', onDoc);
    }, []);

    function logout() {
        fetch('/api/auth/logout', { method: 'POST' }).finally(() => {
            setProfile(null);
            router.push('/');
        });
    }

    return (
        <nav className="flex items-center gap-4 text-sm text-slate-700">
            <a className="hover:text-slate-900" href="#causes">Causes</a>
            <a className="hover:text-slate-900" href="#how">How it works</a>
            <a className="text-sm text-slate-700 hover:text-slate-900" href="/donors">Donors</a>

            <div className="ml-3 h-6 border-l border-slate-200" />

            <a
                className="rounded-full bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-amber-500/30 transition hover:bg-amber-700"
                href="/donate"
            >
                Donate
            </a>

            {profile ? (
                <div className="relative ml-1 flex items-center gap-3" ref={ref}>
                    <button
                        onClick={() => setOpen(v => !v)}
                        className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 hover:border-slate-300"
                    >
                        <img src={profile.profilePhoto || '/default-avatar.svg'} alt="avatar" className="h-7 w-7 rounded-full object-cover" />
                        <span className="max-w-[9rem] truncate text-sm text-slate-800">{profile.name ?? profile.email}</span>
                    </button>

                    {open && (
                        <div className="absolute right-0 top-10 w-44 rounded-lg border border-slate-200 bg-white py-1 text-slate-800 shadow-lg">
                            <a href="/auth/profile" className="block px-3 py-2 text-sm hover:bg-slate-50">View profile</a>
                            <button onClick={logout} className="w-full px-3 py-2 text-left text-sm hover:bg-slate-50">Logout</button>
                        </div>
                    )}
                </div>
            ) : (
                <div className="flex items-center gap-3">
                    <a className="text-slate-700 hover:text-slate-900" href="/auth/login">Login</a>
                    <a
                        className="rounded-full border border-amber-600 bg-white px-4 py-2 text-sm font-semibold text-amber-700 transition hover:bg-amber-50"
                        href="/auth/signup"
                    >
                        Join
                    </a>
                </div>
            )}
        </nav>
    );
}
