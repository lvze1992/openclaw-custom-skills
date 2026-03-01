#!/bin/bash
# SearXNG Search Script

SEARXNG_URL="${SEARXNG_URL:-http://localhost:8080}"
QUERY=""
LANGUAGE="zh-CN"
CATEGORY="general"

# 解析参数
while [[ $# -gt 0 ]]; do
  case $1 in
    --lang=*)
      LANGUAGE="${1#*=}"
      shift
      ;;
    --category=*)
      CATEGORY="${1#*=}"
      shift
      ;;
    *)
      QUERY="$1"
      shift
      ;;
  esac
done

if [ -z "$QUERY" ]; then
  echo "错误: 请提供搜索关键词"
  echo "用法: search <关键词> [--lang=语言] [--category=分类]"
  exit 1
fi

# URL 编码函数
urlencode() {
  local string="$1"
  local strlen=${#string}
  local encoded=""
  local pos c o

  for (( pos=0 ; pos<strlen ; pos++ )); do
    c=${string:$pos:1}
    case "$c" in
      [-_.~a-zA-Z0-9]) encoded+="$c" ;;
      *) printf -v o '%%%02x' "'$c"; encoded+="$o" ;;
    esac
  done
  echo "$encoded"
}

ENCODED_QUERY=$(urlencode "$QUERY")

# 构建 URL
URL="${SEARXNG_URL}/search?q=${ENCODED_QUERY}&format=json&language=${LANGUAGE}&categories=${CATEGORY}"

echo "🔍 搜索: $QUERY"
echo "URL: $URL"
echo ""

# 执行请求
RESPONSE=$(curl -s -w "\n%{http_code}" "$URL" 2>/dev/null)
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | sed '$d')

if [ "$HTTP_CODE" != "200" ]; then
  echo "❌ 搜索失败 (HTTP $HTTP_CODE)"
  echo "响应: $BODY"
  exit 1
fi

# 解析并显示结果
echo "$BODY" | python3 -c "
import json
import sys

try:
    data = json.load(sys.stdin)
    results = data.get('results', [])
    
    if not results:
        print('没有找到结果')
        sys.exit(0)
    
    print(f'📊 找到 {len(results)} 个结果：\n')
    
    for i, result in enumerate(results[:10], 1):
        title = result.get('title', '无标题')
        url = result.get('url', '')
        content = result.get('content', '')
        
        print(f'{i}. {title}')
        print(f'   🔗 {url}')
        if content:
            # 截断过长内容
            if len(content) > 200:
                content = content[:200] + '...'
            print(f'   📝 {content}')
        print()
        
except json.JSONDecodeError as e:
    print(f'解析 JSON 失败: {e}')
    print('原始响应:')
    print(sys.stdin.read())
except Exception as e:
    print(f'错误: {e}')
"
