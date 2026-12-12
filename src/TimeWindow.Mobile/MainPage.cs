using Microsoft.AspNetCore.Components.WebView.Maui;

namespace TimeWindow.Mobile;

/// <summary>The whole app is the Time Window Razor UI, shown full screen in a BlazorWebView.</summary>
public sealed class MainPage : ContentPage
{
    public MainPage()
    {
        BackgroundColor = Color.FromArgb("#FFFBF3");
        var view = new BlazorWebView { HostPage = "wwwroot/index.html" };
        view.RootComponents.Add(new RootComponent { Selector = "#app", ComponentType = typeof(Components.Routes) });
        Content = view;
#if ANDROID
        view.HandlerChanged += (_, _) =>
        {
            if (view.Handler?.PlatformView is Android.Webkit.WebView web)
            {
                // apps don't show a scroll bar or stretch when pulled past the end
                web.VerticalScrollBarEnabled = false;
                web.HorizontalScrollBarEnabled = false;
                web.OverScrollMode = Android.Views.OverScrollMode.Never;
                // Sunny talks without the child tapping first
                web.Settings.MediaPlaybackRequiresUserGesture = false;
            }
        };
#endif
    }
}
