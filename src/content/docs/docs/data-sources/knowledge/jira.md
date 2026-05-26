---
title: "Jira"
---

Ingest issues from Jira to provide Herald with context on bugs, tasks, and engineering work. Supports both Atlassian Cloud and on-premises instances.

**For Atlassian Cloud:**

| Parameter | Description |
|-----------|-------------|
| **Jira domain name** | The subdomain of your Jira workspace. Enter only the prefix, without `http://` or `.atlassian.net` (e.g., for `acme.atlassian.net`, enter `acme`). |

**For on-premises / Data Center:**

| Parameter | Description |
|-----------|-------------|
| **On-Prem Base URL** | The full base URL of your Jira instance (e.g., `https://jira.mycompany.com`). |
| **Personal Access Token** | A Jira PAT for your on-prem instance. Uses Bearer authentication. |

**Optional parameters**

| Parameter | Description |
|-----------|-------------|
| **Projects** | A list of Jira project keys to ingest issues from. If left empty, all accessible projects are ingested. |

For Atlassian Cloud, once you hit `Save`, you will be redirected to the Jira app installation page. Select the right Jira site and install the Herald app; this requires admin permissions.
