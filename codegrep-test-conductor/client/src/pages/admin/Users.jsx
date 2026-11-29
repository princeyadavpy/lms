import React, { useState, useEffect, useRef, useContext } from 'react';
import api from '../../api/axios';
import { AuthContext } from '../../contexts/AuthContext';
import {
    Users as UsersIcon,
    UserPlus,
    UploadCloud,
    Zap,
    Search,
    CheckCircle2,
    Trash2,
    X
} from 'lucide-react';

const ROLES = ['Student', 'Teacher', 'Recruiter', 'Admin'];

const roleBadge = (role, isActive = true) => {
    const colors = {
        Admin: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30',
        Teacher: 'bg-[var(--color-accent-soft)] text-[var(--color-primary)] border-[var(--border-subtle)]',
        Student: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
        Recruiter: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30',
    };
    const base = colors[role] || 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]';
    return `px-2.5 py-0.5 rounded-full border text-xs font-bold inline-flex items-center gap-1 ${base} ${!isActive ? 'opacity-50' : ''}`;
};

function parseCSV(text) {
    const lines = text.trim().split('\n').filter(Boolean);
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    return lines.slice(1).map(line => {
        const vals = line.split(',').map(v => v.trim());
        const obj = {};
        headers.forEach((h, i) => { obj[h] = vals[i] || ''; });
        return { name: obj.name, email: obj.email, password: obj.password || '', role: obj.role || 'Student' };
    }).filter(u => u.name && u.email);
}

function CreateUserModal({ onClose, onCreated }) {
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Student' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true); setError('');
        try {
            const res = await api.post('/admin/users', form);
            if (res.data.success) { onCreated(res.data.data); onClose(); }
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to create user');
        } finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-3xl w-full max-w-[460px] p-6 sm:p-5 shadow-2xl animate-scaleUp">
                <div className="flex justify-between items-center mb-6 pb-3 border-b border-[var(--border-subtle)]">
                    <h3 className="text-[var(--text-heading)] text-lg font-extrabold tracking-tight flex items-center gap-2 m-0">
                        <UserPlus className="w-5 h-5 text-[var(--color-primary)]" />
                        <span>Create New User</span>
                    </h3>
                    <button type="button" onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1.5 rounded-full hover:bg-[var(--bg-surface)] bg-transparent border-0 cursor-pointer">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={submit} className="flex flex-col gap-4">
                    {error && (
                        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 font-semibold p-3.5 rounded-xl text-xs">
                            {error}
                        </div>
                    )}
                    {[['Full Name', 'name', 'text', 'Jane Smith'], ['Email Address', 'email', 'email', 'jane@company.com'], ['Password', 'password', 'password', 'Min 6 characters']].map(([label, key, type, ph]) => (
                        <div key={key}>
                            <label className="block text-[var(--text-heading)] text-[11px] font-bold uppercase tracking-wider mb-1">{label}</label>
                            <input
                                value={form[key]}
                                onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                                type={type}
                                placeholder={ph}
                                required
                                className="th-input"
                            />
                        </div>
                    ))}
                    <div>
                        <label className="block text-[var(--text-heading)] text-[11px] font-bold uppercase tracking-wider mb-1">Account Role</label>
                        <select
                            value={form.role}
                            onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
                            className="th-input"
                        >
                            {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </div>
                    <div className="flex justify-end gap-3 pt-3 border-t border-[var(--border-subtle)] mt-2">
                        <button type="button" onClick={onClose} className="th-btn-outline text-xs">Cancel</button>
                        <button type="submit" disabled={loading} className="th-btn-primary text-xs">
                            {loading ? 'Creating...' : 'Create User'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function BulkImportModal({ onClose, onDone }) {
    const [rows, setRows] = useState([]);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const fileRef = useRef();

    const handleFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
            const parsed = parseCSV(ev.target.result);
            if (!parsed.length) setError('No valid user rows found. Required headers: name, email');
            else { setRows(parsed); setError(''); }
        };
        reader.readAsText(file);
    };

    const submit = async () => {
        setLoading(true); setError('');
        try {
            const res = await api.post('/admin/users/bulk', { users: rows });
            if (res.data.success) setResult(res.data.data);
        } catch (err) {
            setError(err.response?.data?.msg || 'Import failed');
        } finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-3xl w-full max-w-[560px] p-6 sm:p-5 shadow-2xl animate-scaleUp">
                <div className="flex justify-between items-center mb-6 pb-3 border-b border-[var(--border-subtle)]">
                    <h3 className="text-[var(--text-heading)] text-lg font-extrabold tracking-tight flex items-center gap-2 m-0">
                        <UploadCloud className="w-5 h-5 text-[var(--color-primary)]" />
                        <span>Bulk Import Users (CSV)</span>
                    </h3>
                    <button type="button" onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1.5 rounded-full hover:bg-[var(--bg-surface)] bg-transparent border-0 cursor-pointer">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                {error && <div className="bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 font-semibold p-3.5 rounded-xl text-xs mb-4">{error}</div>}
                {!result ? (
                    <>
                        <p className="text-xs text-[var(--text-muted)] mb-4 font-medium">Upload a CSV file with columns: <strong className="text-[var(--text-heading)]">name, email, password, role</strong></p>
                        <input
                            ref={fileRef}
                            type="file"
                            accept=".csv"
                            onChange={handleFile}
                            className="mb-4 block w-full text-xs text-[var(--text-muted)] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border file:border-[var(--border-subtle)] file:text-xs file:font-bold file:bg-[var(--bg-surface)] file:text-[var(--color-primary)] cursor-pointer"
                        />
                        {rows.length > 0 && (
                            <div className="mb-4 max-h-40 overflow-y-auto border border-[var(--border-subtle)] rounded-xl p-3 bg-[var(--bg-surface)] text-xs text-[var(--text-body)]">
                                <span className="font-bold text-[var(--color-primary)]">{rows.length} users ready to import</span>
                            </div>
                        )}
                        <div className="flex justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
                            <button type="button" onClick={onClose} className="th-btn-outline text-xs">Cancel</button>
                            <button type="button" onClick={submit} disabled={!rows.length || loading} className="th-btn-primary text-xs">
                                {loading ? 'Importing...' : `Import ${rows.length} Users`}
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-4">
                        <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
                        <h4 className="text-base font-extrabold text-[var(--text-heading)] mb-1">Import Complete</h4>
                        <p className="text-xs text-[var(--text-muted)] mb-4">Successfully processed user list.</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-4">
                                <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{result.created}</div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Created</div>
                            </div>
                            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-4">
                                <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">{result.skipped}</div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Skipped</div>
                            </div>
                        </div>
                        <button type="button" onClick={() => { onDone(); onClose(); }} className="th-btn-primary w-full justify-center">Done</button>
                    </div>
                )}
            </div>
        </div>
    );
}

function QuickInviteModal({ onClose, onDone }) {
    const [emails, setEmails] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const submit = async () => {
        setLoading(true); setError('');
        const list = emails.split(/[\n,]+/).map(e => e.trim()).filter(e => e.includes('@'));
        if (!list.length) { setError('Enter at least one valid email.'); setLoading(false); return; }
        try {
            const res = await api.post('/admin/users/quick-invite', { emails: list });
            if (res.data.success) setResult(res.data.data);
        } catch (err) { setError(err.response?.data?.msg || 'Invite failed'); }
        finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-3xl w-full max-w-[560px] p-6 sm:p-5 shadow-2xl animate-scaleUp">
                <div className="flex justify-between items-center mb-5 pb-3 border-b border-[var(--border-subtle)]">
                    <h3 className="text-[var(--text-heading)] text-lg font-extrabold tracking-tight flex items-center gap-2 m-0">
                        <Zap className="w-5 h-5 text-[var(--color-primary)]" />
                        <span>Quick Invite Students</span>
                    </h3>
                    <button type="button" onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1.5 rounded-full hover:bg-[var(--bg-surface)] bg-transparent border-0 cursor-pointer">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                {error && <div className="bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 font-semibold p-3.5 rounded-xl text-xs mb-4">{error}</div>}
                {!result ? (
                    <>
                        <div className="mb-4">
                            <label className="block text-[var(--text-heading)] text-[11px] font-bold uppercase tracking-wider mb-2">
                                Student Emails (comma or newline separated)
                            </label>
                            <textarea
                                value={emails}
                                onChange={e => setEmails(e.target.value)}
                                rows={6}
                                placeholder="student1@example.com, student2@example.com&#10;student3@example.com"
                                className="th-input font-mono text-xs resize-none"
                            />
                            <p className="text-[11px] text-[var(--text-muted)] font-medium mt-2">Passwords will be auto-generated. Duplicate emails are skipped.</p>
                        </div>
                        <div className="flex justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
                            <button type="button" onClick={onClose} className="th-btn-outline text-xs">Cancel</button>
                            <button type="button" onClick={submit} disabled={loading} className="th-btn-primary text-xs">
                                {loading ? 'Inviting...' : 'Invite Students'}
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-4">
                        <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
                        <h4 className="text-base font-extrabold text-[var(--text-heading)] mb-1">Invites Sent</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 mt-4">
                            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-4">
                                <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{result.created}</div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Created</div>
                            </div>
                            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-4">
                                <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">{result.skipped}</div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Skipped (Exists)</div>
                            </div>
                        </div>
                        <button type="button" onClick={() => { onDone(); onClose(); }} className="th-btn-primary w-full justify-center">Done</button>
                    </div>
                )}
            </div>
        </div>
    );
}

const Users = () => {
    useContext(AuthContext);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingRole, setEditingRole] = useState(null);
    const [showCreate, setShowCreate] = useState(false);
    const [showBulk, setShowBulk] = useState(false);
    const [showQuickInvite, setShowQuickInvite] = useState(false);
    const [search, setSearch] = useState('');
    const [filterRole, setFilterRole] = useState('All');

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await api.get('/admin/users');
            if (res.data.success) setUsers(res.data.data);
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Delete user "${name}"? This cannot be undone.`)) return;
        try {
            await api.delete(`/admin/users/${id}`);
            setUsers(prev => prev.filter(u => u._id !== id));
        } catch (err) { alert(err.response?.data?.msg || 'Failed to delete user'); }
    };

    const handleRoleChange = async (id, newRole) => {
        try {
            const res = await api.put(`/admin/users/${id}/role`, { role: newRole });
            if (res.data.success) setUsers(prev => prev.map(u => u._id === id ? { ...u, role: newRole } : u));
        } catch (err) { alert(err.response?.data?.msg || 'Failed to update role'); }
        finally { setEditingRole(null); }
    };

    const handleToggleStatus = async (id) => {
        try {
            const res = await api.patch(`/admin/users/${id}/toggle-status`);
            if (res.data.success) {
                setUsers(prev => prev.map(u => u._id === id ? { ...u, isActive: res.data.data.isActive } : u));
            }
        } catch (err) { alert(err.response?.data?.msg || 'Failed'); }
    };

    const filtered = users.filter(u => {
        const matchRole = filterRole === 'All' || u.role === filterRole;
        const matchSearch = !search || u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase());
        return matchRole && matchSearch;
    });

    return (
        <div className="space-y-4 pb-5">
            {showCreate && <CreateUserModal onClose={() => setShowCreate(false)} onCreated={u => { setUsers(prev => [u, ...prev]); }} />}
            {showBulk && <BulkImportModal onClose={() => setShowBulk(false)} onDone={fetchUsers} />}
            {showQuickInvite && <QuickInviteModal onClose={() => setShowQuickInvite(false)} onDone={fetchUsers} />}

            {/* Header */}
            <div className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fadeInUp">
                <div>
                    <h1 className="text-2xl font-extrabold text-[var(--text-heading)] tracking-tight flex items-center gap-2.5 m-0">
                        <UsersIcon className="w-6 h-6 text-[var(--color-primary)]" />
                        <span>User Management</span>
                    </h1>
                    <p className="text-xs text-[var(--text-muted)] font-medium mt-1 m-0">
                        {users.length} total users registered across institutions • {filtered.length} currently shown
                    </p>
                </div>
                <div className="flex items-center gap-2.5 flex-wrap">
                    <button type="button" onClick={() => setShowQuickInvite(true)} className="th-btn-outline text-xs">
                        <Zap className="w-3.5 h-3.5 text-amber-500" />
                        <span>Quick Invite</span>
                    </button>
                    <button type="button" onClick={() => setShowBulk(true)} className="th-btn-outline text-xs">
                        <UploadCloud className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                        <span>Bulk Import</span>
                    </button>
                    <button type="button" onClick={() => setShowCreate(true)} className="th-btn-primary text-xs">
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Add User</span>
                    </button>
                </div>
            </div>

            {/* Main Table Card */}
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden">
                <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 flex flex-wrap items-center justify-between gap-3">
                    <div className="relative flex-1 min-w-[220px]">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                        <input
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="th-input pl-9 text-xs"
                        />
                    </div>
                    <div className="flex items-center gap-1.5 overflow-x-auto">
                        {['All', ...ROLES].map(r => (
                            <button
                                type="button"
                                key={r}
                                onClick={() => setFilterRole(r)}
                                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                                    filterRole === r
                                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                                }`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="hl-spinner w-8 h-8" />
                    </div>
                ) : error ? (
                    <div className="flex items-center justify-center h-64 text-rose-600 dark:text-rose-400 font-bold text-sm">{error}</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="hl-table">
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Joined</th>
                                    <th className="text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center p-6 text-[var(--text-muted)] font-medium">
                                            No users match your criteria.
                                        </td>
                                    </tr>
                                ) : (
                                    filtered.map(user => (
                                        <tr key={user._id} className={!user.isActive ? 'opacity-60' : ''}>
                                            <td>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-xl bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)] flex items-center justify-center font-extrabold text-xs shrink-0">
                                                        {user.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span className="font-bold text-[var(--text-heading)]">{user.name}</span>
                                                </div>
                                            </td>
                                            <td className="font-medium text-[var(--text-body)]">{user.email}</td>
                                            <td>
                                                {editingRole === user._id ? (
                                                    <select
                                                        autoFocus
                                                        defaultValue={user.role}
                                                        onChange={e => handleRoleChange(user._id, e.target.value)}
                                                        onBlur={() => setEditingRole(null)}
                                                        className="th-input text-xs py-1 px-2.5 w-32 font-bold"
                                                    >
                                                        {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                                                    </select>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        onClick={() => setEditingRole(user._id)}
                                                        title="Click to change role"
                                                        className="cursor-pointer bg-transparent border-0 p-0"
                                                    >
                                                        <span className={roleBadge(user.role, user.isActive !== false)}>{user.role}</span>
                                                    </button>
                                                )}
                                            </td>
                                            <td>
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggleStatus(user._id)}
                                                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                                                        user.isActive !== false
                                                            ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                                            : 'bg-[var(--bg-elevated)] text-[var(--text-muted)] border-[var(--border-subtle)]'
                                                    }`}
                                                >
                                                    {user.isActive !== false ? 'Active' : 'Inactive'}
                                                </button>
                                            </td>
                                            <td className="text-xs text-[var(--text-muted)] font-medium whitespace-nowrap">
                                                {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                                            </td>
                                            <td className="text-right">
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(user._id, user.name)}
                                                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 bg-transparent border-0 transition-colors cursor-pointer"
                                                    title="Delete user"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Users;
