using TimeWindow.UI.Services;

namespace TimeWindow.Mobile;

/// <summary>Sunny's voice through the phone's own text-to-speech engine (offline, no network).</summary>
public sealed class PhoneSpeech : ISpeech
{
    private CancellationTokenSource? _talking;
    private Locale? _voice;
    private bool _looked;

    public async Task<int> SayAsync(string text)
    {
        await StopAsync();
        if (!_looked)
        {
            _looked = true;
            var locales = await TextToSpeech.Default.GetLocalesAsync();
            _voice = locales.FirstOrDefault(l => l.Language == "en" && l.Country == "IN")
                ?? locales.FirstOrDefault(l => l.Language == "en");
        }
        _talking = new CancellationTokenSource();
        var options = new SpeechOptions { Pitch = 1.15f, Volume = 1f, Locale = _voice };
        _ = TextToSpeech.Default.SpeakAsync(text, options, _talking.Token)
            .ContinueWith(_ => { }, TaskScheduler.Default); // stopping part way is normal, not an error
        return ISpeech.Estimate(text);
    }

    public Task StopAsync()
    {
        _talking?.Cancel();
        _talking = null;
        return Task.CompletedTask;
    }
}
