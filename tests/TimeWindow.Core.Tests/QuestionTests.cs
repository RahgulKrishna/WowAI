using TimeWindow.Core;

namespace TimeWindow.Core.Tests;

public class QuestionTests
{
    [Fact]
    public void Order_reads_arrows()
    {
        var q = (OrderQuestion)Question.From(new QuizItem("order", "Oldest first", "runner → letter → email"), new Random(1));
        Assert.Equal(["runner", "letter", "email"], q.Items);
        Assert.True(q.IsRight(["runner", "letter", "email"]));
        Assert.False(q.IsRight(["letter", "runner", "email"]));
    }

    [Fact]
    public void Choose_mixes_the_right_answer_in()
    {
        var q = (ChooseQuestion)Question.From(new QuizItem("choose", "Q?", "Yes", ["No", "Maybe"]), new Random(1));
        Assert.Equal(3, q.Choices.Count);
        Assert.Contains("Yes", q.Choices);
    }

    [Fact]
    public void Match_reads_pairs()
    {
        var q = (MatchQuestion)Question.From(new QuizItem("match", "Match", "runner ↔ weeks · email ↔ 1 second"), new Random(1));
        Assert.True(q.IsPair("email", "1 second"));
        Assert.False(q.IsPair("email", "weeks"));
    }

    [Fact]
    public void Sort_reads_two_groups()
    {
        var q = (SortQuestion)Question.From(new QuizItem("sort", "AI can help / People decide", "braking, parking / where to go"), new Random(1));
        Assert.Equal(["AI can help", "People decide"], q.Groups);
        Assert.Equal(0, q.GroupOf["parking"]);
        Assert.Equal(1, q.GroupOf["where to go"]);
    }
}
