'use client';

import { AppHeader } from '../../components/AppHeader';
import { MobileNavigation } from '../../components/MobileNavigation';
import { useAppContext } from '../../context/AppContext';
import { Settings2, Type, Eye, Globe, Zap } from 'lucide-react';
import { Language } from '../../types';

export default function SettingsPage() {
  const { 
    language, setLanguage, 
    highContrast, setHighContrast,
    textSize, setTextSize,
    reducedMotion, setReducedMotion
  } = useAppContext();

  return (
    <>
      <AppHeader />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8 pb-24 md:pb-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-emerald-100 p-2 rounded-xl text-emerald-700">
            <Settings2 className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Accessibility &amp; Settings</h1>
        </div>

        <div className="space-y-6">
          {/* Language Settings */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-5 h-5 text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-800">Language</h2>
            </div>
            
            <div className="space-y-3">
              <p className="text-sm text-gray-500 mb-2">Select your preferred communication language. Note that speech recognition accuracy varies by browser and language.</p>
              
              <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-3">
                <LanguageButton 
                  id="en" 
                  label="English" 
                  current={language} 
                  onClick={() => setLanguage('en')} 
                />
                <LanguageButton 
                  id="hi" 
                  label="Hindi (हिन्दी)" 
                  current={language} 
                  onClick={() => setLanguage('hi')} 
                />
                <LanguageButton 
                  id="kn" 
                  label="Kannada (ಕನ್ನಡ)" 
                  current={language} 
                  onClick={() => setLanguage('kn')} 
                />
                <LanguageButton 
                  id="es" 
                  label="Español" 
                  current={language} 
                  onClick={() => setLanguage('es')} 
                />
                <LanguageButton 
                  id="te" 
                  label="Telugu (తెలుగు)" 
                  current={language} 
                  onClick={() => setLanguage('te')} 
                />
              </div>
            </div>
          </section>

          {/* Visual Settings */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <Eye className="w-5 h-5 text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-800">Visual Preferences</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="flex items-center justify-between cursor-pointer group">
                  <div>
                    <div className="font-medium text-gray-800 group-hover:text-teal-700 transition-colors">High Contrast Mode</div>
                    <div className="text-sm text-gray-500 mt-0.5">Increase contrast for better readability</div>
                  </div>
                  <div className="relative">
                    <input 
                      type="checkbox" 
                      className="sr-only" 
                      checked={highContrast}
                      onChange={(e) => setHighContrast(e.target.checked)}
                    />
                    <div className={`block w-14 h-8 rounded-full transition-colors ${highContrast ? 'bg-emerald-600' : 'bg-gray-200'}`}></div>
                    <div className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${highContrast ? 'transform translate-x-6' : ''}`}></div>
                  </div>
                </label>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Type className="w-4 h-4 text-gray-400" />
                  <span className="font-medium text-gray-800">Text Size</span>
                </div>
                <div className="flex bg-gray-100 p-1 rounded-xl">
                  {(['normal', 'large', 'xlarge'] as const).map((size) => (
                    <button
                      key={size}
                      onClick={() => setTextSize(size)}
                      className={`flex-1 py-2 text-center rounded-lg text-sm font-medium transition-all ${
                        textSize === size 
                          ? 'bg-white text-emerald-700 shadow-sm' 
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {size.charAt(0).toUpperCase() + size.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Motion Settings */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-800">Motion</h2>
            </div>
            
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                <div className="font-medium text-gray-800 group-hover:text-teal-700 transition-colors">Reduce Animations</div>
                <div className="text-sm text-gray-500 mt-0.5">Minimize UI movement and transitions</div>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  className="sr-only" 
                  checked={reducedMotion}
                  onChange={(e) => setReducedMotion(e.target.checked)}
                />
                <div className={`block w-14 h-8 rounded-full transition-colors ${reducedMotion ? 'bg-emerald-600' : 'bg-gray-200'}`}></div>
                <div className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${reducedMotion ? 'transform translate-x-6' : ''}`}></div>
              </div>
            </label>
          </section>
        </div>
      </main>
      <MobileNavigation />
    </>
  );
}

function LanguageButton({ 
  id, 
  label, 
  current, 
  onClick 
}: { 
  id: Language; 
  label: string; 
  current: Language; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-3 rounded-xl border text-center font-medium transition-all focus-visible:outline-emerald-500 ${
        current === id
          ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm'
          : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-300 hover:bg-gray-50'
      }`}
    >
      {label}
    </button>
  );
}
