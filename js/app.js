/**
 * 试题生成器 - 核心逻辑
 * 功能：学段选择、年级选择、选题算法、防重复机制、答题批改、
 *       支付解锁、错题本、打印PDF、计时统计
 */

// ============================================================
// 全局常量
// ============================================================
const PHASE_ELEMENTARY = 'e'; // 小学
const PHASE_JUNIOR = 'j';     // 初中
const STORAGE_PREFIX = 'tgen_';

// 题型映射
const TYPE_MAP = {
  choice: '选择题', fill: '填空题', calc: '计算题',
  app: '应用题', proof: '证明题', answer: '解答题'
};

// 难度映射
const DIFF_MAP = { 1: '★基础', 2: '★★拔高', 3: '★★★真题' };

// 题库合并（按学段）
const BANK = {
  e: ELEMENTARY_DATA || [],
  j: JUNIOR_DATA || []
};

// ============================================================
// 应用状态
// ============================================================
const State = {
  phase: PHASE_ELEMENTARY,       // 当前学段
  grade: 1,                      // 当前年级
  mode: null,                    // 'daily' | 'custom'
  questions: [],                 // 当前试卷题目
  isUnlocked: false,
  timerStart: null,
  timerEnd: null,
};

// ============================================================
// localStorage 工具
// ============================================================
const Store = {
  get(k, d) {
    try { const v = localStorage.getItem(STORAGE_PREFIX + k); return v ? JSON.parse(v) : d; }
    catch (e) { return d; }
  },
  set(k, v) { localStorage.setItem(STORAGE_PREFIX + k, JSON.stringify(v)); },
  get wrongBook() { return this.get('wrong', []); },
  set wrongBook(v) { this.set('wrong', v); },
  get unlockInfo() { return this.get('unlock', null); },
  set unlockInfo(v) { this.set('unlock', v); },
  get usedIds() { return this.get('used', {}); },    // 防重复：{ e3: [id1,id2,...], j8: [...] }
  set usedIds(v) { this.set('used', v); },
  get records() { return this.get('records', []); },
  set records(v) { this.set('records', v); },
};

// ============================================================
// 工具函数
// ============================================================
function $(id) { return document.getElementById(id); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickRandom(arr, n) {
  return shuffle([...arr]).slice(0, Math.min(n, arr.length));
}

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function timeStr() {
  const d = new Date();
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
}

function nowTs() { return Date.now(); }

// Toast
let toastTimer = null;

function showToast(msg, type = 'info') {
  const t = $('toast');
  t.textContent = msg;
  t.className = 'toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

// ============================================================
// 学段/年级入口
// ============================================================
function enterElementary() {
  State.phase = PHASE_ELEMENTARY;
  $('header-title').textContent = '🎒 小学数学';
  $('btn-back').style.display = 'block';
  $('grade-section-title').textContent = '选择年级 - 小学数学（人教版）';
  showGradeGrid(PHASE_ELEMENTARY);
  showScreen('screen-grade');
}

function enterJunior() {
  State.phase = PHASE_JUNIOR;
  $('header-title').textContent = '📐 初中数学';
  $('btn-back').style.display = 'block';
  $('grade-section-title').textContent = '选择年级 - 初中数学（北师大版）';
  showGradeGrid(PHASE_JUNIOR);
  showScreen('screen-grade');
}

function showGradeGrid(phase) {
  const grid = $('grade-grid');
  grid.innerHTML = '';
  const data = BANK[phase];
  const grades = [...new Set(data.map(q => q.grade))].sort();

  // 小学: 1-6, 初中: 7-9
  const gradeList = phase === PHASE_ELEMENTARY
    ? [1, 2, 3, 4, 5, 6]
    : [7, 8, 9];

  const emojis = { 1: '🌱', 2: '🌿', 3: '🌻', 4: '🌳', 5: '🌺', 6: '🌲', 7: '📐', 8: '🔺', 9: '🎯' };

  gradeList.forEach(g => {
    const count = data.filter(q => q.grade === g).length;
    const card = document.createElement('div');
    card.className = 'grade-card';
    card.dataset.phase = phase;
    card.innerHTML = `
      <div class="g-emoji">${emojis[g] || '📖'}</div>
      <div class="g-name">${g <= 6 ? '一年级' : '七年级'}</div>
      <div class="g-count">${count}题</div>
    `;
    // 根据年级数值修正显示
    const names = ['', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级', '七年级', '八年级', '九年级'];
    card.querySelector('.g-name').textContent = names[g] || g + '年级';
    card.addEventListener('click', () => selectGrade(g));
    grid.appendChild(card);
  });

  // 更新错题本提示
  updateWrongCount();
}

function updateWrongCount() {
  const wb = Store.wrongBook;
  const cnt = wb.filter(q => {
    if (State.phase === PHASE_ELEMENTARY) return q.grade >= 1 && q.grade <= 6;
    return q.grade >= 7;
  }).length;
  const el = $('wrong-count');
  if (el) el.textContent = cnt;
}

function selectGrade(grade) {
  State.grade = grade;
  const names = ['', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级', '七年级', '八年级', '九年级'];
  $('header-title').textContent = names[grade] || grade + '年级';
  $('btn-back').style.display = 'block';

  // 显示年级操作菜单
  const phaseName = State.phase === PHASE_ELEMENTARY ? '小学' : '初中';
  showScreen('screen-grade');

  // 替换grade-grid为功能卡片
  const grid = $('grade-grid');
  grid.innerHTML = `
    <div class="home-card" onclick="startDaily()">
      <div class="card-icon">📅</div>
      <div class="card-info">
        <div class="card-title">每日一练</div>
        <div class="card-desc">自动生成10道题，涵盖多种题型</div>
      </div>
      <div class="card-arrow">›</div>
    </div>
    <div class="home-card" onclick="showCustom()">
      <div class="card-icon" style="background:var(--orange-light)">📝</div>
      <div class="card-info">
        <div class="card-title">综合训练</div>
        <div class="card-desc">自定义章节、题型、难度、题量</div>
      </div>
      <div class="card-arrow">›</div>
    </div>
    <div class="home-card" onclick="showWrongBook()">
      <div class="card-icon" style="background:var(--green-light)">📕</div>
      <div class="card-info">
        <div class="card-title">错题本</div>
        <div class="card-desc">复习巩固，查漏补缺</div>
      </div>
      <div class="card-arrow">›</div>
    </div>
  `;
}

// ============================================================
// 选题引擎（核心算法）
// ============================================================
function selectQuestions(grade, types, difficulty, count) {
  // 1. 获取对应年级的题库
  const bank = BANK[State.phase];
  let pool = bank.filter(q => q.grade === grade);

  if (pool.length === 0) {
    showToast('该年级暂无题库', 'error');
    return [];
  }

  // 2. 按题型过滤
  if (types && types.length > 0 && !types.includes('all')) {
    pool = pool.filter(q => types.includes(q.type));
  }

  // 3. 按难度过滤
  if (difficulty === 1 || difficulty === 2 || difficulty === 3) {
    pool = pool.filter(q => q.difficulty === difficulty);
  }

  if (pool.length === 0) {
    showToast('没有符合条件的题目，请调整条件', 'error');
    return [];
  }

  // 4. 防重复：从已用ID中排除
  const usedKey = State.phase + grade;
  const used = Store.usedIds[usedKey] || [];
  const fresh = pool.filter(q => !used.includes(q.id));

  // 如果可用的题目不足，清空已用记录重新选
  const available = fresh.length >= count ? fresh : pool;
  if (fresh.length < count) {
    used.length = 0; // 重置
    console.log('题库已循环，重置已用记录');
  }

  // 5. 按难度比例抽取（混合模式）
  let selected = [];
  if (difficulty === 'mix' || difficulty === undefined || difficulty === null) {
    const pool1 = pool.filter(q => q.difficulty === 1);
    const pool2 = pool.filter(q => q.difficulty === 2);
    const pool3 = pool.filter(q => q.difficulty === 3);

    // 注意：从 fresh 中按比例选
    const fresh1 = pool1.filter(q => available.includes(q));
    const fresh2 = pool2.filter(q => available.includes(q));
    const fresh3 = pool3.filter(q => available.includes(q));

    const n1 = Math.round(count * 0.7);
    const n2 = Math.round(count * 0.2);
    const n3 = count - n1 - n2;

    selected = [
      ...pickRandom(fresh1.length >= n1 ? fresh1 : pool1, n1),
      ...pickRandom(fresh2.length >= n2 ? fresh2 : pool2, n2),
      ...pickRandom(fresh3.length >= n3 ? fresh3 : pool3, n3),
    ];
  } else {
    // 单一难度的直接从可用池选
    const avail = pool.filter(q => available.includes(q));
    selected = pickRandom(avail.length >= count ? avail : pool, count);
  }

  // 打乱并限制数量
  selected = shuffle(selected).slice(0, count);

  // 6. 更新已用ID记录（只保留最近500个）
  const newIds = selected.map(q => q.id);
  const newUsed = [...new Set([...used, ...newIds])].slice(-500);
  const usedUpdate = { ...Store.usedIds, [usedKey]: newUsed };
  Store.usedIds = usedUpdate;

  // 7. 填充用户答案字段
  return selected.map(q => ({
    ...q,
    userAns: null,
    isCorrect: null,
    showAnswer: false,
  }));
}

// ============================================================
// 每日一练
// ============================================================
function startDaily() {
  State.mode = 'daily';
  $('header-title').textContent = '📅 每日一练';
  $('btn-back').style.display = 'block';

  const grade = State.grade;
  const types = ['choice', 'fill', 'calc', 'app'];
  const qs = selectQuestions(grade, types, 'mix', 10);

  if (qs.length === 0) return;

  State.questions = qs;
  State.isUnlocked = false;
  State.timerStart = nowTs();
  State.timerEnd = null;
  checkUnlock();
  renderPaper();
  showScreen('screen-preview');
}

// ============================================================
// 综合训练设置
// ============================================================
function showCustom() {
  State.mode = 'custom';
  $('header-title').textContent = '📝 综合训练';
  $('btn-back').style.display = 'block';

  // 设置年级下拉
  const gradeSelect = $('custom-grade');
  const names = ['', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级', '七年级', '八年级', '九年级'];
  const grades = State.phase === PHASE_ELEMENTARY ? [1, 2, 3, 4, 5, 6] : [7, 8, 9];
  gradeSelect.innerHTML = grades.map(g => `<option value="${g}" ${g === State.grade ? 'selected' : ''}>${names[g]}</option>`).join('');
  gradeSelect.onchange = function () {
    State.grade = parseInt(this.value);
    updateChapterTags();
  };

  // 设置章节多选
  updateChapterTags();

  showScreen('screen-custom');
}

// 更新章节标签
function updateChapterTags() {
  const bank = BANK[State.phase];
  const chapters = [...new Set(bank.filter(q => q.grade === State.grade || !State.grade).map(q => q.chapter))];
  const container = $('chapter-tags');
  // 默认全选：用一个"全部"按钮
  container.innerHTML = `
    <div class="tag active" data-chapter="all" onclick="toggleChapterTag(this)">📂 全部章节</div>
  `;
}

function toggleChapterTag(el) {
  if (el.dataset.chapter === 'all') {
    // 只保留"全部"，取消其他选中
    const all = el.parentElement.querySelectorAll('.tag');
    all.forEach(t => t.classList.remove('active'));
    el.classList.add('active');
  } else {
    // 选中具体章节时，取消"全部"
    const all = el.parentElement.querySelector('[data-chapter="all"]');
    if (all) all.classList.remove('active');
    el.classList.toggle('active');
    // 如果没有任何章节选中，重新选中"全部"
    const any = el.parentElement.querySelector('.tag.active:not([data-chapter="all"])');
    if (!any && all) all.classList.add('active');
  }
}

function toggleType(el) {
  el.classList.toggle('active');
}

function toggleDifficulty(el) {
  const parent = el.parentElement;
  parent.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

function generateCustom() {
  const grade = parseInt($('custom-grade').value);
  State.grade = grade;

  const typeTags = document.querySelectorAll('#custom-types .tag.active');
  const types = Array.from(typeTags).map(t => t.dataset.type);

  const diffTag = document.querySelector('#difficulty-tags .tag.active');
  const difficulty = diffTag ? diffTag.dataset.diff : 'mix';

  const count = parseInt($('custom-count').value);

  if (types.length === 0) {
    showToast('请至少选择一种题型', 'error');
    return;
  }

  const qs = selectQuestions(grade, types, difficulty, count);
  if (qs.length === 0) return;

  State.questions = qs;
  State.isUnlocked = false;
  State.timerStart = nowTs();
  State.timerEnd = null;
  checkUnlock();

  $('header-title').textContent = '📝 试卷预览';
  $('btn-back').style.display = 'block';
  renderPaper();
  showScreen('screen-preview');
}

// ============================================================
// 渲染试卷
// ============================================================
function renderPaper(showAnswersOnly = false) {
  const qs = State.questions;
  if (!qs || qs.length === 0) return;

  const gradeName = State.grade <= 6 ? ['', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级'][State.grade] :
    ['', '', '', '', '', '', '', '七年级', '八年级', '九年级'][State.grade];
  const phaseName = State.phase === PHASE_ELEMENTARY ? '小学' : '初中';

  $('paper-title').textContent = `${phaseName}数学${State.mode === 'daily' ? '每日一练' : '综合训练'}`;
  $('paper-meta').textContent = `${gradeName} | 共${qs.length}题 | 满分100分`;
  $('paper-total').textContent = qs.length;

  const container = $('questions-container');
  let html = '';

  qs.forEach((q, i) => {
    const idx = i + 1;
    const locked = !State.isUnlocked && i >= 5;
    const diffStar = q.difficulty === 3 ? '⭐⭐⭐' : q.difficulty === 2 ? '⭐⭐' : '⭐';
    const showResult = showAnswersOnly && q.isCorrect !== null;

    html += `<div class="question-item${locked ? ' locked' : ''}${showResult && q.isCorrect ? ' answered-correct' : ''}${showResult && !q.isCorrect ? ' answered-wrong' : ''}" data-id="${q.id}">`;
    html += `<div class="q-header">`;
    html += `<span class="q-num">${idx}.</span>`;
    html += `<span class="q-diff">${diffStar}</span>`;
    html += `<span style="font-size:.78rem;color:var(--gray-400);margin-left:auto">${TYPE_MAP[q.type] || q.type}</span>`;
    html += `</div>`;

    html += `<div class="q-body">${q.q}</div>`;

    // 选择题
    if (q.type === 'choice' && q.opts) {
      html += `<div class="q-options">`;
      q.opts.forEach((o, oi) => {
        const letter = String.fromCharCode(65 + oi);
        const sel = q.userAns === o ? ' sel' : '';
        html += `<label class="q-opt${sel}" onclick="answerChoice('${q.id}','${o.replace(/'/g,"\\'")}',this)">`;
        html += `<input type="radio" name="q_${q.id}" value="${o}">${letter}. ${o}</label>`;
      });
      html += `</div>`;
    }

    // 填空题和计算题
    if (q.type === 'fill' || q.type === 'calc' || q.type === 'app' || q.type === 'proof') {
      html += `<input class="q-input" placeholder="请作答" value="${q.userAns || ''}" oninput="answerFill('${q.id}',this.value)">`;
    }

    // 答题结果
    if (showResult) {
      if (q.isCorrect) {
        html += `<div class="q-result correct">✅ 正确</div>`;
      } else {
        html += `<div class="q-result wrong">❌ 正确答案：${q.a}</div>`;
        if (q.tags) html += `<div class="q-chapter">📌 ${q.tags.join(' · ')}</div>`;
      }
    }

    // 章节标注
    if (State.phase === PHASE_JUNIOR) {
      html += `<div class="q-chapter">${q.chapter}</div>`;
    }

    html += `</div>`;
  });

  container.innerHTML = html;

  // 支付墙
  const payArea = $('pay-wall-area');
  if (!State.isUnlocked) {
    const remain = qs.length - 5;
    payArea.innerHTML = `
      <div class="pay-wall">
        <div class="pay-icon">🔒</div>
        <h3>解锁完整试卷</h3>
        <div class="pay-price">¥1.00 <small>永久使用</small></div>
        <div class="pay-desc">剩余 ${remain} 题被锁定 | 解锁后可打印/下载PDF</div>
        <button class="btn btn-orange btn-lg" onclick="requireUnlock()">🔓 1元解锁完整版</button>
      </div>
    `;
  } else {
    payArea.innerHTML = '';
  }

  $('unlocked-actions').style.display = State.isUnlocked ? 'block' : 'none';
  $('answer-area').style.display = 'none';
}

// ============================================================
// 答题交互
// ============================================================
function answerChoice(id, val, el) {
  const q = State.questions.find(x => x.id === id);
  if (!q) return;
  q.userAns = val;

  // 更新UI
  const parent = el.closest('.q-options');
  if (parent) {
    parent.querySelectorAll('.q-opt').forEach(l => l.classList.remove('sel'));
    el.classList.add('sel');
  }
}

function answerFill(id, val) {
  const q = State.questions.find(x => x.id === id);
  if (!q) return;
  q.userAns = val;
}

// ============================================================
// 提交批改
// ============================================================
function submitPaper() {
  const qs = State.questions;
  if (!qs || qs.length === 0) { showToast('请先生成试卷', 'info'); return; }

  let correct = 0;
  let unanswered = 0;

  qs.forEach(q => {
    if (!q.userAns || q.userAns.trim() === '') {
      q.isCorrect = false;
      q.showAnswer = true;
      unanswered++;
      return;
    }
    const ua = q.userAns.trim();
    const aa = q.a.trim();
    q.isCorrect = ua === aa;
    q.showAnswer = true;
    if (q.isCorrect) correct++;
  });

  // 记录错题
  qs.forEach(q => {
    if (!q.isCorrect) addToWrongBook(q);
  });

  // 记录本次练习
  const elapsed = Math.round((nowTs() - State.timerStart) / 1000);
  State.timerEnd = nowTs();

  const record = {
    date: todayStr(),
    time: timeStr(),
    grade: State.grade,
    phase: State.phase,
    mode: State.mode,
    total: qs.length,
    correct: correct,
    elapsed: elapsed,
  };
  Store.records = [record, ...Store.records].slice(0, 200);

  // 跳转结果页
  showResult(correct, qs.length, elapsed);
}

// ============================================================
// 结果页
// ============================================================
function showResult(correct, total, elapsed) {
  const pct = Math.round(correct / total * 100);
  let cls = 'bad';
  if (pct >= 80) cls = 'good';
  else if (pct >= 60) cls = 'ok';

  const min = Math.floor(elapsed / 60);
  const sec = elapsed % 60;

  $('header-title').textContent = '📊 练习结果';
  $('btn-back').style.display = 'block';

  const html = `
    <div class="section-title">本次练习成绩</div>
    <div class="result-card">
      <div style="font-size:1.1rem">${correct}/${total} 题正确</div>
      <div class="r-score ${cls}">${pct}%</div>
      <div class="result-stats">
        <div class="stat"><div class="stat-n">${total}</div><div class="stat-l">总题数</div></div>
        <div class="stat"><div class="stat-n" style="color:var(--green)">${correct}</div><div class="stat-l">正确</div></div>
        <div class="stat"><div class="stat-n" style="color:var(--red)">${total - correct}</div><div class="stat-l">错题</div></div>
        <div class="stat"><div class="stat-n">${min}:${sec.toString().padStart(2, '0')}</div><div class="stat-l">用时</div></div>
      </div>
      ${pct >= 80 ? '<div style="font-size:1.2rem;margin:8px 0">🌟 太棒了！继续加油！</div>' :
        pct >= 60 ? '<div style="font-size:1.2rem;margin:8px 0">💪 不错哦，再接再厉！</div>' :
        '<div style="font-size:1.2rem;margin:8px 0">📚 错题已加入错题本，多练练！</div>'}
      <div class="btn-group" style="justify-content:center;margin-top:14px">
        <button class="btn btn-primary" onclick="showReview()">📖 查看解析</button>
        <button class="btn btn-outline" onclick="goHome()">🏠 回到首页</button>
      </div>
    </div>
  `;
  $('result-content').innerHTML = html;
  showScreen('screen-result');
}

function showReview() {
  $('header-title').textContent = '📖 题目解析';
  $('btn-back').style.display = 'block';
  showScreen('screen-preview');
  renderPaper(true);
}

// ============================================================
// 错题本
// ============================================================
function addToWrongBook(q) {
  let wb = Store.wrongBook;
  if (!wb.some(w => w.id === q.id)) {
    wb.unshift({
      id: q.id,
      q: q.q,
      type: q.type,
      opts: q.opts,
      a: q.a,
      grade: q.grade,
      chapter: q.chapter,
      userAns: q.userAns,
      date: todayStr()
    });
    if (wb.length > 500) wb = wb.slice(0, 500);
    Store.wrongBook = wb;
  }
}

function showWrongBook() {
  $('header-title').textContent = '📕 错题本';
  $('btn-back').style.display = 'block';

  const filterVal = $('wrong-filter').value;
  let wb = Store.wrongBook;

  // 按学段和年级过滤
  if (State.phase === PHASE_ELEMENTARY) {
    wb = wb.filter(q => q.grade >= 1 && q.grade <= 6);
  } else {
    wb = wb.filter(q => q.grade >= 7);
  }

  if (filterVal !== 'all') {
    wb = wb.filter(q => q.grade === parseInt(filterVal));
  }

  const list = $('wrong-list');
  if (wb.length === 0) {
    list.innerHTML = '<div class="empty-state"><div class="e-icon">🎉</div><p>没有错题，继续保持！</p></div>';
    showScreen('screen-wrong');
    return;
  }

  let html = '';
  wb.forEach((q, i) => {
    const names = ['', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级', '七年级', '八年级', '九年级'];
    html += `<div class="wrong-item">
      <div class="w-header">
        <span><strong>${q.q}</strong></span>
        <span class="w-grade">${names[q.grade] || q.grade + '年级'} · ${TYPE_MAP[q.type] || q.type}</span>
      </div>
      <div>你的答案：<span class="w-yours">${q.userAns || '未作答'}</span>　正确答案：<span class="w-ans">${q.a}</span></div>
      <div class="w-actions">
        <button class="btn btn-outline" style="flex:1;padding:6px;font-size:.82rem;min-height:34px" onclick="retryWrong('${q.id}')">🔄 重做</button>
        <button class="btn btn-danger" style="flex:1;padding:6px;font-size:.82rem;min-height:34px" onclick="removeWrong('${q.id}')">✕ 移除</button>
        <span class="w-grade" style="font-size:.72rem;color:var(--gray-400);margin-left:4px">${q.date}</span>
      </div>
    </div>`;
  });
  list.innerHTML = html;
  updateWrongCount();
  showScreen('screen-wrong');
}

function retryWrong(id) {
  const wb = Store.wrongBook;
  const idx = wb.findIndex(w => w.id === id);
  if (idx === -1) return;
  const q = wb[idx];

  // 移除出错题本
  wb.splice(idx, 1);
  Store.wrongBook = wb;

  // 构建单题试卷
  State.questions = [{
    id: q.id,
    grade: q.grade,
    type: q.type,
    chapter: q.chapter || '',
    difficulty: 1,
    q: q.q,
    opts: q.opts || null,
    a: q.a,
    userAns: null,
    isCorrect: null,
    showAnswer: false
  }];
  State.mode = 'custom';
  State.isUnlocked = true;
  State.timerStart = nowTs();

  $('header-title').textContent = '🔄 错题重做';
  $('btn-back').style.display = 'block';
  renderPaper();
  showScreen('screen-preview');

  // 添加提交按钮
  const container = $('questions-container');
  const submitDiv = document.createElement('div');
  submitDiv.style.cssText = 'text-align:center;margin-top:14px';
  submitDiv.innerHTML = '<button class="btn btn-primary" onclick="submitRetry(\'' + id + '\')">📝 提交</button>';
  container.appendChild(submitDiv);
}

function submitRetry(id) {
  const q = State.questions[0];
  if (!q || !q.userAns) { showToast('请先作答', 'error'); return; }

  q.isCorrect = q.userAns.trim() === q.a.trim();
  q.showAnswer = true;

  if (q.isCorrect) {
    showToast('🎉 答对了！已从错题本移除', 'success');
    setTimeout(() => showWrongBook(), 1200);
  } else {
    // 重新加入错题本
    const wb = Store.wrongBook;
    if (!wb.some(w => w.id === id)) {
      wb.unshift({ id: q.id, q: q.q, type: q.type, a: q.a, grade: q.grade, userAns: q.userAns, date: todayStr() });
      Store.wrongBook = wb;
    }
    setTimeout(() => showWrongBook(), 1200);
  }
}

function removeWrong(id) {
  if (!confirm('确定移除这道错题吗？')) return;
  let wb = Store.wrongBook;
  wb = wb.filter(w => w.id !== id);
  Store.wrongBook = wb;
  showWrongBook();
  showToast('已移除', 'info');
}

function clearWrongBook() {
  if (!confirm('确定清空所有错题吗？')) return;

  const filterVal = $('wrong-filter').value;
  let wb = Store.wrongBook;
  if (filterVal === 'all') {
    // 清空当前学段
    if (State.phase === PHASE_ELEMENTARY) {
      wb = wb.filter(q => q.grade >= 7);
    } else {
      wb = wb.filter(q => q.grade < 7 || q.grade > 9);
    }
  } else {
    wb = wb.filter(q => q.grade !== parseInt(filterVal));
  }
  Store.wrongBook = wb;
  showWrongBook();
  showToast('已清空', 'info');
}

function exportWrongJSON() {
  const wb = Store.wrongBook;
  const filterVal = $('wrong-filter').value;
  let data = wb;
  if (filterVal !== 'all') data = wb.filter(q => q.grade === parseInt(filterVal));
  else if (State.phase === PHASE_ELEMENTARY) data = wb.filter(q => q.grade >= 1 && q.grade <= 6);
  else data = wb.filter(q => q.grade >= 7);

  if (data.length === 0) { showToast('没有错题可导出', 'info'); return; }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `错题本_${todayStr()}.json`;
  a.click();
  showToast('导出成功', 'success');
}

// ============================================================
// 支付/解锁模块
// ============================================================
function checkUnlock() {
  const info = Store.unlockInfo;
  if (!info) { State.isUnlocked = false; return false; }
  if (nowTs() < info.expireAt) {
    State.isUnlocked = true;
    return true;
  }
  Store.unlockInfo = null;
  State.isUnlocked = false;
  return false;
}

function showUnlockInfo() {
  if (checkUnlock()) {
    const remain = Math.round((Store.unlockInfo.expireAt - nowTs()) / 3600000);
    showToast(`已解锁（剩余${remain}小时）`, 'success');
  } else {
    showToast('试卷需要解锁后才能查看全部内容', 'info');
  }
}

function requireUnlock() {
  if (checkUnlock()) return true;
  $('pay-modal').classList.add('show');
  return false;
}

function closePayModal() {
  $('pay-modal').classList.remove('show');
}
$('pay-modal').addEventListener('click', function (e) { if (e.target === this) closePayModal(); });

function applyCoupon() {
  const code = $('coupon-input').value.trim().toUpperCase();
  if (code === 'TEST2024') {
    doUnlock('coupon');
    showToast('🎉 优惠码验证成功！已免费解锁', 'success');
    closePayModal();
    if (State.questions.length > 0) renderPaper();
  } else {
    showToast('优惠码无效，请重试', 'error');
  }
}

function simulatePay() {
  doUnlock('payment');
  showToast('💰 支付成功！试卷已解锁', 'success');
  closePayModal();
  if (State.questions.length > 0) renderPaper();
}

function doUnlock(method) {
  const expire = nowTs() + 86400000; // 24小时
  Store.unlockInfo = { unlocked: true, unlockTime: nowTs(), method, expireAt: expire };
  State.isUnlocked = true;
}

// ============================================================
// 生成答案页
// ============================================================
function generateAnswer() {
  const qs = State.questions;
  let html = '';
  qs.forEach((q, i) => {
    html += `<div class="answer-item">
      <strong>${i + 1}.</strong> ${q.q}<br>
      答案：<strong style="color:var(--green)">${q.a}</strong>
      ${q.chapter ? `<span style="color:var(--gray-400);font-size:.78rem"> [${q.chapter}]</span>` : ''}
    </div>`;
  });
  $('answer-content').innerHTML = html;
  $('answer-area').style.display = 'block';
  showToast('答案已生成', 'success');
}

// ============================================================
// 打印
// ============================================================
function printPaper() {
  window.print();
}

// ============================================================
// PDF导出
// ============================================================
function downloadPDF() {
  showToast('正在生成PDF...', 'info');
  const element = $('print-area');
  const opt = {
    margin: [12, 12, 12, 12],
    filename: `数学练习卷_${todayStr()}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, letterRendering: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };
  html2pdf().set(opt).from(element).save().then(() => {
    showToast('PDF下载成功！', 'success');
  }).catch(e => {
    showToast('PDF生成失败，请重试', 'error');
    console.error(e);
  });
}

// ============================================================
// 导航
// ============================================================
function goHome() {
  State.questions = [];
  State.mode = null;
  State.isUnlocked = false;
  $('btn-back').style.display = 'none';
  $('header-title').textContent = '试题生成器';
  showScreen('screen-phase');
}

function goBack() {
  // 简单的返回逻辑：根据当前显示内容确定
  const screens = ['screen-phase', 'screen-grade', 'screen-preview', 'screen-result', 'screen-wrong', 'screen-custom', 'screen-daily'];
  const active = document.querySelector('.screen.active');
  if (!active) { goHome(); return; }

  const id = active.id;
  if (id === 'screen-grade' || id === 'screen-custom' || id === 'screen-daily' || id === 'screen-wrong') {
    // 回到学段选择
    goHome();
  } else if (id === 'screen-preview' || id === 'screen-result') {
    // 回到年级页面
    $('header-title').textContent = State.grade <= 6 ?
      ['', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级'][State.grade] :
      ['', '', '', '', '', '', '', '七年级', '八年级', '九年级'][State.grade];
    selectGrade(State.grade);
  } else {
    goHome();
  }
}

// ============================================================
// 初始化
// ============================================================
function initApp() {
  checkUnlock();

  // 为tag添加基础事件
  // 综合训练中的标签事件已经在html中用onclick绑定
  const typeTags = document.querySelectorAll('#custom-types .tag');
  typeTags.forEach(t => {
    if (!t.onclick) t.onclick = function () { this.classList.toggle('active'); };
  });
  const diffTags = document.querySelectorAll('#difficulty-tags .tag');
  diffTags.forEach(t => {
    if (!t.onclick) t.onclick = function () {
      diffTags.forEach(d => d.classList.remove('active'));
      this.classList.add('active');
    };
  });

  updateWrongCount();

  // 更新打印计数
  const count = Store.get('printCount', 12345);
  const el = $('print-count');
  if (el) el.textContent = count.toLocaleString();

  console.log(`✅ 试题生成器已启动`);
  console.log(`📊 小学题库：${BANK.e.length}题，初中题库：${BANK.j.length}题`);
}

document.addEventListener('DOMContentLoaded', initApp);
