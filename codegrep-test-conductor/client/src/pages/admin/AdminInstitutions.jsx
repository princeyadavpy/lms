import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import ScrollReveal from '../../components/ui/ScrollReveal';
import { Plus, Building2, Search, X } from 'lucide-react';

const AdminInstitutions = () => {
    const [institutions, setInstitutions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const [form, setForm] = useState({
        name: '',
        code: '',
        domain: '',
        type: 'University',
        plan: 'enterprise',
        contactPerson: '',
        contactEmail: '',
        contactPhone: '',
        address: ''
    });
    const [createLoading, setCreateLoading] = useState(false);
    const [createError, setCreateError] = useState('');

    const fetchInstitutions = async () => {
        try {
            setLoading(true);
            const res = await api.get('/institutions');
            if (res.data.success) {
                setInstitutions(res.data.data);
            }
        } catch (err) {
            console.error('Failed to load institutions:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInstitutions();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        setCreateLoading(true);
        setCreateError('');
        try {
            const res = await api.post('/institutions', form);
            if (res.data.success) {
                setShowCreateModal(false);
                setForm({
                    name: '',
                    code: '',
                    domain: '',
                    type: 'University',
                    plan: 'enterprise',
                    contactPerson: '',
                    contactEmail: '',
                    contactPhone: '',
                    address: ''
                });
                fetchInstitutions();
            }
        } catch (err) {
            setCreateError(err.response?.data?.msg || 'Failed to create institution');
        } finally {
            setCreateLoading(false);
        }
    };

    const filtered = institutions.filter(inst =>
        inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inst.code?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-4 pb-5">
            {/* Header */}
            <div className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fadeInUp">
                <div>
                    <h1 className="text-2xl font-extrabold text-[var(--text-heading)] tracking-tight flex items-center gap-2.5 m-0">
                        <Building2 className="w-6 h-6 text-[var(--color-primary)]" />
                        <span>Institution &amp; College Management</span>
                    </h1>
                    <p className="text-xs text-[var(--text-muted)] font-medium mt-1 m-0">
                        Onboard universities, configure multi-tenant boundaries, and manage academic cohorts.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Search colleges..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="th-input pl-9 w-56"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowCreateModal(true)}
                        className="th-btn-primary"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Onboard Institution</span>
                    </button>
                </div>
            </div>

            {/* Institutions Grid */}
            {loading ? (
                <div className="flex h-64 items-center justify-center">
                    <div className="hl-spinner w-8 h-8" />
                </div>
            ) : filtered.length === 0 ? (
                <div className="rounded-2xl p-4 text-center bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    <Building2 className="w-12 h-12 text-[var(--text-muted)] opacity-50 mx-auto mb-3" />
                    <p className="text-base font-bold text-[var(--text-heading)] m-0">No institutions found</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1 m-0">Try adjusting your search or onboard a new institution above.</p>
                </div>
            ) : (
                <ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filtered.map((inst) => (
                            <div
                                key={inst._id}
                                className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col justify-between space-y-4 hover:border-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] transition-all duration-200"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                                            {inst.code}
                                        </span>
                                        <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                                            {inst.type}
                                        </span>
                                    </div>

                                    <h3 className="text-base font-bold text-[var(--text-heading)] m-0">{inst.name}</h3>
                                    {inst.domain && (
                                        <p className="text-xs font-medium text-[var(--text-muted)] m-0">{inst.domain}</p>
                                    )}

                                    <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[var(--border-subtle)] text-xs">
                                        <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                                            <span className="text-[10px] text-[var(--text-muted)] uppercase font-bold block mb-0.5">Active Batches</span>
                                            <span className="text-base font-extrabold text-[var(--color-primary)]">{inst.stats?.batchCount || 0}</span>
                                        </div>
                                        <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                                            <span className="text-[10px] text-[var(--text-muted)] uppercase font-bold block mb-0.5">Enrolled Students</span>
                                            <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">{inst.stats?.studentCount || 0}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                                    <span className="text-[var(--text-muted)] font-medium">Contact: {inst.contactPerson || 'Coordinator'}</span>
                                    <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-bold bg-emerald-500/12 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        Active
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollReveal>
            )}

            {/* Modal: Onboard New Institution */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-fadeIn">
                    <div className="w-full max-w-lg rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-6 sm:p-5 space-y-5 animate-scaleUp">
                        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                            <h3 className="text-lg font-extrabold text-[var(--text-heading)] flex items-center gap-2 m-0">
                                <Building2 className="w-5 h-5 text-[var(--color-primary)]" />
                                <span>Onboard College / Institution</span>
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowCreateModal(false)}
                                className="text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1.5 rounded-full hover:bg-[var(--bg-surface)] bg-transparent border-0 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {createError && (
                            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-700 dark:text-rose-300 font-semibold">
                                {createError}
                            </div>
                        )}

                        <form onSubmit={handleCreate} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Institution Name</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. Shoolini University"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        className="th-input text-xs"
                                    />
                                </div>
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Code / Abbr</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. SHOOLINI"
                                        value={form.code}
                                        onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                                        className="th-input text-xs uppercase font-mono"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Domain</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. shoolini.edu"
                                        value={form.domain}
                                        onChange={(e) => setForm({ ...form, domain: e.target.value })}
                                        className="th-input text-xs"
                                    />
                                </div>
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Type</label>
                                    <select
                                        value={form.type}
                                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                                        className="th-input text-xs"
                                    >
                                        <option value="University">University</option>
                                        <option value="College">College</option>
                                        <option value="Institute">Institute</option>
                                        <option value="TrainingPartner">Training Partner</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Contact Person</label>
                                    <input
                                        type="text"
                                        placeholder="Dean / Coordinator"
                                        value={form.contactPerson}
                                        onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                                        className="th-input text-xs"
                                    />
                                </div>
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Contact Email</label>
                                    <input
                                        type="email"
                                        placeholder="academics@college.edu"
                                        value={form.contactEmail}
                                        onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                                        className="th-input text-xs"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="th-btn-outline text-xs"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={createLoading}
                                    className="th-btn-primary text-xs"
                                >
                                    {createLoading ? 'Saving...' : 'Save Institution'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminInstitutions;
