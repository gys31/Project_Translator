# 实时语音翻译为英语

在浏览器里说话，自动识别并翻译成英语，适合练习口语、会议记录或即时沟通。

## 功能

- **语音识别**：用麦克风说话，实时转成文字（基于浏览器 Web Speech API）
- **自动翻译**：识别出的文字自动翻译为英语（MyMemory 免费 API）
- **双语展示**：左侧显示原始识别结果，右侧显示英语翻译

## 使用步骤

### 1. 运行项目

用本地服务器打开页面（直接双击 `index.html` 可能无法使用麦克风，建议用下面方式之一）：

**方式 A：用 Python 起一个简单服务器**

```bash
cd /Users/gys31/speech-translator-app

# Python 3
python3 -m http.server 8080
```

然后在浏览器打开：**http://localhost:8080**

**方式 B：用 Node.js（若已安装）**

```bash
npx serve .
```

按终端提示的地址打开（一般是 http://localhost:3000）。

### 2. 允许麦克风

第一次点击「开始聆听」时，浏览器会请求麦克风权限，选择**允许**。

### 3. 开始说话

- 点击 **开始聆听**，对着麦克风说中文（或当前设置的语言）
- 说完一段话后，左侧会出现识别文字，右侧会出现对应英文翻译
- 点击 **停止** 结束聆听

## 浏览器支持

- **推荐**：Chrome、Edge（桌面版）
- 语音识别依赖 Web Speech API，Safari / Firefox 支持有限，建议用 Chrome 或 Edge 测试。

## 可选：修改识别语言

默认按「中文」识别。若要改成其他语言，在 `app.js` 里找到：

```js
recognition.lang = 'zh-CN';
```

改成例如：

- `'en-US'`：英语（美国）
- `'ja-JP'`：日语
- `'ko-KR'`：韩语

保存后刷新页面即可。

## 项目结构

```
speech-translator-app/
├── index.html   # 页面结构
├── styles.css   # 样式
├── app.js       # 语音识别 + 翻译逻辑
└── README.md    # 说明（本文件）
```

## 翻译 API 说明

当前使用 [MyMemory](https://mymemory.translated.net/) 免费接口，无需注册或 API Key，有每日请求限制。若需要更高额度或更稳定，可自行替换为：

- Google Cloud Translation API
- DeepL API
- Azure Translator

在 `app.js` 的 `translateToEnglish()` 中替换为对应接口调用即可。

---

## 公开给别人用（部署到网上）

当前在本地运行只有你自己能访问。要让别人通过链接打开，需要把页面放到公网。

### 推荐：GitHub Pages（免费、带 HTTPS）

1. **把项目放进 GitHub 仓库**
   - 在 [GitHub](https://github.com) 新建一个仓库（例如 `speech-translator`）
   - 把本地的 `index.html`、`styles.css`、`app.js` 上传到仓库（可不用 `run_server.py`）

2. **开启 GitHub Pages**
   - 仓库里点 **Settings → Pages**
   - **Source** 选 **Deploy from a branch**
   - **Branch** 选 `main`，文件夹选 **/ (root)**，保存

3. **等几分钟后**，访问：
   - `https://你的用户名.github.io/speech-translator/`
   - 把这个链接发给别人，他们用浏览器打开即可使用（需允许麦克风、建议用 Chrome/Edge）

说明：语音识别在公网需要 **HTTPS**，GitHub Pages 自带 HTTPS，所以可以直接用。

### 其他方式

- **Netlify / Vercel**：把项目文件夹拖到官网的上传区，会得到一个 `https://xxx.netlify.app` 之类的链接，同样可公开分享。
- **临时分享**：用 [ngrok](https://ngrok.com) 等把本机 8080 端口暴露成一条临时 HTTPS 链接，适合短期给几个人用。
