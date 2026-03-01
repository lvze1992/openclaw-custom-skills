---
name: skill-registry
description: Scan skill directories and update the skill index. Use when user asks to update skills, refresh skill list, scan for new skills, or add newly installed skills to the index.
---

# Skill Registry Manager

Scan skill directories and update skill indexes.

## When to Use

- User says "update skills", "refresh skill list", "scan skills"
- New skills are installed and need to be indexed
- Skill index is outdated

## Quick Start

Run:

```bash
cd /Users/lvze/work/custom_skills/skill-registry
node scripts/scan-skills.js
node scripts/update-index.js
```

## File Structure

```
skill-registry/
├── SKILL.md              # This file
├── SKILLS.md             # Generated skill catalog (read this to see skills)
├── registry.json         # Generated machine-readable registry
└── scripts/
    ├── scan-skills.js    # Scan directories
    └── update-index.js   # Update SKILLS.md and AGENTS.md
```

## Outputs

| File | Location | Purpose |
|------|----------|---------|
| SKILLS.md | `skill-registry/SKILLS.md` | Human-readable skill catalog |
| registry.json | `skill-registry/registry.json` | Machine-readable registry |
| AGENTS.md | `workspace/AGENTS.md` | Updated with skill reference |
