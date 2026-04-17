import { createClient } from '@sanity/client';

// Run with: SANITY_TOKEN=<your-token> node scripts/import-post.mjs
const token = process.env.SANITY_TOKEN;
if (!token) {
  console.error('Set SANITY_TOKEN env var (needs write access)');
  process.exit(1);
}

const client = createClient({
  projectId: 'b3uvbvvc',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
});

// --- helpers ---
const block = (text, style = 'normal') => ({
  _type: 'block',
  _key: key(),
  style,
  children: [{ _type: 'span', _key: key(), text, marks: [] }],
  markDefs: [],
});

const boldSpan = (text) => ({ _type: 'span', _key: key(), text, marks: ['strong'] });
const span = (text) => ({ _type: 'span', _key: key(), text, marks: [] });

const mixedBlock = (...children) => ({
  _type: 'block',
  _key: key(),
  style: 'normal',
  children,
  markDefs: [],
});

const listItem = (text, listItem = 'bullet', level = 1) => ({
  _type: 'block',
  _key: key(),
  style: 'normal',
  listItem,
  level,
  children: [{ _type: 'span', _key: key(), text, marks: [] }],
  markDefs: [],
});

const numberedItem = (text) => listItem(text, 'number');

let _keyCounter = 0;
const key = () => `k${++_keyCounter}`;

// --- documents ---
const AUTHOR_ID = 'author-vikram-sreekanti';
const CATEGORY_ID = 'category-engineering';
const POST_ID = 'post-why-llm-over-logs-wrong-abstraction';

const author = {
  _id: AUTHOR_ID,
  _type: 'author',
  name: 'Vikram Sreekanti',
  slug: { _type: 'slug', current: 'vikram-sreekanti' },
  role: 'Co-founder',
  isEmployee: true,
};

const category = {
  _id: CATEGORY_ID,
  _type: 'category',
  title: 'Engineering',
  slug: { _type: 'slug', current: 'engineering' },
  description: 'Technical deep-dives from the RunLLM engineering team.',
  color: '#4F46E5',
};

const body = [
  block('At this point, we all know that modern LLMs are phenomenal data processing machines. We can feed all sorts of information into our favorite model and ask it to synthesize ideas or analyze data in a way that matches exactly what we\'re looking for. Usually, we get pretty good results in just a couple of minutes.'),
  block('Likewise, you might think that pumping a bunch of logs into an LLM would help you understand what\'s going on with production software, and quickly debug issues during your on-call rotation. Unfortunately, that\'s not the case. In reality, when you take large amounts of log data and pump them through an LLM, you are crossing your fingers and hoping that the model is going to be able to figure out something useful. You\'re essentially rolling the dice, when realistically, the chances of getting a useful result are actually quite low.'),
  block('That\'s what sets a properly built AI SRE agent apart. It\'s not just about writing a log query, pulling some results, and dumping them into a prompt. That gets you nowhere. Let\'s start with the root of the problem.'),

  block('Data at Scale Is Not Your Friend', 'h2'),
  block('Modern software systems generate incredible amounts of telemetry. Products like Datadog and Grafana are built to ingest, store, and index all of this data at scale with high efficiency. Unfortunately, LLMs aren\'t built for that.'),
  block('When a human thinks about a "long" prompt, they might think of a few paragraphs — maybe a thousand words. In token terms, that\'s a few thousand tokens. That\'s not what log data looks like. Logs contain massive amounts of redundant and repetitive information: timestamps, log levels, and codebase metadata. When this is related to a specific error, that context is incredibly useful; but when it\'s just a regular info statement, the content is functionally useless for debugging.'),
  block('Sticking all of that into an LLM and hoping for the best is the wrong approach. When you write a targeted log query—say, for two minutes of data from one particular system—you might get a few GB of data back, which translates to hundreds of thousands of tokens. While modern LLMs can process that context size, it doesn\'t mean they should. For one thing, the larger your input becomes, the more the variance of the output increases. More importantly, you\'re fighting massive latency issues; waiting for an LLM to read 200,000 tokens takes significantly longer than running a targeted script. You\'re wasting time and tokens waiting for an LLM to process thousands of vertically useless pieces of information that don\'t contribute to finding a root cause.'),
  block('In short: "taking a few GB of logs and throwing them into an LLM might seem intelligent, but it almost always yields terrible results."'),

  block('How RunLLM Handles Logs', 'h2'),
  block('Log processing is critical to any debugging workflow, so we\'ve thought long and hard about how to handle it. The answer isn\'t "stuff more data into the prompt." In fact, we take the opposite approach. Instead of relying solely on LLM inference, we rely on regular old data engineering.'),
  block('For each log query we write, we first sample the results to see what types of information are contained within. We then spin up an agent whose responsibility is to take that log schema and determine — based on the specific task — which data points are most relevant to the debugging effort. The agent then generates a custom Python data engineering script designed to filter and aggregate those specific logs.'),
  block('That log analysis agent executes the script, checks the results, and iterates on the code until it\'s satisfied with the output. Only then are the processed, high-signal results fed into the LLM for final reasoning.'),
  block('This serves two purposes:'),
  mixedBlock(boldSpan('Speed and Efficiency:'), span(' The agent iterates very quickly without processing hundreds of thousands of tokens repeatedly, which would be incredibly slow and expensive. Custom data engineering filters and processes log data before LLM analysis, reducing analysis latency from minutes to seconds.')),
  mixedBlock(boldSpan('Reduced Variance:'), span(' Analysis quality improves dramatically. LLMs can produce different results for the same prompt. In high-stakes on-call settings, betting on getting the "right" version one out of ten times doesn\'t work. The agent deterministically processes logs to maximize chances of correct conclusions.')),

  block('Why the Rest of Your Data Matters Too', 'h2'),
  block('So, have we "given up the farm" by explaining our log processing? Not quite. It turns out there is a lot more to building an AI SRE than just looking at some logs. Don\'t get us wrong: Log data is important to hone in on the errors that indicate a root cause. But having access to log data on its own is relatively unhelpful. Looking at a log stream in isolation won\'t help you pinpoint an issue because it contains many different kinds of information. Correlating those errors with related data like metrics, infrastructure, and code changes is necessary to reach the right conclusion.'),
  block('A mature AI SRE agent takes into account all of those data sets individually and — more importantly — understands the relationships between different data streams. With that context, the agent is able to formulate realistic hypotheses about possible issues, understand causal relationships when evaluating those hypotheses, and over time, develop an understanding of which actions it should take to most efficiently resolve an issue.'),
  block('Let\'s look at an example to make this more concrete. Say that you receive a PagerDuty alert indicating a critical endpoint — perhaps the feed generation endpoint for your social media product — has an abnormally high latency. You know from extensive experience that slow feed generation has a significant impact on user engagement and revenue, so this is a huge deal.'),
  block('Looking at the logs for this service might help you evaluate a couple possibilities. The logs might show a huge spike in the number of requests or help you determine if the nature of the requests during the slowdown is anomalous. While that\'s a helpful start, it won\'t get you to a solution. Consider everything an engineer would have to take into account: possible code changes, upstream or downstream service behavior, infrastructure configuration limits, and noisy neighbors, to name a few. Each one of these would be reflected in a different system — CI/CD, source code, metrics, infrastructure as code, Kubernetes, etc. Relying on logs alone would not get you very far at all.'),

  block('Closing the Understanding Gap', 'h2'),
  block('The promise of an AI SRE is that it can evaluate many hypotheses in parallel, ideally reducing the time it takes to get to the correct RCA. Doing that well is a lot harder than it seems at first glance.'),
  block('The general wisdom we\'ve all learned about using LLMs is that you should provide them more context. The more detailed you can be, the better their outputs will match your requirements. The natural extension of that is to go beyond stuffing logs into an LLM – stuff all your observability data into an LLM. Unfortunately, this is not going to yield results that are dramatically more useful.'),
  block('Without a clear understanding of what data is available and how it fits into the bigger picture, an LLM is simply going to be taking shots in the dark and hoping that it figures out the right answer. Modern models are good enough to get it right 5-10% of the time. As models improve in coming years, you might reach 25% or even 50%. But you\'re not going to be anywhere near the accuracy required to trust an agent.'),
  block('The reason for this is the "understanding gap." If you hired the smartest engineer in the world, they\'d spend their first day building a mental map of the codebase before fixing a single bug – this is expected because they need to understand what they\'re doing before taking action. But even after all that learning, the new engineer will be less effective than the experienced one. Every time you dump raw data into an LLM, you\'re essentially forcing it to repeat that "first day" over and over again. While an agent is faster at processing than a human, you\'re still running the risk that the agent makes a mistaken assumption – that it lacks sufficient "experience." To bridge this, we need a pre-processing phase — a way for the agent to learn everything it can up front so it can act with the precision of a veteran engineer the moment a crisis hits.'),
  block('That\'s why we make sure RunLLM never starts from a blank slate. When you connect our agent to your observability tools, it automatically catalogs and correlates all the data you\'ve provided. The agent works to understand what data streams exist, where in the codebase they\'re emitted, and how they\'ve been used in past investigations and incidents – all before ever trying to debug an outage. That means that when you\'re relying on it in a mission critical moment, it starts from a strong baseline understanding of your world – not as a brilliant stranger seeing your systems for the first time.'),

  block('Wrapping Up', 'h2'),
  block('Building good agents is ultimately about data. An agent needs access to data that has the relevant signal – otherwise, it\'s just guessing (hallucinating). But you can\'t give it all the data at once – no matter how many fancy long-context blog posts you see. "The hard part about AI SRE is that modern software systems generate incredible amounts of data – most of it is useless for any single issue."'),
  block('If you\'re not careful about how you use that data – cleaning it, analyzing it, and putting it into context – you\'re most likely going to end up with an LLM guessing in a bunch of different directions that may or may not be correct. On the other hand, if you choose an agent that uses data effectively and efficiently, it can change the way that you operate production software.'),
];

const post = {
  _id: POST_ID,
  _type: 'post',
  title: 'Why LLM-Over-Logs Is the Wrong Abstraction',
  slug: { _type: 'slug', current: 'why-llm-over-logs-is-the-wrong-abstraction' },
  status: 'published',
  publishedAt: '2026-03-01T00:00:00.000Z',
  featured: false,
  excerpt: 'Pumping logs into an LLM sounds smart. It almost always yields terrible results. Here\'s why — and what a properly built AI SRE does instead.',
  author: { _type: 'reference', _ref: AUTHOR_ID },
  category: { _type: 'reference', _ref: CATEGORY_ID },
  readingTimeMinutes: 8,
  body,
  seo: {
    metaTitle: 'Why LLM-Over-Logs Is the Wrong Abstraction',
    metaDescription: 'Pumping logs into an LLM sounds smart. It almost always yields terrible results. Here\'s why — and what a properly built AI SRE does instead.',
  },
  canonicalUrl: 'https://www.runllm.com/blog/why-llm-over-logs-is-the-wrong-abstraction',
};

async function run() {
  console.log('Upserting author...');
  await client.createOrReplace(author);

  console.log('Upserting category...');
  await client.createOrReplace(category);

  console.log('Upserting post...');
  await client.createOrReplace(post);

  console.log('Done! Documents created:');
  console.log(`  Author:   ${AUTHOR_ID}`);
  console.log(`  Category: ${CATEGORY_ID}`);
  console.log(`  Post:     ${POST_ID}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
