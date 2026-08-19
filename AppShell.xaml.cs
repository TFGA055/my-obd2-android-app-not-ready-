using OBD2App.Pages;
using OBD2App.Services;

namespace OBD2App;

public partial class AppShell : Shell
{
    public AppShell(IServiceProvider services)
    {
        InitializeComponent();
        Items.Clear();

        var session = services.GetRequiredService<SessionService>();
        Items.Add(Tab("Главная", "home", new HomePage()));
        Items.Add(Tab("Датчики", "live", new LiveDataPage()));
        Items.Add(Tab("Ошибки", "dtc", new DtcPage()));
        Items.Add(Tab("Тесты", "tests", new TestsPage()));
        Items.Add(Tab("Помощник", "ai", new AssistantPage()));
        Items.Add(Tab("Настройки", "settings", new SettingsPage()));
        if (session.Features.SourceViewer)
            Items.Add(Tab("Исходный код", "source", new SourcePage()));
    }

    static FlyoutItem Tab(string title, string route, Page page)
    {
        page.Title = title;
        var item = new FlyoutItem { Title = title, Route = route };
        item.Items.Add(new ShellContent
        {
            Title = title,
            Content = page
        });
        return item;
    }
}
