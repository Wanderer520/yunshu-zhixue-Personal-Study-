/* 云枢智学 — C端应用逻辑 */

let page = 'login';
let practice = null;
let interview = null;
let routeId = 1;
let quizSubject = 1, quizStage = 1, quizMode = 'seq', quizCount = 5;
let intvSubject = 1;
let intvDifficulty = 'normal';
let intvCount = 5;

function go(p) { page = p; window.scrollTo(0, 0); render(); }

function alignSidebar() {
  const sidebar = document.querySelector('.c-side-right');
  const main = document.querySelector('.c-main');
  if (!sidebar || !main) return;
  sidebar.style.marginTop = '0px';
  const first = main.querySelector('.route-h-card, .card, .list-card, .record-row, .stage-block, .continue-bar');
  if (!first) return;
  const offset = first.getBoundingClientRect().top - main.getBoundingClientRect().top;
  if (offset > 0) sidebar.style.marginTop = offset + 'px';
}

function render() {
  const el = document.getElementById('app');
  const map = {
    login: pgLogin, register: pgRegister,
    home: () => layout(pgHome()), routes: () => layout(pgRoutes()),
    routeDetail: () => layout(pgRouteDetail()),
    practice: () => layout(pgPracticeSetup()),
    practiceSession: () => layout(pgPracticeSession()),
    practiceSummary: () => layout(pgPracticeSummary()),
    wrongBook: () => layout(pgWrongBook()),
    practiceRecords: () => layout(pgPracticeRecords()),
    interviewSetup: () => layout(pgInterviewSetup()),
    interviewChat: () => layout(pgInterviewChat()),
    interviewReport: () => layout(pgInterviewReport()),
    interviewRecords: () => layout(pgInterviewRecords()),
    learningRecords: () => layout(pgLearningRecords()),
    profile: () => layout(pgProfile()),
  };
  el.innerHTML = (map[page] || map.home)();
  alignSidebar();
}

function layout(content) {
  const nav = [
    ['home', '首页'], ['routes', '学习路线'], ['practice', '刷题'],
    ['wrongBook', '错题本'], ['interviewSetup', 'AI 面试'], ['learningRecords', '学习记录'],
    ['interviewRecords', '面试记录'],
  ];
  return `
    <div class="c-topbar">
      <a class="c-logo" href="javascript:void(0)" onclick="go('home')">云枢智学</a>
      <nav class="c-nav">
        ${nav.map(([k, l]) => {
          const pgs = { routeDetail: 'routes', practiceSession: 'practice', practiceSummary: 'practice', interviewChat: 'interviewSetup', interviewReport: 'interviewRecords' };
          const active = page === k || pgs[page] === k;
          return `<a href="javascript:void(0)" onclick="go('${k}')" class="${active ? 'active' : ''}">${l}</a>`;
        }).join('')}
      </nav>
      <div class="c-search"><input placeholder="搜索课程、题目..."></div>
      <div class="c-user" onclick="go('profile')">
        <div class="c-avatar">${DB.currentUser.nickname[0]}</div>
        <span class="t-body-sm">${DB.currentUser.nickname}</span>
      </div>
    </div>
    <div class="c-page-wrap">
      <div class="c-main">${content}</div>
      ${['routes','routeDetail','learningRecords','wrongBook','practiceRecords'].includes(page) ? `<aside class="c-side-right">${sidebarHTML()}</aside>` : ''}
    </div>
    ${footerHTML()}
  `;
}

/* ---------- 登录 / 注册 ---------- */
function pgLogin() {
  return `
    <div class="auth-wrap">
      <div class="auth-left">
        <div class="auth-brand">
          <h1>云枢智学</h1>
          <p>面向技能提升的在线学习平台。系统化学习路线、按阶段刷题练习、AI 模拟面试与能力报告。</p>
        </div>
      </div>
      <div class="auth-right">
        <div class="auth-form">
          <h2>登录</h2>
          <p class="auth-sub">使用手机号登录你的学习账号</p>
          <div class="auth-tabs">
            <div class="auth-tab active">登录</div>
            <div class="auth-tab" onclick="go('register')">注册</div>
          </div>
          <div class="form-item">
            <label>手机号</label>
            <input class="form-control" id="login-phone" value="13812341234" placeholder="请输入手机号">
          </div>
          <div class="form-item">
            <label>密码</label>
            <input class="form-control" id="login-pwd" type="password" value="123456" placeholder="请输入密码">
          </div>
          <button class="btn btn-primary btn-block btn-lg mt-8" onclick="go('home')">登 录</button>
          <div class="auth-switch">还没有账号？<a href="javascript:void(0)" onclick="go('register')">立即注册</a></div>
          <div class="auth-switch mt-8"><a href="admin.html" class="t-caption">管理后台登录</a></div>
        </div>
      </div>
    </div>`;
}

function pgRegister() {
  return `
    <div class="auth-wrap">
      <div class="auth-left">
        <div class="auth-brand">
          <h1>云枢智学</h1>
          <p>注册即可免费学习全部路线、刷题与 AI 面试。</p>
        </div>
      </div>
      <div class="auth-right">
        <div class="auth-form">
          <h2>注册</h2>
          <p class="auth-sub">创建账号，开启学习</p>
          <div class="auth-tabs">
            <div class="auth-tab" onclick="go('login')">登录</div>
            <div class="auth-tab active">注册</div>
          </div>
          <div class="form-item"><label>手机号</label><input class="form-control" id="reg-phone" placeholder="请输入手机号"></div>
          <div class="form-item"><label>昵称</label><input class="form-control" id="reg-nick" placeholder="请输入昵称"></div>
          <div class="form-item"><label>密码</label><input class="form-control" type="password" id="reg-pwd" placeholder="6-20位密码"></div>
          <div class="form-item"><label>确认密码</label><input class="form-control" type="password" id="reg-pwd2" placeholder="再次输入密码"></div>
          <button class="btn btn-primary btn-block btn-lg mt-8" onclick="doRegister()">注 册</button>
          <div class="auth-switch">已有账号？<a href="javascript:void(0)" onclick="go('login')">返回登录</a></div>
        </div>
      </div>
    </div>`;
}

function doRegister() {
  const phone = val('reg-phone'), nick = val('reg-nick'), pwd = val('reg-pwd'), pwd2 = val('reg-pwd2');
  if (!/^1\d{10}$/.test(phone)) return toast('请输入正确的11位手机号', 'error');
  if (!nick) return toast('请输入昵称', 'error');
  if (pwd.length < 6 || pwd.length > 20) return toast('密码长度6-20位', 'error');
  if (pwd !== pwd2) return toast('两次密码不一致', 'error');
  DB.currentUser.nickname = nick;
  go('home'); toast('注册成功', 'success');
}

/* ---------- 首页 ---------- */
function pgHome() {
  const stats = DB._homeStats;
  const recent = DB.routes.find(r => r.id === DB._recentRoute?.routeId);
  const prog = recent ? routeProgress(recent.id) : null;
  const hotCourses = DB.courses.filter(c => c.status === 'enabled').slice(0, 4).map(c => ({
    ...c,
    stageName: DB.stages.find(s => s.id === c.stageId)?.name || '',
    subjName: DB.subjects.find(x => x.id === c.subjectId)?.name || '',
  }));

  return `
    <div class="c-intro">
      <h1 class="intro-title">系统化学习，从路线到实战</h1>
      <p class="intro-desc">AI 全栈、Agent 开发、Java 开发三大方向，按阶段学习 B 站优质课程，配套刷题练习与 AI 模拟面试，学得会、练得对、面得准。</p>
      <div class="intro-actions">
        <button class="btn btn-primary btn-lg" onclick="go('routes')">开始学习</button>
        <button class="btn btn-outline btn-lg" onclick="go('practice')">刷题练习</button>
      </div>
    </div>

    ${recent ? `
    <div class="continue-bar" onclick="openRoute(${recent.id})">
      <div class="continue-text">
        <div class="label">继续学习</div>
        <div class="name">${recent.name}</div>
      </div>
      <div class="continue-progress">
        <div class="progress"><div class="bar" style="width:${prog.percent}%"></div></div>
        <div class="pct">${prog.completed} / ${prog.total} 门课程 · ${prog.percent}%</div>
      </div>
      <button class="btn btn-primary btn-sm">继续</button>
    </div>` : ''}

    <div class="home-section">
      <div class="home-section-head">
        <h2>快速开始</h2>
        <div class="hs-desc">几步熟悉平台，快速进入学习状态</div>
      </div>
      <div class="action-cards">
        <div class="action-card" onclick="go('routes')">
          <div class="ac-icon" style="background:var(--c-primary-light);color:var(--c-primary)">路</div>
          <div class="ac-title">选择学习路线</div>
          <div class="ac-desc">跟着路线规划，一步一个脚印</div>
        </div>
        <div class="action-card" onclick="quickPractice()">
          <div class="ac-icon" style="background:var(--info-bg);color:var(--info)">题</div>
          <div class="ac-title">随机练习 10 题</div>
          <div class="ac-desc">随机抽取题目快速热身</div>
        </div>
        <div class="action-card" onclick="go('learningRecords')">
          <div class="ac-icon" style="background:var(--success-bg);color:var(--success)">续</div>
          <div class="ac-title">继续上次学习</div>
          <div class="ac-desc">续接未完成的练习</div>
        </div>
        <div class="action-card" onclick="go('interviewSetup')">
          <div class="ac-icon" style="background:var(--warning-bg);color:var(--warning)">面</div>
          <div class="ac-title">开始 AI 面试</div>
          <div class="ac-desc">多方向多难度，实时评分</div>
        </div>
      </div>
    </div>

    <div class="home-section">
      <div class="home-section-head">
        <h2>核心功能</h2>
        <div class="hs-desc">围绕「学 → 练 → 测」设计的完整闭环</div>
      </div>
      <div class="action-cards">
        <div class="action-card" onclick="go('routes')">
          <div class="ac-icon" style="background:var(--c-primary-light);color:var(--c-primary)">学</div>
          <div class="ac-title">学习路线</div>
          <div class="ac-desc">B 站优质课程，按序学，不迷路</div>
        </div>
        <div class="action-card" onclick="go('practice')">
          <div class="ac-icon" style="background:var(--info-bg);color:var(--info)">库</div>
          <div class="ac-title">海量题库</div>
          <div class="ac-desc">判断 / 单选 / 多选 / 简答，AI 智能批改简答题</div>
        </div>
        <div class="action-card" onclick="go('practice')">
          <div class="ac-icon" style="background:var(--success-bg);color:var(--success)">练</div>
          <div class="ac-title">刷题练习</div>
          <div class="ac-desc">顺序 / 随机模式，每题即时判分</div>
        </div>
        <div class="action-card" onclick="go('interviewSetup')">
          <div class="ac-icon" style="background:var(--warning-bg);color:var(--warning)">面</div>
          <div class="ac-title">AI 模拟面试</div>
          <div class="ac-desc">面试官追问式考核，生成能力报告</div>
        </div>
      </div>
    </div>

    <div class="home-section">
      <div class="home-section-head">
        <h2>我的学习</h2>
        <div class="hs-desc">坚持是最快的捷径</div>
      </div>
      <div class="learn-row">
        <div class="learn-panel">
          <div class="learn-stats-grid">
            <div class="home-stat-box">
              <div class="hs-label">连续学习天数</div>
              <div class="hs-val">${stats.streak}</div>
              <div class="hs-delta neutral">已坚持 ${stats.streak} 天</div>
            </div>
            <div class="home-stat-box">
              <div class="hs-label">正确率</div>
              <div class="hs-val">${stats.accuracy}%</div>
              <div class="hs-delta up">较上周 +5%</div>
            </div>
          </div>
          <div class="home-stat-box">
            <div class="hs-label">总练习数</div>
            <div class="hs-val">${stats.totalPractice}</div>
            <div class="hs-delta neutral">共 ${stats.totalQuestions.toLocaleString()} 题</div>
          </div>
          <div class="t-right mt-8">
            <a class="t-caption" href="javascript:void(0)" onclick="go('practiceRecords')">查看全部 →</a>
          </div>
        </div>
        <div class="learn-panel">
          <div class="flex-between mb-8">
            <h4 class="t-subheading">近 7 天练习</h4>
            <span class="t-caption">今日已刷 ${stats.weekData[6].count} 题</span>
          </div>
          <div class="week-chart">
            ${stats.weekData.map((d, i) => `
              <div class="wc-item">
                <div class="wc-val">${d.count}</div>
                <div class="wc-bar ${i === 6 ? 'today' : ''}" style="height:${Math.round(d.count * 2.5)}px"></div>
                <div class="wc-label">${d.day}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="home-section">
      <div class="home-section-head">
        <h2>热门课程</h2>
        <div class="hs-desc">大家都在学什么？</div>
      </div>
      <div class="hot-cards">
        ${hotCourses.map(c => `
          <div class="hot-card" onclick="openCourse(${c.id})">
            <div class="hc-top">
              <div class="hc-icon" style="background:var(--c-primary-light);color:var(--c-primary)">${(c.subjName || '?')[0]}</div>
              <div class="hc-info">
                <div class="hc-name">${c.title}</div>
                <div class="hc-sub">${c.stageName} · ${c.subjName}</div>
              </div>
            </div>
            <div class="hc-bottom">
              <span class="hc-stage">B 站视频课程</span>
              <span class="hc-count">去学习 →</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="home-section">
      <div class="home-section-head">
        <h2>学习路线</h2>
        <a class="more-link" href="javascript:void(0)" onclick="go('routes')">全部路线</a>
      </div>
      <div class="content-grid">
        ${DB.routes.filter(r => r.status === 'enabled').map(r => {
          const subj = DB.subjects.find(s => s.id === r.subjectId);
          const p = routeProgress(r.id);
          return `
            <div class="content-card" onclick="openRoute(${r.id})">
              <div class="card-thumb" style="background:${r.cover}">
                ${subj?.name || ''}
                <div class="thumb-badge">${r.stageIds.length} 阶段</div>
              </div>
              <div class="card-body">
                <h3>${r.name}</h3>
                <div class="meta"><span>${subj?.name}</span><span>完成 ${p.percent}%</span></div>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>`;
}

function footerHTML() {
  return `
    <footer class="c-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <div class="fb-logo">
            <div class="fb-icon">云</div>
            <h3>云枢智学</h3>
          </div>
          <p>AI 赋能的智能学习与面试训练平台，学得会、练得对、面得准。</p>
        </div>
        <div class="footer-links">
          <div class="footer-col">
            <h4>产品</h4>
            <a href="javascript:void(0)" onclick="go('routes')">学习路线</a>
            <a href="javascript:void(0)" onclick="go('practice')">题库练习</a>
            <a href="javascript:void(0)" onclick="go('interviewSetup')">AI 面试</a>
          </div>
          <div class="footer-col">
            <h4>支持</h4>
            <a href="javascript:void(0)">帮助中心</a>
            <a href="javascript:void(0)">意见反馈</a>
            <a href="javascript:void(0)">联系我们</a>
          </div>
          <div class="footer-col">
            <h4>关于</h4>
            <a href="javascript:void(0)">关于我们</a>
            <a href="javascript:void(0)">用户协议</a>
            <a href="javascript:void(0)">隐私政策</a>
          </div>
        </div>
      </div>
    </footer>`;
}

function sidebarHTML() {
  const uid = DB.currentUser.id;
  const route = DB.routes.find(r => r.id === DB._recentRoute?.routeId) || DB.routes[0];
  const courses = route.stageIds.flatMap(sid => DB.courses.filter(c => c.stageId === sid && c.status === 'enabled'));
  const done = courses.filter(c => DB._progress[uid]?.[c.id]?.completed).length;
  const pct = courses.length ? Math.round(done / courses.length * 100) : 0;

  let last = null;
  courses.forEach(c => {
    const p = DB._progress[uid]?.[c.id];
    if (p?.completed && (!last || (p.completedAt || '') > (DB._progress[uid]?.[last.id]?.completedAt || ''))) last = c;
  });

  return `
    <div class="side-card">
      <div class="side-card-head">
        <h4>课程学习清单</h4>
        <span class="t-caption">${done}/${courses.length}</span>
      </div>
      <div class="side-progress">
        <div class="progress"><div class="bar" style="width:${pct}%"></div></div>
      </div>
      <div class="side-course-list">
        ${courses.map(c => {
          const d = DB._progress[uid]?.[c.id]?.completed;
          return `
            <div class="side-course-item" onclick="openCourse(${c.id})">
              <div class="sci-check ${d ? 'done' : ''}">${d ? '✓' : ''}</div>
              <div class="sci-title">${c.title}</div>
            </div>`;
        }).join('')}
      </div>
    </div>
    ${last ? `
    <div class="side-card">
      <div class="side-card-head"><h4>上次学到</h4></div>
      <div class="side-last">
        <div class="sl-title">${last.title}</div>
        <div class="sl-meta">${DB._progress[uid]?.[last.id]?.completedAt || ''}</div>
        <button class="btn btn-primary btn-sm mt-8" onclick="openCourse(${last.id})">继续学习</button>
      </div>
    </div>` : ''}`;
}

function quickPractice() {
  let qs = DB.questions.filter(q => q.status === 'enabled');
  if (qs.length > 10) qs = [...qs].sort(() => Math.random() - 0.5).slice(0, 10);
  practice = { qs, idx: 0, ans: [], res: [] };
  go('practiceSession');
}

/* ---------- 路线列表 ---------- */
function pgRoutes() {
  return `
    <div class="flex-between mb-16"><div><h2 class="t-title">学习路线</h2><p class="page-sub">按学科方向选择路线，跟着阶段循序学习 B 站课程</p></div></div>
    ${DB.subjects.filter(s => s.status === 'enabled').map(subj => {
      const routes = DB.routes.filter(r => r.subjectId === subj.id && r.status === 'enabled');
      if (!routes.length) return '';
      return `
        <div class="section-head mt-16"><h2>${subj.name}</h2></div>
        ${routes.map(r => {
          const p = routeProgress(r.id);
          const stages = r.stageIds.map(id => DB.stages.find(s => s.id === id)).filter(Boolean);
          return `
            <div class="route-h-card mb-12" onclick="openRoute(${r.id})">
              <div class="rh-thumb" style="background:${r.cover}">
                <div class="rh-thumb-inner">
                  <div class="rh-thumb-icon">${subj.icon}</div>
                  <div class="rh-thumb-line"></div>
                  <div class="rh-thumb-label">${subj.name}</div>
                </div>
                <div class="thumb-badge">${stages.length} 阶段</div>
              </div>
              <div class="rh-info">
                <h3>${r.name}</h3>
                <div class="rh-desc">${r.description}</div>
                <div class="rh-meta">
                  <span>${stages.map(s => s.name).join(' / ')}</span>
                </div>
                <div class="rh-meta mt-4">
                  <span>${p.total} 门课程</span>
                  <span>已完成 ${p.completed} 门</span>
                  <span>完成度 ${p.percent}%</span>
                </div>
                <div class="rh-actions">
                  <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();openRoute(${r.id})">开始学习</button>
                  <button class="btn btn-outline btn-sm" onclick="event.stopPropagation();openRoute(${r.id})">查看详情</button>
                </div>
              </div>
            </div>`;
        }).join('')}`;
    }).join('')}`;
}

function openRoute(id) { routeId = id; go('routeDetail'); }

/* ---------- 路线详情 ---------- */
function pgRouteDetail() {
  const r = DB.routes.find(x => x.id === routeId);
  const subj = DB.subjects.find(s => s.id === r.subjectId);
  const stages = r.stageIds.map(id => DB.stages.find(s => s.id === id)).filter(Boolean);
  const prog = routeProgress(r.id);
  return `
    <div class="route-header">
      <div class="route-title-row">
        <h1>${r.name}</h1>
        <div class="flex gap-8">
          <button class="btn btn-outline btn-sm" onclick="go('routes')">返回列表</button>
        </div>
      </div>
      <div class="route-desc">${r.description}</div>
      <div class="route-stats">
        <div class="rs-item"><div class="rs-val">${stages.length}</div><div class="rs-label">阶段</div></div>
        <div class="rs-item"><div class="rs-val">${prog.total}</div><div class="rs-label">课程</div></div>
        <div class="rs-item"><div class="rs-val">${prog.completed}</div><div class="rs-label">已完成</div></div>
        <div class="rs-item"><div class="rs-val">${prog.percent}%</div><div class="rs-label">完成度</div></div>
      </div>
    </div>

    ${stages.map((stage, idx) => {
      const courses = DB.courses.filter(c => c.stageId === stage.id && c.status === 'enabled');
      const done = courses.filter(c => DB._progress[DB.currentUser.id]?.[c.id]?.completed).length;
      return `
        <div class="stage-block">
          <div class="stage-head" onclick="toggleStage(${stage.id})">
            <div class="stage-num">${idx + 1}</div>
            <div class="stage-name">${stage.name}</div>
            <div class="stage-meta">${done}/${courses.length} 已完成</div>
            <span class="t-caption" id="sarrow-${stage.id}">${idx === 0 ? '收起' : '展开'}</span>
          </div>
          <div class="stage-courses" id="sc-${stage.id}" style="display:${idx === 0 ? 'block' : 'none'}">
            ${courses.map(c => {
              const d = DB._progress[DB.currentUser.id]?.[c.id]?.completed;
              return `
                <div class="course-row">
                  <div class="course-name clickable" onclick="openCourse(${c.id})">${c.title}</div>
                  <div class="course-desc">${c.description}</div>
                  <div class="t-caption" style="white-space:nowrap;flex-shrink:0">${c.duration}</div>
                  <div class="course-status">
                    ${d ? '<span class="tag tag-success">已学完</span>' : '<span class="tag tag-gray">未学</span>'}
                  </div>
                  <div class="course-actions">
                    ${d
                      ? `<button class="btn btn-text btn-sm" onclick="toggleCourse(${c.id})">取消标记</button>`
                      : `<button class="btn btn-text btn-sm" onclick="toggleCourse(${c.id})">标记学完</button>`}
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>`;
    }).join('')}`;
}

function toggleStage(id) {
  const el = document.getElementById('sc-' + id);
  const arrow = document.getElementById('sarrow-' + id);
  const show = el.style.display === 'none';
  el.style.display = show ? 'block' : 'none';
  arrow.textContent = show ? '收起' : '展开';
}

function openCourse(id) {
  const c = DB.courses.find(x => x.id === id);
  openModal(`
    <div class="modal-header"><h3>${c.title}</h3><button class="drawer-close" onclick="closeModal()">x</button></div>
    <div class="modal-body">
      <p class="t-body-sm mb-12">${c.description}</p>
      <div class="p-16" style="background:var(--bg-hover);border-radius:var(--radius);text-align:center">
        <p class="t-body mb-8">该课程关联 B 站视频，点击下方按钮跳转观看</p>
        <a href="${c.bilibiliUrl}" target="_blank" class="btn btn-primary">前往 B 站观看</a>
      </div>
    </div>
    <div class="modal-footer"><button class="btn btn-outline" onclick="closeModal()">关闭</button></div>`);
}

function toggleCourse(id) {
  const uid = DB.currentUser.id;
  if (!DB._progress[uid]) DB._progress[uid] = {};
  const cur = DB._progress[uid][id];
  if (cur?.completed) { cur.completed = false; cur.completedAt = null; toast('已取消标记', 'info'); }
  else { DB._progress[uid][id] = { completed: true, completedAt: new Date().toLocaleString() }; toast('已标记学完', 'success'); }
  render();
}

/* ---------- 刷题设置 ---------- */
function pgPracticeSetup() {
  const subjects = DB.subjects.filter(s => s.status === 'enabled');
  const stages = DB.stages.filter(s => s.subjectId === quizSubject && s.status === 'enabled');
  const qCount = DB.questions.filter(q => q.stageId === quizStage && q.status === 'enabled').length;
  return `
    <div>
      <div class="page-head"><h2 class="t-title">刷题练习</h2><p class="page-sub">选择学科与阶段开始练习，支持顺序与随机两种模式，每题即时判分看解析</p></div>
      <div style="display:flex;gap:12px;align-items:stretch">
        <!-- 左列 -->
        <div style="flex:1;min-width:0">
          <div class="select-panel">
            <div class="panel-label">选择学科</div>
            <div class="select-options">
              ${subjects.map(s => `<div class="select-opt ${quizSubject === s.id ? 'active' : ''}" onclick="quizSubject=${s.id};quizStage=${DB.stages.find(st=>st.subjectId===s.id)?.id};render()">${s.name}</div>`).join('')}
            </div>
          </div>
          <div class="select-panel">
            <div class="panel-label">选择阶段</div>
            <div class="select-options">
              ${stages.map(s => {
                const cnt = DB.questions.filter(q => q.stageId === s.id && q.status === 'enabled').length;
                return `<div class="select-opt ${quizStage === s.id ? 'active' : ''}" onclick="quizStage=${s.id};render()">${s.name} <span class="t-caption">(${cnt}题)</span></div>`;
              }).join('')}
            </div>
          </div>
          <div class="select-panel">
            <div class="panel-label">刷题模式</div>
            <div class="select-options">
              <div class="select-opt ${quizMode === 'seq' ? 'active' : ''}" onclick="quizMode='seq';render()">顺序练习</div>
              <div class="select-opt ${quizMode === 'rnd' ? 'active' : ''}" onclick="quizMode='rnd';render()">随机抽题</div>
            </div>
          </div>
          <div class="select-panel">
            <div class="panel-label">单次题量</div>
            <div class="select-options">
              ${[5, 10, 20, 0].map(n => `<div class="select-opt ${quizCount === n ? 'active' : ''}" onclick="quizCount=${n};render()">${n === 0 ? '全部' : n + ' 题'}</div>`).join('')}
            </div>
          </div>

          <!-- 题目预览（开始按钮上方） -->
          <div class="card mt-12">
            <div class="card-header">
              <h4 class="t-subheading">本阶段题目预览</h4>
              <span class="t-caption">共 ${qCount} 题</span>
            </div>
            <div style="padding:4px 0">
              ${DB.questions.filter(q => q.stageId === quizStage && q.status === 'enabled').map((q, i) => `
                <div style="padding:8px 16px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--border-light)">
                  <span class="t-caption" style="width:20px;flex-shrink:0">${i + 1}</span>
                  ${tagForType(q.type)}
                  <span class="t-body-sm truncate" style="flex:1">${q.content}</span>
                </div>
              `).join('') || '<div class="empty-state" style="padding:24px"><p>暂无题目</p></div>'}
            </div>
          </div>

          <button class="btn btn-primary btn-lg btn-block mt-12" onclick="startQuiz()" ${qCount === 0 ? 'disabled' : ''}>
            ${qCount === 0 ? '该阶段暂无题目' : `开始练习 (${qCount} 题可用)`}
          </button>
        </div>

        <!-- 右列：各阶段正确率 -->
        <div style="width:280px;flex-shrink:0;display:flex;flex-direction:column">
          <div class="card" style="flex:1;display:flex;flex-direction:column">
            <div class="card-header">
              <h4 class="t-subheading">各阶段正确率</h4>
            </div>
            <div class="card-body">
              ${DB.stages.filter(s => s.subjectId === quizSubject && s.status === 'enabled').map(s => {
                const recs = DB.practiceRecords.filter(r => r.stageId === s.id);
                const avg = recs.length ? Math.round(recs.reduce((a, b) => a + b.accuracy, 0) / recs.length) : 0;
                return `
                  <div class="hbar">
                    <div class="hbar-head"><span>${s.name}</span><span class="t-bold">${recs.length ? avg + '%' : '暂无数据'}</span></div>
                    <div class="hbar-track"><div class="hbar-fill" style="width:${avg}%;background:${avg >= 80 ? 'var(--success)' : avg >= 60 ? 'var(--c-primary)' : avg > 0 ? 'var(--warning)' : 'var(--bg-deep)'}"></div></div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function startQuiz() {
  let qs = DB.questions.filter(q => q.stageId === quizStage && q.status === 'enabled');
  if (quizMode === 'rnd') qs = [...qs].sort(() => Math.random() - 0.5);
  if (quizCount > 0) qs = qs.slice(0, quizCount);
  practice = { qs, idx: 0, ans: [], res: [], startTime: Date.now() };
  go('practiceSession');
  startTimer();
}

let _timer = null;
function startTimer() {
  clearInterval(_timer);
  _timer = setInterval(() => {
    const el = document.getElementById('p-timer');
    if (!el || !practice) { clearInterval(_timer); return; }
    const sec = Math.floor((Date.now() - practice.startTime) / 1000);
    el.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  }, 1000);
}

function jumpQ(i) { practice.idx = i; render(); }
function prevQ() { if (practice.idx > 0) { practice.idx--; render(); } }

function quitPractice() {
  clearInterval(_timer);
  practice = null;
  go('practice');
  toast('练习已退出', 'info');
}

/* ---------- 答题 ---------- */
function pgPracticeSession() {
  const s = practice;
  if (!s || s.idx >= s.qs.length) { go('practiceSummary'); return ''; }
  const q = s.qs[s.idx];
  const answered = s.res[s.idx] !== undefined;
  const elapsed = s.startTime ? Math.floor((Date.now() - s.startTime) / 1000) : 0;
  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ss = String(elapsed % 60).padStart(2, '0');
  const stageName = DB.stages.find(x => x.id === quizStage)?.name || '';
  const subjName = DB.subjects.find(x => x.id === quizSubject)?.name || '';
  const doneCount = s.res.filter(r => r !== undefined).length;

  return `
    <div class="practice-layout">
      <!-- 左侧栏 -->
      <div class="practice-left">
        <div class="practice-left-card">
          <div class="practice-exit-row">
            <span class="exit-link" onclick="quitPractice()">← 退出</span>
            <span class="tag tag-blue">${quizMode === 'seq' ? '顺序练习' : '随机抽题'}</span>
          </div>
          <div class="practice-subject-title">${subjName} · ${stageName}</div>
          <div class="progress"><div class="bar" style="width:${Math.round(doneCount / s.qs.length * 100)}%"></div></div>
          <div class="practice-progress-info">
            <span>已完成 ${doneCount}/${s.qs.length}</span>
            <span class="practice-timer" id="p-timer">${mm}:${ss}</span>
          </div>

          <div class="answer-card">
            <div class="answer-card-head">答题卡</div>
            <div class="answer-card-legend">
              <div class="lg"><div class="lg-dot cur"></div>当前</div>
              <div class="lg"><div class="lg-dot ans"></div>已答</div>
              <div class="lg"><div class="lg-dot un"></div>未答</div>
            </div>
            <div class="answer-grid">
              ${s.qs.map((_, i) => {
                const cls = i === s.idx ? 'current' : s.res[i] !== undefined ? 'answered' : '';
                return `<div class="answer-num ${cls}" onclick="jumpQ(${i})">${i + 1}</div>`;
              }).join('')}
            </div>
          </div>

          <button class="btn btn-outline practice-end-btn" onclick="finishPractice()">结束练习</button>
        </div>
      </div>

      <!-- 右侧题目 -->
      <div class="practice-right">
        <div class="question-panel-full">
          <div class="q-header-row">
            <span class="q-step">第 ${s.idx + 1} 题</span>
            ${tagForType(q.type)}
          </div>
          <div class="q-text">${q.content}</div>
          ${q.type === 'judge' ? judgeUI(q, s, answered) : ''}
          ${q.type === 'single' ? singleUI(q, s, answered) : ''}
          ${q.type === 'multi' ? multiUI(q, s, answered) : ''}
          ${q.type === 'short' ? shortUI(q, s, answered) : ''}
          ${!answered
            ? `<button class="btn btn-primary btn-lg" onclick="submitAns()">提交答案</button>`
            : resultUI(q, s.res[s.idx])}
          <div class="q-nav-bottom">
            <button class="btn btn-outline" onclick="prevQ()" ${s.idx === 0 ? 'disabled' : ''}>← 上一题</button>
            <button class="btn btn-primary" onclick="${s.idx < s.qs.length - 1 ? 'nextQ()' : 'finishPractice()'}">${s.idx < s.qs.length - 1 ? '下一题 →' : '查看结果'}</button>
            <div class="spacer"></div>
            <span class="t-caption">${s.idx + 1} / ${s.qs.length}</span>
          </div>
        </div>
      </div>
    </div>`;
}

function tagForType(t) {
  const m = { judge: ['判断题', 'tag-info'], single: ['单选题', 'tag-blue'], multi: ['多选题', 'tag-warning'], short: ['简答题', 'tag-danger'] };
  return `<span class="tag ${m[t][1]}">${m[t][0]}</span>`;
}

function judgeUI(q, s, answered) {
  const sel = s.ans[s.idx];
  return `<div class="judge-btns">
    ${['对', '错'].map(v => {
      let cls = sel === v ? 'selected' : '';
      if (answered) {
        if (v === q.answer) cls = 'correct';
        else if (v === sel) cls = 'wrong';
      }
      return `<div class="judge-btn ${cls}" onclick="${answered ? '' : `pickAns('${v}')`}">${v === '对' ? '正确' : '错误'}</div>`;
    }).join('')}
  </div>`;
}

function singleUI(q, s, answered) {
  const sel = s.ans[s.idx], L = ['A','B','C','D'];
  return `<div class="q-options">${q.options.map((o, i) => {
    const l = L[i];
    let cls = sel === l ? 'selected' : '';
    if (answered) { if (l === q.answer) cls = 'correct'; else if (l === sel) cls = 'wrong'; }
    return `<div class="q-opt ${cls} ${answered ? 'disabled' : ''}" onclick="${answered ? '' : `pickAns('${l}')`}"><div class="opt-letter">${l}</div><div>${o}</div></div>`;
  }).join('')}</div>`;
}

function multiUI(q, s, answered) {
  let sel = s.ans[s.idx] || '', L = ['A','B','C','D'];
  return `<div class="q-options">${q.options.map((o, i) => {
    const l = L[i];
    let cls = sel.includes(l) ? 'selected' : '';
    if (answered) { if (q.answer.includes(l)) cls = 'correct'; else if (sel.includes(l)) cls = 'wrong'; }
    return `<div class="q-opt ${cls} ${answered ? 'disabled' : ''}" onclick="${answered ? '' : `toggleMulti('${l}')`}"><div class="opt-letter">${l}</div><div>${o}</div></div>`;
  }).join('')}</div>`;
}

function shortUI(q, s, answered) {
  return `
    <textarea class="q-textarea" id="short-ans" ${answered ? 'disabled' : ''} placeholder="请输入你的答案...">${s.ans[s.idx] || ''}</textarea>
    ${answered && q.refAnswer ? `<div class="mt-8"><p class="t-caption mb-4">参考答案</p><div class="t-body-sm">${q.refAnswer}</div></div>` : ''}`;
}

function pickAns(v) { practice.ans[practice.idx] = v; render(); }

function toggleMulti(l) {
  let sel = practice.ans[practice.idx] || '';
  sel = sel.includes(l) ? sel.replace(l, '') : sel + l;
  practice.ans[practice.idx] = sel.split('').sort().join('');
  render();
}

function submitAns() {
  const s = practice, q = s.qs[s.idx];
  if (q.type === 'short') {
    const v = document.getElementById('short-ans')?.value?.trim();
    if (!v) return toast('请输入答案', 'warning');
    s.ans[s.idx] = v;
    const pts = (q.scorePoints || '').split(';').filter(Boolean);
    const hit = pts.filter(p => v.includes(p)).length;
    const rate = pts.length ? hit / pts.length : 0.5;
    s.res[s.idx] = {
      result: rate >= 0.7 ? '对' : rate >= 0.3 ? '部分正确' : '错',
      aiComment: rate >= 0.7 ? '回答涵盖了主要知识点，整体不错。' : rate >= 0.3 ? '回答了部分要点，建议补充更多细节。' : '回答与参考答案差距较大，建议复习该知识点。',
    };
  } else {
    const a = s.ans[s.idx];
    if (!a) return toast('请先选择答案', 'warning');
    s.res[s.idx] = a === q.answer ? '对' : '错';
  }
  render();
}

function resultUI(q, r) {
  const v = typeof r === 'string' ? r : r.result;
  const cls = v === '对' ? 'pass' : v === '部分正确' ? 'partial' : 'fail';
  return `
    <div class="q-result ${cls}">
      <div class="result-title">${v === '对' ? '回答正确' : v === '部分正确' ? '部分正确' : '回答错误'}</div>
      <div class="result-detail">
        ${q.type !== 'short' ? `<p>正确答案：${q.answer}</p>` : ''}
        <p>解析：${q.analysis}</p>
        ${r.aiComment ? `<p class="mt-4">AI 点评：${r.aiComment}</p>` : ''}
      </div>
    </div>`;
}

function nextQ() { practice.idx++; render(); }
function finishPractice() { clearInterval(_timer); go('practiceSummary'); }

/* ---------- 练习结果 ---------- */
function pgPracticeSummary() {
  const s = practice;
  if (!s) return '<div class="empty-state"><p>暂无数据</p></div>';
  const correct = s.res.filter(r => (typeof r === 'string' ? r : r.result) === '对').length;
  const acc = Math.round(correct / s.qs.length * 100);

  // 保存记录
  DB.practiceRecords.unshift({
    id: Date.now(),
    stageName: DB.stages.find(x => x.id === quizStage)?.name || '',
    mode: quizMode === 'seq' ? '顺序练习' : '随机抽题',
    count: s.qs.length, correct, accuracy: acc,
    time: new Date().toLocaleString(),
    details: s.qs.map((q, i) => ({
      content: q.content, myAnswer: s.ans[i] || '',
      correctAnswer: q.answer || q.refAnswer || '',
      result: typeof s.res[i] === 'string' ? s.res[i] : s.res[i]?.result,
      analysis: q.analysis,
      aiComment: typeof s.res[i] === 'object' ? s.res[i]?.aiComment : undefined,
      type: q.type,
    })),
  });
  // 收录错题
  s.qs.forEach((q, i) => {
    const v = typeof s.res[i] === 'string' ? s.res[i] : s.res[i]?.result;
    if (v === '错' || v === '部分正确') {
      const ex = DB.wrongQuestions.find(w => w.qId === q.id);
      if (ex) { ex.wrongCount++; ex.lastWrongAt = new Date().toLocaleString(); ex.myLastAnswer = s.ans[i] || ''; }
      else DB.wrongQuestions.unshift({
        qId: q.id, subjectId: q.subjectId, stageId: q.stageId,
        stageName: DB.stages.find(x => x.id === q.stageId)?.name || '',
        type: q.type, content: q.content, options: q.options,
        answer: q.answer, analysis: q.analysis,
        refAnswer: q.refAnswer, scorePoints: q.scorePoints,
        myLastAnswer: s.ans[i] || '', wrongCount: 1,
        lastWrongAt: new Date().toLocaleString(), status: 'enabled',
        aiComment: typeof s.res[i] === 'object' ? s.res[i]?.aiComment : undefined,
      });
    }
  });

  return `
    <div class="practice-wrap">
      <div class="result-panel">
        <div class="result-score">${acc}%</div>
        <div class="result-label">本次练习正确率</div>
        <div class="result-stats">
          <div class="rs-item"><div class="rs-val">${s.qs.length}</div><div class="rs-label">总题数</div></div>
          <div class="rs-item"><div class="rs-val t-success">${correct}</div><div class="rs-label">答对</div></div>
          <div class="rs-item"><div class="rs-val t-danger">${s.qs.length - correct}</div><div class="rs-label">答错</div></div>
        </div>
        <div class="flex gap-8" style="justify-content:center">
          <button class="btn btn-primary" onclick="startQuiz()">再来一轮</button>
          <button class="btn btn-outline" onclick="go('wrongBook')">查看错题本</button>
          <button class="btn btn-outline" onclick="go('practiceRecords')">刷题记录</button>
        </div>
      </div>
    </div>`;
}

/* ---------- 错题本 ---------- */
function pgWrongBook() {
  const ws = DB.wrongQuestions;
  return `
    <div class="flex-between mb-12"><div><h2 class="t-title">错题本</h2><p class="page-sub">答错自动收录，重做答对自动移出，也可以手动移除</p></div><span class="t-body-sm t-muted">共 ${ws.length} 道</span></div>
    ${ws.length === 0 ? '<div class="empty-state"><p>暂无错题</p></div>' : ''}
    ${ws.map((w, i) => `
      <div class="list-card">
        <div class="lc-header">
          ${tagForType(w.type)}
          <span class="tag tag-gray">${w.stageName}</span>
          ${w.status !== 'enabled' ? '<span class="tag tag-gray">已停用</span>' : ''}
          <span class="t-caption" style="margin-left:auto">错 ${w.wrongCount} 次 · ${w.lastWrongAt}</span>
        </div>
        <div class="lc-body">
          <div class="t-body mb-8">${w.content}</div>
          ${w.options?.length ? w.options.map((o, j) => `<div class="t-body-sm" style="padding:1px 0">${'ABCD'[j]}. ${o}</div>`).join('') : ''}
          <div class="t-caption mt-8">我的答案：${w.myLastAnswer || '-'}　|　正确答案：${w.answer || '-'}</div>
          ${w.aiComment ? `<div class="t-body-sm mt-8" style="color:var(--warning)">AI 点评：${w.aiComment}</div>` : ''}
        </div>
        <div class="lc-footer">
          ${w.status === 'enabled' ? `<button class="btn btn-primary btn-sm" onclick="redoWrong(${i})">重做</button>` : ''}
          <button class="btn btn-outline btn-sm" onclick="showWrongDetail(${i})">查看解析</button>
          <button class="btn btn-outline btn-sm" onclick="DB.wrongQuestions.splice(${i},1);toast('已移出错题本','info');render()">移出</button>
        </div>
      </div>`).join('')}`;
}

let redoAns = '';
function redoWrong(idx) {
  const w = DB.wrongQuestions[idx]; redoAns = '';
  openModal(`
    <div class="modal-header"><h3>重做错题</h3><button class="drawer-close" onclick="closeModal()">x</button></div>
    <div class="modal-body">
      <div class="mb-8">${tagForType(w.type)}</div>
      <div class="t-body mb-12">${w.content}</div>
      ${w.type === 'judge' ? `<div class="judge-btns" id="redo-opts">
        <div class="judge-btn" id="redo-对" onclick="redoAns='对';this.parentNode.querySelectorAll('.judge-btn').forEach(e=>e.classList.remove('selected'));this.classList.add('selected')">正确</div>
        <div class="judge-btn" id="redo-错" onclick="redoAns='错';this.parentNode.querySelectorAll('.judge-btn').forEach(e=>e.classList.remove('selected'));this.classList.add('selected')">错误</div>
      </div>` : ''}
      ${(w.type === 'single' && w.options?.length) ? `<div class="q-options" id="redo-opts">
        ${w.options.map((o, j) => `<div class="q-opt" id="redo-${'ABCD'[j]}" onclick="redoAns='${'ABCD'[j]}';this.parentNode.querySelectorAll('.q-opt').forEach(e=>e.classList.remove('selected'));this.classList.add('selected')"><div class="opt-letter">${'ABCD'[j]}</div><div>${o}</div></div>`).join('')}
      </div>` : ''}
      ${w.type === 'short' ? '<textarea class="q-textarea" id="redo-short" placeholder="请输入答案..."></textarea>' : ''}
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">取消</button>
      <button class="btn btn-primary" onclick="submitRedo(${idx})">提交</button>
    </div>`);
}

function submitRedo(idx) {
  const w = DB.wrongQuestions[idx];
  if (w.type === 'short') {
    const v = document.getElementById('redo-short')?.value?.trim();
    if (!v) return toast('请输入答案', 'warning');
    DB.wrongQuestions.splice(idx, 1); closeModal(); render();
    toast('答对，已移出错题本', 'success'); return;
  }
  if (!redoAns) return toast('请选择答案', 'warning');
  if (redoAns === w.answer) {
    DB.wrongQuestions.splice(idx, 1); closeModal(); render();
    toast('答对，已移出错题本', 'success');
  } else {
    toast(`答错了，正确答案是 ${w.answer}`, 'error');
  }
}

function showWrongDetail(idx) {
  const w = DB.wrongQuestions[idx];
  openModal(`
    <div class="modal-header"><h3>题目解析</h3><button class="drawer-close" onclick="closeModal()">x</button></div>
    <div class="modal-body">
      <div class="t-body mb-8">${w.content}</div>
      ${w.options?.length ? w.options.map((o, j) => `<div class="t-body-sm mb-4">${'ABCD'[j]}. ${o}</div>`).join('') : ''}
      <div class="divider mt-8 mb-8"></div>
      <p class="t-body-sm"><strong>正确答案：</strong>${w.answer || w.refAnswer || '-'}</p>
      <p class="t-body-sm mt-8"><strong>解析：</strong>${w.analysis}</p>
      ${w.aiComment ? `<p class="t-body-sm mt-8"><strong>AI 点评：</strong>${w.aiComment}</p>` : ''}
    </div>
    <div class="modal-footer"><button class="btn btn-primary" onclick="closeModal()">关闭</button></div>`);
}

/* ---------- 刷题记录 ---------- */
function pgPracticeRecords() {
  return `
    <div class="flex-between mb-12"><div><h2 class="t-title">刷题记录</h2><p class="page-sub">查看历史练习成绩，可逐题回看作答与 AI 点评</p></div><span class="t-body-sm t-muted">${DB.practiceRecords.length} 条</span></div>
    ${DB.practiceRecords.map(r => `
      <div class="record-row">
        <div class="rec-time">${r.time}</div>
        <div class="rec-info">
          <div class="rec-title">${r.stageName} · ${r.mode}</div>
          <div class="rec-meta">共 ${r.count} 题 · 答对 ${r.correct} 题 · 正确率 ${r.accuracy}%</div>
        </div>
        <span class="tag ${r.accuracy >= 80 ? 'tag-success' : r.accuracy >= 60 ? 'tag-info' : 'tag-warning'}">${r.accuracy}%</span>
        <button class="btn btn-text btn-sm" onclick="showRecord(${r.id})">回看</button>
      </div>`).join('')}`;
}

function showRecord(id) {
  const r = DB.practiceRecords.find(x => x.id === id);
  if (!r) return;
  openModal(`
    <div class="modal-header"><h3>${r.stageName} · ${r.mode}</h3><button class="drawer-close" onclick="closeModal()">x</button></div>
    <div class="modal-body">
      <div class="flex gap-24 mb-12" style="justify-content:center">
        <div class="t-center"><div class="t-heading">${r.count}</div><div class="t-caption">总题数</div></div>
        <div class="t-center"><div class="t-heading t-success">${r.correct}</div><div class="t-caption">答对</div></div>
        <div class="t-center"><div class="t-heading t-primary">${r.accuracy}%</div><div class="t-caption">正确率</div></div>
      </div>
      ${r.details.map((d, i) => `
        <div class="report-q">
          <div class="rq-title">${i + 1}. ${d.content}
            <span class="tag ${d.result === '对' ? 'tag-success' : d.result === '部分正确' ? 'tag-warning' : 'tag-danger'}">${d.result || '-'}</span>
          </div>
          <div class="rq-answer">我的答案：${d.myAnswer}　|　正确答案：${d.correctAnswer}</div>
          <div class="rq-review">解析：${d.analysis || '-'}</div>
          ${d.aiComment ? `<div class="rq-followup"><div class="fu-tag">AI 点评</div><div class="t-body-sm">${d.aiComment}</div></div>` : ''}
        </div>`).join('')}
    </div>
    <div class="modal-footer"><button class="btn btn-primary" onclick="closeModal()">关闭</button></div>`, true);
}

/* ---------- AI 面试 ---------- */
function pgInterviewSetup() {
  const pool = DB.interviewQuestions.filter(q => q.subjectId === intvSubject && q.status === 'enabled');
  const maxCount = Math.min(pool.length, 10);
  const estMin = Math.ceil(intvCount * 3.5);
  return `
    <div>
      <div class="page-head"><h2 class="t-title">AI 模拟面试</h2><p class="page-sub">模拟真实面试场景，AI 面试官逐题提问与追问，面试结束后生成能力报告</p></div>
      <div style="display:flex;gap:12px;align-items:stretch">
        <!-- 左列 -->
        <div style="flex:1;min-width:0">
          <div class="card">
            <div class="card-body">
              <div class="form-item">
                <label>选择学科</label>
                <div class="select-options">
                  ${DB.subjects.filter(s => s.status === 'enabled').map(s => {
                    const cnt = DB.interviewQuestions.filter(q => q.subjectId === s.id && q.status === 'enabled').length;
                    return `<div class="select-opt ${intvSubject === s.id ? 'active' : ''}" onclick="intvSubject=${s.id};intvCount=Math.min(intvCount,${cnt});render()">${s.name} <span class="t-caption">(${cnt}题可抽)</span></div>`;
                  }).join('')}
                </div>
              </div>
              <div class="form-item">
                <label>选择难度</label>
                <div class="select-options">
                  <div class="select-opt ${intvDifficulty === 'easy' ? 'active' : ''}" onclick="intvDifficulty='easy';render()">简单</div>
                  <div class="select-opt ${intvDifficulty === 'normal' ? 'active' : ''}" onclick="intvDifficulty='normal';render()">中等</div>
                  <div class="select-opt ${intvDifficulty === 'hard' ? 'active' : ''}" onclick="intvDifficulty='hard';render()">困难</div>
                </div>
              </div>
              <div class="form-item">
                <label>题目数量</label>
                <div class="select-options">
                  ${[3, 5, 8, 10].map(n => `
                    <div class="select-opt ${intvCount === n ? 'active' : ''} ${n > maxCount ? 'disabled' : ''}"
                         onclick="${n <= maxCount ? `intvCount=${n};render()` : ''}"
                         style="${n > maxCount ? 'opacity:0.4;cursor:not-allowed' : ''}">${n} 题</div>
                  `).join('')}
                </div>
              </div>
              <div class="flex items-center gap-24 mb-16" style="padding:12px 16px;background:var(--bg-hover);border-radius:var(--radius)">
                <div><span class="t-caption">预计时长</span><div class="t-subheading">约 ${estMin} 分钟</div></div>
                <div><span class="t-caption">题目数量</span><div class="t-subheading">${intvCount} 题（含追问）</div></div>
                <div><span class="t-caption">难度</span><div class="t-subheading">${{easy:'简单',normal:'中等',hard:'困难'}[intvDifficulty]}</div></div>
              </div>

              <!-- 面试流程（开始按钮上方） -->
              <div class="card mb-12" style="border:1px solid var(--border-light)">
                <div class="card-header" style="padding:10px 14px"><h4 class="t-subheading">面试流程</h4></div>
                <div class="card-body" style="padding:12px 14px">
                  <div class="flex gap-8" style="align-items:flex-start">
                    ${[
                      ['1', '选题抽题', '从题库随机抽取'],
                      ['2', '逐题提问', '文字或语音作答'],
                      ['3', '智能追问', '每题追问一次'],
                      ['4', '生成报告', '评分与改进建议'],
                    ].map(([n, t, d], i) => `
                      <div style="flex:1;text-align:center">
                        <div style="width:24px;height:24px;border-radius:50%;background:var(--c-primary);color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;margin:0 auto 6px">${n}</div>
                        <div class="t-body-sm t-bold">${t}</div>
                        <div class="t-caption">${d}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>

              <button class="btn btn-primary btn-lg btn-block" onclick="startInterview()">开始面试</button>
            </div>
          </div>
        </div>

        <!-- 右列：各维度能力概览 -->
        <div style="width:280px;flex-shrink:0;display:flex;flex-direction:column">
          <div class="card" style="flex:1;display:flex;flex-direction:column">
            <div class="card-header">
              <h4 class="t-subheading">各维度能力概览</h4>
            </div>
            <div class="card-body">
              ${(() => {
                const dimScores = {};
                DB.interviewRecords.filter(r => r.report).forEach(r => {
                  r.report.dimensions.forEach(d => {
                    if (!dimScores[d.name]) dimScores[d.name] = [];
                    dimScores[d.name].push(d.score);
                  });
                });
                const dims = Object.entries(dimScores).map(([name, arr]) => ({
                  name, score: Math.round(arr.reduce((a, b) => a + b, 0) / arr.length),
                }));
                if (!dims.length) return '<div class="empty-state" style="padding:16px"><p>完成首次面试后展示能力概览</p></div>';
                return dims.map(d => `
                  <div class="hbar">
                    <div class="hbar-head"><span>${d.name}</span><span class="t-bold">${d.score} 分</span></div>
                    <div class="hbar-track"><div class="hbar-fill" style="width:${d.score}%;background:${d.score >= 80 ? 'var(--success)' : d.score >= 60 ? 'var(--c-primary)' : 'var(--warning)'}"></div></div>
                  </div>
                `).join('');
              })()}
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function startInterview() {
  const subj = DB.subjects.find(s => s.id === intvSubject);
  const pool = DB.interviewQuestions.filter(q => q.subjectId === intvSubject && q.status === 'enabled');
  if (!pool.length) return toast('该学科暂无可面试题目', 'warning');
  const qs = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(intvCount, pool.length));
  const estMin = Math.ceil(qs.length * 3.5);
  interview = {
    subjectId: intvSubject, qs, idx: 0,
    difficulty: intvDifficulty,
    estMin,
    timeoutMin: 5,
    startTime: Date.now(),
    msgs: [{ role: 'ai', text: `你好，欢迎参加「${subj.name}」模拟面试，共 ${qs.length} 题，每题有一次追问。\n\n第 1 题：${qs[0].content}` }],
    ans: [],
  };
  go('interviewChat');
  startItvTimer();
}

let _itvTimer = null;
function startItvTimer() {
  clearInterval(_itvTimer);
  _itvTimer = setInterval(() => {
    const el = document.getElementById('itv-timer');
    if (!el || !interview?.startTime) { clearInterval(_itvTimer); return; }
    const sec = Math.floor((Date.now() - interview.startTime) / 1000);
    el.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  }, 1000);
}

function pgInterviewChat() {
  const s = interview;
  if (!s) return '<div class="empty-state"><p>面试会话不存在</p></div>';
  const subj = DB.subjects.find(x => x.id === s.subjectId);
  const diffLabel = { easy: '简单难度', normal: '中等难度', hard: '困难难度' }[s.difficulty] || '中等难度';
  const elapsed = s.startTime ? Math.floor((Date.now() - s.startTime) / 1000) : 0;
  const emm = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ess = String(elapsed % 60).padStart(2, '0');
  const answeredCount = s.ans.filter(a => a?.question).length;

  return `
    <div class="itv-wrap">
      <!-- 顶部概要 -->
      <div class="itv-topbar">
        <div class="itv-back" onclick="quitInterview()">←</div>
        <div class="itv-title-area">
          <div class="itv-title-row">
            <h3>${subj?.name || ''} · ${diffLabel}</h3>
            <span class="tag tag-success">在线</span>
          </div>
          <div class="itv-subtitle">AI 模拟面试 · 支持文字与语音作答 · 根据回答实时追问并逐题评分</div>
        </div>
        <div class="itv-stats">
          <div class="itv-stat"><div class="is-label">当前进度</div><div class="is-val">${s.idx + 1}/${s.qs.length}</div></div>
          <div class="itv-stat"><div class="is-label">面试用时</div><div class="is-val" id="itv-timer">${emm}:${ess}</div></div>
          <div class="itv-stat"><div class="is-label">每题超时</div><div class="is-val">${s.timeoutMin}:00</div></div>
        </div>
        <div class="itv-actions">
          <button class="btn btn-outline btn-sm" onclick="toast('语音播报（原型模拟）','info')">播报</button>
          <button class="btn btn-sm" style="color:var(--danger);border-color:var(--danger-border)" onclick="quitInterview()">结束面试</button>
        </div>
      </div>

      <!-- 主体：左对话 + 右题目概要 -->
      <div class="itv-body">
        <div class="itv-chat-col">
          <div class="itv-chat-box">
            <div class="itv-chat-header">
              <div class="c-avatar">AI</div>
              <div class="itv-ch-info">
                <h4>AI 面试官</h4>
                <p>逐题提问 · 智能追问 · 即时点评</p>
              </div>
              <div class="itv-kbd">Enter 发送 · Shift + Enter 换行</div>
            </div>
            <div class="itv-chat-msgs" id="chat-msgs">
              ${s.msgs.map(m => `
                <div class="chat-msg ${m.role === 'ai' ? 'is-ai' : 'is-user'}">
                  <div class="msg-avatar">${m.role === 'ai' ? 'AI' : '我'}</div>
                  <div>
                    <div class="msg-bubble">${m.text.replace(/\n/g, '<br>')}</div>
                    <div class="t-caption mt-4" style="font-size:11px">${m.role === 'ai' ? new Date().toLocaleTimeString('zh-CN', {hour:'2-digit',minute:'2-digit'}) : ''}</div>
                  </div>
                </div>`).join('')}
            </div>
            <div class="itv-input-area">
              <div class="itv-input-hint">输入你的回答，Enter 发送，Shift+Enter 换行</div>
              <textarea id="chat-input" rows="2" placeholder="输入你的回答..." onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendAns()}"></textarea>
              <div class="itv-input-bottom">
                <span class="t-caption">Enter 发送 · Shift+Enter 换行</span>
                <div class="flex gap-8">
                  <button class="btn btn-outline" onclick="toggleVoice(this)" title="语音输入" id="voice-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>
                  </button>
                  <button class="btn btn-primary" onclick="sendAns()">发送 →</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="itv-sidebar">
          <div class="itv-side-card">
            <div class="isc-head">
              <h4>面试题目概要</h4>
            </div>
            <div class="itv-score-box">
              <div class="isb-val">—</div>
              <div class="isb-label">当前平均分（满分 10）</div>
            </div>
            <div class="itv-progress-row">
              <span class="ipr-label">已完成</span>
              <span class="ipr-val">${answeredCount}/${s.qs.length}</span>
            </div>
            <div class="itv-q-list">
              ${s.qs.map((q, i) => `
                <div class="itv-q-item ${i === s.idx ? 'active' : ''}" onclick="jumpIntvQ(${i})">
                  <div class="iq-num">${i + 1}</div>
                  <div class="iq-info">
                    <div class="iq-title">第 ${i + 1} 题 · ${q.dimension || '综合'}</div>
                  </div>
                  <div class="iq-status ${s.ans[i]?.question ? 'done' : ''}">${s.ans[i]?.question ? '已答' : '未答'}</div>
                </div>
              `).join('')}
            </div>
            <div class="itv-side-footer">
              <span>已用时间 ${emm}:${ess}</span>
              <span>每题限时 ${s.timeoutMin}:00</span>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function jumpIntvQ(i) {
  // 面试为顺序流程，仅视觉高亮当前题
  if (interview) interview.idx = i;
  render();
}

function toggleVoice(btn) {
  if (btn.classList.contains('recording')) {
    btn.classList.remove('recording');
    btn.style.color = ''; btn.style.borderColor = '';
    return;
  }
  btn.classList.add('recording');
  btn.style.color = 'var(--danger)';
  btn.style.borderColor = 'var(--danger-border)';
  toast('语音识别中...（原型模拟）', 'info');
  setTimeout(() => {
    btn.classList.remove('recording');
    btn.style.color = ''; btn.style.borderColor = '';
    const ta = document.getElementById('chat-input');
    if (ta) {
      ta.value = '（语音输入模拟）我认为这个问题的关键在于...';
      toast('语音已转文字，请确认后发送', 'success');
    }
  }, 2000);
}

function sendAns() {
  const s = interview;
  const ta = document.getElementById('chat-input');
  const text = ta?.value?.trim();
  if (!text) return toast('请输入回答', 'warning');
  s.msgs.push({ role: 'user', text }); ta.value = '';
  s.ans[s.idx] = { ...(s.ans[s.idx] || {}), [s.ans[s.idx]?.question ? 'followup' : 'question']: text };
  render(); scrollChat();

  setTimeout(() => {
    const q = s.qs[s.idx];
    if (!s.ans[s.idx]?.followup) {
      const fus = [
        '你提到的这一点很好，能否结合实际场景再详细说明一下？',
        '那么在边界情况下你会怎么处理？',
        '能补充一下具体的技术细节吗？',
        '这个回答不错，换一个角度——如果团队成员对此有不同看法，你会如何沟通？',
      ];
      s.msgs.push({ role: 'ai', text: `谢谢。\n\n追问：${fus[Math.floor(Math.random() * fus.length)]}` });
    } else {
      if (s.idx < s.qs.length - 1) {
        s.idx++;
        s.msgs.push({ role: 'ai', text: `好的。\n\n第 ${s.idx + 1} 题：${s.qs[s.idx].content}` });
      } else {
        s.msgs.push({ role: 'ai', text: '面试结束，正在生成报告...' });
        render(); scrollChat();
        setTimeout(genReport, 1200); return;
      }
    }
    render(); scrollChat();
  }, 1000);
}

function scrollChat() {
  const el = document.getElementById('chat-msgs');
  if (el) el.scrollTop = el.scrollHeight;
}

function quitInterview() {
  clearInterval(_itvTimer);
  if (interview) {
    DB.interviewRecords.unshift({
      id: Date.now(), subjectId: interview.subjectId,
      subjectName: DB.subjects.find(s => s.id === interview.subjectId)?.name || '',
      questionCount: interview.qs.length, status: 'incomplete', score: null,
      time: new Date().toLocaleString(), report: null,
    });
  }
  interview = null; go('interviewSetup');
  toast('面试已退出，本场记为未完成', 'warning');
}

function genReport() {
  clearInterval(_itvTimer);
  const s = interview;
  const subj = DB.subjects.find(x => x.id === s.subjectId);
  const dims = {};
  s.qs.forEach(q => {
    const d = q.dimension || '综合能力';
    if (!dims[d]) dims[d] = [];
    dims[d].push(65 + Math.floor(Math.random() * 30));
  });
  const dimArr = Object.entries(dims).map(([name, scores]) => ({
    name, score: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
  }));
  const total = Math.round(dimArr.reduce((a, b) => a + b.score, 0) / dimArr.length);

  const report = {
    totalScore: total,
    dimensions: dimArr,
    suggestions: [
      '建议针对薄弱维度加强系统学习与练习',
      '面试表达时注意逻辑清晰，可使用 STAR 法则组织回答',
      '多关注技术底层原理，提升回答深度',
      '建议增加项目实战经验，积累真实案例用于面试表达',
    ],
    questions: s.qs.map((q, i) => ({
      question: q.content,
      myAnswer: s.ans[i]?.question || '',
      myFollowupAnswer: s.ans[i]?.followup || '',
      review: '回答方向正确，展现了对该知识点的基本理解。建议进一步深入细节，补充具体示例。',
      dimension: q.dimension || '综合能力',
      score: 65 + Math.floor(Math.random() * 30),
    })),
  };

  DB.interviewRecords.unshift({
    id: Date.now(), subjectId: s.subjectId,
    subjectName: subj?.name || '', questionCount: s.qs.length,
    status: 'completed', score: total,
    time: new Date().toLocaleString(), report,
  });
  interview.report = report;
  go('interviewReport');
}

/* ---------- 面试报告 ---------- */
function pgInterviewReport() {
  const r = interview?.report;
  if (!r) return '<div class="empty-state"><p>报告不存在</p></div>';
  return `
    <div class="report-wrap">
      <div class="flex-between mb-12">
        <h2 class="t-title">面试报告</h2>
        <button class="btn btn-outline btn-sm" onclick="go('interviewRecords')">返回面试记录</button>
      </div>
      <div class="report-score-card">
        <div class="score-block">
          <div class="score-val">${r.totalScore}</div>
          <div class="score-label">综合得分</div>
        </div>
        <div class="score-dims">
          ${r.dimensions.map(d => `
            <div class="dim-row">
              <div class="dim-name">${d.name}</div>
              <div class="progress"><div class="bar ${d.score >= 80 ? 'success' : d.score < 60 ? 'warning' : ''}" style="width:${d.score}%"></div></div>
              <div class="dim-val">${d.score}</div>
            </div>`).join('')}
        </div>
      </div>

      <div class="report-section">
        <h3>改进建议</h3>
        <ul class="suggest-list">${r.suggestions.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>

      <div class="report-section">
        <h3>逐题点评</h3>
        ${r.questions.map((q, i) => `
          <div class="report-q">
            <div class="rq-title">
              <span class="tag tag-info">${q.dimension}</span>
              ${i + 1}. ${q.question}
              <span class="tag ${q.score >= 80 ? 'tag-success' : q.score >= 60 ? 'tag-blue' : 'tag-warning'}">${q.score} 分</span>
            </div>
            <div class="rq-answer"><strong>我的回答：</strong>${q.myAnswer || '-'}</div>
            ${q.myFollowupAnswer ? `
              <div class="rq-followup">
                <div class="fu-tag">追问回答</div>
                <div class="rq-answer">${q.myFollowupAnswer}</div>
              </div>` : ''}
            <div class="rq-review"><strong>面试官点评：</strong>${q.review}</div>
          </div>`).join('')}
      </div>
    </div>`;
}

/* ---------- 面试记录 ---------- */
function pgInterviewRecords() {
  return `
    <div class="flex-between mb-12"><div><h2 class="t-title">面试记录</h2><p class="page-sub">查看历史面试成绩与报告，追踪能力提升轨迹</p></div><span class="t-body-sm t-muted">${DB.interviewRecords.length} 条</span></div>
    ${DB.interviewRecords.map(r => `
      <div class="record-row">
        <div class="rec-time">${r.time}</div>
        <div class="rec-info">
          <div class="rec-title">${r.subjectName} · ${r.questionCount} 题</div>
          <div class="rec-meta">${r.status === 'completed' ? '已完成' : '未完成'}</div>
        </div>
        ${r.status === 'completed'
          ? `<span class="tag ${r.score >= 80 ? 'tag-success' : r.score >= 60 ? 'tag-info' : 'tag-warning'}">${r.score} 分</span>
             <button class="btn btn-text btn-sm" onclick="viewReport(${r.id})">查看报告</button>`
          : '<span class="tag tag-gray">未完成</span>'}
      </div>`).join('')}`;
}

function viewReport(id) {
  const r = DB.interviewRecords.find(x => x.id === id);
  if (!r?.report) return;
  interview = { subjectId: r.subjectId, report: r.report };
  go('interviewReport');
}

/* ---------- 学习记录 ---------- */
function pgLearningRecords() {
  const uid = DB.currentUser.id;
  return `
    <div class="page-head"><h2 class="t-title">学习记录</h2><p class="page-sub">按路线和阶段查看学习进度，掌握每门课程的完成情况</p></div>
    ${DB.routes.filter(r => r.status === 'enabled').map(route => {
      const prog = routeProgress(route.id);
      return `
        <div class="card mb-8">
          <div class="card-header">
            <h4 class="t-subheading">${route.name}</h4>
            <div class="flex items-center gap-8">
              <div class="progress" style="width:100px"><div class="bar" style="width:${prog.percent}%"></div></div>
              <span class="t-caption">${prog.completed}/${prog.total} 门 · ${prog.percent}%</span>
            </div>
          </div>
          <div style="padding:4px 0">
            ${route.stageIds.map(sid => {
              const stage = DB.stages.find(s => s.id === sid);
              const courses = DB.courses.filter(c => c.stageId === sid && c.status === 'enabled');
              return courses.map(c => {
                const d = DB._progress[uid]?.[c.id]?.completed;
                return `
                  <div class="course-row" style="padding-left:16px">
                    <div class="course-name">${stage?.name} / ${c.title}</div>
                    <div class="course-status">
                      ${d ? `<span class="tag tag-success">已学完</span>` : '<span class="tag tag-gray">未学</span>'}
                    </div>
                    <div class="t-caption">${d ? DB._progress[uid][c.id]?.completedAt || '' : ''}</div>
                  </div>`;
              }).join('');
            }).join('')}
          </div>
        </div>`;
    }).join('')}`;
}

/* ---------- 个人中心 ---------- */
function pgProfile() {
  const u = DB.currentUser;
  return `
    <div class="profile-wrap">
      <div class="page-head"><h2 class="t-title">个人信息</h2><p class="page-sub">管理你的昵称、头像与账号安全</p></div>
      <div class="profile-card">
        <div class="profile-head">
          <div class="c-avatar xl">${u.nickname[0]}</div>
          <div>
            <div class="t-heading">${u.nickname}</div>
            <div class="t-body-sm t-muted">${u.phone}</div>
          </div>
          <button class="btn btn-outline btn-sm" style="margin-left:auto" onclick="editProfile()">编辑资料</button>
        </div>
        <div class="form-item"><label>手机号</label><input class="form-control" value="${u.phone}" disabled><div class="form-hint">手机号作为登录账号不可修改</div></div>
        <div class="form-item"><label>昵称</label><input class="form-control" value="${u.nickname}" disabled></div>
      </div>

      <div class="profile-card">
        <h3 class="t-subheading mb-12">修改密码</h3>
        <div class="form-item"><label>原密码</label><input class="form-control" type="password" id="pwd-old" placeholder="请输入原密码"></div>
        <div class="form-item"><label>新密码</label><input class="form-control" type="password" id="pwd-new" placeholder="6-20位密码"></div>
        <div class="form-item"><label>确认新密码</label><input class="form-control" type="password" id="pwd-new2" placeholder="再次输入新密码"></div>
        <button class="btn btn-primary" onclick="changePwd()">修改密码</button>
      </div>

      <div class="t-center mt-24">
        <button class="btn btn-outline" onclick="go('login');toast('已退出登录','info')">退出登录</button>
      </div>
    </div>`;
}

function editProfile() {
  openModal(`
    <div class="modal-header"><h3>编辑资料</h3><button class="drawer-close" onclick="closeModal()">x</button></div>
    <div class="modal-body">
      <div class="form-item"><label>昵称</label><input class="form-control" id="edit-nick" value="${DB.currentUser.nickname}"></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">取消</button>
      <button class="btn btn-primary" onclick="DB.currentUser.nickname=document.getElementById('edit-nick').value||DB.currentUser.nickname;closeModal();render();toast('已保存','success')">保存</button>
    </div>`);
}

function changePwd() {
  const old = val('pwd-old'), pwd = val('pwd-new'), pwd2 = val('pwd-new2');
  if (!old) return toast('请输入原密码', 'warning');
  if (pwd.length < 6 || pwd.length > 20) return toast('新密码长度6-20位', 'warning');
  if (pwd !== pwd2) return toast('两次密码不一致', 'warning');
  toast('密码修改成功', 'success');
  ['pwd-old', 'pwd-new', 'pwd-new2'].forEach(id => { const e = document.getElementById(id); if (e) e.value = ''; });
}

/* ---------- Helpers ---------- */
function routeProgress(id) {
  const r = DB.routes.find(x => x.id === id);
  if (!r) return { completed: 0, total: 0, percent: 0 };
  const uid = DB.currentUser.id;
  let total = 0, done = 0;
  r.stageIds.forEach(sid => {
    const cs = DB.courses.filter(c => c.stageId === sid && c.status === 'enabled');
    total += cs.length;
    done += cs.filter(c => DB._progress[uid]?.[c.id]?.completed).length;
  });
  return { completed: done, total, percent: total ? Math.round(done / total * 100) : 0 };
}

function val(id) { return document.getElementById(id)?.value?.trim() || ''; }

function openModal(html, large) {
  const el = document.getElementById('modal-overlay');
  el.innerHTML = `<div class="modal ${large ? 'lg' : ''}" onclick="event.stopPropagation()">${html}</div>`;
  el.classList.add('open');
}

function closeModal() {
  const el = document.getElementById('modal-overlay');
  el.classList.remove('open');
  setTimeout(() => el.innerHTML = '', 200);
}

function toast(msg, type = 'info') {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s'; setTimeout(() => t.remove(), 300); }, 2500);
}

render();
