# X Context Reader

A lightweight, read-only MCP server that retrieves public X posts and surrounding conversation context for AI research workflows. It uses a Fetch API-compatible JavaScript worker and does not require a continuously running personal PC.

## Tools

| Tool | Purpose |
| --- | --- |
| get_x_post | Read a public post by URL or ID, including available quoted posts, media metadata and parent replies. |
| get_x_conversation | Retrieve one page of available thread and reply context; use the returned cursor for pagination. |
| get_x_quotes | Retrieve one page of available public posts quoting the requested post. |

The worker uses the public FxEmbed API and a public Nitter instance for reply pagination when needed. Results include warnings and unavailable items; an upstream error is not treated as proof that no replies or quotes exist. Private, deleted or omitted posts are not guaranteed to be available. It does not post, reply, like, or operate an authenticated X account.

## Development

Requires a modern Node.js release for the local build and smoke test.

- `npm run check` tests local health and MCP tool discovery without calling X.
- `npm run build` copies the worker into dist/server/index.js.

Deploy the worker to a compatible Fetch API runtime under your own account and configure access controls and rate limits as appropriate. The worker exposes GET /health and POST /mcp. The MCP endpoint uses JSON-RPC. Account-specific deployment settings are intentionally excluded.

The upstream services receive requested public post identifiers and pagination information. The implementation does not maintain a conversation or post database. Respect upstream terms, rate limits and privacy.

## Future work

Expand context coverage and improve source validation, error handling and interoperability with AI clients, including planned Grok-based research workflows.
