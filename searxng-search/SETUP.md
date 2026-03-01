# SearXNG 配置修复指南

## 问题
默认情况下 SearXNG 禁止 JSON API 访问，返回 403 Forbidden。

## 解决方案

### 1. 找到 SearXNG 配置文件

通常位于：
- Docker: `/etc/searxng/settings.yml` 或挂载的卷
- 本地安装: `~/.config/searxng/settings.yml` 或 `/etc/searxng/settings.yml`

### 2. 修改 settings.yml

找到或添加以下配置：

```yaml
search:
  formats:
    - html
    - json
```

### 3. 完整的推荐配置

```yaml
# SearXNG 配置文件示例
use_default_settings: true

server:
  bind_address: "0.0.0.0"
  port: 8080
  secret_key: "your-secret-key-here"
  limiter: false  # 禁用限流器，避免 403

search:
  formats:
    - html
    - json
  safesearch: 0
  autocomplete: 'google'

ui:
  static_use_hash: true

# 如果需要允许外部访问
result_proxy:
  url: /

# 搜索引擎配置
engines:
  - name: google
    engine: google
    shortcut: go
    disabled: false
    
  - name: bing
    engine: bing
    shortcut: bi
    disabled: false
    
  - name: baidu
    engine: baidu
    shortcut: bd
    disabled: false
```

### 4. Docker 用户快捷修复

如果你用 Docker 运行 SearXNG：

```bash
# 创建自定义配置文件
cat > ~/searxng-settings.yml << 'EOF'
use_default_settings: true
server:
  limiter: false
search:
  formats:
    - html
    - json
EOF

# 重启容器并挂载配置
docker run -d \
  -p 8080:8080 \
  -v ~/searxng-settings.yml:/etc/searxng/settings.yml \
  --name searxng \
  searxng/searxng:latest
```

### 5. 验证修复

```bash
# 测试 JSON API
curl "http://localhost:8080/search?q=test&format=json"

# 应该返回 JSON 而不是 403
```

### 6. 重新加载 OpenClaw

配置修复后，重启 OpenClaw 让 skill 生效：

```bash
openclaw gateway restart
```

## 测试 Skill

修复后可以用以下方式测试：

```bash
# 命令行测试
/Users/lvze/work/custom_skills/searxng-search/searxng-search.sh "OpenClaw"

# 或者在 OpenClaw 中直接询问
搜索一下 OpenClaw 是什么
```
