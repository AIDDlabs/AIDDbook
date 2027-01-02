# AIDDbase

> AIDDbase gives your project the documents that people and AI agents need to work together. It is only Markdown: no scripts, no skills, and no dependencies.

Agents forget your decisions, and you repeat them in each session. With these documents, the agent knows what the project is, what it must not do, and what comes next.

**En español:** copia el prompt de abajo y dáselo a tu agente. Te enseñará un plan, no tocará nada hasta que lo apruebes y escribirá los documentos en tu idioma.

## Start

Open your project with your agent, new or existing, and give it this prompt:

```text
Document this project with AIDD. Follow https://raw.githubusercontent.com/AIDDlabs/AIDDbase/main/README.md
```

1. The agent reads your project, and shows you a plan.
2. You approve the plan, or change it. Before that, the agent changes nothing.
3. The agent writes the documents, with the data of your project and in your language.

**No project yet?** Select **Use this template** on GitHub, open the new repository with your agent, and give it the same prompt.

**Your agent cannot open links?** Download the ZIP of this repository, and put its folder in your project with the name `aiddbase`. Then use this prompt: `Document this project with AIDD. Follow aiddbase/README.md`

## Select how much you document

The agent proposes the smallest profile that is sufficient. Each one contains the one before it:

| Profile | Documents | For example |
|---|---|---|
| **Lite** | README, AGENTS, and STATUS | A small tool, an event, or the work of a team |
| **Standard** | Also ROADMAP and `specs/` | An application that grows, a course, or a campaign |
| **Full** | Also CHANGELOG, FINDINGS, MANUAL, and `docs/` | A product with users and releases |

| Document | It answers |
|---|---|
| `README.md` | What is this, and how do I use it? |
| `AGENTS.md` | What must an agent know and respect? |
| `STATUS.md` | Who does what now, and what waits for a decision? |
| `ROADMAP.md` | Which goals do we want to meet? |
| `specs/` | What did we agree for a large change? |
| `CHANGELOG.md` | What changed for the users? |
| `FINDINGS.md` | What is broken, or can fail? |
| `MANUAL.md` | How does a user do each task? |
| `docs/product/features/` | How does each feature behave? |

See complete examples: [Lite](https://github.com/AIDDlabs/AIDDbook/tree/main/examples/AstroNight), [Standard](https://github.com/AIDDlabs/AIDDbook/tree/main/examples/AstroClub), and [Full](https://github.com/AIDDlabs/AIDDbook/tree/main/examples/AstroBookings).

## Work with it

Use your agent as always. To continue the work, tell it: `Read STATUS.md, and do the next task.`

**Did something fail, or can it be better?** [Open an issue](https://github.com/AIDDlabs/AIDDbook/issues/new). One sentence is sufficient, in English or in Spanish. Your agent can write it for you.

You can use these files in any project, also a commercial one, with no notice. To learn the method, go to [AIDDbook](https://github.com/AIDDlabs/AIDDbook).

## Instructions for the agent

Do these steps when a user asks you to document a project with AIDD. You need no other document, script, or tool.

### 1. Read

- Read the code and the documents of the project. Do not change a file yet.
- Get the templates: they are the other files of this repository. If they are not in the project, read each one from `https://raw.githubusercontent.com/AIDDlabs/AIDDbase/main/`, with the path of the table above. The other two are `specs/id.slug.spec.md` and `docs/product/features/id.slug.feature`.

### 2. Propose

Show one plan in one message, and wait for the approval. Ask only what the files do not tell. The plan contains:

- **Profile:** the smallest one that is sufficient, with the reason. If the project already has documents of a higher profile, propose that one.
- **Language:** the language of the documents that exist, or the language of the user.
- **Documents:** for each one of the profile, tell if you add it, complete it, or keep it, and what is missing. Keep the other documents of the project.
- **Features:** the list that you found in the project. In a new project, ask for the objective, the users, and the first goal.
- **Claude:** if the project has a `CLAUDE.md`, connect it to `AGENTS.md`. If not, do not create it.

### 3. Write

- Write README, AGENTS, and STATUS first, and then the others. Use data of the project, and never invent it. Ask, or omit the line.
- Do not overwrite a document that exists. Keep its content and its IDs, and add what is missing.
- If the README of the project is this file, replace all of it with the [template](#template-of-readmemd).
- Replace each `{text-in-braces}`. Follow the comments `<!-- -->`, and then delete them.
- A mark at the end of a line, such as `<!-- Standard, Full -->` or `<!-- Software -->`, tells where the line applies. Delete the lines that do not apply, and all the marks.
- Add CHANGELOG, FINDINGS, and MANUAL only when they have something to tell. Copy the models of a Spec and of a Feature for each one that you write, and keep the models.
- Write short sentences, one idea in each line, and each fact in only one place. Link only files that exist.

### 4. Check

- No braces, comments, or marks of the templates stay, except in the two models. All the links work.
- No document of a higher profile stays, if it came from AIDDbase. Delete also the folder `aiddbase`, if the user added it.
- Tell the user what you wrote, what you could not find, and the first task of STATUS.
- If a step was not clear, failed, or can be better, show the user a short issue for https://github.com/AIDDlabs/AIDDbook/issues/new. Open it only if the user approves, and include no data of the project.

### Change the profile later

- Get the approval of the user, and change the profile in AGENTS. Add the templates that are missing, and the lines with the mark of the new profile.
- From Lite to Standard, the goal in the note of NEXT of STATUS becomes the first goal of ROADMAP.
- From Standard to Full, the open problems in NEXT of STATUS go to FINDINGS.
- To a lower profile, give the content of each document a place before you delete it.

## Template of README.md

````markdown
# {project-name}

> {project-name} helps {users} to {main-task}.

**Status:** {alpha-production-or-maintenance}. See [what we do now](STATUS.md). <!-- Lite -->
**Status:** {alpha-production-or-maintenance}. See [where we are going](ROADMAP.md). <!-- Standard -->
**Status:** {alpha-production-or-maintenance}. See [where we are going](ROADMAP.md) and what is new in `CHANGELOG.md`. <!-- Full -->

## Use it

<!-- For the people who use the product. Speak to them as "you". Do not write here how to develop it. -->
<!-- Add this section with the first version that a person can use. Until then, omit it, and tell in the line Status, below the title of this file, that the product is not ready to use. -->
<!-- Omit it also if the project gives nothing that a person can use, such as the coordination of a team. -->

### Getting started

1. {open-or-install-the-product}
2. {first-useful-action}
3. Check that {expected-result}.

### Learn more

<!-- Write one task in each item, in the words of the user. Do not repeat the rules of the Features. In Full, if users do several tasks, move them to MANUAL.md, and keep one line that invites to read it, with the link. -->

- **{user-task}:** {steps-and-result}

## Develop it

<!-- For the people who change the product. The instructions for agents are in AGENTS.md: do not repeat them here. -->
<!-- In a project without software, the name of this section is Work on it, and Set it up tells how to get access and start to help. -->

### Set it up

1. Install {prerequisites}. <!-- Software -->
2. Run `{install-command}`. <!-- Software -->
3. Run `{start-command}`. <!-- Software -->
1. Get access to {shared-folder-or-tool}. <!-- No software -->
4. Check that {expected-result}.

### Useful documents

<!-- Link only the documents that help a person. Delete the others. -->

- [STATUS](STATUS.md): who does what now, people and agents. If your name is in QUESTION, the work waits for you.
- [AGENTS](AGENTS.md): the [product](AGENTS.md#product), the [technology](AGENTS.md#programming), and [how we make a change](AGENTS.md#process). <!-- Software -->
- [AGENTS](AGENTS.md): the [product](AGENTS.md#product), and [how we make a change](AGENTS.md#process). <!-- No software -->

---

<!-- Delete the license if the project has no LICENSE file. -->

Made by [{author}]({author-link}) · [{license} license](LICENSE)
````
