using System.Text.Json;
using System.Text.Json.Serialization;

namespace TimeWindow.UI.Services;

/// <summary>Who made each photo and under which licence (wwwroot/img/credits.json, written by scripts/photos/use.py).</summary>
public static class Credits
{
    public sealed record Credit(string What, string Author, string License, string Page);

    public static IReadOnlyList<Credit> All { get; } = Load();

    private static List<Credit> Load()
    {
        using var stream = typeof(Credits).Assembly.GetManifestResourceStream("credits.json");
        return stream is null ? [] : JsonSerializer.Deserialize(stream, CreditsJson.Default.ListCredit) ?? [];
    }
}

[JsonSourceGenerationOptions(PropertyNameCaseInsensitive = true)]
[JsonSerializable(typeof(List<Credits.Credit>))]
internal sealed partial class CreditsJson : JsonSerializerContext;
