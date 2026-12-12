using TimeWindow.Core;

namespace TimeWindow.Core.Tests;

public class ProgressTests
{
    private static readonly Catalog Catalog = Catalog.Parse(File.ReadAllText("stories.json"));
    private static readonly DateOnly Wednesday = new(2026, 12, 9);

    [Fact]
    public void Stories_open_one_after_another()
    {
        var p = new Progress();
        Assert.True(p.IsUnlocked(1));
        Assert.False(p.IsUnlocked(2));
        p.Complete(1, 2, Wednesday);
        Assert.True(p.IsUnlocked(2));
        Assert.Equal(2, p.Next(Catalog));
    }

    [Fact]
    public void Best_stars_are_kept()
    {
        var p = new Progress();
        p.Complete(1, 3, Wednesday);
        p.Complete(1, 1, Wednesday);
        Assert.Equal(3, p.StarsFor(1));
    }

    [Theory]
    [InlineData(0, 3)]
    [InlineData(2, 2)]
    [InlineData(5, 1)]
    public void Stars_never_drop_to_zero(int mistakes, int stars) => Assert.Equal(stars, Progress.StarsFromMistakes(mistakes));

    [Fact]
    public void Week_starts_on_monday()
    {
        var p = new Progress();
        p.Complete(1, 3, new DateOnly(2026, 12, 7)); // Monday
        p.Complete(2, 3, Wednesday);
        Assert.Equal([true, false, true, false, false, false, false], p.Week(Wednesday));
    }

    [Fact]
    public void Little_explorers_get_a_shorter_story()
    {
        var story = Catalog.Story(1);
        var little = StoryPlan.For(story, AgeMode.Little);
        Assert.Equal([0, 2, 4], little.Where(s => s.Kind == StepKind.Stage).Select(s => s.Index));
        Assert.Single(little, s => s.Kind == StepKind.Question);
        Assert.DoesNotContain(little, s => s.Kind == StepKind.Facts);
        var innovator = StoryPlan.For(story, AgeMode.Innovator);
        Assert.Contains(innovator, s => s.Kind == StepKind.Facts);
        Assert.Equal(3, innovator.Count(s => s.Kind == StepKind.Question));
        Assert.Equal(StepKind.Complete, innovator[^1].Kind);
    }
}
