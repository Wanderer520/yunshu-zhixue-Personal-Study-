/* 云枢智学 — 管理后台逻辑（Arco Design 风格） */

let aPage = 'login';
let editItem = null;

function go(p) { aPage = p; window.scrollTo(0, 0); render(); }

function render() {
  const el = document.getElementById('app');
  const map = {
    login: pgLogin, dashboard: () => layout(pgDashboard(), '数据看板'),
    subjects: () => layout(pgSubjects(), '学科管理'),
    courses: () => layout(pgCourses(), 'B站课程库'),
    routes: () => layout(pgRoutes(), '学习路线管理'),
    questions: () => layout(pgQuestions(), '刷题题库'),
    interviewQs: () => layout(pgInterviewQs(), '面试题库'),
    students: () => layout(pgStudents(), '学员管理'),
    users: () => layout(pgUsers(), '系统用户管理'),
    roles: () => layout(pgRoles(), '角色管理'),
    logs: () => layout(pgLogs(), '操作日志'),
  };
  el.innerHTML = (map[aPage] || map.dashboard)();
}

function layout(content, title) {
  const menus = [
    ['数据统计', [['dashboard', '数据看板', '▤']]],
    ['内容管理', [['subjects', '学科管理', '□'], ['courses', 'B站课程库', '▷'], ['routes', '学习路线', '→'], ['questions', '刷题题库', '?'], ['interviewQs', '面试题库', '!']]],
    ['用户与权限', [['students', '学员管理', '○'], ['users', '系统用户', '●'], ['roles', '角色管理', '◆']]],
    ['系统', [['logs', '操作日志', '≡']]],
  ];
  return `
    <div class="b-layout">
      <aside class="b-sidebar">
        <div class="b-logo">云枢智学 · 管理后台</div>
        <nav class="b-menu">
          ${menus.map(([group, items]) => `
            <div class="b-menu-group">${group}</div>
            ${items.map(([k, label, icon]) => `
              <a href="javascript:void(0)" onclick="go('${k}')" class="${aPage === k ? 'active' : ''}">
                <span class="mi-icon">${icon}</span>${label}
              </a>`).join('')}
          `).join('')}
        </nav>
      </aside>
      <div class="b-content-wrap">
        <div class="b-topbar">
          <h3>${title}</h3>
          <a class="t-caption t-muted" href="index.html">学员端</a>
          <div class="b-user" onclick="toast('管理员：${DB.currentAdmin.name}', 'info')">
            <div class="c-avatar">${DB.currentAdmin.name[0]}</div>
            <span class="t-body-sm">${DB.currentAdmin.name}</span>
          </div>
        </div>
        <div class="b-main">${content}</div>
        ${adminFooter()}
      </div>
      <div id="drawer-overlay" class="drawer-overlay" onclick="closeDrawer()"></div>
      <div id="drawer" class="drawer"></div>
    </div>`;
}

/* ---------- 登录 ---------- */
function pgLogin() {
  return `
    <div class="auth-wrap">
      <div class="auth-left" style="background:var(--b-primary)">
        <div class="auth-brand">
          <h1>云枢智学</h1>
          <p>管理后台 · 内容管理、学员管理与数据看板，运营尽在掌握。</p>
        </div>
      </div>
      <div class="auth-right">
        <div class="auth-form">
          <h2>管理后台登录</h2>
          <p class="auth-sub">使用管理员账号登录</p>
          <div class="form-item"><label>账号</label><input class="form-control" value="admin"></div>
          <div class="form-item"><label>密码</label><input class="form-control" type="password" value="123456"></div>
          <button class="btn btn-b-primary btn-block btn-lg mt-8" onclick="go('dashboard')">登 录</button>
          <div class="auth-switch"><a href="index.html">返回学员端</a></div>
        </div>
      </div>
    </div>`;
}

/* ---------- 数据看板 ---------- */
function pgDashboard() {
  return `
    <div class="flex-between mb-12">
      <div></div>
      <select class="form-control" style="width:120px"><option>近7天</option><option>近30天</option><option>今日</option></select>
    </div>
    <div class="stat-grid">
      ${[
        ['学员总数', DB.students.length, '+2 较上周', 'up'],
        ['学习完成率', '67%', '+5%', 'up'],
        ['刷题正确率', '72%', '-2%', 'down'],
        ['面试平均分', '78', '+3', 'up'],
      ].map(([l, v, d, dir]) => `
        <div class="stat-box">
          <div class="stat-label">${l}</div>
          <div class="stat-val">${v}</div>
          <div class="stat-delta ${dir}">${d}</div>
        </div>`).join('')}
    </div>
    <div class="chart-grid">
      <div class="b-card">
        <div class="b-card-header"><h4>日趋势 · 刷题次数</h4></div>
        <div class="b-card-body">
          <div class="mini-bar-chart">
            ${[['12/13',15],['12/14',22],['12/15',18],['12/16',28],['12/17',25],['12/18',32],['12/19',20]].map(([l, v]) => `
              <div class="mb-group">
                <div class="mb-val">${v}</div>
                <div class="mb-bar" style="height:${v * 3.5}px"></div>
                <div class="mb-label">${l}</div>
              </div>`).join('')}
          </div>
        </div>
      </div>
      <div class="b-card">
        <div class="b-card-header"><h4>能力维度均分</h4></div>
        <div class="b-card-body">
          ${[['基础知识',82],['编程能力',75],['项目经验',72],['表达能力',85],['综合能力',78]].map(([n, s]) => `
            <div class="hbar">
              <div class="hbar-head"><span>${n}</span><span class="t-bold">${s}</span></div>
              <div class="hbar-track"><div class="hbar-fill" style="width:${s}%;background:${s >= 80 ? 'var(--success)' : s >= 70 ? 'var(--b-primary)' : 'var(--warning)'}"></div></div>
            </div>`).join('')}
        </div>
      </div>
    </div>
    <div class="chart-grid">
      <div class="b-card">
        <div class="b-card-header"><h4>学科排行 · 刷题正确率</h4></div>
        <div class="b-card-body">
          ${[['AI全栈开发',75],['Agent开发',68],['Java开发',72]].map(([n, v]) => `
            <div class="hbar">
              <div class="hbar-head"><span>${n}</span><span class="t-bold">${v}%</span></div>
              <div class="hbar-track"><div class="hbar-fill" style="width:${v}%"></div></div>
            </div>`).join('')}
        </div>
      </div>
      <div class="b-card">
        <div class="b-card-header"><h4>错题分布 · 按题型</h4></div>
        <div class="b-card-body">
          ${[['判断题',15,'var(--info)'],['单选题',35,'var(--b-primary)'],['多选题',25,'var(--warning)'],['简答题',25,'var(--danger)']].map(([n, v, c]) => `
            <div class="hbar">
              <div class="hbar-head"><span>${n}</span><span class="t-bold">${v}%</span></div>
              <div class="hbar-track"><div class="hbar-fill" style="width:${v}%;background:${c}"></div></div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
}

/* ---------- 通用表格页头 ---------- */
function tableHeader(title, extra) {
  return `<div class="flex-between mb-12"><h3 class="t-heading">${title}</h3>${extra || ''}</div>`;
}

function filterBar(html) {
  return `<div class="b-card"><div class="b-card-body" style="padding:12px 16px"><div class="filter-bar">${html}</div></div></div>`;
}

function tableCard(headers, rows) {
  return `
    <div class="b-card">
      <div class="table-wrap">
        <table>
          <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

function statusTag(status) {
  return status === 'enabled' || status === 'normal'
    ? '<span class="tag tag-success">启用</span>'
    : '<span class="tag tag-danger">停用</span>';
}

/* ---------- 学科管理 ---------- */
function pgSubjects() {
  return tableHeader('学科管理', `<button class="btn btn-b-primary btn-sm" onclick="editSubject()">+ 新增</button>`)
    + filterBar(`<input class="form-control input-search" placeholder="搜索学科名称...">`)
    + tableCard(['ID', '名称', '简介', '面试抽题数', '排序', '状态', '操作'],
      DB.subjects.map(s => `<tr>
        <td class="seq">${s.id}</td>
        <td class="t-bold">${s.name}</td>
        <td class="t-muted" style="max-width:240px">${s.description}</td>
        <td>${s.interviewCount} 题</td>
        <td>${s.sort}</td>
        <td>${statusTag(s.status)}</td>
        <td><div class="table-actions">
          <button class="btn btn-text btn-sm" onclick="editSubject(${s.id})">编辑</button>
          <button class="btn btn-text btn-sm" onclick="toggleSubjStatus(${s.id})">${s.status === 'enabled' ? '停用' : '启用'}</button>
        </div></td>
      </tr>`).join(''));
}

function editSubject(id) {
  const s = id ? DB.subjects.find(x => x.id === id) : null;
  editItem = s;
  openDrawer(s ? '编辑学科' : '新增学科', `
    <div class="form-item"><label class="required">名称</label><input class="form-control" id="d-name" value="${s?.name || ''}"></div>
    <div class="form-row">
      <div class="form-item"><label>图标</label><input class="form-control" id="d-icon" value="${s?.icon || ''}" placeholder="单字符，如 A"></div>
      <div class="form-item"><label>面试抽题数</label><input class="form-control" id="d-count" type="number" value="${s?.interviewCount || 5}"><div class="form-hint">每场面试抽题数量，默认 5</div></div>
    </div>
    <div class="form-item"><label>简介</label><textarea class="form-control" id="d-desc" rows="3">${s?.description || ''}</textarea></div>
    <div class="form-item"><label>排序</label><input class="form-control" id="d-sort" type="number" value="${s?.sort || 1}"></div>
  `, () => {
    const name = val('d-name');
    if (!name) return toast('请输入学科名称', 'warning');
    const data = {
      name, icon: val('d-icon') || '',
      description: val('d-desc'),
      interviewCount: parseInt(val('d-count')) || 5,
      sort: parseInt(val('d-sort')) || 1,
    };
    if (editItem) Object.assign(editItem, data);
    else DB.subjects.push({ id: Date.now(), status: 'enabled', ...data });
    closeDrawer(); render(); toast('已保存', 'success');
  });
}

function toggleSubjStatus(id) {
  const s = DB.subjects.find(x => x.id === id);
  s.status = s.status === 'enabled' ? 'disabled' : 'enabled';
  render(); toast(s.status === 'enabled' ? '已启用' : '已停用', 'info');
}

/* ---------- B站课程库 ---------- */
function pgCourses() {
  return tableHeader('B站课程库', `<button class="btn btn-b-primary btn-sm" onclick="editCourse()">+ 新增</button>`)
    + filterBar(`
      <select class="form-control"><option>全部学科</option>${DB.subjects.map(s => `<option>${s.name}</option>`).join('')}</select>
      <select class="form-control"><option>全部阶段</option>${DB.stages.map(s => `<option>${s.name}</option>`).join('')}</select>
      <input class="form-control input-search" placeholder="搜索课程标题...">`)
    + tableCard(['ID', '课程标题', '所属阶段', 'B站链接', '排序', '状态', '操作'],
      DB.courses.map(c => {
        const st = DB.stages.find(s => s.id === c.stageId);
        return `<tr>
          <td class="seq">${c.id}</td>
          <td class="t-bold">${c.title}</td>
          <td>${st?.name || '-'}</td>
          <td><a href="${c.bilibiliUrl}" target="_blank" class="t-body-sm">${c.bilibiliUrl.substring(0, 36)}...</a></td>
          <td>${c.sort}</td>
          <td>${statusTag(c.status)}</td>
          <td><div class="table-actions">
            <button class="btn btn-text btn-sm" onclick="editCourse(${c.id})">编辑</button>
            <button class="btn btn-text btn-sm" onclick="toggleCourse(${c.id})">${c.status === 'enabled' ? '停用' : '启用'}</button>
          </div></td>
        </tr>`;
      }).join(''));
}

function editCourse(id) {
  const c = id ? DB.courses.find(x => x.id === id) : null;
  editItem = c;
  openDrawer(c ? '编辑课程' : '新增课程', `
    <div class="form-row">
      <div class="form-item"><label class="required">学科</label>
        <select class="form-control" id="d-subj" onchange="updateStageSel()">
          ${DB.subjects.map(s => `<option value="${s.id}" ${c?.subjectId === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-item"><label class="required">阶段</label>
        <select class="form-control" id="d-stage">
          ${DB.stages.filter(s => s.subjectId === (c?.subjectId || 1)).map(s => `<option value="${s.id}" ${c?.stageId === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-item"><label class="required">课程标题</label><input class="form-control" id="d-title" value="${c?.title || ''}"></div>
    <div class="form-item"><label class="required">B站视频链接</label><input class="form-control" id="d-url" value="${c?.bilibiliUrl || ''}" placeholder="https://www.bilibili.com/video/..."></div>
    <div class="form-row">
      <div class="form-item"><label>排序</label><input class="form-control" id="d-sort" type="number" value="${c?.sort || 1}"></div>
    </div>
    <div class="form-item"><label>简介</label><textarea class="form-control" id="d-desc" rows="3">${c?.description || ''}</textarea></div>
  `, () => {
    const title = val('d-title'), url = val('d-url');
    if (!title) return toast('请输入课程标题', 'warning');
    if (!url) return toast('请输入B站链接', 'warning');
    const data = {
      title, bilibiliUrl: url,
      stageId: parseInt(val('d-stage')), subjectId: parseInt(val('d-subj')),
      sort: parseInt(val('d-sort')) || 1,
      description: val('d-desc'),
    };
    if (editItem) Object.assign(editItem, data);
    else DB.courses.push({ id: Date.now(), cover: '', status: 'enabled', ...data });
    closeDrawer(); render(); toast('已保存', 'success');
  });
}

function updateStageSel() {
  const sid = parseInt(val('d-subj'));
  const sel = document.getElementById('d-stage');
  sel.innerHTML = DB.stages.filter(s => s.subjectId === sid).map(s => `<option value="${s.id}">${s.name}</option>`).join('');
}

function toggleCourse(id) {
  const c = DB.courses.find(x => x.id === id);
  c.status = c.status === 'enabled' ? 'disabled' : 'enabled';
  render();
}

/* ---------- 学习路线管理 ---------- */
function pgRoutes() {
  return tableHeader('学习路线管理', `<button class="btn btn-b-primary btn-sm" onclick="editRoute()">+ 新增</button>`)
    + tableCard(['ID', '路线名称', '所属学科', '阶段数', '排序', '状态', '操作'],
      DB.routes.map(r => {
        const subj = DB.subjects.find(s => s.id === r.subjectId);
        return `<tr>
          <td class="seq">${r.id}</td>
          <td class="t-bold">${r.name}</td>
          <td>${subj?.name || '-'}</td>
          <td>${r.stageIds.length} 个</td>
          <td>${r.sort}</td>
          <td>${statusTag(r.status)}</td>
          <td><div class="table-actions">
            <button class="btn btn-text btn-sm" onclick="editRoute(${r.id})">编辑</button>
            <button class="btn btn-text btn-sm" onclick="toggleRoute(${r.id})">${r.status === 'enabled' ? '停用' : '启用'}</button>
          </div></td>
        </tr>`;
      }).join(''));
}

function editRoute(id) {
  const r = id ? DB.routes.find(x => x.id === id) : null;
  editItem = r;
  const subjId = r?.subjectId || 1;
  openDrawer(r ? '编辑路线' : '新增路线', `
    <div class="form-item"><label class="required">路线名称</label><input class="form-control" id="d-name" value="${r?.name || ''}"></div>
    <div class="form-item"><label class="required">所属学科</label>
      <select class="form-control" id="d-subj" onchange="updateRouteStages()">
        ${DB.subjects.map(s => `<option value="${s.id}" ${subjId === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
      </select>
    </div>
    <div class="form-item"><label>简介</label><textarea class="form-control" id="d-desc" rows="3">${r?.description || ''}</textarea></div>
    <div class="form-item"><label>选择阶段</label>
      <div class="perm-list" id="d-stages">
        ${DB.stages.filter(s => s.subjectId === subjId && s.status === 'enabled').map(s => `
          <div class="perm-row">
            <input type="checkbox" id="ds-${s.id}" value="${s.id}" ${r?.stageIds?.includes(s.id) ? 'checked' : ''}>
            <label for="ds-${s.id}">${s.name}</label>
          </div>`).join('')}
      </div>
    </div>
    <div class="form-row">
      <div class="form-item"><label>排序</label><input class="form-control" id="d-sort" type="number" value="${r?.sort || 1}"></div>
      <div class="form-item"><label>状态</label>
        <select class="form-control" id="d-status">
          <option value="enabled" ${r?.status !== 'disabled' ? 'selected' : ''}>启用</option>
          <option value="disabled" ${r?.status === 'disabled' ? 'selected' : ''}>停用</option>
        </select>
      </div>
    </div>
  `, () => {
    const name = val('d-name');
    if (!name) return toast('请输入路线名称', 'warning');
    const stageIds = Array.from(document.querySelectorAll('#d-stages input:checked')).map(cb => parseInt(cb.value));
    if (!stageIds.length) return toast('请至少选择一个阶段', 'warning');
    const data = { name, subjectId: parseInt(val('d-subj')), description: val('d-desc'), stageIds, sort: parseInt(val('d-sort')) || 1, status: val('d-status') };
    if (editItem) Object.assign(editItem, data);
    else DB.routes.push({ id: Date.now(), cover: 'var(--c-primary-light)', ...data });
    closeDrawer(); render(); toast('已保存', 'success');
  });
}

function updateRouteStages() {
  const sid = parseInt(val('d-subj'));
  const el = document.getElementById('d-stages');
  el.innerHTML = DB.stages.filter(s => s.subjectId === sid && s.status === 'enabled').map(s => `
    <div class="perm-row">
      <input type="checkbox" id="ds-${s.id}" value="${s.id}">
      <label for="ds-${s.id}">${s.name}</label>
    </div>`).join('');
}

function toggleRoute(id) {
  const r = DB.routes.find(x => x.id === id);
  r.status = r.status === 'enabled' ? 'disabled' : 'enabled';
  render();
}

/* ---------- 刷题题库 ---------- */
let qType = 'single';

function pgQuestions() {
  return tableHeader('刷题题库', `
    <div class="flex gap-8">
      <button class="btn btn-outline btn-sm" onclick="showImport()">批量导入</button>
      <button class="btn btn-b-primary btn-sm" onclick="editQuestion()">+ 新增</button>
    </div>`)
    + filterBar(`
      <select class="form-control"><option>全部学科</option>${DB.subjects.map(s => `<option>${s.name}</option>`).join('')}</select>
      <select class="form-control"><option>全部阶段</option>${DB.stages.map(s => `<option>${s.name}</option>`).join('')}</select>
      <select class="form-control"><option>全部题型</option><option>判断题</option><option>单选题</option><option>多选题</option><option>简答题</option></select>
      <input class="form-control input-search" placeholder="搜索题干...">`)
    + tableCard(['ID', '题型', '题干', '阶段', '状态', '操作'],
      DB.questions.map(q => {
        const st = DB.stages.find(s => s.id === q.stageId);
        return `<tr>
          <td class="seq">${q.id}</td>
          <td>${typeTag(q.type)}</td>
          <td style="max-width:280px" class="truncate">${q.content}</td>
          <td>${st?.name || '-'}</td>
          <td>${statusTag(q.status)}</td>
          <td><div class="table-actions">
            <button class="btn btn-text btn-sm" onclick="editQuestion(${q.id})">编辑</button>
            <button class="btn btn-text btn-sm" onclick="toggleQ(${q.id})">${q.status === 'enabled' ? '停用' : '启用'}</button>
          </div></td>
        </tr>`;
      }).join(''));
}

function typeTag(t) {
  const m = { judge: ['tag-info', '判断'], single: ['tag-blue', '单选'], multi: ['tag-warning', '多选'], short: ['tag-danger', '简答'] };
  return `<span class="tag ${m[t][0]}">${m[t][1]}</span>`;
}

function editQuestion(id) {
  const q = id ? DB.questions.find(x => x.id === id) : null;
  editItem = q; qType = q?.type || 'single';
  renderQForm();
}

function renderQForm() {
  const q = editItem;
  openDrawer(q ? '编辑题目' : '新增题目', `
    <div class="form-row">
      <div class="form-item"><label class="required">题型</label>
        <select class="form-control" id="d-type" onchange="qType=this.value;closeDrawer();setTimeout(()=>renderQForm(),250)">
          ${['judge|判断题', 'single|单选题', 'multi|多选题', 'short|简答题'].map(x => {
            const [v, l] = x.split('|');
            return `<option value="${v}" ${qType === v ? 'selected' : ''}>${l}</option>`;
          }).join('')}
        </select>
      </div>
      <div class="form-item"><label class="required">阶段</label>
        <select class="form-control" id="d-stage">
          ${DB.stages.map(s => `<option value="${s.id}" ${q?.stageId === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-item"><label class="required">题干</label><textarea class="form-control" id="d-content" rows="3">${q?.content || ''}</textarea></div>

    ${qType === 'judge' ? `
      <div class="form-item"><label class="required">正确答案</label>
        <select class="form-control" id="d-answer">
          <option value="对" ${q?.answer === '对' ? 'selected' : ''}>对</option>
          <option value="错" ${q?.answer === '错' ? 'selected' : ''}>错</option>
        </select>
      </div>` : ''}

    ${qType === 'single' || qType === 'multi' ? `
      <div class="form-item"><label class="required">选项</label>
        ${['A', 'B', 'C', 'D'].map((l, i) => `<input class="form-control mb-4" id="d-opt-${l}" value="${q?.options?.[i] || ''}" placeholder="选项 ${l}">`).join('')}
      </div>
      <div class="form-item"><label class="required">正确答案</label>
        ${qType === 'single'
          ? `<select class="form-control" id="d-answer">${['A','B','C','D'].map(l => `<option ${q?.answer === l ? 'selected' : ''}>${l}</option>`).join('')}</select>`
          : `<div class="flex gap-12">${['A','B','C','D'].map(l => `<label class="form-check"><input type="checkbox" id="d-ans-${l}" ${q?.answer?.includes(l) ? 'checked' : ''}> ${l}</label>`).join('')}</div>`}
      </div>` : ''}

    ${qType === 'short' ? `
      <div class="form-item"><label class="required">参考答案</label><textarea class="form-control" id="d-ref" rows="3">${q?.refAnswer || ''}</textarea></div>
      <div class="form-item"><label>评分要点</label><input class="form-control" id="d-points" value="${q?.scorePoints || ''}" placeholder="分号分隔，如：要点1;要点2"></div>` : ''}

    <div class="form-item"><label>解析</label><textarea class="form-control" id="d-analysis" rows="2">${q?.analysis || ''}</textarea></div>
  `, () => {
    const content = val('d-content');
    if (!content) return toast('请输入题干', 'warning');
    let answer = '', options = [], refAnswer = '', scorePoints = '';
    if (qType === 'judge') answer = val('d-answer');
    else if (qType === 'single') {
      options = ['A','B','C','D'].map(l => val('d-opt-' + l)).filter(Boolean);
      answer = val('d-answer');
    } else if (qType === 'multi') {
      options = ['A','B','C','D'].map(l => val('d-opt-' + l)).filter(Boolean);
      answer = ['A','B','C','D'].filter(l => document.getElementById('d-ans-' + l)?.checked).join('');
    } else { refAnswer = val('d-ref'); scorePoints = val('d-points'); }

    const data = {
      stageId: parseInt(val('d-stage')),
      subjectId: DB.stages.find(s => s.id === parseInt(val('d-stage')))?.subjectId || 1,
      type: qType, content, options, answer, refAnswer, scorePoints,
      analysis: val('d-analysis'), status: 'enabled',
    };
    if (editItem) Object.assign(editItem, data);
    else DB.questions.push({ id: Date.now(), ...data });
    closeDrawer(); render(); toast('已保存', 'success');
  });
}

function toggleQ(id) {
  const q = DB.questions.find(x => x.id === id);
  q.status = q.status === 'enabled' ? 'disabled' : 'enabled';
  render();
}

function showImport() {
  openDrawer('批量导入题目', `
    <div class="upload-zone" onclick="simulateImport()">
      <div class="up-text">点击选择 Excel 文件或拖拽到此处</div>
      <div class="up-hint">支持 .xlsx / .xls 格式</div>
    </div>
    <div class="mt-12"><a class="t-primary" href="javascript:void(0)" onclick="toast('模板已下载','info')">下载导入模板</a></div>
    <div id="import-result"></div>
  `, () => closeDrawer(), '关 闭');
}

function simulateImport() {
  const el = document.getElementById('import-result');
  el.innerHTML = `
    <div class="mt-16" style="background:var(--success-bg);border:1px solid var(--success-border);border-radius:var(--radius);padding:12px;font-size:13px">
      <div class="t-bold t-success mb-4">导入完成</div>
      <div>成功 8 条，失败 2 条</div>
      <div class="t-caption mt-4">失败行：</div>
      <div class="t-caption">第 5 行：选项数量不足（至少 2 个）</div>
      <div class="t-caption">第 8 行：所属阶段不存在</div>
    </div>`;
}

/* ---------- 面试题库 ---------- */
function pgInterviewQs() {
  return tableHeader('面试题库', `<button class="btn btn-b-primary btn-sm" onclick="editInterviewQ()">+ 新增</button>`)
    + filterBar(`
      <select class="form-control"><option>全部学科</option>${DB.subjects.map(s => `<option>${s.name}</option>`).join('')}</select>
      <select class="form-control"><option>全部维度</option>${DB.dimensions.map(d => `<option>${d.name}</option>`).join('')}</select>`)
    + tableCard(['ID', '题干', '能力维度', '学科', '状态', '操作'],
      DB.interviewQuestions.map(q => {
        const subj = DB.subjects.find(s => s.id === q.subjectId);
        return `<tr>
          <td class="seq">${q.id}</td>
          <td style="max-width:300px" class="truncate">${q.content}</td>
          <td><span class="tag tag-info">${q.dimension}</span></td>
          <td>${subj?.name || '-'}</td>
          <td>${statusTag(q.status)}</td>
          <td><div class="table-actions">
            <button class="btn btn-text btn-sm" onclick="editInterviewQ(${q.id})">编辑</button>
            <button class="btn btn-text btn-sm" onclick="toggleIQ(${q.id})">${q.status === 'enabled' ? '停用' : '启用'}</button>
          </div></td>
        </tr>`;
      }).join(''));
}

function editInterviewQ(id) {
  const q = id ? DB.interviewQuestions.find(x => x.id === id) : null;
  editItem = q;
  openDrawer(q ? '编辑面试题' : '新增面试题', `
    <div class="form-row">
      <div class="form-item"><label class="required">学科</label>
        <select class="form-control" id="d-subj">${DB.subjects.map(s => `<option value="${s.id}" ${q?.subjectId === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}</select>
      </div>
      <div class="form-item"><label class="required">能力维度</label>
        <select class="form-control" id="d-dim">${DB.dimensions.map(d => `<option ${q?.dimension === d.name ? 'selected' : ''}>${d.name}</option>`).join('')}</select>
      </div>
    </div>
    <div class="form-item"><label class="required">题干</label><textarea class="form-control" id="d-content" rows="3">${q?.content || ''}</textarea></div>
    <div class="form-item"><label>参考答案 / 评分要点</label><textarea class="form-control" id="d-ref" rows="4">${q?.referenceAnswer || ''}</textarea></div>
  `, () => {
    const content = val('d-content');
    if (!content) return toast('请输入题干', 'warning');
    const data = {
      subjectId: parseInt(val('d-subj')), dimension: val('d-dim'),
      content, referenceAnswer: val('d-ref'), status: 'enabled',
    };
    if (editItem) Object.assign(editItem, data);
    else DB.interviewQuestions.push({ id: Date.now(), ...data });
    closeDrawer(); render(); toast('已保存', 'success');
  });
}

function toggleIQ(id) {
  const q = DB.interviewQuestions.find(x => x.id === id);
  q.status = q.status === 'enabled' ? 'disabled' : 'enabled';
  render();
}

/* ---------- 学员管理 ---------- */
function pgStudents() {
  return tableHeader('学员管理')
    + filterBar(`
      <input class="form-control input-search" placeholder="搜索手机号/昵称...">
      <select class="form-control"><option>全部状态</option><option>正常</option><option>禁用</option></select>`)
    + tableCard(['ID', '昵称', '手机号', '注册时间', '最后活跃', '状态', '操作'],
      DB.students.map(s => `<tr>
        <td class="seq">${s.id}</td>
        <td class="t-bold">${s.nickname}</td>
        <td>${s.phone}</td>
        <td>${s.registerTime}</td>
        <td>${s.lastActive}</td>
        <td><span class="status-dot ${s.status === 'normal' ? 'success' : 'danger'}">${s.status === 'normal' ? '正常' : '禁用'}</span></td>
        <td><div class="table-actions">
          <button class="btn btn-text btn-sm" onclick="showStudent(${s.id})">详情</button>
          <button class="btn btn-text btn-sm" onclick="toggleStudent(${s.id})">${s.status === 'normal' ? '禁用' : '启用'}</button>
          <button class="btn btn-text btn-sm" onclick="resetPwd('${s.nickname}')">重置密码</button>
        </div></td>
      </tr>`).join(''));
}

function showStudent(id) {
  const s = DB.students.find(x => x.id === id);
  openDrawer('学员详情', `
    <div class="flex items-center gap-12 mb-16">
      <div class="c-avatar lg">${s.nickname[0]}</div>
      <div>
        <div class="t-subheading">${s.nickname}</div>
        <div class="t-caption">${s.phone} · 注册于 ${s.registerTime}</div>
      </div>
    </div>
    <div class="flex gap-24 mb-16">
      <div class="t-center"><div class="t-heading">${s.learnedCourses}</div><div class="t-caption">已学课程</div></div>
      <div class="t-center"><div class="t-heading">${s.practiceCount}</div><div class="t-caption">刷题次数</div></div>
      <div class="t-center"><div class="t-heading">${s.interviewCount}</div><div class="t-caption">面试次数</div></div>
    </div>
    <div class="divider mb-12"></div>
    <div class="tabs">
      <div class="tab active">学习记录</div>
      <div class="tab">刷题记录</div>
      <div class="tab">错题本</div>
      <div class="tab">面试记录</div>
    </div>
    <div class="t-caption t-center p-20">切换 Tab 查看对应明细（原型示意）</div>
  `, () => closeDrawer(), '关 闭');
}

function toggleStudent(id) {
  const s = DB.students.find(x => x.id === id);
  s.status = s.status === 'normal' ? 'disabled' : 'normal';
  render(); toast(s.status === 'normal' ? '已启用' : '已禁用', 'info');
}

function resetPwd(name) {
  openModal(`
    <div class="modal-header"><h3>重置密码</h3><button class="drawer-close" onclick="closeModal()">x</button></div>
    <div class="modal-body">
      <p>确认重置 <strong>${name}</strong> 的密码？</p>
      <div class="form-item mt-12"><label>新密码</label><input class="form-control" placeholder="留空则随机生成"></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">取消</button>
      <button class="btn btn-b-primary" onclick="closeModal();toast('密码已重置','success')">确认</button>
    </div>`);
}

/* ---------- 系统用户管理 ---------- */
function pgUsers() {
  return tableHeader('系统用户管理', `<button class="btn btn-b-primary btn-sm" onclick="editUser()">+ 新增</button>`)
    + tableCard(['ID', '账号', '姓名', '角色', '状态', '创建时间', '操作'],
      DB.admins.map(a => `<tr>
        <td class="seq">${a.id}</td>
        <td class="t-bold">${a.account}</td>
        <td>${a.name}</td>
        <td>${a.roles.map(r => `<span class="tag tag-info">${r}</span>`).join(' ')}</td>
        <td>${statusTag(a.status)}</td>
        <td>${a.createdAt}</td>
        <td><div class="table-actions">
          <button class="btn btn-text btn-sm" onclick="editUser(${a.id})">编辑</button>
          ${a.account !== 'admin' ? `
            <button class="btn btn-text btn-sm" onclick="toggleUser(${a.id})">${a.status === 'enabled' ? '禁用' : '启用'}</button>
            <button class="btn btn-text btn-sm" onclick="toast('密码已重置','success')">重置密码</button>` : ''}
        </div></td>
      </tr>`).join(''));
}

function editUser(id) {
  const a = id ? DB.admins.find(x => x.id === id) : null;
  editItem = a;
  openDrawer(a ? '编辑管理员' : '新增管理员', `
    <div class="form-row">
      <div class="form-item"><label class="required">账号</label><input class="form-control" id="d-account" value="${a?.account || ''}" ${a ? 'disabled' : ''}></div>
      <div class="form-item"><label class="required">姓名</label><input class="form-control" id="d-name" value="${a?.name || ''}"></div>
    </div>
    ${!a ? '<div class="form-item"><label class="required">初始密码</label><input class="form-control" type="password" id="d-pwd" placeholder="设置初始密码"></div>' : ''}
    <div class="form-item"><label class="required">角色</label>
      <div class="perm-list">
        ${DB.roles.map(r => `
          <div class="perm-row">
            <input type="checkbox" id="dr-${r.id}" ${a?.roles?.includes(r.name) ? 'checked' : ''}>
            <label for="dr-${r.id}">${r.name} <span class="t-caption">${r.description}</span></label>
          </div>`).join('')}
      </div>
    </div>
  `, () => {
    const name = val('d-name');
    if (!name) return toast('请输入姓名', 'warning');
    const roles = DB.roles.filter(r => document.getElementById('dr-' + r.id)?.checked).map(r => r.name);
    if (!roles.length) return toast('请选择角色', 'warning');
    if (editItem) { editItem.name = name; editItem.roles = roles; }
    else {
      const account = val('d-account');
      if (!account) return toast('请输入账号', 'warning');
      DB.admins.push({ id: Date.now(), account, name, roles, status: 'enabled', createdAt: new Date().toISOString().split('T')[0] });
    }
    closeDrawer(); render(); toast('已保存', 'success');
  });
}

function toggleUser(id) {
  const a = DB.admins.find(x => x.id === id);
  a.status = a.status === 'enabled' ? 'disabled' : 'enabled';
  render();
}

/* ---------- 角色管理 ---------- */
function pgRoles() {
  return tableHeader('角色管理', `<button class="btn btn-b-primary btn-sm" onclick="editRole()">+ 新增</button>`)
    + tableCard(['ID', '角色名称', '说明', '权限模块数', '类型', '操作'],
      DB.roles.map(r => `<tr>
        <td class="seq">${r.id}</td>
        <td class="t-bold">${r.name}</td>
        <td class="t-muted">${r.description}</td>
        <td>${r.permissions.length} / ${DB.permissionModules.length}</td>
        <td>${r.isPreset ? '<span class="tag tag-info">预置</span>' : '<span class="tag tag-gray">自定义</span>'}</td>
        <td><div class="table-actions">
          <button class="btn btn-text btn-sm" onclick="editRole(${r.id})">编辑权限</button>
          ${!r.isPreset ? `<button class="btn btn-text btn-sm" onclick="deleteRole(${r.id})">删除</button>` : ''}
        </div></td>
      </tr>`).join(''));
}

function editRole(id) {
  const r = id ? DB.roles.find(x => x.id === id) : null;
  editItem = r;
  openDrawer(r ? '编辑角色权限' : '新增角色', `
    <div class="form-item"><label class="required">角色名称</label><input class="form-control" id="d-name" value="${r?.name || ''}" ${r?.isPreset ? 'disabled' : ''}></div>
    <div class="form-item"><label>说明</label><input class="form-control" id="d-desc" value="${r?.description || ''}"></div>
    <div class="form-item"><label>权限配置</label>
      <div class="perm-list">
        ${DB.permissionModules.map(pm => `
          <div class="perm-row">
            <input type="checkbox" id="dp-${pm.code}" ${r?.permissions?.includes(pm.code) ? 'checked' : ''} ${r?.id === 1 ? 'disabled' : ''}>
            <label for="dp-${pm.code}"><strong>${pm.code}</strong> ${pm.name}</label>
          </div>`).join('')}
      </div>
      ${r?.id === 1 ? '<div class="form-hint mt-4">超级管理员拥有全部权限，不可修改</div>' : ''}
    </div>
  `, () => {
    if (editItem?.id === 1) return toast('超级管理员权限不可修改', 'warning');
    const name = val('d-name');
    if (!name) return toast('请输入角色名称', 'warning');
    const permissions = DB.permissionModules.filter(pm => document.getElementById('dp-' + pm.code)?.checked).map(pm => pm.code);
    if (editItem) { editItem.name = name; editItem.description = val('d-desc'); editItem.permissions = permissions; }
    else DB.roles.push({ id: Date.now(), name, description: val('d-desc'), isPreset: false, permissions });
    closeDrawer(); render(); toast('已保存', 'success');
  });
}

function deleteRole(id) {
  const r = DB.roles.find(x => x.id === id);
  if (DB.admins.some(a => a.roles.includes(r.name))) return toast('该角色下仍有管理员，不可删除', 'warning');
  DB.roles = DB.roles.filter(x => x.id !== id);
  render(); toast('已删除', 'success');
}

/* ---------- 操作日志 ---------- */
function pgLogs() {
  return tableHeader('操作日志')
    + filterBar(`
      <input class="form-control input-search" placeholder="搜索操作人...">
      <select class="form-control"><option>全部模块</option><option>登录</option><option>学科管理</option><option>B站课程库</option><option>学习路线管理</option><option>刷题题库</option><option>面试题库</option><option>学员管理</option><option>系统用户管理</option><option>角色管理</option></select>
      <select class="form-control"><option>全部动作</option><option>新增</option><option>编辑</option><option>删除</option><option>启用</option><option>停用</option><option>批量导入</option></select>`)
    + tableCard(['ID', '操作人', '操作时间', '模块', '动作', '对象', '变更摘要'],
      DB.logs.map(l => `<tr>
        <td class="seq">${l.id}</td>
        <td class="t-bold">${l.operator}</td>
        <td class="t-muted" style="white-space:nowrap">${l.time}</td>
        <td>${l.module}</td>
        <td><span class="tag ${l.action === '登录失败' ? 'tag-danger' : l.action.includes('新增') ? 'tag-success' : l.action.includes('删除') ? 'tag-warning' : 'tag-info'}">${l.action}</span></td>
        <td>${l.object}</td>
        <td class="t-muted t-body-sm">${l.detail}</td>
      </tr>`).join(''))
    + `<div class="pagination">
        <div class="page-info">共 ${DB.logs.length} 条</div>
        <button class="page-btn">上一页</button>
        <button class="page-btn active">1</button>
        <button class="page-btn">下一页</button>
      </div>`;
}

/* ---------- 页脚 ---------- */
function adminFooter() {
  return `
    <footer class="c-footer" style="margin-top:0">
      <div class="footer-inner">
        <div class="footer-brand">
          <div class="fb-logo">
            <div class="fb-icon" style="background:var(--b-primary)">管</div>
            <h3>云枢智学 · 管理后台</h3>
          </div>
          <p>内容管理、学员管理与数据看板，一站式运营平台。</p>
        </div>
        <div class="footer-links">
          <div class="footer-col">
            <h4>内容</h4>
            <a href="javascript:void(0)" onclick="go('subjects')">学科管理</a>
            <a href="javascript:void(0)" onclick="go('courses')">课程库</a>
            <a href="javascript:void(0)" onclick="go('questions')">刷题题库</a>
          </div>
          <div class="footer-col">
            <h4>运营</h4>
            <a href="javascript:void(0)" onclick="go('students')">学员管理</a>
            <a href="javascript:void(0)" onclick="go('dashboard')">数据看板</a>
            <a href="javascript:void(0)" onclick="go('logs')">操作日志</a>
          </div>
          <div class="footer-col">
            <h4>系统</h4>
            <a href="javascript:void(0)" onclick="go('users')">用户管理</a>
            <a href="javascript:void(0)" onclick="go('roles')">角色管理</a>
            <a href="index.html">学员端</a>
          </div>
        </div>
      </div>
    </footer>`;
}

/* ---------- 抽屉 ---------- */
function openDrawer(title, body, onConfirm, confirmText = '保 存') {
  const overlay = document.getElementById('drawer-overlay');
  const drawer = document.getElementById('drawer');
  drawer.innerHTML = `
    <div class="drawer-header">
      <h3>${title}</h3>
      <button class="drawer-close" onclick="closeDrawer()">x</button>
    </div>
    <div class="drawer-body">${body}</div>
    <div class="drawer-footer">
      <button class="btn btn-outline" onclick="closeDrawer()">取 消</button>
      <button class="btn btn-b-primary" id="drawer-confirm">${confirmText}</button>
    </div>`;
  if (onConfirm) document.getElementById('drawer-confirm').onclick = onConfirm;
  overlay.classList.add('open');
  drawer.classList.add('open');
}

function closeDrawer() {
  document.getElementById('drawer-overlay').classList.remove('open');
  document.getElementById('drawer').classList.remove('open');
}

/* ---------- Modal ---------- */
function openModal(html) {
  const el = document.getElementById('modal-overlay');
  el.innerHTML = `<div class="modal" onclick="event.stopPropagation()">${html}</div>`;
  el.classList.add('open');
}

function closeModal() {
  const el = document.getElementById('modal-overlay');
  el.classList.remove('open');
  setTimeout(() => el.innerHTML = '', 200);
}

/* ---------- Toast ---------- */
function toast(msg, type = 'info') {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s'; setTimeout(() => t.remove(), 300); }, 2500);
}

function val(id) { return document.getElementById(id)?.value?.trim() || ''; }

render();
