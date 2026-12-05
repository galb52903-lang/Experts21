# Exports

Standalone versions of team agents, packaged as skills you can upload to your Claude account (**Customize > Skills**).

| File | Agent | Contents |
|---|---|---|
| `rosa-real-estate-advisor.zip` | Rosa, Site Selection & Commercial Real Estate Advisor (`site-selection-advisor`) | SKILL.md (persona + instructions), 5 method guides, knowledge folder, 7 research files |

The unzipped folder next to each zip shows exactly what is inside.

## Upload
1. Download the `.zip` from this folder.
2. In Claude, go to **Customize > Skills** and upload it. The skill folder sits at the root of the zip, as required.
3. Ask a question such as "Rosa, should we sign this lease?" and attach or paste the lease. Claude loads the skill when the question matches its description.

## What's different from the team version
- There is no team. Hand-offs become "ask this kind of professional" notes.
- Knowledge = the files bundled in `knowledge/` **plus any document you upload or paste in the chat**.
- The package is a snapshot. Documents added later to `knowledge/site-selection-advisor/`, or changes to `docs/`, are not included until you rebuild and re-upload.

## Rebuild after changes
Run from the repository root:

```bash
python3 exports/build_skill_export.py site-selection-advisor --export-name rosa-real-estate-advisor
```

Any agent can be exported the same way, for example `python3 exports/build_skill_export.py fpa-lead --export-name ana-fpa-lead`. The script follows the claude.ai upload rules: one SKILL.md, frontmatter with only `name` and `description`, a description of at most 1,024 characters, and no angle brackets.
