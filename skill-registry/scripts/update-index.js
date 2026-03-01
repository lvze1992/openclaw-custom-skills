#!/usr/bin/env node
/**
 * 更新技能索引
 * 生成 SKILLS.md，更新 AGENTS.md 引用
 */

const fs = require('fs');
const path = require('path');

const SKILL_DIR = path.dirname(__dirname);
const REGISTRY_FILE = path.join(SKILL_DIR, 'registry.json');
const SKILLS_MD = path.join(SKILL_DIR, 'SKILLS.md');
const AGENTS_MD = '/Users/lvze/.openclaw/workspace/AGENTS.md';

function loadRegistry() {
  const content = fs.readFileSync(REGISTRY_FILE, 'utf-8');
  return JSON.parse(content);
}

function generateSkillsMarkdown(registry) {
  const categories = {
    '文档处理': [], '开发工具': [], '通讯消息': [],
    '媒体音乐': [], '笔记任务': [], '系统工具': [], '其他': []
  };

  const categoryMap = {
    'pdf': '文档处理', 'docx': '文档处理', 'pptx': '文档处理', 'xlsx': '文档处理',
    'coding-agent': '开发工具', 'github': '开发工具', 'gh-issues': '开发工具', 
    'skill-creator': '开发工具', 'mcp-builder': '开发工具',
    'discord': '通讯消息', 'slack': '通讯消息',
    'imsg': '通讯消息', 'bluebubbles': '通讯消息',
    'spotify-player': '媒体音乐', 'sonoscli': '媒体音乐', 'sag': '媒体音乐',
    'openai-whisper': '媒体音乐', 'songsee': '媒体音乐', 'video-frames': '媒体音乐',
    'apple-notes': '笔记任务', 'bear-notes': '笔记任务', 'obsidian': '笔记任务',
    'notion': '笔记任务', 'things-mac': '笔记任务', 'trello': '笔记任务',
    'weather': '系统工具', 'healthcheck': '系统工具', '1password': '系统工具'
  };

  for (const [name, info] of Object.entries(registry.skills)) {
    const category = categoryMap[name] || '其他';
    categories[category].push({ name, description: info.description });
  }

  let md = `# 🛠️ 可用技能目录\n\n`;
  md += `> 最后更新: ${registry.generatedAt} | 共 **${registry.total}** 个技能\n\n`;

  for (const [category, skills] of Object.entries(categories)) {
    if (skills.length === 0) continue;
    md += `## ${category}\n\n`;
    for (const skill of skills.sort((a, b) => a.name.localeCompare(b.name))) {
      md += `- **${skill.name}** — ${skill.description || '暂无描述'}\n`;
    }
    md += '\n';
  }

  return md;
}

function updateAgentsMd(registry) {
  const skillsSection = `## Skills

查看完整技能列表: \`${SKILLS_MD}\`

**当前共有 ${registry.total} 个技能**

### 使用步骤

1. **查看技能**: 读取上述 SKILLS.md 了解有哪些技能
2. **匹配需求**: 找到与任务匹配的技能
3. **读取文档**: 使用技能前，先读取对应目录的 SKILL.md
4. **执行**: 严格按照 SKILL.md 的指引操作

### 更新技能列表

如需更新（安装了新技能），使用 \`skill-registry\` skill:
- 位置: \`${SKILL_DIR}/SKILL.md\`
`;

  let content = '';
  
  if (fs.existsSync(AGENTS_MD)) {
    content = fs.readFileSync(AGENTS_MD, 'utf-8');
    // 移除旧的 Skills 章节
    const skillSectionStart = content.indexOf('## Skills');
    if (skillSectionStart !== -1) {
      content = content.substring(0, skillSectionStart).trim();
    }
    // 移除旧的技能目录（如果有）
    const oldSectionStart = content.indexOf('# 🛠️ 可用技能目录');
    if (oldSectionStart !== -1) {
      content = content.substring(0, oldSectionStart).trim();
    }
  }

  content += '\n\n' + skillsSection;
  fs.writeFileSync(AGENTS_MD, content);
}

function main() {
  console.log('📝 更新技能索引...\n');
  
  const registry = loadRegistry();
  const skillsMd = generateSkillsMarkdown(registry);
  
  // 写入 SKILLS.md
  fs.writeFileSync(SKILLS_MD, skillsMd);
  console.log(`✅ 生成 SKILLS.md (${registry.total} 个技能)`);
  
  // 更新 AGENTS.md
  updateAgentsMd(registry);
  console.log(`✅ 更新 AGENTS.md`);
  
  console.log(`\n💾 文件位置:`);
  console.log(`   - ${SKILLS_MD}`);
  console.log(`   - ${AGENTS_MD}`);
}

main();
