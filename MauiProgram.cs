using Microsoft.Extensions.Logging;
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

#if DEBUG
        builder.Logging.AddDebug();
#endif
        return builder.Build();
    }
}
