// Linux 期末复习 · 答题逻辑
// 功能：第一次考试 / 第二次考试 / 顺序练习 / 错题集 / 重复答题 / 本地进度保存
(function () {
  'use strict';

  var STORAGE_KEY = 'linux-exam-review-v1';
  var app = document.getElementById('app');

  // 两场考试：第一次考试 = 题号 1-32，第二次考试 = 题号 33-77
  var EXAMS = [
    { key: 'exam1', name: '作业1 Linux系统概述和基本命令', from: 1, to: 32 },
    { key: 'exam2', name: '作业2 存储进程服务和shell编程', from: 33, to: 77 },
    { key: 'all', name: '全题库（两套作业合并）', from: 1, to: 77 }
  ];

  // 题型筛选：全部 / 单选 / 多选 / 判断 / 填空 / 简答
  var TYPE_FILTERS = [
    { key: 'all', label: '全部' },
    { key: 'single', label: '单选题' },
    { key: 'multiple', label: '多选题' },
    { key: 'judge', label: '判断题' },
    { key: 'fill', label: '填空题' },
    { key: 'short', label: '简答题' }
  ];

  // ---------- 状态 ----------
  var state = loadState();
  var session = {
    mode: 'practice',        // practice 练习 | wrong 错题重做 | wrongList 错题集列表
    wrongList: [],
    wrongIndex: 0,
    wrongAnswered: {},       // 本轮错题重做中已作答的题：qid -> true
    multipleSelected: {}     // 多选题临时选中：qid -> [字母]
  };

  // 单选/判断题答对后自动进入下一题的定时器
  var autoNextTimer = null;

  function clearAutoNext() {
    if (autoNextTimer) {
      clearTimeout(autoNextTimer);
      autoNextTimer = null;
    }
  }

  // 答对后延迟 500ms 自动跳下一题；若期间切换了题目则放弃
  function scheduleAutoNext(qid) {
    clearAutoNext();
    autoNextTimer = setTimeout(function () {
      autoNextTimer = null;
      if (session.mode === 'wrong') {
        if (session.wrongIndex < session.wrongList.length - 1) {
          session.wrongIndex++;
          render();
        } else {
          session.mode = 'wrongList';
          render();
        }
        return;
      }
      if (session.mode !== 'practice') return;
      var list = practiceQuestions();
      var idx = curExam().practiceIndex;
      var cur = list[idx];
      if (!cur || cur.id !== qid) return;
      if (idx >= list.length - 1) return;
      curExam().practiceIndex = idx + 1;
      saveState();
      render();
    }, 500);
  }

  function emptyExam() {
    return { records: {}, wrongIds: [], practiceIndex: 0, shuffleOrder: null, optionOrders: {} };
  }

  function loadState() {
    var base = { currentExam: EXAMS[0].key, typeFilter: 'all', shuffleMode: false, shufflePlan: 0, exams: {} };
    EXAMS.forEach(function (e) { base.exams[e.key] = emptyExam(); });
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && s.typeFilter) base.typeFilter = s.typeFilter;
        if (s && s.shuffleMode) base.shuffleMode = true;
        if (s && typeof s.shufflePlan === 'number') base.shufflePlan = ((s.shufflePlan % 5) + 5) % 5;
        if (s && s.exams) {
          if (s.currentExam && base.exams[s.currentExam]) base.currentExam = s.currentExam;
          EXAMS.forEach(function (e) {
            var d = s.exams[e.key];
            if (d) {
              base.exams[e.key] = {
                records: d.records || {},
                wrongIds: d.wrongIds || [],
                practiceIndex: d.practiceIndex || 0,
                shuffleOrder: d.shuffleOrder || null,
                optionOrders: d.optionOrders || {}
              };
            }
          });
        } else if (s) {
          // 旧版单题库数据（只有第一套题）归入第一次考试
          base.exams.exam1 = {
            records: s.records || {},
            wrongIds: s.wrongIds || [],
            practiceIndex: s.practiceIndex || 0,
            shuffleOrder: null,
            optionOrders: {}
          };
        }
      }
    } catch (e) { /* 数据损坏或不可用时忽略 */ }
    return base;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        currentExam: state.currentExam,
        typeFilter: state.typeFilter,
        shuffleMode: state.shuffleMode,
        shufflePlan: state.shufflePlan || 0,
        exams: state.exams
      }));
    } catch (e) { /* 存储不可用时忽略 */ }
  }

  // 当前考试的答题数据（记录 / 错题 / 练习位置）
  function curExam() {
    if (!state.exams[state.currentExam]) state.exams[state.currentExam] = emptyExam();
    return state.exams[state.currentExam];
  }

  function examInfo() {
    for (var i = 0; i < EXAMS.length; i++) {
      if (EXAMS[i].key === state.currentExam) return EXAMS[i];
    }
    return EXAMS[0];
  }

  // 当前考试的题目列表
  function examQuestions() {
    var info = examInfo();
    return QUESTIONS.filter(function (q) { return q.id >= info.from && q.id <= info.to; });
  }

  // 按题型筛选后的练习列表（全部时等于当前考试全部题）
  function practiceQuestions() {
    var list = examQuestions();
    if (state.typeFilter !== 'all') {
      list = list.filter(function (q) { return q.type === state.typeFilter; });
    }
    // 全题库模式：按题型分类后顺序排列（单选、多选、判断、填空、简答）
    if (state.currentExam === 'all') {
      var order = ['single', 'multiple', 'judge', 'fill', 'short'];
      list = list.slice().sort(function (a, b) {
        var ia = order.indexOf(a.type), ib = order.indexOf(b.type);
        if (ia !== ib) return ia - ib;
        return a.id - b.id;
      });
    }
    return list;
  }

  // ---------- 工具函数 ----------
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalize(s) {
    return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function letterOf(i) {
    return String.fromCharCode(65 + i);
  }

  // Fisher-Yates 洗牌（原地打乱并返回数组）
  function shuffleArray(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }

  // 判断两个 id 数组是否包含同一组元素
  function sameIdSet(a, b) {
    if (!a || a.length !== b.length) return false;
    var map = {};
    a.forEach(function (id) { map[id] = true; });
    for (var i = 0; i < b.length; i++) {
      if (!map[b[i]]) return false;
    }
    return true;
  }

  // 五套选项排列方案（对任意选项数 n 生成原索引的排列）
  // 方案0：相邻交换 0<->1, 2<->3...；方案1：整体反转；
  // 方案2：循环左移1位；方案3：循环左移2位；方案4：偶数位在前、奇数位在后
  function optionPlanFor(plan, n) {
    var arr = [];
    for (var i = 0; i < n; i++) arr.push(i);
    var p = ((plan % 5) + 5) % 5;
    if (p === 0) {
      for (var i = 0; i + 1 < n; i += 2) {
        var t = arr[i]; arr[i] = arr[i + 1]; arr[i + 1] = t;
      }
      return arr;
    }
    if (p === 1) return arr.reverse();
    if (p === 2) {
      if (n > 1) { var first = arr.shift(); arr.push(first); }
      return arr;
    }
    if (p === 3) {
      var k = n > 1 ? 2 % n : 0;
      for (var i = 0; i < k; i++) { var x = arr.shift(); arr.push(x); }
      return arr;
    }
    var even = [], odd = [];
    for (var i = 0; i < n; i++) {
      if (i % 2 === 0) even.push(i); else odd.push(i);
    }
    return even.concat(odd);
  }

  // 当前方案下选项的显示排列（原索引顺序）；判断题或未开启乱序时返回 null
  function optionOrderFor(q) {
    if (!state.shuffleMode) return null;
    if (q.type !== 'single' && q.type !== 'multiple') return null;
    return optionPlanFor(state.shufflePlan || 0, q.options.length);
  }

  // 把原字母映射为当前方案下显示的字母
  function displayLetterFor(q, origLetter) {
    if (q.type !== 'single' && q.type !== 'multiple') return origLetter;
    var order = optionOrderFor(q);
    if (!order) return origLetter;
    var origIdx = origLetter.charCodeAt(0) - 65;
    var pos = order.indexOf(origIdx);
    return pos === -1 ? origLetter : letterOf(pos);
  }

  // 反馈区显示的正确答案（乱序模式下按当前显示字母）
  function correctAnswerDisplay(q) {
    if (q.type === 'single') {
      var dl = displayLetterFor(q, q.answer);
      return dl + '. ' + q.options[q.answer.charCodeAt(0) - 65];
    }
    if (q.type === 'multiple') {
      return q.answers.map(function (a) { return displayLetterFor(q, a); }).join('、');
    }
    return correctAnswerText(q);
  }

  function getQuestionById(id) {
    for (var i = 0; i < QUESTIONS.length; i++) {
      if (QUESTIONS[i].id === id) return QUESTIONS[i];
    }
    return null;
  }

  // 题号显示：全题库按分类后的顺序从 1 连续编号；
  // 作业1/作业2 按所属考试从 1 开始编号（第二次作业显示 1-45）
  function displayNumber(q, pos) {
    if (state.currentExam === 'all') {
      if (typeof pos === 'number') return pos + 1;
      return q.id;
    }
    for (var i = 0; i < EXAMS.length; i++) {
      if (q.id >= EXAMS[i].from && q.id <= EXAMS[i].to) {
        return q.id - EXAMS[i].from + 1;
      }
    }
    return q.id;
  }

  function typeLabel(type) {
    var map = { single: '单选题', multiple: '多选题', judge: '判断题', fill: '填空题', short: '简答题' };
    return map[type] || type;
  }

  function hasRecord(id) {
    return Object.prototype.hasOwnProperty.call(curExam().records, id);
  }

  // 当前是否允许作答：练习模式未答过才可答；错题重做模式本轮未答过即可答
  function canAnswer(id) {
    if (session.mode === 'wrong') return !session.wrongAnswered[id];
    return !hasRecord(id);
  }

  // ---------- 判分 ----------
  function judge(q, userAnswer) {
    if (q.type === 'single') return userAnswer === q.answer;
    if (q.type === 'multiple') {
      var a = userAnswer.slice().sort().join('');
      var b = q.answers.slice().sort().join('');
      return a === b;
    }
    if (q.type === 'judge') return userAnswer === q.answer;
    if (q.type === 'fill' || q.type === 'short') {
      for (var i = 0; i < q.blanks.length; i++) {
        var blank = q.blanks[i];
        var val = String(userAnswer[i] == null ? '' : userAnswer[i]);
        var ok = false;
        for (var j = 0; j < blank.accept.length; j++) {
          var a1 = blank.caseSensitive ? val.trim().replace(/\s+/g, ' ') : normalize(val);
          var a2 = blank.caseSensitive ? String(blank.accept[j]).trim().replace(/\s+/g, ' ') : normalize(blank.accept[j]);
          if (a1 === a2) { ok = true; break; }
        }
        if (!ok) return false;
      }
      return true;
    }
    return false;
  }

  function correctAnswerText(q) {
    if (q.type === 'single') {
      return q.answer + '. ' + q.options[q.answer.charCodeAt(0) - 65];
    }
    if (q.type === 'multiple') return q.answers.join('、');
    if (q.type === 'judge') return q.answer;
    if (q.type === 'fill' || q.type === 'short') {
      var parts = [];
      for (var i = 0; i < q.blanks.length; i++) parts.push(q.blanks[i].accept[0]);
      return parts.join('；');
    }
    return '';
  }

  function recordResult(q, correct, userAnswer) {
    var ex = curExam();
    var prev = ex.records[q.id] || { correct: false, wrongCount: 0 };
    ex.records[q.id] = {
      correct: correct,
      wrongCount: prev.wrongCount + (correct ? 0 : 1),
      userAnswer: userAnswer
    };
    if (correct) {
      ex.wrongIds = ex.wrongIds.filter(function (id) { return id !== q.id; });
    } else if (ex.wrongIds.indexOf(q.id) === -1) {
      ex.wrongIds.push(q.id);
    }
    saveState();
  }

  // 开始一轮错题重做：按题号顺序把当前考试的所有错题一起重做
  function startWrongPractice() {
    var ids = curExam().wrongIds.slice().sort(function (a, b) { return a - b; });
    session.wrongList = ids;
    session.wrongIndex = 0;
    session.wrongAnswered = {};
    session.multipleSelected = {};
    session.mode = 'wrong';
  }

  // ---------- 渲染 ----------
  function render() {
    var main;
    if (session.mode === 'manual') {
      main = topbarHtml() + manualViewHtml();
    } else if (session.mode === 'wrongList') {
      main = topbarHtml() + wrongListHtml();
    } else {
      main = topbarHtml() + (session.mode === 'practice' ? typeFilterHtml() : '') + questionViewHtml();
    }
    app.innerHTML = main + disclaimerHtml();
    scrollCurrentDotIntoView();
  }

  // 命令手册视图：单独界面，可切回练习
  function manualViewHtml() {
    var html = '<div class="manual-head">' +
      '<button class="btn" data-action="go-practice">返回练习</button>' +
      '<span class="manual-hint">Linux 命令复习手册 · 考生版</span>' +
      '</div>';
    html += '<div class="manual-body">' + (window.MANUAL_HTML || '<p>手册内容未加载。</p>') + '</div>';
    return html;
  }

  // 题号导航自动滚到当前题号，只滚导航区域不滚页面
  function scrollCurrentDotIntoView() {
    var wrap = app.querySelector('.nav-wrap');
    if (!wrap) return;
    var dot = wrap.querySelector('.q-dot.current');
    if (!dot) return;
    var wr = wrap.getBoundingClientRect();
    var dr = dot.getBoundingClientRect();
    var pad = 8;
    if (dr.top < wr.top + pad) {
      wrap.scrollTop -= (wr.top + pad - dr.top);
    } else if (dr.bottom > wr.bottom - pad) {
      wrap.scrollTop += (dr.bottom - wr.bottom + pad);
    }
  }

  // 免责声明：所有视图底部显示
  function disclaimerHtml() {
    return '<footer class="disclaimer">免责声明：本页题目、答案与解析整理自课程作业截图，仅供个人复习参考。' +
      '答案以教材、任课老师讲解和考试系统判定为准；解析为学习辅助，可能存在疏漏，' +
      '如有疑问请以官方标准答案为准。</footer>';
  }

  // 题型筛选栏
  function typeFilterHtml() {
    var html = '<div class="type-filter"><span class="filter-label">题型：</span>';
    TYPE_FILTERS.forEach(function (f) {
      html += '<button class="filter-btn' + (state.typeFilter === f.key ? ' active' : '') +
        '" data-action="set-filter" data-type="' + f.key + '">' + f.label + '</button>';
    });
    html += '</div>';
    return html;
  }

  function topbarHtml() {
    var ex = curExam();
    var list = examQuestions();
    var answered = 0;
    var correct = 0;
    list.forEach(function (q) {
      var rec = ex.records[q.id];
      if (rec) {
        answered++;
        if (rec.correct) correct++;
      }
    });
    var rate = answered ? Math.round(correct / answered * 100) : 0;

    var examBtns = '';
    EXAMS.forEach(function (e) {
      examBtns += '<button class="tab exam-tab' + (state.currentExam === e.key ? ' active' : '') +
        '" data-action="switch-exam" data-exam="' + e.key + '">' + e.name + '</button>';
    });

    return '<header class="topbar">' +
      '<div class="brand"><h1>Linux 期末复习</h1><span class="sub">' + examInfo().name + ' · 共 ' + list.length + ' 题</span></div>' +
      '<div class="stats">' +
        '<span>已答 <b>' + answered + '</b>/' + list.length + '</span>' +
        '<span>正确率 <b>' + rate + '%</b></span>' +
      '</div>' +
      '<nav class="tabs">' +
        '<div class="exam-tabs">' + examBtns + '</div>' +
        '<div class="mode-tabs">' +
          '<button class="tab mode-tab' + (session.mode === 'practice' ? ' active' : '') + '" data-action="go-practice">练习</button>' +
          '<button class="tab mode-tab' + (session.mode === 'wrong' || session.mode === 'wrongList' ? ' active' : '') + '" data-action="go-wrong">错题集 <span class="badge">' + ex.wrongIds.length + '</span></button>' +
          '<button class="tab mode-tab' + (session.mode === 'manual' ? ' active' : '') + '" data-action="open-manual">命令手册</button>' +
        '</div>' +
      '</nav>' +
      '<div class="top-actions">' +
        '<button class="btn danger" data-action="clear-wrong">清空错题</button>' +
        '<button class="btn ghost shuffle-btn' + (state.shuffleMode ? ' on' : '') + '" data-action="toggle-shuffle">乱序模式：' + (state.shuffleMode ? '开 · 方案' + ((state.shufflePlan || 0) + 1) : '关') + '</button>' +
        '<button class="btn ghost restart-btn" data-action="restart">重新开始</button>' +
      '</div>' +
      '</header>';
  }

  function questionViewHtml() {
    var list, idx, q;
    if (session.mode === 'wrong') {
      list = session.wrongList;
      idx = session.wrongIndex;
      if (!list.length) return wrongListHtml();
      q = getQuestionById(list[idx]);
      if (!q) return wrongListHtml();
    } else {
      list = practiceQuestions();
      if (!list.length) {
        return '<div class="empty">当前题型暂无题目，换个题型看看。</div>';
      }
      idx = curExam().practiceIndex;
      if (idx < 0) idx = 0;
      if (idx >= list.length) idx = list.length - 1;
      q = list[idx];
    }

    var rec = curExam().records[q.id];
    var answered = !!rec;
    // 错题重做时允许重新作答：只认本轮答过的题
    if (session.mode === 'wrong' && !session.wrongAnswered[q.id]) answered = false;
    var html = '';

    if (session.mode === 'practice') {
      html += '<div class="nav-hint">题号导航可上下滑动查看全部</div>';
      html += '<div class="nav-wrap">' + navGridHtml() + '</div>';
      html += '<div class="progress-line">第 ' + (idx + 1) + ' / ' + list.length + ' 题</div>';
    } else {
      html += '<div class="wrong-head">错题重做 ' + (idx + 1) + ' / ' + list.length + '</div>';
    }

    html += questionCardHtml(q, answered, rec, idx);

    if (session.mode === 'practice') {
      html += '<div class="q-nav-btns">' +
        '<button class="btn" data-action="prev"' + (idx === 0 ? ' disabled' : '') + '>上一题</button>' +
        '<button class="btn primary" data-action="next"' + (idx >= list.length - 1 ? ' disabled' : '') + '>下一题</button>' +
        '</div>';
    } else {
      var last = idx >= list.length - 1;
      html += '<div class="q-nav-btns">' +
        '<button class="btn" data-action="back-wrong-list">切换模式：错题列表</button>' +
        '<button class="btn primary" data-action="next">' + (last ? '完成' : '下一题') + '</button>' +
        '</div>';
    }
    return html;
  }

  function navGridHtml() {
    var ex = curExam();
    var list = practiceQuestions();
    var html = '';
    var groups = [
      { type: 'single', label: '单选题' },
      { type: 'multiple', label: '多选题' },
      { type: 'judge', label: '判断题' },
      { type: 'fill', label: '填空题' },
      { type: 'short', label: '简答题' }
    ];
    groups.forEach(function (g) {
      var items = [];
      list.forEach(function (q, i) {
        if (q.type === g.type) items.push({ q: q, i: i });
      });
      if (!items.length) return;
      html += '<div class="q-group">' +
        '<div class="q-group-title">' + g.label + '（' + items.length + ' 题）</div>' +
        '<div class="q-grid">';
      items.forEach(function (it) {
        var cls = 'q-dot';
        var rec = ex.records[it.q.id];
        if (rec) cls += rec.correct ? ' ok' : ' bad';
        if (it.i === ex.practiceIndex) cls += ' current';
        html += '<button class="' + cls + '" data-action="jump" data-index="' + it.i + '">' + displayNumber(it.q, it.i) + '</button>';
      });
      html += '</div></div>';
    });
    return html;
  }

  function questionCardHtml(q, answered, rec, pos) {
    var html = '<div class="q-card" data-qid="' + q.id + '">';
    html += '<div class="q-head"><span class="q-num">' + displayNumber(q, pos) + '</span><span class="q-type">' + typeLabel(q.type) + '</span></div>';
    html += '<div class="q-stem">' + stemHtml(q, answered, rec) + '</div>';
    html += optionsHtml(q, answered, rec);
    if (answered) {
      html += '<div class="feedback ' + (rec.correct ? 'ok' : 'bad') + '">';
      if (rec.correct) {
        html += '✓ 回答正确';
      } else {
        html += '✗ 回答错误，正确答案：' + escapeHtml(correctAnswerDisplay(q));
      }
      html += '</div>';
      if (q.explanation) {
        html += '<div class="explain">解析：' + escapeHtml(q.explanation) + '</div>';
      }
    }
    html += '</div>';
    return html;
  }

  function stemHtml(q, answered, rec) {
    if (q.type === 'fill' || q.type === 'short') {
      var html = escapeHtml(q.stem);
      for (var i = 0; i < q.blanks.length; i++) {
        var val = '';
        if (answered && rec.userAnswer && rec.userAnswer[i] != null) {
          val = rec.userAnswer[i];
        }
        var input = '<input type="text" class="blank-input" data-blank="' + i + '" value="' +
          escapeHtml(val) + '"' + (answered ? ' disabled' : '') + ' placeholder="填写答案">';
        html = html.replace('{' + i + '}', input);
      }
      return html;
    }
    return escapeHtml(q.stem);
  }

  function optionsHtml(q, answered, rec) {
    if (q.type === 'single' || q.type === 'multiple' || q.type === 'judge') {
      var entries;
      if (q.type === 'judge') {
        entries = [
          { value: '正确', text: '正确' },
          { value: '错误', text: '错误' }
        ];
      } else {
        var order = optionOrderFor(q);
        var idxList = order || q.options.map(function (o, i) { return i; });
        entries = [];
        idxList.forEach(function (origIdx, pos) {
          entries.push({
            value: letterOf(origIdx),
            text: letterOf(pos) + '. ' + q.options[origIdx]
          });
        });
      }

      var html = '<div class="options">';
      entries.forEach(function (entry, i) {
        var value = entry.value;
        var text = entry.text;
        var cls = 'opt';
        var isCorrect, isPicked;

        if (q.type === 'single') {
          isCorrect = value === q.answer;
          isPicked = answered && rec.userAnswer === value;
        } else if (q.type === 'multiple') {
          isCorrect = q.answers.indexOf(value) !== -1;
          isPicked = answered && rec.userAnswer && rec.userAnswer.indexOf(value) !== -1;
          if (!answered && session.multipleSelected[q.id] &&
              session.multipleSelected[q.id].indexOf(value) !== -1) {
            cls += ' selected';
          }
        } else {
          isCorrect = value === q.answer;
          isPicked = answered && rec.userAnswer === value;
        }

        if (answered) {
          if (isCorrect) cls += ' correct';
          else if (isPicked) cls += ' wrong';
        }

        html += '<button class="' + cls + '" data-action="pick" data-qid="' + q.id +
          '" data-value="' + escapeHtml(value) + '"' + (answered ? ' disabled' : '') + '>' +
          escapeHtml(text) + '</button>';
      });
      html += '</div>';

      if (q.type === 'multiple' && !answered) {
        html += '<button class="btn primary submit-btn" data-action="submit" data-qid="' + q.id + '">提交答案</button>';
      }
      return html;
    }

    if (q.type === 'fill' || q.type === 'short') {
      if (!answered) {
        return '<button class="btn primary submit-btn" data-action="submit" data-qid="' + q.id + '">提交答案</button>';
      }
      return '';
    }
    return '';
  }

  function wrongListHtml() {
    var ex = curExam();
    var ids = ex.wrongIds.slice().sort(function (a, b) { return a - b; });
    var html = '<div class="wrong-view">';
    html += '<div class="wrong-title">' + examInfo().name + ' · 错题集（' + ids.length + ' 题）</div>';

    if (!ids.length) {
      html += '<div class="empty">🎉 暂无错题，继续保持！</div>';
    } else {
      html += '<div class="wrong-list">';
      ids.forEach(function (id) {
        var q = getQuestionById(id);
        if (!q) return;
        var rec = ex.records[id] || {};
        var summary = q.stem.replace(/\{\d+\}/g, '____');
        if (summary.length > 46) summary = summary.slice(0, 46) + '…';
        html += '<div class="wrong-item">' +
          '<div class="wrong-info"><span class="q-num">' + displayNumber(q) + '</span>' +
          '<span class="q-type">' + typeLabel(q.type) + '</span> ' + escapeHtml(summary) + '</div>' +
          '<div class="wrong-meta">答错 ' + (rec.wrongCount || 1) + ' 次</div>' +
          '<button class="btn" data-action="redo-one" data-qid="' + id + '">重做</button>' +
          '</div>';
      });
      html += '</div>';
      html += '<div class="wrong-actions">' +
        '<button class="btn primary" data-action="start-wrong">切换模式：重做错题（' + ids.length + ' 题）</button>' +
        '<button class="btn danger" data-action="clear-wrong">清空错题集</button>' +
        '</div>';
    }
    html += '</div>';
    return html;
  }

  // ---------- 事件 ----------
  app.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el || el.disabled) return;
    clearAutoNext();
    var action = el.getAttribute('data-action');
    var qid, q, value, ex;

    if (action === 'switch-exam') {
      var key = el.getAttribute('data-exam');
      if (!state.exams[key]) return;
      if (state.currentExam !== key) {
        state.currentExam = key;
        state.typeFilter = 'all';
        state.exams[key].shuffleOrder = null;
        state.exams[key].optionOrders = {};
        session.mode = 'practice';
        session.wrongList = [];
        session.wrongIndex = 0;
        session.wrongAnswered = {};
        session.multipleSelected = {};
        saveState();
      }
      render();
    } else if (action === 'set-filter') {
      var type = el.getAttribute('data-type');
      if (state.typeFilter === type) return;
      state.typeFilter = type;
      curExam().practiceIndex = 0;
      session.mode = 'practice';
      saveState();
      render();
    } else if (action === 'go-practice') {
      session.mode = 'practice';
      render();
    } else if (action === 'open-manual') {
      session.mode = 'manual';
      render();
    } else if (action === 'go-wrong') {
      // 点进错题集直接进入重做模式；没有错题时才显示空列表
      if (curExam().wrongIds.length) startWrongPractice();
      else session.mode = 'wrongList';
      render();
    } else if (action === 'jump') {
      curExam().practiceIndex = Number(el.getAttribute('data-index'));
      session.mode = 'practice';
      saveState();
      render();
    } else if (action === 'prev') {
      if (session.mode === 'wrong') {
        if (session.wrongIndex > 0) { session.wrongIndex--; render(); }
      } else if (curExam().practiceIndex > 0) {
        curExam().practiceIndex--;
        saveState();
        render();
      }
    } else if (action === 'next') {
      if (session.mode === 'wrong') {
        if (session.wrongIndex < session.wrongList.length - 1) {
          session.wrongIndex++;
          render();
        } else {
          session.mode = 'wrongList';
          render();
        }
      } else if (curExam().practiceIndex < practiceQuestions().length - 1) {
        curExam().practiceIndex++;
        saveState();
        render();
      }
    } else if (action === 'pick') {
      qid = Number(el.getAttribute('data-qid'));
      value = el.getAttribute('data-value');
      q = getQuestionById(qid);
      if (!q || !canAnswer(qid)) return;

      if (q.type === 'single' || q.type === 'judge') {
        var ok = judge(q, value);
        recordResult(q, ok, value);
        if (session.mode === 'wrong') session.wrongAnswered[qid] = true;
        render();
        if (ok) scheduleAutoNext(qid);
      } else if (q.type === 'multiple') {
        if (!session.multipleSelected[qid]) session.multipleSelected[qid] = [];
        var sel = session.multipleSelected[qid];
        var pos = sel.indexOf(value);
        if (pos === -1) sel.push(value);
        else sel.splice(pos, 1);
        render();
      }
    } else if (action === 'submit') {
      qid = Number(el.getAttribute('data-qid'));
      q = getQuestionById(qid);
      if (!q || !canAnswer(qid)) return;

      var userAnswer;
      if (q.type === 'multiple') {
        userAnswer = (session.multipleSelected[qid] || []).slice().sort();
        if (!userAnswer.length) return;
      } else {
        var inputs = app.querySelectorAll('.q-card[data-qid="' + qid + '"] .blank-input');
        userAnswer = [];
        for (var i = 0; i < inputs.length; i++) userAnswer.push(inputs[i].value);
      }
      recordResult(q, judge(q, userAnswer), userAnswer);
      if (session.mode === 'wrong') session.wrongAnswered[qid] = true;
      render();
    } else if (action === 'redo-one') {
      qid = Number(el.getAttribute('data-qid'));
      session.mode = 'wrong';
      session.wrongList = [qid];
      session.wrongIndex = 0;
      session.wrongAnswered = {};
      session.multipleSelected = {};
      render();
    } else if (action === 'start-wrong') {
      if (!curExam().wrongIds.length) { session.mode = 'wrongList'; render(); return; }
      startWrongPractice();
      render();
    } else if (action === 'back-wrong-list') {
      session.mode = 'wrongList';
      render();
    } else if (action === 'clear-wrong') {
      if (!confirm('确定要清空当前考试的错题集吗？答题记录不受影响。')) return;
      ex = curExam();
      ex.wrongIds = [];
      session.wrongList = [];
      session.wrongAnswered = {};
      if (session.mode === 'wrong') session.mode = 'wrongList';
      saveState();
      render();
    } else if (action === 'toggle-shuffle') {
      state.shuffleMode = !state.shuffleMode;
      if (state.shuffleMode) state.shufflePlan = Math.floor(Math.random() * 5);
      ex = curExam();
      ex.shuffleOrder = null;
      ex.optionOrders = {};
      ex.practiceIndex = 0;
      session.multipleSelected = {};
      saveState();
      render();
    } else if (action === 'restart') {
      if (!confirm('确定要清空当前考试的答题记录并重新开始吗？错题集将保留。')) return;
      ex = curExam();
      ex.records = {};
      ex.practiceIndex = 0;
      ex.shuffleOrder = null;
      ex.optionOrders = {};
      state.shufflePlan = Math.floor(Math.random() * 5);
      state.typeFilter = 'all';
      session.multipleSelected = {};
      session.mode = 'practice';
      saveState();
      render();
    }
  });

  // 首次渲染
  render();
})();
