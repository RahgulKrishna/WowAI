using System.Text.Json;

namespace TimeWindow.Core;

/// <summary>All the app's content: the books and their stories, read from stories.json.</summary>
public sealed record Catalog(IReadOnlyList<string> Books, IReadOnlyList<Story> Stories)
{
    private static readonly JsonSerializerOptions Options = new() { PropertyNameCaseInsensitive = true };

    public static Catalog Parse(string json) =>
        JsonSerializer.Deserialize<Catalog>(json, Options) ?? throw new InvalidDataException("stories.json is empty");

    public Story Story(int number) => Stories.First(s => s.Number == number);

    public IEnumerable<Story> InBook(int book) => Stories.Where(s => s.Book == book);

    public string BookTitle(int book) => Books[book - 1];
}

/// <summary>One topic told stage by stage: long ago, each change, and how AI helps now.</summary>
public sealed record Story(
    int Number, int Book, string Title, string Question, string Then, string Now, string MuseumObject,
    IReadOnlyList<Stage> Stages, IReadOnlyList<Benefit> Benefits, string LastLine,
    IReadOnlyList<Fact> Facts, IReadOnlyList<QuizItem> Quiz)
{
    /// <summary>The story's cover photo: the first stage that has one.</summary>
    public string? Cover => Stages.Select(s => s.Photo).FirstOrDefault(p => p is not null);
}

/// <param name="Picture">"have:name" for a photo in wwwroot/img, otherwise a description of the photo still to find.</param>
/// <param name="Mood">Sunny's face for this stage (happy, wow, think, love, excited...).</param>
/// <param name="HowHard">"Days · postman, sorter, train crew": the time, then who had to help.</param>
public sealed record Stage(string Title, string Year, string Picture, string Mood, string Line, string HowHard, string Sound)
{
    public string? Photo => Picture.StartsWith("have:", StringComparison.Ordinal) ? $"img/{Picture[5..]}.jpg" : null;

    public string Time => HowHard.Split('·')[0].Trim();

    public string? Helpers => HowHard.Split('·') is { Length: > 1 } parts ? parts[1].Trim() : null;
}

public sealed record Benefit(string Name, string Text);

public sealed record Fact(string Text, string Source);

/// <param name="Kind">order, choose, match or sort.</param>
/// <param name="Wrong">For "choose": the wrong choices.</param>
public sealed record QuizItem(string Kind, string Prompt, string Answer, IReadOnlyList<string>? Wrong = null);
