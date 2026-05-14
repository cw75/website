---
title: "CLI (beta)"
---

The RunLLM CLI lets developers use RunLLM directly from a local terminal. Once installed, run `runllm` from a repository and start asking questions about your code, services, and local environment.

## Install the CLI

Install the `runllm` command with [pipx](https://pipx.pypa.io/). If you do not have pipx yet, follow [Install pipx](#install-pipx) at the bottom of this page first.

```bash
pipx install runllm
```

If you do not use `pipx`, install `runllm` with your Python package manager of choice, or follow [Install pipx](#install-pipx) to use pipx instead. The only requirement is that the `runllm` command is available on your `PATH`.

## Start a Session

From the repository you want RunLLM to use, run:

```bash
runllm
```

This opens an interactive session where you can ask questions and continue with follow-ups.

```bash
RunLLM> why are pods in the checkout namespace restarting?
```

To exit the session, type `/exit`.

## First-Time Setup

The first time you run `runllm` after installing the CLI, RunLLM walks you through a short setup flow. The terminal will show an authentication link, where you can sign in and generate your unique API key. Paste that key back into the CLI when prompted. By using a RunLLM API key, you agree to the [RunLLM Terms of Service](https://www.runllm.com/legal/terms).

During setup, RunLLM inspects what is available on your machine and does its best to connect to useful local tools. For example, if it sees Kubernetes, Google Cloud, Grafana, Prometheus, or similar infrastructure signals in your repo or environment, it can offer to connect to the matching local tools.

These connections use your existing local credentials and configuration. RunLLM does not ask you to manually recreate everything you already have set up on your laptop.

## Supported Tools

Supported today:

- Google Cloud
- Grafana
- GitHub
- Kubernetes

Coming soon:

- AWS
- ClickHouse
- Datadog
- GitHub CLI
- MotherDuck

:::note[Need another connection?]
If there are other tools you want RunLLM to connect to, please reach out to kaveh@runllm.com and let us know.
:::

## Ask One Question

For a single question without staying in an interactive session, use `runllm ask`:

```bash
runllm ask "what changed before this error started?"
```

## Update Local Connections

You can update local connections later:

```bash
runllm tools configure-kubectl
runllm tools configure-gcp-observability
runllm tools configure-grafana
runllm tools list
```

## Install pipx

[pipx](https://pipx.pypa.io/) installs Python CLI apps in isolated environments.

**Python 3.8+** (works on macOS, Linux, and Windows):

```bash
python3 -m pip install --user pipx
python3 -m pipx ensurepath
```

Then open a new terminal (or run `hash -r` in bash or zsh) so your shell picks up the updated `PATH`.

**Homebrew** (macOS or Linux):

```bash
brew install pipx
pipx ensurepath
```

If you run into any issues, please reach out to us at support@runllm.com.
