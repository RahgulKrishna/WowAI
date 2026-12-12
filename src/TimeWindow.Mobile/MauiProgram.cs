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
        builder.Services.AddSingleton<ISpeech, PhoneSpeech>(); // the phone's own voice: works offline
        return builder.Build();
    }
}
