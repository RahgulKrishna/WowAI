namespace TimeWindow.Core;

/// <summary>A question ready to play, made from a story's <see cref="QuizItem"/>.</summary>
public abstract record Question(string Prompt)
{
    public static Question From(QuizItem item, Random random) => item.Kind switch
    {
        "order" => new OrderQuestion(item.Prompt, Split(item.Answer, '→')),
        "choose" => ChooseQuestion.Make(item, random),
        "match" => new MatchQuestion(item.Prompt, Split(item.Answer, '·').Select(Pair).ToList()),
        "sort" => SortQuestion.Make(item),
        _ => throw new InvalidDataException($"Unknown question kind '{item.Kind}'"),
    };

    internal static List<string> Split(string text, char by) =>
        text.Split(by, StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList();

    private static MatchPair Pair(string text)
    {
        var parts = Split(text, '↔');
        if (parts.Count != 2)
            throw new InvalidDataException($"'{text}' is not a pair like 'a ↔ b'");
        return new MatchPair(parts[0], parts[1]);
    }
}

/// <summary>Put the items in order. <see cref="Items"/> holds the right order.</summary>
public sealed record OrderQuestion(string Prompt, IReadOnlyList<string> Items) : Question(Prompt)
{
    public bool IsRight(IReadOnlyList<string> picked) => picked.SequenceEqual(Items);
}

public sealed record ChooseQuestion(string Prompt, string Right, IReadOnlyList<string> Choices) : Question(Prompt)
{
    internal static ChooseQuestion Make(QuizItem item, Random random)
    {
        if (item.Wrong is not { Count: > 0 } wrong)
            throw new InvalidDataException($"'{item.Prompt}' has no wrong choices");
        var choices = wrong.Append(item.Answer).ToArray();
        random.Shuffle(choices);
        return new ChooseQuestion(item.Prompt, item.Answer, choices);
    }
}

public sealed record MatchPair(string Left, string Right);

public sealed record MatchQuestion(string Prompt, IReadOnlyList<MatchPair> Pairs) : Question(Prompt)
{
    public bool IsPair(string left, string right) => Pairs.Any(p => p.Left == left && p.Right == right);
}

/// <summary>Put each item in one of two groups (prompt "AI can help / People decide").</summary>
public sealed record SortQuestion(string Prompt, IReadOnlyList<string> Groups, IReadOnlyDictionary<string, int> GroupOf) : Question(Prompt)
{
    internal static SortQuestion Make(QuizItem item)
    {
        var groups = Split(item.Prompt, '/');
        var members = Split(item.Answer, '/');
        if (groups.Count != 2 || members.Count != 2)
            throw new InvalidDataException($"'{item.Prompt}' needs two groups");
        var of = new Dictionary<string, int>();
        for (var g = 0; g < 2; g++)
            foreach (var m in Split(members[g], ','))
                of[m] = g;
        return new SortQuestion($"{groups[0]} or {groups[1]}?", groups, of);
    }
}
