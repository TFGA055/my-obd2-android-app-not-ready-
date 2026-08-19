import React, { useState } from 'react';
import { 
  Code2, 
  FileCode, 
  Copy, 
  Check, 
  ShieldAlert, 
  Folder, 
  FolderOpen,
  Terminal,
  Cpu
} from 'lucide-react';
import { UserSession } from '../types';

interface SourcePageProps {
  session: UserSession;
}

interface SourceFile {
  name: string;
  path: string;
  language: string;
  content: string;
}

const SOURCE_FILES: SourceFile[] = [
  {
    name: 'ObdClient.cs',
    path: 'OBD2App/Services/ObdClient.cs',
    language: 'csharp',
    content: `// OBD Pulse ELM327 Client Service
namespace OBD2App.Services;

public class ObdClient
{
    private readonly IBluetoothService _bluetooth;
    private readonly ILogger<ObdClient> _logger;

    public ObdClient(IBluetoothService bluetooth, ILogger<ObdClient> logger)
    {
        _bluetooth = bluetooth;
        _logger = logger;
    }

    public async Task<int> ReadRpmAsync(CancellationToken ct = default)
    {
        // PID 010C: Engine RPM ((A*256)+B)/4
        var response = await SendCommandAsync("010C", ct);
        var bytes = ParseHexPayload(response);
        if (bytes.Length >= 2)
        {
            return ((bytes[0] * 256) + bytes[1]) / 4;
        }
        return 0;
    }

    public async Task<int> ReadSpeedAsync(CancellationToken ct = default)
    {
        // PID 010D: Vehicle Speed A km/h
        var response = await SendCommandAsync("010D", ct);
        var bytes = ParseHexPayload(response);
        return bytes.Length > 0 ? bytes[0] : 0;
    }

    public async Task<List<string>> ReadDtcCodesAsync(CancellationToken ct = default)
    {
        // Mode 03: Request Stored Diagnostic Trouble Codes
        var response = await SendCommandAsync("03", ct);
        return DtcDecoder.ExtractCodes(response);
    }

    public async Task<bool> ClearDtcCodesAsync(CancellationToken ct = default)
    {
        // Mode 04: Clear DTCs and Reset Malfunction Indicator Lamp (MIL)
        var response = await SendCommandAsync("04", ct);
        return response.Contains("44");
    }
}`
  },
  {
    name: 'ActivationService.cs',
    path: 'OBD2App/Services/ActivationService.cs',
    language: 'csharp',
    content: `// OBD Pulse Activation and License Verification Service
namespace OBD2App.Services;

public class ActivationService
{
    private static readonly HashSet<string> AdminKeys = new(StringComparer.OrdinalIgnoreCase)
    {
        "ADMIN-PULSE-9K2M-7X4Q",
        "ADMIN-NEXUS-4H8W-1R6T",
        "ADMIN-SOURCE-8D3V-2L9C"
    };

    private static readonly HashSet<string> UserKeys = new(StringComparer.OrdinalIgnoreCase)
    {
        "USER-DRIVE-3L9P-8C2N",
        "USER-SCAN-7M4K-5B1V",
        "USER-AUTO-2Q8D-6F3H",
        "USER-OBD2-1W5Y-9J7Z",
        "USER-PULSE-6T4R-0K8M"
    };

    public RoleLevel EvaluateCode(string rawCode)
    {
        var clean = rawCode.Trim().ToUpperInvariant();
        if (AdminKeys.Contains(clean)) return RoleLevel.Admin;
        if (UserKeys.Contains(clean)) return RoleLevel.User;
        return RoleLevel.Guest;
    }
}`
  },
  {
    name: 'PidDecoder.cs',
    path: 'OBD2App/Models/PidDecoder.cs',
    language: 'csharp',
    content: `// Standard SAE J1979 / ISO 15031-5 PID Calculation Formulas
namespace OBD2App.Models;

public static class PidDecoder
{
    public static double CalculateCoolant(byte a) => a - 40.0; // °C
    public static double CalculateThrottle(byte a) => (a * 100.0) / 255.0; // %
    public static double CalculateEngineLoad(byte a) => (a * 100.0) / 255.0; // %
    public static double CalculateFuelTrim(byte a) => ((a - 128.0) * 100.0) / 128.0; // %
    public static double CalculateVoltage(byte a, byte b) => ((a * 256.0) + b) / 1000.0; // Volts
    public static double CalculateMaf(byte a, byte b) => ((a * 256.0) + b) / 100.0; // g/s
}`
  },
  {
    name: 'MauiProgram.cs',
    path: 'MauiProgram.cs',
    language: 'csharp',
    content: `using Microsoft.Extensions.Logging;
using OBD2App.Services;

namespace OBD2App;

public static class MauiProgram
{
    public static MauiApp CreateMauiApp()
    {
        var builder = MauiApp.CreateBuilder();
        builder
            .UseMauiApp<App>()
            .ConfigureFonts(_ => { });

        builder.Services.AddSingleton<SettingsService>();
        builder.Services.AddSingleton<SessionService>();
        builder.Services.AddSingleton<ObdClient>();
        builder.Services.AddSingleton<AssistantService>();
        builder.Services.AddSingleton<VoiceService>();
        builder.Services.AddSingleton<PermissionGate>();
        builder.Services.AddSingleton<SourceLibrary>();
        builder.Services.AddSingleton<AppFlow>();

        return builder.Build();
    }
}`
  }
];

export const SourcePage: React.FC<SourcePageProps> = ({ session }) => {
  const [selectedFile, setSelectedFile] = useState<SourceFile>(SOURCE_FILES[0]);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-[#0E1626] border border-amber-800/40 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-950 text-amber-400 border border-amber-700/60">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <span>Просмотр исходного кода приложения</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-900/60 text-amber-300 border border-amber-600/50">
                  ADMIN ONLY
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                Внутренние алгоритмы декодирования PID, протоколов ELM327 и криптографии лицензий
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* File Navigator (1 col) */}
        <div className="p-4 rounded-2xl bg-[#0E1626] border border-slate-800 space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block px-2 mb-2">
            Файлы проекта:
          </span>
          <div className="space-y-1">
            {SOURCE_FILES.map(file => {
              const isSelected = selectedFile.name === file.name;
              return (
                <button
                  key={file.name}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono transition-all text-left ${
                    isSelected
                      ? 'bg-amber-950/60 text-amber-300 border border-amber-700/60 font-bold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <FileCode className={`w-4 h-4 ${isSelected ? 'text-amber-400' : 'text-slate-500'}`} />
                  <span className="truncate">{file.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Code Viewer (3 cols) */}
        <div className="lg:col-span-3 rounded-2xl bg-[#0E1626] border border-slate-800 flex flex-col overflow-hidden">
          {/* File bar */}
          <div className="px-5 py-3 border-b border-slate-800 bg-[#0B1220] flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <span className="text-slate-500">{selectedFile.path}</span>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              <span>{isCopied ? 'Скопировано' : 'Копировать'}</span>
            </button>
          </div>

          {/* Code text content */}
          <div className="p-5 bg-slate-950 overflow-x-auto font-mono text-xs text-slate-200 leading-relaxed max-h-[500px] overflow-y-auto">
            <pre className="text-slate-300">
              <code>{selectedFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
