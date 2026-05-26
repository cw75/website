---
title: "Confluence"
---

Ingest pages and spaces from Confluence to give Herald access to your team's internal documentation and wikis.

| Parameter | Description |
|-----------|-------------|
| **Confluence domain name** | The subdomain of your Confluence workspace. Enter only the prefix, without `http://` or `.atlassian.net` (e.g., for `acme.atlassian.net`, enter `acme`). |
| **Space keys** | The keys of the Confluence spaces to ingest. At least one Space Key or Page ID is required. |
| **Page IDs** | The IDs of specific pages to ingest. At least one Space Key or Page ID is required. |

**Optional parameters**

| Parameter | Description |
|-----------|-------------|
| **Ingest Child Pages** | If checked, nested child pages under the specified pages will also be crawled. |

Once you hit `Save`, you will be redirected to the Confluence app installation page. Select the right Confluence site and install the Herald app; this requires admin permissions.
