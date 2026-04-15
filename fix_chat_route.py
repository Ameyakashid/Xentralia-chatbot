import re

with open('app/(chat)/api/chat/route.ts', 'r') as f:
    content = f.read()

# Add cookies import if not exists
if 'import { cookies }' not in content:
    content = content.replace('import { ipAddress } from "@vercel/functions";\n', 'import { ipAddress } from "@vercel/functions";\nimport { cookies } from "next/headers";\n')

# Re-add decoding cookie logic
cookie_logic = """
        const cookieStore = await cookies();
        const customPromptCookie = cookieStore.get("xentralia_system_prompt")?.value;
        const customPrompt = customPromptCookie ? decodeURIComponent(customPromptCookie) : "";
        const baseSystem = systemPrompt({ requestHints, supportsTools });
        const fullSystemPrompt = customPrompt ? `${customPrompt}\n\n${baseSystem}` : baseSystem;

        const result = streamText({
          model: getLanguageModel(chatModel),
          system: fullSystemPrompt,"""

content = re.sub(r'const result = streamText\(\{\s*model: getLanguageModel\(chatModel\),\s*system: systemPrompt\(\{ requestHints, supportsTools \}\),', cookie_logic, content)

with open('app/(chat)/api/chat/route.ts', 'w') as f:
    f.write(content)
