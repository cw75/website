---
title: "Dynatrace"
---

Connect your Dynatrace environment to give RunLLM's SRE agent access to your application performance data.

| Parameter | Description |
|-----------|-------------|
| **Base URL** | Your Dynatrace environment URL (e.g., `https://{environment}.live.dynatrace.com`). |
| **API Token** | A Dynatrace API token with read access to metrics, logs, and problems. Generate one under **Access Tokens** in your Dynatrace settings. |

**Optional parameters**

| Parameter | Description |
|-----------|-------------|
| **Rules / Instructions** | Free-form instructions that guide the agent on how to use this integration. |
