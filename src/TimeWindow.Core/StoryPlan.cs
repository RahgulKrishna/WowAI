namespace TimeWindow.Core;

/// <summary>How old the child is; it decides which screens of a story play.</summary>
public enum AgeMode
{
    /// <summary>3–5: three stages (long ago, a change, AI), pictures and Sunny's voice, one question.</summary>
    Little,
    /// <summary>6–9: every stage and three questions.</summary>
    Explorer,
    /// <summary>10–13: everything, plus the "Dig deeper" facts.</summary>
    Innovator,
}

public enum StepKind { Start, Stage, How, ThenNow, Facts, Question, Complete }

/// <param name="Index">For a stage or question: which one in the story.</param>
public sealed record Step(StepKind Kind, int Index = 0);

public static class StoryPlan
{
    public static IReadOnlyList<Step> For(Story story, AgeMode age)
    {
        var steps = new List<Step> { new(StepKind.Start) };
        var last = story.Stages.Count - 1;
        var stages = age == AgeMode.Little
            ? new[] { 0, last / 2, last }.Distinct()
            : Enumerable.Range(0, story.Stages.Count);
        steps.AddRange(stages.Select(i => new Step(StepKind.Stage, i)));
        // the AI-first stories then show how their AI works (every age, simpler for Little explorers)
        if (story.How is not null)
            steps.Add(new Step(StepKind.How));
        steps.Add(new Step(StepKind.ThenNow));
        if (age == AgeMode.Innovator && story.Facts.Count > 0)
            steps.Add(new Step(StepKind.Facts));
        var questions = age == AgeMode.Little ? Math.Min(1, story.Quiz.Count) : story.Quiz.Count;
        steps.AddRange(Enumerable.Range(0, questions).Select(i => new Step(StepKind.Question, i)));
        steps.Add(new Step(StepKind.Complete));
        return steps;
    }

    /// <summary>Is this the "now, with AI" stage (always the last one)?</summary>
    public static bool IsAiStage(Story story, int stage) => stage == story.Stages.Count - 1;
}
