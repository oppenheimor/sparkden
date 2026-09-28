---
vol: 2
title: 长埭村游
date: 2026-09-27
cover: /weekly/vol-02/cover.png
coverFull: /weekly/vol-02/original.png
summary: 封面拍摄于长埭村的龙井茶园。
published: true
---

## 潮流工具

### Herdr

<https://herdr.dev/>

分享两个我现阶段用得比较多的工具，一个是 Herdr，一个是 Herdr 生态里的插件 herdr-annotate。

虽然 Codex 客户端的体验已经做得很不错了，但我还是喜欢在终端里跑 Agent。

和 tmux 差不多，我日常会用 Herdr 开很多 panel（面板），一个 panel 跑一个 Agent（不管是 Pi、Claude Code、Codex 还是 Kimi Code 等等），Agent 之间可以通过 Herdr 提供的底层协议通信，自主派发任务。

主要有两个场景：

1. panel 里跑的是互相独立的小任务，做完一个我关闭一个，再建一个新的继续下一个任务，实现「敏捷开发」。最爽的就是完成了一个大功能之后我在验收的时候：导航栏样式不对，开一个；要加个返回首页的按钮，开一个；标题字号要再大一点，开一个……
2. 在做大功能的时候，一个 panel 就是一个 role，有一个 leader Agent，还有前后端开发、UX、测试……利用 Herdr 的通信能力，leader 对其他 Agent 进行调度，各 Agent 之间也可以互相对接，然后我只跟 leader 对接。（这里还有个蛮好玩的技巧，就是当我已经看不懂这个任务的「台账」时，让 leader 写个 PPT 汇报一下，重点一目了然。）

![用 Herdr 开多个 panel，一个 panel 跑一个 Agent](/weekly/vol-02/herdr-panels.png)

### herdr-annotate

<https://github.com/plannotator/herdr-annotate>

herdr-annotate 是做注释用的，Codex 客户端里也有这个功能。我日常在和 Agent 讨论方案的时候，会对它输出的方案每块都进行注释：和我达成共识的就用鼠标划上去点 good，要讨论或者补充的就划上去评论，最后再统一发给 Agent 等它输出。大有一种批阅公文的感觉，有一种尽在掌握的爽感。

![在 herdr-annotate 里逐块批注 Agent 输出的方案](/weekly/vol-02/herdr-annotate.png)

### Bonjour!

<https://bonjour.bio/>

最近在玩儿 Bonjour! 的社区。

我记得两年前在上海参加一个 Apple Vision 会展的时候见过 Bonjour 初创团队的几个 00 后年轻人，创始人是留着长头发、信仰乔布斯和苹果文化的 Vincent，团队也在杭州。

这周突然收到 Bonjour 的推送，发现他们从数字名片开始做起，然后做了一个类似 X 的社区，界面简洁清爽，社区也很年轻和活跃，内容质量也挺高。

相比于 X，在这里我找到和人链接的感觉。

![Bonjour! 的社区精选](/weekly/vol-02/bonjour.png)

## 随便看看

### 《深入理解 AI Agent》

<https://bojieli.github.io/ai-agent-book/astro/>

博杰老师的《深入理解 AI Agent》出了 Web 版。

这门课最早是博杰老师在图灵社区上的直播课，后来开源了 pdf 版，现在在社区的贡献下又出了在线版。

这是一本比较全面的拆解 Agent 的书，不管是帮助自己更深入地理解 Agent，还是面试找工作都很受用。

计划国庆放假在家看一看。

![《深入理解 AI Agent》Web 版首页](/weekly/vol-02/ai-agent-book.png)

### 关于 Vibe Coding 的两篇好文

这周读到了两篇关于 Vibe Coding 的思考，写得很好：

- [《尽职编程：AI Coding 时代的个体产出差异的来源》](https://blog.joway.io/posts/software-engineering-with-ai-coding/)
- [《关于 AI Coding 的一些个人技巧》](https://blog.joway.io/posts/ai-coding-principle/)

### 宝藏小村庄：长埭村

长埭村虽然没有龙井村、龙坞村那么有名，但它也是西湖龙井茶叶的核心产区之一。

长埭村很安静。傍晚出发，在村里、在茶道上走一走，在茶园顶上的小亭子里坐一坐、吹吹晚风，无比舒畅。

假期多出去转悠转悠会发现，有人在酒楼吃饭，有人在运动，有人在散步，有人在茶园发呆，有人在小辫子面馆吃面（ps：小辫子面馆的爆鳝面超级好吃），有人在乘凉……

这个世界很宽，到处都是人，不是人人都在搞 AI。生活和 AI 穿插结合，快乐和效率两不误。

![长埭村的龙井茶园](/weekly/vol-02/changdai-village.png)
