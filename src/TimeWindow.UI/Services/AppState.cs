using System.Reflection;
using System.Text.Json;
using Microsoft.JSInterop;
using TimeWindow.Core;

namespace TimeWindow.UI.Services;

/// <summary>The stories and the child's progress. Progress is kept in the page's local storage, on the phone only.</summary>
public sealed class AppState(IJSRuntime js)
{
    private const string Key = "tw-progress";
    private static readonly Lazy<Catalog> Content = new(() =>
    {
        using var stream = typeof(AppState).Assembly.GetManifestResourceStream("stories.json")
            ?? throw new InvalidOperationException("stories.json is missing from TimeWindow.UI");
        using var reader = new StreamReader(stream);
        return Catalog.Parse(reader.ReadToEnd());
    });

    private bool _loaded;

    public Catalog Catalog => Content.Value;
    public Progress Progress { get; private set; } = new();
    public static DateOnly Today => DateOnly.FromDateTime(DateTime.Now);

    public async Task EnsureLoadedAsync()
    {
        if (_loaded)
            return;
        var json = await js.InvokeAsync<string?>("tw.load", Key);
        if (!string.IsNullOrEmpty(json))
        {
            try { Progress = JsonSerializer.Deserialize(json, CoreJson.Default.Progress) ?? new(); }
            catch (JsonException) { Progress = new(); } // an old or broken save: start again rather than crash
        }
        _loaded = true;
    }

    public Task SaveAsync() => js.InvokeVoidAsync("tw.save", Key, JsonSerializer.Serialize(Progress, CoreJson.Default.Progress)).AsTask();

    public async Task ResetAsync()
    {
        Progress = new();
        await SaveAsync();
    }
}
