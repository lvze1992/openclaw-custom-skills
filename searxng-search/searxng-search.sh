#!/bin/bash
# SearXNG Web Search for OpenClaw
# Usage: searxng-search.sh "搜索关键词"

SEARXNG_URL="${SEARXNG_URL:-http://localhost:8080}"
QUERY="$1"

if [ -z "$QUERY" ]; then
  echo "用法: $0 <搜索关键词>"
  exit 1
fi

# URL 编码
urlencode() {
  python3 -c "import urllib.parse; print(urllib.parse.quote('$1'))"
}

ENCODED=$(urlencode "$QUERY")
URL="${SEARXNG_URL}/search?q=${ENCODED}&format=json&language=zh-CN"

# 执行搜索并格式化输出
curl -s "$URL" | python3 -c "
import json
import sys

try:
    data = json.load(sys.stdin)
    results = data.get('results', [])
    
    if not results:
        print('未找到结果')
        sys.exit(0)
    
    for r in results[:5]:
        print(f\"标题: {r.get('title', 'N/A')}\")
        print(f\"链接: {r.get('url', 'N/A')}\")
        print(f\"摘要: {r.get('content', 'N/A')[:150]}...\")
        print()
except Exception as e:
    print(f'错误: {e}')
    print('请检查 SearXNG 是否正常运行，以及 settings.yml 是否启用了 json 格式')
"
