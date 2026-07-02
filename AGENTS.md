# Repository Guidelines

## Project Structure & Module Organization

This repository is currently a clean scaffold for the workplace safety assistant. Add application source under `src/`, tests under `tests/`, and static or sample assets under `assets/` as the project grows. Keep documentation such as setup notes, architecture decisions, and runbooks in `docs/`.

Recommended layout:

```text
src/        Application code and domain modules
tests/      Automated tests mirroring src/ structure
assets/     Static files, fixtures, prompts, or sample data
docs/       Contributor and design documentation
```

## Build, Test, and Development Commands

No build system is committed yet. When adding one, document the exact commands here and keep them runnable from the repository root.

Common examples to adopt:

```bash
npm install      # install JavaScript dependencies
npm run dev      # start the local development server
npm test         # run the test suite
npm run lint     # run linting and style checks
```

If the project uses Python instead, prefer `python -m pytest`, `python -m ruff check .`, and a checked-in dependency file such as `requirements.txt` or `pyproject.toml`.

## Coding Style & Naming Conventions

Use clear module boundaries and small files grouped by feature. Prefer descriptive names such as `incidentReportService`, `safetyChecklist`, or `riskAssessment` over abbreviations. Match naming to the language ecosystem: `camelCase` for JavaScript/TypeScript variables and functions, `PascalCase` for components/classes, and `snake_case` for Python modules and functions.

Use automated formatting once tooling is introduced. Avoid committing generated files, local caches, secrets, or environment-specific configuration.

## Testing Guidelines

Add tests with every behavior change. Mirror source paths where possible, for example `src/checklists/validator.ts` with `tests/checklists/validator.test.ts`. Keep tests deterministic and avoid live external services unless explicitly marked as integration tests.

Before opening a pull request, run the full test suite and any lint/format checks documented above.

## Commit & Pull Request Guidelines

This directory is not currently initialized as a Git repository, so no local commit convention exists yet. Use concise, imperative commit messages such as `Add incident report validation` or `Document setup workflow`.

Pull requests should include a short summary, testing performed, linked issue or task when available, and screenshots for UI changes. Call out configuration changes, migrations, or new environment variables explicitly.

## Security & Configuration Tips

Do not commit API keys, private tokens, production data, or `.env` files. Provide safe examples in `.env.example` when configuration is needed. Treat workplace safety data as sensitive: minimize stored personal information and prefer sanitized fixtures in `tests/` and `assets/`.
