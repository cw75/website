---
title: "Herald CLI"
---

<section class="cli-case-study" aria-labelledby="cli-case-study-title">
  <p class="cli-case-study__eyebrow">Case study</p>
  <h2 id="cli-case-study-title">How Snorkel AI got day-one results with Herald</h2>
  <dl class="cli-case-study__stats">
    <div>
      <dt>2 days</dt>
      <dd>to first correct root cause</dd>
    </div>
    <div>
      <dt>93%</dt>
      <dd>accuracy across 90 tasks</dd>
    </div>
    <div>
      <dt>52</dt>
      <dd>incidents resolved in 2 weeks</dd>
    </div>
  </dl>
</section>

Herald CLI connects to your **local environment** -- `kubectl`, `gcloud`, Datadog, `git`, etc -- and answers questions about what's actually happening in your infrastructure. Ask **why pods are restarting**, **what changed before an alert fired**, or **where an error is coming from**. No context switching, no digging through dashboards.

## Using Herald

- **Investigate without leaving the terminal**: Run investigations from the same shell you deploy from. Herald connects to your local tools and observability context so you can ask production questions without switching workflows.
- **Keep credentials on your machine**: Herald uses your existing local configuration for tools like `kubectl`, `gcloud`, and `git`, so API keys and cloud credentials stay in your environment.
- **Learn your stack in minutes**: Start from a repository and ask where code paths, services, dependencies, and ownership live. Herald maps enough local context to make the first investigation useful.

<img class="cli-hero-image" src="/img/herald-cli-demo.png" alt="Herald CLI first-time setup flow" loading="eager" />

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
  .cli-hero-image {
    border-radius: 0.75rem;
    display: block;
    margin: 1.5rem 0 1.5rem;
    width: 100%;
  }

  .cli-case-study {
    border: 1px solid var(--sl-color-gray-5);
    border-radius: 0.75rem;
    margin: 0 0 2rem;
    padding: 1.25rem;
  }

  .cli-case-study__eyebrow {
    color: var(--sl-color-gray-3);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    margin: 0 0 0.5rem;
    text-transform: uppercase;
  }

  .cli-case-study h2 {
    font-size: 1.25rem;
    margin: 0 0 1rem;
  }

  .cli-case-study__stats {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 0;
  }

  .cli-case-study__stats div {
    display: grid;
    gap: 0.35rem;
    justify-items: start;
    margin: 0;
  }

  .cli-case-study .cli-case-study__stats dt {
    color: var(--sl-color-white);
    font-size: 1.75rem;
    font-weight: 700;
    line-height: 1;
    margin: 0;
  }

  .cli-case-study .cli-case-study__stats dd {
    color: var(--sl-color-gray-2);
    font-size: 0.875rem;
    line-height: 1.4;
    margin: 0;
    margin-inline-start: 0;
    padding-inline-start: 0;
  }

  .cli-tool-list {
    column-gap: 2.5rem;
    display: grid;
    grid-auto-rows: 1.75rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    list-style: none;
    margin-block: 0.75rem 1.25rem;
    margin-inline-start: 0;
    padding-inline-start: 0;
    row-gap: 0.7rem;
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

  @media (max-width: 640px) {
    .cli-case-study__stats {
      grid-template-columns: 1fr;
    }
  }
</style>

:::note[Need another connection?]
If there are other tools you want Herald to connect to, please reach out to support@herald.dev and let us know.
:::

## Security FAQ

**Does Herald need my credentials?**

The CLI can use local files and tools that are already configured on your machine, such as your kubeconfig, `kubectl`, and `gcloud`. You do not need to give Herald API keys, cloud credentials, tokens, or service account keys, and those credentials do not leave your local machine.

**Can I bring my own LLM key?**

Bring your own LLM key support is coming soon. It will be handled as a model configuration option, separate from local tool connections like `kubectl`, `gcloud`, and `git`.

**Does Herald run locally?**

The CLI runs on your local machine and uses your local repository, shell environment, and configured developer tools to gather context. Your existing credentials stay managed by those local tools.

If you run into any issues, please reach out to us at support@herald.dev.