// 站点内容数据：公众号文章、一条主线时间线、方法论案例。
// 简历数据脱敏补充进来时，改 TIMELINE 各项的 note 字段即可。

export interface Article {
  date: string;
  tag: string;
  title: string;
  desc: string;
  url: string;
  featured?: boolean; // 旗舰：合作方信任的关键证据，/works 文章区打「旗舰」角标
}

export const ARTICLES: Article[] = [
  {
    date: '2026-12-23',
    tag: '公众号 · AI 实操',
    title: '我用AI做捏捏视频，踩了5个坑才敢劝你先别急',
    desc: '刷到爆款捏捏视频，我掏了 90 多积分开干，半天后看着「果冻流心」和一只「男人的手」冷静了。赛道红海、先调研再动手、AI 视频提示词三宗罪、手碰食物翻车、平台收紧——5 个坑劝你先别急着冲，顺带说透 AI 的随机性为什么总差口气。',
    url: 'https://mp.weixin.qq.com/s/adQX3bg-TXunkVoCex1TVg',
  },
  {
    date: '2026-12-12',
    tag: '公众号 · 书评',
    title: '怕被 AI 替代，其实是在怕不被爱',
    desc: '怕被 AI 替代，其实是在怕不被爱。读刘擎《爱以成人》，我想通了这件事。',
    url: 'https://mp.weixin.qq.com/s/Ioh4Y2X0DggGrPduLolMkg',
  },
  {
    date: '2026-12-05',
    tag: '公众号 · AI 实操',
    title: '开工前先答三个问题，我把九期踩的坑压成一张卡',
    desc: '上一篇讲做完怎么验，这篇往前挪到开工那天。老师给的五条 prompt，九期下来我只留三条：谁在哪个动作上烦、这一期只完成哪一个、三条验收分别看到什么。答不出的就留白，假答案比空格贵；配上 intent/spec/plan 三份短文档，给「改」一个能对账的方向。绿到头不等于能收工。',
    url: 'https://mp.weixin.qq.com/s/s2OpJFKBiWc3DkfpSaybhA',
  },
  {
    date: '2026-12-01',
    tag: '公众号 · AI 实操',
    title: '都说 AI 编程没门槛了，那我做出来的东西怎么还是个玩具？',
    desc: '都说 vibe coding 没门槛，我做了个打卡小工具，第二天就不用了。一个月十二讲、十一个版本，从 iPhone 保存图片没反应，到 34 个请求头没一个是我加的——玩具和能用的东西之间，差的不是功能，是每次改完我能自己验一遍。',
    url: 'https://mp.weixin.qq.com/s/A52vmijLfUz7zB7TNh_OBw',
  },
  {
    date: '2026-11-28',
    tag: '公众号 · AI 实操',
    title: 'AI 给你推荐的那个软件，可能是个钓鱼站',
    desc: 'AI 给你的答案，可能是花钱铺出来的。从 ChatGPT 推荐假官网，到央视虚构手环骗过主流大模型、12 万 GEO 罚单——这条产业链已经成型。普通人怎么防：别把 AI 当判断者，把它当不太靠谱的实习生。',
    url: 'https://mp.weixin.qq.com/s/YiXM_fDTJu9WoVHk5E01Nw',
  },
  {
    date: '2026-11-21',
    tag: '公众号 · AI 实操',
    title: 'AI 到底靠谁的钱活着',
    desc: '免费的 AI，最后谁在买单？翻完几家公司的账，我发现最烧钱的生意，反而都在抢着让你免费用。钱从哪来，决定了它的答案最后替你着想，还是替金主着想。',
    url: 'https://mp.weixin.qq.com/s/4QRdnaE7d73lq5SEkxNhIg',
  },
  {
    date: '2026-11-14',
    tag: '公众号 · AI 实操',
    title: '马斯克 600 亿买下 Cursor，这周 OpenAI 真的断供了',
    desc: '600 亿买下 Cursor 三个月后，OpenAI 这周真的断供了。这件事背后，是 AI 行业第一次把「上游」和「下游」的矛盾摆上台面。想入这行的人，最该看懂的其实是这个。',
    url: 'https://mp.weixin.qq.com/s/iebPdixapDsy4namMQMxRQ',
  },
  {
    date: '2026-11-08',
    tag: '公众号 · 书评',
    title: '每个人的理性加起来，居然是个烂局（和AI读博弈论·一）',
    desc: '在书店站着读完小半本博弈论，发现我对理性的理解从头就是错的。直觉说沉默更优，理性推出坦白，每个人的最优加起来，是个对谁都更差的烂局。顺便聊聊，为什么没人做错的方案评审，就是过不去。',
    url: 'https://mp.weixin.qq.com/s/ZYGiIwjEewqff4F0Ydy1bw',
  },
  {
    date: '2026-10-31',
    tag: '公众号 · 书评',
    title: '读完这本书，我终于知道自己为什么迷茫',
    desc: '读李希贵《下一代学校》——一本讲学校的书，把我纠结了一个多月的裸辞读明白了：不是怂，是从没学过怎么自己选。AI 让答案变便宜，判断力才是稀缺，而判断力是可以补课的。',
    url: 'https://mp.weixin.qq.com/s/0JHmazTCN5SlmULji3SP5g',
  },
  {
    date: '2026-10-25',
    tag: '公众号 · AI 实操',
    title: '我用AI做了只小猫，它只在乎你差点放弃',
    desc: '1024程序员节，我用WorkBuddy做了只小猫FocusCat。它不审判你的放弃，只在你差点放弃的那一刻拉你一把。',
    url: 'https://mp.weixin.qq.com/s/9Nip012YfZLM3SbZ14nMHQ',
  },
  {
    date: '2026-09-29',
    tag: '公众号 · RAG',
    title: '我用 AI 备考高级工程师，把向量检索画明白了',
    desc: '备考工程实践做的工业知识问答系统，翻车了一次：问 M16 质检标准，它说无法回答。查下来反而高兴——防幻觉约束生效了。顺带把 HNSW 分层检索、Prompt 拼装画成了图，一看就懂。',
    url: 'https://mp.weixin.qq.com/s/243fiK6niZjlcYoo51Ex_A',
  },
  {
    date: '2026-09-22',
    tag: '公众号 · RAG',
    title: '我以为我会用 RAG，直到把原理问到底',
    desc: '「RAG = 外挂知识库」这句没错，但漏了最关键一环：检索到的不是答案，是原料。往下追问了六层——切块为什么要有 overlap、文字怎么变成向量、768 维在刻画什么、temperature 只改措辞不改检索——会用和真懂之间，差的就是这些「为什么」。',
    url: 'https://mp.weixin.qq.com/s/VlK3DCJWZsFOu3h36kDeug',
  },
  {
    date: '2026-09-15',
    tag: '公众号 · 书评',
    title: '我跟 AI 聊了一下午裸辞，它一句没劝我',
    desc: '重读曼昆《经济学原理》，把「看剧」和「裸辞」两笔账重新记了一遍：机会成本是「用途」不是「时间」，模糊的那边从没被标过价；AI 抹掉执行层分工，抹不掉判断层——你不是败给意志力，是败给一张写歪了的价目表。',
    url: 'https://mp.weixin.qq.com/s/QPEnr62H5rsM9cgdwvsVQQ',
  },
  {
    date: '2026-09-08',
    tag: '公众号 · AI 实操',
    title: '一行代码没写，我 7 天上线了个人网站',
    desc: '从决定建站到 bonnieai.me 上线只用 7 天，一行代码没写。技术坑 AI 都能填平，真正难的是三件 AI 替代不了的事：敢对「能看」的版本说重来，定位靠回头看证据，数据再小也只放真的。',
    url: 'https://mp.weixin.qq.com/s/TqkYAANvLSPMHiVKoHn8zA',
  },
  {
    date: '2026-09-01',
    tag: '公众号 · skill 实录',
    title: '忙但空的时候，我给 AI 写了一个不催我的教练',
    desc: '番茄钟和 Notion 的隐含假设是「你还不够努力」。照着《会赚时间的妈妈》的 6×2 优先级法，做了一个反着来的教练 skill：不排满一天、先接住人——温柔不是装饰，是功能。',
    url: 'https://mp.weixin.qq.com/s/dAGTVmv3QnLlRi3bdNP2fQ',
  },
  {
    date: '2026-08-24',
    tag: '公众号 · skill 实录',
    title: '一本翻出来的李白，变成了每晚九点响的闹钟',
    desc: '从翻出一本旧李白诗集，到用 AI 把「生活场景」和「学过的诗」连起来——记录「诗遇」从一个 nightly routine 长成可发布 skill 的全过程。',
    url: 'https://mp.weixin.qq.com/s/6cjNWyjWlha-ZuqsNeXY7A',
  },
  {
    date: '2026-08-04',
    tag: '公众号 · AI 实操',
    title: '给 AI 助手做了一次体检，发现体检仪器是坏的',
    desc: '一个非工程师运营，用 378 次模型调用给 AI 助手的上下文文件做消融测试，揪出三个「长得像真结论」的假结论。核心一句：你塞进上下文的东西，模型真的在用吗？',
    url: 'https://mp.weixin.qq.com/s/Trr6g7fA32nSuYXp3Rvi0g',
    featured: true,
  },
];

export interface TimelineItem {
  yr: string;
  tx: string;
  note?: string; // 脱敏量级数据（待简历补充后填入，如"亿级 DAU 平台"）
  current?: boolean;
}

export const TIMELINE: TimelineItem[] = [
  {
    yr: '入行',
    tx: '市场营销科班出身，进入运营',
  },
  {
    yr: '前 6 年',
    tx: '增长策略 · 本地生活平台（美团 → 滴滴）：成熟期平台的精细化 / 差异化运营——数据到位之后，靠人的隐性经验继续拿增长',
    note: '亿级 DAU 生活服务平台 · 独立负责全国近 1/4 区域，年复合增长远超大盘',
  },
  {
    yr: '近 4 年',
    tx: '内容平台 · 内容治理（生态调控）：把「对内容的理解」翻译成机器懂的语言——描述场景 → 特征组合 → 识别',
    note: '头部内容平台 · 主导大模型接入治理链路，处置覆盖率从不足 1% 提至 85% 量级 · 机器批量识别释放 20+ 人力',
  },
  {
    yr: '近 1–2 年',
    tx: '系统尝试 AI 协作，把十年运营经验用 AI 重新做一遍',
  },
  {
    yr: '当前',
    tx: '把运营经验做成可复用的 skill · 内容系统化写作 · 本站持续迭代',
    current: true,
  },
];

// 「正在做」条目（learn in public：过程也可见，想到就补一条）
export interface LearningItem {
  what: string; // 在做什么
  why: string; // 为什么做 / 想解决什么
  status: string; // 进度或当前状态
  url?: string; // 可选：跳转入口（如实操案例文档）
}

// 2026-10-21：RAG 备考项目已完结毕业（原两张卡：项目卡 + 三阶段进度卡），
// 完结的东西不该占「正在做」——空着不渲染（首页 LEARNING.length === 0 时整块收起）。
// 2026-11-23：把正在学的《人人都能AI编程》+ 健康手帐实操填回来。
export const LEARNING: LearningItem[] = [
  {
    what: '健康手帐 · 用 AI 把一个 H5 从零做到能发布',
    why: '《人人都能AI编程》课程跟练：从 MVP 网页一路做到图片录入、运动计划、自动测试，每个功能都亲手验收',
    status: '正在跟第 10 讲（自动测试）· v0.9 上线',
    url: 'https://docs.qq.com/aio/DUUZpQkdYUmhzVE9x',
  },
];

// 「在这里找到我」渠道矩阵：每卡一句"这里发什么"
export interface Channel {
  name: string;
  what: string; // 这个渠道发什么
  action: string; // CTA 文案
  url?: string;
  qr?: boolean; // 走二维码
  qrSrc?: string; // 自定义二维码图片路径（默认公众号 /qrcode-wechat.png）
}

export const CHANNELS: Channel[] = [
  {
    name: '公众号 · 巴扎嘿的探索记录',
    what: 'AI 实操长文：消融测试、做 skill 的全过程，写「怎么想的」',
    action: '微信扫码关注',
    qr: true,
  },
  {
    name: '小红书 · 巴扎嘿',
    what: '日用 AI 场景与结果：「我用 AI 做了 X」系列',
    action: '扫码关注',
    qr: true,
    qrSrc: '/xiaohongshu-qr.jpg',
    url: 'https://www.xiaohongshu.com/user/profile/101502465',
  },
  {
    name: 'GitHub · bonniegeng-max',
    what: '全部开源 skill 源码，ClawHub 可一键安装',
    action: '看仓库',
    url: 'https://github.com/bonniegeng-max',
  },
  {
    name: '邮箱',
    what: '合作咨询、经验交流，通常两个工作日内回复',
    action: '写封邮件',
    url: 'mailto:littlebonnie.geng@qq.com',
  },
];

// 「更多面」兴趣小卡（works 子页尾部，轻量呈现）
export interface InterestItem {
  name: string;
  desc: string;
  note?: string;
  url?: string;
  /** 次级入口：站内介绍页（url 直连应用本体时，这里给想看详情的人） */
  detailUrl?: string;
  detailLabel?: string;
}

export const INTERESTS: InterestItem[] = [
  {
    name: 'RAG 工程实践',
    desc: '把高级工程师的考点做成了能跑的系统——高知识密度文档的「检索 + 整合」问答，BM25 / 向量 / RRF / Rerank 四件套齐活',
    note: '2026-10 完结 · 客观题 20 分到手，材料全套交付',
  },
  {
    name: '读书',
    desc: '读得杂：绘本漫画、杂文散文小说，不装专业',
    note: '书评将陆续沉淀在这里',
  },
  {
    name: '漫画日记',
    desc: '用自己做的 text-to-comic skill 把生活画成漫画',
    url: 'https://clawhub.ai/bonniegeng-max/text-to-comic',
  },
  {
    name: '小游戏',
    desc: 'Q 萌麻将 · 消消乐——练编程顺手的副产品',
  },
  {
    name: '像素冒险主页',
    desc: '把日常任务做成了会升级的像素冒险——完成 +20 EXP，攒满 100 升级，进度云端同步',
    url: 'https://fb940db0cc59493aab8c84bcc150fd23.app.workbuddy.link',
  },
  {
    name: '拼豆图纸生成器',
    desc: '上传照片一键生成拼豆图纸——25 套色号库、在线改色删减、导出高清 PNG，图片纯本地处理',
    url: 'https://bead-pattern-maker-65072.app.workbuddy.host/?sharecode=DMLFS36MYY',
    detailUrl: '/tools/bead-pattern/',
    detailLabel: '看介绍',
  },
];

export interface MethodCase {
  era: string;
  title: string;
  body: string;
  takeaway: string; // 一句话方法论
  diagram?: 'pipelines'; // 第三卡：三条流水线示意图（通栏卡，左文右图）
}

// 方法论案例卡（已按简历素材脱敏增强：去指标名、数字取量级；工作内工具不展示，只讲逻辑）
export const METHOD_CASES: MethodCase[] = [
  {
    era: '增长期 · 成熟业务的机制迭代',
    title: '拼车不是顿悟出来的，是被预算逼出来的结构创新',
    body: '后补贴时代毛利卡严、预算少仍要增长，一分钱掰两半花——被迫想不靠钱的辙。\n\n• 机制本质：售卖单位从「一车一单」拆成「一车一座位」；但上帝视角的顺路 ≠ 用户体感的绕路，兑现全看匹配机制\n• 弯路一：照搬 Uber 拼车的一口价（拼成拼不成都是一口价）——司机不愿接、乘客不愿拼成、平台不赚钱；国外跑得通靠人力成本高，国内客单低、车型差异小，照搬必死\n• 弯路二：早期两口价只能便宜几块，确定性却差很多，价差打不出来\n• 迭代出解法：未拼成＝快车基线不亏，拼成＝确定低价——损失厌恶消不掉，但能决定它朝哪个方向想\n• 战区验证：对手纯补贴亏本，我们的补贴走拼车形态发出——拼成价格越低 → 用的人越多 → 拼成率越高 → 计费比越低，飞轮转起来\n• 推广打法：不正面硬碰，按城市结构找适配场景——密度高、网络效应强的城市才是拼车主场，做 showcase 再复制',
    takeaway: '低价分两种：挤压型停在价格战，效率型靠结构优化转起飞轮。',
  },
  {
    era: '治理期 · 批量起号与生态 hack 治理',
    title: '打掉一个账号没用，要看见「这一窝」',
    body: '现象：一批伪装成普通用户的账号在批量发布低质内容。它们不是孤立违规——背后是有组织地批量起号、统一供给内容。\n\n• 定性：设备/IP 关联这类硬手段只能覆盖一小波职业黑产；更大的主体混在正常用户里，破案钥匙是聚集性\n• 视角切换：单点打不干净——打掉一个号，相似的一批还在发。把「对内容的理解」翻译成机器可执行的判据，按内容聚集的维度去识别和处置，再对账号分层处理\n• 难点：合规创作（如影视二创）和违规群控在内容层面高度相似——内容相似 ≠ 动机相同。打击力度与误伤风险之间的分寸，才是这类治理真正的功夫所在\n• 推进阻力：人的语感翻译成机器语言会失真——人看得出「这批画风、这类型不对劲」，落到机器可执行的判据，只剩「相似度」一个旋钮，干预手段单一。阈值收紧，准上来、召掉下去，分寸要靠人来回校\n• 评估失锚：更深的坎是「漏了多少」测不准。过去的评估有独立于识别能力的锚点，而这个场景没有上帝视角——评估依赖的还是同一套聚集识别能力。识别工具自证清白，才是这类治理真正的天花板\n• 边界：「组织性」的认定是最难的部分，项目后期争议加剧，最终由新的治理形态接棒\n• 复盘·重做：既定事实改不了，但值得用现在的认知重演一遍——立项顺序反着来：先圈出合规创作的高危混淆区当保护带，再谈召回；相似度降级为复核路由，不独自定处置；最根本的是换目标锚点——治理盯「大盘违规水位」（抽样可测），不盯「识别召回率」（测不准）。漏网不再是谁的原罪，水位守住才算赢',
    takeaway: '「违不违规」看单条内容，「打多重」看簇背后的动机与手段。',
  },
  {
    era: '当前 · 治理业务里的 AI 协作',
    title: '把整条治理工作流，重做成三条自动流水线',
    body: '双链路分工：大模型管语义理解，小模型管精确执行。策略评估、Prompt 迭代、小模型训练三条流水线各自闭环又互相喂养——评审数据回流为训练正例。机审只作人审的辅助信号；Prompt 改动全部结构化可回溯；模型在高精度硬约束下自动准入，发布后先空跑再送处置。',
    takeaway: '以评促建、以建带评——流水线不替代人，是把人从执行挪到决策。',
    diagram: 'pipelines',
  },
];

// 「专业资质」：能佐证专业能力的硬证书，正经展示（数据驱动 · 叙事偏能力）。
// 文案延续"自驱力 / 学习力"叙事——考证不是为了挂证，是为了把某套框架装进脑子。
export interface Credential {
  name: string; // 证书名称
  issuer: string; // 发证机构
  date: string; // 发证 / 批准日期
  img: string; // 马赛克打码后的证书图
  story: string; // 一句话：为什么考、学到什么（自驱力叙事）
  takeaway: string; // 一句话方法论 / 价值落点
}

// 按取得时间倒序：2026-05 → 2025-11 → 2025-04 → 2025-01 → 2024-05 → 2023-08
export const CREDENTIALS: Credential[] = [
  {
    name: '大模型应用开发工程师（高级）',
    issuer: '工业和信息化部人才交流中心 · IITC',
    date: '2026-11',
    img: '/certs/llm-app-engineer-advanced.png',
    story: '5 月拿了中级，11 月考下高级。中间夹着一个 RAG 项目：文档全都找回来了，答案却排不到第一；把排序调对那一刻，才分清「找到」和「答对」是两件事。',
    takeaway: '证书是快照，卡住的那一步才是真长本事的地方。',
  },
  {
    name: '大模型应用开发工程师（中级）',
    issuer: '工业和信息化部人才交流中心 · IITC',
    date: '2026-05',
    img: '/certs/llm-app-engineer.jpg',
    story: 'AI 迭代太快，与其等工具变得好用，不如主动去摸它背后的工程逻辑。从 prompt 工程到 RAG 到评测，这个证是过程证明，不是终点。',
    takeaway: '等风口不如自己先站上去——学习力是比技能更稳的护城河。',
  },
  {
    name: '深度学习架构师（中级）',
    issuer: '工业和信息化部人才交流中心 · IITC',
    date: '2025-11',
    img: '/certs/dl-architect.jpg',
    story: '大模型应用层玩顺了之后，开始好奇底下那层：模型到底怎么训练、怎么优化。备考把 CNN、Transformer、训练调优的骨架捋了一遍——从"会用"往"懂原理"又下探了一层。',
    takeaway: '应用会迭代，原理不会过期——往下多挖一层，选择就多一层。',
  },
  {
    name: '信创集成项目管理师（高级）',
    issuer: '工业和信息化部教育与考试中心',
    date: '2025-04',
    img: '/certs/xinchuang-integration-pm.jpg',
    story: '这张至今没用上过，考试当天还跟别的事撞档期——但信创是国产化替代的大盘，项目管理方法怎么迁移到自主可控场景，值得为它专门跑一趟。',
    takeaway: '"有用"是考完之后的事，"想搞明白"才是报名那天的事。',
  },
  {
    name: '数字化数据分析师（中级）',
    issuer: '工业和信息化部人才交流中心 · IITC',
    date: '2025-01',
    img: '/certs/data-analyst.jpg',
    story: '从 Excel 到 SQL 再到业务指标体系，考这个证是为了让"用数据说话"不只是口头禅——拿数据推结论，和拿经验拍脑袋，是两种决策。',
    takeaway: '"用数据说话"不是立场，是一套可习得的动作。',
  },
  {
    name: '信息系统项目管理师（高级）',
    issuer: '人力资源和社会保障部 · 工业和信息化部',
    date: '2024-05',
    img: '/certs/ruankao-project-manager.jpg',
    story: '花半年啃下国家软考高项——不为挂证，为把项目管理的完整框架装进脑子。范围、进度、风险、干系人，那套体系后来在带项目时成了底气。',
    takeaway: '软技能也可以"系统地学"——知识不落地，不叫掌握。',
  },
  {
    name: 'Project Management Professional (PMP)',
    issuer: 'Project Management Institute · PMI',
    date: '2023-08',
    img: '/certs/cert-pmp.png',
    story: '十年项目管理实战下来，很多动作是"手感"不是"章法"。2023 年考下这张国际证，把散落的手感补成 PMI 的体系框架——经验先于证书，证书把经验校准成体系。',
    takeaway: '经验是散点，体系是把散点连成线的那根绳。',
  },
];

// 「顺手考的」：与工作无关、纯因好奇去考的，挂在专业资质区尾部的轻量条里。
// 文案走"学习痕迹"的轻松叙事，体现自驱力与好奇心，但不过度自夸。
export interface CollectionItem {
  name: string; // 证书 / 认证名称
  issuer: string;
  date: string;
  img: string;
  story: string; // 轻松版文案，带人味
}

export const COLLECTION: CollectionItem[] = [
  {
    name: '人工智能训练师（初级）',
    issuer: '百度智能云',
    date: '2024-08',
    img: '/certs/ai-trainer-baidu.jpg',
    story: '大模型刚火起来那阵，别人都在问"这玩意儿能干嘛"，我在查"怎么训练一个"。虽是入门级，但确实记录了那段追风日子的好奇心。',
  },
];
