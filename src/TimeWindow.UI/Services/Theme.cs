using TimeWindow.Core;
namespace TimeWindow.UI.Services;

public static class Theme
{
    private static readonly string[] BookColours = ["#C8652F", "#2E6F95", "#15958C", "#9B4F96", "#3E7D4E"];

    public static string BookColour(int book) => BookColours[(book - 1) % BookColours.Length];

    // the light look: each book has a soft pastel, a deeper ink for its text and a 3D picture (wwwroot/art, Fluent Emoji, MIT)
    private static readonly (string Tint, string Deep, string Art)[] Books =
    [
        ("#ECE8FF", "#5B4BD9", "books"), ("#DFF0FF", "#2B6CB0", "rocket"), ("#DDF6E8", "#1E8A55", "house"),
        ("#FFE4F0", "#C2417F", "palette"), ("#FFF2C7", "#A66A00", "microscope"),
    ];

    public static string BookTint(int book) => Books[(book - 1) % Books.Length].Tint;

    public static string BookDeep(int book) => Books[(book - 1) % Books.Length].Deep;

    public static string BookArt(int book) => Art(Books[(book - 1) % Books.Length].Art);

    /// <summary>A 3D picture from wwwroot/art.</summary>
    public static string Art(string name) => Asset($"art/{name}.png");

    public static string AgeLabel(TimeWindow.Core.AgeMode age) => age switch
    {
        TimeWindow.Core.AgeMode.Little => "Little Explorer · 3–5",
        TimeWindow.Core.AgeMode.Innovator => "Innovator · 10–13",
        _ => "Explorer · 6–9",
    };

    /// <summary>A file from TimeWindow.UI/wwwroot (photos), as the page sees it.</summary>
    public static string Asset(string path) => "_content/TimeWindow.UI/" + path;

    /// <summary>About how long a story takes, in minutes (from its steps for this age).</summary>
    public static int Minutes(Story story, AgeMode age, int fromStep = 0) =>
        Math.Max(1, (int)Math.Ceiling(Math.Max(0, StoryPlan.For(story, age).Count - fromStep) * 0.6));

    public static string Greeting(DateTime now) => now.Hour switch { < 12 => "Good morning", < 17 => "Good afternoon", _ => "Good evening" };
}
