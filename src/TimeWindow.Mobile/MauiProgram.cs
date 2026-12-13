using TimeWindow.UI.Services;

namespace TimeWindow.Mobile;

public static class MauiProgram
{
    public static MauiApp CreateMauiApp()
    {
        var builder = MauiApp.CreateBuilder();
        builder.UseMauiApp<App>();
        builder.Services.AddMauiBlazorWebView();
#if DEBUG
        builder.Services.AddBlazorWebViewDeveloperTools();
#endif
        // the same services as the browser preview (src/TimeWindow.Web/Program.cs), but scoped: JavaScript is reached
        // through the web view's own IJSRuntime, which only exists inside the web view's scope
        builder.Services.AddScoped<AppState>();
        builder.Services.AddSingleton<ISpeech, PhoneSpeech>(); // the phone's own voice, for anything not recorded
        builder.Services.AddScoped<Voice>(); // Sunny's recorded voice (wwwroot/voice)
        // new versions come from GitHub Releases (no app store): the Update notice installs them in place, as in Enso.
        // This is the app's only network call; it sends nothing about the child.
        builder.Services.AddSingleton(new AppUpdates(new HttpClient { Timeout = TimeSpan.FromMinutes(10) }));
        return builder.Build();
    }
}
