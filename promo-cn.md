# File Wizard - 中文推广文案

## 📝 标题选项

1. 【开源推荐】懒人神器！批量重命名+文件整理，一款CLI工具搞定
2. 刚上线：File Wizard - 一个让文件管理变得轻松的命令行工具
3. 终于不用手动整理文件了！这个CLI工具解放你的双手
4. File Wizard v1.0 发布 - 专为开发者设计的文件管理工具

## 🎯 推广内容

### 版本一：技术社区（V2EX、掘金、稀土掘金）

---

**标题：【开源推荐】懒人神器！批量重命名+文件整理，一款CLI工具搞定**

**正文：**

大家好，刚开源了一个文件管理CLI工具 - File Wizard，分享给大家~

## 为什么做这个工具？

日常开发中，经常遇到这些场景：
- 下载一堆文件需要批量重命名（图片、文档等）
- 混乱的文件夹需要按类型整理
- 需要快速统计文件夹内容

虽然有GUI工具，但作为开发者，用命令行更快、更灵活，还能集成到脚本里。

## File Wizard 能做什么？

### 🔄 批量重命名
```bash
# 添加前缀
file-wizard rename --prefix "photo_" *.jpg

# 替换文本
file-wizard rename --replace "old" "new" *.txt

# 按顺序编号
file-wizard rename --sequence --start 1 --pad 3 *.png
```

### 📂 整理文件夹
```bash
# 按文件类型自动分类
file-wizard organize ./Downloads

# 自定义分类规则
file-wizard organize ./work --rules images=jpg,png videos=mp4,mov
```

### 📊 文件夹统计
```bash
file-wizard stats ./projects
# 输出每个文件类型的数量和大小
```

## 技术栈

- Node.js (无需依赖，开箱即用)
- MIT开源协议
- 支持macOS、Linux、Windows

## 安装

```bash
npm install -g file-wizard
```

## 开源地址

🔗 **GitHub**: https://github.com/stameyvanniox644-boop/file-wizard

如果觉得有用，欢迎 Star ⭐ 和支持！

---

### 版本二：HackerNews（英文）

---

**Title: File Wizard: A CLI tool for batch file management**

**Text:**

I just released File Wizard, a command-line tool for managing files efficiently.

**Features:**
- Batch rename files (prefix, suffix, replace, sequence numbering)
- Organize folders by file type with custom rules
- Get folder statistics (file count, size, type breakdown)

**Why I built it:**
As a developer, I frequently need to clean up Downloads folders or prepare files for projects. GUI tools are fine, but CLI is faster for batch operations and easier to automate.

**Usage examples:**

```bash
# Add prefix to all images
file-wizard rename --prefix "vacation_" *.jpg

# Organize Downloads folder
file-wizard organize ~/Downloads

# Check folder stats
file-wizard stats ./my-project
```

**Install:**
```bash
npm install -g file-wizard
```

**GitHub:** https://github.com/stameyvanniox644-boop/file-wizard

MIT licensed. Feedback welcome!

---

### 版本三：Reddit (r/programming, r/commandline)

---

**Title: [Tool Release] File Wizard - Batch rename and organize files from CLI**

**Text:**

Hey /r/programming,

I've been working on a simple CLI tool to handle file management tasks that I do repeatedly:

1. **Batch Rename** - Add prefix/suffix, replace text, sequential numbering
2. **Organize** - Sort files into folders by type
3. **Stats** - Get quick overview of folder contents

**Example:**

```bash
# Rename all screenshots
file-wizard rename --prefix "screenshot_" --replace " " "_" *.png

# Clean up Downloads folder
file-wizard organize ~/Downloads

# What's in this folder?
file-wizard stats .
```

Built with Node.js, zero dependencies, MIT licensed.

**GitHub:** https://github.com/stameyvanniox644-boop/file-wizard

Happy to answer questions or take feature requests!

---

## 🚀 发布计划

### 社区发布顺序
1. **HackerNews** - Show HN (北京时间晚上8-10点最佳)
2. **V2EX** - 分享创造版块
3. **Reddit** - r/programming, r/commandline, r/node
4. **掘金** - 前端/开发工具分类
5. **Product Hunt** - 待准备演示视频/截图

### 发布时间建议

**HackerNews:**
- 最好时间：北京时间 21:00-23:00（美国西部时间 5:00-7:00 AM）
- 周中效果较好（周二-周四）

**V2EX:**
- 工作日白天较好，避开周末

**Reddit:**
- r/programming: 美国时间上午较好
- r/node: 全天皆可

### 发布后跟进

1. **及时回复评论**
2. **记录反馈**
3. **根据需求迭代**
4. **持续更新README**

---

## 📊 数据跟踪

需要追踪的指标：
- GitHub Stars 数量
- npm 下载量（发布一周后）
- 各平台评论数
- Issue反馈数量
