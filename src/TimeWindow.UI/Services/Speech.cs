using Microsoft.JSInterop;

namespace TimeWindow.UI.Services;

/// <summary>Sunny's voice. The Android app uses the phone's own speech engine; the browser uses the page's.</summary>
public interface ISpeech
{
    /// <summary>Starts reading the text aloud and returns about how long it takes, in milliseconds.</summary>
    Task<int> SayAsync(string text);

    Task StopAsync();

    /// <summary>A rough reading time, so Sunny's mouth moves for as long as the voice speaks.</summary>
    public static int Estimate(string text) => Math.Clamp(text.Length * 62, 900, 12000);
}

public sealed class BrowserSpeech(IJSRuntime js) : ISpeech
{
    public async Task<int> SayAsync(string text)
    {
        await js.InvokeVoidAsync("tw.speak", text);
        return ISpeech.Estimate(text);
    }

    public Task StopAsync() => js.InvokeVoidAsync("tw.stopSpeaking").AsTask();
}
