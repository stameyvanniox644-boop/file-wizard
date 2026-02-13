# File Wizard 发布检查清单

## 📋 发布前检查

- [x] 代码完成并提交
- [x] README文档完整
- [x] LICENSE文件（MIT）
- [x] package.json配置正确
- [x] CLI工具测试通过
- [x] 赞助页面（SPONSOR.md）准备就绪
- [ ] **GitHub认证配置**
- [ ] **npm账号登录**

---

## 🚀 发布步骤

### Step 1: 配置GitHub认证

#### 选项A: 使用GitHub CLI（推荐）
```bash
# 安装gh
brew install gh

# 登录
gh auth login

# 选择：
# - GitHub.com
# - HTTPS
# - Login with a web browser
```

#### 选项B: 使用Personal Access Token
```bash
# 1. 访问 https://github.com/settings/tokens
# 2. 生成新的token，勾选 repo 权限
# 3. 设置remote（替换YOUR_TOKEN为实际token）

cd /Users/lex/.openclaw/workspace/赚钱项目/file-wizard
git remote set-url origin https://YOUR_TOKEN@github.com/stameyvanniox644-boop/file-wizard.git
```

### Step 2: 推送代码到GitHub
```bash
cd /Users/lex/.openclaw/workspace/赚钱项目/file-wizard

# 确认远程分支
git remote -v

# 推送到GitHub
git push origin main
```

### Step 3: 登录npm
```bash
npm login
# 输入你的npm账号信息（如果还没有账号，先去 https://www.npmjs.com 注册）
```

### Step 4: 发布到npm
```bash
cd /Users/lex/.openclaw/workspace/赚钱项目/file-wizard

# 检查package.json
cat package.json

# 确认name和version正确，然后发布
npm publish
```

### Step 5: 验证发布
```bash
# 验证npm包
npm view file-wizard

# 测试安装
npm install -g file-wizard
file-wizard --help
```

---

## 📢 推广步骤

### HackerNews

1. 访问 https://news.ycombinator.com/newest
2. 点击 "Submit"
3. 填写：
   - Title: `File Wizard: A CLI tool for batch file management`
   - URL: `https://github.com/stameyvanniox644-boop/file-wizard`
   - Text: 粘贴 promo-cn.md 中 HackerNews 版本的内容
4. 在标题前添加 "Show HN:"

**最佳时间**：北京时间 21:00-23:00

### V2EX

1. 访问 https://www.v2ex.com/go/new
2. 选择"分享创造"节点
3. 填写：
   - 标题：`【开源推荐】懒人神器！批量重命名+文件整理，一款CLI工具搞定`
   - 内容：粘贴 promo-cn.md 中技术社区版本

### Reddit

1. **r/programming**: https://www.reddit.com/r/programming/submit
   - Title: `[Tool Release] File Wizard - Batch rename and organize files from CLI`
   - URL: 直接用GitHub链接或自贴内容
   
2. **r/commandline**: https://www.reddit.com/r/commandline/submit
   - Title: `File Wizard: CLI tool for batch file operations`
   
3. **r/node**: https://www.reddit.com/r/node/submit
   - Title: `Open source: File Wizard - file management CLI tool built with Node.js`

---

## 📊 发布后追踪

### 第1天
- [ ] 检查GitHub Stars数量
- [ ] 回复所有评论
- [ ] 记录反馈和bug报告

### 第3天
- [ ] 检查npm下载量（npm view file-wizard）
- [ ] 根据反馈更新README
- [ ] 回复未处理的评论

### 第7天
- [ ] 统计总Stars
- [ ] 总结推广效果
- [ ] 规划后续功能迭代

---

## 🎯 成功指标

- GitHub Stars > 50（第一周）
- npm下载量 > 100（第一周）
- 收到至少3个issue/PR反馈
- 被至少1个技术社区推荐

---

## 💰 变现路径

### 直接收益
1. **GitHub Sponsors** - 代码已添加SPONSOR.md
2. **Buy Me a Coffee** - 可在README添加链接
3. **捐赠按钮** - 可在网站添加

### 间接收益
1. **建立个人品牌** - 技术社区影响力
2. **接外包项目** - 工具开发需求
3. **技术写作** - 在掘金/Medium分享开发经验
4. **课程/教程** - 基于项目开发视频教程

---

## 📝 发布日记模板

### 2026-02-13 发布准备
- [ ] GitHub认证配置完成
- [ ] 代码推送到GitHub
- [ ] npm发布成功
- [ ] HackerNews发布
- [ ] V2EX发布
- [ ] Reddit发布

### 观察记录
- HackerNews: 得分 X, 评论 X 条
- V2EX: 浏览 X, 点赞 X
- Reddit: 得分 X, 评论 X 条
- npm下载: X 次

### 收到反馈
- 功能建议:
- Bug报告:
- 其他:

---

## 🔧 常见问题

### Q: npm publish 失败怎么办？
A: 检查package.json的name是否已被占用。如果file-wizard被占用，可以改成@your-username/file-wizard

### Q: GitHub push 失败？
A: 确认token权限是否包含repo。检查remote URL是否正确。

### Q: 推广时需要注意什么？
A: 
- 不要过度宣传，保持真诚
- 及时回复评论
- 承认不足，欢迎建议
- 避免垃圾信息行为（避免多平台同时大量发布）

---

**准备好了就开始吧！一步步来，有问题随时问我~** 💪
