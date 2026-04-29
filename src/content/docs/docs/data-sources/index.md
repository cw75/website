---
title: "Data Sources"
---

RunLLM can learn from a wide variety of data sources, including your documentation, customer conversations, and codebases. Each data connector is backed by a custom-built data pipeline that reads, classifies, and annotates the information as its ingested into your assistant's knowledge base.

Configuring data sources is easy. Navigate to the config tab of your assistant page, click `Add New` next to Data, and select the data source you would like to add. Fill out the form on the next page, give RunLLM any necessary permissions, and you're done!

Once you add a data source, you can track its ingestion progress from the RunLLM dashboard. When you register the source, you should see a new entry under the data table on the config tab. Clicking on the entry will show you how much data RunLLM's ingested and what work is left.

RunLLM supports the following integrations:

<details open>
<summary><strong>Knowledge</strong></summary>

* [Confluence documents](./knowledge/confluence)
* [Cortex](./knowledge/cortex)
* [Discord channels](./knowledge/discord)
* [Discourse forums](./knowledge/discourse)
* [File uploads](./knowledge/file-uploads)
* [Freshdesk](./knowledge/freshdesk)
* [GitHub Issues, Discussions, and PRs](./knowledge/github-issues)
* [GitHub Repos](./knowledge/github-repos)
* [Google Drive](./knowledge/google-drive)
* [Guru cards](./knowledge/guru)
* [Intercom tickets](./knowledge/intercom)
* [Jira tickets](./knowledge/jira)
* [Linear](./knowledge/linear)
* [Notion documents](./knowledge/notion)
* [Plain](./knowledge/plain)
* [Salesforce](./knowledge/salesforce)
* [Sharepoint documents](./knowledge/sharepoint)
* [Slack channels](./knowledge/slack)
* [Web crawler](./knowledge/web-crawler)
* [YouTube videos](./knowledge/youtube)
* [Zendesk tickets](./knowledge/zendesk)

</details>

<details open>
<summary><strong>SRE Tools</strong></summary>

* [AppDynamics](./sre-tools/appdynamics)
* [AWS CloudWatch](./sre-tools/aws-cloudwatch)
* [AWS S3](./sre-tools/aws-s3)
* [Buildkite](./sre-tools/buildkite)
* [Chronosphere](./sre-tools/chronosphere)
* [CircleCI](./sre-tools/circleci)
* [Datadog](./sre-tools/datadog)
* [Dynatrace](./sre-tools/dynatrace)
* [GCP Logging](./sre-tools/gcp-logging)
* [GitHub](./sre-tools/github)
* [Grafana](./sre-tools/grafana)
* [Honeycomb](./sre-tools/honeycomb)
* [incident.io](./sre-tools/incident-io)
* [JIRA](./sre-tools/jira)
* [MotherDuck](./sre-tools/motherduck)
* [New Relic](./sre-tools/new-relic)
* [Notion](./sre-tools/notion)
* [Opsgenie](./sre-tools/opsgenie)
* [PagerDuty](./sre-tools/pagerduty)
* [RunLLM Scout](./sre-tools/runllm-scout)
* [Sentry](./sre-tools/sentry)
* [Splunk](./sre-tools/splunk)
* [SQL Database](./sre-tools/sql)

</details>

:::note[We're always adding new data sources]

If you find that something you'd like to see is missing, please don't hesitate to [reach out](mailto:vikram@runllm.com). Here are some of the data sources we're currently working on adding:

* Salesforce tickets
* Slab documents

:::

## Data Source Configuration

There are a handful of parameters that are shared across every data source:
1. **Name**: Every data source requires a name. This should hopefully be self-explanatory.
2. **Update schedule**: By default, every data source will be ingested monthly. You can set up update schedule under the advanced configuration for each data source. A daily update schedule will update every midnight, a weekly schedule on Sunday at midnight, and a monthly schedule on the 1st at midnight. If you would like to specify a Cron string, you can use a `Custom` schedule.
3. **Data source group**: *By default, this should be left blank.* This field can be used if there are priorities amongst different categories of data (e.g., prioritize documentation over Slack messages). **Please [contact our team](mailto:vikram@runllm.com) if you'd like to set this up.**

:::tip[Updating data on demand]

Sometimes, data needs to be updated between scheduled ingestion jobs. To update your data source, go to the RunLLM dashboard, click on the data source you'd like to update, and click the `Run Now` button. Within a few minutes, your data source should be updated!

:::
