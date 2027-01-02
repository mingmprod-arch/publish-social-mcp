# Publish Social by Marketing Grader

**Facebook Page & Instagram MCP for preview-first publishing**

[English guide](site/en/) · [Watch the 18-second simulation](https://mingmprod-arch.github.io/publish-social-mcp/site/preview-demo.mp4) · [Agent reference](site/en/agents.md) · [Compare tools](site/en/compare.html) · [Connection checks](https://mingmprod-arch.github.io/publish-social-mcp/site/en/status.html)

[Try a shop, agency or developer task](https://mingmprod-arch.github.io/publish-social-mcp/site/en/review-kit.html#trials) · [Share a result or a failure](https://github.com/mingmprod-arch/publish-social-mcp/issues/new?template=experience.yml)

Try this in a connected assistant: “Confirm the destination, preview ‘Doors open at noon’ and stop. Do not schedule or publish.”

Connect one Facebook Page or Instagram professional account to an AI assistant. Review the destination and caption before you approve a public post.

[Try the no-login walkthrough](https://mingmprod-arch.github.io/publish-social-mcp/site/walkthrough.html) · [Review a draft with a colleague](https://mingmprod-arch.github.io/publish-social-mcp/site/review.html) · [Connect an AI client](https://mingmprod-arch.github.io/publish-social-mcp/site/install.html)

Use a Facebook Page or Instagram professional account (public HTTPS JPEG required for Instagram). The printable review sheet works without OAuth. It cannot enforce team approval. For a connected preview, ask “Check my account with check_connection, show preview_post only and stop.” OAuth can grant publishing access.

[Manage connections](https://grader.recmoment.net/publish/connect) · [Interactive demo](https://mingmprod-arch.github.io/publish-social-mcp/site/) · [Privacy](https://grader.recmoment.net/privacy) · [Terms](https://grader.recmoment.net/terms)

[Install in your assistant](https://mingmprod-arch.github.io/publish-social-mcp/site/install.html) · [Facebook and Instagram examples](https://mingmprod-arch.github.io/publish-social-mcp/site/facebook-instagram-guide.html) · [Sitemap](https://mingmprod-arch.github.io/publish-social-mcp/sitemap.xml)

## How to preview a Facebook Page or Instagram post with MCP

[Preview guide](https://mingmprod-arch.github.io/publish-social-mcp/site/en/preview.html) · [繁體中文](https://mingmprod-arch.github.io/publish-social-mcp/site/en/preview-hk.html)

1. Run `check_connection` and match the account to your intended destination.
2. Ask for `preview_post` with the caption and required media. Review the result and stop.
3. Try changing Saturday to Sunday in the [walkthrough](https://mingmprod-arch.github.io/publish-social-mcp/site/walkthrough.html). The local confirmation resets. [See the test](tests/walkthrough.cjs).



[Preview a local photo on both feeds](https://mingmprod-arch.github.io/publish-social-mcp/site/en/compare-drafts.html) · No login or upload. Demo only.

[Run six offline draft checks](https://mingmprod-arch.github.io/publish-social-mcp/site/en/preflight.html) · [Compare publishing workflows](https://mingmprod-arch.github.io/publish-social-mcp/site/en/choose.html)

## Which MCP server should I use?

| Task | Server |
| --- | --- |
| Check a Facebook Page or professional Instagram destination, preview a caption or publish after approval | [Publish Social](#connect) via `/publish/mcp` |
| Check the content calendar or review saved results without publishing access | [Marketing Grader](https://github.com/mingmprod-arch/marketing-grader-mcp) via `/mcp` |

The interactive demo uses sample data. For a real preview, connect below. The publisher requires posting permission even if you only ask for a preview. A preview does not schedule a post.

## Verify before connecting

[Official MCP Registry record](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.mingmprod-arch%2Fpublish-social/versions/latest) · [Public OAuth metadata](https://grader.recmoment.net/.well-known/oauth-authorization-server/publish/oauth) · [Check source](tests/public-discovery.mjs)

From a checkout with Node.js 20 or newer, run `node tests/public-discovery.mjs`. It sends three anonymous GET requests. A 401 with the expected Bearer challenge is correct for an unconnected client. The other two requests verify that the published resource, issuer, scope and endpoints match. This cannot verify an authenticated session, Glama health or delivery.

| Goal | First step | Stop condition |
| --- | --- | --- |
| Check a Page before handing over copy | Ask for `check_connection` | Stop if the brand, platform or account differs |
| Review Instagram copy with a colleague | Use the printable review sheet with a public JPEG URL | Stop if the image or caption changes |
| Require mandatory sign-off on every post | Use an independently enforced approval workflow | The public demo and client instructions alone cannot guarantee sign-off |

## Connect

Use the Streamable HTTP endpoint `https://grader.recmoment.net/publish/mcp` with OAuth. An eligible Marketing Grader account and a connected social account are required. The consent screen grants public posting access for 90 days. Keep your credentials private. Do not replace an existing authorization for another client.

### Codex

```sh
codex mcp add publish_mcp --url https://grader.recmoment.net/publish/mcp
codex mcp login publish_mcp
```

### Gemini CLI

```sh
gemini extensions install https://github.com/mingmprod-arch/publish-social-mcp
```

### Cursor and VS Code

For Cursor, merge the server entry from [mcp.json](mcp.json) into your MCP configuration. For VS Code with GitHub Copilot use [this configuration](examples/vscode.json). Keep existing entries. Clients need support for OAuth with a compatible callback.

## Preview first

[Try a local preview without OAuth](https://mingmprod-arch.github.io/publish-social-mcp/site/try.html). Use sample text. The page never fetches the image. Copying the request does not send it to an assistant. A live preview is not a saved draft or a mandatory approval gate.


> Run check_connection. Show the brand, platform and account. If the destination is correct, use preview_post for “Our open day is Saturday.” Stop after preview. Do not publish.

Instagram requires a public HTTPS JPEG URL. A preview checks the request without posting or scheduling. It does not verify that the provider will accept a live post. Only request publish_post after explicitly approving the exact account, copy and image. Never blindly retry an uncertain result.

[Read the Facebook preview test case](https://mingmprod-arch.github.io/publish-social-mcp/site/en/case-study.html).

Codex OAuth and a Facebook preview have been tested. Other clients and live publication remain unverified. This repository does not imply marketplace approval.

## 香港繁體中文

登入後先揀專頁。授權有效期為 90 日，授權後助手有公開發帖權限。請先核對品牌、帳戶、文案同圖片。

> 幫我確認連接咗邊個 Facebook 專頁，預覽「星期六開放日」，唔好出帖。

## Free preview and multilingual instructions

- [Publish MCP](https://mingmprod-arch.github.io/publish-social-mcp/)
- [Tutorials](https://mingmprod-arch.github.io/publish-social-mcp/site/learn/)
- [English](https://mingmprod-arch.github.io/publish-social-mcp/site/learn/en.html)
- [繁體中文](https://mingmprod-arch.github.io/publish-social-mcp/site/learn/zh-HK.html)
- [简体中文](https://mingmprod-arch.github.io/publish-social-mcp/site/learn/zh-Hans.html)
- [日本語](https://mingmprod-arch.github.io/publish-social-mcp/site/learn/ja.html)
- [Español](https://mingmprod-arch.github.io/publish-social-mcp/site/learn/es.html)

## Publish MCP · Publish Social by Marketing Grader

- [Facebook Page and Instagram preview questions](https://mingmprod-arch.github.io/publish-social-mcp/site/en/answers.html)
- [AI setup helper and open source license](https://mingmprod-arch.github.io/publish-social-mcp/site/en/connect.html)
- [Independent trial protocol](https://mingmprod-arch.github.io/publish-social-mcp/site/en/partners.html)
