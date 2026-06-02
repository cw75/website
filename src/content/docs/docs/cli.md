---
title: "CLI (beta)"
---

The Herald CLI lets developers use Herald directly from a local terminal. Once installed, run `herald` from a repository and start asking questions about your code, services, and local environment.

## Install the CLI

Install the npm package and start the CLI:

```bash
npm install -g @herald-ai/herald
herald
```

## Start a Session

From the repository you want Herald to use, run:

```bash
herald
```

This opens an interactive session where you can ask questions and continue with follow-ups.

```bash
> why are pods in the checkout namespace restarting?
```

To exit the session, type `/exit`.

## First-Time Setup

The first time you run `herald` after installing the CLI, Herald walks you through a short setup flow. The terminal will show an authentication link, where you can sign in and generate your unique API key. Paste that key back into the CLI when prompted.

During setup, Herald inspects what is available on your machine and does its best to connect to useful local tools. For example, if it sees Kubernetes, Google Cloud, Grafana, Prometheus, or similar infrastructure signals in your repo or environment, it can offer to connect to the matching local tools.

These connections use your existing local credentials and configuration. Herald does not ask you to manually recreate everything you already have set up on your laptop.

## Supported Tools

The CLI can connect to the following local tools during setup or from `/config`.

**Supported today**

<ul class="cli-tool-list">
  <li><img src="https://cdn.simpleicons.org/git/F05032" alt="" loading="lazy" /> Local <code>git</code> repositories</li>
  <li><img src="/logos/stack/kubernetes.svg" alt="" loading="lazy" /> Kubernetes <code>kubectl</code>/<code>kubeconfig</code></li>
  <li><img src="/img/googlecloud-logo.svg" alt="" loading="lazy" /> Google Cloud <code>gcloud</code></li>
  <li><img src="/logos/stack/amazonwebservices.svg" alt="" loading="lazy" /> AWS CLI</li>
  <li><img src="/logos/stack/azure.svg" alt="" loading="lazy" /> Azure CLI</li>
  <li><img src="/img/grafanalogo.svg" alt="" loading="lazy" /> Grafana</li>
  <li><img src="https://cdn.simpleicons.org/clickhouse/FFCC01" alt="" loading="lazy" /> ClickHouse</li>
  <li><img src="/img/motherduck-logo.png" alt="" loading="lazy" /> MotherDuck</li>
  <li><img src="/img/datadog-logo.png" alt="" loading="lazy" /> Datadog</li>
  <li><img src="/img/splunk-logo.png" alt="" loading="lazy" /> Splunk</li>
  <li><img src="/img/newrelic-logo.svg" alt="" loading="lazy" /> New Relic</li>
  <li><img src="/logos/stack/elasticsearch.svg" alt="" loading="lazy" /> Elasticsearch</li>
  <li><img src="/img/honeycomb-logo.png" alt="" loading="lazy" /> Honeycomb</li>
  <li><img src="https://cdn.simpleicons.org/vercel/666666" alt="" loading="lazy" /> Vercel</li>
  <li><img src="https://cdn.simpleicons.org/supabase/3FCF8E" alt="" loading="lazy" /> Supabase</li>
  <li><img src="https://cdn.simpleicons.org/render/46E3B7" alt="" loading="lazy" /> Render</li>
  <li><img src="https://cdn.simpleicons.org/railway/666666" alt="" loading="lazy" /> Railway</li>
</ul>

**Coming soon**

<ul class="cli-tool-list cli-tool-list--soon">
  <li><img src="/logos/stack/circleci.svg" alt="" loading="lazy" /> CircleCI</li>
  <li><img src="/img/buildkite-logo.svg" alt="" loading="lazy" /> Buildkite</li>
</ul>

<style>
  .cli-tool-list {
    column-gap: 2.5rem;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    list-style: none;
    margin-inline-start: 0;
    padding-inline-start: 0;
    row-gap: 0.6rem;
  }

  .cli-tool-list li {
    align-items: baseline;
    display: flex;
    gap: 0.5rem;
    line-height: 1.55;
    margin-block: 0;
  }

  .cli-tool-list img,
  .cli-tool-list__placeholder {
    flex: 0 0 auto;
    height: 1em;
    margin-block-start: 0.2em;
    width: 1em;
  }

  .cli-tool-list img {
    object-fit: contain;
  }

  .cli-tool-list--soon {
    grid-template-columns: 1fr;
  }
</style>

:::note[Need another connection?]
If there are other tools you want Herald to connect to, please reach out to kaveh@herald.dev and let us know.
:::

## Security FAQ

**Does Herald need my credentials?**

The CLI can use local files and tools that are already configured on your machine, such as your kubeconfig, `kubectl`, and `gcloud`. You do not need to give Herald API keys, cloud credentials, tokens, or service account keys, and those credentials do not leave your local machine.

**Can I bring my own LLM key?**

Bring your own LLM key support is coming soon. It will be handled as a model configuration option, separate from local tool connections like `kubectl`, `gcloud`, and `git`.

**Does Herald run locally?**

The CLI runs on your local machine and uses your local repository, shell environment, and configured developer tools to gather context. Your existing credentials stay managed by those local tools.

If you run into any issues, please reach out to us at kaveh@herald.dev.