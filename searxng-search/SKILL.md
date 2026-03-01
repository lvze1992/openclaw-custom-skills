---
name: searxng-search
description: Use this skill whenever the user wants to search the web using a local SearXNG instance. This includes general web searches, image searches, news searches, and any other search-related tasks. If the user mentions searching, finding information online, or web search, use this skill.
---

# SearXNG Search Skill

## Overview

This skill provides web search capabilities using a local SearXNG instance.

## Prerequisites

1. SearXNG must be running locally (default: http://localhost:8080)
2. settings.yml must have JSON format enabled

## Usage

### Search Web Content

```bash
/Users/lvze/work/custom_skills/searxng-search/searxng-search.sh "search query"
```

### Parameters

- `query` (required): Search keywords
- `language`: Language code (default: zh-CN)
- `category`: Search category - general, images, news (default: general)

## Troubleshooting

If search returns errors or empty results:

1. Check if SearXNG is running:
   ```bash
   curl http://localhost:8080
   ```

2. Verify JSON format is enabled in settings.yml:
   ```yaml
   search:
     formats: [json]
   ```

See SETUP.md for complete configuration instructions.
