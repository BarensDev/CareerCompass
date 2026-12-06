const prompts = new Map([
  ["resume-review", "Evaluate the resume as a document: wording, structure, missing sections and keywords. Give before/after rewrites."],
  [
    "strengths-weaknesses",
    "Evaluate the candidate's profile: strengths and weaknesses with evidence from the resume and advice on improving. Respond must be the following JSON structure {strengths: ['',...], weaknesses: ['',..], nextSteps: ['',...]}",
  ],
  [
    "interview-preparation",
    "Prepare the candidate for an interview: 3–5 topics with 2–3 questions each, answer tips, and questions to ask the interviewer",
  ],
]);


export async function askDeepSeek(resumeText, analysisType) {
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY?.trim();
  const text = resumeText.trim();
  const prompt = prompts.get(analysisType);

  if (!text) throw new Error("Cola um currículo fictício.");
  if (!prompt) throw new Error("Escolhe um tipo de análise.");
  if (!apiKey) throw new Error("Configura a chave da aula em .env.local.");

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
    }),
  });

  if (!response.ok) throw new Error(`Erro DeepSeek (HTTP ${response.status}).`);

  const data = await response.json();
  const choice = data?.choices?.[0];

  if (choice?.finish_reason === "length") {
    throw new Error("A resposta ficou incompleta. Experimenta um texto menor.");
  }

  if (choice && choice.finish_reason !== "stop") {
    throw new Error("A análise foi interrompida. Tenta novamente.");
  }

  const analysis = choice?.message?.content?.trim();

  if (!analysis) throw new Error("O DeepSeek devolveu uma análise vazia.");

  return analysis;
}
