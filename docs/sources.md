# 内容与素材来源记录

本文件记录网站公开内容的来源、制作方式和许可状态，便于后续核验、署名、替换或删除。没有找到可靠记录的项目会明确标为“待补录”，不会据此推定素材可以自由使用。

## 1. 使用原则

- 记录正文、文化拓展、翻译、音频、图片和其他外部资料。
- 至少保留：页面、素材类型、作者或提供者、原始网址或书目信息、许可、获取或生成日期。
- “网上公开可见”不等于“可以任意复制”；“非商业个人学习”说明也不自动替代授权。
- 无法确认来源或许可的素材，应补证、替换或移除。
- 权利人提出异议时，及时定位对应页面和文件，保留处理记录。

## 2. 教材正文

80 篇教材正文主要选自以下版本。

- 书名：《阅读法国80篇》
- 编著者：德尼·C. 梅耶尔（Denis C. Meyer）
- 编译者、出版社与出版年份：刘常津，上海译文出版社，2019 年
- 网站用途：法语阅读、听力和文化学习
- 许可状态：相关版权归原作者及出版机构所有。网站维护者于 2026 年 12 月 3 日确认新增 41 篇的正文、中文译文和朗读音频可在本站发布。此记录仅涉及本批发布。
- 录入时间：2026 年 7 月、12 月

首批录入篇目见下方。12 月新增篇目按 `data/site.json` 中的工业、教育、工作（12 篇），语言、媒体、文化（16 篇）和日常生活（13 篇）归类。

### 食物、美味（14 篇）

`Apéritif`、`Beaujolais nouveau`、`Café et croissant`、`Champagne`、`Chefs`、`Escargots et grenouilles`、`Frites`、`Fromages`、`Macarons`、`Perrier`、`Soupe à l’oignon`、`Truffes`、`Vache qui rit`、`Vins et eaux`。

### 名人（12 篇）

`Abbé Pierre`、`Brigitte Bardot`、`Belmondo et Delon`、`Les Bleus`、`Coco Chanel`、`Coluche`、`Catherine Deneuve`、`Serge Gainsbourg`、`Yannick Noah`、`Édith Piaf`、`Yves Saint Laurent`、`Philippe Starck`。

### 历史、制度（13 篇）

`Académie française`、`Astérix et Obélix`、`Châteaux de la Loire`、`Clocher`、`Coq`、`Charles de Gaulle`、`Jeanne d’Arc`、`Légion d’honneur`、`Mai 68`、`Marianne`、`Marseillaise`、`Napoléon`、`République`。

## 3. 中文翻译与文化拓展

- 教材正文中文逐句翻译：为本网站整理和校对，2026 年 7 月。
- 固定搭配及中文粗体对应：为本网站学习功能整理，2026 年 7 月。
- 每篇三段文化拓展：为本网站整理和编写，并非教材正文。
- 文化拓展中文：按法语句序为本网站翻译和整理。
- 文化拓展所依据的逐项外部资料：当前记录不完整，待在后续复核每篇事实时补录。

后续复核文化拓展时，应在本节或新增的分篇小节中补充资料标题、作者或机构、网址、发布日期和访问日期。优先使用政府、博物馆、档案馆、文化机构、研究机构和其他一手或权威来源。

## 4. 朗读音频

### 首批 39 篇

- 页面范围：食物、美味，名人，历史、制度。
- 内容：教材法语正文的逐句与全文朗读。
- 声音：法语自然女声，当前声音标识为 `Vivienne`。
- 制作方式：文本转语音生成后，按文章打包为 `audio-packs/<article-id>/01.bin`；网页使用句子时间段实现点读。
- 生成时间：2026 年 7 月。
- 具体服务提供者、服务版本、账户类型和许可条款：待补录。
- 许可处理：在补齐服务条款前，不对外声明音频可被第三方再分发或用于商业用途。

### 2026 年 12 月新增 41 篇

- 声音：Piper SIWIS 法国法语女声（`fr_FR-siwis-medium`）。
- 音频：`audio-packs/<article-id>/01.mp3`，逐句起止时间记录在各文章 JSON。
- 模型数据集的许可为 CC BY 4.0。 [模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/fr/fr_FR/siwis/medium/MODEL_CARD)

新增或重新生成音频时，记录示例：

```text
页面：Perrier
文件：audio-packs/perrier/01.bin
服务/工具：
声音名称：Vivienne
生成日期：YYYY-MM-DD
许可或服务条款：
备注：发音复核人、调整内容等
```

## 5. 页面图片

当前食物、美味类共有 14 张 WebP 页面图片。现有工作记录未保留足以确认原始作者、网址和许可的信息，因此统一标为“待补录”。在来源确认前，不应将这些文件描述为公共领域、自由版权或可供第三方再利用。

| 页面 | 文件 | 原始来源 | 许可 | 获取日期 |
| --- | --- | --- | --- | --- |
| Apéritif | `images/aperitif-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Beaujolais nouveau | `images/beaujolais-nouveau-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Café et croissant | `images/cafe-croissant-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Champagne | `images/champagne-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Chefs | `images/chefs-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Escargots et grenouilles | `images/escargots-grenouilles-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Frites | `images/frites-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Fromages | `images/fromages-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Macarons | `images/macarons-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Perrier | `images/perrier-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Soupe à l’oignon | `images/soupe-oignon-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Truffes | `images/truffes-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Vache qui rit | `images/vache-qui-rit-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |
| Vins et eaux | `images/vins-eaux-hero.webp` | 待补录 | 待确认 | 2026-07（具体日期待补） |

建议下一步逐张追溯来源；无法可靠追溯时，替换为自行拍摄、自行生成或具有明确许可且满足署名要求的图片，并在表中保留替换日期。

## 6. 单篇新增记录模板

新增文章时复制以下模板，并填写真实信息：

```markdown
## 文章：法语标题

- 文章 ID：
- 中文标题：
- 教材正文来源：书名、作者、版本、页码
- 正文许可状态：
- 文化拓展：自行编写 / 改写 / 参考资料
- 文化资料 1：标题、作者或机构、网址、发布日期、访问日期
- 文化资料 2：
- 中文翻译：制作人或制作方式、完成日期
- 音频：服务、声音、生成日期、许可
- 图片：作者、原始网址、许可、获取日期、署名要求
- 复核备注：
```

## 7. 异议与处理记录

当前无已登记的权利人异议。

如发生删除、替换或取得授权，应记录日期、涉及页面、处理内容和依据，但不要在公开仓库中保存私人联系方式、未公开邮件或其他敏感信息。
