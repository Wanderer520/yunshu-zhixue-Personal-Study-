/* ========================================
   云枢智学 - 模拟数据
   ======================================== */

const DB = {
  // 学科
  subjects: [
    { id: 1, name: 'AI全栈开发', icon: 'AI', cover: '#5B6ABF', description: '涵盖前端、Python、机器学习与全栈项目实战，从零到就业的完整路径', interviewCount: 5, sort: 1, status: 'enabled' },
    { id: 2, name: 'Agent开发', icon: 'AG', cover: '#C26B5B', description: '大语言模型与智能体开发，掌握 LangChain 等主流框架', interviewCount: 5, sort: 2, status: 'enabled' },
    { id: 3, name: 'Java开发', icon: 'JV', cover: '#5B9BC2', description: 'Java 编程语言、数据库、Spring 框架与企业级项目开发', interviewCount: 5, sort: 3, status: 'enabled' },
  ],

  // 阶段
  stages: [
    { id: 1, subjectId: 1, name: '前端基础', description: 'HTML、CSS与JavaScript基础', sort: 1, status: 'enabled' },
    { id: 2, subjectId: 1, name: 'Python编程', description: 'Python语言基础与进阶', sort: 2, status: 'enabled' },
    { id: 3, subjectId: 1, name: 'AI与机器学习', description: '机器学习与深度学习入门', sort: 3, status: 'enabled' },
    { id: 4, subjectId: 1, name: '全栈项目实战', description: 'React全栈与AI应用开发', sort: 4, status: 'enabled' },
    { id: 5, subjectId: 2, name: 'Python进阶', description: 'Python高级特性与异步编程', sort: 1, status: 'enabled' },
    { id: 6, subjectId: 2, name: 'LLM基础', description: '大语言模型原理与Prompt工程', sort: 2, status: 'enabled' },
    { id: 7, subjectId: 2, name: 'Agent开发实战', description: 'LangChain与Agent设计模式', sort: 3, status: 'enabled' },
    { id: 8, subjectId: 3, name: 'Java基础', description: 'Java语法与面向对象编程', sort: 1, status: 'enabled' },
    { id: 9, subjectId: 3, name: '数据库开发', description: 'MySQL与JDBC编程', sort: 2, status: 'enabled' },
    { id: 10, subjectId: 3, name: 'Spring框架', description: 'Spring Boot与微服务开发', sort: 3, status: 'enabled' },
  ],

  // 课程
  courses: [
    { id: 1, stageId: 1, subjectId: 1, title: 'HTML+CSS入门到精通', bilibiliUrl: 'https://www.bilibili.com/video/BV1GJ411x7h7', cover: '前端', description: '零基础入门 HTML5 与 CSS3', sort: 1, status: 'enabled', duration: '8:42:15' },
    { id: 2, stageId: 1, subjectId: 1, title: 'JavaScript基础教程', bilibiliUrl: 'https://www.bilibili.com/video/BV1YW411T7GX', cover: 'JS', description: 'JavaScript 从入门到实战', sort: 2, status: 'enabled', duration: '12:15:30' },
    { id: 3, stageId: 2, subjectId: 1, title: 'Python入门教程', bilibiliUrl: 'https://www.bilibili.com/video/BV1qW4y1a7fU', cover: 'Py', description: 'Python 3 从入门到实践', sort: 1, status: 'enabled', duration: '10:28:44' },
    { id: 4, stageId: 2, subjectId: 1, title: 'Python进阶实战', bilibiliUrl: 'https://www.bilibili.com/video/BV1Ex411x7Ep', cover: 'Py', description: '面向对象与常用标准库', sort: 2, status: 'enabled', duration: '6:55:12' },
    { id: 5, stageId: 3, subjectId: 1, title: '机器学习入门', bilibiliUrl: 'https://www.bilibili.com/video/BV1Na4y1o7BU', cover: 'ML', description: '机器学习核心算法讲解', sort: 1, status: 'enabled', duration: '9:16:08' },
    { id: 6, stageId: 3, subjectId: 1, title: '深度学习基础', bilibiliUrl: 'https://www.bilibili.com/video/BV1hE411t7RN', cover: 'DL', description: '神经网络与深度学习入门', sort: 2, status: 'enabled', duration: '7:32:50' },
    { id: 7, stageId: 4, subjectId: 1, title: 'React全栈开发', bilibiliUrl: 'https://www.bilibili.com/video/BV1bV411p7Kk', cover: 'React', description: 'React 前端框架实战项目', sort: 1, status: 'enabled', duration: '11:05:22' },
    { id: 8, stageId: 4, subjectId: 1, title: 'AI应用开发实战', bilibiliUrl: 'https://www.bilibili.com/video/BV1nt4y1R7qM', cover: 'AI', description: '构建完整 AI 应用项目', sort: 2, status: 'enabled', duration: '5:48:36' },
    { id: 9, stageId: 5, subjectId: 2, title: 'Python高级编程', bilibiliUrl: 'https://www.bilibili.com/video/BV1DV411F7XH', cover: 'Py', description: '装饰器、生成器与异步编程', sort: 1, status: 'enabled', duration: '7:22:18' },
    { id: 10, stageId: 6, subjectId: 2, title: '大模型原理与应用', bilibiliUrl: 'https://www.bilibili.com/video/BV1zx4y1r7BM', cover: 'LLM', description: 'Transformer 与大语言模型', sort: 1, status: 'enabled', duration: '8:56:40' },
    { id: 11, stageId: 6, subjectId: 2, title: 'Prompt工程实战', bilibiliUrl: 'https://www.bilibili.com/video/BV1jt4y1Z7LB', cover: 'Prompt', description: '提示词设计与优化技巧', sort: 2, status: 'enabled', duration: '4:32:15' },
    { id: 12, stageId: 7, subjectId: 2, title: 'LangChain入门到实战', bilibiliUrl: 'https://www.bilibili.com/video/BV1Rg4y1z7HQ', cover: 'LC', description: 'LangChain 框架核心概念与实战', sort: 1, status: 'enabled', duration: '6:18:42' },
    { id: 13, stageId: 7, subjectId: 2, title: 'Agent设计模式', bilibiliUrl: 'https://www.bilibili.com/video/BV1hM4y1q7RN', cover: 'Agent', description: '智能体架构设计与开发', sort: 2, status: 'enabled', duration: '4:55:20' },
    { id: 14, stageId: 8, subjectId: 3, title: 'Java语法基础', bilibiliUrl: 'https://www.bilibili.com/video/BV1Cv411y7Vs', cover: 'Java', description: 'Java 基本语法与数据类型', sort: 1, status: 'enabled', duration: '9:48:30' },
    { id: 15, stageId: 8, subjectId: 3, title: '面向对象编程', bilibiliUrl: 'https://www.bilibili.com/video/BV1zt4y1e7Z7', cover: 'OOP', description: '封装、继承与多态', sort: 2, status: 'enabled', duration: '7:12:45' },
    { id: 16, stageId: 9, subjectId: 3, title: 'MySQL数据库入门', bilibiliUrl: 'https://www.bilibili.com/video/BV1Kr4y1i7ru', cover: 'SQL', description: 'SQL 语法与数据库设计', sort: 1, status: 'enabled', duration: '8:25:18' },
    { id: 17, stageId: 10, subjectId: 3, title: 'Spring Boot实战', bilibiliUrl: 'https://www.bilibili.com/video/BV1uz4y157Vn', cover: 'Spring', description: 'Spring Boot 快速开发 Web 应用', sort: 1, status: 'enabled', duration: '10:36:52' },
  ],

  // 学习路线
  routes: [
    { id: 1, subjectId: 1, name: 'AI全栈开发学习路线', description: '从前端到 AI 全栈的完整学习路径，适合零基础到就业的学员', cover: '#5B6ABF', stageIds: [1, 2, 3, 4], sort: 1, status: 'enabled' },
    { id: 2, subjectId: 2, name: 'Agent开发学习路线', description: '掌握大模型与 Agent 智能体开发，成为 AI 应用开发工程师', cover: '#C26B5B', stageIds: [5, 6, 7], sort: 2, status: 'enabled' },
    { id: 3, subjectId: 3, name: 'Java开发学习路线', description: '从 Java 基础到企业级项目开发的系统学习路径', cover: '#5B9BC2', stageIds: [8, 9, 10], sort: 3, status: 'enabled' },
  ],

  // 刷题题目
  questions: [
    // 前端基础
    { id: 1, stageId: 1, subjectId: 1, type: 'judge', content: 'HTML中的<br>标签用于插入一个换行符。', options: [], answer: '对', analysis: '<br>是HTML中的换行标签，用于在文本中插入一个换行。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 2, stageId: 1, subjectId: 1, type: 'single', content: 'CSS中，以下哪个属性用于设置文本颜色？', options: ['text-color', 'font-color', 'color', 'text-style'], answer: 'C', analysis: 'CSS中使用color属性来设置文本颜色，如color: red。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 3, stageId: 1, subjectId: 1, type: 'single', content: 'JavaScript中，以下哪个方法用于获取元素？', options: ['getElementById()', 'querySelector()', 'getElementsByTagName()', '以上都是'], answer: 'D', analysis: 'JavaScript提供了多种DOM选择方法，getElementById、querySelector、getElementsByTagName都可以用于获取元素。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 4, stageId: 1, subjectId: 1, type: 'multi', content: '以下哪些是CSS中的定位方式？', options: ['static', 'relative', 'absolute', 'fixed'], answer: 'ABCD', analysis: 'CSS的position属性有五个值：static（默认）、relative、absolute、fixed、sticky。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 5, stageId: 1, subjectId: 1, type: 'short', content: '请简述什么是CSS盒模型（Box Model）。', options: [], answer: '', analysis: 'CSS盒模型描述了元素所占的空间，包括content（内容）、padding（内边距）、border（边框）、margin（外边距）四个部分。每个HTML元素都可以看作是一个矩形的盒子。', refAnswer: 'CSS盒模型是CSS布局的基础概念。每个HTML元素都表现为一个矩形盒子，由内容(content)、内边距(padding)、边框(border)、外边距(margin)四部分组成。width和height默认只包含content区域，使用box-sizing: border-box可以改变这一行为。', scorePoints: '内容区域;内边距;边框;外边距;box-sizing', status: 'enabled' },
    // Python编程
    { id: 6, stageId: 2, subjectId: 1, type: 'judge', content: 'Python是一种编译型语言。', options: [], answer: '错', analysis: 'Python是一种解释型语言，代码在运行时由解释器逐行执行。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 7, stageId: 2, subjectId: 1, type: 'single', content: 'Python中，以下哪个关键字用于定义函数？', options: ['func', 'function', 'def', 'define'], answer: 'C', analysis: 'Python使用def关键字定义函数，例如：def my_function():', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 8, stageId: 2, subjectId: 1, type: 'single', content: 'Python中，len([1, 2, 3, 4, 5]) 的返回值是？', options: ['4', '5', '6', 'None'], answer: 'B', analysis: 'len()函数返回列表的元素个数，列表[1,2,3,4,5]有5个元素。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 9, stageId: 2, subjectId: 1, type: 'multi', content: '以下哪些是Python的数据类型？', options: ['list', 'tuple', 'array', 'dict'], answer: 'ABD', analysis: 'Python内置数据类型包括list（列表）、tuple（元组）、dict（字典）、set（集合）等，array不是Python的内置类型。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 10, stageId: 2, subjectId: 1, type: 'short', content: '请简述Python中列表（list）和元组（tuple）的区别。', options: [], answer: '', analysis: '列表是可变序列，元组是不可变序列。列表使用方括号[]，元组使用圆括号()。', refAnswer: 'Python中列表(list)和元组(tuple)的主要区别：1. 可变性：列表是可变的(mutable)，可以增删改元素；元组是不可变的(immutable)，创建后不能修改。2. 语法：列表使用方括号[]，元组使用圆括号()。3. 性能：元组由于不可变，在某些场景下性能更好。4. 使用场景：列表适合需要动态增删的场景，元组适合存储固定数据。', scorePoints: '可变性;语法;性能;使用场景', status: 'enabled' },
    // AI与机器学习
    { id: 11, stageId: 3, subjectId: 1, type: 'judge', content: '监督学习需要标注数据进行训练。', options: [], answer: '对', analysis: '监督学习使用带有标签（标注）的训练数据来学习输入到输出的映射关系。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 12, stageId: 3, subjectId: 1, type: 'single', content: '以下哪个不是常见的机器学习算法？', options: ['线性回归', '决策树', 'HTML解析', '随机森林'], answer: 'C', analysis: 'HTML解析是数据处理技术，不是机器学习算法。线性回归、决策树、随机森林都是常见的机器学习算法。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 13, stageId: 3, subjectId: 1, type: 'multi', content: '以下哪些属于无监督学习？', options: ['K-Means聚类', '主成分分析(PCA)', '线性回归', '关联规则挖掘'], answer: 'ABD', analysis: 'K-Means聚类、PCA降维、关联规则挖掘都是无监督学习方法。线性回归属于监督学习。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 14, stageId: 3, subjectId: 1, type: 'short', content: '请简述过拟合（Overfitting）的概念以及常用的解决方法。', options: [], answer: '', analysis: '过拟合是指模型在训练集上表现很好但在测试集上表现差。解决方法包括正则化、交叉验证、增加数据、Dropout等。', refAnswer: '过拟合是指机器学习模型在训练数据上学习到的特征过多，包括噪声和无关信息，导致模型在训练集上表现优秀但在未见过的新数据（测试集）上表现很差的现象。常用解决方法包括：1. 正则化(L1/L2)；2. 交叉验证；3. 增加训练数据量；4. Dropout（深度学习中）；5. 早停(Early Stopping)；6. 特征选择与降维。', scorePoints: '定义;训练/测试表现差异;正则化;交叉验证;增加数据;Dropout', status: 'enabled' },
    // Agent开发 - Python进阶
    { id: 15, stageId: 5, subjectId: 2, type: 'judge', content: 'Python的生成器（Generator）使用yield关键字返回值。', options: [], answer: '对', analysis: '生成器函数使用yield关键字返回值，每次调用next()时从上次yield的位置继续执行。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 16, stageId: 5, subjectId: 2, type: 'single', content: 'Python中asyncio用于实现什么？', options: ['多线程编程', '异步编程', '多进程编程', '网络编程'], answer: 'B', analysis: 'asyncio是Python的异步I/O框架，用于编写单线程并发代码。', refAnswer: '', scorePoints: '', status: 'enabled' },
    // LLM基础
    { id: 17, stageId: 6, subjectId: 2, type: 'judge', content: 'Transformer模型的核心机制是自注意力（Self-Attention）。', options: [], answer: '对', analysis: 'Transformer架构的核心是多头自注意力机制（Multi-Head Self-Attention），用于捕捉序列中的依赖关系。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 18, stageId: 6, subjectId: 2, type: 'single', content: 'GPT属于以下哪种模型架构？', options: ['RNN', 'CNN', 'Transformer Decoder', 'Transformer Encoder'], answer: 'C', analysis: 'GPT（Generative Pre-trained Transformer）使用Transformer的Decoder架构进行自回归生成。', refAnswer: '', scorePoints: '', status: 'enabled' },
    // Agent开发实战
    { id: 19, stageId: 7, subjectId: 2, type: 'multi', content: 'Agent系统通常包含哪些核心组件？', options: ['规划(Planning)', '记忆(Memory)', '工具使用(Tools)', '情感分析(Sentiment)'], answer: 'ABC', analysis: 'Agent的核心组件包括规划、记忆和工具使用。情感分析不是Agent的核心组件。', refAnswer: '', scorePoints: '', status: 'enabled' },
    // Java基础
    { id: 20, stageId: 8, subjectId: 3, type: 'judge', content: 'Java中，String是基本数据类型。', options: [], answer: '错', analysis: 'String是Java中的引用数据类型（类），不是基本数据类型。Java的8种基本类型是byte、short、int、long、float、double、char、boolean。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 21, stageId: 8, subjectId: 3, type: 'single', content: 'Java中，以下哪个关键字用于继承？', options: ['implements', 'extends', 'inherits', 'super'], answer: 'B', analysis: 'Java使用extends关键字实现类的继承，使用implements关键字实现接口。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 22, stageId: 8, subjectId: 3, type: 'single', content: 'Java中，int类型的默认值是？', options: ['0', 'null', '1', 'undefined'], answer: 'A', analysis: 'Java中int类型的默认值是0，对象类型的默认值是null。', refAnswer: '', scorePoints: '', status: 'enabled' },
    // 数据库
    { id: 23, stageId: 9, subjectId: 3, type: 'judge', content: 'SQL中，DELETE语句不带WHERE条件会删除表中所有数据。', options: [], answer: '对', analysis: 'DELETE FROM table 不带WHERE条件会删除表中的所有行，但表结构和索引保留。', refAnswer: '', scorePoints: '', status: 'enabled' },
    { id: 24, stageId: 9, subjectId: 3, type: 'multi', content: '以下哪些是SQL聚合函数？', options: ['COUNT()', 'SUM()', 'AVG()', 'GROUP BY'], answer: 'ABC', analysis: 'COUNT、SUM、AVG都是聚合函数。GROUP BY是分组子句，不是函数。', refAnswer: '', scorePoints: '', status: 'enabled' },
  ],

  // 面试题
  interviewQuestions: [
    { id: 1, subjectId: 1, dimension: '基础知识', content: '请介绍一下HTML5相较于HTML4有哪些新增特性？', referenceAnswer: 'HTML5新增了语义化标签（header、nav、article、section等）、Canvas绘图、音视频支持（video/audio）、本地存储（localStorage/sessionStorage）、WebSocket、Geolocation等。', status: 'enabled' },
    { id: 2, subjectId: 1, dimension: '编程能力', content: '请解释JavaScript中的闭包（Closure）概念，并举一个实际应用场景。', referenceAnswer: '闭包是指函数能够访问其外部函数作用域中变量的机制。当函数在另一个函数内部定义，并且引用了外部函数的变量时，就形成了闭包。应用场景包括：数据封装、模块模式、防抖节流、柯里化等。', status: 'enabled' },
    { id: 3, subjectId: 1, dimension: '项目经验', content: '在你的开发项目中，遇到过最大的技术挑战是什么？你是如何解决的？', referenceAnswer: '需要描述具体的项目背景、遇到的技术难点、分析过程、解决方案和最终效果。回答应体现问题分析能力、技术深度和项目经验。', status: 'enabled' },
    { id: 4, subjectId: 1, dimension: '表达能力', content: '如何向非技术人员解释什么是API接口？', referenceAnswer: 'API就像餐厅的服务员：你（前端）告诉服务员（API）你想要什么菜（请求），服务员把你的需求传给厨房（服务器），厨房做好后由服务员端给你（响应）。API定义了前后端之间通信的规则和格式。', status: 'enabled' },
    { id: 5, subjectId: 1, dimension: '综合能力', content: '你平时是如何学习新技术的？请分享你的学习方法和资源。', referenceAnswer: '应体现系统学习方法，如官方文档阅读、项目实战、技术社区参与、代码复盘等。回答应展示学习的系统性和持续性。', status: 'enabled' },
    { id: 6, subjectId: 1, dimension: '基础知识', content: '请解释Python中的GIL（全局解释器锁）及其影响。', referenceAnswer: 'GIL是CPython解释器中的一个互斥锁，它确保同一时刻只有一个线程执行Python字节码。这限制了CPU密集型任务的多线程并行能力，但对I/O密集型任务影响较小。绕过GIL的方法包括多进程、C扩展、使用其他解释器等。', status: 'enabled' },
    { id: 7, subjectId: 2, dimension: '基础知识', content: '请解释Transformer模型中Self-Attention机制的工作原理。', referenceAnswer: 'Self-Attention通过对输入序列中每个位置计算Query、Key、Value三个向量，然后用Q和K的点积计算注意力权重，再对V进行加权求和。公式为Attention(Q,K,V) = softmax(QK^T/√d_k)V。这使得模型能捕捉序列中任意两个位置之间的依赖关系。', status: 'enabled' },
    { id: 8, subjectId: 2, dimension: '编程能力', content: '什么是Prompt Engineering？请举例说明几种常用的Prompt优化技巧。', referenceAnswer: 'Prompt Engineering是设计和优化输入提示以获得更好模型输出的技术。技巧包括：1. Few-shot示例；2. Chain-of-Thought思维链；3. 角色设定；4. 明确输出格式；5. 分步指令；6. 负面约束等。', status: 'enabled' },
    { id: 9, subjectId: 2, dimension: '项目经验', content: '请描述一个你使用Agent框架（如LangChain）开发的应用项目。', referenceAnswer: '需要描述项目背景、Agent架构设计（记忆、工具、规划）、实现细节、遇到的挑战和解决方案。体现对Agent开发的实际经验。', status: 'enabled' },
    { id: 10, subjectId: 2, dimension: '综合能力', content: '你如何看待AI Agent的未来发展趋势？', referenceAnswer: '应涉及多Agent协作、工具增强、自主决策能力提升、安全与对齐、行业应用落地等方向，展现对行业的理解深度。', status: 'enabled' },
    { id: 11, subjectId: 3, dimension: '基础知识', content: '请解释Java中的多态性（Polymorphism）以及实现方式。', referenceAnswer: '多态是指同一个方法调用在不同对象上产生不同行为。Java通过方法重写（运行时多态）和方法重载（编译时多态）实现多态。运行时多态的三个必要条件：继承、方法重写、父类引用指向子类对象。', status: 'enabled' },
    { id: 12, subjectId: 3, dimension: '编程能力', content: 'Java中HashMap的底层实现原理是什么？', referenceAnswer: 'HashMap基于数组+链表/红黑树实现。通过key的hashCode计算数组下标，哈希冲突时使用链表存储，当链表长度超过8且数组长度超过64时转为红黑树。JDK8引入了树化优化。', status: 'enabled' },
    { id: 13, subjectId: 3, dimension: '项目经验', content: '请描述一个Spring Boot项目的架构设计和技术选型。', referenceAnswer: '需要涵盖分层架构（Controller/Service/Repository）、数据库选型、缓存、消息队列、部署方案等，体现企业级开发经验。', status: 'enabled' },
  ],

  // 能力维度
  dimensions: [
    { id: 1, name: '基础知识', sort: 1 },
    { id: 2, name: '编程能力', sort: 2 },
    { id: 3, name: '项目经验', sort: 3 },
    { id: 4, name: '表达能力', sort: 4 },
    { id: 5, name: '综合能力', sort: 5 },
  ],

  // 管理员
  admins: [
    { id: 1, account: 'admin', name: '超级管理员', roles: ['超级管理员'], status: 'enabled', createdAt: '2026-01-01' },
    { id: 2, account: 'ops01', name: '张运营', roles: ['内容运营'], status: 'enabled', createdAt: '2026-02-15' },
    { id: 3, account: 'stu01', name: '李学管', roles: ['学员运营'], status: 'enabled', createdAt: '2026-03-10' },
    { id: 4, account: 'ops02', name: '王内容', roles: ['内容运营', '学员运营'], status: 'disabled', createdAt: '2026-04-20' },
  ],

  // 角色
  roles: [
    { id: 1, name: '超级管理员', description: '拥有全部后台功能权限', isPreset: true, permissions: ['B-01','B-02','B-03','B-04','B-05','B-06','B-07','B-08','B-09','B-10'] },
    { id: 2, name: '内容运营', description: '管理内容类模块', isPreset: true, permissions: ['B-01','B-02','B-03','B-04','B-05'] },
    { id: 3, name: '学员运营', description: '管理学员与数据看板', isPreset: true, permissions: ['B-06','B-10'] },
    { id: 4, name: '内容管理员', description: '自定义角色，管理题目和课程', isPreset: false, permissions: ['B-02','B-04','B-05'] },
  ],

  // 权限模块
  permissionModules: [
    { code: 'B-01', name: '学科管理' },
    { code: 'B-02', name: 'B站课程库管理' },
    { code: 'B-03', name: '学习路线管理' },
    { code: 'B-04', name: '刷题题库管理' },
    { code: 'B-05', name: '面试题库管理' },
    { code: 'B-06', name: '学员管理' },
    { code: 'B-07', name: '系统用户管理' },
    { code: 'B-08', name: '角色管理' },
    { code: 'B-09', name: '操作日志' },
    { code: 'B-10', name: '数据看板' },
  ],

  // 学员
  students: [
    { id: 1, phone: '138****1234', nickname: '学海无涯', registerTime: '2026-03-15', status: 'normal', lastActive: '2026-12-18', learnedCourses: 5, practiceCount: 12, interviewCount: 3 },
    { id: 2, phone: '139****5678', nickname: '代码小白', registerTime: '2026-04-20', status: 'normal', lastActive: '2026-12-17', learnedCourses: 3, practiceCount: 8, interviewCount: 1 },
    { id: 3, phone: '137****9012', nickname: 'AI探索者', registerTime: '2026-05-10', status: 'normal', lastActive: '2026-12-19', learnedCourses: 12, practiceCount: 25, interviewCount: 5 },
    { id: 4, phone: '136****3456', nickname: 'Java攻城狮', registerTime: '2026-06-01', status: 'normal', lastActive: '2026-12-16', learnedCourses: 8, practiceCount: 15, interviewCount: 2 },
    { id: 5, phone: '135****7890', nickname: '转行小白', registerTime: '2026-07-15', status: 'disabled', lastActive: '2026-10-01', learnedCourses: 1, practiceCount: 2, interviewCount: 0 },
    { id: 6, phone: '134****2345', nickname: '前端爱好者', registerTime: '2026-08-20', status: 'normal', lastActive: '2026-12-18', learnedCourses: 6, practiceCount: 10, interviewCount: 2 },
  ],

  // 操作日志
  logs: [
    { id: 1, operator: 'admin', time: '2026-12-19 10:30:22', module: '登录', action: '登录成功', object: '后台登录', detail: '管理员admin登录后台' },
    { id: 2, operator: 'ops01', time: '2026-12-19 09:15:00', module: '学科管理', action: '编辑', object: 'AI全栈开发', detail: '修改面试抽题数: 3 → 5' },
    { id: 3, operator: 'ops01', time: '2026-12-18 16:45:30', module: '刷题题库', action: '批量导入', object: 'Java基础阶段', detail: '导入题目 10 条，成功 8 条，失败 2 条' },
    { id: 4, operator: 'admin', time: '2026-12-18 14:20:10', module: '系统用户管理', action: '新增', object: 'ops02', detail: '创建管理员账号ops02，角色：内容运营、学员运营' },
    { id: 5, operator: 'stu01', time: '2026-12-18 11:05:45', module: '学员管理', action: '禁用', object: '转行小白', detail: '禁用学员账号 135****7890' },
    { id: 6, operator: 'ops01', time: '2026-12-17 15:30:00', module: '学习路线管理', action: '编辑', object: 'Agent开发学习路线', detail: '调整阶段顺序: Python进阶 → LLM基础 → Agent开发实战' },
    { id: 7, operator: 'admin', time: '2026-12-17 10:00:00', module: '角色管理', action: '修改权限', object: '内容运营', detail: '添加权限: B-05 面试题库管理' },
    { id: 8, operator: 'ops01', time: '2026-12-16 09:45:20', module: 'B站课程库', action: '新增', object: 'Spring Boot实战', detail: '新增课程，关联阶段: Spring框架' },
    { id: 9, operator: 'stu01', time: '2026-12-15 14:20:00', module: '学员管理', action: '重置密码', object: '代码小白', detail: '重置学员密码，手机号 139****5678' },
    { id: 10, operator: 'ops01', time: '2026-12-15 10:30:00', module: '面试题库', action: '新增', object: 'Transformer面试题', detail: '新增面试题，所属学科: Agent开发，维度: 基础知识' },
    { id: 11, operator: 'admin', time: '2026-12-14 16:00:00', module: '登录', action: '登录失败', object: '后台登录', detail: '账号admin密码错误' },
    { id: 12, operator: 'ops01', time: '2026-12-14 11:15:30', module: '刷题题库', action: '新增', object: 'CSS盒模型', detail: '新增简答题，阶段: 前端基础' },
  ],

  // 模拟学习进度 (userId: {courseId: {completed, completedAt}})
  _progress: {
    1: { 1: { completed: true, completedAt: '2026-12-10 14:30' }, 2: { completed: true, completedAt: '2026-12-11 16:20' }, 3: { completed: true, completedAt: '2026-12-12 10:15' }, 4: { completed: true, completedAt: '2026-12-13 15:40' }, 5: { completed: true, completedAt: '2026-12-15 09:30' } },
    2: { 1: { completed: true, completedAt: '2026-12-14 10:00' }, 2: { completed: true, completedAt: '2026-12-15 14:00' }, 3: { completed: true, completedAt: '2026-12-16 16:00' } },
    3: { 1: { completed: true, completedAt: '2026-12-05 10:00' }, 2: { completed: true, completedAt: '2026-12-06 11:00' }, 3: { completed: true, completedAt: '2026-12-07 14:00' }, 4: { completed: true, completedAt: '2026-12-08 15:00' }, 5: { completed: true, completedAt: '2026-12-09 10:00' }, 6: { completed: true, completedAt: '2026-12-10 11:00' }, 7: { completed: true, completedAt: '2026-12-11 14:00' }, 8: { completed: true, completedAt: '2026-12-12 15:00' }, 9: { completed: true, completedAt: '2026-12-13 10:00' }, 10: { completed: true, completedAt: '2026-12-14 11:00' }, 11: { completed: true, completedAt: '2026-12-15 14:00' }, 12: { completed: true, completedAt: '2026-12-16 15:00' } },
  },

  // 模拟刷题记录
  practiceRecords: [
    { id: 1, subjectId: 1, stageId: 1, stageName: '前端基础', mode: '顺序过题', count: 5, correct: 4, accuracy: 80, time: '2026-12-18 15:30', details: [
      { qId: 1, qType: 'judge', qContent: 'HTML中的<br>标签用于插入一个换行符。', myAnswer: '对', correctAnswer: '对', result: '对', analysis: '<br>是HTML中的换行标签。' },
      { qId: 2, qType: 'single', qContent: 'CSS中，以下哪个属性用于设置文本颜色？', myAnswer: 'C', correctAnswer: 'C', result: '对', analysis: 'CSS中使用color属性设置文本颜色。' },
      { qId: 3, qType: 'single', qContent: 'JavaScript中，以下哪个方法用于获取元素？', myAnswer: 'A', correctAnswer: 'D', result: '错', analysis: 'JavaScript提供了多种DOM选择方法，getElementById、querySelector、getElementsByTagName都可以用于获取元素。' },
      { qId: 4, qType: 'multi', qContent: '以下哪些是CSS中的定位方式？', myAnswer: 'ABCD', correctAnswer: 'ABCD', result: '对', analysis: 'CSS的position属性有五个值。' },
      { qId: 5, qType: 'short', qContent: '请简述什么是CSS盒模型（Box Model）。', myAnswer: 'CSS盒模型是元素在页面中的布局模型。', correctAnswer: '参考答案...', result: '部分正确', analysis: '回答较为笼统，缺少内容/内边距/边框/外边距的详细说明。', aiComment: '基本理解正确，但缺少盒模型的四个组成部分（content、padding、border、margin）的详细说明。建议补充box-sizing的概念。' },
    ]},
    { id: 2, subjectId: 1, stageId: 2, stageName: 'Python编程', mode: '随机抽题', count: 5, correct: 3, accuracy: 60, time: '2026-12-17 10:20', details: [
      { qId: 6, qType: 'judge', qContent: 'Python是一种编译型语言。', myAnswer: '错', correctAnswer: '错', result: '对', analysis: 'Python是解释型语言。' },
      { qId: 7, qType: 'single', qContent: 'Python中，以下哪个关键字用于定义函数？', myAnswer: 'C', correctAnswer: 'C', result: '对', analysis: 'Python使用def关键字定义函数。' },
      { qId: 8, qType: 'single', qContent: 'Python中，len([1,2,3,4,5])的返回值是？', myAnswer: 'C', correctAnswer: 'B', result: '错', analysis: 'len()返回列表元素个数，列表有5个元素。' },
      { qId: 9, qType: 'multi', qContent: '以下哪些是Python的数据类型？', myAnswer: 'ABCD', correctAnswer: 'ABD', result: '错', analysis: 'array不是Python内置类型。' },
      { qId: 10, qType: 'short', qContent: '请简述Python中列表和元组的区别。', myAnswer: '列表可变，元组不可变。', correctAnswer: '参考答案...', result: '部分正确', analysis: '回答了核心区别但不够完整。', aiComment: '回答了最核心的区别（可变性），但缺少语法差异、性能差异和使用场景的分析。建议全面一些。' },
    ]},
  ],

  // 模拟错题本
  wrongQuestions: [
    { qId: 3, subjectId: 1, stageId: 1, stageName: '前端基础', type: 'single', content: 'JavaScript中，以下哪个方法用于获取元素？', options: ['getElementById()', 'querySelector()', 'getElementsByTagName()', '以上都是'], answer: 'D', analysis: 'JavaScript提供了多种DOM选择方法，getElementById、querySelector、getElementsByTagName都可以用于获取元素。', myLastAnswer: 'A', wrongCount: 2, lastWrongAt: '2026-12-18 15:30', status: 'enabled' },
    { qId: 8, subjectId: 1, stageId: 2, stageName: 'Python编程', type: 'single', content: 'Python中，len([1,2,3,4,5])的返回值是？', options: ['4', '5', '6', 'None'], answer: 'B', analysis: 'len()函数返回列表的元素个数，列表[1,2,3,4,5]有5个元素。', myLastAnswer: 'C', wrongCount: 1, lastWrongAt: '2026-12-17 10:20', status: 'enabled' },
    { qId: 9, subjectId: 1, stageId: 2, stageName: 'Python编程', type: 'multi', content: '以下哪些是Python的数据类型？', options: ['list', 'tuple', 'array', 'dict'], answer: 'ABD', analysis: 'Python内置数据类型包括list、tuple、dict、set等，array不是Python的内置类型。', myLastAnswer: 'ABCD', wrongCount: 1, lastWrongAt: '2026-12-17 10:20', status: 'enabled' },
    { qId: 5, subjectId: 1, stageId: 1, stageName: '前端基础', type: 'short', content: '请简述什么是CSS盒模型（Box Model）。', options: [], answer: '', analysis: 'CSS盒模型描述了元素所占的空间。', refAnswer: 'CSS盒模型...', scorePoints: '内容区域;内边距;边框;外边距;box-sizing', myLastAnswer: 'CSS盒模型是元素在页面中的布局模型。', wrongCount: 1, lastWrongAt: '2026-12-18 15:30', status: 'enabled', aiComment: '基本理解正确，但缺少盒模型四个组成部分的详细说明。' },
  ],

  // 模拟面试记录
  interviewRecords: [
    { id: 1, subjectId: 1, subjectName: 'AI全栈开发', questionCount: 5, status: 'completed', score: 82, time: '2026-12-18 14:00', report: {
      totalScore: 82,
      dimensions: [
        { name: '基础知识', score: 85 },
        { name: '编程能力', score: 78 },
        { name: '项目经验', score: 80 },
        { name: '表达能力', score: 88 },
        { name: '综合能力', score: 82 },
      ],
      suggestions: [
        '建议加强对JavaScript高级特性的学习，如闭包、原型链、事件循环等',
        '项目经验方面可以多参与开源项目或独立开发，积累实战经验',
        '面试表达时注意逻辑清晰，先总后分，用STAR法则组织回答',
        '机器学习方面建议补充深度学习框架（PyTorch/TensorFlow）的实践经验',
      ],
      questions: [
        { question: '请介绍一下HTML5相较于HTML4有哪些新增特性？', myAnswer: 'HTML5增加了语义化标签、Canvas、音视频支持等新特性。', review: '回答基本正确，涵盖了主要新增特性，但可以更系统地分类介绍，如语义化、图形绘制、多媒体、存储等。', dimension: '基础知识', score: 85 },
        { question: '请解释JavaScript中的闭包概念，并举一个实际应用场景。', myAnswer: '闭包是函数内部可以访问外部变量的机制。可以用在计数器中。', followup: '你提到计数器场景，能详细说明如何用闭包实现一个私有计数器吗？', myFollowupAnswer: '可以在函数内部定义一个变量，返回一个操作这个变量的函数。', review: '对闭包有基本理解，但解释不够深入。追问回答体现了对闭包应用场景的掌握，但建议补充对作用域链、内存泄漏等更深层的理解。', dimension: '编程能力', score: 78 },
        { question: '在你的开发项目中，遇到过最大的技术挑战是什么？你是如何解决的？', myAnswer: '在一个电商项目中遇到性能问题，通过优化数据库查询和添加缓存解决了。', review: '回答了问题背景和解决方案，但缺乏具体的技术细节和量化结果，建议用STAR法则（情境-任务-行动-结果）来组织回答。', dimension: '项目经验', score: 80 },
        { question: '如何向非技术人员解释什么是API接口？', myAnswer: 'API就像餐厅的菜单，你告诉服务员想要什么菜，服务员把菜端给你。', review: '比喻很形象，表达清晰易懂，体现了良好的沟通能力。可以再补充一点关于数据格式（JSON/XML）的通俗解释。', dimension: '表达能力', score: 88 },
        { question: '你平时是如何学习新技术的？请分享你的学习方法和资源。', myAnswer: '我一般先看官方文档，然后跟着教程做项目，也会在GitHub上找开源项目学习。', review: '学习方法合理，但可以更系统地描述学习流程，如：需求分析→技术调研→快速上手→项目实践→总结复盘。', dimension: '综合能力', score: 82 },
      ],
    }},
    { id: 2, subjectId: 1, subjectName: 'AI全栈开发', questionCount: 5, status: 'incomplete', score: null, time: '2026-12-15 10:00', report: null },
    { id: 3, subjectId: 3, subjectName: 'Java开发', questionCount: 5, status: 'completed', score: 75, time: '2026-12-12 16:00', report: {
      totalScore: 75,
      dimensions: [
        { name: '基础知识', score: 72 },
        { name: '编程能力', score: 78 },
        { name: '项目经验', score: 70 },
      ],
      suggestions: [
        'Java基础方面建议深入学习集合框架和JVM相关知识',
        '多参与实际项目，积累Spring Boot开发经验',
        '建议系统学习设计模式，提升代码设计能力',
      ],
      questions: [
        { question: '请解释Java中的多态性以及实现方式。', myAnswer: '多态就是同一个方法有不同的表现形式。', review: '理解方向正确，但需要更准确地解释方法重写和方法重载的区别，以及运行时多态的三个必要条件。', dimension: '基础知识', score: 72 },
        { question: 'Java中HashMap的底层实现原理是什么？', myAnswer: 'HashMap使用键值对存储数据，通过哈希函数定位。', review: '回答了基本概念，但缺少数组+链表/红黑树的具体实现细节和扩容机制的说明。', dimension: '编程能力', score: 78 },
        { question: '请描述一个Spring Boot项目的架构设计和技术选型。', myAnswer: '使用了Controller-Service-Repository三层架构，数据库用MySQL。', review: '架构描述正确，但可以更详细地说明技术选型的理由，以及缓存、消息队列等中间件的使用。', dimension: '项目经验', score: 70 },
      ],
    }},
    { id: 4, subjectId: 2, subjectName: 'Agent开发', questionCount: 5, status: 'incomplete', score: null, time: '2026-12-10 09:00', report: null },
  ],

  // 模拟最近学习路线
  _recentRoute: { routeId: 1, time: '2026-12-15 09:30' },
};

// 首页统计
DB._homeStats = {
  streak: 12,
  accuracy: 86,
  totalPractice: 342,
  totalQuestions: 1286,
  weekData: [
    { day: '周一', count: 18 },
    { day: '周二', count: 26 },
    { day: '周三', count: 22 },
    { day: '周四', count: 31 },
    { day: '周五', count: 24 },
    { day: '周六', count: 42 },
    { day: '周日', count: 36 },
  ],
};

// 当前登录用户（模拟）
DB.currentUser = { id: 1, phone: '138****1234', nickname: '学海无涯' };
DB.currentAdmin = { id: 1, account: 'admin', name: '超级管理员', roles: ['超级管理员'] };
