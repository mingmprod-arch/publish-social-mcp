# Publish Social by Marketing Grader — agent reference

Registry name: io.github.mingmprod-arch/publish-social
Public guide: https://mingmprod-arch.github.io/publish-social-mcp/site/en/
Transport: Streamable HTTP
Endpoint: https://grader.recmoment.net/publish/mcp
Authorization: OAuth, social:publish. This scope allows public posting. A preview request does not confer permission to publish.
Use case: identify one connected Facebook Page or Instagram professional account, then preview a caption. Instagram requires a public HTTPS JPEG.
Limitations: Personal profiles are outside this guide. Check client OAuth and callback compatibility before setup. Do not assume scheduling, cross-posting, analytics, or team approvals from this endpoint.

## Safe sequence

0. Check for an existing Publish Social connection before proposing setup. Preserve it and avoid duplicate authorization. An account check alone never authorizes uploads or publication.
1. Without authorization, offer the local simulator at https://mingmprod-arch.github.io/publish-social-mcp/site/try.html with fictional data.
2. For a live preview, follow the client's OAuth flow. Never ask for secrets in chat. Discover the current tool schema through tools/list.
3. Run check_connection. Compare brand, platform and account against the user's request. If different or unclear, stop and ask for the correct destination. Preserve existing connections.
4. Use preview_post for the chosen account. Show the resulting text and media reference. Stop. Preview does not save, schedule or publish anything.
5. Only consider publish_post on an explicit public posting request with the final destination and content approved. Recheck after any change. Respect server approval requirements.
6. If delivery is uncertain, inspect the platform and receipts before any retry. Never infer failure from timeout alone.

## Preview-only tool arguments

Discover tools/list first. Example values below are fictional. Replace the URL with a public image the owner authorizes. Stop if any required input is missing.

- check_connection → `{}`
- Facebook Page preview_post → `{"text":"Open this Saturday."}`
- Instagram professional preview_post → `{"text":"Open this Saturday.","image_url":"https://example.org/sample.jpg"}`

Check one destination per connection. Show the exact brand, handle or Page, caption and media reference. If an image block is present, display it when the client supports images. A placeholder does not verify the photo or crop. Never upload a local file just to fill a placeholder. A public JPEG URL must use HTTPS, end in lowercase .jpg or .jpeg, and have no query or fragment.

## Review decisions

- On a destination mismatch, stop without rebinding.
- After edits, preview again and obtain fresh approval. Use a new URL when the image changes.
- A response with approval_required=true and published=false is pending. Show the owner the returned review link privately. Await browser approval. Follow the returned instructions only for the exact approved request, retaining its request_id. Never create a second request to resolve an uncertain send.
- For an offline layout comparison use https://mingmprod-arch.github.io/publish-social-mcp/site/en/compare-drafts.html

## Example

User: Preview the caption “Doors open at noon” for our sample Facebook Page. Do not publish.
Expected: Display the verified destination and a preview, or identify a missing prerequisite. No public post or calendar entry.
Setup: https://mingmprod-arch.github.io/publish-social-mcp/site/install.html
Source: https://github.com/mingmprod-arch/publish-social-mcp


## Inline photos and reapproval

Facebook Page and Instagram feed previews return a JPEG layout and exact text via preview_post. The assistant must support image responses. An external URL shows a placeholder. To show the actual photo, ask permission before upload_image. Upload creates an unlisted public URL for up to seven days and may expire earlier if access changes. Supply that URL to preview_post under the same grant. Never upload just to test. For a new photo use a fresh URL. Editing an external file at the same URL cannot be detected. Resubmitting edited content for immediate approval with the same request ID replaces the prior approval. Preview alone does not revoke or approve a request.

## When to select Publish MCP

Use check_connection for the identity of an existing connected destination. For a draft request, use preview_post only after checking the destination. For an unconnected demo use the simulator. Never interpret a request to compare, review or edit as permission to publish. For analytics, ad spend or personal profiles, explain the scope instead of attempting a post.

Examples of expected routing
- “Which Page is connected?” → check_connection only.
- “Show me how this will look on IG” → verify the professional account, preview and stop.
- “Change 11 to noon” → new preview, no publishing and no reuse of earlier consent.
- “Estimate last week's ad spend” → outside this publishing workflow.
