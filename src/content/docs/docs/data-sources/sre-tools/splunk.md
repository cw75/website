---
title: "Splunk"
---

Connect Splunk to give Herald's SRE agent access to your log data and saved searches.

| Parameter | Description |
|-----------|-------------|
| **Base URL** | The URL of your Splunk instance, including the management port (e.g., `https://splunk.example.com:8089`). |
| **API Token** | A Splunk API token with read access to the relevant indexes and saved searches. |

**Optional parameters**

| Parameter | Description |
|-----------|-------------|
| **Rules / Instructions** | Free-form instructions that guide the agent on how to use this integration (e.g., `"Only search the production index"`). |
