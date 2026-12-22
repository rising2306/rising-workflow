/* presets.js - Layout presets for user panels (Rising Tools or your own panels).
 * "Save layout as preset…" writes the panel's items (place and size of every tool) to a .rising-layout.json
 * file - by default in Google Drive (My Drive/Rising Workflow/Layouts), so it is backed up - together with
 * the code of the script / .ffx files its items run, so the layout still works after a reinstall or on
 * another computer. "Load layout preset…" puts a preset back: it first saves the current layout as
 * "_Before loading …" in the same folder (the last 10 are kept), then files that are missing on this
 * computer are written to Documents/Rising Workflow/Layout Scripts/<preset>/ (scripts from the Scripts
 * category to Documents/Rising Workflow/Scripts) and the items point there. Existing files are never
 * overwritten. In the browser preview the files live in localStorage. */
(function () {
  var B = window.Bridge, S = window.Store, T = window.Tools, U = window.UI;
  var el = U.el, esc = U.esc;
  var EXT = '.rising-layout.json', AUTO = '_Before loading - ', KEEP_AUTO = 10;
  var WIN = navigator.platform.indexOf('Win') === 0;
  var cfs = window.cep && window.cep.fs;

  function dir(p) { return String(p).replace(/[\\/][^\\/]*$/, ''); }
  function base(p) { return String(p).split(/[\\/]/).pop(); }
  // a file name only: no folders, no "..", no characters the file system refuses
  function cleanBase(n) { return base(n).replace(/[:*?"<>|\u0000-\u001f]/g, '-').replace(/^\.+/, '') || 'script.jsx'; }
  function safeName(s) { return String(s).replace(/[\\/:*?"<>|\u0000-\u001f]/g, '-').replace(/^[.\s]+/, '').trim().slice(0, 80) || 'Layout'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function today() { var d = new Date(); return pad(d.getDate()) + '-' + pad(d.getMonth() + 1) + '-' + d.getFullYear(); }
  function stamp() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + '-' + pad(d.getMinutes()) + '-' + pad(d.getSeconds()); }
  function fmtDate(t) { if (!t) return ''; var d = new Date(t); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }

  // ---------- files: CEP inside After Effects, an in-memory folder in the browser preview ----------
  var FS = cfs ? {
    exists: function (p) { return cfs.stat(p).err === 0; },
    isDir: function (p) { var r = cfs.stat(p); return r.err === 0 && !!r.data && r.data.isDirectory(); },
    read: function (p) { var r = cfs.readFile(p); return r.err === 0 ? r.data : null; },
    readB64: function (p) { var r = cfs.readFile(p, window.cep.encoding.Base64); return r.err === 0 ? r.data : null; },
    write: function (p, s) { mkdirs(dir(p)); return cfs.writeFile(p, s).err === 0; },
    writeB64: function (p, b) { mkdirs(dir(p)); return cfs.writeFile(p, b, window.cep.encoding.Base64).err === 0; },
    list: function (d) { var r = cfs.readdir(d); return r.err === 0 && r.data ? r.data : []; },
    remove: function (p) { cfs.deleteFile(p); },
    mkdir: function (d) { return cfs.makedir(d).err === 0; },
    pickFolder: function (title, start) {
      var r = cfs.showOpenDialogEx(false, true, title, start || null, []);
      return r.err === 0 && r.data && r.data.length ? String(r.data[0]).replace(/\\/g, '/') : null;
    }
  } : previewFS();

  function previewFS() {
    var KEY = 'mmw:preview-fs';
    function all() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
    function put(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); return true; } catch (e) { return false; } }
    function has(m, p) { if (m[p] != null) return true; for (var k in m) if (k.indexOf(p + '/') === 0) return true; return false; }
    return {
      exists: function (p) { return has(all(), p); },
      isDir: function (p) { var m = all(); return m[p] == null && has(m, p); },
      read: function (p) { var v = all()[p]; return v == null ? null : v; },
      readB64: function (p) { var v = all()[p]; return v == null ? null : btoa(unescape(encodeURIComponent(v))); },
      write: function (p, s) { var m = all(); m[p] = s; return put(m); },
      writeB64: function (p, b) { var m = all(); m[p] = decodeURIComponent(escape(atob(b))); return put(m); },
      list: function (d) {
        var m = all(), out = [];
        for (var k in m) {
          if (k.indexOf(d + '/') !== 0) continue;
          var n = k.slice(d.length + 1).split('/')[0];
          if (n && out.indexOf(n) < 0) out.push(n);
        }
        return out;
      },
      remove: function (p) { var m = all(); delete m[p]; put(m); },
      mkdir: function (d) { var m = all(); m[d + '/'] = ''; return put(m); },
      pickFolder: function (title, start) { var v = window.prompt(title, start || ''); return v ? v.replace(/\/+$/, '') : null; }
    };
  }

  // Creates every missing folder of a path. Returns true when the folder is there.
  function mkdirs(d) {
    d = String(d).replace(/\\/g, '/');
    var parts = d.split('/'), cur = '';
    for (var i = 0; i < parts.length; i++) {
      cur += (i ? '/' : '') + parts[i];
      if (!parts[i] || /^[A-Za-z]:$/.test(cur)) continue;
      if (!FS.exists(cur)) FS.mkdir(cur);
    }
    return FS.exists(d);
  }

  // ---------- where presets go ----------
  function cfg() { return (S.data.layoutPresets = S.data.layoutPresets || {}); }
  function home() {
    var u = (B.userData || '').replace(/\\/g, '/');
    return WIN ? u.replace(/\/AppData\/Roaming$/i, '') : u.replace(/\/Library\/Application Support$/, '');
  }
  function docs() { return (B.systemPath('myDocuments') || '').replace(/\\/g, '/'); }
  // Google Drive for desktop: macOS ~/Library/CloudStorage/GoogleDrive-<account>/My Drive, Windows G:\My Drive.
  // Without it: Documents/Rising Workflow/Layouts.
  function suggestedFolder() {
    if (!cfs) return '/Preview/My Drive/Rising Workflow/Layouts';
    var drive = null;
    if (WIN) { if (FS.isDir('G:/My Drive')) drive = 'G:/My Drive'; }
    else {
      var cs = home() + '/Library/CloudStorage';
      FS.list(cs).some(function (n) {
        if (/^GoogleDrive-/.test(n) && FS.isDir(cs + '/' + n + '/My Drive')) { drive = cs + '/' + n + '/My Drive'; return true; }
        return false;
      });
    }
    return (drive || docs()) + '/Rising Workflow/Layouts';
  }
  function folder() { return cfg().folder || suggestedFolder(); }
  // shown in dialogs: "Google Drive/My Drive/…" instead of the CloudStorage path (which holds the account e-mail)
  function shortPath(p) {
    p = String(p);
    var h = home();
    p = p.replace(/^.*\/CloudStorage\/GoogleDrive-[^\/]+\//, 'Google Drive/');
    return h && p.indexOf(h + '/') === 0 ? '~' + p.slice(h.length) : p;
  }
  function changeFolder(done) {
    var f = FS.pickFolder('Choose the folder for layout presets (a Google Drive folder is backed up)', folder());
    if (!f) return;
    cfg().folder = f; S.save(true);
    U.toast('Preset folder: ' + shortPath(f), true);
    if (done) done(f);
  }
  function openFolder() {
    var f = folder(), P = window.cep && window.cep.process;
    mkdirs(f);
    if (!P || !P.createProcess) return U.toast('Opening a folder only works inside After Effects', false);
    if (WIN) P.createProcess('C:\\Windows\\explorer.exe', f.replace(/\//g, '\\'));
    else P.createProcess('/usr/bin/open', f);
  }

  // ---------- presets ----------
  // The file an item runs: script / preset items keep a path, Scripts-category tools ("script:<file>") a tool id.
  function fileKey(it) {
    if ((it.type === 'script' || it.type === 'preset') && it.path) return it.path;
    if (it.type === 'tool' && /^script:/.test(it.tool || '')) return it.tool;
    return null;
  }
  function filePath(it) {
    if (it.type === 'tool') { var t = T.get(it.tool); return t && t.opts && t.opts.path ? t.opts.path : null; }
    return it.path;
  }
  function fileCount(items) {
    var seen = {}, n = 0;
    S.flatItems(items).forEach(function (it) { var k = fileKey(it); if (k && !seen[k]) { seen[k] = 1; n++; } });
    return n;
  }

  function build(panelId, name, auto) {
    var u = S.data.userPanels[panelId], slot = S.slot(B.extId);
    var items = JSON.parse(JSON.stringify(u.items || [])), files = {}, missing = [];
    S.flatItems(items).forEach(function (it) {
      var k = fileKey(it);
      if (!k || files[k] || missing.indexOf(k) >= 0) return;
      var p = filePath(it), b64 = p ? FS.readB64(p) : null;
      if (b64 != null) files[k] = { name: base(p), b64: b64 };
      else missing.push(k);
    });
    return {
      type: 'rising-layout', format: 1, name: name, auto: !!auto, savedAt: new Date().toISOString(),
      plugin: window.Updater ? window.Updater.local() : '',
      panel: {
        name: u.name, free: !!u.free, items: items,
        view: slot && slot.kind === 'user' && slot.id === panelId && slot.view ? slot.view : 'layout'
      },
      files: files, missing: missing
    };
  }

  function writePreset(preset, fileName) {
    var f = folder();
    var fail = { ok: false, msg: 'Could not write to ' + shortPath(f) + '. If macOS asked After Effects for access to Google Drive, allow it, or choose another folder.' };
    if (!mkdirs(f)) return fail;
    var p = f + '/' + fileName;
    return FS.write(p, JSON.stringify(preset, null, 1)) ? { ok: true, path: p } : fail;
  }

  function listPresets() {
    var f = folder(), out = [];
    FS.list(f).forEach(function (n) {
      if (n.slice(-EXT.length) !== EXT) return;
      var p = f + '/' + n, j = null;
      try { j = JSON.parse(FS.read(p)); } catch (e) { return; }
      if (!j || j.type !== 'rising-layout' || !j.panel || !Array.isArray(j.panel.items)) return;
      out.push({ path: p, file: n, data: j, t: Date.parse(j.savedAt) || 0 });
    });
    out.sort(function (a, b) { return ((a.data.auto ? 1 : 0) - (b.data.auto ? 1 : 0)) || (b.t - a.t); });
    return out;
  }
  // keeps the newest KEEP_AUTO "_Before loading" files (only files this tool made)
  function pruneAuto() {
    listPresets().filter(function (x) { return x.data.auto && x.file.indexOf(AUTO) === 0; })
      .slice(KEEP_AUTO).forEach(function (x) { FS.remove(x.path); });
  }

  // Items of a preset ready for this computer. Writes the files that are missing here (never overwrites).
  function prepare(preset) {
    var items = JSON.parse(JSON.stringify(preset.panel.items)), files = preset.files || {};
    var res = { items: items, restored: 0, missing: 0, library: false }, done = {};
    var libDir = docs() + '/Rising Workflow/Scripts', ownDir = docs() + '/Rising Workflow/Layout Scripts/' + safeName(preset.name);
    S.flatItems(items).forEach(function (it) {
      var k = fileKey(it);
      if (!k) return;
      var f = files[k], first = !done[k];
      done[k] = 1;
      if (it.type === 'tool') {
        if (T.get(it.tool)) return;
        var lp = f ? libDir + '/' + cleanBase(f.name) : null;
        if (lp && (FS.exists(lp) || FS.writeB64(lp, f.b64))) { if (first) res.restored++; res.library = true; }
        else if (first) res.missing++;
        return;
      }
      if (FS.exists(it.path)) return;
      var np = f ? ownDir + '/' + cleanBase(f.name) : null;
      if (np && (FS.exists(np) || FS.writeB64(np, f.b64))) { it.path = np; if (first) res.restored++; }
      else if (first) res.missing++;
    });
    return res;
  }

  function apply(panelId, entry, hooks) {
    var u = S.data.userPanels[panelId], j = entry.data;
    // the current layout is saved first, so it can be loaded back (a new file every time, never over an older one)
    var stem = AUTO + safeName(u.name) + ' - ' + stamp(), name = stem + EXT;
    for (var n = 2; FS.exists(folder() + '/' + name); n++) name = stem + ' (' + n + ')' + EXT;
    var w = writePreset(build(panelId, 'Before loading "' + j.name + '" - ' + u.name, true), name);
    if (!w.ok) return U.toast(w.msg + ' Nothing was changed.', false);
    pruneAuto();
    var r = prepare(j);
    u.items = r.items;
    u.free = !!j.panel.free;
    var slot = S.slot(B.extId);
    if (slot && slot.kind === 'user' && slot.id === panelId && j.panel.view) slot.view = j.panel.view;
    S.save(true);
    hooks.render();
    if (r.library && hooks.refreshLibrary) hooks.refreshLibrary();
    U.toast('Loaded "' + j.name + '"' + (r.restored ? ' · ' + r.restored + ' script file(s) restored' : '') +
      (r.missing ? ' · ' + r.missing + ' file(s) missing' : ''), !r.missing);
  }

  // ---------- dialogs ----------
  function folderRow(onChange) {
    var row = el('div', 'field lp-folder', '<span>Preset folder</span>');
    var line = el('div', 'row');
    var path = el('div', 'lp-path', esc(shortPath(folder())));
    path.title = folder();
    var ch = el('button', 'btn', 'Change…'), op = el('button', 'btn', 'Show');
    ch.addEventListener('click', function (e) {
      e.preventDefault();
      changeFolder(function (f) { path.textContent = shortPath(f); path.title = f; if (onChange) onChange(); });
    });
    op.addEventListener('click', function (e) { e.preventDefault(); openFolder(); });
    line.append(path, ch, op);
    row.appendChild(line);
    return row;
  }

  function saveDialog(panelId) {
    var u = S.data.userPanels[panelId];
    var form = el('div', 'form lp-form');
    var nameF = el('label', 'field', '<span>Preset name</span>');
    var inp = el('input', 'input'); inp.value = u.name + ' ' + today();
    nameF.appendChild(inp);
    var nf = fileCount(u.items || []);
    form.append(nameF, folderRow(), el('div', 'muted small',
      'Saves the ' + (u.items || []).length + ' items of ' + esc(u.name) + ' (place and size of every tool)' +
      (nf ? ' and the code of the ' + nf + ' script / preset file' + (nf === 1 ? '' : 's') + ' they run, so the layout also works after a reinstall or on another computer.' : '.')));
    function save() {
      var name = inp.value.trim();
      if (!name) { U.toast('Enter a name', false); return false; }
      var file = safeName(name) + EXT;
      var go = function () {
        var p = build(panelId, name, false), w = writePreset(p, file);
        if (!w.ok) return U.toast(w.msg, false);
        U.toast('Saved "' + name + '" → ' + shortPath(folder()) + (p.missing.length ? ' · ' + p.missing.length + ' file(s) not found, saved without them' : ''), !p.missing.length);
      };
      if (FS.exists(folder() + '/' + file)) {
        U.dialog('Replace preset?', el('p', null, 'A preset named "' + esc(name) + '" is already in this folder. Replace it?'),
          [{ label: 'Cancel' }, { label: 'Replace', primary: true, onClick: go }]);
        return false;
      }
      go();
    }
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); if (save() !== false) U.close(); } });
    U.dialog('Save layout as preset', form, [{ label: 'Cancel' }, { label: 'Save', primary: true, onClick: save }]);
  }

  function loadDialog(panelId, hooks) {
    var u = S.data.userPanels[panelId], sel = null;
    var form = el('div', 'form lp-form');
    var list = el('div', 'pick-list lp-list');
    function go() {
      if (!sel) { U.toast('Pick a preset', false); return false; }
      apply(panelId, sel, hooks);
    }
    function fill() {
      list.innerHTML = ''; sel = null;
      var all = listPresets();
      if (!all.length) list.appendChild(el('div', 'muted small lp-empty', 'No presets in this folder yet. Save one with "Save layout as preset…".'));
      all.forEach(function (x) {
        var j = x.data, nf = Object.keys(j.files || {}).length;
        var r = el('button', 'pick-row lp-row' + (j.auto ? ' lp-auto' : ''),
          '<span class="lib-text"><b>' + esc(j.name) + '</b><small>' + esc(j.panel.name + ' · ' + j.panel.items.length + ' items' +
          (nf ? ' · ' + nf + ' script file' + (nf === 1 ? '' : 's') : '') + ' · ' + fmtDate(x.t)) + '</small></span>');
        r.title = x.file;
        r.addEventListener('click', function () {
          sel = x;
          for (var i = 0; i < list.children.length; i++) list.children[i].classList.remove('on');
          r.classList.add('on');
        });
        r.addEventListener('dblclick', function () { sel = x; U.close(); go(); });
        list.appendChild(r);
      });
    }
    fill();
    form.append(list, folderRow(fill), el('div', 'muted small',
      'Loading replaces the layout of ' + esc(u.name) + '. Its current layout is saved first in this folder ("Before loading …"), so you can load it back.'));
    U.dialog('Load layout preset', form, [{ label: 'Cancel' }, { label: 'Load', primary: true, onClick: go }]);
  }

  window.LayoutPresets = {
    // items for a user panel's ☰ menu. hooks: { render, refreshLibrary }
    menuItems: function (panelId, hooks) {
      return ['-',
        { label: 'Save layout as preset…', onClick: function () { saveDialog(panelId); } },
        { label: 'Load layout preset…', onClick: function () { loadDialog(panelId, hooks); } },
        { label: 'Preset folder…', hint: /^Google Drive\/|\/My Drive\//.test(shortPath(folder())) ? 'Google Drive' : base(folder()), onClick: function () { changeFolder(); } }];
    },
    // used by tests and Diagnostics
    _: { build: build, prepare: prepare, list: listPresets, folder: folder, suggestedFolder: suggestedFolder, shortPath: shortPath,
      writePreset: writePreset, apply: apply, fs: FS, EXT: EXT }
  };
})();
