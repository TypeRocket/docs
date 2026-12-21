Title: AI Agents
Description: Install TypeRocket v7 skills for application development, setup, Page Builder, and forms.

---

## About the TypeRocket skills

The TypeRocket skills give your coding agent a starting point when it works on a **TypeRocket v7** WordPress project. The application skill checks the project's existing TypeRocket UI, forms, and save handlers first. It covers registering content and taxonomies, validating grouped fields, building admin screens for custom tables, and routing requests or queuing work with TypeRocket.

The skills are for **v7 only**. They run in your coding agent's workspace, so there is no WordPress plugin to install for the skills themselves.

## Install the skills

Clone or download the skills repository and copy the folders you need from `skills/` into your agent’s project skills directory. Keep each folder intact, including `SKILL.md`, `references/`, and `assets/` where present. Start with `typerocket-v7` if you’re extending an existing project. [TypeRocket Agent Skills repository](https://github.com/TypeRocket/agent-skills)

- **OpenAI Codex** — Copy the folders into `.agents/skills/` at the project root. Open the project and mention `$typerocket-v7` or select it from `/skills`. In the ChatGPT desktop app, use the Skills panel or `@` when the skill is available in your workspace. [OpenAI skills guide](https://learn.chatgpt.com/docs/build-skills)
- **Claude Code** — Copy the folders into `.claude/skills/` at the project root and invoke `/typerocket-v7` or the name of the skill you want. For Claude’s web app, ZIP the individual skill folder and follow the custom skill upload instructions. [Claude Code skills](https://code.claude.com/docs/en/skills) · [Claude skill uploads](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- **Other agents** — Add the folders through the client’s Agent Skills installer or configured skills directory. If the client reads project files directly, point it to the relevant `SKILL.md` and ask it to follow the linked references. [Agent Skills specification](https://agentskills.io/specification)

For a shared project, add a note to the agent instructions with the TypeRocket version, where the application boots, and which skills to use.

## Tell the agent where the code belongs

The active TypeRocket installation and the code you are building can live in different places. Tell the agent which one owns the feature before it starts editing.

| You’re building in | Tell the agent to use |
| --- | --- |
| A WordPress theme | The theme’s `functions.php` or its existing bootstrap for registrations, and its own views and assets for rendering. |
| A WordPress plugin | The plugin’s main file or bootstrap for registrations, with the plugin’s own classes, views, and migrations. |
| A Composer root install | The application root beside `composer.json` and `galaxy`. Use the configured `app/`, `config/`, views, and routes. The web server serves `wordpress/`. |

In a theme or plugin, register content and fields on `typerocket_loaded` and add routes on `typerocket_routes` when routing is enabled. Keep the site’s existing TypeRocket runtime. Use the Composer root setup skill to start a new root project. [Startup hooks](/docs/v7/wordpress-hooks/#section-actions-typerocketloaded) · [Plugin and theme routes](/docs/v7/routes/#section-routes-for-plugins-themes) · [Composer Root Install](/docs/v7/install-via-composer/#section-install-typerocket-with-composer-22-root-install)

## What to ask for

| Skill | Use it to |
| --- | --- |
| `typerocket-v7` | Add or extend post types, fields, save workflows, routes, and jobs. |
| `typerocket-v7-root-setup` | Create a fresh Composer root project or a local test site. |
| `typerocket-v7-pro-setup` | Install or activate Pro from a plugin ZIP or through Composer. |
| `typerocket-v7-page-builder` | Build or edit a Page Builder component, its fields, and its view. |
| `typerocket-v7-builder-tiles` | Create or update a component thumbnail for the Builder picker. |
| `typerocket-v7-admin-ui` | Organize admin fields, visual choices, and tabs inside Repeaters. |
| `typerocket-v7-frontend-forms` | Build public forms with backend validation, spam protection, and a place for submissions to go. |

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
