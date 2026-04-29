---
title: "Notion"
---

Connect Notion to give RunLLM's SRE agent access to your workspace. During investigations, the agent can retrieve pages by URL to surface relevant runbooks, postmortems, and documentation.

**The agent can:**
- Fetch the full content of Notion pages by URL
- Retrieve multiple pages in a single query

| Parameter | Description |
|-----------|-------------|
| **Access Token** | A Notion internal integration token (e.g., `secret_xxx`). Create one at [notion.so/my-integrations](https://www.notion.so/my-integrations), then share the relevant pages with the integration. |

**Optional parameters**

| Parameter | Description |
|-----------|-------------|
| **Rules / Instructions** | Free-form instructions that guide the agent on how to use this integration (e.g., `"Check the Runbooks database first when investigating incidents"`). |

:::tip[Share pages with your integration]

Notion integrations only have access to pages explicitly shared with them. After creating your integration, open each page or database you want the agent to access and use the **Share** menu to invite your integration.

:::
