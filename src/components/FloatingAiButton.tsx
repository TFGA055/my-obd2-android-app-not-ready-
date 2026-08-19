import React, { useState } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Volume2, 
  VolumeX, 
  Copy, 
  ExternalLink, 
  Search, 
  Sliders, 
  Sparkles,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { AssistantMessage, UserSession, VehicleProfile, DtcCode } from '../types';
import { speechService } from '../services/speechService';

interface FloatingAiButtonProps {
  session: UserSession;
  vehicle: VehicleProfile;
  dtcs: DtcCode[];
}

export const FloatingAiButton: React.FC<FloatingAiButtonProps> = ({
  session,
  vehicle,
  dtcs
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [voiceGender, setVoiceGender] = useState<'female' | 'male'>(speechService.getGender());
  const [voiceVolume, setVoiceVolume] = useState<number>(speechService.getVolume());
  const [isMuted, setIsMuted] = useState(speechService.getIsMuted());
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [isSpeakingId, setIsSpeakingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      text: `Привет! Я быстрый ИИ-автопомощник для вашего ${vehicle.make} ${vehicle.model} (${vehicle.year}). Спросите меня где находится любой датчик (MAF, ДПКВ, лямбда), что означает код ошибки или как устранить поломку.`,
      timestamp: 'Сейчас',
      suggestedActions: [
        `Где находится датчик MAF на ${vehicle.make}?`,
        'Как проверить компрессию?',
        'Почему горит Check Engine?'
      ]
    }
  ]);

  const handleGenderChange = (g: 'female' | 'male') => {
    setVoiceGender(g);
    speechService.setGender(g);
    speechService.speak(g === 'female' ? 'Выбран женский голос помощника.' : 'Выбран мужской голос помощника.');
  };

  const handleVolumeChange = (vol: number) => {
    setVoiceVolume(vol);
    speechService.setVolume(vol);
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    speechService.setMuted(next);
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputVal;
    if (!text.trim()) return;

    const userMsg: AssistantMessage = {
      id: Math.random().toString(36).substring(2, 9),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');

    setTimeout(() => {
      let reply = '';
      const lower = text.toLowerCase();

      // Sensor lookup logic
      if (lower.includes('где') || lower.includes('датчик') || lower.includes('находится')) {
        if (lower.includes('maf') || lower.includes('дмрв') || lower.includes('расход')) {
          reply = `Датчик массового расхода воздуха (MAF / ДМРВ) на ${vehicle.make} ${vehicle.model} установлен в патрубке воздушного фильтра перед дроссельной заслонкой. Крепится двумя винтами Torx/крест.`;
        } else if (lower.includes('лямбда') || lower.includes('кислород')) {
          reply = `Датчик кислорода (лямбда-зонд 1) на ${vehicle.make} ${vehicle.model} вкручен в выпускной коллектор до катализатора под термоэкраном. Датчик 2 (диагностический) находится после катализатора под днищем.`;
        } else if (lower.includes('дпкв') || lower.includes('коленвал')) {
          reply = `Датчик положения коленчатого вала (ДПКВ) на двигателе ${vehicle.engine} расположен в нижней части блока цилиндров около шкива коленвала / маховика.`;
        } else if (lower.includes('детонац')) {
          reply = `Датчик детонации (Knock Sensor) на ${vehicle.make} установлен по центру блока цилиндров под впускным коллектором.`;
        } else {
          reply = `Для поиска точного датчика на ${vehicle.make} ${vehicle.model} (${vehicle.year} г.) открыты ссылки на заводские схемы электрооборудования и подкапотного пространства.`;
        }
      } else if (lower.includes('ошиб') || lower.includes('чек') || lower.includes('check')) {
        if (dtcs.length === 0) {
          reply = 'В памяти ЭБУ ошибок не обнаружено. Двигатель работает штатно.';
        } else {
          reply = `Обнаружено ${dtcs.length} кодов неисправностей: ${dtcs.map(d => d.code).join(', ')}. Нажмите на ошибку во вкладке «Ошибки», чтобы стереть её или просмотреть стоп-кадр.`;
        }
      } else {
        reply = `По запросу «${text}» для ${vehicle.make} ${vehicle.model}: проверьте предохранители, надежность разъемов датчиков и отсутствие подсосов воздуха во впуске.`;
      }

      const botMsg: AssistantMessage = {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
        references: [
          {
            title: `Схема датчиков ${vehicle.make} ${vehicle.model} в браузере`,
            url: `https://www.google.com/search?q=${encodeURIComponent('где находится датчик ' + text + ' ' + vehicle.make + ' ' + vehicle.model + ' ' + vehicle.year)}`
          },
          {
            title: `Руководство ремонта ${vehicle.make} на Drive2`,
            url: `https://www.drive2.ru/search/?text=${encodeURIComponent(text + ' ' + vehicle.make + ' ' + vehicle.model)}`
          }
        ]
      };

      setMessages(prev => [...prev, botMsg]);

      if (!isMuted) {
        speechService.speak(reply);
      }
    }, 450);
  };

  const handleSpeak = (msg: AssistantMessage) => {
    setIsSpeakingId(msg.id);
    speechService.speak(msg.text, () => setIsSpeakingId(null));
  };

  const handleCopy = (msg: AssistantMessage) => {
    navigator.clipboard.writeText(msg.text);
    setCopiedId(msg.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <>
      {/* Floating Circle Button (docked at bottom-right) */}
      {!isOpen && (
        <button
          id="btn-floating-ai"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 w-13 h-13 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white p-3 shadow-xl shadow-cyan-950/60 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 group border-2 border-cyan-300/40"
          title="Открыть ИИ-автопомощника"
        >
          <Bot className="w-6 h-6 animate-pulse" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#0B1220] animate-ping" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#0B1220]" />
        </button>
      )}

      {/* Floating Chat Window Modal */}
      {isOpen && (
        <div className={`fixed z-50 transition-all ${
          isExpanded 
            ? 'inset-4 sm:inset-10' 
            : 'bottom-6 right-6 w-[92vw] sm:w-[400px] h-[540px]'
        } flex flex-col bg-[#0E1626] border border-cyan-700/60 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95`}>
          {/* Header */}
          <div className="px-4 py-3 bg-[#0B1220] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-800 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-white flex items-center gap-1.5">
                  <span>ИИ Автопомощник</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-900/60 text-cyan-300">OBD Pulse</span>
                </h3>
                <p className="text-[10px] text-slate-400">{vehicle.make} {vehicle.model} ({vehicle.year})</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                className={`p-1.5 rounded-lg text-slate-400 hover:text-white transition-colors ${showVoiceSettings ? 'bg-slate-800 text-cyan-400' : ''}`}
                title="Настройки голоса"
              >
                <Sliders className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white transition-colors hidden sm:inline-block"
                title={isExpanded ? "Уменьшить" : "Развернуть"}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white transition-colors"
                title="Закрыть"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Voice Settings drawer */}
          {showVoiceSettings && (
            <div className="p-3 bg-slate-900 border-b border-slate-800 text-xs space-y-2.5 animate-in slide-in-from-top-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-300 font-semibold">Голос диктора:</span>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => handleGenderChange('female')}
                    className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                      voiceGender === 'female' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    Женский
                  </button>
                  <button
                    onClick={() => handleGenderChange('male')}
                    className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                      voiceGender === 'male' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    Мужской
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-300 font-semibold">Громкость:</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={voiceVolume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="flex-1 accent-cyan-500"
                />
                <span className="font-mono text-cyan-400 text-[11px] w-8 text-right">
                  {Math.round(voiceVolume * 100)}%
                </span>
              </div>
            </div>
          )}

          {/* Messages list */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3">
            {messages.map(msg => {
              const isBot = msg.sender === 'assistant';

              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${isBot ? '' : 'flex-row-reverse'}`}
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-xs ${
                    isBot ? 'bg-cyan-950 text-cyan-400 border border-cyan-800' : 'bg-blue-600 text-white'
                  }`}>
                    {isBot ? <Bot className="w-3.5 h-3.5" /> : 'Вы'}
                  </div>

                  <div className={`max-w-[85%] rounded-xl p-3 text-xs leading-relaxed ${
                    isBot 
                      ? 'bg-slate-900 border border-slate-800 text-slate-200' 
                      : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.text}</p>

                    {/* Browser search references */}
                    {msg.references && msg.references.length > 0 && (
                      <div className="pt-2 mt-2 border-t border-slate-800 space-y-1">
                        <span className="text-[10px] text-slate-400 font-semibold block">Поиск в браузере:</span>
                        {msg.references.map((r, i) => (
                          <a
                            key={i}
                            href={r.url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 text-[11px] font-medium"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span className="truncate">{r.title}</span>
                          </a>
                        ))}
                      </div>
                    )}

                    {/* Footer buttons for Bot */}
                    {isBot && (
                      <div className="flex items-center justify-between pt-2 text-slate-500 text-[10px]">
                        <span>{msg.timestamp}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleSpeak(msg)}
                            className="hover:text-cyan-400 transition-colors p-0.5"
                            title="Озвучить"
                          >
                            <Volume2 className={`w-3.5 h-3.5 ${isSpeakingId === msg.id ? 'text-cyan-400 animate-bounce' : ''}`} />
                          </button>
                          <button
                            onClick={() => handleCopy(msg)}
                            className="hover:text-cyan-400 transition-colors p-0.5"
                            title="Копировать"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Suggested buttons */}
                    {msg.suggestedActions && (
                      <div className="pt-2 flex flex-wrap gap-1">
                        {msg.suggestedActions.map((s, i) => (
                          <button
                            key={i}
                            onClick={() => handleSendMessage(s)}
                            className="px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-[10px] text-cyan-300 transition-colors text-left"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chat input footer */}
          <div className="p-2.5 border-t border-slate-800 bg-[#0B1220] flex items-center gap-2">
            <button
              onClick={handleToggleMute}
              className={`p-2 rounded-xl border transition-colors ${
                isMuted 
                  ? 'bg-red-950/60 border-red-800 text-red-400' 
                  : 'bg-slate-900 border-slate-700 text-cyan-400'
              }`}
              title={isMuted ? "Включить звук" : "Выключить звук"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
              placeholder="Спросите про датчик или ошибку..."
              className="flex-1 px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />

            <button
              onClick={() => handleSendMessage()}
              className="p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
