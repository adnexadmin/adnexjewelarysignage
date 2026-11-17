import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Send, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  LogOut, 
  User as UserIcon, 
  FileText, 
  Clock, 
  Inbox,
  Sparkles,
  ShieldCheck,
  SendHorizontal
} from 'lucide-react';
import { User } from 'firebase/auth';
import { 
  initAuth, 
  googleSignIn, 
  logoutGoogle, 
  getAccessToken 
} from '../lib/googleAuth';
import { 
  sendGmailEmail, 
  listRecentGmailMessages, 
  getGmailUserProfile, 
  GmailUserProfile, 
  GmailMessageSummary 
} from '../lib/gmail';
import { AppState } from '../types';

interface GmailManagerProps {
  appState: AppState;
  selectedCountry?: string;
  currencySymbol?: string;
}

export function GmailManager({
  appState,
  selectedCountry = 'Oman',
  currencySymbol = 'OMR'
}: GmailManagerProps) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(getAccessToken());
  const [profile, setProfile] = useState<GmailUserProfile | null>(null);
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);

  // Email Composer State
  const [recipient, setRecipient] = useState<string>('');
  const [subject, setSubject] = useState<string>(
    `[Daily Rate Alert] ${appState.brandTitleEn || 'Gold Store'} - Today's Live Rates (${selectedCountry})`
  );
  const [emailBody, setEmailBody] = useState<string>('');

  // Confirmation modal state (REQUIRED BY WORKSPACE GUIDELINES)
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);

  // Messages log
  const [messages, setMessages] = useState<GmailMessageSummary[]>([]);
  const [isFetchingMessages, setIsFetchingMessages] = useState<boolean>(false);

  // Feedback messages
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Generate default HTML rate report
  const generateRateReportHtml = () => {
    const rate24 = appState.base24 || 28.500;
    const rate22 = appState.base22 || 26.200;
    const rate21 = appState.base21 || 25.000;
    const rate18 = appState.base18 || 21.400;

    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0d0d0d; color: #ffffff; padding: 24px; border-radius: 12px; border: 1px solid #d4af37;">
        <div style="text-align: center; border-bottom: 2px solid #d4af37; padding-bottom: 16px; margin-bottom: 20px;">
          <h1 style="color: #f1c40f; margin: 0; font-size: 24px; text-transform: uppercase;">${appState.brandTitleEn || 'Adnex Jewellery'}</h1>
          <p style="color: #e6c280; margin: 4px 0 0 0; font-size: 14px;">${appState.brandSubEn || 'Live Bullion & Jewellery Rates'}</p>
        </div>

        <div style="margin-bottom: 20px;">
          <p style="font-size: 14px; color: #cccccc; margin-bottom: 16px;">
            Dear Valued Customer / Store Partner,<br><br>
            Here are today's updated official gold bullion and jewellery rates for <strong>${selectedCountry}</strong> (${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}):
          </p>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <thead>
              <tr style="background-color: #1a1a1a; color: #f1c40f; border-bottom: 1px solid #333333;">
                <th style="padding: 10px; text-align: left; font-size: 13px;">Purity</th>
                <th style="padding: 10px; text-align: right; font-size: 13px;">Rate / Gram (${currencySymbol})</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #222222;">
                <td style="padding: 10px; font-weight: bold; color: #ffd700;">24K Pure Gold</td>
                <td style="padding: 10px; text-align: right; font-weight: bold; color: #ffffff;">${rate24.toFixed(3)} ${currencySymbol}</td>
              </tr>
              <tr style="border-bottom: 1px solid #222222;">
                <td style="padding: 10px; font-weight: bold; color: #ffd700;">22K Jewellery Gold</td>
                <td style="padding: 10px; text-align: right; font-weight: bold; color: #ffffff;">${rate22.toFixed(3)} ${currencySymbol}</td>
              </tr>
              <tr style="border-bottom: 1px solid #222222;">
                <td style="padding: 10px; font-weight: bold; color: #ffd700;">21K Standard Gold</td>
                <td style="padding: 10px; text-align: right; font-weight: bold; color: #ffffff;">${rate21.toFixed(3)} ${currencySymbol}</td>
              </tr>
              <tr style="border-bottom: 1px solid #222222;">
                <td style="padding: 10px; font-weight: bold; color: #ffd700;">18K Fine Gold</td>
                <td style="padding: 10px; text-align: right; font-weight: bold; color: #ffffff;">${rate18.toFixed(3)} ${currencySymbol}</td>
              </tr>
            </tbody>
          </table>

          <div style="background-color: #1a1505; border: 1px solid #f1c40f40; padding: 12px; border-radius: 8px; font-size: 12px; color: #e6c280;">
            ⚡ Making Charges: ${appState.makingChargePercent || 2}% standard making charge applies. Visit our showroom for custom orders & live exchange values.
          </div>
        </div>

        <div style="border-top: 1px solid #333333; pt: 16px; text-align: center; font-size: 11px; color: #888888; margin-top: 24px;">
          Sent automatically via Adnex Jewellery Digital Signage Engine & Gmail Integration.
        </div>
      </div>
    `;
  };

  // Set default body on mount
  useEffect(() => {
    setEmailBody(generateRateReportHtml());
  }, [appState.base24, appState.base22, selectedCountry]);

  // Auth listener
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        setAccessToken(token);
        fetchGmailData(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setProfile(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const fetchGmailData = async (token?: string) => {
    const activeToken = token || accessToken || getAccessToken();
    if (!activeToken) return;

    setIsFetchingMessages(true);
    try {
      const userProfile = await getGmailUserProfile(activeToken);
      setProfile(userProfile);

      const recentMsgs = await listRecentGmailMessages(activeToken, 6);
      setMessages(recentMsgs);
    } catch (err: any) {
      console.error('Failed to load Gmail data:', err);
      // Ignore initial non-fatal errors
    } finally {
      setIsFetchingMessages(false);
    }
  };

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setErrorMsg(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setAccessToken(result.accessToken);
        setSuccessMsg(`Signed in successfully as ${result.user.email}`);
        await fetchGmailData(result.accessToken);
      }
    } catch (err: any) {
      console.error('Sign-in error:', err);
      setErrorMsg(err.message || 'Google sign-in failed.');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await logoutGoogle();
    setUser(null);
    setAccessToken(null);
    setProfile(null);
    setSuccessMsg('Signed out from Google account.');
  };

  const handleInitiateSend = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!recipient || !recipient.includes('@')) {
      setErrorMsg('Please enter a valid recipient email address.');
      return;
    }
    if (!subject.trim()) {
      setErrorMsg('Subject line cannot be empty.');
      return;
    }

    // MANDATORY confirmation dialog trigger for destructive / sending operations
    setShowConfirmModal(true);
  };

  const handleConfirmSend = async () => {
    const activeToken = accessToken || getAccessToken();
    if (!activeToken) {
      setErrorMsg('Authentication token missing. Please sign in with Google.');
      setShowConfirmModal(false);
      return;
    }

    setIsSending(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      await sendGmailEmail({
        accessToken: activeToken,
        to: recipient,
        subject,
        htmlBody: emailBody,
        senderName: appState.brandTitleEn || 'Adnex Gold Store',
      });

      setSuccessMsg(`Email successfully sent to ${recipient} via Gmail!`);
      setShowConfirmModal(false);
      
      // Refresh sent list
      fetchGmailData(activeToken);
    } catch (err: any) {
      console.error('Send email error:', err);
      setErrorMsg(err.message || 'Failed to send email via Gmail API.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER CARD */}
      <div className="bg-gradient-to-r from-[#171003] via-[#211705] to-[#171003] border border-gold-500/30 p-5 rounded-2xl shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-lg text-white">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-gold-300 uppercase tracking-widest flex items-center space-x-2">
                <span>Gmail Rate Notifications & Broadcasts</span>
                <span className="bg-red-950/80 text-red-300 text-[10px] border border-red-500/40 px-2 py-0.5 rounded-full font-mono font-normal">
                  Gmail API Active
                </span>
              </h2>
              <p className="text-xs text-gold-200/70 mt-0.5">
                Send live daily gold rate updates directly to customers, branch managers, or subscribers using your Gmail account.
              </p>
            </div>
          </div>

          <div>
            {!user ? (
              <button
                onClick={handleSignIn}
                disabled={isSigningIn}
                className="gsi-material-button shadow-lg cursor-pointer hover:scale-102 transition-transform"
              >
                <div className="gsi-material-button-state"></div>
                <div className="gsi-material-button-content-wrapper">
                  <div className="gsi-material-button-icon">
                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                      <path fill="none" d="M0 0h48v48H0z"></path>
                    </svg>
                  </div>
                  <span className="gsi-material-button-contents font-bold">
                    {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
                  </span>
                </div>
              </button>
            ) : (
              <div className="flex items-center space-x-3 bg-[#120a01] border border-gold-400/30 px-3.5 py-2 rounded-xl">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || 'User'} className="w-7 h-7 rounded-full border border-gold-400/50" />
                ) : (
                  <UserIcon className="w-5 h-5 text-gold-300" />
                )}
                <div className="text-left">
                  <p className="text-xs font-bold text-white leading-tight">{user.displayName || 'Gmail Connected'}</p>
                  <p className="text-[10px] text-gold-300/80 font-mono">{user.email}</p>
                </div>
                <button
                  onClick={handleSignOut}
                  className="p-1.5 text-gray-400 hover:text-red-400 transition-colors ml-2 cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* PROFILE STATS */}
        {profile && (
          <div className="mt-4 pt-3 border-t border-gold-400/15 flex flex-wrap gap-4 text-xs">
            <div className="flex items-center space-x-1.5 text-gold-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Connected Account: <strong className="text-white font-mono">{profile.emailAddress}</strong></span>
            </div>
            <div className="flex items-center space-x-1.5 text-gold-200">
              <Inbox className="w-4 h-4 text-amber-400" />
              <span>Total Inbox Messages: <strong className="text-white font-mono">{profile.messagesTotal?.toLocaleString()}</strong></span>
            </div>
          </div>
        )}
      </div>

      {/* FEEDBACK ALERTS */}
      {errorMsg && (
        <div className="bg-red-950/80 border border-red-500/50 p-3.5 rounded-xl text-red-200 text-xs flex items-start space-x-2.5">
          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold">Gmail Action Failed</p>
            <p className="text-red-200/80 mt-0.5">{errorMsg}</p>
          </div>
        </div>
      )}

      {successMsg && (
        <div className="bg-emerald-950/80 border border-emerald-500/50 p-3.5 rounded-xl text-emerald-200 text-xs flex items-start space-x-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold">Success</p>
            <p className="text-emerald-200/80 mt-0.5">{successMsg}</p>
          </div>
        </div>
      )}

      {/* MAIN COMPOSER & LOGS */}
      {!user ? (
        <div className="bg-[#120a01] border border-gold-500/20 rounded-2xl p-8 text-center space-y-3">
          <Mail className="w-10 h-10 text-gold-400/40 mx-auto" />
          <h3 className="text-sm font-extrabold text-gold-200 uppercase tracking-wider">
            Sign In with Google to Enable Gmail Dispatch
          </h3>
          <p className="text-xs text-gold-300/70 max-w-md mx-auto">
            Authorize your Gmail account to compose, preview, and dispatch daily bullion rate emails directly from this admin panel.
          </p>
          <div className="pt-2 flex justify-center">
            <button
              onClick={handleSignIn}
              className="bg-gradient-to-r from-red-600 via-amber-500 to-gold-400 hover:from-red-500 hover:to-gold-300 text-black font-extrabold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg cursor-pointer"
            >
              Sign In with Google Now
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* COMPOSER FORM (8 cols) */}
          <div className="lg:col-span-7 bg-[#130b01] border border-gold-400/30 rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-gold-400/15 pb-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-gold-300 flex items-center space-x-2">
                <SendHorizontal className="w-4 h-4 text-amber-400" />
                <span>Compose Daily Rate Email</span>
              </h3>
              <button
                onClick={() => setEmailBody(generateRateReportHtml())}
                className="text-[11px] text-amber-400 hover:text-amber-200 font-bold flex items-center space-x-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>Reload Live Gold Rates Template</span>
              </button>
            </div>

            <form onSubmit={handleInitiateSend} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gold-200 block mb-1">
                  Recipient Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="e.g. customer@example.com, manager@store.com"
                  className="w-full bg-[#0a0500] border border-gold-400/30 rounded-xl px-3.5 py-2.5 text-xs text-gold-100 placeholder-gold-300/40 focus:outline-none focus:border-gold-300 font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gold-200 block mb-1">
                  Email Subject Line
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#0a0500] border border-gold-400/30 rounded-xl px-3.5 py-2.5 text-xs text-gold-100 placeholder-gold-300/40 focus:outline-none focus:border-gold-300 font-sans"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-gold-200 block">
                    HTML Message Body (Live Gold Rates Template)
                  </label>
                  <span className="text-[10px] text-gold-300/60 font-mono">HTML Enabled</span>
                </div>
                <textarea
                  rows={8}
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  className="w-full bg-[#0a0500] border border-gold-400/30 rounded-xl p-3 text-[11px] text-gold-100 font-mono focus:outline-none focus:border-gold-300 leading-relaxed"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-amber-400 via-gold-400 to-amber-500 hover:from-amber-300 hover:to-gold-300 text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center space-x-2 transition-all shadow-lg cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Email via Gmail</span>
                </button>
              </div>
            </form>
          </div>

          {/* RECENT GMAIL ACTIVITY (5 cols) */}
          <div className="lg:col-span-5 bg-[#130b01] border border-gold-400/30 rounded-2xl p-5 space-y-4 shadow-xl flex flex-col">
            <div className="flex items-center justify-between border-b border-gold-400/15 pb-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-gold-300 flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gold-400" />
                <span>Recent Gmail Activity</span>
              </h3>
              <button
                onClick={() => fetchGmailData()}
                disabled={isFetchingMessages}
                className="text-gold-300 hover:text-gold-100 text-xs font-bold flex items-center space-x-1 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isFetchingMessages ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[380px] space-y-2.5 pr-1">
              {isFetchingMessages ? (
                <div className="p-8 text-center text-gold-300/60 text-xs flex flex-col items-center">
                  <RefreshCw className="w-5 h-5 animate-spin mb-2 text-gold-400" />
                  <span>Loading recent messages...</span>
                </div>
              ) : messages.length === 0 ? (
                <div className="p-6 text-center text-gold-300/50 text-xs border border-dashed border-gold-400/20 rounded-xl">
                  <Inbox className="w-6 h-6 mx-auto mb-1 opacity-50" />
                  <span>No recent Gmail messages found.</span>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-[#0b0600] border border-gold-400/20 rounded-xl p-3 space-y-1 hover:border-gold-400/40 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-gold-300">
                      <span className="truncate pr-2">{msg.subject || '(No Subject)'}</span>
                      <span className="text-[9px] text-gold-300/50 font-mono shrink-0">
                        {msg.date ? new Date(msg.date).toLocaleDateString() : ''}
                      </span>
                    </div>
                    {msg.to && (
                      <p className="text-[10px] text-gray-400 truncate">
                        To: <span className="text-gold-200/90 font-mono">{msg.to}</span>
                      </p>
                    )}
                    {msg.snippet && (
                      <p className="text-[10px] text-gold-200/60 line-clamp-2 leading-normal">
                        {msg.snippet}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* MANDATORY CONFIRMATION DIALOG MODAL (WORKSPACE SKILL REQUIREMENT) */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#170e02] border-2 border-gold-500/80 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center space-x-3 text-amber-400 border-b border-gold-500/20 pb-3">
              <ShieldCheck className="w-6 h-6 shrink-0 text-gold-400" />
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
                  Confirm Gmail Dispatch
                </h3>
                <p className="text-[11px] text-gold-300/80">
                  Gmail API Authorization Required
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-gold-200/90 leading-relaxed bg-[#0c0701] p-3.5 rounded-xl border border-gold-400/20">
              <p>
                You are about to send an email on behalf of your Google account (<strong className="text-white font-mono">{user?.email}</strong>):
              </p>
              <ul className="list-disc list-inside space-y-1 text-[11px] text-gold-300/90 font-mono pt-1">
                <li><strong>To:</strong> {recipient}</li>
                <li><strong>Subject:</strong> {subject}</li>
                <li><strong>Action:</strong> Send HTML gold rate bulletin via Gmail API</li>
              </ul>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                disabled={isSending}
                className="px-4 py-2 rounded-xl text-xs font-bold text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSend}
                disabled={isSending}
                className="px-5 py-2 rounded-xl text-xs font-extrabold text-black bg-gradient-to-r from-amber-400 to-gold-400 hover:from-amber-300 hover:to-gold-300 flex items-center space-x-1.5 transition-all shadow-lg cursor-pointer"
              >
                {isSending ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Sending Email...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Confirm & Send Now</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
