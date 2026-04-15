with open('app/(chat)/api/chat/route.ts', 'r') as f:
    content = f.read()

if 'import { cookies } from "next/headers";' not in content:
    content = content.replace('import { after } from "next/server";', 'import { after } from "next/server";\nimport { cookies } from "next/headers";')

with open('app/(chat)/api/chat/route.ts', 'w') as f:
    f.write(content)
