import React, { useState } from 'react';
import { X, Copy, Check, Terminal, Smartphone, Download, AlertTriangle } from 'lucide-react';

interface ApkExportModalProps {
  onClose: () => void;
}

export const ApkExportModal: React.FC<ApkExportModalProps> = ({ onClose }) => {
  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  const handleCopy = (text: string, step: number) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(step);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  const code1 = `// build.gradle (app)
dependencies {
    implementation 'androidx.browser:browser:1.5.0'
}`;

  const code2 = `<!-- AndroidManifest.xml -->
<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="com.obdpulse.app">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.BLUETOOTH" />
    <uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
    <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
    <uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="OBD Pulse"
        android:theme="@style/Theme.AppCompat.NoActionBar">

        <activity android:name="com.google.androidbrowserhelper.trusted.LauncherActivity"
            android:exported="true">
            <meta-data android:name="android.support.customtabs.trusted.DEFAULT_URL"
                android:value="https://tvoy-domen.com" />
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#0B1220] border border-cyan-500/30 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-[#0B1220] z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Экспорт в Android Studio (APK)</h2>
              <p className="text-xs text-slate-400">Создание PWA / TWA приложения с поддержкой Bluetooth</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-800">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex gap-3 text-amber-400 text-sm">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <div>
              <strong>Важное замечание про Bluetooth:</strong> Обычный Android WebView <b>НЕ ПОДДЕРЖИВАЕТ</b> Web Bluetooth API. 
              Чтобы адаптер ELM327 подключался, необходимо использовать технологию <b>Trusted Web Activity (TWA)</b>. 
              Ниже приведен код именно для TWA (работает через движок Chrome).
            </div>
          </div>

          {/* Step 1 */}
          <div className="space-y-2">
            <h3 className="text-cyan-400 font-bold flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">1</span>
              Зависимости (build.gradle)
            </h3>
            <p className="text-xs text-slate-400">Добавьте библиотеку для работы с Trusted Web Activity в файл <code>app/build.gradle</code>:</p>
            <div className="relative group">
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 overflow-x-auto font-mono">
                {code1}
              </pre>
              <button 
                onClick={() => handleCopy(code1, 1)}
                className="absolute top-2 right-2 p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 transition-colors"
              >
                {copiedStep === 1 ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="space-y-2">
            <h3 className="text-cyan-400 font-bold flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">2</span>
              Манифест (AndroidManifest.xml)
            </h3>
            <p className="text-xs text-slate-400">Замените содержимое манифеста. Обязательно замените <code>https://tvoy-domen.com</code> на URL, где будет размещено это приложение:</p>
            <div className="relative group">
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 overflow-x-auto font-mono">
                {code2}
              </pre>
              <button 
                onClick={() => handleCopy(code2, 2)}
                className="absolute top-2 right-2 p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 transition-colors"
              >
                {copiedStep === 2 ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Step 3 */}
          <div className="space-y-2">
            <h3 className="text-cyan-400 font-bold flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">3</span>
              Сборка APK / AAB
            </h3>
            <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
              <li>Нажмите в Android Studio: <b>Build &gt; Build Bundle(s) / APK(s) &gt; Build APK(s)</b>.</li>
              <li>Для публикации в Google Play используйте: <b>Build &gt; Generate Signed Bundle / APK</b>.</li>
              <li>Для корректной работы TWA без адресной строки Chrome потребуется настроить <b>Digital Asset Links</b> (файл <code>assetlinks.json</code> на вашем сервере).</li>
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-colors"
            >
              Понятно, спасибо
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
