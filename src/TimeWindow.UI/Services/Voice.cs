using System.Text;
using System.Text.Json;
using Microsoft.JSInterop;

namespace TimeWindow.UI.Services;

/// <summary>
/// Sunny's voice: a natural recorded voice for every line the app says (wwwroot/voice, made with the Kokoro voice
/// model by scripts/voice/record.py), and the device's own speech for anything not recorded. Works offline.
/// Lines may hold "{Name}": the recording leaves the name out; the device voice says it.
/// </summary>
public sealed class Voice(IJSRuntime js, ISpeech fallback, AppState state)
{
    /// <summary>Recorded lines: key → length in milliseconds (wwwroot/voice/index.json, built into the app).</summary>
    private static readonly Lazy<Dictionary<string, int>> Clips = new(() =>
    {
        using var stream = typeof(Voice).Assembly.GetManifestResourceStream("voice.json");
        return stream is null ? [] : JsonSerializer.Deserialize(stream, VoiceJson.Default.DictionaryStringInt32) ?? [];
    });

    /// <summary>The file name for a line: FNV-1a 64-bit of the trimmed text (scripts/voice/record.py does the same).</summary>
    public static string Key(string text)
    {
        var hash = 14695981039346656037UL;
        foreach (var b in Encoding.UTF8.GetBytes(text.Trim()))
        {
            hash ^= b;
            hash *= 1099511628211UL;
        }
        return hash.ToString("x16");
    }

    /// <summary>Starts saying the line and returns about how long it takes, in milliseconds.</summary>
    public async Task<int> SayAsync(string line)
    {
        await StopAsync();
        var key = Key(line);
        if (Clips.Value.TryGetValue(key, out var ms))
        {
            await js.InvokeVoidAsync("tw.play", Theme.Asset($"voice/{key}.mp3"));
            return ms;
        }
        var name = string.IsNullOrWhiteSpace(state.Progress.Name) ? "Explorer" : state.Progress.Name;
        return await fallback.SayAsync(line.Replace("{Name}", name));
    }

    public async Task StopAsync()
    {
        await js.InvokeVoidAsync("tw.stopAudio");
        await fallback.StopAsync();
    }
}

[System.Text.Json.Serialization.JsonSerializable(typeof(Dictionary<string, int>))]
internal sealed partial class VoiceJson : System.Text.Json.Serialization.JsonSerializerContext;
