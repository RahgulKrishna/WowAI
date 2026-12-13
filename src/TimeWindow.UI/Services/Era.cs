using System.Text.RegularExpressions;
using TimeWindow.Core;

namespace TimeWindow.UI.Services;

/// <summary>How a stage's time looks when there's no photo: its colours, its year in big type, and an icon.</summary>
/// <param name="Kind">The colour scheme: ancient, past, modern or ai.</param>
public sealed partial record Era(string Kind, string Big)
{
    public static Era Of(Stage stage)
    {
        var year = Year().Match(stage.Year);
        if (stage.Year.StartsWith("Today", StringComparison.OrdinalIgnoreCase))
            return new("ai", "Now");
        if (!year.Success)
            return new("ancient", stage.Year.Contains("ago", StringComparison.OrdinalIgnoreCase) ? "Long ago" : stage.Year);
        var y = int.Parse(year.Value);
        var big = stage.Year.Contains('s') && year.Value.Length == 4 ? year.Value + "s" : year.Value;
        return new(y < 1900 ? "past" : "modern", big);
    }

    /// <summary>An icon for the stage's idea, from words in its title; otherwise one for its time.</summary>
    public static string IconFor(Stage stage)
    {
        var t = stage.Title.ToLowerInvariant();
        foreach (var (words, icon) in Icons)
            if (words.Any(t.Contains))
                return icon;
        return Of(stage).Kind == "ai" ? "spark" : "clock";
    }

    private static readonly (string[] Words, string Icon)[] Icons =
    [
        (["letter", "post", "mail", "email"], "mail"),
        (["phone", "call", "telegraph", "talk", "drum"], "phone"),
        (["book", "librar", "encyclop", "read", "braille", "slate", "school"], "book"),
        (["search", "web", "internet", "computer", "screen"], "globe"),
        (["star", "compass", "map", "gps", "way"], "compass"),
        (["runner", "rider", "elder", "people", "someone"], "people"),
        (["machine", "engine", "factory", "robot"], "bolt"),
        (["light", "lamp", "fire", "electric"], "bulb"),
        (["music", "song", "sound", "radio"], "note"),
        (["photo", "camera", "picture", "film"], "camera"),
        (["doctor", "medic", "health", "heart"], "heart"),
        (["safe", "lock", "guard"], "shield"),
    ];

    [GeneratedRegex(@"\d{3,4}")]
    private static partial Regex Year();
}
