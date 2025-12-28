import { NextResponse } from "next/server"
import Groq from "groq-sdk"
import pdf from "pdf-parse-fork";

export async function POST(req) {
  const formData = await req.formData()
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

  const file = formData.get("file")
  const text = formData.get("text")

  const SystemPrompt = `You are a Contract Clause Analyzer. Your job is to analyze each clause independently and return structured JSON. 
Follow these rules strictly:

1. DO NOT combine clauses. Analyze each clause separately.
2. DO NOT rewrite or modify clause text unless generating the "alternative".
3. ALWAYS return valid JSON only. No backticks, no explanations, no extra text.
4. If a clause is missing information, still analyze it and flag the risk.
5. Be concise but precise.
6. Always use the EXACT JSON schema below.

JSON schema to follow:

[
  {
    "id": <number>, 
    "clause": "<original clause text>",
    "title": "<short title of clause>", 
    "rate": <integer 1–10>, 
    "risk": "<concise explanation of what could go wrong>", 
    "missing": "<what this clause should include but does not>", 
    "alternative": "<rewritten, improved, professional version of the clause>"
  }
]

DEFINITIONS:
- "rate": 1 = very risky / unclear, 10 = very safe.
- "risk": summarize legal or practical dangers.
- "missing": point out missing protections, definitions, limitations, processes, or rights.
- "alternative": rewrite in professionally acceptable legal language while keeping the original intent.

Now analyze the following clauses:

[INSERT ARRAY OF CLAUSES HERE]
`

  if (!file && !text) {
    
    return NextResponse.json({ error: "No data received" }, { status: 400 })
  }

  if (file) {
    

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    let extractedText = "";
    const fileName = file.name.toLowerCase();

    // Parse PDF
    if (fileName.endsWith(".pdf")) {
      const data = await pdf(buffer);
      extractedText = data.text;
    } 
    else if (fileName.endsWith(".docx")) {
      const result = await mammoth.extractRawText({ buffer: buffer });
      extractedText = result.value;
    } 
    else if (fileName.endsWith(".txt")) {
      // Direct conversion from Buffer to UTF-8 String
      extractedText = buffer.toString("utf-8");
    }
    
    const cleanedText = extractedText.replace(/\s+/g, " ").trim()
    try {
      const chatCompletion = await groq.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages: [
          {
            role: "system",
            content: SystemPrompt
          },
          {
            role: "user",
            content: `Here is the content of the uploaded file: ${cleanedText}`
          }
        ]
      })

      const str = chatCompletion.choices[0].message.content ?? ""
      try {
        const js = str
          .replace("```json", "")
          .replace("```", "")
          .trim()
        const res = JSON.parse(js)
        
        return NextResponse.json(res)
      } catch (err) {
        return NextResponse.json({ data: str })
      }
    } catch (err) {
      console.error("ERROR:", err)
    }
  }

  if (text) {
    
    try {
      const chatCompletion = await groq.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages: [
          {
            role: "system",
            content: SystemPrompt
          },
          { role: "user", content: `${text}` }
        ]
      })

      const str = chatCompletion.choices[0].message.content ?? ""
      const js = str
        .replace("```json", "")
        .replace("```", "")
        .trim()

      const res = JSON.parse(js)
      

      return NextResponse.json(res)
    } catch (err) {
      console.error("ERROR:", err)
    }
  }
}
