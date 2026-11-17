import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  CheckCircle, 
  XCircle, 
  UserCheck, 
  Inbox, 
  Users, 
  Clock, 
  Trash2, 
  Search, 
  Sparkles, 
  LogOut, 
  Tv, 
  Mail, 
  Phone, 
  Globe, 
  Check, 
  RefreshCw,
  Lock
} from 'lucide-react';
import { UserAccount, HelplineQuery } from '../types';
import appLogoImg from '../assets/images/app_gold_logo_1788750516306.jpg';

interface SuperAdminDashboardProps {
  onLogout: () => void;
  onLaunchSignage: () => void;
}

export function SuperAdminDashboard({
  onLogout,
  onLaunchSignage
}: SuperAdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'queries'>('pending');
  const [pendingAccounts, setPendingAccounts] = useState<UserAccount[]>([]);
  const [approvedUsers, setApprovedUsers] = useState<UserAccount[]>([]);
  const [helplineQueries, setHelplineQueries] = useState<HelplineQuery[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Load data from localStorage
  const loadData = () => {
    const pend: UserAccount[] = JSON.parse(localStorage.getItem('adnex_saas_pending_accounts') || '[]');
    const appr: UserAccount[] = JSON.parse(localStorage.getItem('adnex_saas_users') || '[]');
    const quer: HelplineQuery[] = JSON.parse(localStorage.getItem('adnex_saas_helpline_queries') || '[]');

    setPendingAccounts(pend);
    setApprovedUsers(appr);
    setHelplineQueries(quer);
  };

  useEffect(() => {
    loadData();
  }, []);

  // Approve Account Request
  const handleApproveAccount = (account: UserAccount) => {
    // 1. Move to approved users
    const updatedApproved = [...approvedUsers, { ...account, status: 'approved' as const, plan: 'trial' as const }];
    setApprovedUsers(updatedApproved);
    localStorage.setItem('adnex_saas_users', JSON.stringify(updatedApproved));

    // 2. Remove from pending accounts
    const updatedPending = pendingAccounts.filter(a => a.id !== account.id);
    setPendingAccounts(updatedPending);
    localStorage.setItem('adnex_saas_pending_accounts', JSON.stringify(updatedPending));
  };

  // Reject Account Request
  const handleRejectAccount = (id: string) => {
    const updatedPending = pendingAccounts.filter(a => a.id !== id);
    setPendingAccounts(updatedPending);
    localStorage.setItem('adnex_saas_pending_accounts', JSON.stringify(updatedPending));
  };

  // Toggle User Plan Status
  const handleTogglePlan = (userId: string) => {
    const updated = approvedUsers.map(u => {
      if (u.id === userId) {
        const nextPlan = u.plan === 'active' ? 'expired' : u.plan === 'trial' ? 'active' : 'active';
        return { ...u, plan: nextPlan as 'trial' | 'active' | 'expired' };
      }
      return u;
    });
    setApprovedUsers(updated);
    localStorage.setItem('adnex_saas_users', JSON.stringify(updated));
  };

  // Toggle / Override Shop Name Lock Status
  const handleToggleShopNameLock = (userId: string) => {
    const updated = approvedUsers.map(u => {
      if (u.id === userId) {
        const currentLock = u.shopNameLocked ?? false;
        return {
          ...u,
          shopNameLocked: !currentLock,
          shopNameEditCount: !currentLock ? 1 : 0
        };
      }
      return u;
    });
    setApprovedUsers(updated);
    localStorage.setItem('adnex_saas_users', JSON.stringify(updated));
  };

  // Delete User
  const handleDeleteUser = (userId: string) => {
    const updated = approvedUsers.filter(u => u.id !== userId);
    setApprovedUsers(updated);
    localStorage.setItem('adnex_saas_users', JSON.stringify(updated));
  };

  // Delete Helpline Query
  const handleDeleteQuery = (queryId: string) => {
    const updated = helplineQueries.filter(q => q.id !== queryId);
    setHelplineQueries(updated);
    localStorage.setItem('adnex_saas_helpline_queries', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col font-sans">
      
      {/* SUPER ADMIN TOP BAR */}
      <header className="bg-charcoal-900 border-b border-gold-500/40 px-6 py-4 flex items-center justify-between shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-amber-700 p-0.5 shadow-[0_0_15px_rgba(212,175,55,0.4)] overflow-hidden">
            <div className="w-full h-full bg-black rounded-[10px] overflow-hidden flex items-center justify-center">
              <img src={appLogoImg} alt="Adnex Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-serif font-black text-gold-300">
                Adnex Super Admin Control Center
              </h1>
              <span className="bg-rose-950 text-rose-400 border border-rose-500/40 text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                Master Security Role
              </span>
            </div>
            <p className="text-[11px] text-gray-400 font-mono">
              Logged in as: <strong className="text-white">admin adnex</strong> (Verification & Inbox Gateway)
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onLaunchSignage}
            className="bg-gold-500/20 hover:bg-gold-500/30 border border-gold-500/40 text-gold-300 px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <Tv className="w-4 h-4" />
            <span>Launch Signage Display</span>
          </button>

          <button
            onClick={onLogout}
            className="bg-rose-950/60 hover:bg-rose-900/80 border border-rose-500/40 text-rose-300 px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* DASHBOARD BODY */}
      <main className="max-w-7xl mx-auto w-full p-6 space-y-6 flex-1">
        
        {/* STATS OVERVIEW CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            onClick={() => setActiveTab('pending')}
            className={`p-5 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'pending'
                ? 'bg-amber-950/40 border-amber-500/60 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                : 'bg-[#111111] border-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Pending Verification Queue
              </span>
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-extrabold font-mono text-white">
                {pendingAccounts.length}
              </span>
              <span className="text-[10px] text-amber-300 font-semibold bg-amber-950 px-2 py-0.5 rounded">
                Action Required
              </span>
            </div>
          </div>

          <div 
            onClick={() => setActiveTab('approved')}
            className={`p-5 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'approved'
                ? 'bg-emerald-950/40 border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.15)]'
                : 'bg-[#111111] border-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Verified Registered Accounts
              </span>
              <UserCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-extrabold font-mono text-white">
                {approvedUsers.length}
              </span>
              <span className="text-[10px] text-emerald-300 font-semibold bg-emerald-950 px-2 py-0.5 rounded">
                Active Tenants
              </span>
            </div>
          </div>

          <div 
            onClick={() => setActiveTab('queries')}
            className={`p-5 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'queries'
                ? 'bg-sky-950/40 border-sky-500/60 shadow-[0_0_20px_rgba(14,165,233,0.15)]'
                : 'bg-[#111111] border-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Helpline Inquiries Inbox
              </span>
              <Inbox className="w-5 h-5 text-sky-400" />
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-extrabold font-mono text-white">
                {helplineQueries.length}
              </span>
              <span className="text-[10px] text-sky-300 font-semibold bg-sky-950 px-2 py-0.5 rounded">
                User Queries
              </span>
            </div>
          </div>
        </div>

        {/* TAB CONTROLS */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex space-x-3">
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'pending'
                  ? 'bg-amber-500 text-black shadow-lg font-black'
                  : 'bg-[#141414] text-gray-400 hover:text-white'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Pending Requests ({pendingAccounts.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('approved')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'approved'
                  ? 'bg-emerald-500 text-black shadow-lg font-black'
                  : 'bg-[#141414] text-gray-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Verified Users ({approvedUsers.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('queries')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 ${
                activeTab === 'queries'
                  ? 'bg-sky-500 text-black shadow-lg font-black'
                  : 'bg-[#141414] text-gray-400 hover:text-white'
              }`}
            >
              <Inbox className="w-3.5 h-3.5" />
              <span>Helpline Inbox ({helplineQueries.length})</span>
            </button>
          </div>

          <button
            onClick={loadData}
            className="text-xs text-gray-400 hover:text-white flex items-center space-x-1 cursor-pointer bg-[#141414] px-3 py-1.5 rounded-lg border border-white/10"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Queue</span>
          </button>
        </div>

        {/* CONTENT TAB 1: PENDING VERIFICATION QUEUE */}
        {activeTab === 'pending' && (
          <div className="bg-[#111111] border border-gold-500/30 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-base font-bold text-amber-400 uppercase tracking-wider mb-4 flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5" />
              <span>User Registration Verification Queue</span>
            </h2>

            {pendingAccounts.length === 0 ? (
              <div className="text-center py-12 text-gray-500 border border-dashed border-white/10 rounded-xl">
                <CheckCircle className="w-10 h-10 text-emerald-500/50 mx-auto mb-2" />
                <p className="text-xs uppercase font-bold tracking-wider">No Pending User Registrations</p>
                <p className="text-[11px] text-gray-600">New requests submitted from the landing page will appear here immediately.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingAccounts.map((acc) => (
                  <div 
                    key={acc.id} 
                    className="bg-[#181818] border border-amber-500/30 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-amber-500/60 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-3">
                        <span className="text-base font-bold text-white">{acc.companyName}</span>
                        <span className="bg-amber-950 text-amber-300 border border-amber-500/40 text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase">
                          {acc.country}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">
                          Submitted: {new Date(acc.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1 text-xs text-gray-400 pt-1">
                        <div>Contact Person: <strong className="text-gray-200">{acc.contactName}</strong></div>
                        <div>Email: <strong className="text-gold-300 font-mono">{acc.email}</strong></div>
                        <div>Phone: <strong className="text-emerald-400 font-mono">{acc.phone}</strong></div>
                        <div>Username: <strong className="text-white font-mono">{acc.username}</strong></div>
                        <div>Password: <strong className="text-gray-300 font-mono">{acc.password}</strong></div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0 w-full md:w-auto">
                      <button
                        onClick={() => handleRejectAccount(acc.id)}
                        className="flex-1 md:flex-initial bg-rose-950/80 hover:bg-rose-900 border border-rose-500/40 text-rose-300 px-4 py-2 rounded-xl text-xs font-bold uppercase transition-colors cursor-pointer flex items-center justify-center space-x-1"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Decline</span>
                      </button>
                      <button
                        onClick={() => handleApproveAccount(acc)}
                        className="flex-1 md:flex-initial bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold px-5 py-2 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20 cursor-pointer flex items-center justify-center space-x-1.5"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Verify & Approve User</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CONTENT TAB 2: VERIFIED USER ACCOUNTS */}
        {activeTab === 'approved' && (
          <div className="bg-[#111111] border border-emerald-500/30 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-base font-bold text-emerald-400 uppercase tracking-wider mb-4 flex items-center space-x-2">
              <UserCheck className="w-5 h-5" />
              <span>Verified Showroom & Retail Tenant Accounts</span>
            </h2>

            {approvedUsers.length === 0 ? (
              <div className="text-center py-12 text-gray-500 border border-dashed border-white/10 rounded-xl">
                <Users className="w-10 h-10 text-gray-600 mx-auto mb-2" />
                <p className="text-xs uppercase font-bold tracking-wider">No Active Verified Users</p>
                <p className="text-[11px] text-gray-600">Approve pending registrations from Tab 1 to populate accounts.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-300">
                  <thead className="bg-[#161616] text-gray-400 uppercase font-mono text-[10px] border-b border-white/10">
                    <tr>
                      <th className="p-3">Company / Shop</th>
                      <th className="p-3">Contact</th>
                      <th className="p-3">Country</th>
                      <th className="p-3">Username</th>
                      <th className="p-3">Plan Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {approvedUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-3">
                          <div className="font-bold text-white flex items-center space-x-1.5">
                            <span>{u.companyName}</span>
                            {u.shopNameLocked ? (
                              <span className="text-[9px] bg-red-950 text-red-300 border border-red-500/40 px-1.5 py-0.5 rounded font-mono flex items-center space-x-0.5">
                                <Lock className="w-2.5 h-2.5" />
                                <span>LOCKED</span>
                              </span>
                            ) : (
                              <span className="text-[9px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.5 rounded font-mono">
                                1 EDIT LEFT
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-3">
                          <div>{u.contactName}</div>
                          <div className="text-[10px] text-gray-500 font-mono">{u.phone}</div>
                        </td>
                        <td className="p-3 font-mono">{u.country}</td>
                        <td className="p-3 font-mono text-gold-300">{u.username}</td>
                        <td className="p-3">
                          <button
                            onClick={() => handleTogglePlan(u.id)}
                            className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider font-mono cursor-pointer border ${
                              u.plan === 'active'
                                ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                                : u.plan === 'trial'
                                ? 'bg-amber-950 text-amber-300 border-amber-500/40'
                                : 'bg-rose-950 text-rose-300 border-rose-500/40'
                            }`}
                          >
                            {u.plan === 'active' ? 'Active Paid' : u.plan === 'trial' ? '7-Day Free Trial' : 'Expired'}
                          </button>
                        </td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            onClick={() => handleToggleShopNameLock(u.id)}
                            title={u.shopNameLocked ? "Super Admin Override: Unlock Shop Name for this account" : "Lock Shop Name"}
                            className="p-1.5 bg-amber-950/60 hover:bg-amber-900 text-amber-300 border border-amber-500/30 rounded cursor-pointer text-[10px] font-mono px-2 inline-flex items-center space-x-1"
                          >
                            {u.shopNameLocked ? (
                              <>
                                <Lock className="w-3 h-3 text-amber-400" />
                                <span>Unlock Name</span>
                              </>
                            ) : (
                              <>
                                <Lock className="w-3 h-3 text-emerald-400" />
                                <span>Lock Name</span>
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="p-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-400 rounded cursor-pointer"
                            title="Delete user"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* CONTENT TAB 3: HELPLINE INQUIRIES INBOX */}
        {activeTab === 'queries' && (
          <div className="bg-[#111111] border border-sky-500/30 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-base font-bold text-sky-400 uppercase tracking-wider mb-4 flex items-center space-x-2">
              <Inbox className="w-5 h-5" />
              <span>Adnex Admin Helpline Queries & Messages</span>
            </h2>

            {helplineQueries.length === 0 ? (
              <div className="text-center py-12 text-gray-500 border border-dashed border-white/10 rounded-xl">
                <Mail className="w-10 h-10 text-gray-600 mx-auto mb-2" />
                <p className="text-xs uppercase font-bold tracking-wider">Helpline Inbox Empty</p>
                <p className="text-[11px] text-gray-600">Messages sent via the Adnex Admin helpline form will appear here.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {helplineQueries.map((q) => (
                  <div key={q.id} className="bg-[#161616] border border-sky-500/20 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white text-sm">{q.name}</span>
                        <span className="text-[10px] text-sky-400 font-mono bg-sky-950 px-2 py-0.5 rounded border border-sky-500/30">
                          {q.contactInfo}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono">
                          {new Date(q.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-300 bg-black/40 p-2.5 rounded-lg border border-white/5 font-sans mt-1">
                        "{q.message}"
                      </p>
                    </div>

                    <button
                      onClick={() => handleDeleteQuery(q.id)}
                      className="p-2 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-lg text-xs font-bold cursor-pointer shrink-0"
                    >
                      Dismiss Message
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
}
