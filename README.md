# IP-API.io for Gemini CLI

Connect an existing Gemini CLI installation to [IP-API.io](https://ip-api.io/)'s
hosted MCP tools for IP geolocation, network context, email validation and supported
DNS/domain lookups. The extension adds a remote server configuration and a short
context file; it does not run a local server or install a background service.

## Install from a local checkout

From this directory:

```sh
gemini extensions install .
```

Review Gemini CLI's normal installation confirmation, then restart its session.
Use `/extensions list` to check the installation. The server alias is `ip-api-io`,
and the Streamable HTTP endpoint is `https://ip-api.io/mcp`.

Ask the client to call the public `api_status` tool first. That checks the connection
without a customer API key. For an address lookup, specify the address you intend
to inspect; a self-IP lookup can describe the client platform's egress IP.

## Authentication and allowance

Lookup tools require an IP-API.io account and an `api_key` tool argument. This
extension does not obtain, save or inject an account key. Follow the
[MCP setup guide](https://ip-api.io/docs/mcp) and review how your client handles
secret tool arguments before supplying a key. Keep it out of the extension files,
Git history and shared logs.

The Free plan is EUR 0/month with 1,000 IP requests and 100 email validations per
billing month. Check [current pricing](https://ip-api.io/#pricing) for the applicable
allowance. Network flags and location estimates provide context, not proof of a
person's identity, precise location or abuse. Email validation does not establish
mailbox ownership.

See the [tool reference](https://ip-api.io/docs/mcp/tools),
[REST API reference](https://ip-api.io/api-docs.html) and
[OpenAPI contract](https://ip-api.io/openapi.json) for the current inputs and results.

## Public connectivity check

The extension itself has no npm runtime dependency. A separate maintainer check uses
the official MCP client to initialize a session, discover the tools and call only
`api_status`. It supplies no account key and performs no customer IP or email lookup.

With Node.js 22 or newer:

```sh
npm ci --ignore-scripts
npm run check
```

For a local development server, an optional loopback URL is accepted:

```sh
npm run check -- http://127.0.0.1:38087/mcp
```

The check closes its client connection and has a 35-second time limit. Its success
shows public MCP connectivity; it does not test a paid lookup, the correctness of
network data, or every Gemini CLI version. Installing and running Gemini CLI remains
separate from this check.

## Format and license

The configuration follows Google's [extension reference](https://geminicli.com/docs/extensions/reference/)
and [Streamable HTTP configuration](https://geminicli.com/docs/reference/configuration/#mcpservers).
The developer check uses the [official MCP TypeScript client](https://ts.sdk.modelcontextprotocol.io/v2/clients/connect.html).

These extension files are MIT licensed. The hosted IP-API.io service is proprietary.
The material was prepared by an authorized IP-API.io representative with AI assistance.
