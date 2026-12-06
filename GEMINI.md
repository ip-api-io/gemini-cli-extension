# IP-API.io lookup context

Use the tools advertised by the `ip-api-io` MCP server when the user requests IP
geolocation, network context, email validation or a supported DNS/domain lookup.
Inspect the tool's current input schema before calling it.

For a specific address, use the tool that accepts that explicit address. A self-IP
lookup observes the MCP server/client platform's network path and can describe an
egress address instead of the person or system the user is investigating.

Most tools require the account's `api_key` argument. This extension does not obtain,
store or inject a key. Never invent one, commit one, echo one in an answer, or add one
to this file. Explain the documented authentication requirement if no approved key
is available. The `api_status` tool is public and does not need a key.

Preserve unknown and unavailable results. A network flag, geolocation estimate or
email reachability observation is context; it does not prove a person's identity,
precise location, mailbox ownership or abusive behavior. Report the source time if
provided; do not invent a freshness guarantee.

Keep lookups bounded by the user's purpose and allowance. On quota exhaustion,
report it and stop repeated lookup attempts. Do not retry an exhausted monthly
allowance in a loop. The documented Free allowance is 1,000 IP requests and 100 email
validations per billing month with an account and API key.

Reference: https://ip-api.io/docs/mcp
Tool documentation: https://ip-api.io/docs/mcp/tools
REST reference: https://ip-api.io/api-docs.html
