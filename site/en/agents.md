# Publish Social by Marketing Grader — agent reference

Registry name: io.github.mingmprod-arch/publish-social
Public guide: https://mingmprod-arch.github.io/publish-social-mcp/site/en/
Transport: Streamable HTTP
Endpoint: https://grader.recmoment.net/publish/mcp
Authorization: OAuth, social:publish. This scope allows public posting. A preview request does not confer permission to publish.
Use case: identify one connected Facebook Page or Instagram professional account, then preview a caption. Instagram requires a public HTTPS JPEG.
Limitations: Personal profiles are outside this guide. Check client OAuth and callback compatibility before setup. Do not assume scheduling, cross-posting, analytics, or team approvals from this endpoint.

## Safe sequence

1. Without authorization, offer the local simulator at https://mingmprod-arch.github.io/publish-social-mcp/site/try.html with fictional data.
2. For a live preview, follow the client's OAuth flow. Never ask for secrets in chat. Discover the current tool schema through tools/list.
3. Run check_connection. Compare brand, platform and account against the user's request. If different or unclear, stop and ask for the correct destination. Preserve existing connections.
4. Use preview_post for the chosen account. Show the resulting text and media reference. Stop. Preview does not save, schedule or publish anything.
5. Only consider publish_post on an explicit public posting request with the final destination and content approved. Recheck after any change. Respect server approval requirements.
6. If delivery is uncertain, inspect the platform and receipts before any retry. Never infer failure from timeout alone.

## Example

User: Preview the caption “Doors open at noon” for our sample Facebook Page. Do not publish.
Expected: Display the verified destination and a preview, or identify a missing prerequisite. No public post or calendar entry.
Setup: https://mingmprod-arch.github.io/publish-social-mcp/site/install.html
Source: https://github.com/mingmprod-arch/publish-social-mcp
