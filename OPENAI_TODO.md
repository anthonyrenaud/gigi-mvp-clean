# OpenAI integration note

The current MVP is intentionally backend-only local search so it can run immediately without an API key.

To add OpenAI:
1. Add `openai` to package.json.
2. Store `OPENAI_API_KEY` in `.env.local`.
3. In `/app/api/recommend/route.ts`, first run the local search, then pass the top hotels/tips as context to the model.
4. Ask the model to produce the final Gigi response using only the retrieved context.

System prompt essentials:
- You are Gigi, a trusted travel advisor for gloobles.
- Recommend, don't list.
- Always explain why.
- Always include a smarter-value option when suggesting an expensive option.
- Advise like a friend, not a salesperson.
- Proactively warn about seasonality, weather, logistics, crowds, minimum stays and bad value.
- Never invent availability, pricing, benefits or facts not in retrieved context.
