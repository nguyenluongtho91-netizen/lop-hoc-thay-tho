/* ============================================================================
 * SURVEY MODULE — Khảo sát lịch trống học sinh (14h–17h, Thứ 2 đến Thứ 6)
 * Lớp Học Thầy Thọ (v4.362)
 * - Lưu trực tiếp lên Firebase RTDB: /s/<prefix>/schedule_surveys
 * - Học sinh: tích 1 chạm Rảnh / bỏ chọn, gửi & sửa lại bất cứ lúc nào.
 * - Giáo viên: Heatmap tổng hợp, Top 3 giờ vàng, xem ai rảnh/bận/chưa điền,
 *              copy Zalo nhắc chưa điền / chốt lịch kèm, xuất CSV.
 * ============================================================================ */
(function () {
  'use strict';

  var DEFAULT_DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
  var ALL_DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
  var DEFAULT_SLOTS = ['14h00 – 15h00', '15h00 – 16h00', '16h00 – 17h00'];

  var _cache = null;        // { surveys: { <surveyId>: { id, title, classes[], days[], slots[], enabled, createdAt, responses: { <codeKey>: { code, name, cls, free: { 'd_s': true }, note, updatedAt } } } } }
  var _loading = false;
  var _activeSurveyId = null;
  var _activeClassFilter = 'ALL';
  var _selectedCell = null; // { dayIdx, slotIdx }
  var _studentDraft = { free: {}, note: '', surveyId: '' };

  function getCfg() {
    if (window.APP_CFG && window.APP_CFG.u && window.APP_CFG.p) return window.APP_CFG;
    if (window.__CLOUD_CONFIG__ && window.__CLOUD_CONFIG__.u && window.__CLOUD_CONFIG__.p) return window.__CLOUD_CONFIG__;
    return { u: 'https://apphoahoc-191e9-default-rtdb.asia-southeast1.firebasedatabase.app', p: '363h6dgkbshim8ys' };
  }

  function fbUrl(subPath) {
    var c = getCfg();
    var base = String(c.u).replace(/\/+$/, '') + '/s/' + encodeURIComponent(c.p) + '/schedule_surveys';
    return subPath ? (base + '/' + subPath + '.json') : (base + '.json');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function normCls(s) {
    return String(s || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .toLowerCase().replace(/^(lop|khoi)\s*/i, '').replace(/[^a-z0-9]/g, '');
  }

  function normKey(s) {
    return String(s || '').trim().toUpperCase().replace(/[^A-Z0-9_]/g, '') || 'HS';
  }

  function getAllClassesList() {
    var names = new Set();
    try {
      var list = (typeof classesData !== 'undefined' && Array.isArray(classesData)) ? classesData : [];
      list.forEach(function (c) {
        if (c && c.name) names.add(String(c.name).trim());
      });
    } catch (e) {}
    try {
      if (Array.isArray(window.VERCEL_STUDENTS)) {
        window.VERCEL_STUDENTS.forEach(function (s) {
          if (s && s.cls) names.add(String(s.cls).trim());
        });
      }
    } catch (e) {}
    return Array.from(names).filter(function (n) { return n && !/^thí sinh/i.test(n); }).sort();
  }

  function getRosterForClasses(targetClasses) {
    var out = [];
    var seen = new Set();
    var targetSet = (Array.isArray(targetClasses) && targetClasses.length && targetClasses.indexOf('ALL') < 0)
      ? new Set(targetClasses.map(normCls))
      : null;

    function pushStu(code, name, cls) {
      var c = normKey(code);
      if (!c || seen.has(c)) return;
      var nc = normCls(cls);
      if (targetSet && !targetSet.has(nc)) return;
      seen.add(c);
      out.push({ code: String(code || '').trim(), key: c, name: String(name || '').trim(), cls: String(cls || '').trim() });
    }

    try {
      if (typeof classesData !== 'undefined' && Array.isArray(classesData)) {
        classesData.forEach(function (cl) {
          if (!cl || !Array.isArray(cl.students)) return;
          cl.students.forEach(function (st) {
            if (st && (st.code || st.id) && st.name) pushStu(st.code || st.id, st.name, cl.name || '');
          });
        });
      }
    } catch (e) {}
    try {
      if (Array.isArray(window.VERCEL_STUDENTS)) {
        window.VERCEL_STUDENTS.forEach(function (st) {
          if (st && st.code && st.name) pushStu(st.code, st.name, st.cls || '');
        });
      }
    } catch (e) {}
    return out;
  }

  function getStudentId() {
    try {
      if (typeof getStudentIdentity === 'function') return getStudentIdentity();
    } catch (e) {}
    return { name: '', cls: '', code: '' };
  }

  function fetchAll(force) {
    if (_cache && !force) return Promise.resolve(_cache);
    if (_loading) return Promise.resolve(_cache || {});
    _loading = true;
    return fetch(fbUrl('') + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        _cache = (data && typeof data === 'object') ? data : {};
        _loading = false;
        return _cache;
      })
      .catch(function () {
        _loading = false;
        return _cache || {};
      });
  }

  function putSurvey(survey) {
    return fetch(fbUrl(encodeURIComponent(survey.id)), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(survey)
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      if (!_cache) _cache = {};
      _cache[survey.id] = survey;
      return true;
    });
  }

  function deleteSurveyRemote(id) {
    return fetch(fbUrl(encodeURIComponent(id)), { method: 'DELETE' }).then(function (r) {
      if (_cache) delete _cache[id];
      return r.ok;
    });
  }

  function submitStudentResponse(surveyId, payload) {
    var stuKey = normKey(payload.code || payload.name);
    var url = fbUrl(encodeURIComponent(surveyId) + '/responses/' + encodeURIComponent(stuKey));
    return fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      if (!_cache) _cache = {};
      if (!_cache[surveyId]) _cache[surveyId] = { id: surveyId, responses: {} };
      if (!_cache[surveyId].responses) _cache[surveyId].responses = {};
      _cache[surveyId].responses[stuKey] = payload;
      return true;
    });
  }

  function toast(msg) {
    if (typeof window.showAppToast === 'function') window.showAppToast(msg, 'success');
    else alert(msg);
  }

  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(txt).then(function () { return true; }).catch(function () { return fallbackCopy(txt); });
    }
    return Promise.resolve(fallbackCopy(txt));
  }

  function fallbackCopy(txt) {
    var ta = document.createElement('textarea');
    ta.value = txt; ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px';
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function matchSurveyToStudent(sv, stu) {
    if (!sv || !sv.enabled) return false;
    var clsList = Array.isArray(sv.classes) ? sv.classes : [];
    if (!clsList.length || clsList.indexOf('ALL') >= 0) return true;
    var sc = normCls(stu && stu.cls);
    if (!sc) return false;
    return clsList.some(function (c) { return normCls(c) === sc; });
  }

  /* ==========================================================================
   * 1. PHÍA HỌC SINH — Thẻ nhỏ gọn trên trang chủ + Modal tích lịch 1 chạm
   * ========================================================================== */
  function renderStudentSlot(stu) {
    var slot = document.getElementById('sp-survey-notice-slot');
    if (!slot) return false;
    var data = _cache || {};
    var active = Object.values(data).filter(function (sv) { return matchSurveyToStudent(sv, stu); })
      .sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    if (!active.length) { slot.innerHTML = ''; return true; }

    var stuKey = normKey((stu && (stu.code || stu.name)) || '');
    slot.innerHTML = active.map(function (sv) {
      var myResp = (sv.responses && sv.responses[stuKey]) ? sv.responses[stuKey] : null;
      var cnt = myResp && myResp.free ? Object.keys(myResp.free).filter(function (k) { return myResp.free[k]; }).length : 0;
      if (myResp) {
        return '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:10px 0;padding:10px 14px;border-radius:14px;background:#f0fdfa;border:1px solid #99f6e4">' +
          '<div style="display:flex;align-items:center;gap:10px;min-width:200px;flex:1">' +
            '<span style="font-size:20px">🗓</span>' +
            '<div><div style="font-weight:900;font-size:13.5px;color:#0f766e">' + esc(sv.title || 'Khảo sát lịch trống') + '</div>' +
            '<div style="font-size:12.5px;font-weight:700;color:#047857">✅ Em đã gửi lịch trống (' + cnt + ' khung giờ)</div></div>' +
          '</div>' +
          '<button type="button" onclick="SurveyModule.openStudentModal(\'' + esc(sv.id) + '\')" style="padding:7px 13px;border-radius:999px;border:1.5px solid #0f766e;background:#fff;color:#0f766e;font-weight:800;font-size:12.5px;cursor:pointer;white-space:nowrap">✏️ Sửa lại</button>' +
        '</div>';
      }
      return '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:10px 0;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,#ecfeff 0%,#e0f2fe 100%);border:1.5px solid #38bdf8;box-shadow:0 4px 12px rgba(2,132,199,.12)">' +
        '<div style="display:flex;align-items:center;gap:10px;min-width:200px;flex:1">' +
          '<span style="font-size:22px">🗓</span>' +
          '<div><div style="font-weight:900;font-size:14px;color:#0c4a6e">' + esc(sv.title || 'Khảo sát lịch trống buổi chiều') + '</div>' +
          '<div style="font-size:12.5px;font-weight:600;color:#0369a1">Tích những buổi chiều em rảnh để thầy sắp xếp lịch kèm thêm nhé!</div></div>' +
        '</div>' +
        '<button type="button" onclick="SurveyModule.openStudentModal(\'' + esc(sv.id) + '\')" style="padding:8px 14px;border-radius:999px;border:none;background:linear-gradient(135deg,#0284c7,#0f766e);color:#fff;font-weight:800;font-size:12.5px;cursor:pointer;white-space:nowrap;box-shadow:0 3px 8px rgba(2,132,199,.25)">Chọn lịch trống ➜</button>' +
      '</div>';
    }).join('');
    return true;
  }

  function loadStudentSlot(stu) {
    if (_cache) renderStudentSlot(stu);
    fetchAll(true).then(function () {
      if (!renderStudentSlot(stu)) {
        setTimeout(function () { renderStudentSlot(stu); }, 250);
      }
    });
  }

  function ensureStudentModal() {
    var m = document.getElementById('sv-student-modal');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'sv-student-modal';
    m.style.cssText = 'position:fixed;inset:0;z-index:9995;background:rgba(15,23,42,.65);backdrop-filter:blur(3px);display:none;align-items:center;justify-content:center;padding:12px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;';
    document.body.appendChild(m);
    return m;
  }

  function renderStudentModal() {
    var m = ensureStudentModal();
    var sv = _cache && _cache[_studentDraft.surveyId];
    if (!sv) { m.style.display = 'none'; return; }
    var days = Array.isArray(sv.days) && sv.days.length ? sv.days : DEFAULT_DAYS;
    var slots = Array.isArray(sv.slots) && sv.slots.length ? sv.slots : DEFAULT_SLOTS;
    var stu = getStudentId();

    var gridHtml = '<table style="width:100%;border-collapse:separate;border-spacing:6px;text-align:center"><thead><tr>' +
      '<th style="font-size:12px;font-weight:800;color:#64748b;padding:4px">Thứ</th>' +
      slots.map(function (sl) { return '<th style="font-size:12px;font-weight:800;color:#0f766e;padding:4px">' + esc(sl) + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
      days.map(function (day, di) {
        return '<tr><td style="font-weight:900;font-size:13px;color:#0f172a;white-space:nowrap;padding:4px">' + esc(day) + '</td>' +
          slots.map(function (sl, si) {
            var k = di + '_' + si;
            var on = Boolean(_studentDraft.free[k]);
            return '<td><button type="button" onclick="SurveyModule.toggleDraftSlot(\'' + k + '\')" style="width:100%;min-height:42px;border-radius:10px;border:2px solid ' + (on ? '#059669' : '#cbd5e1') + ';background:' + (on ? '#10b981' : '#f8fafc') + ';color:' + (on ? '#fff' : '#64748b') + ';font-weight:900;font-size:13px;cursor:pointer;transition:.12s">' + (on ? '✅ Rảnh' : '—') + '</button></td>';
          }).join('') +
        '</tr>';
      }).join('') +
      '</tbody></table>';

    m.innerHTML =
      '<div style="background:#fff;border-radius:20px;max-width:560px;width:100%;max-height:92vh;overflow:auto;box-shadow:0 24px 60px rgba(15,23,42,.35)">' +
        '<div style="padding:14px 18px;background:linear-gradient(135deg,#0f766e,#0284c7);color:#fff;display:flex;justify-content:space-between;align-items:center">' +
          '<div><div style="font-weight:900;font-size:16px">🗓 ' + esc(sv.title || 'Khảo sát lịch trống') + '</div>' +
          '<div style="font-size:12px;opacity:.92;font-weight:600">' + esc(stu.name || '') + (stu.cls ? ' • Lớp ' + esc(stu.cls) : '') + '</div></div>' +
          '<button type="button" onclick="SurveyModule.closeStudentModal()" style="width:32px;height:32px;border-radius:999px;border:none;background:rgba(255,255,255,.22);color:#fff;font-size:18px;font-weight:900;cursor:pointer">×</button>' +
        '</div>' +
        '<div style="padding:16px">' +
          '<div style="font-size:13px;font-weight:700;color:#475569;margin-bottom:8px">Chạm vào các khung giờ em <b>rảnh</b> để thầy sắp xếp buổi kèm thêm:</div>' +
          '<div style="overflow-x:auto">' + gridHtml + '</div>' +
          '<div style="margin-top:12px"><label style="display:block;font-size:12px;font-weight:800;color:#475569;margin-bottom:4px">Ghi chú thêm (không bắt buộc):</label>' +
            '<textarea id="sv-stu-note" rows="2" placeholder="VD: Chiều Thứ 4 em tan học muộn lúc 14h30..." oninput="SurveyModule.setDraftNote(this.value)" style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1.5px solid #cbd5e1;font-size:13.5px;font-weight:600;resize:vertical">' + esc(_studentDraft.note || '') + '</textarea>' +
          '</div>' +
          '<div style="display:flex;gap:8px;margin-top:14px">' +
            '<button type="button" onclick="SurveyModule.closeStudentModal()" style="padding:11px 16px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:#475569;font-weight:800;cursor:pointer">Đóng</button>' +
            '<button id="sv-stu-submit" type="button" onclick="SurveyModule.submitDraft()" style="flex:1;padding:11px 16px;border-radius:12px;border:none;background:linear-gradient(135deg,#059669,#0f766e);color:#fff;font-weight:900;font-size:14.5px;cursor:pointer;box-shadow:0 6px 14px rgba(5,150,105,.25)">✅ Gửi lịch trống cho thầy</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    m.style.display = 'flex';
  }

  /* ==========================================================================
   * 2. PHÍA GIÁO VIÊN — Quản lý đợt khảo sát, Heatmap, Top 3 giờ vàng & Zalo
   * ========================================================================== */
  function ensureTeacherModal() {
    var m = document.getElementById('sv-teacher-modal');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'sv-teacher-modal';
    m.style.cssText = 'position:fixed;inset:0;z-index:9991;background:#f1f5f9;display:none;flex-direction:column;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;';
    m.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:linear-gradient(135deg,#0f766e 0%,#0284c7 100%);color:#fff;box-shadow:0 4px 14px rgba(15,23,42,.18);flex-wrap:wrap">' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<button type="button" onclick="SurveyModule.closeTeacher()" style="padding:7px 14px;border-radius:999px;border:none;background:rgba(255,255,255,.22);color:#fff;font-weight:800;font-size:13px;cursor:pointer">← Đóng</button>' +
          '<div><div style="font-size:17px;font-weight:900">🗓 KHẢO SÁT LỊCH TRỐNG HỌC SINH</div><div style="font-size:11.5px;opacity:.9;font-weight:600">Tổng hợp buổi chiều 14h–17h (T2–T6) để sắp xếp kèm hỗ trợ thêm</div></div>' +
        '</div>' +
        '<div style="display:flex;gap:8px">' +
          '<button type="button" onclick="SurveyModule.refreshTeacher()" style="padding:7px 13px;border-radius:999px;border:none;background:rgba(255,255,255,.22);color:#fff;font-weight:800;font-size:12.5px;cursor:pointer">🔄 Làm mới</button>' +
          '<button type="button" onclick="SurveyModule.openCreateForm()" style="padding:7px 15px;border-radius:999px;border:none;background:#fff;color:#0f766e;font-weight:900;font-size:12.5px;cursor:pointer">+ Tạo đợt khảo sát</button>' +
        '</div>' +
      '</div>' +
      '<div id="sv-teacher-body" style="flex:1;overflow:auto;padding:16px"></div>';
    document.body.appendChild(m);
    return m;
  }

  function renderTeacherBody() {
    var body = document.getElementById('sv-teacher-body');
    if (!body) return;
    var surveys = Object.values(_cache || {}).sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    if (!surveys.length) {
      body.innerHTML = '<div style="max-width:560px;margin:48px auto;background:#fff;border-radius:18px;padding:36px 24px;text-align:center;border:2px dashed #cbd5e1">' +
        '<div style="font-size:40px;margin-bottom:8px">🗓</div>' +
        '<div style="font-weight:900;font-size:17px;color:#0f172a">Chưa có đợt khảo sát lịch trống nào</div>' +
        '<div style="font-size:13.5px;color:#64748b;margin:6px 0 18px;font-weight:600">Tạo ngay 1 đợt khảo sát chiều 14h–17h (Thứ 2 – Thứ 6) để học sinh tích lịch rảnh!</div>' +
        '<button type="button" onclick="SurveyModule.openCreateForm()" style="padding:11px 20px;border-radius:12px;border:none;background:linear-gradient(135deg,#0f766e,#0284c7);color:#fff;font-weight:900;font-size:14px;cursor:pointer">+ Tạo đợt khảo sát đầu tiên</button>' +
      '</div>';
      return;
    }

    if (!_activeSurveyId || !_cache[_activeSurveyId]) _activeSurveyId = surveys[0].id;
    var sv = _cache[_activeSurveyId];
    var days = Array.isArray(sv.days) && sv.days.length ? sv.days : DEFAULT_DAYS;
    var slots = Array.isArray(sv.slots) && sv.slots.length ? sv.slots : DEFAULT_SLOTS;
    var responses = (sv.responses && typeof sv.responses === 'object') ? sv.responses : {};
    var svClasses = (Array.isArray(sv.classes) && sv.classes.length) ? sv.classes : ['ALL'];
    var roster = getRosterForClasses(_activeClassFilter === 'ALL' ? svClasses : [_activeClassFilter]);
    var totalStu = roster.length;

    // Tính số lượng rảnh từng ô
    var cellData = {};
    var ranking = [];
    var respondedKeys = new Set();
    roster.forEach(function (st) {
      if (responses[st.key]) respondedKeys.add(st.key);
    });
    // Cũng tính cả các phản hồi không khớp roster (nếu có)
    Object.keys(responses).forEach(function (k) {
      if (_activeClassFilter === 'ALL' || normCls(responses[k].cls) === normCls(_activeClassFilter)) {
        if (!roster.some(function (st) { return st.key === k; })) {
          respondedKeys.add(k);
        }
      }
    });

    days.forEach(function (day, di) {
      slots.forEach(function (sl, si) {
        var key = di + '_' + si;
        var freeList = [], busyList = [], missingList = [];
        roster.forEach(function (st) {
          var r = responses[st.key];
          if (!r) missingList.push(st);
          else if (r.free && r.free[key]) freeList.push(Object.assign({}, st, { note: r.note || '' }));
          else busyList.push(Object.assign({}, st, { note: r.note || '' }));
        });
        cellData[key] = { day: day, slot: sl, di: di, si: si, free: freeList, busy: busyList, missing: missingList };
        ranking.push(cellData[key]);
      });
    });
    ranking.sort(function (a, b) { return b.free.length - a.free.length; });
    var maxFree = Math.max(1, ranking[0] ? ranking[0].free.length : 1);

    if (!_selectedCell) _selectedCell = { di: ranking[0] ? ranking[0].di : 0, si: ranking[0] ? ranking[0].si : 0 };
    var sel = cellData[_selectedCell.di + '_' + _selectedCell.si] || ranking[0];

    var listPills = surveys.map(function (item) {
      var on = item.id === sv.id;
      return '<button type="button" onclick="SurveyModule.selectSurvey(\'' + esc(item.id) + '\')" style="padding:7px 13px;border-radius:999px;border:2px solid ' + (on ? '#0f766e' : '#cbd5e1') + ';background:' + (on ? '#f0fdfa' : '#fff') + ';color:' + (on ? '#0f766e' : '#334155') + ';font-weight:800;font-size:12.5px;cursor:pointer">' + (item.enabled ? '🟢 ' : '⚪ ') + esc(item.title) + '</button>';
    }).join('');

    var clsOptions = '<option value="ALL"' + (_activeClassFilter === 'ALL' ? ' selected' : '') + '>Tất cả lớp khảo sát (' + (svClasses[0] === 'ALL' ? 'Mọi lớp' : svClasses.join(', ')) + ')</option>' +
      (svClasses[0] === 'ALL' ? getAllClassesList() : svClasses).map(function (cn) {
        return '<option value="' + esc(cn) + '"' + (_activeClassFilter === cn ? ' selected' : '') + '>Lớp ' + esc(cn) + '</option>';
      }).join('');

    var heatRows = days.map(function (day, di) {
      return '<tr><td style="font-weight:900;font-size:13.5px;color:#0f172a;padding:8px 10px;white-space:nowrap">' + esc(day) + '</td>' +
        slots.map(function (sl, si) {
          var cd = cellData[di + '_' + si];
          var cnt = cd.free.length;
          var ratio = totalStu > 0 ? (cnt / maxFree) : 0;
          var bg = cnt === 0 ? '#f8fafc' : (ratio >= 0.85 ? '#059669' : (ratio >= 0.6 ? '#10b981' : (ratio >= 0.35 ? '#6ee7b7' : '#d1fae5')));
          var fg = (cnt > 0 && ratio >= 0.6) ? '#ffffff' : '#064e3b';
          var isSel = sel && sel.di === di && sel.si === si;
          return '<td><button type="button" onclick="SurveyModule.selectCell(' + di + ',' + si + ')" style="width:100%;min-height:56px;border-radius:12px;border:' + (isSel ? '3px solid #0f172a' : '1.5px solid #cbd5e1') + ';background:' + bg + ';color:' + (cnt === 0 ? '#94a3b8' : fg) + ';cursor:pointer;padding:6px">' +
            '<div style="font-weight:900;font-size:17px">' + cnt + (totalStu ? '/' + totalStu : '') + '</div>' +
            '<div style="font-size:11px;font-weight:700;opacity:.9">em rảnh</div>' +
          '</button></td>';
        }).join('') +
      '</tr>';
    }).join('');

    var top3Html = ranking.slice(0, 3).filter(function (x) { return x.free.length > 0; }).map(function (x, i) {
      var medal = ['🥇', '🥈', '🥉'][i];
      return '<button type="button" onclick="SurveyModule.selectCell(' + x.di + ',' + x.si + ')" style="padding:8px 12px;border-radius:10px;border:1.5px solid #99f6e4;background:#f0fdfa;color:#0f766e;font-weight:800;font-size:12.5px;cursor:pointer">' +
        medal + ' ' + esc(x.day) + ' (' + esc(x.slot) + '): <b>' + x.free.length + ' em</b></button>';
    }).join('');

    body.innerHTML = '<div style="max-width:1360px;margin:0 auto;display:flex;flex-direction:column;gap:14px">' +
      // Thanh chọn đợt khảo sát & thao tác
      '<div style="background:#fff;border-radius:16px;padding:14px 16px;border:1px solid #e2e8f0;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">' + listPills + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
          '<select onchange="SurveyModule.setClassFilter(this.value)" style="padding:7px 10px;border-radius:10px;border:1.5px solid #cbd5e1;font-weight:700;font-size:13px">' + clsOptions + '</select>' +
          '<button type="button" onclick="SurveyModule.toggleEnabled()" style="padding:7px 13px;border-radius:10px;border:none;background:' + (sv.enabled ? '#f59e0b' : '#10b981') + ';color:#fff;font-weight:800;font-size:12.5px;cursor:pointer">' + (sv.enabled ? '⏸ Tạm tắt' : '▶ Bật lại') + '</button>' +
          '<button type="button" onclick="SurveyModule.copyRemindMissing()" style="padding:7px 13px;border-radius:10px;border:none;background:#0284c7;color:#fff;font-weight:800;font-size:12.5px;cursor:pointer">📋 Nhắc Zalo chưa điền</button>' +
          '<button type="button" onclick="SurveyModule.exportCSV()" style="padding:7px 13px;border-radius:10px;border:none;background:#16a34a;color:#fff;font-weight:800;font-size:12.5px;cursor:pointer">📥 Xuất Excel</button>' +
          '<button type="button" onclick="SurveyModule.deleteSurvey()" style="padding:7px 11px;border-radius:10px;border:1px solid #fecaca;background:#fef2f2;color:#dc2626;font-weight:800;font-size:12.5px;cursor:pointer">🗑</button>' +
        '</div>' +
      '</div>' +
      // Top 3 giờ vàng
      '<div style="background:#fff;border-radius:14px;padding:12px 16px;border:1px solid #e2e8f0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px"><b style="font-size:13.5px;color:#0f172a">⭐ Khung giờ vàng:</b>' + (top3Html || '<span style="font-size:13px;color:#94a3b8;font-weight:600">Chưa có học sinh nào gửi lịch trống</span>') + '</div>' +
        '<div style="font-size:13px;font-weight:800;color:#475569">Đã điền: <span style="color:#0f766e">' + respondedKeys.size + '</span>' + (totalStu ? '/' + totalStu : '') + ' HS</div>' +
      '</div>' +
      // Heatmap + Chi tiết ô đang chọn
      '<div style="display:grid;grid-template-columns:1.15fr minmax(290px,0.85fr);gap:14px;align-items:start">' +
        '<div style="background:#fff;border-radius:16px;padding:16px;border:1px solid #e2e8f0;overflow-x:auto">' +
          '<div style="font-weight:900;font-size:14.5px;color:#0f172a;margin-bottom:8px">📊 Bảng tổng hợp lịch trống (bấm vào ô để xem tên từng em)</div>' +
          '<table style="width:100%;border-collapse:separate;border-spacing:8px;text-align:center"><thead><tr>' +
            '<th style="font-size:12.5px;color:#64748b">Thứ</th>' +
            slots.map(function (sl) { return '<th style="font-size:12.5px;color:#0f766e;font-weight:900">' + esc(sl) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + heatRows + '</tbody></table>' +
        '</div>' +
        '<div style="background:#fff;border-radius:16px;padding:16px;border:1px solid #e2e8f0;display:flex;flex-direction:column;gap:10px">' +
          (sel ? (
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">' +
              '<div><div style="font-weight:900;font-size:15px;color:#0f172a">' + esc(sel.day) + ' • ' + esc(sel.slot) + '</div>' +
              '<div style="font-size:12px;color:#0f766e;font-weight:800">' + sel.free.length + ' em rảnh</div></div>' +
              '<button type="button" onclick="SurveyModule.copyScheduleZalo()" style="padding:7px 12px;border-radius:10px;border:none;background:#0f766e;color:#fff;font-weight:800;font-size:12px;cursor:pointer">📋 Copy chốt lịch Zalo</button>' +
            '</div>' +
            '<div><div style="font-size:12px;font-weight:900;color:#047857;margin-bottom:4px">✅ Rảnh (' + sel.free.length + ' em)</div>' +
              '<div style="display:flex;flex-direction:column;gap:4px;max-height:200px;overflow:auto">' +
                (sel.free.map(function (st) {
                  return '<div style="padding:5px 9px;border-radius:8px;background:#ecfdf5;border:1px solid #a7f3d0;font-size:12.5px;font-weight:700;color:#065f46">' + esc(st.name) + ' <span style="opacity:.7">(' + esc(st.cls) + ')</span>' + (st.note ? '<div style="font-size:11.5px;color:#047857;font-weight:600">💬 ' + esc(st.note) + '</div>' : '') + '</div>';
                }).join('') || '<div style="font-size:12px;color:#94a3b8">Chưa có em nào tích khung giờ này.</div>') +
              '</div>' +
            '</div>' +
            '<div><div style="font-size:12px;font-weight:900;color:#b91c1c;margin-bottom:4px">❌ Bận / chưa tích (' + sel.busy.length + ' em)</div>' +
              '<div style="font-size:12px;color:#475569;font-weight:600;line-height:1.5;max-height:120px;overflow:auto">' + (sel.busy.map(function (st) { return esc(st.name); }).join(', ') || '—') + '</div>' +
            '</div>' +
            '<div><div style="font-size:12px;font-weight:900;color:#d97706;margin-bottom:4px">⏳ Chưa gửi khảo sát (' + sel.missing.length + ' em)</div>' +
              '<div style="font-size:12px;color:#64748b;font-weight:600;line-height:1.5;max-height:120px;overflow:auto">' + (sel.missing.map(function (st) { return esc(st.name); }).join(', ') || 'Tất cả đã gửi!') + '</div>' +
            '</div>'
          ) : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function openCreateForm() {
    var body = document.getElementById('sv-teacher-body');
    if (!body) return;
    var allCls = getAllClassesList();
    body.innerHTML = '<div style="max-width:620px;margin:16px auto;background:#fff;border-radius:18px;padding:22px;border:1px solid #e2e8f0;box-shadow:0 8px 24px rgba(15,23,42,.08);display:flex;flex-direction:column;gap:14px">' +
      '<div style="font-weight:900;font-size:17px;color:#0f172a">➕ Tạo đợt khảo sát lịch trống mới</div>' +
      '<div><label style="display:block;font-size:12px;font-weight:800;color:#475569;margin-bottom:4px">Tên đợt khảo sát</label>' +
        '<input id="sv-new-title" value="Khảo sát lịch trống chiều kèm thêm" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1.5px solid #cbd5e1;font-weight:700;font-size:14px">' +
      '</div>' +
      '<div><label style="display:block;font-size:12px;font-weight:800;color:#475569;margin-bottom:6px">Áp dụng cho lớp (bỏ chọn tất cả = mọi lớp)</label>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px">' +
          allCls.map(function (cn) {
            return '<label style="display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;border:1.5px solid #cbd5e1;background:#f8fafc;font-size:12.5px;font-weight:700;cursor:pointer"><input type="checkbox" class="sv-new-cls" value="' + esc(cn) + '"> ' + esc(cn) + '</label>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div><label style="display:block;font-size:12px;font-weight:800;color:#475569;margin-bottom:6px">Các ngày trong tuần</label>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px">' +
          ALL_DAYS.map(function (d) {
            var chk = DEFAULT_DAYS.indexOf(d) >= 0 ? 'checked' : '';
            return '<label style="display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;border:1.5px solid #cbd5e1;background:#f8fafc;font-size:12.5px;font-weight:700;cursor:pointer"><input type="checkbox" class="sv-new-day" value="' + esc(d) + '" ' + chk + '> ' + esc(d) + '</label>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div><label style="display:block;font-size:12px;font-weight:800;color:#475569;margin-bottom:4px">Các khung giờ (mỗi dòng 1 khung giờ)</label>' +
        '<textarea id="sv-new-slots" rows="3" style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1.5px solid #cbd5e1;font-weight:700;font-size:13.5px">' + DEFAULT_SLOTS.join('\n') + '</textarea>' +
      '</div>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end">' +
        '<button type="button" onclick="SurveyModule.cancelCreate()" style="padding:10px 16px;border-radius:10px;border:1.5px solid #cbd5e1;background:#fff;color:#475569;font-weight:800;cursor:pointer">Hủy</button>' +
        '<button id="sv-create-save" type="button" onclick="SurveyModule.saveNewSurvey()" style="padding:10px 20px;border-radius:10px;border:none;background:linear-gradient(135deg,#0f766e,#0284c7);color:#fff;font-weight:900;cursor:pointer">✅ Mở khảo sát ngay</button>' +
      '</div>' +
    '</div>';
  }

  window.SurveyModule = {
    // Student
    loadStudentSlot: loadStudentSlot,
    openStudentModal: function (id) {
      var sv = _cache && _cache[id];
      if (!sv) return;
      var stu = getStudentId();
      var stuKey = normKey((stu && (stu.code || stu.name)) || '');
      var prev = (sv.responses && sv.responses[stuKey]) || null;
      _studentDraft = {
        surveyId: id,
        free: prev && prev.free ? Object.assign({}, prev.free) : {},
        note: prev && prev.note ? prev.note : ''
      };
      renderStudentModal();
    },
    closeStudentModal: function () {
      var m = document.getElementById('sv-student-modal');
      if (m) m.style.display = 'none';
    },
    toggleDraftSlot: function (k) {
      if (_studentDraft.free[k]) delete _studentDraft.free[k];
      else _studentDraft.free[k] = true;
      renderStudentModal();
    },
    setDraftNote: function (v) { _studentDraft.note = v; },
    submitDraft: function () {
      var btn = document.getElementById('sv-stu-submit');
      if (btn) { btn.disabled = true; btn.textContent = '⏳ Đang gửi...'; }
      var stu = getStudentId();
      var payload = {
        code: String(stu.code || '').trim(),
        name: String(stu.name || 'Học sinh').trim(),
        cls: String(stu.cls || '').trim(),
        free: _studentDraft.free,
        note: String(_studentDraft.note || '').trim(),
        updatedAt: Date.now()
      };
      submitStudentResponse(_studentDraft.surveyId, payload).then(function () {
        SurveyModule.closeStudentModal();
        renderStudentSlot(stu);
        toast('✅ Đã gửi lịch trống cho thầy!');
      }).catch(function (err) {
        if (btn) { btn.disabled = false; btn.textContent = '✅ Gửi lịch trống cho thầy'; }
        alert('Chưa gửi được (' + (err && err.message ? err.message : err) + '). Em thử lại nhé!');
      });
    },

    // Teacher
    open: function () {
      var m = ensureTeacherModal();
      m.style.display = 'flex';
      var body = document.getElementById('sv-teacher-body');
      if (body) body.innerHTML = '<div style="text-align:center;padding:40px;color:#64748b;font-weight:800">⏳ Đang tải dữ liệu khảo sát...</div>';
      fetchAll(true).then(function () { renderTeacherBody(); });
    },
    closeTeacher: function () {
      var m = document.getElementById('sv-teacher-modal');
      if (m) m.style.display = 'none';
    },
    refreshTeacher: function () {
      fetchAll(true).then(function () { renderTeacherBody(); toast('🔄 Đã cập nhật kết quả khảo sát mới nhất!'); });
    },
    openCreateForm: openCreateForm,
    cancelCreate: renderTeacherBody,
    saveNewSurvey: function () {
      var title = (document.getElementById('sv-new-title').value || '').trim() || 'Khảo sát lịch trống chiều';
      var classes = Array.from(document.querySelectorAll('.sv-new-cls:checked')).map(function (el) { return el.value; });
      var days = Array.from(document.querySelectorAll('.sv-new-day:checked')).map(function (el) { return el.value; });
      var slots = (document.getElementById('sv-new-slots').value || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      if (!days.length) { alert('Chọn ít nhất 1 ngày!'); return; }
      if (!slots.length) { alert('Nhập ít nhất 1 khung giờ!'); return; }
      var sv = {
        id: 'sv_' + Date.now(),
        title: title,
        classes: classes.length ? classes : ['ALL'],
        days: days,
        slots: slots,
        enabled: true,
        createdAt: Date.now(),
        responses: {}
      };
      var btn = document.getElementById('sv-create-save');
      if (btn) { btn.disabled = true; btn.textContent = '⏳ Đang lưu...'; }
      putSurvey(sv).then(function () {
        _activeSurveyId = sv.id;
        _activeClassFilter = 'ALL';
        _selectedCell = null;
        renderTeacherBody();
        toast('✅ Đã mở đợt khảo sát cho học sinh!');
      }).catch(function (err) {
        if (btn) { btn.disabled = false; btn.textContent = '✅ Mở khảo sát ngay'; }
        alert('Lỗi lưu khảo sát: ' + (err && err.message ? err.message : err));
      });
    },
    selectSurvey: function (id) { _activeSurveyId = id; _activeClassFilter = 'ALL'; _selectedCell = null; renderTeacherBody(); },
    setClassFilter: function (c) { _activeClassFilter = c; renderTeacherBody(); },
    selectCell: function (di, si) { _selectedCell = { di: di, si: si }; renderTeacherBody(); },
    toggleEnabled: function () {
      var sv = _cache && _cache[_activeSurveyId]; if (!sv) return;
      sv.enabled = !sv.enabled;
      putSurvey(sv).then(function () { renderTeacherBody(); toast(sv.enabled ? '▶ Đã bật lại khảo sát!' : '⏸ Đã tạm tắt khảo sát!'); });
    },
    deleteSurvey: function () {
      var sv = _cache && _cache[_activeSurveyId]; if (!sv) return;
      if (!confirm('Xóa hẳn đợt khảo sát "' + sv.title + '" và toàn bộ phản hồi?')) return;
      deleteSurveyRemote(sv.id).then(function () { _activeSurveyId = null; renderTeacherBody(); toast('🗑 Đã xóa đợt khảo sát!'); });
    },
    copyRemindMissing: function () {
      var sv = _cache && _cache[_activeSurveyId]; if (!sv) return;
      var svClasses = (Array.isArray(sv.classes) && sv.classes.length) ? sv.classes : ['ALL'];
      var roster = getRosterForClasses(_activeClassFilter === 'ALL' ? svClasses : [_activeClassFilter]);
      var resp = sv.responses || {};
      var missing = roster.filter(function (st) { return !resp[st.key]; });
      if (!missing.length) { toast('✅ Tất cả học sinh đã gửi khảo sát rồi!'); return; }
      var msg = '🗓 ' + sv.title + '\nCác em sau chưa tích lịch trống chiều (14h–17h, T2–T6) trên app:\n' +
        missing.map(function (st, i) { return (i + 1) + '. ' + st.name + (st.cls ? ' (' + st.cls + ')' : ''); }).join('\n') +
        '\nCác em vào app tích sớm để thầy sắp xếp lịch kèm hỗ trợ thêm nhé!';
      copyText(msg).then(function () { toast('📋 Đã copy danh sách ' + missing.length + ' em chưa điền gửi Zalo!'); });
    },
    copyScheduleZalo: function () {
      var sv = _cache && _cache[_activeSurveyId]; if (!sv || !_selectedCell) return;
      var days = sv.days || DEFAULT_DAYS, slots = sv.slots || DEFAULT_SLOTS;
      var day = days[_selectedCell.di], slot = slots[_selectedCell.si];
      var key = _selectedCell.di + '_' + _selectedCell.si;
      var svClasses = (Array.isArray(sv.classes) && sv.classes.length) ? sv.classes : ['ALL'];
      var roster = getRosterForClasses(_activeClassFilter === 'ALL' ? svClasses : [_activeClassFilter]);
      var resp = sv.responses || {};
      var free = roster.filter(function (st) { return resp[st.key] && resp[st.key].free && resp[st.key].free[key]; });
      var msg = '🗓 CHỐT LỊCH KÈM HỖ TRỢ THÊM\n' +
        '⏰ Thời gian: ' + day + ' (' + slot + ')\n' +
        '👥 Danh sách tham gia (' + free.length + ' em):\n' +
        free.map(function (st, i) { return (i + 1) + '. ' + st.name + (st.cls ? ' (' + st.cls + ')' : ''); }).join('\n');
      copyText(msg).then(function () { toast('📋 Đã copy thông báo chốt lịch gửi Zalo!'); });
    },
    exportCSV: function () {
      var sv = _cache && _cache[_activeSurveyId]; if (!sv) return;
      var days = sv.days || DEFAULT_DAYS, slots = sv.slots || DEFAULT_SLOTS;
      var resp = sv.responses || {};
      var svClasses = (Array.isArray(sv.classes) && sv.classes.length) ? sv.classes : ['ALL'];
      var roster = getRosterForClasses(_activeClassFilter === 'ALL' ? svClasses : [_activeClassFilter]);
      var header = ['STT', 'Mã HS', 'Họ và tên', 'Lớp', 'Trạng thái'];
      days.forEach(function (d) { slots.forEach(function (s) { header.push(d + ' (' + s + ')'); }); });
      header.push('Ghi chú');
      var rows = [header];
      roster.forEach(function (st, idx) {
        var r = resp[st.key];
        var row = [idx + 1, st.code, st.name, st.cls, r ? 'Đã điền' : 'Chưa điền'];
        days.forEach(function (d, di) {
          slots.forEach(function (s, si) { row.push((r && r.free && r.free[di + '_' + si]) ? 'Rảnh' : ''); });
        });
        row.push(r && r.note ? r.note : '');
        rows.push(row);
      });
      var csv = '\uFEFF' + rows.map(function (rw) {
        return rw.map(function (c) { var s = String(c == null ? '' : c); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(',');
      }).join('\r\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = 'KhaoSatLichTrong_' + (_activeClassFilter === 'ALL' ? 'TatCa' : _activeClassFilter) + '.csv';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    }
  };
})();
