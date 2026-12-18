# Cursor and Claude Code names in other tools

Some C-Suite skills name tools from Cursor (the pstack skills) or Claude Code (the rest). In any other tool, such as Codex or Gemini CLI, read this file once per session, then map each name in a skill to the tool your session offers for the same job. When your session has no such tool, use the fallback, and say once in your reply which step you adapted.

## Tools

| Name in a skill | What it does | Fallback |
| --- | --- | --- |
| `Task`, `Agent`, "spawn a subagent" | Starts a separate agent with its own context and a written brief. | Do the work yourself in order, one brief at a time, and keep each brief's result separate in your notes. For parallel candidates (`arena`), make them one after another. |
| `readonly: true`, `subagent_type: "Explore"` | That agent only reads. | Tell the agent not to edit files and check `git status` when it finishes. Doing the work yourself, make no edits in that step. |
| `subagent_type`, `generalPurpose`, `general-purpose` | Picks the agent type. | Use your tool's default agent. |
| `environment: "cloud"`, `isolation: "worktree"` | Gives the agent its own checkout. | Make a worktree with `git worktree add` and point the agent, or yourself, at it. |
| `run_in_background`, `resume`, `file_attachments` | Background runs, continuing an agent, attaching files. | Leave out what your tool lacks. List file paths in the brief. |
| `AskQuestion`, `AskUserQuestion` | Asks the user a multiple-choice question. | Ask in plain text, with the options as a numbered list. |
| A todolist, `TodoWrite` | Tracks the steps of a skill. | Use your tool's plan or todo tool if it has one. Otherwise keep the list in your reply and update it at each phase. |
| `Read`, `Grep`, `Glob`, `Bash` | Read files, search, run commands. | Use your tool's file and shell tools, or `rg` in the shell. |
| Running another skill (`/name`, "the **name** skill") | Follows that skill's steps. | Read the linked `SKILL.md`, or `../<name>/SKILL.md` next to this skill's folder, and follow it. When you tell the user to run it, use your tool's way of calling a skill by name. |

## Models

A skill may name a model, such as `claude-opus-5-5-high` or `gemini-4-neon-xhigh`, or a role line in `~/.cursor/rules/pstack-models.mdc`. Use that model only if your tool can start an agent on it. Otherwise run on the session model and say so. Where a skill wants a judge from another vendor and you cannot pick one, skip that check and say so.

## Paths

| Name in a skill | In your tool |
| --- | --- |
| `CLAUDE.md`, `.cursor/rules/*.mdc`, always-applied rules | The instruction file your tool reads, such as `AGENTS.md` or `GEMINI.md`. Read whichever of these the repository has. |
| `.claude/skills/`, `.cursor/skills/` | Your tool's skills folder, such as `.agents/skills/` or `.gemini/skills/`. |
| `${CLAUDE_SKILL_DIR}` | The folder that holds the skill's `SKILL.md`. |
| Session transcripts under `~/.claude/projects/` or `~/.cursor/projects/` | Your tool's own transcript folder, if it keeps one. If you cannot find it, work from the conversation in front of you and say so. |

## Tool-only features

Cursor Automations, Bugbot, Cursor cloud agents and Claude Code plugins exist only in those tools. When a step needs one, put one line in your reply, `Skipped here: <step>. <reason>.`, then go on. When a step names a forge command such as `gh pr create`, run it.
