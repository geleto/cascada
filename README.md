
# Cascada: The Concurrency-First Scripting & Templating Engine for TypeScript Applications

### Think Sequentially. Execute Concurrently.

Cascada is a data-orchestration engine for JavaScript and TypeScript applications that inverts the traditional programming model: it is concurrent by default, sequential only when explicitly asked. Everything runs at once - all statements, each part of every expression, every operation in each call, each iteration of every loop - an operation only waits when it depends on another's result. What makes it extraordinary is how ordinary the syntax looks - instantly familiar to any JavaScript or Python developer. And the result is identical to sequential execution.

**⚠️ Under active development:** Cascada is evolving rapidly - bugs are possible. Issues and contributions are very welcome.

Requires Node.js 24 or later. Browser use requires native ESM, top-level await, and `Error.isError`.

Browser bundlers select the package's `browser` export automatically. Import from `cascada-engine` as usual; the browser entry uses the existing browser environment and WebLoader, with no Node filesystem loader. Relative includes resolve logical loader paths. Configure a WebLoader or an application loader for external templates and scripts.

Cascada is designed to make complex asynchronous workflows clear and low-boilerplate. It comes in two flavors sharing the same powerful execution model:

- [CascadaScript](https://geleto.github.io/cascada-script/) - A clean, Python- and JavaScript-like scripting language for orchestrating APIs, databases, and LLM calls
- [Cascada Template](docs/cascada/template.md) - Template syntax with the same concurrent execution capabilities for dynamic content generation

Both share the same core philosophy: write clear, linear logic while the engine handles concurrent execution, ordering guarantees, and error propagation automatically.

There's no `async`, no `await`, no `Promise.all` - just clean code that happens to execute concurrently.

**The problem they solve:** Traditional async/await often forces you to choose between readable sequential code OR maximum concurrency. Cascada gives you both. Independent operations run concurrently, while the engine manages dependencies and assembles results deterministically.

**How it works:**

* ⚡ **Concurrent by default** - Independent operations execute concurrently without `async`, `await`, or promise management
* 🚦 **Data-driven execution** - Operations run automatically when their inputs are ready, eliminating race conditions by design
* ➡️ **Sequential when needed** - Use a simple `!` marker to enforce ordering for side-effectful operations
* 📋 **Deterministic outputs** - Concurrent execution, sequential results-final outputs assemble exactly as written
* ☣️ **Errors as data** - Failures propagate through the dataflow without stopping unrelated work

**Perfect for:**
- AI and LLM orchestration
- Data pipelines and ETL workflows
- Agent systems and multi-step planning
- High-throughput I/O coordination

**In short:** Cascada is a data-orchestration layer that handles the complexity of concurrent async execution while you focus on business logic-whether you're building data structures with Script or generating dynamic content with Templates.

The most up-to-date and complete information on the features of Cascada can be found in the [CascadaScript Documentation](https://geleto.github.io/cascada-script/)!

## Overview

### [Concurrent by default](https://geleto.github.io/cascada-script/#cascadas-execution-model)
Cascada is a powerful engine for JavaScript and TypeScript applications, providing both a [scripting language](https://geleto.github.io/cascada-script/) and a [template syntax](docs/cascada/template.md). It is designed to dramatically simplify complex, asynchronous workflows by fundamentally inverting the traditional programming model: instead of being sequential by default, Cascada is concurrent by default.

### [Data-Driven Flow: Code runs when its inputs are ready.](https://geleto.github.io/cascada-script/#cascadas-execution-model)
The engine intelligently analyzes your code, automatically executing independent asynchronous operations - like API calls, LLM requests, and database queries - concurrently. It guarantees that operations will wait for their required inputs before executing, a smart orchestration that eliminates race conditions by design while delivering high performance without the complexity and boilerplate of manual async handling.

### [Implicit Concurrency: Write Business Logic, Not Async Plumbing.](https://geleto.github.io/cascada-script/#cascadas-execution-model)
Forget await. Forget .then(). Forget manually tracking which variables are promises and which are not. Cascada fundamentally changes how you interact with asynchronous operations by making them invisible.
This "just works" approach means that while any variable can be a promise under the hood, you can pass it into functions, use it in expressions, and assign it without ever thinking about its async state.

### [One Engine, Two Modes](#two-modes-one-engine)
This concurrency-first philosophy is the foundation for both of its powerful modes:
* A purpose-built [scripting language](https://geleto.github.io/cascada-script/) for orchestrating complex data pipelines. Use it as the backbone for your data layer to compose complex workflows, wiring together LLMs, APIs, databases, and external services concurrently with maximum I/O throughput, all while keeping the logic clean and readable. It offers a complete toolset for sophisticated logic with `variable declarations`, `conditionals`, `loops,` and `standard operators`. Create reusable components with `functions` and build modular applications using `import` and `extends`.
* A familiar [template syntax](docs/cascada/template.md) - Cascada is based on the popular [Nunjucks](https://mozilla.github.io/nunjucks/) template engine, for generating text-based output, ideal for dynamic websites, writing emails or crafting detailed LLM prompts.

### [Implicitly Concurrent, Explicitly Sequential](https://geleto.github.io/cascada-script/#managing-side-effects-sequential-execution-with-)
While this "concurrency-first" approach is powerful, some imported native functions and objects still need to run in a specific order. Cascada can order its own internal work automatically, but it cannot know whether a context function is pure or has side effects. For these external cases, such as writing to a database, interacting with a stateful API or calling a mutable helper, you can use the simple `!` marker to enforce a strict sequential order on a specific context-object path, without affecting the concurrency of the rest of the code.

This inversion - Implicitly Concurrent, Explicitly Sequential - is what makes Cascada so effective and intuitive.

### [Execution is chaotic, but the result is orderly](https://geleto.github.io/cascada-script/#channels)
While independent operations run concurrently and may start and complete in any order, Cascada guarantees the final output is identical to what you'd get from sequential execution. This means all your data manipulations are applied predictably, ensuring your final texts, arrays and objects are assembled in the exact order written in your script.

### [Dataflow Poisoning - Errors that flow like data](https://geleto.github.io/cascada-script/#error-handling)
Cascada replaces traditional try/catch exceptions with a data-centric error model called dataflow poisoning. If an operation fails, it produces an `Error Value` that propagates to any dependent operation, variable and output. For example, if `fetchPosts()` fails, any variable or output using its result also becomes an error - but critically, unrelated operations continue running unaffected. You can detect and repair these errors, providing fallbacks and logging without derailing your entire workflow.

## Quick Start
1.  Install Cascada:
    ```bash
    npm install cascada-engine
    ```
2.  Run a Cascada script:
    ```javascript
    import { AsyncEnvironment } from 'cascada-engine';
    const env = new AsyncEnvironment();
    const script = `
      // fetchUser and fetchSettings run concurrently
      var user = fetchUser(123)
      var settings = fetchSettings(123)
      return { greeting: "Hello, " + user.name, theme: settings.theme }
    `;
    const context = {
      fetchUser: async (id) => ({ name: 'Alice', id }),
      fetchSettings: async (id) => ({ theme: 'dark' })
    };
    const result = await env.renderScriptString(script, context);
    console.log(result.greeting); // Hello, Alice
    console.log(result.theme);    // dark
    ```

## Read First

**Articles:**
- [CascadaScript Introduction](https://geleto.github.io/posts/cascada-script-intro/) - An introduction to CascadaScript's syntax, features, and how it solves real async programming challenges

- [The Kitchen Chef's Guide to Concurrent Programming with Cascada](https://geleto.github.io/posts/cascada-kitchen-chef/) - Understand how Cascada works through a restaurant analogy - no technical jargon, just cooks, ingredients, and a brilliant manager who makes concurrent execution feel as natural as following a recipe

**Learning by Example:**
- [Casai Examples Repository](https://github.com/geleto/casai-examples) - After reading the articles, explore practical examples showing how Cascada and Casai (an AI orchestration framework built on Cascada) turn complex agentic workflows into readable, linear code - no visual node graphs or async spaghetti, just clear logic that tells a story (work in progress)

## Core Concepts (Deeper Dive)

At its core, Cascada offers a set of powerful features available in both its templating and scripting modes.
The sections below go deeper into Cascada's execution model. You don't need to understand everything here to get started.


<table>
<tr>
<td width="50%" valign="top">

### Automatic Concurrency

Cascada automatically identifies and executes independent operations concurrently, without any special syntax or configuration. Tasks that don't depend on each other run concurrently, dramatically speeding up I/O-bound workflows.

</td>
<td width="50%" valign="top">
<details open>
<summary><strong>CascadaScript</strong></summary>

```javascript
// The fetchUser() and fetchConfig() calls
// are independent and will run concurrently.
var user = fetchUser(123)
var config = fetchSiteConfig()

// Waits for both to complete before use
return {
  greeting: "Welcome, " + user.name,
  theme: "Theme: " + config.theme
}
```

</details>
<details>
<summary><strong>Cascada Template</strong></summary>

```njk
{# fetchUser(), fetchConfig() are independent #}
{# and will run concurrently. #}
{% set user = fetchUser(123) %}
{% set config = fetchSiteConfig() %}

{# Waits for both to complete. #}
<p>Welcome, {{ user.name }}</p>
<p>Theme: {{ config.theme }}</p>
```

</details>
</td>
</tr>
<tr>
<td valign="top">

### Data-Driven Flow

While independent operations run concurrently, Cascada ensures that dependent operations wait for their prerequisites. This guarantees correct execution order and produces results identical to sequential code, giving you the performance of concurrency with the predictability of a synchronous process.

</td>
<td valign="top">
<details open>
<summary><strong>CascadaScript</strong></summary>

```javascript
// getUser(), getFooter() run concurrently.
// getPosts(user.id) depends on `user`, so it
// waits for getUser() to complete
var user = getUser()
var posts = getPosts(user.id)
var footer = getFooter()

return "User: " + user.name
```

</details>
<details>
<summary><strong>Cascada Template</strong></summary>

```njk
{# getUser() and getFooter() run concurrently. #}
{# getPosts(user.id) waits for getUser() #}
{# to complete before starting. #}
{% set user = getUser() %}
{% set posts = getPosts(user.id) %}
{% set footer = getFooter() %}

<div class="user">User: {{ user.name }}</div>
```

</details>
</td>
</tr>
<tr>
<td valign="top">

### Transparent Async Support

Work with promises, `async` functions, and `async` iterators as if they were synchronous values. Cascada automatically resolves them when they are needed, eliminating the need for `await` or promise-chaining syntax within your code.

</td>
<td valign="top">
<details open>
<summary><strong>CascadaScript</strong></summary>

```javascript
// fetchPost is an async function.
// fetchComments is an async iterator.
var post = fetchPost(42)

text output
// Waits for post to resolve, then iterates
// over the async comments iterator.
for comment in fetchComments(post.id)
  output(comment.author + ": " + comment.body)
endfor
return output.snapshot()
```

</details>
<details>
<summary><strong>Cascada Template</strong></summary>

```njk
{# fetchPost is an async function. #}
{# fetchComments is an async iterator. #}
{% set post = fetchPost(42) %}

<h1>{{ post.title }}</h1>
<ul>
  {# Iterates after post is resolved #}
  {# over the async comments iterator. #}
  {% for comment in fetchComments(post.id) %}
    <li>
{{ comment.author }}: {{ comment.body }}
    </li>
  {% endfor %}
</ul>
```

</details>
</td>
</tr>
<tr>
<td valign="top">

### Sequential Execution Control (`!`)

For imported context functions with side effects (e.g., database writes, mutable object methods or functions, stateful APIs), the `!` marker enforces a sequential execution order for a specific context-object path. Once a path is marked, *all* subsequent access on that path (reads and calls without side effects do not need `!`) will wait for the preceding operation to complete, while other independent operations continue to run concurrently.

</td>
<td valign="top">
<details open>
<summary><strong>CascadaScript</strong></summary>

```javascript
// 'account' is provided via context
// The `!` on deposit() creates a
// sequence for the 'account' path.

//1. Set initial Deposit:
account!.deposit(100)
//2. Get new status after the deposit:
account.getStatus()
//3. Withdraw money after getStatus()
account!.withdraw(50)
```

</details>
<details>
<summary><strong>Cascada Template</strong></summary>

```njk
{# 'account' is provided via context #}
{# `!` on the account path enforces ordering #}

{% do account!.deposit(100) %}
{% do account.getStatus() %}
{% do account!.withdraw(50) %}
```

</details>
</td>
</tr>
<tr>
<td valign="top">

### Declarative Data Assembly (Channels)

Cascada provides channels for ordered work: `data` and `text` assemble output in source order, while `sequence` serializes access to stateful external objects. Channel writes execute concurrently as soon as their inputs are ready, but the final assembled result always matches source-code order-giving you the performance of concurrency with the predictability of sequential code.

The `data` channel is particularly powerful for building structured objects and arrays from concurrent for loops. All writes run concurrently, and the assembled result is always in source order.

</td>
<td valign="top">
<details open>
<summary><strong>CascadaScript</strong></summary>

```javascript
// Assume fetchProductDetails for
// ID 205 is the slowest.
var productIds = [101, 205, 302]
data report
report.totalReviews = 0 // Initialize

// Each iteration runs concurrently.
for id in productIds
  // fetch concurrently:
  var details = fetchProductDetails(id)
  var reviews = fetchProductReviews(id)

  // The `report.products` array is
  // built in the order of `productIds`
  // [101, 205, 302], not the order in
  // which the data resolves.
  report.products.push({
    id: details.id,
    name: details.name,
    reviewCount: reviews.length
  })
  report.totalReviews += reviews.length
endfor
return report.snapshot()
```
</details>
<details>
<summary><strong>Cascada Template (Predictable Output)</strong></summary>

```njk
{# The HTML is assembled sequentially, #}
{# regardless of which fetch finishes first #}
<div class="slow-data">
  {{ fetchSlowData() }}
</div>
{# This div will always render second. #}
<div class="fast-data">
  {{ fetchFastData() }}
</div>
```
</details>
</td>
</tr>
<tr>
<td valign="top">

### Sequential Execution for Stateful Objects

Some external context objects - graphics contexts, state machines, streaming APIs, mutable functions - require every command to be applied in a specific order. Cascada offers two tools for this: the `!` marker, which enforces ordering on individual calls, and the `sequence` channel (script-only), which wraps the object so that every access on it is automatically sequential.

</td>
<td valign="top">
<details>
  <summary><strong>Stateful Object (JavaScript)</strong></summary>

  ```javascript
  // Turtle graphics on an HTML5 Canvas
  class CanvasTurtle {
    constructor(canvas) {
      this.ctx = canvas.getContext('2d');
      this.x = this.ctx.canvas.width / 2;
      this.y = this.ctx.canvas.height / 2;
      this.angle = -90; // Start pointing up
    }
    begin() {
      this.ctx.beginPath();
      this.ctx.moveTo(this.x, this.y);
    }
    forward(dist) {
      const rad = this.angle * (Math.PI / 180);
      this.x += dist * Math.cos(rad);
      this.y += dist * Math.sin(rad);
      this.ctx.lineTo(this.x, this.y);
    }
    turn(deg) {
      this.angle = (this.angle + deg) % 360;
    }
    stroke(color) {
      this.ctx.strokeStyle = color ?? 'white';
      this.ctx.stroke();
    }
  }
  ```
</details>
<details open>
  <summary><strong>CascadaScript (with `!`)</strong></summary>

  ```javascript
  // Draw an 8-sided star using canvas
  // 'turtle' is provided via context
  turtle!.begin()
  for i in range(8)
    turtle!.forward(60)
    turtle!.turn(135)
  endfor
  turtle!.stroke('cyan')
  ```

  ```javascript
  // Provide the turtle instance
  env.renderScriptString(script, {
    turtle: new CanvasTurtle(
      document.querySelector('canvas')
    )
  });
  ```
</details>
<details>
  <summary><strong>CascadaScript (with <code>sequence</code>)</strong></summary>

  ```javascript
  // sequence wraps the object - all accesses
  // are automatically sequential, no ! needed
  sequence turtle = canvasTurtle

  turtle.begin()
  for i in range(8)
    turtle.forward(60)
    turtle.turn(135)
  endfor
  turtle.stroke('cyan')
  ```
</details>
<details>
  <summary><strong>Cascada Template (with `!`)</strong></summary>

  ```njk
  {% do turtle!.begin() %}
  {% for i in range(8) %}
  {% do turtle!.forward(60) %}
  {% do turtle!.turn(135) %}
  {% endfor %}
  {% do turtle!.stroke('cyan') %}
  ```
</details>
</td>
</tr>
<tr>
<td valign="top">

### Functions and Macros for Reusable Components

Functions (in scripts) and macros (in templates) let you define reusable chunks of logic. In templates, macros are great for repeated UI components. In scripts, functions can perform complex, concurrent async operations internally and return a clean, structured data object, making them the primary way to build modular, data-generating components.

</td>
<td valign="top">
<details open>
<summary><strong>CascadaScript (Data-Building Function)</strong></summary>

```javascript
// Fetches a user's details and recent
// activity concurrently to build a summary.
function buildUserSummary(userId)
  // Run three async calls concurrently
  var details = fetchUserDetails(userId)
  var posts = fetchUserPosts(userId)
  var comments = fetchUserComments(userId)

  // Return a composed result object
  return {
    name: details.name,
    postCount: posts.length,
    commentCount: comments.length
  }
endfunction

// Get both summaries concurrently:
var user1 = buildUserSummary(101)
var user2 = buildUserSummary(102)

// Compose the final report.
return {
    report: {
      user1Summary: user1,
      user2Summary: user2
    }
  }
```
</details>
<details>
<summary><strong>Cascada Template (UI Macro)</strong></summary>

```njk
{#
  This macro generates a user profile widget.
  It works with a user object (which could be a promise)
  and fetches additional related data concurrently.
#}
{% macro profile_widget(user) %}
  <div class="profile-widget">
    <h2>{{ user.name }}</h2>
    <ul>
      {# These two fetches run concurrently #}
      <li>Followers:
{{ fetchStats(user.id).followerCount }}
      </li>
      <li>Latest Post:
"{{ fetchLatestPost(user.id).title }}"
      </li>
    </ul>
  </div>
{% endmacro %}

{# Fetch user data concurrently #}
{% set userA = fetchUser(1) %}
{% set userB = fetchUser(2) %}

{# Render widgets. Each widget will internally #}
{# perform its own concurrent data fetches. #}
{{ profile_widget(userA) }}
{{ profile_widget(userB) }}
```
</details>
</td>
</tr>
<tr>
<td valign="top">

### Resilient Error Handling

Handle runtime errors gracefully with `guard`/`recover`. This structure lets you attempt risky operations and automatically restore selected state on failure, providing a clean recovery path. The `is error` test detects failures, and the `#` operator inspects error details.

</td>
<td valign="top">
<details open>
<summary><strong>CascadaScript</strong></summary>

```javascript
var result
guard
  // Attempt a fallible operation
  var image = generateImage(prompt)
  result = { imageUrl: image.url }
recover err
  // Handle failure
  // guarded state already restored
  result = { error: "Failed: " + err.message }
endguard
return result
```
</details>
<details>
<summary><strong>Cascada Template</strong></summary>

```njk
{% guard %}
  {# Attempt a fallible operation #}
  {% set image = generateImage(prompt) %}
  <img src="{{ image.url }}" />
{% recover %}
  <p class="error">Image generation failed.</p>
{% endguard %}
```
</details>
</td>
</tr>
</table>

## Two Modes, One Engine

Cascada's concurrency-first core powers two distinct syntaxes, each tailored for a different primary purpose.

<table>
<tr>
<td width="50%" valign="top">

### Data-First: CascadaScript

For logic-heavy tasks, data pipelines, and AI agent orchestration, CascadaScript offers a cleaner, delimiter-free syntax. It maintains all of Cascada's concurrency capabilities and adds channels (`data`, `text`, `sequence`) for structured output assembly and ordered external interaction.
- **Clean, delimiter-free syntax**
- **Channels**: `data` and `text` for structured output, `sequence` for ordered external interaction
- **Focus on logic and orchestration**

</td>
<td width="50%" valign="top">
<details open>
<summary><strong>AI Orchestration Example</strong></summary>

```javascript
// 1. Generate a plan with an LLM call.
data result
var plan = makePlan(
  "Analyze competitor's new feature")
result.plan = plan

// 2. Each step runs concurrently.
for step in plan.steps
  var stepResult =
    executeStep(step.instruction)
  result.stepResults.push({
    step: step.title,
    result: stepResult
  })
endfor

// 3. Summarize the results once the loop writes finish
var steps = result.snapshot().stepResults
result.summary = summarize(steps)
return result.snapshot()
```
</details>
</td>
</tr>
<tr>
<td valign="top">

### Text-First: Cascada Template

As a superset of the popular Nunjucks engine, Cascada provides a familiar, feature-rich syntax ideal for generating text-based output like HTML, or for crafting complex LLM prompts by dynamically embedding data.
- **Full programming constructs**: `if`, `for`, `set`
- **Reusable UI components**: `{% macro %}`
- **Complex expressions** and filters

</td>
<td valign="top">
<details open>
<summary><strong>AI Prompt Generation Example</strong></summary>

```njk
Analyze the following meeting transcript
and generate a summary.

MEETING CONTEXT:
- Topic: {{ fetchMeetingTopic(meetingId) }}
- Attendees: {{ fetchAttendees(meetingId) | join(", ") }}

TRANSCRIPT:
{{ fetchTranscript(meetingId) }}

KEY DECISIONS TO IDENTIFY:
{% for objective in ["Product Launch", "Budget"] %}
- Decisions related to: {{ objective }}
{% endfor %}

Based on the transcript, extract action items.
```
</details>
</td>
</tr>
</table>


## Simple and Powerful API

Cascada provides a straightforward, promise-based API for rendering templates and scripts. Use the `AsyncEnvironment` class to get started. For production, you can improve performance by precompiling your templates and scripts to JavaScript files, eliminating the parsing overhead at runtime.

<table>
<tr>
<td width="50%" valign="top">
<details open>
<summary><strong>Executing a Script</strong></summary>

```javascript
import { AsyncEnvironment } from 'cascada-engine';

const env = new AsyncEnvironment();
const script = `
  // The 'user' promise resolves automatically
  return "Hello, " + user.name
`;
const context = {
  // Pass in an async function or a promise
  user: fetchUser(123)
};

const result = await env.renderScriptString(
  script, context
);
// 'Hello, Alice'
console.log(result);
```
</details>
</td>
<td width="50%" valign="top">
<details open>
<summary><strong>Rendering a Template</strong></summary>

```javascript
import { AsyncEnvironment } from 'cascada-engine';

const env = new AsyncEnvironment();
const tpl = '<h1>Hello {{ username }}</h1>';
const context = {
  username: Promise.resolve('World')
};

const html = await env.renderTemplateString(
  tpl,
  context
);
// <h1>Hello World</h1>
console.log(html);
```
</details>
</td>
</tr>
</table>


## Built for AI Workflows

Cascada's concurrency-first engine and data-driven flow make it the ideal foundation for orchestrating complex AI workflows. The [Casai](https://github.com/geleto/casai) library builds on this power, providing a high-level, intuitive API for wiring together LLMs, APIs, and data transformations. By integrating with the [Vercel AI SDK Core](https://sdk.vercel.ai/docs/ai-sdk-core), Casai lets you define sophisticated, multi-step agents using Cascada's scripting and templating.

Here's a short example of a self-improving agent built with Casai:
```javascript
import { openai } from '@ai-sdk/openai';
import { create } from 'casai';
import { z } from 'zod';

const baseConfig = create.Config({model: openai('gpt-4o')});

const draftGenerator = create.TextGenerator({
    prompt: 'Write a short, engaging blog post about {{ topic }}.',
}, baseConfig );

const critiqueGenerator = create.ObjectGenerator({
    schema: z.object({
        score: z.number().describe('Quality score from 1-10.'),
        suggestions: z.array(z.string()).describe('Actionable suggestions for improvement.'),
    }),
    prompt: 'Critique this blog post: {{ draft }}',
}, baseConfig);

const revisionGenerator = create.TextGenerator({
    prompt: 'Rewrite the following post based on these suggestions:\n\nPOST:\n{{ draft }}\n\nSUGGESTIONS:\n- {{ suggestions | join("\n- ") }}',
}, baseConfig);

// Define the orchestration script for the agent
const contentAgent = create.Script({
    context: {
      draftGenerator, critiqueGenerator, revisionGenerator,
      topic: "the future of AI-powered development",
      qualityThreshold: 8, maxRevisions: 3, minRevisions: 1
    },
    script: `
      var revisionCount = 0
      var currentDraft = draftGenerator({ topic: topic }).text
      var critique = critiqueGenerator({ draft: currentDraft }).object

      // Iteratively revise until the quality threshold or maxRevisions is met
      while (critique.score < qualityThreshold or revisionCount < minRevisions) and revisionCount < maxRevisions
        revisionCount = revisionCount + 1
        currentDraft = revisionGenerator({ draft: currentDraft, suggestions: critique.suggestions }).text
        critique = critiqueGenerator({ draft: currentDraft }).object
      endwhile

      return { finalDraft: currentDraft, finalScore: critique.score, revisionCount: revisionCount }`,
});

// Run the agent
const result = await contentAgent();
console.log(JSON.stringify(result, null, 2));
```

## Further Reading

- **CascadaScript Documentation:** [https://geleto.github.io/cascada-script/](https://geleto.github.io/cascada-script/)
- **Cascada Template Documentation:** [docs/cascada/template.md](docs/cascada/template.md)
- **Nunjucks (Original Engine):** [https://mozilla.github.io/nunjucks/](https://mozilla.github.io/nunjucks/)

## Development Status and Roadmap
See the roadmap section in the CascadaScript documentation: [https://geleto.github.io/cascada-script/#development-status-and-roadmap](https://geleto.github.io/cascada-script/#development-status-and-roadmap)
