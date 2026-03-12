/* ========================================
   Site Text Manager — App Logic
   ======================================== */

(function () {
  'use strict';

  // ─── Sample Data ───
  const SAMPLE_DATA = [
    {
      id: 1, key: 'hero.title', original: 'مرحبًا بك في أكاديمية التعلم',
      modified: '', page: 'الرئيسية', section: 'البانر الرئيسي',
      usedIn: ['الرئيسية', 'صفحة الهبوط'], status: 'default',
      description: 'العنوان الرئيسي في بانر الصفحة الرئيسية',
      previewUrl: '/home', previewSelector: '.hero-title'
    },
    {
      id: 2, key: 'hero.subtitle', original: 'اكتشف دوراتنا التعليمية المميزة وابدأ رحلة التعلم',
      modified: 'اكتشف أكثر من 500 دورة تعليمية متخصصة', page: 'الرئيسية', section: 'البانر الرئيسي',
      usedIn: ['الرئيسية'], status: 'modified',
      description: 'النص الفرعي أسفل العنوان الرئيسي في البانر',
      previewUrl: '/home', previewSelector: '.hero-subtitle'
    },
    {
      id: 3, key: 'hero.cta', original: 'ابدأ التعلم الآن',
      modified: '', page: 'الرئيسية', section: 'البانر الرئيسي',
      usedIn: ['الرئيسية', 'صفحة الهبوط', 'صفحة التسجيل'], status: 'default',
      description: 'زر الإجراء الرئيسي في البانر',
      previewUrl: '/home', previewSelector: '.hero-cta'
    },
    {
      id: 4, key: 'nav.courses', original: 'الدورات',
      modified: 'الدورات التعليمية', page: 'عام', section: 'شريط التنقل',
      usedIn: ['جميع الصفحات'], status: 'modified',
      description: 'رابط الدورات في شريط التنقل العلوي',
      previewUrl: '/courses', previewSelector: '.nav-courses'
    },
    {
      id: 5, key: 'nav.about', original: 'من نحن',
      modified: '', page: 'عام', section: 'شريط التنقل',
      usedIn: ['جميع الصفحات'], status: 'default',
      description: 'رابط صفحة من نحن في شريط التنقل',
      previewUrl: '/about', previewSelector: '.nav-about'
    },
    {
      id: 6, key: 'nav.contact', original: 'اتصل بنا',
      modified: '', page: 'عام', section: 'شريط التنقل',
      usedIn: ['جميع الصفحات'], status: 'default',
      description: 'رابط صفحة اتصل بنا في شريط التنقل',
      previewUrl: '/contact', previewSelector: '.nav-contact'
    },
    {
      id: 7, key: 'courses.title', original: 'جميع الدورات التعليمية',
      modified: 'استكشف دوراتنا', page: 'الدورات', section: 'رأس الصفحة',
      usedIn: ['الدورات'], status: 'modified',
      description: 'عنوان صفحة الدورات الرئيسي',
      previewUrl: '/courses', previewSelector: '.courses-title'
    },
    {
      id: 8, key: 'courses.filter.all', original: 'جميع التصنيفات',
      modified: '', page: 'الدورات', section: 'فلاتر الدورات',
      usedIn: ['الدورات'], status: 'default',
      description: 'زر عرض جميع التصنيفات في فلتر الدورات',
      previewUrl: '/courses', previewSelector: '.filter-all'
    },
    {
      id: 9, key: 'courses.empty', original: 'لا توجد دورات في هذا التصنيف حاليًا',
      modified: '', page: 'الدورات', section: 'الحالة الفارغة',
      usedIn: ['الدورات'], status: 'default',
      description: 'رسالة تظهر عندما لا توجد دورات في التصنيف المحدد',
      previewUrl: '/courses', previewSelector: '.courses-empty'
    },
    {
      id: 10, key: 'course.enroll', original: 'سجّل الآن',
      modified: 'انضم للدورة', page: 'تفاصيل الدورة', section: 'زر التسجيل',
      usedIn: ['تفاصيل الدورة', 'بطاقة الدورة'], status: 'modified',
      description: 'زر التسجيل في الدورة',
      previewUrl: '/course/1', previewSelector: '.enroll-btn'
    },
    {
      id: 11, key: 'course.price', original: 'السعر',
      modified: '', page: 'تفاصيل الدورة', section: 'معلومات الدورة',
      usedIn: ['تفاصيل الدورة', 'بطاقة الدورة'], status: 'default',
      description: 'تسمية حقل السعر في بطاقة الدورة',
      previewUrl: '/course/1', previewSelector: '.course-price-label'
    },
    {
      id: 12, key: 'course.duration', original: 'مدة الدورة',
      modified: '', page: 'تفاصيل الدورة', section: 'معلومات الدورة',
      usedIn: ['تفاصيل الدورة'], status: 'default',
      description: 'تسمية حقل مدة الدورة',
      previewUrl: '/course/1', previewSelector: '.course-duration'
    },
    {
      id: 13, key: 'footer.copyright', original: '© 2025 أكاديمية التعلم. جميع الحقوق محفوظة.',
      modified: '© 2026 أكاديمية التعلم. جميع الحقوق محفوظة.', page: 'عام', section: 'التذييل',
      usedIn: ['جميع الصفحات'], status: 'modified',
      description: 'نص حقوق النشر في تذييل الموقع',
      previewUrl: '/home', previewSelector: '.footer-copyright'
    },
    {
      id: 14, key: 'footer.links.privacy', original: 'سياسة الخصوصية',
      modified: '', page: 'عام', section: 'التذييل',
      usedIn: ['جميع الصفحات'], status: 'default',
      description: 'رابط سياسة الخصوصية في التذييل',
      previewUrl: '/privacy', previewSelector: '.footer-privacy'
    },
    {
      id: 15, key: 'footer.links.terms', original: 'الشروط والأحكام',
      modified: '', page: 'عام', section: 'التذييل',
      usedIn: ['جميع الصفحات'], status: 'default',
      description: 'رابط الشروط والأحكام في التذييل',
      previewUrl: '/terms', previewSelector: '.footer-terms'
    },
    {
      id: 16, key: 'auth.login', original: 'تسجيل الدخول',
      modified: '', page: 'المصادقة', section: 'صفحة الدخول',
      usedIn: ['صفحة الدخول', 'شريط التنقل'], status: 'default',
      description: 'زر / عنوان تسجيل الدخول',
      previewUrl: '/login', previewSelector: '.login-title'
    },
    {
      id: 17, key: 'auth.register', original: 'إنشاء حساب جديد',
      modified: 'سجّل حسابك مجانًا', page: 'المصادقة', section: 'صفحة التسجيل',
      usedIn: ['صفحة التسجيل'], status: 'modified',
      description: 'عنوان صفحة التسجيل',
      previewUrl: '/register', previewSelector: '.register-title'
    },
    {
      id: 18, key: 'auth.forgot', original: 'نسيت كلمة المرور؟',
      modified: '', page: 'المصادقة', section: 'صفحة الدخول',
      usedIn: ['صفحة الدخول'], status: 'default',
      description: 'رابط نسيان كلمة المرور',
      previewUrl: '/login', previewSelector: '.forgot-link'
    },
    {
      id: 19, key: 'dashboard.welcome', original: 'مرحبًا بعودتك',
      modified: '', page: 'لوحة التحكم', section: 'الترحيب',
      usedIn: ['لوحة التحكم'], status: 'default',
      description: 'رسالة الترحيب في لوحة تحكم المستخدم',
      previewUrl: '/dashboard', previewSelector: '.welcome-msg'
    },
    {
      id: 20, key: 'dashboard.progress', original: 'تقدمك في الدورات',
      modified: 'مسيرتك التعليمية', page: 'لوحة التحكم', section: 'الإحصائيات',
      usedIn: ['لوحة التحكم'], status: 'modified',
      description: 'عنوان قسم تتبع التقدم في لوحة التحكم',
      previewUrl: '/dashboard', previewSelector: '.progress-title'
    },
    {
      id: 21, key: 'profile.title', original: 'الملف الشخصي',
      modified: '', page: 'الملف الشخصي', section: 'رأس الصفحة',
      usedIn: ['الملف الشخصي', 'شريط التنقل'], status: 'default',
      description: 'عنوان صفحة الملف الشخصي',
      previewUrl: '/profile', previewSelector: '.profile-title'
    },
    {
      id: 22, key: 'profile.edit', original: 'تعديل الملف الشخصي',
      modified: '', page: 'الملف الشخصي', section: 'الإجراءات',
      usedIn: ['الملف الشخصي'], status: 'default',
      description: 'زر تعديل الملف الشخصي',
      previewUrl: '/profile', previewSelector: '.profile-edit-btn'
    },
    {
      id: 23, key: 'search.placeholder', original: 'ابحث عن دورة...',
      modified: 'ما الذي تريد تعلمه اليوم؟', page: 'عام', section: 'البحث',
      usedIn: ['الرئيسية', 'الدورات', 'شريط التنقل'], status: 'modified',
      description: 'نص placeholder في حقل البحث',
      previewUrl: '/home', previewSelector: '.search-input'
    },
    {
      id: 24, key: 'error.404', original: 'الصفحة غير موجودة',
      modified: '', page: 'الأخطاء', section: 'صفحة 404',
      usedIn: ['صفحة 404'], status: 'default',
      description: 'عنوان صفحة الخطأ 404',
      previewUrl: '/404', previewSelector: '.error-title'
    },
    {
      id: 25, key: 'error.500', original: 'حدث خطأ في الخادم',
      modified: '', page: 'الأخطاء', section: 'صفحة 500',
      usedIn: ['صفحة 500'], status: 'default',
      description: 'عنوان صفحة الخطأ 500',
      previewUrl: '/500', previewSelector: '.error-title'
    },
  ];

  // ─── State ───
  const state = {
    data: JSON.parse(JSON.stringify(SAMPLE_DATA)),
    filtered: [],
    selected: new Set(),
    currentPage: 1,
    perPage: 10,
    sortField: null,
    sortDir: 'asc',
    searchQuery: '',
    filterPage: '',
    filterSection: '',
    filterStatus: '',
    restoreTarget: null,
    saveTimers: {},
  };

  // ─── DOM Refs ───
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const refs = {
    sidebar: $('#sidebar'),
    sidebarOverlay: $('#sidebarOverlay'),
    menuToggle: $('#menuToggle'),
    sidebarClose: $('#sidebarClose'),
    globalSearch: $('#globalSearch'),
    searchClear: $('#searchClear'),
    searchSuggestions: $('#searchSuggestions'),
    filterPage: $('#filterPage'),
    filterSection: $('#filterSection'),
    filterStatus: $('#filterStatus'),
    clearFilters: $('#clearFilters'),
    selectAll: $('#selectAll'),
    textsBody: $('#textsBody'),
    emptyState: $('#emptyState'),
    emptyReset: $('#emptyReset'),
    tableWrapper: $('#tableWrapper'),
    bulkBar: $('#bulkBar'),
    bulkCount: $('#bulkCount'),
    bulkRestore: $('#bulkRestore'),
    bulkExport: $('#bulkExport'),
    bulkDeselect: $('#bulkDeselect'),
    paginationBar: $('#paginationBar'),
    pageStart: $('#pageStart'),
    pageEnd: $('#pageEnd'),
    pageTotal: $('#pageTotal'),
    pageNumbers: $('#pageNumbers'),
    prevPage: $('#prevPage'),
    nextPage: $('#nextPage'),
    perPage: $('#perPage'),
    countTotal: $('#countTotal'),
    countModified: $('#countModified'),
    countDefault: $('#countDefault'),
    previewOverlay: $('#previewOverlay'),
    previewClose: $('#previewClose'),
    previewKey: $('#previewKey'),
    previewPage: $('#previewPage'),
    previewOriginal: $('#previewOriginal'),
    previewCurrent: $('#previewCurrent'),
    previewMockup: $('#previewMockup'),
    previewFrame: $('#previewFrame'),
    previewOpenNew: $('#previewOpenNew'),
    previewDone: $('#previewDone'),
    restoreOverlay: $('#restoreOverlay'),
    restoreClose: $('#restoreClose'),
    restoreMsg: $('#restoreMsg'),
    restoreDetails: $('#restoreDetails'),
    restoreCancel: $('#restoreCancel'),
    restoreConfirm: $('#restoreConfirm'),
    exportOverlay: $('#exportOverlay'),
    exportClose: $('#exportClose'),
    toastContainer: $('#toastContainer'),
  };

  // ─── Init ───
  function init() {
    populateFilters();
    applyFilters();
    bindEvents();
    updateStats();
  }

  // ─── Populate Filter Dropdowns ───
  function populateFilters() {
    const pages = [...new Set(state.data.map(d => d.page))].sort();
    const sections = [...new Set(state.data.map(d => d.section))].sort();

    pages.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p;
      opt.textContent = p;
      refs.filterPage.appendChild(opt);
    });

    sections.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = s;
      refs.filterSection.appendChild(opt);
    });
  }

  // ─── Filter & Search ───
  function applyFilters() {
    let result = state.data;

    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      result = result.filter(item =>
        item.key.toLowerCase().includes(q) ||
        item.original.toLowerCase().includes(q) ||
        (item.modified && item.modified.toLowerCase().includes(q)) ||
        item.page.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    }

    if (state.filterPage) {
      result = result.filter(item => item.page === state.filterPage);
    }

    if (state.filterSection) {
      result = result.filter(item => item.section === state.filterSection);
    }

    if (state.filterStatus) {
      result = result.filter(item => item.status === state.filterStatus);
    }

    if (state.sortField) {
      result.sort((a, b) => {
        const aVal = a[state.sortField] || '';
        const bVal = b[state.sortField] || '';
        const cmp = aVal.localeCompare(bVal, 'ar');
        return state.sortDir === 'asc' ? cmp : -cmp;
      });
    }

    state.filtered = result;
    state.currentPage = 1;
    state.selected.clear();
    updateBulkBar();
    refs.selectAll.checked = false;
    renderTable();
    renderPagination();
    updateStats();
  }

  // ─── Render Table ───
  function renderTable() {
    const start = (state.currentPage - 1) * state.perPage;
    const end = start + state.perPage;
    const pageData = state.filtered.slice(start, end);

    if (pageData.length === 0) {
      refs.tableWrapper.classList.add('hidden');
      refs.emptyState.classList.remove('hidden');
      refs.paginationBar.classList.add('hidden');
      return;
    }

    refs.tableWrapper.classList.remove('hidden');
    refs.emptyState.classList.add('hidden');
    refs.paginationBar.classList.remove('hidden');

    refs.textsBody.innerHTML = pageData.map(item => {
      const currentText = item.modified || item.original;
      const isModified = item.status === 'modified';
      const isSelected = state.selected.has(item.id);
      const isMultiUse = item.usedIn.length > 1;

      return `
        <tr class="${isModified ? 'row-modified' : ''} ${isSelected ? 'row-selected' : ''}" data-id="${item.id}">
          <td class="th-checkbox">
            <label class="custom-checkbox">
              <input type="checkbox" class="row-check" data-id="${item.id}" ${isSelected ? 'checked' : ''}>
              <span class="checkmark"></span>
            </label>
          </td>
          <td class="td-key-cell">
            <div class="cell-key">
              <span class="key-text">${escHtml(item.key)}</span>
              <button class="key-copy tooltip-trigger" data-key="${escHtml(item.key)}" aria-label="نسخ المفتاح">
                <i class="fas fa-copy"></i>
                <span class="tooltip-content">نسخ المفتاح</span>
              </button>
            </div>
          </td>
          <td class="td-original-cell">
            <div class="cell-original tooltip-trigger">
              ${escHtml(item.original)}
              <span class="tooltip-content">${escHtml(item.description)}</span>
            </div>
          </td>
          <td>
            <div class="cell-modified">
              <div class="inline-edit-wrapper">
                <input
                  type="text"
                  class="inline-edit-input ${isModified ? 'modified' : ''}"
                  data-id="${item.id}"
                  value="${escHtml(currentText)}"
                  placeholder="${escHtml(item.original)}"
                  dir="rtl"
                >
                <span class="save-indicator" id="saveInd-${item.id}"></span>
              </div>
            </div>
          </td>
          <td class="collapsible">
            <div class="cell-page">
              <span class="page-name">${escHtml(item.page)}</span>
              <span class="section-name">${escHtml(item.section)}</span>
            </div>
          </td>
          <td class="td-used collapsible">
            <div class="cell-used">
              ${item.usedIn.slice(0, 2).map(u => `<span class="used-tag">${escHtml(u)}</span>`).join('')}
              ${item.usedIn.length > 2 ? `<span class="used-more tooltip-trigger">+${item.usedIn.length - 2}<span class="tooltip-content">${item.usedIn.slice(2).join('، ')}</span></span>` : ''}
              ${isMultiUse ? '<i class="fas fa-triangle-exclamation multi-use-warning tooltip-trigger"><span class="tooltip-content">هذا النص مستخدم في أكثر من مكان</span></i>' : ''}
            </div>
          </td>
          <td>
            <span class="status-badge ${isModified ? 'status-modified' : 'status-default'}">
              <i class="fas ${isModified ? 'fa-pen' : 'fa-check-circle'}"></i>
              ${isModified ? 'تم التعديل' : 'أصلي'}
            </span>
          </td>
          <td>
            <div class="action-buttons">
              <button class="action-btn action-preview tooltip-trigger" data-id="${item.id}" aria-label="معاينة">
                <i class="fas fa-eye"></i>
                <span class="tooltip-content">معاينة النص في الموقع</span>
              </button>
              <button class="action-btn action-restore tooltip-trigger ${!isModified ? 'disabled' : ''}" data-id="${item.id}" aria-label="استرجاع">
                <i class="fas fa-rotate-left"></i>
                <span class="tooltip-content">استرجاع النص الأصلي</span>
              </button>
              <button class="action-btn action-save tooltip-trigger disabled" data-id="${item.id}" aria-label="حفظ">
                <i class="fas fa-check"></i>
                <span class="tooltip-content">حفظ التعديل</span>
              </button>
            </div>
          </td>
        </tr>`;
    }).join('');
  }

  // ─── Render Pagination ───
  function renderPagination() {
    const total = state.filtered.length;
    const totalPages = Math.ceil(total / state.perPage);
    const start = (state.currentPage - 1) * state.perPage + 1;
    const end = Math.min(state.currentPage * state.perPage, total);

    refs.pageStart.textContent = total > 0 ? start : 0;
    refs.pageEnd.textContent = end;
    refs.pageTotal.textContent = total;

    refs.prevPage.disabled = state.currentPage <= 1;
    refs.nextPage.disabled = state.currentPage >= totalPages;

    let pages = [];
    if (totalPages <= 7) {
      pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      pages = [1];
      if (state.currentPage > 3) pages.push('...');
      for (let i = Math.max(2, state.currentPage - 1); i <= Math.min(totalPages - 1, state.currentPage + 1); i++) {
        pages.push(i);
      }
      if (state.currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }

    refs.pageNumbers.innerHTML = pages.map(p => {
      if (p === '...') return '<span class="page-btn" style="cursor:default;">...</span>';
      return `<button class="page-btn ${p === state.currentPage ? 'active' : ''}" data-page="${p}">${p}</button>`;
    }).join('');
  }

  // ─── Update Stats ───
  function updateStats() {
    const total = state.data.length;
    const modified = state.data.filter(d => d.status === 'modified').length;
    refs.countTotal.textContent = total;
    refs.countModified.textContent = modified;
    refs.countDefault.textContent = total - modified;
  }

  // ─── Update Bulk Bar ───
  function updateBulkBar() {
    if (state.selected.size > 0) {
      refs.bulkBar.classList.remove('hidden');
      refs.bulkCount.textContent = state.selected.size;
    } else {
      refs.bulkBar.classList.add('hidden');
    }
  }

  // ─── Bind Events ───
  function bindEvents() {
    // Sidebar toggle
    refs.menuToggle.addEventListener('click', () => {
      refs.sidebar.classList.add('open');
      refs.sidebarOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    const closeSidebar = () => {
      refs.sidebar.classList.remove('open');
      refs.sidebarOverlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    refs.sidebarClose.addEventListener('click', closeSidebar);
    refs.sidebarOverlay.addEventListener('click', closeSidebar);

    // Search
    let searchDebounce;
    refs.globalSearch.addEventListener('input', (e) => {
      const val = e.target.value;
      refs.searchClear.classList.toggle('hidden', !val);
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        state.searchQuery = val;
        applyFilters();
        showSuggestions(val);
      }, 200);
    });

    refs.globalSearch.addEventListener('focus', () => {
      if (refs.globalSearch.value) showSuggestions(refs.globalSearch.value);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-container')) {
        refs.searchSuggestions.classList.remove('active');
      }
    });

    refs.searchClear.addEventListener('click', () => {
      refs.globalSearch.value = '';
      refs.searchClear.classList.add('hidden');
      state.searchQuery = '';
      refs.searchSuggestions.classList.remove('active');
      applyFilters();
    });

    // Filters
    refs.filterPage.addEventListener('change', () => {
      state.filterPage = refs.filterPage.value;
      applyFilters();
    });

    refs.filterSection.addEventListener('change', () => {
      state.filterSection = refs.filterSection.value;
      applyFilters();
    });

    refs.filterStatus.addEventListener('change', () => {
      state.filterStatus = refs.filterStatus.value;
      applyFilters();
    });

    refs.clearFilters.addEventListener('click', () => {
      refs.filterPage.value = '';
      refs.filterSection.value = '';
      refs.filterStatus.value = '';
      refs.globalSearch.value = '';
      refs.searchClear.classList.add('hidden');
      state.filterPage = '';
      state.filterSection = '';
      state.filterStatus = '';
      state.searchQuery = '';
      applyFilters();
      showToast('تم مسح جميع الفلاتر', 'info');
    });

    refs.emptyReset.addEventListener('click', () => {
      refs.clearFilters.click();
    });

    // Sort
    $$('.data-table th.sortable').forEach(th => {
      th.addEventListener('click', () => {
        const field = th.dataset.sort;
        if (state.sortField === field) {
          state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          state.sortField = field;
          state.sortDir = 'asc';
        }
        $$('.data-table th.sortable').forEach(t => t.classList.remove('sort-asc', 'sort-desc'));
        th.classList.add(state.sortDir === 'asc' ? 'sort-asc' : 'sort-desc');
        applyFilters();
      });
    });

    // Select all
    refs.selectAll.addEventListener('change', () => {
      const start = (state.currentPage - 1) * state.perPage;
      const end = start + state.perPage;
      const pageItems = state.filtered.slice(start, end);

      if (refs.selectAll.checked) {
        pageItems.forEach(item => state.selected.add(item.id));
      } else {
        pageItems.forEach(item => state.selected.delete(item.id));
      }
      renderTable();
      updateBulkBar();
    });

    // Row checkbox delegation
    refs.textsBody.addEventListener('change', (e) => {
      if (e.target.classList.contains('row-check')) {
        const id = parseInt(e.target.dataset.id);
        if (e.target.checked) {
          state.selected.add(id);
        } else {
          state.selected.delete(id);
        }
        e.target.closest('tr').classList.toggle('row-selected', e.target.checked);
        updateBulkBar();
      }
    });

    // Inline editing delegation
    refs.textsBody.addEventListener('input', (e) => {
      if (e.target.classList.contains('inline-edit-input')) {
        const id = parseInt(e.target.dataset.id);
        const item = state.data.find(d => d.id === id);
        if (!item) return;

        const val = e.target.value.trim();
        const saveBtn = e.target.closest('tr').querySelector('.action-save');

        if (val !== item.original && val !== '') {
          e.target.classList.add('modified');
          saveBtn.classList.remove('disabled');
        } else {
          e.target.classList.remove('modified');
          saveBtn.classList.add('disabled');
        }

        clearTimeout(state.saveTimers[id]);
        const indicator = $(`#saveInd-${id}`);
        indicator.className = 'save-indicator saving';
        indicator.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';

        state.saveTimers[id] = setTimeout(() => {
          saveInlineEdit(id, val);
          indicator.className = 'save-indicator saved';
          indicator.innerHTML = '<i class="fas fa-check"></i> تم الحفظ';
          setTimeout(() => { indicator.className = 'save-indicator'; }, 2000);
        }, 1000);
      }
    });

    // Action buttons delegation
    refs.textsBody.addEventListener('click', (e) => {
      const btn = e.target.closest('.action-btn');
      if (!btn || btn.classList.contains('disabled')) return;

      const id = parseInt(btn.dataset.id);

      if (btn.classList.contains('action-preview')) {
        openPreview(id);
      } else if (btn.classList.contains('action-restore')) {
        openRestoreConfirm(id);
      } else if (btn.classList.contains('action-save')) {
        const input = refs.textsBody.querySelector(`.inline-edit-input[data-id="${id}"]`);
        if (input) {
          saveInlineEdit(id, input.value.trim());
          btn.classList.add('disabled');
          showToast('تم حفظ التعديل بنجاح', 'success');
        }
      }
    });

    // Copy key
    refs.textsBody.addEventListener('click', (e) => {
      const btn = e.target.closest('.key-copy');
      if (!btn) return;
      const key = btn.dataset.key;
      navigator.clipboard.writeText(key).then(() => {
        showToast(`تم نسخ المفتاح: ${key}`, 'success');
      });
    });

    // Pagination
    refs.prevPage.addEventListener('click', () => {
      if (state.currentPage > 1) {
        state.currentPage--;
        renderTable();
        renderPagination();
      }
    });

    refs.nextPage.addEventListener('click', () => {
      const totalPages = Math.ceil(state.filtered.length / state.perPage);
      if (state.currentPage < totalPages) {
        state.currentPage++;
        renderTable();
        renderPagination();
      }
    });

    refs.pageNumbers.addEventListener('click', (e) => {
      const btn = e.target.closest('.page-btn[data-page]');
      if (!btn || btn.textContent === '...') return;
      state.currentPage = parseInt(btn.dataset.page);
      renderTable();
      renderPagination();
    });

    refs.perPage.addEventListener('change', () => {
      state.perPage = parseInt(refs.perPage.value);
      state.currentPage = 1;
      renderTable();
      renderPagination();
    });

    // Bulk actions
    refs.bulkRestore.addEventListener('click', () => {
      openBulkRestoreConfirm();
    });

    refs.bulkExport.addEventListener('click', () => {
      const selectedItems = state.data.filter(d => state.selected.has(d.id));
      exportData(selectedItems);
    });

    refs.bulkDeselect.addEventListener('click', () => {
      state.selected.clear();
      refs.selectAll.checked = false;
      updateBulkBar();
      renderTable();
    });

    // Preview modal
    refs.previewClose.addEventListener('click', closePreview);
    refs.previewDone.addEventListener('click', closePreview);
    refs.previewOverlay.addEventListener('click', (e) => {
      if (e.target === refs.previewOverlay) closePreview();
    });

    $$('.device-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.device-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        refs.previewFrame.setAttribute('data-device', btn.dataset.device);
      });
    });

    refs.previewOpenNew.addEventListener('click', () => {
      showToast('سيتم فتح المعاينة في تبويب جديد (تجريبي)', 'info');
    });

    // Restore modal
    refs.restoreClose.addEventListener('click', closeRestore);
    refs.restoreCancel.addEventListener('click', closeRestore);
    refs.restoreOverlay.addEventListener('click', (e) => {
      if (e.target === refs.restoreOverlay) closeRestore();
    });

    refs.restoreConfirm.addEventListener('click', () => {
      if (state.restoreTarget === 'bulk') {
        performBulkRestore();
      } else if (state.restoreTarget) {
        performRestore(state.restoreTarget);
      }
      closeRestore();
    });

    // Export modal
    const exportNav = $$('.nav-item')[3];
    if (exportNav) {
      exportNav.addEventListener('click', (e) => {
        e.preventDefault();
        refs.exportOverlay.classList.remove('hidden');
        closeSidebar();
      });
    }

    refs.exportClose.addEventListener('click', () => refs.exportOverlay.classList.add('hidden'));
    refs.exportOverlay.addEventListener('click', (e) => {
      if (e.target === refs.exportOverlay) refs.exportOverlay.classList.add('hidden');
    });

    $$('.export-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.export-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        if (tab.dataset.tab === 'export') {
          $('#exportContent').classList.remove('hidden');
          $('#importContent').classList.add('hidden');
        } else {
          $('#exportContent').classList.add('hidden');
          $('#importContent').classList.remove('hidden');
        }
      });
    });

    const doExport = $('#doExport');
    if (doExport) {
      doExport.addEventListener('click', () => {
        const type = document.querySelector('input[name="exportType"]:checked').value;
        let items;
        if (type === 'all') items = state.data;
        else if (type === 'modified') items = state.data.filter(d => d.status === 'modified');
        else items = state.data.filter(d => state.selected.has(d.id));
        exportData(items);
      });
    }

    // Drop zone
    const dropZone = $('#dropZone');
    if (dropZone) {
      dropZone.addEventListener('click', () => $('#importFile').click());
      dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
      dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        handleImport(e.dataTransfer.files[0]);
      });
      $('#importFile').addEventListener('change', (e) => {
        if (e.target.files[0]) handleImport(e.target.files[0]);
      });
    }

    // Sidebar nav items for filtering
    const navItems = $$('.sidebar-nav .nav-item');

    navItems[0].addEventListener('click', (e) => {
      e.preventDefault();
      setActiveNav(0);
      refs.filterStatus.value = '';
      state.filterStatus = '';
      applyFilters();
      closeSidebar();
    });

    navItems[1].addEventListener('click', (e) => {
      e.preventDefault();
      setActiveNav(1);
      refs.filterStatus.value = 'modified';
      state.filterStatus = 'modified';
      applyFilters();
      closeSidebar();
    });

    navItems[2].addEventListener('click', (e) => {
      e.preventDefault();
      setActiveNav(2);
      state.sortField = 'key';
      state.sortDir = 'desc';
      state.filterStatus = '';
      refs.filterStatus.value = '';
      applyFilters();
      closeSidebar();
    });

    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closePreview();
        closeRestore();
        refs.exportOverlay.classList.add('hidden');
        closeSidebar();
      }
    });
  }

  function setActiveNav(idx) {
    $$('.sidebar-nav .nav-item').forEach((n, i) => {
      n.classList.toggle('active', i === idx);
    });
  }

  // ─── Save Inline Edit ───
  function saveInlineEdit(id, value) {
    const item = state.data.find(d => d.id === id);
    if (!item) return;

    if (value === item.original || value === '') {
      item.modified = '';
      item.status = 'default';
    } else {
      item.modified = value;
      item.status = 'modified';
    }
    updateStats();
  }

  // ─── Preview ───
  function openPreview(id) {
    const item = state.data.find(d => d.id === id);
    if (!item) return;

    refs.previewKey.textContent = item.key;
    refs.previewPage.textContent = `${item.page} / ${item.section}`;
    refs.previewOriginal.textContent = item.original;
    refs.previewCurrent.textContent = item.modified || item.original;

    const currentText = item.modified || item.original;
    refs.previewMockup.innerHTML = generateMockupHTML(item, currentText);
    refs.previewFrame.setAttribute('data-device', 'desktop');
    $$('.device-btn').forEach(b => b.classList.toggle('active', b.dataset.device === 'desktop'));
    refs.previewOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closePreview() {
    refs.previewOverlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function generateMockupHTML(item, highlightedText) {
    const templates = {
      'البانر الرئيسي': `
        <div style="background: linear-gradient(135deg, #6d28d9, #4c1d95); color: white; padding: 40px 24px; border-radius: 12px; text-align: center;">
          <h1 style="font-size: 24px; margin-bottom: 12px; font-family: 'Tajawal', sans-serif;">
            ${item.key.includes('title') ? `<span class="highlight-text">${escHtml(highlightedText)}</span>` : 'مرحبًا بك في أكاديمية التعلم'}
          </h1>
          <p style="font-size: 15px; opacity: 0.9; margin-bottom: 20px; font-family: 'Tajawal', sans-serif;">
            ${item.key.includes('subtitle') ? `<span class="highlight-text">${escHtml(highlightedText)}</span>` : 'اكتشف دوراتنا التعليمية المميزة'}
          </p>
          <button style="background: white; color: #6d28d9; border: none; padding: 12px 28px; border-radius: 8px; font-size: 14px; font-weight: 700; font-family: 'Tajawal', sans-serif; cursor: pointer;">
            ${item.key.includes('cta') ? `<span class="highlight-text">${escHtml(highlightedText)}</span>` : 'ابدأ التعلم الآن'}
          </button>
        </div>`,
      'شريط التنقل': `
        <div style="background: white; padding: 14px 24px; border-radius: 12px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 2px 8px rgba(0,0,0,0.08); direction: rtl; font-family: 'Tajawal', sans-serif;">
          <div style="font-size: 18px; font-weight: 700; color: #6d28d9;">🎓 أكاديمية التعلم</div>
          <nav style="display: flex; gap: 20px; font-size: 14px;">
            <a href="#" style="color: #374151; text-decoration: none;">${item.key === 'nav.courses' ? `<span class="highlight-text">${escHtml(highlightedText)}</span>` : 'الدورات'}</a>
            <a href="#" style="color: #374151; text-decoration: none;">${item.key === 'nav.about' ? `<span class="highlight-text">${escHtml(highlightedText)}</span>` : 'من نحن'}</a>
            <a href="#" style="color: #374151; text-decoration: none;">${item.key === 'nav.contact' ? `<span class="highlight-text">${escHtml(highlightedText)}</span>` : 'اتصل بنا'}</a>
          </nav>
        </div>`,
      'التذييل': `
        <div style="background: #1f2937; color: #9ca3af; padding: 30px 24px; border-radius: 12px; text-align: center; font-family: 'Tajawal', sans-serif;">
          <div style="display: flex; justify-content: center; gap: 20px; margin-bottom: 16px; font-size: 13px;">
            <a href="#" style="color: #9ca3af; text-decoration: none;">${item.key === 'footer.links.privacy' ? `<span class="highlight-text">${escHtml(highlightedText)}</span>` : 'سياسة الخصوصية'}</a>
            <a href="#" style="color: #9ca3af; text-decoration: none;">${item.key === 'footer.links.terms' ? `<span class="highlight-text">${escHtml(highlightedText)}</span>` : 'الشروط والأحكام'}</a>
          </div>
          <p style="font-size: 12px;">
            ${item.key === 'footer.copyright' ? `<span class="highlight-text">${escHtml(highlightedText)}</span>` : '© 2025 أكاديمية التعلم. جميع الحقوق محفوظة.'}
          </p>
        </div>`,
      'default': `
        <div style="background: #f9fafb; padding: 30px 24px; border-radius: 12px; text-align: center; font-family: 'Tajawal', sans-serif;">
          <div style="margin-bottom: 12px; color: #6b7280; font-size: 13px;">موقع أكاديمية التعلم</div>
          <div style="background: white; padding: 24px; border-radius: 8px; border: 1px solid #e5e7eb;">
            <p style="font-size: 16px; color: #1f2937; line-height: 1.8;">
              <span class="highlight-text">${escHtml(highlightedText)}</span>
            </p>
          </div>
          <div style="margin-top: 12px; font-size: 11px; color: #9ca3af;">
            📍 ${escHtml(item.page)} / ${escHtml(item.section)}
          </div>
        </div>`
    };

    return templates[item.section] || templates['default'];
  }

  // ─── Restore ───
  function openRestoreConfirm(id) {
    const item = state.data.find(d => d.id === id);
    if (!item) return;

    state.restoreTarget = id;
    refs.restoreMsg.textContent = 'هل أنت متأكد من استرجاع النص الأصلي؟ سيتم حذف التعديلات الحالية.';
    refs.restoreDetails.innerHTML = `
      <div class="confirm-detail-row">
        <span class="confirm-detail-label">المفتاح</span>
        <span class="confirm-detail-value" style="direction:ltr;">${escHtml(item.key)}</span>
      </div>
      <div class="confirm-detail-row">
        <span class="confirm-detail-label">النص الحالي</span>
        <span class="confirm-detail-value">${escHtml(item.modified || item.original)}</span>
      </div>
      <div class="confirm-detail-row">
        <span class="confirm-detail-label">سيتم الاسترجاع إلى</span>
        <span class="confirm-detail-value">${escHtml(item.original)}</span>
      </div>
      ${item.usedIn.length > 1 ? `<div class="confirm-detail-row" style="color: #b45309; background: #fffbeb; padding: 8px; border-radius: 6px; margin-top: 8px;">
        <span class="confirm-detail-label" style="color: #b45309;"><i class="fas fa-triangle-exclamation"></i> تحذير</span>
        <span class="confirm-detail-value" style="color: #b45309;">هذا النص مستخدم في ${item.usedIn.length} أماكن مختلفة</span>
      </div>` : ''}`;

    refs.restoreOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function openBulkRestoreConfirm() {
    const count = state.selected.size;
    const modifiedSelected = state.data.filter(d => state.selected.has(d.id) && d.status === 'modified');

    if (modifiedSelected.length === 0) {
      showToast('لا توجد نصوص معدّلة ضمن التحديد', 'warning');
      return;
    }

    state.restoreTarget = 'bulk';
    refs.restoreMsg.textContent = `هل أنت متأكد من استرجاع النصوص الأصلية لـ ${modifiedSelected.length} نص معدّل؟`;
    refs.restoreDetails.innerHTML = modifiedSelected.map(item => `
      <div class="confirm-detail-row">
        <span class="confirm-detail-label" style="direction:ltr;">${escHtml(item.key)}</span>
        <span class="confirm-detail-value">${escHtml(item.modified)} ← ${escHtml(item.original)}</span>
      </div>`).join('');

    refs.restoreOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function performRestore(id) {
    const item = state.data.find(d => d.id === id);
    if (!item) return;
    item.modified = '';
    item.status = 'default';
    applyFilters();
    showToast(`تم استرجاع النص الأصلي لـ ${item.key}`, 'success');
  }

  function performBulkRestore() {
    let count = 0;
    state.data.forEach(item => {
      if (state.selected.has(item.id) && item.status === 'modified') {
        item.modified = '';
        item.status = 'default';
        count++;
      }
    });
    state.selected.clear();
    refs.selectAll.checked = false;
    applyFilters();
    showToast(`تم استرجاع النصوص الأصلية لـ ${count} نص`, 'success');
  }

  function closeRestore() {
    refs.restoreOverlay.classList.add('hidden');
    document.body.style.overflow = '';
    state.restoreTarget = null;
  }

  // ─── Search Suggestions ───
  function showSuggestions(query) {
    if (!query || query.length < 2) {
      refs.searchSuggestions.classList.remove('active');
      return;
    }

    const q = query.toLowerCase();
    const matches = state.data.filter(item =>
      item.key.toLowerCase().includes(q) ||
      item.original.toLowerCase().includes(q) ||
      (item.modified && item.modified.toLowerCase().includes(q))
    ).slice(0, 6);

    if (matches.length === 0) {
      refs.searchSuggestions.classList.remove('active');
      return;
    }

    refs.searchSuggestions.innerHTML = matches.map(item => `
      <div class="suggestion-item" data-id="${item.id}">
        <span class="suggestion-key">${escHtml(item.key)}</span>
        <span class="suggestion-text">${escHtml(item.modified || item.original)}</span>
      </div>`).join('');

    refs.searchSuggestions.classList.add('active');

    refs.searchSuggestions.querySelectorAll('.suggestion-item').forEach(el => {
      el.addEventListener('click', () => {
        const id = parseInt(el.dataset.id);
        const item = state.data.find(d => d.id === id);
        if (item) {
          refs.globalSearch.value = item.key;
          state.searchQuery = item.key;
          refs.searchClear.classList.remove('hidden');
          refs.searchSuggestions.classList.remove('active');
          applyFilters();
        }
      });
    });
  }

  // ─── Export / Import ───
  function exportData(items) {
    const exportObj = {};
    items.forEach(item => {
      exportObj[item.key] = {
        original: item.original,
        current: item.modified || item.original,
        page: item.page,
        section: item.section,
        status: item.status,
      };
    });

    const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `site-texts-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`تم تصدير ${items.length} نص بنجاح`, 'success');
  }

  function handleImport(file) {
    if (!file || !file.name.endsWith('.json')) {
      showToast('يرجى اختيار ملف JSON صالح', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        let count = 0;
        Object.entries(imported).forEach(([key, val]) => {
          const item = state.data.find(d => d.key === key);
          if (item && val.current) {
            item.modified = val.current !== item.original ? val.current : '';
            item.status = item.modified ? 'modified' : 'default';
            count++;
          }
        });
        applyFilters();
        showToast(`تم استيراد ${count} نص بنجاح`, 'success');
        refs.exportOverlay.classList.add('hidden');
      } catch {
        showToast('خطأ في قراءة الملف. تأكد من صيغة JSON الصحيحة.', 'error');
      }
    };
    reader.readAsText(file);
  }

  // ─── Toast ───
  function showToast(message, type = 'info') {
    const icons = {
      success: 'fa-check',
      warning: 'fa-triangle-exclamation',
      error: 'fa-circle-xmark',
      info: 'fa-circle-info',
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon"><i class="fas ${icons[type]}"></i></span>
      <span class="toast-message">${escHtml(message)}</span>
      <button class="toast-close" aria-label="إغلاق"><i class="fas fa-times"></i></button>`;

    refs.toastContainer.appendChild(toast);

    toast.querySelector('.toast-close').addEventListener('click', () => removeToast(toast));
    setTimeout(() => removeToast(toast), 4000);
  }

  function removeToast(toast) {
    if (!toast.parentNode) return;
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }

  // ─── Helpers ───
  function escHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ─── Start ───
  document.addEventListener('DOMContentLoaded', init);
})();
