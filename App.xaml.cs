using OBD2App.Pages;
using OBD2App.Services;

namespace OBD2App;

public partial class App : Application
{
    public static IServiceProvider Services { get; private set; } = default!;

    public App(IServiceProvider services, AppFlow flow)
    {
        InitializeComponent();
        Services = services;
        MainPage = flow.CreateRoot();
    }
}
