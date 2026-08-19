import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Volume2, 
  Copy, 
  ExternalLink, 
  Search, 
  HelpCircle, 
  Car, 
  Wrench,
  CheckCircle2
} from 'lucide-react';
import { AssistantMessage, UserSession, VehicleProfile, DtcCode } from '../types';
import { speechService } from '../services/speechService';
import { ALL_OBD_CODES_DICTIONARY } from '../services/dtcDatabase';

interface AssistantPageProps {
  session: UserSession;
  vehicle: VehicleProfile;
  dtcs: DtcCode[];
}

export const AssistantPage: React.FC<AssistantPageProps> = ({ session, vehicle, dtcs }) => {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: `Здравствуйте! Я диагностический помощник OBD Pulse для вашего ${vehicle.make} ${vehicle.model}. Я могу расшифровать коды неисправностей, объяснить симптомы поломок (троит мотор, плавают обороты, вырос расход) и предложить пошаговый план ремонта с голосовой озвучкой.`,
      timestamp: 'Сейчас',
      suggestedActions: [
        'Проанализировать текущие ошибки ЭБУ',
        'Почему плавают обороты холостого хода?',
        'Как проверить датчик MAF / ДМРВ?',
        'Что означает ошибка P0420?'
      ]
    }
  ]);

  const [inputVal, setInputVal] = useState('');
  const [searchDtcQuery, setSearchDtcQuery] = useState('');
  const [isSpeakingId, setIsSpeakingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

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

    // Generate intelligent contextual response
    setTimeout(() => {
      let reply = '';
      const lower = text.toLowerCase();

      if (lower.includes('ошиб') || lower.includes('dtc') || lower.includes('check') || lower.includes('чек')) {
        if (dtcs.length === 0) {
          reply = 'В текущей сессии диагностика не обнаружила сохраненных ошибок в ЭБУ двигателя. Все параметры в пределах заводских допусков.';
        } else {
          reply = `В памяти вашего ${vehicle.make} ${vehicle.model} зафиксировано ${dtcs.length} кодов: ${dtcs.map(d => `${d.code} (${d.title})`).join(', ')}. Рекомендую в первую очередь устранить причину ошибки ${dtcs[0].code} и проверить проводку датчиков.`;
        }
      } else if (lower.includes('p0420') || lower.includes('катализатор')) {
        reply = 'Код P0420 указывает на снижение эффективности каталитического нейтрализатора. Возможные причины: износ сот катализатора, выход из строя нижнего лямбда-зонда (O2 Sensor 2) или подсос воздуха в выпуске. Для точной диагностики сравните синусоиды напряжения верхнего и нижнего датчиков кислорода.';
      } else if (lower.includes('p0171') || lower.includes('бедн')) {
        reply = 'Код P0171 означает бедную смесь (избыток воздуха или нехватка бензина). Наиболее частые причины: подсос воздуха через прокладки впуска/вакуумные шланги, загрязнение датчика расхода воздуха (MAF) или забитый топливный фильтр.';
      } else if (lower.includes('троит') || lower.includes('пропуск') || lower.includes('p0300')) {
        reply = 'Пропуски воспламенения (P0300/P030X) обычно вызваны: 1) износом или загрязнением свечей зажигания, 2) пробоем индивидуальной катушки зажигания, 3) забитой топливной форсункой, 4) потерей компрессии в цилиндре.';
      } else if (lower.includes('обороты') || lower.includes('плава')) {
        reply = 'Плавающие обороты холостого хода чаще всего связаны с загрязнением дроссельной заслонки (требуется чистка и адаптация), подсосом неучтенного воздуха через систему впуска или неисправностью клапана продувки адсорбера (EVAP).';
      } else if (lower.includes('maf') || lower.includes('дмрв')) {
        reply = 'Проверка датчика расхода воздуха MAF: на заглушенном авто напряжение покоя должно составлять 0.98–1.02 В. На холостом ходу исправный ДМРВ показывает около 2.0–3.5 г/с (в зависимости от объема двигателя). Чистить датчик разрешено только специальными спреями без механического контакта.';
      } else {
        reply = `По вашему запросу «${text}» для ${vehicle.make} ${vehicle.model}: рекомендуется провести визуальный осмотр подкапотного пространства, проверить герметичность впускного тракта дымогенератором, а также проконтролировать коррекции топлива (STFT / LTFT) во вкладке «Датчики».`;
      }

      const botMsg: AssistantMessage = {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
        references: [
          { title: `Искать «${text} ${vehicle.make}» на Drive2`, url: `https://www.drive2.ru/search/?text=${encodeURIComponent(text + ' ' + vehicle.make)}` },
          { title: `Видео ремонта на YouTube`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent('ремонт ' + text + ' ' + vehicle.make)}` }
        ]
      };

      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  const handleSpeak = (msg: AssistantMessage) => {
    setIsSpeakingId(msg.id);
    speechService.speak(msg.text, () => {
      setIsSpeakingId(null);
    });
  };

  const handleCopy = (msg: AssistantMessage) => {
    navigator.clipboard.writeText(msg.text);
    setCopiedId(msg.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const filteredDtcDict = ALL_OBD_CODES_DICTIONARY.filter(d => 
    d.code.toLowerCase().includes(searchDtcQuery.toLowerCase()) ||
    d.title.toLowerCase().includes(searchDtcQuery.toLowerCase()) ||
    d.category.toLowerCase().includes(searchDtcQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-[#0E1626] border border-slate-800 space-y-1">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Bot className="w-5 h-5 text-cyan-400" />
          <span>Диагностический автопомощник OBD Pulse</span>
        </h1>
        <p className="text-xs text-slate-400">
          Консультации по кодам ошибок, симптомам неисправностей, голосовая озвучка и ссылки на мануалы
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Chat window (2 cols) */}
        <div className="lg:col-span-2 rounded-2xl bg-[#0E1626] border border-slate-800 flex flex-col h-[520px] overflow-hidden">
          {/* Message scroll area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map(msg => {
              const isBot = msg.sender === 'assistant';

              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isBot ? '' : 'flex-row-reverse'}`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    isBot ? 'bg-cyan-950 text-cyan-400 border border-cyan-800/60' : 'bg-blue-600 text-white'
                  }`}>
                    {isBot ? <Bot className="w-4 h-4" /> : <Car className="w-4 h-4" />}
                  </div>

                  <div className={`max-w-[85%] rounded-2xl p-4 space-y-2 text-xs leading-relaxed ${
                    isBot 
                      ? 'bg-slate-900/90 border border-slate-800 text-slate-200' 
                      : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.text}</p>

                    {/* External links */}
                    {msg.references && msg.references.length > 0 && (
                      <div className="pt-2 border-t border-slate-800/80 space-y-1">
                        <span className="text-[11px] font-semibold text-slate-400 block">Полезные ссылки:</span>
                        {msg.references.map((ref, idx) => (
                          <a
                            key={idx}
                            href={ref.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 text-[11px] font-medium mr-3"
                          >
                            <span>{ref.title}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    )}

                    {/* Action buttons on bot message */}
                    {isBot && (
                      <div className="flex items-center justify-between pt-1 text-slate-500">
                        <span className="text-[10px]">{msg.timestamp}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleSpeak(msg)}
                            className="hover:text-cyan-400 transition-colors p-1"
                            title="Озвучить ответ"
                          >
                            <Volume2 className={`w-3.5 h-3.5 ${isSpeakingId === msg.id ? 'text-cyan-400 animate-pulse' : ''}`} />
                          </button>
                          <button
                            onClick={() => handleCopy(msg)}
                            className="hover:text-cyan-400 transition-colors p-1"
                            title="Копировать текст"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Suggested buttons */}
                    {msg.suggestedActions && (
                      <div className="pt-2 flex flex-wrap gap-1.5">
                        {msg.suggestedActions.map((sug, i) => (
                          <button
                            key={i}
                            onClick={() => handleSendMessage(sug)}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-cyan-300 transition-colors"
                          >
                            {sug}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="p-3 border-t border-slate-800 bg-slate-900/60 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Задайте вопрос автопомощнику (например: «как почистить дроссель»)..."
              className="flex-1 px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white transition-colors shadow-md shadow-cyan-900/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* OBD2 Code Dictionary Lookup tool (1 col) */}
        <div className="p-5 rounded-2xl bg-[#0E1626] border border-slate-800 flex flex-col h-[520px]">
          <div className="border-b border-slate-800 pb-3 space-y-2 shrink-0">
            <div className="flex items-center gap-2 text-slate-200 font-bold text-sm">
              <Search className="w-4 h-4 text-cyan-400" />
              <span>Справочник кодов OBD2</span>
            </div>
            <input
              type="text"
              value={searchDtcQuery}
              onChange={(e) => setSearchDtcQuery(e.target.value)}
              placeholder="Быстрый поиск по базе (P0100)..."
              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex-1 overflow-y-auto py-3 space-y-2">
            {filteredDtcDict.map(item => (
              <div
                key={item.code}
                onClick={() => handleSendMessage(`Расскажи подробнее про ошибку ${item.code}: ${item.title}`)}
                className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 cursor-pointer transition-colors space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-cyan-400 text-xs">{item.code}</span>
                  <span className="text-[10px] text-slate-500">{item.category}</span>
                </div>
                <h4 className="font-semibold text-slate-200 text-xs">{item.title}</h4>
                <p className="text-[11px] text-slate-400 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
