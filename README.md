# Perlite for Obsidian

Work through tasks across your notes in a list, on a board, or on a calendar.
Perlite reads the [Obsidian Tasks](https://publish.obsidian.md/tasks/) Markdown
format and saves changes directly to the source notes.

**Pre-release.** The automated tests cover the parser and editing logic.
Use a scratch vault for the [in-app verification checklist](TESTING.md)
before trying the plugin on important notes.

## Try it

1. Build the plugin and enable it in a scratch vault using [the setup guide](TESTING.md).
2. Add `- [ ] Book train tickets #task` to a note. For checkboxes without a tag,
   turn off **Global filter** in the plugin settings.
3. Run **Perlite: Open task list** from the command palette. Use the lenses
   sidebar to find the note, then select the task to inspect it in the Task sidebar.
4. Open the source note with **Enter**, or complete the task with **C** and
   check the change in Markdown. Use **Perlite: New task** to capture another.

The plugin and the [native app](https://github.com/Perlite-app/perlite-app)
can work on the same notes. Custom smart lists are separate. The plugin
saves its lists in `.perlite/smart-lists.json` in your vault. The iOS app
keeps its own lists on the device.

## Why a shared conformance corpus

The [conformance submodule](https://github.com/Perlite-app/perlite-conformance)
provides the same fixtures for the TypeScript and Swift parsers. See
`conformance/SCHEMA.md` for the fixture format and `conformance/REPORT.md`
for how to compare the two implementations.

## Development

```sh
git clone https://github.com/Perlite-app/perlite-obsidian.git
cd perlite-obsidian
git submodule update --init

npm ci
./Scripts/test.sh   # typecheck + full test suite, including the conformance corpus
npm run build       # production main.js
npm run dev         # esbuild watch mode
```

The plugin currently runs all fixture categories. Any exceptions must be
documented in `conformance-skips.json`.

GPL-3.0 licensed — see `LICENSE`. (`conformance/`, consumed as a submodule, is a
separate, MIT-licensed repo.)
