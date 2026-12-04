# Tiwi AI Studio — Unified MCP Server V1.0

Satu remote MCP endpoint untuk lima asisten Tiwi AI Studio.

## Included tools
- `cooking_tutorial`
- `tiwi_master_studio`
- `tiwi_minimotion`
- `tiwi_udc_production`
- `tiwi_ai_drama`
- `tiwi_list_assistants`

## Important scope note
This is a deployable V1 scaffold with distilled operating briefs based on the five archives supplied in the conversation. It is not yet a verified byte-for-byte restoration of the five Custom GPTs. Before member release, insert the complete original instructions and all Knowledge contents into `src/modules/assistants.ts`, test each gate and output format, and add any required image/video/news provider integrations. An MCP tool can provide operating instructions to ChatGPT; it does not itself reproduce hidden Custom GPT runtime capabilities or generate media without provider integrations.

## Local development
Requires Node.js 20+.

```bash
npm install
npm run dev
```

MCP endpoint: `http://localhost:3000/mcp`

## Deploy to Vercel
1. Upload this folder to a new GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Framework preset: Next.js; Node.js 20 or later.
4. Deploy. No environment variables are required for the initial stateless tool-discovery test.
5. Your ChatGPT MCP URL will be `https://YOUR-VERCEL-DOMAIN/mcp`.
6. Add that URL in ChatGPT web → Plugins → Add custom MCP server → URL server. Authentication can be None only if the current ChatGPT setup permits it.
7. After changing tools/descriptions, refresh the plugin connection in ChatGPT.

## Persistence and privacy
V1 is stateless. Conversation context may persist in the ChatGPT conversation, but server-side durable session storage is not implemented in this starter. For reliable cross-request session storage, attach Upstash Redis and implement a per-user/session key strategy before public member release. Do not put private credentials in source code.

## Security
No authentication means anyone with the endpoint can discover and call its tools. Do not store private member information or secrets in this public version. Add rate limiting and access control if usage must be restricted to paying members.
