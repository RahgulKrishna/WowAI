using System.Text.Json;

namespace TimeWindow.Core;

/// <summary>All the app's content: the books and their stories, read from stories.json.</summary>
public sealed record Catalog(IReadOnlyList<string> Books, IReadOnlyList<Story> Stories, IReadOnlyList<Greeting>? Greetings = null)
{
    public static Catalog Parse(string json) =>
        JsonSerializer.Deserialize(json, CoreJson.Default.Catalog) ?? throw new InvalidDataException("stories.json is empty");

    public Story Story(int number) => Stories.First(s => s.Number == number);

    public IEnumerable<Story> InBook(int book) => Stories.Where(s => s.Book == book);

    public string BookTitle(int book) => Books[book - 1];
}

/// <summary>One mission told as tries through time: each older way gets closer, and AI (with the child) finishes it.</summary>
/// <param name="Mission">What the child must do, spoken at the start; "{Name}" becomes the child's name.</param>
/// <param name="Goal">The mission in a few words, shown while the story plays ("Grandma's birthday: tomorrow").</param>
public sealed record Story(
    int Number, int Book, string Title, string Question, string Then, string Now, string MuseumObject,
    IReadOnlyList<Stage> Stages, IReadOnlyList<Benefit> Benefits, string LastLine,
    IReadOnlyList<Fact> Facts, IReadOnlyList<QuizItem> Quiz, string? Mission = null, string? Goal = null,
    string? ComicCover = null, HowItWorks? How = null)
{
    /// <summary>The story's cover: its comic cover if it has one, otherwise the first stage photo.</summary>
    public string? Cover => ComicCover is { } c ? $"img/{c}.jpg" : Stages.Select(s => s.Photo).FirstOrDefault(p => p is not null);
}

/// <param name="Picture">"have:name" for a photo in wwwroot/img, otherwise a description of the photo still to find.</param>
/// <param name="Mood">Sunny's face for this stage (happy, wow, think, love, excited...).</param>
/// <param name="HowHard">"Days · postman, sorter, train crew": the time, then who had to help.</param>
/// <param name="Action">What the child taps to try the mission this way ("Ring the bell").</param>
/// <param name="Result">How the try went: no, almost or yes.</param>
/// <param name="Verdict">What happened, said after the try ("Weeks on the road. Too late!").</param>
/// <param name="Choice">For the AI try: the decision the child makes (any option is a good one).</param>
public sealed record Stage(
    string Title, string Year, string Picture, string Mood, string Line, string HowHard, string Sound,
    string? Action = null, string? Result = null, string? Verdict = null, StageChoice? Choice = null,
    string? Line2 = null, string? Mood2 = null, IReadOnlyList<string>? Art = null,
    IReadOnlyList<string>? Comic = null, IReadOnlyList<string>? Bang = null)
{
    /// <summary>The comic picture for a beat (0 or 1), from wwwroot/img, when the story has comic pictures.</summary>
    public string? ComicFor(int beat) => Comic is { Count: > 0 } c ? $"img/{c[Math.Min(beat, c.Count - 1)]}.jpg" : null;

    /// <summary>The comic sound word that pops up on a beat ("BEEP BEEP!").</summary>
    public string? BangFor(int beat) => Bang is { Count: > 0 } b ? b[Math.Min(beat, b.Count - 1)] : null;

    public string? Photo => Picture.StartsWith("have:", StringComparison.Ordinal) ? $"img/{Picture[5..]}.jpg" : null;

    public string Time => HowHard.Split('·')[0].Trim();

    public string? Helpers => HowHard.Split('·') is { Length: > 1 } parts ? parts[1].Trim() : null;
}

/// <summary>A choice the child makes in the AI try: the AI offers, the child decides.</summary>
public sealed record StageChoice(string Prompt, IReadOnlyList<string> Options);

/// <summary>How Sunny says hello at the start of a story: Text shows the child's name ("{Name}"); Say is what the
/// recorded voice says (no name, so it can be recorded once). First is for a child's very first story.</summary>
public sealed record Greeting(string Text, string Say, bool First = false);

/// <summary>How the story's AI works, shown after the stages: three steps (it senses, it thinks, it acts) and an
/// everyday comparison. The AI-first stories (2016 to today) have it.</summary>
/// <param name="Like">"It's like …": an everyday comparison.</param>
/// <param name="BigKids">Two sentences with the real technical words, for Innovators (10–13).</param>
/// <param name="Little">A caption of six words or fewer, for Little explorers (3–5).</param>
/// <param name="Team">What people still do alongside the AI.</param>
public sealed record HowItWorks(string Senses, string Thinks, string Acts, string Like, string BigKids, string Little, string Team)
{
    /// <summary>What Sunny says on the "How does the AI work?" screen (scripts/voice/record.py records the same).</summary>
    public string Said(bool little) =>
        little ? $"How does the AI work? {Little}" : $"How does the AI work? {Senses} {Thinks} {Acts} {Like}";
}

public sealed record Benefit(string Name, string Text);

public sealed record Fact(string Text, string Source);

/// <param name="Kind">order, choose, match or sort.</param>
/// <param name="Wrong">For "choose": the wrong choices.</param>
public sealed record QuizItem(string Kind, string Prompt, string Answer, IReadOnlyList<string>? Wrong = null);
