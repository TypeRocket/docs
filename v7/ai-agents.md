Title: AI Agents
Description: Use TypeRocket v7 application and Pro setup skills with a coding agent on your WordPress project.

---

## About the TypeRocket skills

The TypeRocket skills give your coding agent a starting point when it works on a **TypeRocket v7** WordPress project. The application skill checks the project's existing TypeRocket UI, forms, and save handlers first. It covers registering content and taxonomies, validating grouped fields, building admin screens for custom tables, and routing requests or queuing work with TypeRocket.

The skills are for **v7 only**. They run in your coding agent's workspace, so there is no WordPress plugin to install for the skills themselves.

## Install the skills

Clone or download the [TypeRocket Agent Skills repository](https://github.com/TypeRocket/agent-skills). Copy the `skills/typerocket-v7` folder and, if you want help installing Pro, the `skills/typerocket-v7-pro-setup` folder. For a new Composer root project or local sandbox, also copy `skills/typerocket-v7-root-setup`. Keep each skill folder together with its `SKILL.md` and any references.

- **Codex** — Copy the folders into `.agents/skills/`. Invoke `$typerocket-v7` to build a feature or `$typerocket-v7-pro-setup` for Pro installation.
- **Claude Code** — Copy the folders into `.claude/skills/`. Invoke `/typerocket-v7` to build a feature or `/typerocket-v7-pro-setup` for Pro installation.

Open the project in your agent and invoke the skill with your request. If you use another client that supports Agent Skills, follow its instructions for installing a project skill. [Agent Skills specification](https://agentskills.io/specification)

Use `typerocket-v7-root-setup` with your agent’s invocation prefix to create a fresh v7 starter, connect WordPress to the database, and verify the root installation. [Composer Root Install](/docs/v7/install-via-composer/#section-install-typerocket-with-composer-22-root-install)

On a shared project, you can also add a line to your project’s agent instructions asking it to use `typerocket-v7` for content types, fields, and save workflows.

## What to ask for

Tell the agent whether it is adding something new or extending an existing WordPress screen. Include any field names or save behavior you need to preserve.

> Add a TypeRocket Repeater to our existing event post type. Keep the current registration and verify that values save and reload in the editor.

> Add a Buttons Repeater to my Page Builder hero. Put the label and URL in Content, color and size in Design, and the new-tab toggle in Advanced. Keep existing button data.

Use the `typerocket-v7-page-builder` and `typerocket-v7-admin-ui` skills together for this kind of edit. [Tabbed buttons in a Repeater](/docs/v7/tabs/#section-tab-for-repeaters-tabbed-buttons)

> Build a new Book resource with TypeRocket v7. Use a controller if we need custom validation when the editor saves the book.

> Add a TypeRocket endpoint that saves an import request and queues the file processing as a job. Check that the request is authorized and that the job can complete in our environment.

The skill points the agent to the relevant v7 examples and asks it to confirm which TypeRocket edition the project has. [Post Types](/docs/v7/post-types/) · [Forms](/docs/v7/forms/) · [Routes](/docs/v7/routes/) · [Queues & Jobs](/docs/v7/queues/)

## When you need Pro

TypeRocket Open can register taxonomies, save term fields, and work with custom tables through models. Pro adds tools such as the searchable table UI used in the full custom-resource admin workflow. If the feature you request requires Pro, the agent can identify that dependency and point you to the Pro setup skill. [Custom Resources (Pro)](/docs/v7/custom-resources/) · [Get TypeRocket Pro](https://typerocket.com/pro/)

The setup skill checks whether your project uses a WordPress plugin ZIP or Composer and walks through the matching steps. If you already own Pro v7, find your key in your TypeRocket account under **Purchases → View Licenses**. Enter it directly in **Settings → TypeRocket** for the plugin or in private Composer authentication for a Composer install. Let the agent know when it is saved so it can continue the setup. [TypeRocket account](https://typerocket.com/account/) · [Plugin Install](/docs/v7/install-via-plugin/) · [Composer Install](/docs/v7/install-via-composer/)
