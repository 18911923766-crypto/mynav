(function () {
  var STORAGE_KEY = 'mynav_data';
  var data = loadData();
  var activeCategory = 'all';
  var contextTarget = null;

  var defaultData = {
    categories: [
      { id: genId(), name: '常用', icon: '⭐', order: 0 },
      { id: genId(), name: '开发', icon: '💻', order: 1 },
      { id: genId(), name: '设计', icon: '🎨', order: 2 },
      { id: genId(), name: '学习', icon: '📚', order: 3 },
      { id: genId(), name: '工具', icon: '🔧', order: 4 },
      { id: genId(), name: '娱乐', icon: '🎮', order: 5 }
    ],
    bookmarks: []
  };

  if (!data || !data.categories) {
    data = defaultData;
    saveData();
  }

  seedDefaultBookmarks();

  function seedDefaultBookmarks() {
    if (data.bookmarks.length > 0) return;
    var cats = data.categories;
    var devCat = cats.find(function (c) { return c.name === '开发'; }) || cats[0];
    var toolCat = cats.find(function (c) { return c.name === '工具'; }) || cats[0];
    var learnCat = cats.find(function (c) { return c.name === '学习'; }) || cats[0];
    var designCat = cats.find(function (c) { return c.name === '设计'; }) || cats[0];
    var funCat = cats.find(function (c) { return c.name === '娱乐'; }) || cats[0];
    var starCat = cats.find(function (c) { return c.name === '常用'; }) || cats[0];

    var defaults = [
      { name: 'GitHub', url: 'https://github.com', desc: '全球最大代码托管平台', categoryId: devCat.id },
      { name: 'Stack Overflow', url: 'https://stackoverflow.com', desc: '程序员问答社区', categoryId: devCat.id },
      { name: 'MDN Web Docs', url: 'https://developer.mozilla.org', desc: 'Web 技术权威文档', categoryId: devCat.id },
      { name: 'Can I Use', url: 'https://caniuse.com', desc: '浏览器兼容性查询', categoryId: devCat.id },
      { name: 'VS Code Web', url: 'https://vscode.dev', desc: '在线 VS Code 编辑器', categoryId: devCat.id },
      { name: 'Figma', url: 'https://figma.com', desc: '在线设计工具', categoryId: designCat.id },
      { name: 'Dribbble', url: 'https://dribbble.com', desc: '设计师作品展示平台', categoryId: designCat.id },
      { name: 'Coolors', url: 'https://coolors.co', desc: '配色方案生成器', categoryId: designCat.id },
      { name: 'Coursera', url: 'https://coursera.org', desc: '在线课程学习平台', categoryId: learnCat.id },
      { name: 'LeetCode', url: 'https://leetcode.cn', desc: '算法刷题练习', categoryId: learnCat.id },
      { name: 'W3Schools', url: 'https://w3schools.com', desc: 'Web 开发教程', categoryId: learnCat.id },
      { name: 'TinyPNG', url: 'https://tinypng.com', desc: '在线图片压缩', categoryId: toolCat.id },
      { name: 'JSON Editor', url: 'https://jsoneditoronline.org', desc: '在线 JSON 编辑器', categoryId: toolCat.id },
      { name: 'Regex101', url: 'https://regex101.com', desc: '正则表达式测试', categoryId: toolCat.id },
      { name: 'Bilibili', url: 'https://bilibili.com', desc: '视频学习娱乐', categoryId: funCat.id },
      { name: 'Google', url: 'https://google.com', desc: '搜索引擎', categoryId: starCat.id },
      { name: '百度', url: 'https://baidu.com', desc: '中文搜索引擎', categoryId: starCat.id }
    ];

    defaults.forEach(function (bm, i) {
      data.bookmarks.push({
        id: genId(),
        name: bm.name,
        url: bm.url,
        desc: bm.desc,
        categoryId: bm.categoryId,
        order: i,
        createdAt: Date.now()
      });
    });
    saveData();
  }

  function genId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  }

  function loadData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getFaviconUrl(url) {
    try {
      var u = new URL(url);
      return 'https://www.google.com/s2/favicons?domain=' + u.hostname + '&sz=32';
    } catch (e) {
      return '';
    }
  }

  function getDomain(url) {
    try {
      return new URL(url).hostname;
    } catch (e) {
      return url;
    }
  }

  function getInitial(name) {
    return (name || '?').charAt(0).toUpperCase();
  }

  function renderCategories() {
    var list = document.getElementById('categoryList');
    var sorted = data.categories.slice().sort(function (a, b) { return a.order - b.order; });
    var html = '<span class="category-tag ' + (activeCategory === 'all' ? 'active' : '') + '" data-id="all">全部</span>';
    sorted.forEach(function (cat) {
      html += '<span class="category-tag ' + (activeCategory === cat.id ? 'active' : '') + '" data-id="' + cat.id + '">'
        + (cat.icon ? '<span class="cat-icon">' + escHtml(cat.icon) + '</span>' : '')
        + escHtml(cat.name)
        + '<span class="cat-edit" data-edit-cat="' + cat.id + '" title="编辑分类">&#9998;</span>'
        + '</span>';
    });
    list.innerHTML = html;
  }

  function renderBookmarks(filter) {
    var content = document.getElementById('content');
    var keyword = (filter || '').trim().toLowerCase();
    var bms = data.bookmarks.slice();

    if (activeCategory !== 'all') {
      bms = bms.filter(function (bm) { return bm.categoryId === activeCategory; });
    }

    if (keyword) {
      bms = bms.filter(function (bm) {
        return bm.name.toLowerCase().indexOf(keyword) > -1
          || (bm.desc || '').toLowerCase().indexOf(keyword) > -1
          || bm.url.toLowerCase().indexOf(keyword) > -1;
      });
    }

    bms.sort(function (a, b) { return a.order - b.order; });

    if (bms.length === 0) {
      content.innerHTML = '<div class="empty-state">'
        + '<div class="empty-icon">🔖</div>'
        + '<h3>' + (keyword ? '没有找到匹配的书签' : '暂无书签') + '</h3>'
        + '<p>' + (keyword ? '试试其他关键词' : '点击右上角"添加书签"开始收藏') + '</p>'
        + '</div>';
      return;
    }

    var grouped = {};
    bms.forEach(function (bm) {
      if (!grouped[bm.categoryId]) grouped[bm.categoryId] = [];
      grouped[bm.categoryId].push(bm);
    });

    var html = '';
    var catOrder = data.categories.slice().sort(function (a, b) { return a.order - b.order; });

    if (activeCategory === 'all') {
      catOrder.forEach(function (cat) {
        if (!grouped[cat.id] || grouped[cat.id].length === 0) return;
        html += renderSection(cat, grouped[cat.id]);
      });
    } else {
      var cat = data.categories.find(function (c) { return c.id === activeCategory; });
      if (cat && grouped[cat.id]) {
        html += renderSection(cat, grouped[cat.id]);
      }
    }

    content.innerHTML = html;
  }

  function renderSection(cat, bms) {
    var html = '<div class="bookmark-section">'
      + '<div class="section-header">'
      + (cat.icon ? '<span class="section-icon">' + escHtml(cat.icon) + '</span>' : '')
      + '<span class="section-title">' + escHtml(cat.name) + '</span>'
      + '<span class="section-count">' + bms.length + '</span>'
      + '</div>'
      + '<div class="bookmark-grid">';

    bms.forEach(function (bm) {
      var faviconUrl = getFaviconUrl(bm.url);
      var faviconHtml = faviconUrl
        ? '<div class="favicon"><img src="' + escHtml(faviconUrl) + '" alt="" onerror="this.parentNode.innerHTML=\'' + escHtml(getInitial(bm.name)) + '\'"></div>'
        : '<div class="favicon">' + escHtml(getInitial(bm.name)) + '</div>';

      html += '<a class="bookmark-card" href="' + escHtml(bm.url) + '" target="_blank" rel="noopener" data-id="' + bm.id + '">'
        + faviconHtml
        + '<div class="info">'
        + '<div class="bm-name">' + escHtml(bm.name) + '</div>'
        + (bm.desc ? '<div class="bm-desc">' + escHtml(bm.desc) + '</div>' : '')
        + '<div class="bm-url">' + escHtml(getDomain(bm.url)) + '</div>'
        + '</div>'
        + '<span class="card-menu" data-menu="' + bm.id + '" title="更多操作">&#8943;</span>'
        + '</a>';
    });

    html += '</div></div>';
    return html;
  }

  function escHtml(str) {
    var div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function showModal(id) {
    document.getElementById(id).classList.add('active');
  }

  function hideModal(id) {
    document.getElementById(id).classList.remove('active');
  }

  function openBookmarkForm(bm) {
    var form = document.getElementById('bookmarkForm');
    var sel = document.getElementById('bmCategory');
    var sorted = data.categories.slice().sort(function (a, b) { return a.order - b.order; });

    sel.innerHTML = sorted.map(function (c) {
      return '<option value="' + c.id + '">' + escHtml((c.icon || '') + ' ' + c.name) + '</option>';
    }).join('');

    if (bm) {
      document.getElementById('modalTitle').textContent = '编辑书签';
      document.getElementById('bmId').value = bm.id;
      document.getElementById('bmName').value = bm.name;
      document.getElementById('bmUrl').value = bm.url;
      document.getElementById('bmDesc').value = bm.desc || '';
      sel.value = bm.categoryId;
    } else {
      document.getElementById('modalTitle').textContent = '添加书签';
      document.getElementById('bmId').value = '';
      document.getElementById('bmName').value = '';
      document.getElementById('bmUrl').value = '';
      document.getElementById('bmDesc').value = '';
      if (activeCategory !== 'all') {
        sel.value = activeCategory;
      }
    }

    showModal('bookmarkModal');
    document.getElementById('bmName').focus();
  }

  function openCategoryForm(cat) {
    if (cat) {
      document.getElementById('categoryModalTitle').textContent = '编辑分类';
      document.getElementById('catId').value = cat.id;
      document.getElementById('catName').value = cat.name;
      document.getElementById('catIcon').value = cat.icon || '';
    } else {
      document.getElementById('categoryModalTitle').textContent = '添加分类';
      document.getElementById('catId').value = '';
      document.getElementById('catName').value = '';
      document.getElementById('catIcon').value = '';
    }
    showModal('categoryModal');
    document.getElementById('catName').focus();
  }

  function showToast(msg) {
    var old = document.querySelector('.toast');
    if (old) old.remove();

    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);

    requestAnimationFrame(function () {
      t.classList.add('visible');
    });

    setTimeout(function () {
      t.classList.remove('visible');
      setTimeout(function () { t.remove(); }, 300);
    }, 2000);
  }

  function deleteBookmark(id) {
    data.bookmarks = data.bookmarks.filter(function (bm) { return bm.id !== id; });
    saveData();
    renderBookmarks(document.getElementById('searchInput').value);
    showToast('书签已删除');
  }

  function copyUrl(url) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () {
        showToast('链接已复制');
      });
    } else {
      var ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('链接已复制');
    }
  }

  function hideContextMenu() {
    document.getElementById('contextMenu').classList.remove('visible');
    contextTarget = null;
  }

  // Event: Add bookmark button
  document.getElementById('addBookmarkBtn').addEventListener('click', function () {
    openBookmarkForm(null);
  });

  // Event: Bookmark form submit
  document.getElementById('bookmarkForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var id = document.getElementById('bmId').value;
    var name = document.getElementById('bmName').value.trim();
    var url = document.getElementById('bmUrl').value.trim();
    var desc = document.getElementById('bmDesc').value.trim();
    var categoryId = document.getElementById('bmCategory').value;

    if (!name || !url) return;

    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }

    if (id) {
      var bm = data.bookmarks.find(function (b) { return b.id === id; });
      if (bm) {
        bm.name = name;
        bm.url = url;
        bm.desc = desc;
        bm.categoryId = categoryId;
      }
      showToast('书签已更新');
    } else {
      var maxOrder = data.bookmarks.reduce(function (m, b) { return Math.max(m, b.order || 0); }, 0);
      data.bookmarks.push({
        id: genId(),
        name: name,
        url: url,
        desc: desc,
        categoryId: categoryId,
        order: maxOrder + 1,
        createdAt: Date.now()
      });
      showToast('书签已添加');
    }

    saveData();
    hideModal('bookmarkModal');
    renderBookmarks(document.getElementById('searchInput').value);
  });

  // Event: Modal close buttons
  document.getElementById('modalClose').addEventListener('click', function () { hideModal('bookmarkModal'); });
  document.getElementById('modalCancel').addEventListener('click', function () { hideModal('bookmarkModal'); });
  document.getElementById('categoryModalClose').addEventListener('click', function () { hideModal('categoryModal'); });
  document.getElementById('categoryModalCancel').addEventListener('click', function () { hideModal('categoryModal'); });
  document.getElementById('ieModalClose').addEventListener('click', function () { hideModal('importExportModal'); });

  // Event: Click overlay to close modal
  ['bookmarkModal', 'categoryModal', 'importExportModal'].forEach(function (id) {
    document.getElementById(id).addEventListener('click', function (e) {
      if (e.target === this) hideModal(id);
    });
  });

  // Event: Category bar clicks
  document.getElementById('categoryBar').addEventListener('click', function (e) {
    var editBtn = e.target.closest('[data-edit-cat]');
    if (editBtn) {
      e.stopPropagation();
      var cat = data.categories.find(function (c) { return c.id === editBtn.dataset.editCat; });
      if (cat) openCategoryForm(cat);
      return;
    }

    var tag = e.target.closest('.category-tag');
    if (tag) {
      activeCategory = tag.dataset.id;
      renderCategories();
      renderBookmarks(document.getElementById('searchInput').value);
    }
  });

  // Event: Add category
  document.getElementById('addCategoryBtn').addEventListener('click', function () {
    openCategoryForm(null);
  });

  // Event: Category form submit
  document.getElementById('categoryForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var id = document.getElementById('catId').value;
    var name = document.getElementById('catName').value.trim();
    var icon = document.getElementById('catIcon').value.trim();

    if (!name) return;

    if (id) {
      var cat = data.categories.find(function (c) { return c.id === id; });
      if (cat) {
        cat.name = name;
        cat.icon = icon;
      }
      showToast('分类已更新');
    } else {
      var maxOrder = data.categories.reduce(function (m, c) { return Math.max(m, c.order || 0); }, 0);
      data.categories.push({
        id: genId(),
        name: name,
        icon: icon,
        order: maxOrder + 1
      });
      showToast('分类已添加');
    }

    saveData();
    hideModal('categoryModal');
    renderCategories();
    renderBookmarks(document.getElementById('searchInput').value);
  });

  // Event: Search
  document.getElementById('searchInput').addEventListener('input', function () {
    var hint = document.getElementById('searchHint');
    if (this.value) {
      hint.style.opacity = '0';
    } else {
      hint.style.opacity = '1';
    }
    renderBookmarks(this.value);
  });

  // Event: Keyboard shortcut /
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
      var active = document.activeElement;
      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT')) return;
      e.preventDefault();
      document.getElementById('searchInput').focus();
    }
    if (e.key === 'Escape') {
      hideModal('bookmarkModal');
      hideModal('categoryModal');
      hideModal('importExportModal');
      hideContextMenu();
    }
  });

  // Event: Bookmark card right-click / menu button
  document.getElementById('content').addEventListener('click', function (e) {
    var menuBtn = e.target.closest('[data-menu]');
    if (menuBtn) {
      e.preventDefault();
      e.stopPropagation();
      var bmId = menuBtn.dataset.menu;
      var bm = data.bookmarks.find(function (b) { return b.id === bmId; });
      if (!bm) return;

      contextTarget = bm;
      var menu = document.getElementById('contextMenu');
      var rect = menuBtn.getBoundingClientRect();
      var left = rect.left;
      var top = rect.bottom + 4;

      if (left + 160 > window.innerWidth) left = window.innerWidth - 170;
      if (top + 120 > window.innerHeight) top = rect.top - 120;

      menu.style.left = left + 'px';
      menu.style.top = top + 'px';
      menu.classList.add('visible');
      return;
    }
  });

  document.getElementById('content').addEventListener('contextmenu', function (e) {
    var card = e.target.closest('.bookmark-card');
    if (!card) return;

    e.preventDefault();
    var bmId = card.dataset.id;
    var bm = data.bookmarks.find(function (b) { return b.id === bmId; });
    if (!bm) return;

    contextTarget = bm;
    var menu = document.getElementById('contextMenu');
    var left = e.clientX;
    var top = e.clientY;

    if (left + 160 > window.innerWidth) left = window.innerWidth - 170;
    if (top + 120 > window.innerHeight) top = e.clientY - 120;

    menu.style.left = left + 'px';
    menu.style.top = top + 'px';
    menu.classList.add('visible');
  });

  // Event: Context menu actions
  document.getElementById('contextMenu').addEventListener('click', function (e) {
    var item = e.target.closest('.context-item');
    if (!item || !contextTarget) return;

    var action = item.dataset.action;
    if (action === 'edit') {
      openBookmarkForm(contextTarget);
    } else if (action === 'copy') {
      copyUrl(contextTarget.url);
    } else if (action === 'delete') {
      deleteBookmark(contextTarget.id);
    }

    hideContextMenu();
  });

  // Event: Close context menu on click elsewhere
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.context-menu') && !e.target.closest('[data-menu]')) {
      hideContextMenu();
    }
  });

  // Event: Import/Export
  document.getElementById('importExportBtn').addEventListener('click', function () {
    showModal('importExportModal');
  });

  document.getElementById('exportBtn').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'mynav-bookmarks-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('导出成功');
  });

  document.getElementById('importFile').addEventListener('change', function (e) {
    var file = e.target.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function (ev) {
      try {
        var imported = JSON.parse(ev.target.result);
        if (!imported.categories || !imported.bookmarks) {
          showToast('文件格式不正确');
          return;
        }

        var catMap = {};
        imported.categories.forEach(function (ic) {
          var existing = data.categories.find(function (c) { return c.name === ic.name; });
          if (existing) {
            catMap[ic.id] = existing.id;
          } else {
            var maxOrder = data.categories.reduce(function (m, c) { return Math.max(m, c.order || 0); }, 0);
            var newCat = { id: genId(), name: ic.name, icon: ic.icon || '', order: maxOrder + 1 };
            data.categories.push(newCat);
            catMap[ic.id] = newCat.id;
          }
        });

        var maxOrder = data.bookmarks.reduce(function (m, b) { return Math.max(m, b.order || 0); }, 0);
        imported.bookmarks.forEach(function (ib) {
          var exists = data.bookmarks.some(function (b) { return b.url === ib.url; });
          if (!exists) {
            maxOrder++;
            data.bookmarks.push({
              id: genId(),
              name: ib.name,
              url: ib.url,
              desc: ib.desc || '',
              categoryId: catMap[ib.categoryId] || data.categories[0].id,
              order: maxOrder,
              createdAt: Date.now()
            });
          }
        });

        saveData();
        renderCategories();
        renderBookmarks('');
        hideModal('importExportModal');
        showToast('导入成功');
      } catch (err) {
        showToast('导入失败：文件格式错误');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Initial render
  renderCategories();
  renderBookmarks('');
})();
