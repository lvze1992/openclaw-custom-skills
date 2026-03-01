# SearXNG Search Skill

通过 HTTP API 调用 SearXNG 进行网络搜索。

## 配置

在 `~/.openclaw/openclaw.json` 中添加：

```json
{
  "env": {
    "SEARXNG_URL": "http://localhost:8080"
  }
}
```

## 使用

```bash
# 基础搜索
@search 什么是OpenClaw

# 指定语言
@search --lang=zh-CN OpenClaw教程

# 指定分类
@search --category=news AI新闻
```

## 注意

如果 SearXNG 返回 403，需要在 SearXNG 的 `settings.yml` 中添加：

```yaml
search:
  formats:
    - html
    - json
```
