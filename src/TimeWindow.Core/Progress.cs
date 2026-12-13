using System.Text.Json.Serialization;

namespace TimeWindow.Core;

/// <summary>Everything the app remembers about the child, saved on the phone only.</summary>
public sealed class Progress
{
    public string Name { get; set; } = "";
    public AgeMode Age { get; set; } = AgeMode.Explorer;
    /// <summary>The welcome screens are done.</summary>
    public bool Started { get; set; }
    /// <summary>Best stars (1–3) for each finished story.</summary>
    public Dictionary<int, int> Stars { get; set; } = [];
    /// <summary>Days on which a story was finished: the week's suns.</summary>
    public HashSet<DateOnly> Days { get; set; } = [];
    /// <summary>A story left part way: its number and the step reached.</summary>
    public int? ResumeStory { get; set; }
    public int ResumeStep { get; set; }
    public bool ReadAloud { get; set; } = true;
    public bool Sounds { get; set; } = true;
    public int DailyMinutes { get; set; } = 20;
    /// <summary>Stories the child keeps with the heart button: the Saved tab.</summary>
    public HashSet<int> Saved { get; set; } = [];

    public int StarsFor(int story) => Stars.GetValueOrDefault(story);
    public bool IsDone(int story) => Stars.ContainsKey(story);
    public bool IsSaved(int story) => Saved.Contains(story);
    public void ToggleSaved(int story) { if (!Saved.Remove(story)) Saved.Add(story); }
    [JsonIgnore] public int TotalStars => Stars.Values.Sum();
    [JsonIgnore] public int DoneCount => Stars.Count;

    /// <summary>Stories open one after another: the first, then each one after a finished story.</summary>
    public bool IsUnlocked(int story) => story == 1 || IsDone(story - 1);

    /// <summary>The story to offer next: the one left part way, else the first not yet finished.</summary>
    public int Next(Catalog catalog) =>
        ResumeStory ?? catalog.Stories.Select(s => s.Number).FirstOrDefault(n => !IsDone(n), catalog.Stories[^1].Number);

    public void Complete(int story, int stars, DateOnly day)
    {
        Stars[story] = Math.Max(StarsFor(story), Math.Clamp(stars, 1, 3));
        Days.Add(day);
        if (ResumeStory == story)
            ResumeStory = null;
    }

    /// <summary>Three stars with no mistakes, two with one or two, one otherwise: never zero.</summary>
    public static int StarsFromMistakes(int mistakes) => mistakes switch { 0 => 3, <= 2 => 2, _ => 1 };

    /// <summary>Monday to Sunday of this week: was a story finished that day?</summary>
    public IReadOnlyList<bool> Week(DateOnly today)
    {
        var monday = today.AddDays(-(((int)today.DayOfWeek + 6) % 7));
        return Enumerable.Range(0, 7).Select(i => Days.Contains(monday.AddDays(i))).ToList();
    }

    public int BookDone(Catalog catalog, int book) => catalog.InBook(book).Count(s => IsDone(s.Number));

    public IReadOnlyList<Badge> Badges(Catalog catalog) =>
    [
        new("First story", "book", DoneCount >= 1),
        new("Time traveller", "clock", DoneCount >= 5),
        new("Super checker", "mag", Stars.Values.Count(s => s == 3) >= 3),
        new("AI helper", "spark", DoneCount >= 10),
        new("Book master", "medal", Enumerable.Range(1, catalog.Books.Count).Any(b => BookDone(catalog, b) == catalog.InBook(b).Count())),
        new("Museum keeper", "museum", DoneCount == catalog.Stories.Count),
    ];
}

public sealed record Badge(string Name, string Icon, bool Earned);
