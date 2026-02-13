# 📦 File Wizard

> 一个强大的批量文件处理CLI工具 - 让文件管理变得简单！

![npm](https://img.shields.io/npm/v/file-wizard)
![license](https://img.shields.io/npm/l/file-wizard)
![size](https://img.shields.io/bundlephobia/min/file-wizard)

## ✨ 特性

- 🔤 **批量重命名** - 一键重命名多个文件
- 📁 **自动整理** - 按类型自动分类文件
- 📊 **文件统计** - 快速查看文件夹概览
- 🚀 **超快速度** - 纯Node.js实现，秒级处理
- 💚 **开源免费** - MIT许可，自由使用

## 🚀 快速开始

### 安装

```bash
npm install -g file-wizard
```

或者直接运行：

```bash
npx file-wizard --help
```

### 使用示例

#### 批量重命名

```bash
# 将所有 IMG_ 开头的文件改为 DSC_
file-wizard rename IMG_ DSC_

# 重命名特定文件夹中的文件
file-wizard rename old_ new_ ~/Pictures

# 移除文件名中的特定文本
file-wizard rename "_副本" "" ~/Downloads
```

#### 整理文件夹

```bash
# 整理下载文件夹
file-wizard organize ~/Downloads

# 整理当前目录
file-wizard organize .
```

整理后，文件会自动分类到：
- 📁 图片/
- 📁 文档/
- 📁 代码/
- 📁 视频/
- 📁 音频/
- 📁 压缩/

#### 查看文件夹统计

```bash
# 查看当前目录统计
file-wizard stats .

# 查看指定目录
file-wizard stats ~/Documents
```

输出示例：
```
📊 文件夹统计: /Users/lex/Documents

  总文件数: 42
  总大小: 125.67 MB

  按类型统计:
    .pdf: 12
    .docx: 8
    .jpg: 6
    .png: 5
    ...
```

## 💡 使用场景

### 摄影师

```bash
# 整理RAW文件
file-wizard organize ~/Pictures/RAW

# 重命名照片批次
file-wizard rename "DSC" "20240101" ~/Pictures/Import
```

### 开发者

```bash
# 整理下载的资源
file-wizard organize ~/Downloads

# 重命名代码文件
file-wizard rename "temp_" "" ~/Projects
```

### 内容创作者

```bash
# 整理素材文件
file-wizard organize ~/Media

# 统计素材使用情况
file-wizard stats ~/Media/Videos
```

## 🛠️ 开发

```bash
# 克隆仓库
git clone https://github.com/stameyvanniox644-boop/file-wizard.git
cd file-wizard

# 安装依赖
npm install

# 运行
npm start
```

## 📝 路线图

- [ ] 文件去重功能
- [ ] 批量图片格式转换
- [ ] 正则表达式支持
- [ ] 配置文件支持
- [ ] 图形界面版本

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 💖 支持

如果这个工具对你有帮助，请：
- ⭐ 给个 Star
- 💰 [赞助项目](https://github.com/sponsors/stameyvanniox644-boop)
- 🔗 分享给朋友

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

---

**Made with ❤️ by [stameyvanniox644](https://github.com/stameyvanniox644-boop)**
