#!/usr/bin/env node
/**
 * OpenClaw Skill Scanner
 * 扫描技能目录并生成技能注册表
 */

const fs = require('fs');
const path = require('path');

// 技能扫描路径
const SKILL_PATHS = [
  '/Users/lvze/work/openclaw/skills',
  '/Users/lvze/work/skills/skills',
  '/Users/lvze/work/custom_skills'
];

// 输出文件
const SKILL_DIR = path.dirname(__dirname);
const OUTPUT_FILE = path.join(SKILL_DIR, 'registry.json');

function parseSkillMd(content, filePath) {
  const skill = {
    path: path.dirname(filePath),
    name: null,
    description: null,
    metadata: {}
  };

  // 解析 frontmatter
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (frontmatterMatch) {
    const frontmatter = frontmatterMatch[1];
    
    // 解析 name
    const nameMatch = frontmatter.match(/^name:\s*(.+)$/m);
    if (nameMatch) skill.name = nameMatch[1].trim();
    
    // 解析 description
    const descMatch = frontmatter.match(/^description:\s*(.+)$/m);
    if (descMatch) skill.description = descMatch[1].trim();
  }

  return skill;
}

function scanSkills() {
  const skills = [];
  const seenNames = new Set();

  for (const basePath of SKILL_PATHS) {
    if (!fs.existsSync(basePath)) {
      console.log(`跳过不存在的路径: ${basePath}`);
      continue;
    }

    // 读取目录下的所有子目录
    const entries = fs.readdirSync(basePath, { withFileTypes: true });
    
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const skillDir = path.join(basePath, entry.name);
        const skillMdPath = path.join(skillDir, 'SKILL.md');
        
        if (fs.existsSync(skillMdPath)) {
          try {
            const content = fs.readFileSync(skillMdPath, 'utf-8');
            const skill = parseSkillMd(content, skillMdPath);
            
            if (skill.name && !seenNames.has(skill.name)) {
              seenNames.add(skill.name);
              skills.push(skill);
              console.log(`✅ 发现技能: ${skill.name}`);
            }
          } catch (err) {
            console.error(`❌ 读取失败 ${skillMdPath}:`, err.message);
          }
        }
      }
    }
  }

  return skills;
}

function generateRegistry(skills) {
  const registry = {
    generatedAt: new Date().toISOString(),
    total: skills.length,
    skills: {}
  };

  for (const skill of skills) {
    registry.skills[skill.name] = {
      path: skill.path,
      description: skill.description
    };
  }

  return registry;
}

function main() {
  console.log('🔍 开始扫描技能...\n');
  
  const skills = scanSkills();
  const registry = generateRegistry(skills);
  
  // 写入注册表
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(registry, null, 2));
  
  console.log(`\n✅ 扫描完成!`);
  console.log(`📊 共发现 ${skills.length} 个技能`);
  console.log(`💾 已保存到: ${OUTPUT_FILE}`);
  
  // 输出生成的技能列表
  console.log('\n📋 技能列表:');
  for (const name of Object.keys(registry.skills).sort()) {
    console.log(`  - ${name}`);
  }
}

main();
