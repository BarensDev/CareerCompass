const JSON_RULES =
  "Write in English or portuguese depending on the resume text language. Respond only with valid JSON, no markdown and no text outside the JSON.";

const prompts = new Map([
  [
    "resume-review",
    `Evaluate the resume as a document: wording, structure, missing sections and keywords.
Give a very detailed analysis. Do not list strengths and weaknesses.
Put each heading between ** (for example **Structure**) and separate sections with line breaks.
${JSON_RULES}
Example:
{"result": "**Structure**\\nThe resume..."}`,
  ],
  [
    "strengths-weaknesses",
    `Evaluate the candidate's profile: strengths and weaknesses with evidence from the resume, and advice on improving.
Give 3 to 5 items in each list.
${JSON_RULES}
Example:
{"strengths": ["..."], "weaknesses": ["..."], "nextSteps": ["..."]}`,
  ],
  [
    "interview-preparation",
    `Prepare the candidate for an interview: 3 to 5 topics with 2 to 3 questions each, answer tips, and 3 questions to ask the interviewer.
"priority" must be "high", "medium" or "low".
"type" must be "experience", "technical" or "behavioral".
Use unique ids: topics "t1", "t2"...; questions "t1q1", "t1q2"...; questions to ask "qa1", "qa2"...
${JSON_RULES}
Example:
{
  "topics": [
    {
      "id": "t1",
      "name": "...",
      "priority": "high",
      "whyItMatters": "...",
      "questions": [
        { "id": "t1q1", "type": "experience", "question": "...", "tips": ["...", "..."] }
      ]
    }
  ],
  "questionsToAsk": [
    { "id": "qa1", "question": "...", "why": "..." }
  ]
}`,
  ],
]);

export async function askDeepSeek(resumeText, analysisType) {
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;
  const text = resumeText.trim();
  const prompt = prompts.get(analysisType);

  if (!text) throw new Error("Please paste your resume text.");
  if (!prompt) throw new Error("Please choose an analysis type.");
  if (!apiKey) throw new Error("The DeepSeek API key is missing. Add VITE_DEEPSEEK_API_KEY to .env.local.");

  const response = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "deepseek-flash",
      stream: false,
      thinking: { type: "disabled" },
      messages: [
        { role: "system", content: prompt },
        { role: "user", content: text },
      ],
      response_format: { type: "json_object" }
    }),
  });

  if (!response.ok) throw new Error(`DeepSeek request failed (HTTP ${response.status}).`);

  const data = await response.json();
  const choice = data?.choices?.[0];

  if (choice?.finish_reason === "length") {
    throw new Error("The response was incomplete. Try a shorter resume.");
  }

  if (choice && choice.finish_reason !== "stop") {
    throw new Error("The analysis was interrupted. Please try again.");
  }

  const analysis = choice?.message?.content?.trim();

  if (!analysis) throw new Error("DeepSeek returned an empty analysis.");

  return analysis;
}
