#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const colors = {
  reset: '\x1b[0m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m'
};

function log(msg, color = 'reset') {
  console.log(`${colors[color]}${msg}${colors.reset}`);
}

function showHelp() {
  log('📦 File Wizard - 批量文件处理工具', 'cyan');
  log('');
  log('用法:', 'yellow');
  log('  file-wizard <command> [options]', 'reset');
  log('');
  log('命令:', 'yellow');
  log('  rename  <pattern> <replacement>  批量重命名文件', 'reset');
  log('  organize [folder]               按类型整理文件夹', 'reset');
  log('  stats   [folder]               显示文件夹统计', 'reset');
  log('  clean   [folder]               清理重复文件', 'reset');
  log('');
  log('示例:', 'yellow');
  log('  file-wizard rename IMG_ DSC_      # 将 IMG_开头的文件改为 DSC_', 'reset');
  log('  file-wizard organize ~/Downloads  # 整理下载文件夹', 'reset');
  log('  file-wizard stats .               # 查看当前目录统计', 'reset');
  log('');
  log('💖 支持项目: https://github.com/SumeLabs/file-wizard', 'cyan');
}

function getFiles(dir) {
  if (!dir) dir = '.';
  try {
    return fs.readdirSync(dir).filter(f => {
      const stat = fs.statSync(path.join(dir, f));
      return stat.isFile();
    });
  } catch (e) {
    log(`❌ 无法访问目录: ${dir}`, 'red');
    process.exit(1);
  }
}

function renameFiles(pattern, replacement, dir = '.') {
  const files = getFiles(dir);
  let renamed = 0;

  log(`\n🔍 查找匹配 "${pattern}" 的文件...`, 'yellow');

  files.forEach(file => {
    if (file.includes(pattern)) {
      const newFile = file.replace(pattern, replacement);
      const oldPath = path.join(dir, file);
      const newPath = path.join(dir, newFile);

      try {
        fs.renameSync(oldPath, newPath);
        log(`  ✓ ${file} → ${newFile}`, 'green');
        renamed++;
      } catch (e) {
        log(`  ✗ 失败: ${file} (${e.message})`, 'red');
      }
    }
  });

  log(`\n✅ 完成！重命名了 ${renamed} 个文件\n`, 'cyan');
}

function organizeFolder(dir = '.') {
  const files = getFiles(dir);
  const extensions = {
    '图片': ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'ico'],
    '文档': ['pdf', 'doc', 'docx', 'txt', 'md', 'rtf'],
    '代码': ['js', 'ts', 'py', 'java', 'cpp', 'c', 'go', 'rs'],
    '视频': ['mp4', 'mkv', 'avi', 'mov', 'wmv', 'flv'],
    '音频': ['mp3', 'wav', 'flac', 'aac', 'ogg'],
    '压缩': ['zip', 'rar', '7z', 'tar', 'gz']
  };

  let moved = 0;

  log(`\n📂 整理文件夹: ${path.resolve(dir)}\n`, 'yellow');

  // 创建分类文件夹
  Object.keys(extensions).forEach(category => {
    const categoryPath = path.join(dir, category);
    if (!fs.existsSync(categoryPath)) {
      fs.mkdirSync(categoryPath);
      log(`  📁 创建文件夹: ${category}`, 'cyan');
    }
  });

  // 移动文件
  files.forEach(file => {
    const ext = path.extname(file).toLowerCase().slice(1);
    let targetCategory = null;

    for (const [category, exts] of Object.entries(extensions)) {
      if (exts.includes(ext)) {
        targetCategory = category;
        break;
      }
    }

    if (targetCategory) {
      const oldPath = path.join(dir, file);
      const newPath = path.join(dir, targetCategory, file);

      try {
        fs.renameSync(oldPath, newPath);
        log(`  ✓ ${file} → ${targetCategory}/`, 'green');
        moved++;
      } catch (e) {
        // 忽略已存在文件
      }
    }
  });

  log(`\n✅ 完成！整理了 ${moved} 个文件\n`, 'cyan');
}

function showStats(dir = '.') {
  const files = getFiles(dir);
  const stats = {
    total: files.length,
    byType: {},
    totalSize: 0
  };

  log(`\n📊 文件夹统计: ${path.resolve(dir)}\n`, 'yellow');

  files.forEach(file => {
    const ext = path.extname(file).toLowerCase() || '(无扩展名)';
    const filePath = path.join(dir, file);
    const size = fs.statSync(filePath).size;

    stats.totalSize += size;
    stats.byType[ext] = (stats.byType[ext] || 0) + 1;
  });

  log(`  总文件数: ${stats.total}`, 'cyan');
  log(`  总大小: ${(stats.totalSize / 1024 / 1024).toFixed(2)} MB`, 'cyan');
  log(`\n  按类型统计:`, 'yellow');

  const sortedTypes = Object.entries(stats.byType)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  sortedTypes.forEach(([ext, count]) => {
    log(`    ${ext}: ${count}`, 'reset');
  });

  log(`\n✅ 完成\n`, 'cyan');
}

// 主逻辑
const args = process.argv.slice(2);
const command = args[0];

if (!command || command === 'help' || command === '--help' || command === '-h') {
  showHelp();
} else if (command === 'rename') {
  const pattern = args[1];
  const replacement = args[2] || '';
  const dir = args[3];

  if (!pattern) {
    log('❌ 请提供搜索模式', 'red');
    log('用法: file-wizard rename <pattern> <replacement> [folder]', 'yellow');
    process.exit(1);
  }

  renameFiles(pattern, replacement, dir);
} else if (command === 'organize') {
  const dir = args[1];
  organizeFolder(dir);
} else if (command === 'stats') {
  const dir = args[1];
  showStats(dir);
} else if (command === 'clean') {
  log('⚠️  重复文件清理功能开发中...', 'yellow');
  log('   敬请期待 v1.1.0 版本\n', 'cyan');
} else {
  log(`❌ 未知命令: ${command}`, 'red');
  log('运行 "file-wizard --help" 查看帮助\n', 'yellow');
}
