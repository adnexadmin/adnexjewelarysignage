import React, { useState, useEffect } from 'react';
import { 
  Presentation, 
  Sparkles, 
  RefreshCw, 
  ExternalLink, 
  Check, 
  Play, 
  PlusCircle, 
  LogOut, 
  Tv, 
  Clock, 
  FileText, 
  AlertCircle,
  Layers,
  Settings2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { User } from 'firebase/auth';
import { 
  initAuth, 
  googleSignIn, 
  logoutGoogle, 
  getAccessToken 
} from '../lib/googleAuth';
import { 
  listGoogleSlidesPresentations, 
  createGoldRatesPresentation, 
  parsePresentationId, 
  getGoogleSlidesEmbedUrl, 
  getGoogleSlidesEditUrl,
  GooglePresentationFile,
  GoldRateItem
} from '../lib/googleSlides';
import { AppState } from '../types';

interface GoogleSlidesManagerProps {
  appState: AppState;
  onUpdateState: (updates: Partial<AppState>) => void;
  selectedCountry?: string;
  currencySymbol?: string;
}

export function GoogleSlidesManager({
  appState,
  onUpdateState,
  selectedCountry = 'Oman',
  currencySymbol = 'OMR'
}: GoogleSlidesManagerProps) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(getAccessToken());
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Presentations list
  const [presentations, setPresentations] = useState<GooglePresentationFile[]>([]);
  const [isFetchingList, setIsFetchingList] = useState<boolean>(false);

  // Manual URL / ID input
  const [manualInput, setManualInput] = useState<string>(appState.googleSlidesPresentationId || '');

  // Confirm create modal
  const [showCreateConfirm, setShowCreateConfirm] = useState<boolean>(false);
  const [customDeckTitle, setCustomDeckTitle] = useState<string>(
    `${appState.brandTitleEn || 'Adnex Gold'} - Daily Signage Deck`
  );
  const [isCreatingDeck, setIsCreatingDeck] = useState<boolean>(false);

  // Initialize Auth listener
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        setAccessToken(token);
        fetchPresentationsList(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  // Fetch list of presentations from Google Drive
  const fetchPresentationsList = async (token?: string) => {
    const activeToken = token || accessToken || getAccessToken();
    if (!activeToken) return;

    setIsFetchingList(true);
    setErrorMsg(null);
    try {
      const files = await listGoogleSlidesPresentations(activeToken);
      setPresentations(files);
    } catch (err: any) {
      console.error('Error listing presentations:', err);
      setErrorMsg(err.message || 'Failed to load Google Slides from Drive');
    } finally {
      setIsFetchingList(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setAccessToken(result.accessToken);
        setSuccessMsg(`Signed in as ${result.user.displayName || result.user.email}`);
        fetchPresentationsList(result.accessToken);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Google Sign-In failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutGoogle();
    setUser(null);
    setAccessToken(null);
    setPresentations([]);
    setSuccessMsg('Logged out from Google');
  };

  const handleSelectPresentation = (file: GooglePresentationFile) => {
    onUpdateState({
      googleSlidesEnabled: true,
      googleSlidesPresentationId: file.id,
      googleSlidesUrl: file.webViewLink || getGoogleSlidesEditUrl(file.id),
      googleSlidesTitle: file.name,
    });
    setManualInput(file.id);
    setSuccessMsg(`Selected Google Slides presentation: "${file.name}"`);
  };

  const handleApplyManualInput = () => {
    const parsedId = parsePresentationId(manualInput);
    if (!parsedId) {
      setErrorMsg('Please enter a valid Google Slides URL or Presentation ID');
      return;
    }

    onUpdateState({
      googleSlidesEnabled: true,
      googleSlidesPresentationId: parsedId,
      googleSlidesUrl: getGoogleSlidesEditUrl(parsedId),
      googleSlidesTitle: appState.googleSlidesTitle || 'Custom Google Presentation',
    });
    setSuccessMsg('Applied Google Slides presentation to digital signage!');
  };

  // Build current gold rate items for export
  const buildGoldRateItems = (): GoldRateItem[] => {
    return [
      { purity: '24K', price: appState.base24.toFixed(3), unit: appState.weightUnit || 'Gram' },
      { purity: '22K', price: appState.base22.toFixed(3), unit: appState.weightUnit || 'Gram' },
      { purity: '21K', price: appState.base21.toFixed(3), unit: appState.weightUnit || 'Gram' },
      { purity: '18K', price: appState.base18.toFixed(3), unit: appState.weightUnit || 'Gram' },
    ];
  };

  // Perform presentation creation on Google Drive
  const handleExecuteCreateDeck = async () => {
    const token = accessToken || getAccessToken();
    if (!token) {
      setErrorMsg('You must sign in with Google to create a presentation in Google Drive');
      return;
    }

    setIsCreatingDeck(true);
    setErrorMsg(null);
    try {
      const rates = buildGoldRateItems();
      const result = await createGoldRatesPresentation(
        customDeckTitle,
        currencySymbol,
        selectedCountry,
        rates,
        token
      );

      // Auto-select newly created presentation for signage
      onUpdateState({
        googleSlidesEnabled: true,
        googleSlidesPresentationId: result.presentationId,
        googleSlidesUrl: result.webViewLink,
        googleSlidesTitle: customDeckTitle,
      });

      setManualInput(result.presentationId);
      setShowCreateConfirm(false);
      setSuccessMsg(`Created new Google Slides presentation on Google Drive! ID: ${result.presentationId}`);
      fetchPresentationsList(token);
    } catch (err: any) {
      console.error('Error creating presentation:', err);
      setErrorMsg(err.message || 'Failed to create Google Slides presentation');
    } finally {
      setIsCreatingDeck(false);
    }
  };

  const activePresentationId = appState.googleSlidesPresentationId;
  const embedUrl = activePresentationId 
    ? getGoogleSlidesEmbedUrl(activePresentationId, appState.googleSlidesDelayMs || 5000)
    : '';

  return (
    <div className="bg-gradient-to-br from-[#271904] via-[#3a2808] to-[#201302] border border-gold-400/30 rounded-2xl p-5 sm:p-6 text-gold-100 shadow-xl space-y-6">
      
      {/* HEADER TITLE */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gold-400/20 pb-4 gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-gradient-to-br from-gold-400/20 to-amber-500/10 rounded-xl border border-gold-400/30 text-gold-300 shadow-inner shrink-0">
            <Presentation className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg sm:text-xl font-black font-serif text-white tracking-wide">
                Google Slides Digital Signage
              </h2>
              <span className="bg-gradient-to-r from-amber-400/20 to-gold-400/30 border border-gold-300/40 text-gold-200 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                Cloud Integration
              </span>
            </div>
            <p className="text-xs text-gold-200/80 font-medium mt-0.5">
              Broadcast custom promotional slide decks directly onto your showroom TV signage display
            </p>
          </div>
        </div>

        {/* TOGGLE ENABLE SWITCH */}
        <div className="flex items-center space-x-3 bg-[#1c1102] border border-gold-400/30 px-3.5 py-2 rounded-xl shrink-0">
          <span className="text-xs font-bold text-gold-200 uppercase tracking-wider">
            Display Mode:
          </span>
          <button
            onClick={() => onUpdateState({ googleSlidesEnabled: !appState.googleSlidesEnabled })}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
              appState.googleSlidesEnabled ? 'bg-amber-500' : 'bg-stone-800'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                appState.googleSlidesEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* NOTIFICATIONS */}
      {errorMsg && (
        <div className="bg-rose-950/80 border border-rose-400/50 p-3.5 rounded-xl text-xs text-rose-200 flex items-start space-x-2.5">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div className="flex-1 font-medium">{errorMsg}</div>
          <button onClick={() => setErrorMsg(null)} className="text-rose-400 hover:text-white font-bold text-xs">
            ×
          </button>
        </div>
      )}

      {successMsg && (
        <div className="bg-emerald-950/80 border border-emerald-400/50 p-3.5 rounded-xl text-xs text-emerald-200 flex items-start space-x-2.5">
          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div className="flex-1 font-medium">{successMsg}</div>
          <button onClick={() => setSuccessMsg(null)} className="text-emerald-400 hover:text-white font-bold text-xs">
            ×
          </button>
        </div>
      )}

      {/* SECTION 1: GOOGLE ACCOUNT CONNECTIVITY */}
      <div className="bg-[#1e1202]/90 border border-gold-400/20 rounded-xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          
          {user ? (
            <div className="flex items-center space-x-3">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || 'User'} className="w-10 h-10 rounded-full border border-gold-300" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gold-400/20 border border-gold-300 flex items-center justify-center font-bold text-gold-200">
                  {user.displayName?.[0] || user.email?.[0] || 'G'}
                </div>
              )}
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-white">{user.displayName || 'Google Account'}</span>
                  <span className="bg-emerald-950/90 text-emerald-300 border border-emerald-400/40 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">
                    Connected
                  </span>
                </div>
                <span className="text-[11px] font-mono text-gold-300/80 block">{user.email}</span>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-gold-200">
                Connect Google Account
              </h3>
              <p className="text-xs text-gold-200/70 mt-1">
                Sign in to fetch your Google Slides presentations from Drive or export new signage decks directly.
              </p>
            </div>
          )}

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            {!user ? (
              <button
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="gsi-material-button w-full sm:w-auto bg-white hover:bg-gray-100 text-gray-800 font-bold px-4 py-2.5 rounded-xl border border-gray-300 shadow-md flex items-center justify-center space-x-3 transition-all cursor-pointer text-xs"
              >
                <div className="gsi-material-button-icon shrink-0">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                  </svg>
                </div>
                <span>{isLoading ? 'Signing In...' : 'Sign in with Google'}</span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => setShowCreateConfirm(true)}
                  className="bg-gradient-to-r from-amber-400 via-gold-400 to-amber-500 hover:from-amber-300 hover:to-gold-300 text-black font-extrabold px-3.5 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition-all shadow-md cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Create New Gold Slides Deck</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="bg-[#2a1a04] hover:bg-[#352206] text-gold-200 border border-gold-400/30 p-2 rounded-xl transition-colors cursor-pointer"
                  title="Sign out from Google"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 2: GOOGLE SLIDES PRESENTATIONS FROM DRIVE */}
      {user && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-gold-200 flex items-center space-x-2">
              <Layers className="w-4 h-4 text-gold-300" />
              <span>Your Google Drive Presentations ({presentations.length})</span>
            </h3>
            <button
              onClick={() => fetchPresentationsList()}
              disabled={isFetchingList}
              className="text-gold-300 hover:text-gold-100 text-xs font-bold flex items-center space-x-1 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isFetchingList ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {isFetchingList ? (
            <div className="p-8 text-center bg-[#1e1202]/50 border border-gold-400/15 rounded-xl">
              <RefreshCw className="w-6 h-6 text-gold-300 animate-spin mx-auto mb-2" />
              <p className="text-xs text-gold-200/70 font-medium">Scanning Google Drive for presentation decks...</p>
            </div>
          ) : presentations.length === 0 ? (
            <div className="p-6 text-center bg-[#1e1202]/50 border border-gold-400/15 rounded-xl">
              <FileText className="w-8 h-8 text-gold-300/40 mx-auto mb-2" />
              <p className="text-xs text-gold-200/80 font-bold">No Google Slides presentations found in Drive</p>
              <p className="text-[11px] text-gold-300/60 mt-1">
                Click "Create New Gold Slides Deck" above to generate a presentation deck with live gold rates!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {presentations.map((file) => {
                const isSelected = activePresentationId === file.id;
                return (
                  <div
                    key={file.id}
                    className={`bg-[#1d1203] border rounded-xl p-3.5 flex flex-col justify-between transition-all hover:border-gold-300 ${
                      isSelected
                        ? 'border-amber-400 shadow-[0_0_15px_rgba(234,179,8,0.2)] bg-[#2c1d06]'
                        : 'border-gold-400/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center space-x-2 overflow-hidden">
                          <Presentation className="w-4 h-4 text-amber-400 shrink-0" />
                          <h4 className="text-xs font-bold text-white truncate" title={file.name}>
                            {file.name}
                          </h4>
                        </div>
                        {isSelected && (
                          <span className="bg-amber-400 text-black text-[9px] font-black uppercase px-1.5 py-0.5 rounded shrink-0">
                            Active TV Deck
                          </span>
                        )}
                      </div>

                      {file.thumbnailLink ? (
                        <div className="h-24 bg-black/40 rounded-lg overflow-hidden my-2 border border-gold-400/20 relative">
                          <img
                            src={file.thumbnailLink}
                            alt={file.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="h-20 bg-[#120a01] rounded-lg my-2 border border-gold-400/10 flex items-center justify-center text-gold-300/40 text-[10px]">
                          Presentation Preview
                        </div>
                      )}

                      {file.modifiedTime && (
                        <p className="text-[10px] text-gold-300/60 flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>Updated {new Date(file.modifiedTime).toLocaleDateString()}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-center space-x-2 mt-3 pt-2 border-t border-gold-400/10">
                      <button
                        onClick={() => handleSelectPresentation(file)}
                        className={`flex-1 font-bold py-1.5 px-2 rounded-lg text-[11px] transition-all cursor-pointer flex items-center justify-center space-x-1 ${
                          isSelected
                            ? 'bg-amber-400 text-black'
                            : 'bg-gold-400/20 hover:bg-gold-400/35 text-gold-100 border border-gold-300/30'
                        }`}
                      >
                        {isSelected ? <Check className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        <span>{isSelected ? 'Selected' : 'Use on Signage'}</span>
                      </button>

                      {file.webViewLink && (
                        <a
                          href={file.webViewLink}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 bg-[#2a1a04] hover:bg-[#382608] border border-gold-400/30 text-gold-200 rounded-lg transition-colors shrink-0"
                          title="Open in Google Slides"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: MANUAL URL OR PRESENTATION ID PASTE */}
      <div className="bg-[#1d1203] border border-gold-400/25 rounded-xl p-4 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-gold-200 flex items-center space-x-2">
          <Settings2 className="w-4 h-4 text-gold-300" />
          <span>Manual Google Slides URL / Presentation ID</span>
        </h3>
        <p className="text-xs text-gold-200/70">
          Paste any public or shared Google Slides presentation link (e.g. <code className="text-gold-300 font-mono text-[11px]">https://docs.google.com/presentation/d/1A2B3C.../edit</code>)
        </p>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            placeholder="Paste Google Slides URL or Presentation ID..."
            className="flex-1 bg-[#120a01] border border-gold-400/30 rounded-xl px-3.5 py-2.5 text-xs text-gold-100 placeholder-gold-300/40 focus:outline-none focus:border-gold-300 font-mono"
          />
          <button
            onClick={handleApplyManualInput}
            className="bg-gradient-to-r from-gold-300 to-amber-400 hover:from-gold-200 hover:to-gold-300 text-black font-extrabold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shrink-0"
          >
            Apply to TV Display
          </button>
        </div>
      </div>

      {/* SECTION 4: DISPLAY CONFIGURATION OPTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* SLIDE SPEED */}
        <div className="bg-[#1d1203] border border-gold-400/20 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-gold-200 block">
              Auto-Rotate Delay (Milliseconds)
            </label>
            <span className="text-[11px] font-mono font-bold text-amber-400 bg-amber-950/60 border border-amber-500/30 px-2 py-0.5 rounded">
              {appState.googleSlidesDelayMs || 5000} ms ({((appState.googleSlidesDelayMs || 5000) / 1000).toFixed(1)}s)
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { label: '3000 ms', value: 3000 },
              { label: '5000 ms', value: 5000 },
              { label: '10000 ms', value: 10000 },
              { label: '15000 ms', value: 15000 },
            ].map((speed) => {
              const current = appState.googleSlidesDelayMs || 5000;
              const isSelected = current === speed.value;
              return (
                <button
                  key={speed.value}
                  onClick={() => onUpdateState({ googleSlidesDelayMs: speed.value })}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-400 text-black shadow-md'
                      : 'bg-[#281b07] hover:bg-[#362409] text-gold-200 border border-gold-400/20'
                  }`}
                >
                  {speed.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center space-x-2 pt-1 border-t border-gold-400/10">
            <span className="text-xs text-gold-300/80 shrink-0 font-medium">Custom Delay:</span>
            <input
              type="number"
              min={1000}
              max={120000}
              step={500}
              value={appState.googleSlidesDelayMs || 5000}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                if (!isNaN(val) && val >= 500) {
                  onUpdateState({ googleSlidesDelayMs: val });
                }
              }}
              placeholder="e.g. 5000"
              className="w-full bg-[#120a01] border border-gold-400/30 rounded-lg px-2.5 py-1 text-xs text-gold-100 font-mono focus:outline-none focus:border-amber-400"
            />
            <span className="text-xs text-gold-300/60 font-mono shrink-0">ms</span>
          </div>
        </div>

        {/* DISPLAY MODE */}
        <div className="bg-[#1d1203] border border-gold-400/20 rounded-xl p-4 space-y-2">
          <label className="text-xs font-bold text-gold-200 block">
            Signage Layout Mode
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'embed', label: 'Full Slides Screen' },
              { id: 'overlay', label: 'Split with Gold Rates' },
            ].map((mode) => {
              const current = appState.googleSlidesMode || 'embed';
              const isSelected = current === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => onUpdateState({ googleSlidesMode: mode.id as any })}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-400 text-black shadow-md'
                      : 'bg-[#281b07] hover:bg-[#362409] text-gold-200 border border-gold-400/20'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SECTION 5: LIVE SIGNAGE TV PREVIEW */}
      <div className="bg-[#150d01] border border-gold-400/30 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Tv className="w-4 h-4 text-gold-300" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-gold-200">
              Live TV Signage Preview
            </h3>
          </div>
          {activePresentationId ? (
            <span className="text-[10px] text-emerald-300 bg-emerald-950/80 border border-emerald-400/40 px-2 py-0.5 rounded font-mono">
              Presentation Ready ({activePresentationId.slice(0, 10)}...)
            </span>
          ) : (
            <span className="text-[10px] text-amber-300 bg-amber-950/80 border border-amber-400/40 px-2 py-0.5 rounded">
              No Presentation Selected
            </span>
          )}
        </div>

        {activePresentationId ? (
          <div className="relative rounded-xl overflow-hidden border border-gold-400/40 shadow-2xl aspect-video bg-black">
            <iframe
              src={embedUrl}
              title="Google Slides Signage Display"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="aspect-video bg-[#1e1202] border border-dashed border-gold-400/30 rounded-xl flex flex-col items-center justify-center p-6 text-center">
            <Presentation className="w-12 h-12 text-gold-300/30 mb-2" />
            <p className="text-xs font-bold text-gold-200/90">Google Slides Signage Inactive</p>
            <p className="text-[11px] text-gold-300/60 max-w-sm mt-1">
              Select or paste a Google Slides presentation above to see live slides broadcast on your showroom TV screens.
            </p>
          </div>
        )}
      </div>

      {/* MANDATORY CONFIRMATION DIALOG FOR MUTATING API CALL (Creating Presentation) */}
      {showCreateConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-b from-[#2c1d05] to-[#1c1102] border-2 border-gold-400/60 rounded-2xl p-6 max-w-md w-full shadow-[0_20px_60px_rgba(0,0,0,0.9)] space-y-4">
            
            <div className="flex items-center space-x-3 border-b border-gold-400/20 pb-3">
              <div className="p-2 bg-amber-400/20 rounded-xl border border-gold-400/40 text-amber-300">
                <Presentation className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Create Google Slides Deck?</h3>
                <p className="text-xs text-gold-200/70">Action requires Google Drive permissions</p>
              </div>
            </div>

            <p className="text-xs text-gold-100 leading-relaxed font-medium">
              This action will create a brand new Google Slides presentation deck titled{' '}
              <strong className="text-gold-300 font-bold">"{customDeckTitle}"</strong> directly inside your Google Drive account, containing:
            </p>

            <ul className="text-xs space-y-2 bg-[#120a01] p-3 rounded-xl border border-gold-400/20 text-gold-200/90 font-medium">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Live Gold Rates (24K, 22K, 21K, 18K) in {currencySymbol}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Showroom Title & Country Branding ({selectedCountry})</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Custom Gold Signage Layout & Typography</span>
              </li>
            </ul>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gold-300 uppercase tracking-wider block">
                Presentation Title
              </label>
              <input
                type="text"
                value={customDeckTitle}
                onChange={(e) => setCustomDeckTitle(e.target.value)}
                className="w-full bg-[#150d01] border border-gold-400/30 rounded-xl px-3 py-2 text-xs text-gold-100 focus:outline-none focus:border-gold-300"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-gold-400/20">
              <button
                onClick={() => setShowCreateConfirm(false)}
                disabled={isCreatingDeck}
                className="px-4 py-2 bg-[#2a1a04] hover:bg-[#382608] text-gold-200 text-xs font-bold rounded-xl border border-gold-400/30 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteCreateDeck}
                disabled={isCreatingDeck}
                className="px-5 py-2 bg-gradient-to-r from-amber-400 via-gold-400 to-amber-500 hover:from-amber-300 hover:to-gold-300 text-black text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-lg flex items-center space-x-1.5"
              >
                {isCreatingDeck ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Creating on Drive...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm & Create</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
