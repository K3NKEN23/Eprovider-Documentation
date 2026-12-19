# MCP request examples

These are independent JSON-RPC requests for an initialized connection. Confirm the selected project and check its `tools/list` first. The last four function examples change state. Use only a disposable project with explicit approval for each change. Check for an existing slug before creating a function. Verify the complete source before updating, and look up a real deployment version before rollback.

[Run the read-only schema checks](./verification/README.md) · [Tool catalog](./MCP_TOOLS.md)

### List only the top level of the selected workspace

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "workspace__get_tree",
    "arguments": {
      "depth": 1
    }
  }
}
```

### Read the manifest if it exists at this path

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "workspace__read_file",
    "arguments": {
      "path": "package.json"
    }
  }
}
```

### List available guides

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "skills_list",
    "arguments": {}
  }
}
```

### Load one frontend guide

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "skills_read",
    "arguments": {
      "name": "frontend-design"
    }
  }
}
```

### Read the canonical MCP guide

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "documentation_read",
    "arguments": {
      "slug": "ai/mcp-guide"
    }
  }
}
```

### List tables in the selected project

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "list_tables",
    "arguments": {}
  }
}
```

### Create a new authenticated example function

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "create_function",
    "arguments": {
      "slug": "hello-guide",
      "source_code": "export default async function handler() { return Response.json({ok:true}) }",
      "required_role": "authenticated"
    }
  }
}
```

### Update the example with the complete reviewed source

```json
{
  "jsonrpc": "2.0",
  "id": 10,
  "method": "tools/call",
  "params": {
    "name": "update_function",
    "arguments": {
      "slug": "hello-guide",
      "source_code": "export default async function handler() { return Response.json({ok:true,revision:2}) }",
      "required_role": "authenticated"
    }
  }
}
```

### Deploy the reviewed example

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "deploy_function",
    "arguments": {
      "slug": "hello-guide"
    }
  }
}
```

### Restore a previously deployed version only if version 1 exists

```json
{
  "jsonrpc": "2.0",
  "id": 12,
  "method": "tools/call",
  "params": {
    "name": "rollback_function",
    "arguments": {
      "slug": "hello-guide",
      "version": 1
    }
  }
}
```

### Read a page of the connected reference

```json
{
  "jsonrpc": "2.0",
  "id": 13,
  "method": "tools/call",
  "params": {
    "name": "documentation_read",
    "arguments": {
      "slug": "reference/mcp-tools",
      "limit": 20
    }
  }
}
```

### Read one descriptor

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "tools/call",
  "params": {
    "name": "documentation_read",
    "arguments": {
      "slug": "reference/mcp-tools",
      "tool_name": "workspace__read_file"
    }
  }
}
```
