using System.Text.Json.Serialization;

namespace TimeWindow.Core;

/// <summary>
/// Reads and writes the app's JSON (stories.json and the saved progress) without reflection: the trimmed Android app
/// has reflection-based JSON turned off, so a plain JsonSerializer call would throw there.
/// </summary>
[JsonSourceGenerationOptions(PropertyNameCaseInsensitive = true)]
[JsonSerializable(typeof(Catalog))]
[JsonSerializable(typeof(Progress))]
public sealed partial class CoreJson : JsonSerializerContext;
