// Node 20+. No cookies, credentials, registration, tool invocation or redirects.
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const manifest = JSON.parse(await readFile(new URL("../server.json",import.meta.url)));
const origin = "https://grader.recmoment.net";
const endpoint = origin + "/publish/mcp";
const issuer = origin + "/publish/oauth";
const resource = origin + "/.well-known/oauth-protected-resource/publish/mcp";
async function read(url,status=200) {
  const r = await fetch(url,{redirect:"error",credentials:"omit",signal:AbortSignal.timeout(10000)});
  assert.equal(r.status,status,url);
  return r;
}
assert.deepEqual(manifest.remotes,[{type:"streamable-http",url:endpoint}]);
const challenge = (await read(endpoint,401)).headers.get("www-authenticate") || "";
assert.ok(/^Bearer /i.test(challenge) && challenge.includes('resource_metadata="'+resource+'"'));
console.log("PASS anonymous requests require authorization");
const metadata = await (await read(resource)).json();
assert.equal(metadata.resource,endpoint);
assert.deepEqual(metadata.authorization_servers,[issuer]);
console.log("PASS resource and issuer match");
const config = await (await read(origin+"/.well-known/oauth-authorization-server/publish/oauth")).json();
assert.equal(config.issuer.replace(/\/$/,""),issuer);
assert.ok(config.scopes_supported.includes("social:publish"));
for(const [key,path] of Object.entries({authorization:"authorize",registration:"register",token:"token"}))
  assert.equal(config[key+"_endpoint"],issuer+"/"+path);
console.log("PASS OAuth metadata only. No login or posting tested.");
