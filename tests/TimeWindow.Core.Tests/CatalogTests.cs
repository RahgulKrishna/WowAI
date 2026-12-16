using TimeWindow.Core;

namespace TimeWindow.Core.Tests;

public class CatalogTests
{
    private static readonly Catalog Catalog = Catalog.Parse(File.ReadAllText("stories.json"));

    [Fact]
    public void Has_25_stories_in_5_books()
    {
        Assert.Equal(5, Catalog.Books.Count);
        Assert.Equal(Enumerable.Range(1, 25), Catalog.Stories.Select(s => s.Number));
        Assert.All(Enumerable.Range(1, 5), b => Assert.Equal(5, Catalog.InBook(b).Count()));
    }

    [Fact]
    public void Every_story_is_complete()
    {
        Assert.All(Catalog.Stories, s =>
        {
            Assert.Equal(5, s.Stages.Count);
            Assert.Equal(4, s.Benefits.Count);
            Assert.Equal(3, s.Quiz.Count);
            Assert.NotEmpty(s.Facts);
            Assert.False(string.IsNullOrWhiteSpace(s.LastLine));
            Assert.All(s.Stages, st => Assert.Contains(st.Mood, new[] { "happy", "laugh", "wow", "think", "wink", "love", "sleepy", "oops", "sad", "excited" }));
        });
    }

    [Fact]
    public void Every_story_is_a_walkthrough_with_two_pictures_a_step_and_ends_with_how_AI_has_grown()
    {
        string[] moods = ["happy", "laugh", "wow", "think", "wink", "love", "sleepy", "oops", "sad", "excited"];
        Assert.All(Catalog.Stories, s =>
        {
            Assert.StartsWith("Have you ever wondered", s.Question);
            Assert.Contains("AI has grown", s.LastLine);
            Assert.DoesNotContain("Grandma", s.Question + s.LastLine + string.Concat(s.Stages.Select(st => st.Line + st.Line2)));
            Assert.All(s.Stages, st =>
            {
                Assert.False(string.IsNullOrWhiteSpace(st.Line2));
                Assert.Contains(st.Mood2, moods);
                Assert.Equal(2, st.Art!.Count);
            });
            // the story ends happy, with AI helping
            Assert.Equal("love", s.Stages[^1].Mood2);
        });
        Assert.Contains(Catalog.Greetings!, g => g.First);
        Assert.All(Catalog.Greetings!, g => Assert.DoesNotContain("{Name}", g.Say));
    }

    [Fact]
    public void Every_question_can_be_played()
    {
        var random = new Random(1);
        Assert.All(Catalog.Stories.SelectMany(s => s.Quiz), q =>
        {
            var question = Question.From(q, random);
            switch (question)
            {
                case OrderQuestion o: Assert.True(o.Items.Count >= 3); break;
                case ChooseQuestion c: Assert.Contains(c.Right, c.Choices); Assert.Equal(c.Choices.Count, c.Choices.Distinct().Count()); break;
                case MatchQuestion m: Assert.True(m.Pairs.Count >= 3); break;
                case SortQuestion s: Assert.Equal(2, s.Groups.Count); Assert.Contains(0, s.GroupOf.Values); Assert.Contains(1, s.GroupOf.Values); break;
            }
        });
    }

    [Fact]
    public void Photos_point_at_the_img_folder()
    {
        var withPhoto = Catalog.Stories.SelectMany(s => s.Stages).First(s => s.Picture.StartsWith("have:"));
        Assert.Equal($"img/{withPhoto.Picture[5..]}.jpg", withPhoto.Photo);
        var stage = Catalog.Story(1).Stages[0];
        Assert.Equal("8 to 10 hours a day", stage.Time);
        Assert.Equal("a taxi driver", stage.Helpers);
        Assert.All(Catalog.Stories.SelectMany(s => s.Stages).Where(s => !s.Picture.StartsWith("have:")), s => Assert.Null(s.Photo));
    }

    [Fact]
    public void Book_1_stories_explain_how_their_AI_works()
    {
        Assert.Equal("Getting Around", Catalog.BookTitle(1));
        Assert.All(Catalog.InBook(1), s =>
        {
            var how = s.How;
            Assert.NotNull(how);
            Assert.All([how.Senses, how.Thinks, how.Acts, how.Like, how.BigKids, how.Little, how.Team], t => Assert.False(string.IsNullOrWhiteSpace(t)));
            Assert.True(how.Little.Split(' ').Length <= 6);
            Assert.StartsWith("It's like", how.Like);
            Assert.Contains(StoryPlan.For(s, AgeMode.Little), st => st.Kind == StepKind.How);
            Assert.Contains(StoryPlan.For(s, AgeMode.Explorer), st => st.Kind == StepKind.How);
        });
    }
}
