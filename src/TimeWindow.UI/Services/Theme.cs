namespace TimeWindow.UI.Services;

public static class Theme
{
    private static readonly string[] BookColours = ["#C8652F", "#2E6F95", "#15958C", "#9B4F96", "#3E7D4E"];

    public static string BookColour(int book) => BookColours[(book - 1) % BookColours.Length];

    public static string AgeLabel(TimeWindow.Core.AgeMode age) => age switch
    {
        TimeWindow.Core.AgeMode.Little => "Little Explorer · 3–5",
        TimeWindow.Core.AgeMode.Innovator => "Innovator · 10–13",
        _ => "Explorer · 6–9",
    };

    /// <summary>A file from TimeWindow.UI/wwwroot (photos), as the page sees it.</summary>
    public static string Asset(string path) => "_content/TimeWindow.UI/" + path;

    public static string Greeting(DateTime now) => now.Hour switch { < 12 => "Good morning", < 17 => "Good afternoon", _ => "Good evening" };
}
