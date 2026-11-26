    let db = null;
    let isCloud = false;

    let revChartInstance = null;
    let topModelsChartInstance = null;

    const defaultDoors = [
      { id: 'd1', title: 'Elevate Steel Security Armor Door', material: 'Steel', style: 'Prehung', source: 'Vendor Purchase (Order-to-Buy)', purchasePrice: 11000, sellingPrice: 16500, stock: 0, warrantyYears: 10, warrantyCoverage: '10-Year anti-rust coat, structural lock frame, and multi-bolt hardware lock mechanism', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=300&auto=format&fit=crop&q=60' },
      { id: 'd2', title: 'Elevate WPC Waterproof Interior Door', material: 'WPC', style: 'Non-Prehung', source: 'Vendor Purchase (Order-to-Buy)', purchasePrice: 3500, sellingPrice: 5800, stock: 0, warrantyYears: 5, warrantyCoverage: '5-Year 100% waterproof, termite proof & borer guarantee (door leaf only)', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&auto=format&fit=crop&q=60' },
      { id: 'd3', title: 'Elevate FRP Balcony Heavy Door', material: 'FRP', style: 'Prehung', source: 'In-House FRP Unit', purchasePrice: 2900, sellingPrice: 4900, stock: 4, warrantyYears: 7, warrantyCoverage: '7-Year weather resistance, zero-fade UV coating & frame hinges inclusion', image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=300&auto=format&fit=crop&q=60' },
      { id: 'd4', title: 'Elevate ABS Designer Flush Door', material: 'ABS', style: 'Non-Prehung', source: 'Vendor Purchase (Order-to-Buy)', purchasePrice: 4200, sellingPrice: 6500, stock: 0, warrantyYears: 3, warrantyCoverage: '3-Year surface lamination and edge banding guarantee', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&auto=format&fit=crop&q=60' },
      { id: 'd5', title: 'Elevate Grand Villa Steel Double Door', material: 'Steel', style: 'Prehung', source: 'Vendor Purchase (Order-to-Buy)', purchasePrice: 18500, sellingPrice: 26900, stock: 0, warrantyYears: 12, warrantyCoverage: '12-Year heavy structural steel frame, smart lock handles & security deadbolts included', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300&auto=format&fit=crop&q=60' }
    ];

    const defaultPurchases = [
      {
        id: 'p1',
        vendor: 'Apex Door Vendors',
        invoiceNo: 'PO-7710',
        transport: 'VRL Logistics',
        items: [
          { doorId: 'd1', doorTitle: 'Elevate Steel Security Armor Door', qty: 4, basePrice: 11000 },
          { doorId: 'd4', doorTitle: 'Elevate ABS Designer Flush Door', qty: 3, basePrice: 4200 }
        ],
        transportCost: 2800,
        totalPaidWithGST: 69588,
        vendorAdvancePaid: 35000,
        vendorBalanceDue: 34588,
        status: 'In Transit',
        date: '2026-11-11'
      }
    ];

    const defaultSales = [
      {
        id: 's1001',
        custName: 'Venkatesh Rao',
        custPhone: '9848022334',
        siteAddress: 'Plot 14, Madhapur Hitech City, Hyderabad',
        deliveryDate: '2026-11-14',
        carpenter: 'Raju Carpenter',
        items: [{ doorId: 'd2', title: 'Elevate WPC Waterproof Interior Door', qty: 2, backorderQty: 2, price: 5800, style: 'Non-Prehung', size: '84" x 36"', swing: 'Left-Hand Inswing', finish: 'Natural Teak', warrantyYears: 5, warrantyCoverage: '5-Year 100% waterproof, termite proof & borer guarantee (door leaf only)', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&auto=format&fit=crop&q=60' }],
        subtotal: 11600,
        discount: 400,
        grandTotal: 11200,
        payType: 'Advance',
        advancePaid: 5000,
        balanceDue: 6200,
        paymentMode: 'UPI / Online',
        deliveryStage: 'Needs Vendor Order',
        date: '2026-11-10'
      },
      {
        id: 's1002',
        custName: 'Meera Nair',
        custPhone: '9876511223',
        siteAddress: 'Flat 302, Greenview Residency, Kondapur',
        deliveryDate: '2026-11-18',
        carpenter: 'Suresh Fitter',
        items: [{ doorId: 'd2', title: 'Elevate WPC Waterproof Interior Door', qty: 1, backorderQty: 1, price: 5800, style: 'Non-Prehung', size: '84" x 32"', swing: 'Right-Hand Inswing', finish: 'Walnut', warrantyYears: 5, warrantyCoverage: '5-Year 100% waterproof, termite proof & borer guarantee (door leaf only)', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&auto=format&fit=crop&q=60' }],
        subtotal: 5800,
        discount: 0,
        grandTotal: 5800,
        payType: 'Advance',
        advancePaid: 2500,
        balanceDue: 3300,
        paymentMode: 'Cash',
        deliveryStage: 'Needs Vendor Order',
        date: '2026-11-12'
      }
    ];

    const defaultQuotes = [
      { id: 'QT-101', custName: 'Arjun Constructions', custPhone: '9876501234', siteAddress: 'Villa 9, Gachibowli', items: [{ doorId: 'd1', title: 'Elevate Steel Security Armor Door', qty: 4, price: 16500, style: 'Prehung', size: '84" x 42"', swing: 'Right-Hand Inswing', finish: 'Walnut Woodgrain', warrantyYears: 10, warrantyCoverage: '10-Year anti-rust coat & lock mechanism', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=300&auto=format&fit=crop&q=60' }], subtotal: 66000, discount: 2000, grandTotal: 64000, date: '2026-11-11' }
    ];

    const defaultFrpBatches = [
      { id: 'fb1', batchCode: 'BATCH-FRP-01', doorId: 'd3', doorTitle: 'Elevate FRP Balcony Heavy Door', qty: 6, resinCost: 7800, coreCost: 4200, hardwareCost: 2400, laborCost: 3000, totalCost: 17400, unitCost: 2900, date: '2026-11-05' }
    ];

    const defaultReceipts = [
      { id: 'r1', title: 'Shop Rent - November 2026', category: 'Shop Rent', amount: 25000, date: '2026-11-01', image: '', notes: 'Paid to Owner Mr. Ramesh' },
      { id: 'r2', title: 'Electricity Bill - Oct Meter Reading', category: 'Electricity Bill', amount: 3800, date: '2026-11-03', image: '', notes: 'Commercial connection' }
    ];

    const DUMMY_FULL_LOGO = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="210" height="48" viewBox="0 0 210 48"><rect x="2" y="4" width="40" height="40" rx="10" fill="#BA8646"/><path d="M15 36V12h14v24H15zm10-12a1.8 1.8 0 100 3.6 1.8 1.8 0 000-3.6z" fill="#041625"/><text x="52" y="24" font-family="sans-serif" font-weight="800" font-size="16" fill="#FFFFFF" letter-spacing="0.5">ELEVATE SPACES</text><text x="52" y="38" font-family="sans-serif" font-weight="600" font-size="9" fill="#BA8646" letter-spacing="2">DOORS &amp; HARDWARE</text></svg>`);
    const DUMMY_ICON_LOGO = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#BA8646"/><path d="M16 38V10h16v28H16zm11-14a2 2 0 100 4 2 2 0 000-4z" fill="#041625"/></svg>`);
    const DUMMY_PDF_LOGO = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="54" viewBox="0 0 180 54"><rect x="2" y="5" width="44" height="44" rx="10" fill="#041625"/><path d="M16 40V14h16v26H16zm11-13a2 2 0 100 4 2 2 0 000-4z" fill="#BA8646"/><text x="56" y="26" font-family="sans-serif" font-weight="900" font-size="15" fill="#041625" letter-spacing="0.5">ELEVATE</text><text x="56" y="42" font-family="sans-serif" font-weight="800" font-size="13" fill="#BA8646" letter-spacing="1.5">SPACES</text></svg>`);

    const defaultBrandSettings = {
      name: 'Elevate Spaces',
      phone: '+91 98765 43210',
      address: 'Main Road, Hardware & Doors Market',
      upiDetails: '',
      terms: 'Goods once sold cannot be returned unless manufacturing defects are reported within 7 days of delivery.',
      fullLogo: DUMMY_FULL_LOGO,
      iconLogo: DUMMY_ICON_LOGO,
      pdfLogo: DUMMY_PDF_LOGO,
      ownerPin: '1234',
      enableOutwardGst: false
    };

    const defaultThemeSettings = {
      navy: '#041625',
      gold: '#BA8646'
    };

    let currentActiveDoc = null;
    let isCurrentDocQuote = false;
    let poDraftItems = [];
    window.posDeliveryStageTouched = false;

    function safeJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return parsed === null || parsed === undefined ? fallback : parsed;
      } catch (e) {
        return fallback;
      }
    }

    function safeArray(key, fallback) {
      const value = safeJSON(key, fallback);
      return Array.isArray(value) ? value : fallback;
    }

    function safeObject(key, fallback) {
      const value = safeJSON(key, fallback);
      return value && typeof value === 'object' && !Array.isArray(value) ? value : fallback;
    }

    function escHtml(str) {
      return String(str ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[ch]));
    }

    function jsArg(str) {
      return String(str ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\r?\n/g, ' ');
    }

    function cloudDocId(record) {
      return (record && (record.fbId || record.id)) || '';
    }

    function mapFirestoreDoc(d) {
      const data = d.data() || {};
      return { ...data, id: data.id || d.id, fbId: d.id };
    }

    function nextNumericId(prefix, items, base) {
      const re = new RegExp('^' + prefix + '(\\d+)$');
      let max = base;
      items.forEach(it => {
        const m = re.exec(String(it.id || ''));
        if (m) max = Math.max(max, parseInt(m[1], 10));
      });
      return prefix + (max + 1);
    }

    const savedBrand = safeObject('es_brand', {});
    const mergedBrand = {
      ...defaultBrandSettings,
      ...savedBrand,
      fullLogo: savedBrand.fullLogo || savedBrand.logo || DUMMY_FULL_LOGO,
      iconLogo: savedBrand.iconLogo || DUMMY_ICON_LOGO,
      pdfLogo: savedBrand.pdfLogo || DUMMY_PDF_LOGO,
      enableOutwardGst: savedBrand.enableOutwardGst === true
    };

    window.appState = {
      doors: safeArray('es_doors', defaultDoors),
      purchases: safeArray('es_purchases', defaultPurchases),
      sales: safeArray('es_sales', defaultSales),
      quotes: safeArray('es_quotes', defaultQuotes),
      frpBatches: safeArray('es_frp_batches', defaultFrpBatches),
      receipts: safeArray('es_receipts', defaultReceipts),
      brand: mergedBrand,
      theme: safeObject('es_theme', defaultThemeSettings),
      isStaffMode: safeJSON('es_staff_mode', false) === true,
      sidebarCollapsed: safeJSON('es_sidebar_collapsed', false) === true,
      cart: []
    };

    window.persistLocal = function() {
      localStorage.setItem('es_doors', JSON.stringify(window.appState.doors));
      localStorage.setItem('es_purchases', JSON.stringify(window.appState.purchases));
      localStorage.setItem('es_sales', JSON.stringify(window.appState.sales));
      localStorage.setItem('es_quotes', JSON.stringify(window.appState.quotes));
      localStorage.setItem('es_frp_batches', JSON.stringify(window.appState.frpBatches));
      localStorage.setItem('es_receipts', JSON.stringify(window.appState.receipts));
      localStorage.setItem('es_brand', JSON.stringify(window.appState.brand));
      localStorage.setItem('es_theme', JSON.stringify(window.appState.theme));
      localStorage.setItem('es_staff_mode', JSON.stringify(window.appState.isStaffMode));
      localStorage.setItem('es_sidebar_collapsed', JSON.stringify(window.appState.sidebarCollapsed));
    };

    // JSON BACKUP & RESTORE
    window.exportFullBackup = function() {
      const backupPayload = {
        appName: 'Elevate Spaces ERP',
        exportedAt: new Date().toISOString(),
        data: {
          doors: window.appState.doors,
          purchases: window.appState.purchases,
          sales: window.appState.sales,
          quotes: window.appState.quotes,
          frpBatches: window.appState.frpBatches,
          receipts: window.appState.receipts,
          brand: window.appState.brand,
          theme: window.appState.theme
        }
      };
      const blob = new Blob([JSON.stringify(backupPayload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ElevateSpaces_Backup_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };

    window.importFullBackup = function(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(evt) {
        try {
          const parsed = JSON.parse(evt.target.result);
          const d = parsed.data || parsed;
          if (!d.doors && !d.sales) {
            alert('Invalid backup file format.');
            return;
          }
          const cloudNote = (isCloud || db) ? ' Warning: cloud mode is active — Firestore data may overwrite this restore on next sync.' : '';
          if (!confirm('Restore data from this backup file? Current local entries will be replaced.' + cloudNote)) return;
          if (d.doors) window.appState.doors = d.doors;
          if (d.purchases) window.appState.purchases = d.purchases;
          if (d.sales) window.appState.sales = d.sales;
          if (d.quotes) window.appState.quotes = d.quotes;
          if (d.frpBatches) window.appState.frpBatches = d.frpBatches;
          if (d.receipts) window.appState.receipts = d.receipts;
          if (d.brand) window.appState.brand = { ...defaultBrandSettings, ...d.brand };
          if (d.theme) window.appState.theme = d.theme;
          window.persistLocal();
          alert('Backup restored successfully! Reloading dashboard...');
          location.reload();
        } catch (err) {
          alert('Error reading JSON backup file.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    };

    // COLLAPSIBLE SIDEBAR LOGIC
    window.applySidebarState = function() {
      const sidebar = document.getElementById('app-sidebar');
      const fullWrap = document.getElementById('brand-full-logo-wrap');
      const iconWrap = document.getElementById('brand-icon-logo-wrap');
      const toggleIcon = document.getElementById('sidebar-toggle-icon');
      const isCollapsed = window.appState.sidebarCollapsed && window.matchMedia('(min-width: 768px)').matches;

      if (!sidebar) return;
      if (isCollapsed) {
        sidebar.classList.add('sidebar-collapsed');
        if (fullWrap) fullWrap.classList.add('hidden');
        if (iconWrap) {
          iconWrap.classList.remove('hidden');
          iconWrap.classList.add('flex');
        }
        if (toggleIcon) toggleIcon.className = 'fa-solid fa-angles-right text-xs';
      } else {
        sidebar.classList.remove('sidebar-collapsed');
        if (fullWrap) fullWrap.classList.remove('hidden');
        if (iconWrap) {
          iconWrap.classList.add('hidden');
          iconWrap.classList.remove('flex');
        }
        if (toggleIcon) toggleIcon.className = 'fa-solid fa-angles-left text-xs';
      }
    };

    window.toggleSidebar = function() {
      window.appState.sidebarCollapsed = !window.appState.sidebarCollapsed;
      window.persistLocal();
      window.applySidebarState();
    };

    // HELPER: Calculate Customer Backorder Demand by Door Model
    window.getCustomerBackorderSummary = function() {
      const demandMap = {};
      window.appState.sales.forEach(s => {
        if (s.deliveryStage === 'Needs Vendor Order') {
          (s.items || []).forEach(item => {
            const need = item.backorderQty !== undefined ? Number(item.backorderQty) : Number(item.qty || 0);
            if (need > 0) {
              const key = item.doorId || item.title;
              if (!demandMap[key]) {
                demandMap[key] = {
                  doorId: item.doorId,
                  title: item.title,
                  style: item.style,
                  pendingQty: 0,
                  orderCount: 0,
                  customers: []
                };
              }
              demandMap[key].pendingQty += need;
              demandMap[key].orderCount += 1;
              demandMap[key].customers.push(`${s.custName} (${need})`);
            }
          });
        }
      });
      return Object.values(demandMap);
    };

    // THEME CUSTOMIZER LOGIC
    window.applyThemeStyles = function(navy, gold) {
      document.documentElement.style.setProperty('--color-navy', navy || '#041625');
      document.documentElement.style.setProperty('--color-gold', gold || '#BA8646');
      const goldHover = gold ? gold.replace(/#[0-9a-fA-F]{6}/, m => {
        const n = parseInt(m.slice(1), 16);
        const r = Math.max(0, (n >> 16) - 28), g = Math.max(0, ((n >> 8) & 255) - 22), b = Math.max(0, (n & 255) - 16);
        return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
      }) : '#a3733a';
      document.documentElement.style.setProperty('--color-gold-hover', goldHover);
    };

    window.openThemeModal = function() {
      const theme = window.appState.theme;
      document.getElementById('theme-color-navy').value = theme.navy;
      document.getElementById('theme-color-navy-hex').value = theme.navy;
      document.getElementById('theme-color-gold').value = theme.gold;
      document.getElementById('theme-color-gold-hex').value = theme.gold;
      document.getElementById('modal-theme').classList.remove('hidden');
    };

    window.applyPresetTheme = function(navy, gold) {
      document.getElementById('theme-color-navy').value = navy;
      document.getElementById('theme-color-navy-hex').value = navy;
      document.getElementById('theme-color-gold').value = gold;
      document.getElementById('theme-color-gold-hex').value = gold;
    };

    window.saveThemeSettings = function() {
      const navy = document.getElementById('theme-color-navy-hex').value.trim() || '#041625';
      const gold = document.getElementById('theme-color-gold-hex').value.trim() || '#BA8646';
      window.appState.theme = { navy, gold };
      window.applyThemeStyles(navy, gold);
      window.persistLocal();
      window.closeModal('modal-theme');
    };

    // ROLE-BASED STAFF MODE VS OWNER PIN LOCK
    window.applyRoleModeUI = function() {
      const isStaff = window.appState.isStaffMode;
      const gstEnabled = window.appState.brand.enableOutwardGst === true;

      document.querySelectorAll('.owner-only').forEach(el => {
        el.classList.toggle('hidden', isStaff);
      });

      const gstWidget = document.getElementById('dash-gst-widget');
      if (gstWidget) {
        gstWidget.classList.toggle('hidden', isStaff || !gstEnabled);
      }

      const btn = document.getElementById('role-toggle-btn');
      const icon = document.getElementById('role-toggle-icon');
      const text = document.getElementById('role-toggle-text');

      if (btn && icon && text) {
        if (isStaff) {
          btn.className = 'bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-bold px-3 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition-all';
          icon.className = 'fa-solid fa-lock text-amber-700';
          text.innerText = 'Staff POS Mode';
        } else {
          btn.className = 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold px-3 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition-all';
          icon.className = 'fa-solid fa-unlock text-emerald-600';
          text.innerText = 'Owner Mode';
        }
      }
      window.renderInventory();
    };

    window.toggleRoleMode = function() {
      if (!window.appState.isStaffMode) {
        window.appState.isStaffMode = true;
        window.persistLocal();
        window.applyRoleModeUI();
        window.switchTab('pos');
      } else {
        document.getElementById('owner-pin-input').value = '';
        document.getElementById('modal-owner-pin').classList.remove('hidden');
        setTimeout(() => document.getElementById('owner-pin-input').focus(), 100);
      }
    };

    window.verifyOwnerPin = function() {
      const entered = document.getElementById('owner-pin-input').value.trim();
      const validPin = window.appState.brand.ownerPin || '1234';
      if (entered === validPin) {
        window.appState.isStaffMode = false;
        window.persistLocal();
        window.closeModal('modal-owner-pin');
        window.applyRoleModeUI();
        window.switchTab('dashboard');
      } else {
        alert('Incorrect Owner PIN! Please try again.');
      }
    };

    window.applyBrandBranding = function() {
      const brand = window.appState.brand;
      const fullImg = document.getElementById('brand-full-logo-img');
      const iconImg = document.getElementById('brand-icon-logo-img');
      const sidebarGstStatus = document.getElementById('sidebar-gst-status');

      if (fullImg) fullImg.src = brand.fullLogo || DUMMY_FULL_LOGO;
      if (iconImg) iconImg.src = brand.iconLogo || DUMMY_ICON_LOGO;

      if (sidebarGstStatus) {
        if (brand.enableOutwardGst) {
          sidebarGstStatus.innerText = 'Composition Active';
          sidebarGstStatus.className = 'text-brandGold font-semibold';
        } else {
          sidebarGstStatus.innerText = 'Unregistered (<₹40L)';
          sidebarGstStatus.className = 'text-emerald-400 font-semibold';
        }
      }

      if (document.getElementById('cfg-brand-name')) document.getElementById('cfg-brand-name').value = brand.name || 'Elevate Spaces';
      if (document.getElementById('cfg-brand-phone')) document.getElementById('cfg-brand-phone').value = brand.phone || '+91 98765 43210';
      if (document.getElementById('cfg-brand-address')) document.getElementById('cfg-brand-address').value = brand.address || '';
      if (document.getElementById('cfg-brand-upi')) document.getElementById('cfg-brand-upi').value = brand.upiDetails || '';
      if (document.getElementById('cfg-brand-terms')) document.getElementById('cfg-brand-terms').value = brand.terms || '';
      if (document.getElementById('cfg-owner-pin')) document.getElementById('cfg-owner-pin').value = brand.ownerPin || '1234';
      if (document.getElementById('cfg-enable-outward-gst')) document.getElementById('cfg-enable-outward-gst').checked = brand.enableOutwardGst === true;

      const fullVal = brand.fullLogo || DUMMY_FULL_LOGO;
      const iconVal = brand.iconLogo || DUMMY_ICON_LOGO;
      const pdfVal = brand.pdfLogo || DUMMY_PDF_LOGO;

      if (document.getElementById('cfg-full-logo-data')) {
        document.getElementById('cfg-full-logo-data').value = fullVal;
        document.getElementById('cfg-full-logo-preview').src = fullVal;
        document.getElementById('cfg-full-logo-url').value = fullVal.startsWith('data:') ? '' : fullVal;
      }
      if (document.getElementById('cfg-icon-logo-data')) {
        document.getElementById('cfg-icon-logo-data').value = iconVal;
        document.getElementById('cfg-icon-logo-preview').src = iconVal;
        document.getElementById('cfg-icon-logo-url').value = iconVal.startsWith('data:') ? '' : iconVal;
      }
      if (document.getElementById('cfg-pdf-logo-data')) {
        document.getElementById('cfg-pdf-logo-data').value = pdfVal;
        document.getElementById('cfg-pdf-logo-preview').src = pdfVal;
        document.getElementById('cfg-pdf-logo-url').value = pdfVal.startsWith('data:') ? '' : pdfVal;
      }
    };

    window.previewLogoSlot = function(slot, url) {
      const cleanUrl = url.trim();
      if (!cleanUrl) return;
      document.getElementById(`cfg-${slot}-logo-data`).value = cleanUrl;
      document.getElementById(`cfg-${slot}-logo-preview`).src = cleanUrl;
    };

    window.uploadLogoSlot = function(e, slot) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(evt) {
        const dataUrl = evt.target.result;
        document.getElementById(`cfg-${slot}-logo-data`).value = dataUrl;
        document.getElementById(`cfg-${slot}-logo-preview`).src = dataUrl;
      };
      reader.readAsDataURL(file);
    };

    window.resetSingleLogo = function(slotKey) {
      if (slotKey === 'fullLogo') {
        document.getElementById('cfg-full-logo-data').value = DUMMY_FULL_LOGO;
        document.getElementById('cfg-full-logo-preview').src = DUMMY_FULL_LOGO;
        document.getElementById('cfg-full-logo-url').value = '';
      } else if (slotKey === 'iconLogo') {
        document.getElementById('cfg-icon-logo-data').value = DUMMY_ICON_LOGO;
        document.getElementById('cfg-icon-logo-preview').src = DUMMY_ICON_LOGO;
        document.getElementById('cfg-icon-logo-url').value = '';
      } else if (slotKey === 'pdfLogo') {
        document.getElementById('cfg-pdf-logo-data').value = DUMMY_PDF_LOGO;
        document.getElementById('cfg-pdf-logo-preview').src = DUMMY_PDF_LOGO;
        document.getElementById('cfg-pdf-logo-url').value = '';
      }
    };

    window.openConfigModal = function() {
      window.applyBrandBranding();
      const savedConfig = localStorage.getItem('es_firebase_config') || '';
      document.getElementById('firebase-config-json').value = savedConfig;
      document.getElementById('modal-config').classList.remove('hidden');
    };

    window.saveBrandAndFirebaseConfig = function() {
      const brandName = document.getElementById('cfg-brand-name').value.trim() || 'Elevate Spaces';
      const brandPhone = document.getElementById('cfg-brand-phone').value.trim() || '+91 98765 43210';
      const brandAddress = document.getElementById('cfg-brand-address').value.trim();
      const brandUpi = document.getElementById('cfg-brand-upi').value.trim();
      const brandTerms = document.getElementById('cfg-brand-terms').value.trim();
      const ownerPin = document.getElementById('cfg-owner-pin').value.trim() || '1234';
      const enableOutwardGst = document.getElementById('cfg-enable-outward-gst').checked;

      const fullLogo = document.getElementById('cfg-full-logo-data').value || document.getElementById('cfg-full-logo-url').value.trim() || DUMMY_FULL_LOGO;
      const iconLogo = document.getElementById('cfg-icon-logo-data').value || document.getElementById('cfg-icon-logo-url').value.trim() || DUMMY_ICON_LOGO;
      const pdfLogo = document.getElementById('cfg-pdf-logo-data').value || document.getElementById('cfg-pdf-logo-url').value.trim() || DUMMY_PDF_LOGO;

      window.appState.brand = {
        name: brandName,
        phone: brandPhone,
        address: brandAddress,
        upiDetails: brandUpi,
        terms: brandTerms,
        fullLogo,
        iconLogo,
        pdfLogo,
        ownerPin,
        enableOutwardGst
      };

      window.applyBrandBranding();
      window.applyRoleModeUI();

      const fbConfigStr = document.getElementById('firebase-config-json').value.trim();
      if (fbConfigStr) {
        try {
          JSON.parse(fbConfigStr);
          localStorage.setItem('es_firebase_config', fbConfigStr);
          localStorage.removeItem('es_force_local');
          alert('Settings & Firebase config saved! Reloading to sync cloud.');
          window.persistLocal();
          location.reload();
          return;
        } catch (err) {
          alert('Invalid JSON structure for Firebase Config.');
          return;
        }
      }
      window.persistLocal();
      window.closeModal('modal-config');
    };

    window.resetFirebaseConfig = function() {
      localStorage.removeItem('es_firebase_config');
      localStorage.setItem('es_force_local', 'true');
      alert('Reset to Local Memory Mode. Page will now refresh.');
      location.reload();
    };

    window.closeModal = function(id) {
      document.getElementById(id).classList.add('hidden');
    };

    // ROUTING & NAVIGATION
    window.switchTab = function(tabName) {
      document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('bg-brandGold', 'text-brandNavy', 'font-semibold', 'shadow-md');
        btn.classList.add('text-slate-300', 'hover:bg-slate-800/80', 'hover:text-white');
      });

      const targetTab = document.getElementById(`tab-${tabName}`);
      const targetNav = document.getElementById(`nav-${tabName}`);
      const pageTitle = document.getElementById('page-title');

      if (targetTab) targetTab.classList.remove('hidden');
      if (targetNav) {
        targetNav.classList.remove('text-slate-300', 'hover:bg-slate-800/80', 'hover:text-white');
        targetNav.classList.add('bg-brandGold', 'text-brandNavy', 'font-semibold', 'shadow-md');
      }

      const titleMap = {
        dashboard: 'Overview Dashboard',
        inventory: 'Door Catalog & Showroom Stock',
        frp: 'In-House FRP Door Manufacturing & Batch Costing',
        purchases: 'Multi-Item Vendor Orders, Demand Pooling & Payable Ledger',
        receipts: 'Shop Expenses & Payroll Register',
        pos: 'Point of Sale (Order-to-Buy & Site Delivery)',
        quotes: 'Saved Customer Quotations & Estimates',
        analytics: 'Sales & Procurement Analytics'
      };

      if (pageTitle) pageTitle.innerText = titleMap[tabName] || 'Dashboard';

      if (tabName === 'dashboard') window.updateDashboardMetrics();
      if (tabName === 'inventory') window.renderInventory();
      if (tabName === 'frp') {
        window.updateFrpDoorDropdown();
        window.renderFrpBatches();
      }
      if (tabName === 'purchases') {
        window.renderDemandPooling();
        window.updatePurchaseDropdown();
        window.renderPoDraftItems();
        window.renderPurchases();
      }
      if (tabName === 'receipts') window.renderReceipts();
      if (tabName === 'pos') {
        window.renderPOSCatalog();
        window.renderCart();
        window.toggleAdvancePaymentFields();
      }
      if (tabName === 'quotes') window.renderQuotesTable();
      if (tabName === 'analytics') window.renderAnalyticsCharts();
      window.applyRoleModeUI();
    };

    window.toggleSalaryFields = function() {
      const cat = document.getElementById('rec-category').value;
      const box = document.getElementById('salary-fields-box');
      if (cat === 'Workers Salary') {
        box.classList.remove('hidden');
      } else {
        box.classList.add('hidden');
      }
    };

    // HELPER: Normalize Purchase items array (backwards compatible with single-item POs)
    window.getPurchaseItems = function(p) {
      if (Array.isArray(p.items) && p.items.length > 0) return p.items;
      return [{
        doorId: p.doorId,
        doorTitle: p.doorTitle,
        qty: Number(p.qty) || 1,
        basePrice: Number(p.basePrice) || 0
      }];
    };

    // DASHBOARD & METRICS LOGIC
    window.updateDashboardMetrics = function() {
      const sales = window.appState.sales;
      const purchases = window.appState.purchases;
      const receipts = window.appState.receipts;
      const doors = window.appState.doors;

      const totalSalesRevenue = sales.reduce((sum, s) => sum + (Number(s.grandTotal) || 0), 0);
      const totalPurchasesCost = purchases.reduce((sum, p) => sum + (Number(p.totalPaidWithGST) || 0), 0);
      const totalVendorPayable = purchases.reduce((sum, p) => sum + (Number(p.vendorBalanceDue) || 0), 0);
      const totalShopExpenses = receipts.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);

      let estimatedCostOfGoods = 0;
      sales.forEach(s => {
        (s.items || []).forEach(item => {
          const door = doors.find(d => d.title === item.title || d.id === item.doorId);
          const cost = door ? Number(door.purchasePrice) : item.price * 0.7;
          estimatedCostOfGoods += cost * (item.qty || 1);
        });
      });

      const netProfit = totalSalesRevenue - estimatedCostOfGoods - totalShopExpenses;
      const totalStock = doors.reduce((sum, d) => sum + (Number(d.stock) || 0), 0);

      const demandList = window.getCustomerBackorderSummary();
      const totalBackorderedDoors = demandList.reduce((sum, d) => sum + d.pendingQty, 0);

      const navBadge = document.getElementById('nav-backorder-badge');
      if (navBadge) {
        if (totalBackorderedDoors > 0) {
          navBadge.innerText = totalBackorderedDoors;
          navBadge.classList.remove('hidden');
        } else {
          navBadge.classList.add('hidden');
        }
      }

      // Check 48-Hour Urgent Deliveries
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      const in48Hours = new Date(now);
      in48Hours.setDate(now.getDate() + 2);

      const urgentOrders = sales.filter(s => {
        if (!s.deliveryDate || s.deliveryStage === 'Delivered & Installed') return false;
        const deliv = new Date(s.deliveryDate);
        return deliv <= in48Hours;
      });

      const urgentBanner = document.getElementById('dash-urgent-delivery-banner');
      const urgentText = document.getElementById('dash-urgent-delivery-text');
      if (urgentBanner && urgentText) {
        if (urgentOrders.length > 0) {
          urgentText.innerText = urgentOrders.map(o => `${o.custName} (${o.id} - Due: ${o.deliveryDate})`).join(' | ');
          urgentBanner.classList.remove('hidden');
        } else {
          urgentBanner.classList.add('hidden');
        }
      }

      const demandBanner = document.getElementById('dash-demand-banner');
      const demandBannerText = document.getElementById('dash-demand-banner-text');
      if (demandBanner && demandBannerText) {
        if (totalBackorderedDoors > 0 && !window.appState.isStaffMode) {
          const summaryStr = demandList.map(d => `${d.pendingQty}x ${d.title}`).join(', ');
          demandBannerText.innerText = `Pending Customer Orders: ${summaryStr}. Mix them with buffer doors in one vendor truck order to split transport freight!`;
          demandBanner.classList.remove('hidden');
        } else {
          demandBanner.classList.add('hidden');
        }
      }

      const dSales = document.getElementById('dash-total-sales');
      const dCount = document.getElementById('dash-sales-count');
      const dPur = document.getElementById('dash-total-purchases');
      const dVendorBal = document.getElementById('dash-vendor-payable-summary');
      const dExp = document.getElementById('dash-total-expenses');
      const dNet = document.getElementById('dash-net-margin');
      const dStock = document.getElementById('dash-stock-count');
      const dBackorderCount = document.getElementById('dash-backorder-count');

      if (dSales) dSales.innerText = `₹${totalSalesRevenue.toLocaleString('en-IN')}`;
      if (dCount) dCount.innerText = sales.length;
      if (dPur) dPur.innerText = `₹${totalPurchasesCost.toLocaleString('en-IN')}`;
      if (dVendorBal) dVendorBal.innerText = `Vendor Bal Due: ₹${totalVendorPayable.toLocaleString('en-IN')}`;
      if (dExp) dExp.innerText = `₹${totalShopExpenses.toLocaleString('en-IN')}`;
      if (dNet) dNet.innerText = `₹${netProfit.toLocaleString('en-IN')}`;
      if (dStock) dStock.innerText = `${totalStock} In Hand`;
      if (dBackorderCount) {
        dBackorderCount.innerText = totalBackorderedDoors > 0 
          ? `${totalBackorderedDoors} doors need vendor order`
          : `All customer orders covered`;
      }

      // Composition GST Quarterly Turnover & CMP-08 Tax Helper
      const qtrIndex = Math.floor(now.getMonth() / 3);
      const qtrStartMonth = qtrIndex * 3;
      const qtrEndMonth = qtrStartMonth + 2;
      const curYear = now.getFullYear();

      const qtrSales = sales.filter(s => {
        const d = new Date(s.date);
        return d.getFullYear() === curYear && d.getMonth() >= qtrStartMonth && d.getMonth() <= qtrEndMonth;
      });
      const qtrTurnover = qtrSales.reduce((sum, s) => sum + (Number(s.grandTotal) || 0), 0);
      const compRate = Number(document.getElementById('gst-comp-rate')?.value || 0.01);
      const cmp08Tax = Math.round(qtrTurnover * compRate);

      const absorbedInputGst = purchases.reduce((sum, p) => {
        const items = window.getPurchaseItems(p);
        const base = items.reduce((bSum, it) => bSum + (Number(it.basePrice || 0) * Number(it.qty || 1)), 0);
        return sum + Math.round(base * 0.18);
      }, 0);

      const annualSales = sales.filter(s => new Date(s.date).getFullYear() === curYear)
        .reduce((sum, s) => sum + (Number(s.grandTotal) || 0), 0);
      const limitPct = Math.min(100, ((annualSales / 15000000) * 100)).toFixed(1);

      const qtrEl = document.getElementById('gst-qtr-turnover');
      const cmpEl = document.getElementById('gst-cmp08-payable');
      const absEl = document.getElementById('gst-input-absorbed');
      const limEl = document.getElementById('gst-limit-pct');
      const barEl = document.getElementById('gst-limit-bar');
      const lblEl = document.getElementById('gst-qtr-label');

      if (qtrEl) qtrEl.innerText = `₹${qtrTurnover.toLocaleString('en-IN')}`;
      if (cmpEl) cmpEl.innerText = `₹${cmp08Tax.toLocaleString('en-IN')}`;
      if (absEl) absEl.innerText = `₹${Math.round(absorbedInputGst).toLocaleString('en-IN')}`;
      if (limEl) limEl.innerText = `${limitPct}%`;
      if (barEl) barEl.style.width = `${limitPct}%`;
      if (lblEl) lblEl.innerText = `Q${qtrIndex + 1} (${curYear})`;

      window.renderMaterialBreakdownTable();
      window.renderRecentSalesTable();
    };

    window.renderMaterialBreakdownTable = function() {
      const tbody = document.getElementById('dash-breakdown-tbody');
      if (!tbody) return;
      tbody.innerHTML = '';

      const demandList = window.getCustomerBackorderSummary();
      const materials = ['Steel', 'WPC', 'FRP', 'ABS'];

      materials.forEach(mat => {
        const matDoors = window.appState.doors.filter(d => d.material === mat);
        const matDoorIds = matDoors.map(d => d.id);
        const matDoorTitles = matDoors.map(d => d.title);

        const inHandStock = matDoors.reduce((sum, d) => sum + Number(d.stock || 0), 0);
        const totalVal = matDoors.reduce((sum, d) => sum + (Number(d.stock || 0) * Number(d.sellingPrice || 0)), 0);

        const backorderQty = demandList
          .filter(dm => matDoorIds.includes(dm.doorId) || matDoorTitles.includes(dm.title))
          .reduce((sum, dm) => sum + dm.pendingQty, 0);

        let inTransitQty = 0;
        window.appState.purchases
          .filter(p => p.status !== 'Received at Showroom')
          .forEach(p => {
            window.getPurchaseItems(p).forEach(it => {
              if (matDoorIds.includes(it.doorId) || matDoorTitles.includes(it.doorTitle)) {
                inTransitQty += Number(it.qty || 0);
              }
            });
          });

        tbody.innerHTML += `
          <tr class="hover:bg-slate-50">
            <td class="p-3 font-bold text-brandNavy flex items-center space-x-2">
              <span class="w-2 h-2 rounded-full ${mat === 'FRP' ? 'bg-amber-500' : 'bg-brandGold'}"></span>
              <span>${mat} ${mat === 'FRP' ? '<span class="text-[9px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded font-bold border border-amber-200">In-House</span>' : ''}</span>
            </td>
            <td class="p-3 font-bold text-slate-800">${inHandStock} pcs</td>
            <td class="p-3 ${backorderQty > 0 ? 'text-amber-700 font-bold' : 'text-slate-400'}">${backorderQty} pcs</td>
            <td class="p-3 ${inTransitQty > 0 ? 'text-sky-700 font-bold' : 'text-slate-400'}">${inTransitQty} pcs</td>
            <td class="p-3 font-bold text-brandGold">₹${totalVal.toLocaleString('en-IN')}</td>
          </tr>
        `;
      });
    };

    window.renderRecentSalesTable = function() {
      const tbody = document.getElementById('dash-recent-sales-tbody');
      if (!tbody) return;
      tbody.innerHTML = '';

      const periodFilter = document.getElementById('sales-filter-period')?.value || 'ALL';
      const statusFilter = document.getElementById('sales-filter-status')?.value || 'ALL';
      const deliveryFilter = document.getElementById('sales-filter-delivery')?.value || 'ALL';

      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];

      const startOfWeek = new Date(now);
      startOfWeek.setDate(now.getDate() - startOfWeek.getDay());
      const startOfWeekStr = startOfWeek.toISOString().split('T')[0];

      const currentMonthStr = todayStr.substring(0, 7);
      const currentYearStr = todayStr.substring(0, 4);

      let filteredSales = window.appState.sales.filter(s => {
        const sd = s.date || '';
        if (periodFilter === 'TODAY' && sd !== todayStr) return false;
        if (periodFilter === 'WEEKLY' && (sd < startOfWeekStr || sd > todayStr)) return false;
        if (periodFilter === 'THIS_MONTH' && !sd.startsWith(currentMonthStr)) return false;
        if (periodFilter === 'THIS_YEAR' && !sd.startsWith(currentYearStr)) return false;

        const hasBal = (s.balanceDue || 0) > 0;
        if (statusFilter === 'PAID' && hasBal) return false;
        if (statusFilter === 'DUE' && !hasBal) return false;

        const stage = s.deliveryStage || 'Needs Vendor Order';
        if (deliveryFilter !== 'ALL' && stage !== deliveryFilter) return false;

        return true;
      });

      const recent = filteredSales.slice().reverse();

      if (recent.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="7" class="p-6 text-center text-slate-400 text-xs">
              No customer orders match the selected filters.
            </td>
          </tr>
        `;
        return;
      }

      const stages = ['Needs Vendor Order', 'Ordered from Vendor', 'FRP Fabrication', 'Ready at Showroom', 'Delivered & Installed'];

      recent.forEach(s => {
        const hasBal = (s.balanceDue || 0) > 0;
        const currentStage = s.deliveryStage || 'Needs Vendor Order';
        const statusBadge = hasBal 
          ? `<span class="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-300">BAL DUE</span>`
          : `<span class="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-300">PAID FULL</span>`;

        const stageColor = currentStage === 'Needs Vendor Order' ? 'bg-amber-50 border-amber-300 text-amber-900' :
                           currentStage === 'Ordered from Vendor' ? 'bg-sky-50 border-sky-300 text-sky-900' :
                           currentStage === 'Delivered & Installed' ? 'bg-emerald-50 border-emerald-300 text-emerald-900' :
                           'bg-slate-50 border-slate-200 text-brandNavy';

        const stageOptions = stages.map(st => `<option value="${st}" ${st === currentStage ? 'selected' : ''}>${st}</option>`).join('');
        const itemsSummary = (s.items || []).map(i => `${i.qty}x ${i.title}`).join(', ');
        const saleDocId = s.fbId || s.id;

        tbody.innerHTML += `
          <tr class="hover:bg-slate-50">
            <td class="p-3 font-mono text-brandNavy font-bold">
              ${escHtml(s.id)}
              ${s.deliveryDate ? `<span class="block font-sans text-[10px] text-rose-600 font-semibold">Due: ${escHtml(s.deliveryDate)}</span>` : `<span class="block font-sans text-[10px] text-slate-400 font-normal">${escHtml(s.date || '')}</span>`}
            </td>
            <td class="p-3 font-semibold text-slate-800">
              ${escHtml(s.custName)} <span class="text-[10px] text-slate-400 font-normal">(${escHtml(s.custPhone)})</span>
              <span class="block text-[10px] text-brandGold font-semibold truncate max-w-[210px]" title="${escHtml(itemsSummary)}">${escHtml(itemsSummary)}</span>
              ${s.siteAddress ? `<span class="block text-[10px] text-slate-500 font-normal truncate max-w-[210px]"><i class="fa-solid fa-location-dot text-slate-400 mr-1"></i>${escHtml(s.siteAddress)}</span>` : ''}
            </td>
            <td class="p-3">
              <select onchange="updateOrderDeliveryStage('${jsArg(saleDocId)}', this.value)" class="border text-[11px] font-bold rounded-lg px-2 py-1 focus:outline-none ${stageColor}">
                ${stageOptions}
              </select>
              ${s.carpenter ? `<span class="block text-[10px] text-slate-500 mt-0.5"><i class="fa-solid fa-hammer mr-1 text-slate-400"></i>${escHtml(s.carpenter)}</span>` : ''}
            </td>
            <td class="p-3 font-bold text-brandGold">₹${(Number(s.grandTotal) || 0).toLocaleString('en-IN')}</td>
            <td class="p-3 text-xs">
              <span class="text-emerald-700 font-semibold">Adv: ₹${(Number(s.advancePaid) || 0).toLocaleString('en-IN')}</span>
              ${hasBal ? `<span class="block text-amber-700 font-bold">Due: ₹${(Number(s.balanceDue) || 0).toLocaleString('en-IN')}</span>` : ''}
            </td>
            <td class="p-3">${statusBadge}</td>
            <td class="p-3 text-right space-x-1 whitespace-nowrap">
              ${hasBal ? `<button onclick="collectDeliveryBalance('${jsArg(saleDocId)}')" class="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded" title="Collect Remaining Balance"><i class="fa-solid fa-hand-holding-dollar"></i></button>` : ''}
              <button onclick="shareSaleWhatsApp('${jsArg(s.id)}')" class="px-2 py-1 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-[10px] rounded" title="Send Receipt on WhatsApp"><i class="fa-brands fa-whatsapp"></i></button>
              <button onclick="viewDeliveryChallan('${jsArg(s.id)}')" class="px-2 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-[10px] rounded" title="Print Price-Free Delivery Challan for Driver"><i class="fa-solid fa-truck"></i></button>
              <button onclick="viewInvoice('${jsArg(s.id)}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-brandNavy font-bold text-[10px] rounded"><i class="fa-solid fa-print mr-1"></i>Bill</button>
            </td>
          </tr>
        `;
      });
    };

    window.collectDeliveryBalance = async function(saleId) {
      const sale = window.appState.sales.find(s => s.id === saleId || s.fbId === saleId);
      if (!sale || (sale.balanceDue || 0) <= 0) return;

      if (!confirm(`Confirm receiving remaining delivery balance of ₹${Number(sale.balanceDue).toLocaleString('en-IN')} from ${sale.custName}?`)) return;

      sale.advancePaid = sale.grandTotal;
      sale.balanceDue = 0;
      sale.payType = 'Full';
      sale.deliveryStage = 'Delivered & Installed';

      if (isCloud && db) {
        await db.collection('sales').doc(sale.fbId || sale.id).update({
          advancePaid: sale.grandTotal,
          balanceDue: 0,
          payType: 'Full',
          deliveryStage: 'Delivered & Installed'
        });
      } else {
        window.persistLocal();
        window.updateDashboardMetrics();
      }
      alert('Remaining balance collected! Order marked as PAID FULL.');
    };

    window.updateOrderDeliveryStage = async function(saleId, newStage) {
      const sale = window.appState.sales.find(s => s.id === saleId || s.fbId === saleId);
      if (!sale) return;
      sale.deliveryStage = newStage;

      if (isCloud && db) {
        await db.collection('sales').doc(sale.fbId || sale.id).update({ deliveryStage: newStage });
      } else {
        window.persistLocal();
        window.updateDashboardMetrics();
      }
    };

    // MULTI-ITEM VENDOR PURCHASES, DEMAND POOLING & ACCOUNTS PAYABLE LEDGER
    window.renderDemandPooling = function() {
      const grid = document.getElementById('demand-pool-grid');
      const badge = document.getElementById('demand-pool-badge');
      if (!grid || !badge) return;

      const demandList = window.getCustomerBackorderSummary();
      const totalDoors = demandList.reduce((sum, d) => sum + d.pendingQty, 0);
      badge.innerText = `${totalDoors} Pending Customer Doors`;

      if (demandList.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full bg-slate-50 border border-dashed border-slate-200 rounded-xl p-4 text-center text-xs text-slate-500">
            No pending customer backorders right now. When customers book out-of-stock doors, they will group here so you can mix multiple models into one vendor truck!
          </div>
        `;
        return;
      }

      grid.innerHTML = '';
      demandList.forEach(dm => {
        const recommendedBulkQty = Math.max(4, dm.pendingQty + 2);
        const extraBuffer = recommendedBulkQty - dm.pendingQty;

        grid.innerHTML += `
          <div class="bg-amber-50/70 border border-amber-300 rounded-xl p-3.5 flex flex-col justify-between space-y-2.5">
            <div>
              <div class="flex justify-between items-start gap-2">
                <h4 class="font-bold text-xs text-brandNavy">${escHtml(dm.title)}</h4>
                <span class="bg-amber-500 text-white font-black text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap">${dm.pendingQty} Sold</span>
              </div>
              <p class="text-[10px] text-slate-600 mt-1"><b>Waiting:</b> ${escHtml(dm.customers.join(', '))}</p>
              <p class="text-[10px] text-emerald-700 font-semibold mt-1">
                <i class="fa-solid fa-truck-fast mr-1"></i>Suggested Truck Qty: <b>${recommendedBulkQty} doors</b> (${dm.pendingQty} sold + ${extraBuffer} buffer)
              </p>
            </div>
            <button onclick="addDemandModelToPoDraft('${jsArg(dm.doorId || '')}', '${jsArg(dm.title)}', ${recommendedBulkQty})" class="w-full bg-brandNavy hover:bg-slate-800 text-white font-bold py-1.5 rounded-lg text-[11px] transition-all">
              <i class="fa-solid fa-plus text-brandGold mr-1"></i>Add ${recommendedBulkQty} Doors to Truck PO
            </button>
          </div>
        `;
      });
    };

    window.addDemandModelToPoDraft = function(doorId, doorTitle, suggestedQty) {
      const door = window.appState.doors.find(d => d.id === doorId || d.title === doorTitle);
      if (!door) return;
      const estBase = Math.round((Number(door.purchasePrice) || 4000) / 1.18);

      const existing = poDraftItems.find(it => it.doorId === door.id);
      if (existing) {
        existing.qty += suggestedQty;
      } else {
        poDraftItems.push({
          doorId: door.id,
          doorTitle: door.title,
          qty: suggestedQty,
          basePrice: estBase
        });
      }
      window.renderPoDraftItems();
    };

    window.onPoDoorSelectChange = function() {
      const doorId = document.getElementById('pur-door-select').value;
      const door = window.appState.doors.find(d => d.id === doorId);
      if (door) {
        document.getElementById('pur-base-price').value = Math.round((Number(door.purchasePrice) || 4000) / 1.18);
      }
    };

    window.addPoDraftItem = function() {
      const doorId = document.getElementById('pur-door-select').value;
      const door = window.appState.doors.find(d => d.id === doorId);
      if (!door) {
        alert('Please select a door model first.');
        return;
      }
      const qty = Math.max(1, Number(document.getElementById('pur-qty').value) || 1);
      const basePrice = Number(document.getElementById('pur-base-price').value) || 0;

      const existing = poDraftItems.find(it => it.doorId === door.id);
      if (existing) {
        existing.qty += qty;
        existing.basePrice = basePrice;
      } else {
        poDraftItems.push({
          doorId: door.id,
          doorTitle: door.title,
          qty,
          basePrice
        });
      }
      window.renderPoDraftItems();
    };

    window.removePoDraftItem = function(idx) {
      poDraftItems.splice(idx, 1);
      window.renderPoDraftItems();
    };

    window.clearPoDraftItems = function() {
      poDraftItems = [];
      window.renderPoDraftItems();
    };

    window.renderPoDraftItems = function() {
      const container = document.getElementById('po-draft-items-list');
      if (!container) return;

      if (poDraftItems.length === 0) {
        container.innerHTML = `<p class="text-[11px] text-slate-400 text-center py-3">No doors added to this truck PO yet. Select a door above or click "Add to Truck PO" from the queue.</p>`;
      } else {
        container.innerHTML = '';
        poDraftItems.forEach((it, idx) => {
          container.innerHTML += `
            <div class="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 flex items-center justify-between text-xs">
              <div class="min-w-0 pr-2">
                <span class="font-bold text-brandNavy block truncate">${escHtml(it.doorTitle)}</span>
                <span class="text-[10px] text-slate-500">${it.qty} pcs × ₹${it.basePrice.toLocaleString('en-IN')} base</span>
              </div>
              <div class="flex items-center space-x-2">
                <span class="font-bold text-brandGold">₹${(it.qty * it.basePrice).toLocaleString('en-IN')}</span>
                <button type="button" onclick="removePoDraftItem(${idx})" class="text-rose-500 hover:text-rose-700 text-xs"><i class="fa-solid fa-xmark"></i></button>
              </div>
            </div>
          `;
        });
      }
      window.calculateGSTCost();
    };

    window.calculateGSTCost = function() {
      const totalQty = poDraftItems.reduce((sum, it) => sum + Number(it.qty || 0), 0);
      const subtotal = poDraftItems.reduce((sum, it) => sum + (Number(it.basePrice || 0) * Number(it.qty || 0)), 0);
      const freight = Number(document.getElementById('pur-transport-cost')?.value) || 0;
      const gstAmount = subtotal * 0.18;
      const totalLandedCost = subtotal + gstAmount + freight;

      const vendorAdv = Number(document.getElementById('pur-vendor-advance')?.value) || 0;
      const vendorDue = Math.max(0, totalLandedCost - vendorAdv);

      document.getElementById('pur-calc-total-qty').innerText = totalQty;
      document.getElementById('pur-calc-subtotal').innerText = `₹${subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      document.getElementById('pur-calc-gst').innerText = `+ ₹${gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      document.getElementById('pur-calc-freight').innerText = `+ ₹${freight.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      document.getElementById('pur-calc-total').innerText = `₹${totalLandedCost.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      document.getElementById('pur-calc-vendor-due').innerText = `₹${vendorDue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    window.updatePurchaseDropdown = function() {
      const select = document.getElementById('pur-door-select');
      if (!select) return;
      select.innerHTML = '<option value="">-- Select Product to Add --</option>';
      window.appState.doors.forEach(d => {
        select.innerHTML += `<option value="${escHtml(d.id)}">${escHtml(d.title)} (${escHtml(d.material)} - ${escHtml(d.style)})</option>`;
      });
    };

    // Receive multi-item vendor shipment: proportionally split freight across all doors, fulfill waiting customer orders, put extras into stock.
    // Returns a map of doorId -> units actually added to showroom stock (for stock reversal on delete).
    window.receiveVendorOrderIntoStock = async function(purchase) {
      const items = window.getPurchaseItems(purchase);
      const totalUnitsInTruck = Math.max(1, items.reduce((sum, it) => sum + Number(it.qty || 0), 0));
      const freightPerDoor = (Number(purchase.transportCost) || 0) / totalUnitsInTruck;
      const addedToStockByDoor = {};

      for (const poItem of items) {
        const door = window.appState.doors.find(d => d.id === poItem.doorId || d.title === poItem.doorTitle);
        if (!door) continue;

        let remainingUnits = Number(poItem.qty) || 0;
        const unitLandedCost = Math.round((Number(poItem.basePrice || 0) * 1.18) + freightPerDoor);

        const affectedSales = [];
        for (const sale of window.appState.sales) {
          if (remainingUnits <= 0) break;
          if (sale.deliveryStage === 'Needs Vendor Order' || sale.deliveryStage === 'Ordered from Vendor') {
            let orderHasRemainingBackorder = false;
            for (const sItem of (sale.items || [])) {
              if (sItem.doorId === door.id || sItem.title === door.title) {
                const need = sItem.backorderQty !== undefined
                  ? Number(sItem.backorderQty)
                  : Math.max(0, Number(sItem.qty || 0) - Number(sItem.fromStock || 0));
                if (need > 0 && remainingUnits > 0) {
                  const allocated = Math.min(need, remainingUnits);
                  sItem.backorderQty = need - allocated;
                  remainingUnits -= allocated;
                }
                if ((sItem.backorderQty || 0) > 0) orderHasRemainingBackorder = true;
              } else if ((sItem.backorderQty || 0) > 0) {
                orderHasRemainingBackorder = true;
              }
            }
            if (!orderHasRemainingBackorder && (sale.items || []).some(i => i.doorId === door.id || i.title === door.title)) {
              sale.deliveryStage = 'Ready at Showroom';
            }
            affectedSales.push(sale);
          }
        }

        // Persist updated backorder quantities & stage for every touched sale (cloud + local)
        for (const sale of affectedSales) {
          if (isCloud && db) {
            await db.collection('sales').doc(sale.fbId || sale.id).update({
              items: sale.items,
              deliveryStage: sale.deliveryStage
            });
          }
        }

        const newShowroomStock = Number(door.stock || 0) + remainingUnits;
        door.stock = newShowroomStock;
        door.purchasePrice = unitLandedCost;
        addedToStockByDoor[door.id] = remainingUnits;

        if (isCloud && db) {
          await db.collection('doors').doc(cloudDocId(door)).update({
            stock: newShowroomStock,
            purchasePrice: unitLandedCost
          });
        }
      }
      return addedToStockByDoor;
    };

    window.handleSavePurchase = async function(e) {
      e.preventDefault();
      if (poDraftItems.length === 0) {
        alert('Please add at least one door model to the Vendor Purchase Order list.');
        return;
      }

      const subtotal = poDraftItems.reduce((sum, it) => sum + (Number(it.basePrice || 0) * Number(it.qty || 0)), 0);
      const transportCost = Number(document.getElementById('pur-transport-cost').value) || 0;
      const totalPaidWithGST = Math.round((subtotal * 1.18) + transportCost);
      const vendorAdvancePaid = Number(document.getElementById('pur-vendor-advance').value) || 0;
      const vendorBalanceDue = Math.max(0, totalPaidWithGST - vendorAdvancePaid);
      const status = document.getElementById('pur-status').value;

      const purchaseData = {
        vendor: document.getElementById('pur-vendor').value.trim(),
        invoiceNo: document.getElementById('pur-invoice-no').value.trim(),
        transport: document.getElementById('pur-transport').value.trim() || 'Standard Transport',
        items: JSON.parse(JSON.stringify(poDraftItems)),
        transportCost,
        totalPaidWithGST,
        vendorAdvancePaid,
        vendorBalanceDue,
        status,
        date: new Date().toISOString().split('T')[0]
      };

      const orderedDoorIds = poDraftItems.map(i => i.doorId);
      const orderedDoorTitles = poDraftItems.map(i => i.doorTitle);

      let stockAddedToStock = null;
      if (status !== 'Received at Showroom') {
        for (const sale of window.appState.sales) {
          if (sale.deliveryStage === 'Needs Vendor Order') {
            const matches = (sale.items || []).some(i => orderedDoorIds.includes(i.doorId) || orderedDoorTitles.includes(i.title));
            if (matches) {
              sale.deliveryStage = 'Ordered from Vendor';
              if (isCloud && db) {
                await db.collection('sales').doc(sale.fbId || sale.id).update({ deliveryStage: 'Ordered from Vendor' });
              }
            }
          }
        }
      } else {
        stockAddedToStock = await window.receiveVendorOrderIntoStock(purchaseData);
        purchaseData.stockReceived = true;
        purchaseData.stockAddedToStock = stockAddedToStock || {};
      }

      if (isCloud && db) {
        await db.collection('purchases').add(purchaseData);
      } else {
        window.appState.purchases.push({ id: 'p_' + Date.now(), ...purchaseData });
        window.persistLocal();
        window.renderPurchases();
        window.renderDemandPooling();
        window.renderInventory();
      }

      poDraftItems = [];
      document.getElementById('purchase-form').reset();
      document.getElementById('pur-qty').value = 3;
      document.getElementById('pur-transport-cost').value = 2400;
      document.getElementById('pur-vendor-advance').value = 0;
      window.renderPoDraftItems();
      window.updateDashboardMetrics();
      alert(status === 'Received at Showroom' 
        ? 'Multi-item truck shipment received! Customer backorders allocated and extra doors added to showroom inventory.' 
        : `Multi-Item Vendor PO (${purchaseData.invoiceNo}) saved!`);
    };

    window.settleVendorBalance = async function(purchaseId) {
      const p = window.appState.purchases.find(x => x.id === purchaseId || x.fbId === purchaseId);
      if (!p || (p.vendorBalanceDue || 0) <= 0) return;

      if (!confirm(`Confirm paying remaining factory balance of ₹${p.vendorBalanceDue.toLocaleString('en-IN')} to ${p.vendor} (${p.invoiceNo})?`)) return;

      p.vendorAdvancePaid = p.totalPaidWithGST;
      p.vendorBalanceDue = 0;

      if (isCloud && db) {
        await db.collection('purchases').doc(cloudDocId(p)).update({
          vendorAdvancePaid: p.totalPaidWithGST,
          vendorBalanceDue: 0
        });
      } else {
        window.persistLocal();
        window.renderPurchases();
        window.updateDashboardMetrics();
      }
      alert('Vendor factory balance marked as Settled!');
    };

    window.updateVendorPurchaseStatus = async function(purchaseId, newStatus) {
      const purchase = window.appState.purchases.find(p => p.id === purchaseId || p.fbId === purchaseId);
      if (!purchase || purchase.status === newStatus) return;

      const wasReceived = purchase.status === 'Received at Showroom' || purchase.stockReceived === true;
      purchase.status = newStatus;

      if (!wasReceived && newStatus === 'Received at Showroom') {
        const added = await window.receiveVendorOrderIntoStock(purchase);
        purchase.stockReceived = true;
        purchase.stockAddedToStock = added || {};
        alert(`Shipment ${purchase.invoiceNo} marked as Received! Waiting customer orders updated to "Ready at Showroom" and extra units added to inventory.`);
      }

      if (isCloud && db) {
        const updatePayload = { status: newStatus };
        if (purchase.stockReceived) {
          updatePayload.stockReceived = true;
          updatePayload.stockAddedToStock = purchase.stockAddedToStock || {};
        }
        await db.collection('purchases').doc(cloudDocId(purchase)).update(updatePayload);
      } else {
        window.persistLocal();
        window.renderPurchases();
        window.renderDemandPooling();
        window.renderInventory();
        window.updateDashboardMetrics();
      }
    };

    window.renderPurchases = function() {
      const tbody = document.getElementById('purchases-tbody');
      if (!tbody) return;
      tbody.innerHTML = '';

      const statusFilter = document.getElementById('pur-filter-status')?.value || 'ALL';
      const filtered = window.appState.purchases.filter(p => {
        const st = p.status || 'Received at Showroom';
        return statusFilter === 'ALL' || st === statusFilter;
      });

      document.getElementById('purchase-count-badge').innerText = `${filtered.length} POs`;

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-6 text-center text-slate-400 text-xs">No vendor purchase orders found.</td></tr>`;
        return;
      }

      const poStatuses = ['PO Placed', 'In Transit', 'Received at Showroom'];

      filtered.slice().reverse().forEach(p => {
        const currentStatus = p.status || 'Received at Showroom';
        const freight = Number(p.transportCost) || 0;
        const items = window.getPurchaseItems(p);
        const manifestHtml = items.map(it => `<span class="block text-[11px] font-semibold text-slate-800">• ${Number(it.qty || 0)}x ${escHtml(it.doorTitle)}</span>`).join('');
        const vendorDue = Number(p.vendorBalanceDue) || 0;

        const statusStyle = currentStatus === 'PO Placed' ? 'bg-amber-50 border-amber-300 text-amber-800' :
                            currentStatus === 'In Transit' ? 'bg-sky-50 border-sky-300 text-sky-800' :
                            'bg-emerald-50 border-emerald-300 text-emerald-800';

        const statusOpts = poStatuses.map(st => `<option value="${st}" ${st === currentStatus ? 'selected' : ''}>${st}</option>`).join('');

        tbody.innerHTML += `
          <tr class="hover:bg-slate-50">
            <td class="p-3 font-semibold text-brandNavy">
              ${escHtml(p.invoiceNo)}
              <span class="block text-[10px] text-slate-500 font-normal">${escHtml(p.vendor)} • ${escHtml(p.date || '')}</span>
              <span class="block text-[10px] text-sky-700 font-semibold">${escHtml(p.transport || 'Transport')} (Freight: ₹${freight.toLocaleString('en-IN')})</span>
            </td>
            <td class="p-3">${manifestHtml}</td>
            <td class="p-3">
              <span class="font-bold text-brandNavy block">₹${(Number(p.totalPaidWithGST) || 0).toLocaleString('en-IN')}</span>
              ${vendorDue > 0 
                ? `<span class="text-[10px] text-rose-600 font-bold block">Factory Due: ₹${vendorDue.toLocaleString('en-IN')}</span>` 
                : `<span class="text-[10px] text-emerald-600 font-bold block">Factory Paid Full</span>`}
            </td>
            <td class="p-3">
              <select onchange="updateVendorPurchaseStatus('${jsArg(p.id)}', this.value)" class="border text-[11px] font-bold rounded-lg px-2 py-1 focus:outline-none ${statusStyle}">
                ${statusOpts}
              </select>
            </td>
            <td class="p-3 text-right space-x-1 whitespace-nowrap">
              ${vendorDue > 0 ? `<button onclick="settleVendorBalance('${jsArg(p.id)}')" class="px-2 py-1 bg-brandGold hover:bg-brandGoldHover text-white font-bold text-[10px] rounded" title="Mark Factory Balance Paid">Settle Due</button>` : ''}
              <button onclick="deletePurchase('${jsArg(p.id)}')" class="text-rose-600 hover:text-rose-700 text-xs p-1"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      });
    };

    window.deletePurchase = async function(id) {
      const purchase = window.appState.purchases.find(p => p.id === id || p.fbId === id);
      const wasReceived = purchase && (purchase.status === 'Received at Showroom' || purchase.stockReceived === true);
      const stockNote = wasReceived ? ' NOTE: this PO already added units to showroom stock, which will be deducted.' : '';
      if (!confirm(`Delete this vendor purchase record?${stockNote}`)) return;

      // Reverse showroom stock that this received PO added (per-door breakdown stored on the PO)
      if (wasReceived && purchase) {
        const addedMap = purchase.stockAddedToStock || {};
        const legacyScalar = Number(purchase.stockAddedToStock) || 0;
        for (const door of window.appState.doors) {
          let toRemove = addedMap[door.id] || 0;
          if (toRemove === 0 && legacyScalar > 0) {
            const matches = window.getPurchaseItems(purchase).some(it => it.doorId === door.id || it.doorTitle === door.title);
            if (matches) toRemove = Math.round(legacyScalar / Math.max(1, window.getPurchaseItems(purchase).length));
          }
          if (toRemove > 0) {
            door.stock = Math.max(0, Number(door.stock || 0) - toRemove);
            if (isCloud && db) {
              await db.collection('doors').doc(cloudDocId(door)).update({ stock: door.stock });
            }
          }
        }
      }

      if (isCloud && db) {
        await db.collection('purchases').doc(cloudDocId(purchase) || id).delete();
      } else {
        window.appState.purchases = window.appState.purchases.filter(p => p.id !== id);
        window.persistLocal();
        window.renderPurchases();
        window.updateDashboardMetrics();
        window.renderInventory();
      }
    };

    // IN-HOUSE FRP MANUFACTURING BATCH LOGIC
    window.updateFrpDoorDropdown = function() {
      const select = document.getElementById('frp-door-select');
      if (!select) return;
      select.innerHTML = '<option value="">-- Select FRP Door --</option>';
      const frpDoors = window.appState.doors.filter(d => d.material === 'FRP' || d.source === 'In-House FRP Unit');
      frpDoors.forEach(d => {
        select.innerHTML += `<option value="${escHtml(d.id)}">${escHtml(d.title)} (${escHtml(d.style)})</option>`;
      });
    };

    window.calculateFrpBatchCost = function() {
      const qty = Math.max(1, Number(document.getElementById('frp-qty')?.value) || 1);
      const resin = Number(document.getElementById('frp-resin-cost')?.value) || 0;
      const core = Number(document.getElementById('frp-core-cost')?.value) || 0;
      const hardware = Number(document.getElementById('frp-hardware-cost')?.value) || 0;
      const labor = Number(document.getElementById('frp-labor-cost')?.value) || 0;

      const totalCost = resin + core + hardware + labor;
      const unitCost = Math.round(totalCost / qty);

      document.getElementById('frp-calc-total').innerText = `₹${totalCost.toLocaleString('en-IN')}`;
      document.getElementById('frp-calc-unit').innerText = `₹${unitCost.toLocaleString('en-IN')}`;
    };

    window.handleSaveFrpBatch = async function(e) {
      e.preventDefault();
      const doorId = document.getElementById('frp-door-select').value;
      const door = window.appState.doors.find(d => d.id === doorId || d.fbId === doorId);
      if (!door) {
        alert('Please select an FRP door model.');
        return;
      }

      const qty = Number(document.getElementById('frp-qty').value) || 1;
      const resinCost = Number(document.getElementById('frp-resin-cost').value) || 0;
      const coreCost = Number(document.getElementById('frp-core-cost').value) || 0;
      const hardwareCost = Number(document.getElementById('frp-hardware-cost').value) || 0;
      const laborCost = Number(document.getElementById('frp-labor-cost').value) || 0;
      const totalCost = resinCost + coreCost + hardwareCost + laborCost;
      const unitCost = Math.round(totalCost / qty);

      const batchData = {
        batchCode: document.getElementById('frp-batch-code').value.trim(),
        doorId: door.id,
        doorTitle: door.title,
        qty,
        resinCost,
        coreCost,
        hardwareCost,
        laborCost,
        totalCost,
        unitCost,
        date: new Date().toISOString().split('T')[0]
      };

      const newStock = Number(door.stock) + qty;

      if (isCloud && db) {
        await db.collection('frpBatches').add(batchData);
        await db.collection('doors').doc(cloudDocId(door)).update({ stock: newStock, purchasePrice: unitCost });
      } else {
        window.appState.frpBatches.push({ id: 'fb_' + Date.now(), ...batchData });
        door.stock = newStock;
        door.purchasePrice = unitCost;
        window.persistLocal();
        window.renderFrpBatches();
        window.renderInventory();
      }

      document.getElementById('frp-batch-form').reset();
      window.calculateFrpBatchCost();
      window.updateDashboardMetrics();
      alert(`FRP Batch logged! Added ${qty} units to ${door.title} at ₹${unitCost}/unit cost.`);
    };

    window.renderFrpBatches = function() {
      const tbody = document.getElementById('frp-batches-tbody');
      if (!tbody) return;
      tbody.innerHTML = '';
      const batches = window.appState.frpBatches;
      document.getElementById('frp-batch-count-badge').innerText = `${batches.length} Batches`;

      batches.slice().reverse().forEach(b => {
        tbody.innerHTML += `
          <tr class="hover:bg-slate-50">
            <td class="p-3 font-bold text-brandNavy">${escHtml(b.batchCode)} <span class="block text-[10px] text-slate-400 font-normal">${escHtml(b.date || '')}</span></td>
            <td class="p-3">${escHtml(b.doorTitle)}</td>
            <td class="p-3 font-bold text-emerald-700">+${Number(b.qty || 0)} pcs</td>
            <td class="p-3">₹${(Number(b.totalCost) || 0).toLocaleString('en-IN')}</td>
            <td class="p-3 font-bold text-brandGold">₹${(Number(b.unitCost) || 0).toLocaleString('en-IN')} / unit</td>
            <td class="p-3 text-right">
              <button onclick="deleteFrpBatch('${jsArg(b.id)}')" class="text-rose-600 hover:text-rose-700 text-xs p-1"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      });
    };

    window.deleteFrpBatch = async function(id) {
      const batch = window.appState.frpBatches.find(b => b.id === id || b.fbId === id);
      const qty = Number(batch?.qty) || 0;
      const note = qty > 0 ? ` NOTE: this will deduct ${qty} units from showroom stock.` : '';
      if (!confirm(`Delete this FRP production batch record?${note}`)) return;

      if (qty > 0 && batch.doorId) {
        const door = window.appState.doors.find(d => d.id === batch.doorId || d.fbId === batch.doorId);
        if (door) {
          door.stock = Math.max(0, Number(door.stock || 0) - qty);
          if (isCloud && db) {
            await db.collection('doors').doc(cloudDocId(door)).update({ stock: door.stock });
          }
        }
      }

      if (isCloud && db) {
        await db.collection('frpBatches').doc(cloudDocId(batch) || id).delete();
      } else {
        window.appState.frpBatches = window.appState.frpBatches.filter(b => b.id !== id && b.fbId !== id);
        window.persistLocal();
        window.renderFrpBatches();
        window.renderInventory();
      }
    };

    // INVENTORY TAB LOGIC
    window.renderInventory = function() {
      const grid = document.getElementById('inventory-grid');
      if (!grid) return;
      const search = document.getElementById('inv-search').value.toLowerCase();
      const matFilter = document.getElementById('inv-filter-material').value;
      const styleFilter = document.getElementById('inv-filter-style').value;
      const isStaff = window.appState.isStaffMode;

      grid.innerHTML = '';

      const filtered = window.appState.doors.filter(d => {
        const matchesSearch = d.title.toLowerCase().includes(search);
        const matchesMat = matFilter === 'ALL' || d.material === matFilter;
        const matchesStyle = styleFilter === 'ALL' || d.style === styleFilter;
        return matchesSearch && matchesMat && matchesStyle;
      });

      filtered.forEach(d => {
        const hasStock = Number(d.stock) > 0;
        const marginPct = (() => { const sp = Number(d.sellingPrice) || 0, pp = Number(d.purchasePrice) || 0; return sp > 0 ? Math.round(((sp - pp) / sp) * 100) : 0; })();
        const years = d.warrantyYears || 0;

        grid.innerHTML += `
          <div class="bg-white border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-all shadow-sm">
            <div class="h-32 relative overflow-hidden flex items-center justify-center">
              ${d.image ? `<img src="${escHtml(d.image)}" alt="${escHtml(d.title)}" class="w-full h-full object-contain">` : `<div class="text-slate-400 text-3xl"><i class="fa-solid fa-door-open"></i></div>`}
              <div class="absolute top-2 left-2 flex gap-1">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-brandNavy text-white shadow-sm">${escHtml(d.material)}</span>
                <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-brandLightGold text-brandGold border border-brandGold/30 shadow-sm">${escHtml(d.style)}</span>
              </div>
              ${years > 0 ? `<div class="absolute top-2 right-2 bg-amber-500 text-white font-bold text-[9px] px-2 py-0.5 rounded-full shadow-sm"><i class="fa-solid fa-shield-halved mr-1"></i>${years}Y Warranty</div>` : ''}
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h4 class="font-bold text-brandNavy text-sm mb-1 line-clamp-1">${escHtml(d.title)}</h4>
                <p class="text-[11px] text-slate-500 flex items-center space-x-1">
                  <i class="fa-solid fa-industry text-[10px]"></i>
                  <span>${escHtml(d.source)}</span>
                </p>
                ${d.warrantyCoverage ? `<p class="text-[10px] text-slate-400 mt-1 line-clamp-1"><i class="fa-solid fa-check text-emerald-500 mr-1"></i>${escHtml(d.warrantyCoverage)}</p>` : ''}
              </div>

              <div class="space-y-2 pt-2 border-t border-slate-100">
                <div class="flex justify-between items-center text-xs">
                  <span class="text-slate-500">Availability:</span>
                  <span class="font-bold text-xs px-2 py-0.5 rounded ${hasStock ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">
                    ${hasStock ? `${Number(d.stock)} In Showroom` : 'Order-on-Demand'}
                  </span>
                </div>
                <div class="flex justify-between items-center text-xs">
                  <span class="text-slate-500">${isStaff ? 'Selling Price:' : 'Est. Landed / Sell:'}</span>
                  <span class="font-semibold text-slate-700">${isStaff ? '' : `₹${Number(d.purchasePrice) || 0} / `}<span class="text-brandGold font-bold">₹${Number(d.sellingPrice) || 0}</span></span>
                </div>
                ${isStaff ? '' : `
                <div class="flex justify-between items-center text-[11px] text-slate-400">
                  <span>Profit Margin:</span>
                  <span class="font-bold text-emerald-600">${marginPct}% margin</span>
                </div>
                <div class="flex space-x-2 pt-1">
                  <button onclick="openEditDoorModal('${jsArg(d.id)}')" class="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs py-1.5 rounded-lg transition-colors">Edit</button>
                  <button onclick="deleteDoorItem('${jsArg(d.id)}')" class="px-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs py-1.5 rounded-lg transition-colors"><i class="fa-solid fa-trash"></i></button>
                </div>
                `}
              </div>
            </div>
          </div>
        `;
      });
    };

    window.openAddDoorModal = function() {
      document.getElementById('door-edit-id').value = '';
      document.getElementById('door-form').reset();
      document.getElementById('door-img-data').value = '';
      document.getElementById('door-img-preview-box').classList.add('hidden');
      document.getElementById('door-stock').value = 0;
      document.getElementById('door-warranty-years').value = 5;
      document.getElementById('door-warranty-coverage').value = '';
      document.getElementById('door-modal-title').innerText = 'Add Door Model to Catalog';
      document.getElementById('modal-add-door').classList.remove('hidden');
    };

    window.openEditDoorModal = function(id) {
      const door = window.appState.doors.find(d => d.id === id || d.fbId === id);
      if (!door) return;
      document.getElementById('door-edit-id').value = door.id;
      document.getElementById('door-title').value = door.title;
      document.getElementById('door-material').value = door.material;
      document.getElementById('door-style').value = door.style;
      document.getElementById('door-source').value = door.source;
      document.getElementById('door-stock').value = door.stock;
      document.getElementById('door-purchase-price').value = door.purchasePrice;
      document.getElementById('door-selling-price').value = door.sellingPrice;
      document.getElementById('door-warranty-years').value = door.warrantyYears || 0;
      document.getElementById('door-warranty-coverage').value = door.warrantyCoverage || '';

      if (door.image) {
        document.getElementById('door-img-data').value = door.image;
        document.getElementById('door-img-url').value = door.image;
        document.getElementById('door-img-preview').src = door.image;
        document.getElementById('door-img-preview-box').classList.remove('hidden');
      } else {
        document.getElementById('door-img-data').value = '';
        document.getElementById('door-img-url').value = '';
        document.getElementById('door-img-preview-box').classList.add('hidden');
      }
      
      document.getElementById('door-modal-title').innerText = 'Edit Door Details';
      document.getElementById('modal-add-door').classList.remove('hidden');
    };

    window.handleSaveDoor = async function(e) {
      e.preventDefault();
      const editId = document.getElementById('door-edit-id').value;
      const doorData = {
        title: document.getElementById('door-title').value,
        material: document.getElementById('door-material').value,
        style: document.getElementById('door-style').value,
        source: document.getElementById('door-source').value,
        stock: Number(document.getElementById('door-stock').value),
        purchasePrice: Number(document.getElementById('door-purchase-price').value),
        sellingPrice: Number(document.getElementById('door-selling-price').value),
        warrantyYears: Number(document.getElementById('door-warranty-years').value) || 0,
        warrantyCoverage: document.getElementById('door-warranty-coverage').value.trim(),
        image: document.getElementById('door-img-data').value || document.getElementById('door-img-url').value.trim()
      };

      if (isCloud && db) {
        if (editId) {
          const existingDoor = window.appState.doors.find(d => d.id === editId || d.fbId === editId);
          await db.collection('doors').doc(cloudDocId(existingDoor) || editId).update(doorData);
        } else {
          await db.collection('doors').add(doorData);
        }
      } else {
        if (editId) {
          const idx = window.appState.doors.findIndex(d => d.id === editId || d.fbId === editId);
          if (idx >= 0) window.appState.doors[idx] = { ...window.appState.doors[idx], ...doorData };
        } else {
          window.appState.doors.push({ id: 'd_' + Date.now(), ...doorData });
        }
        window.persistLocal();
        window.renderInventory();
      }
      window.closeModal('modal-add-door');
    };

    window.deleteDoorItem = async function(id) {
      if (!confirm('Are you sure you want to delete this door item?')) return;
      const door = window.appState.doors.find(d => d.id === id || d.fbId === id);
      if (isCloud && db) {
        await db.collection('doors').doc(cloudDocId(door) || id).delete();
      } else {
        window.appState.doors = window.appState.doors.filter(d => d.id !== id && d.fbId !== id);
        window.persistLocal();
        window.renderInventory();
      }
    };

    window.handleDoorImageInput = function() {
      const url = document.getElementById('door-img-url').value.trim();
      const preview = document.getElementById('door-img-preview');
      const box = document.getElementById('door-img-preview-box');
      if (url) {
        preview.src = url;
        box.classList.remove('hidden');
        document.getElementById('door-img-data').value = url;
      }
    };

    window.handleDoorFileUpload = function(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(evt) {
        const dataUrl = evt.target.result;
        document.getElementById('door-img-data').value = dataUrl;
        document.getElementById('door-img-preview').src = dataUrl;
        document.getElementById('door-img-preview-box').classList.remove('hidden');
      };
      reader.readAsDataURL(file);
    };

    // POS TILES CATALOG & BILLING LOGIC
    window.renderPOSCatalog = function() {
      const grid = document.getElementById('pos-catalog-grid');
      if (!grid) return;
      const search = document.getElementById('pos-search').value.toLowerCase();
      const mat = document.getElementById('pos-filter-mat').value;

      grid.innerHTML = '';

      const items = window.appState.doors.filter(d => {
        const matchSearch = d.title.toLowerCase().includes(search);
        const matchMat = mat === 'ALL' || d.material === mat;
        return matchSearch && matchMat;
      });

      items.forEach(d => {
        const hasStock = Number(d.stock) > 0;
        grid.innerHTML += `
          <div onclick="addToCart('${jsArg(d.id)}')" class="p-2.5 rounded-xl bg-white border border-slate-200 flex space-x-3 hover:border-brandGold hover:shadow-sm cursor-pointer transition-all shadow-xs">
            <div class="w-16 h-16 rounded-lg bg-slate-100 flex-shrink-0 overflow-hidden flex items-center justify-center">
              ${d.image ? `<img src="${escHtml(d.image)}" alt="${escHtml(d.title)}" class="w-full h-full object-contain">` : `<i class="fa-solid fa-door-open text-slate-400"></i>`}
            </div>
            <div class="flex-1 flex flex-col justify-between">
              <div>
                <div class="flex justify-between items-center mb-0.5">
                  <span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-brandNavy text-white">${escHtml(d.material)}</span>
                  <span class="text-[9px] font-semibold text-brandGold">${escHtml(d.style)}</span>
                </div>
                <h5 class="font-bold text-xs text-brandNavy line-clamp-1">${escHtml(d.title)}</h5>
              </div>
              <div class="flex justify-between items-center mt-1">
                <span class="text-xs font-bold text-brandGold">₹${Number(d.sellingPrice) || 0}</span>
                <span class="text-[9px] font-bold px-1.5 py-0.5 rounded ${hasStock ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">
                  ${hasStock ? `${Number(d.stock)} Ready` : 'Order-to-Buy'}
                </span>
              </div>
            </div>
          </div>
        `;
      });
    };

    window.addToCart = function(doorId) {
      const door = window.appState.doors.find(d => d.id === doorId);
      if (!door) return;

      const cartItem = window.appState.cart.find(ci => ci.doorId === doorId);
      if (cartItem) {
        cartItem.qty += 1;
      } else {
        window.appState.cart.push({
          doorId: door.id,
          title: door.title,
          style: door.style,
          price: door.sellingPrice,
          size: '84" x 36"',
          swing: door.style === 'Prehung' ? 'Left-Hand Inswing' : 'Standard Slab',
          finish: 'Standard Finish',
          warrantyYears: door.warrantyYears || 0,
          warrantyCoverage: door.warrantyCoverage || 'Standard manufacturer warranty',
          image: door.image,
          qty: 1
        });
      }
      window.renderCart();
    };

    window.updateCartItemSpec = function(index, field, value) {
      if (window.appState.cart[index]) {
        window.appState.cart[index][field] = value;
      }
    };

    window.renderCart = function() {
      const container = document.getElementById('pos-cart-items-list');
      const emptyMsg = document.getElementById('cart-empty-msg');
      if (!container) return;

      container.innerHTML = '';
      let anyBackorderNeeded = false;

      if (window.appState.cart.length === 0) {
        if (emptyMsg) emptyMsg.classList.remove('hidden');
        window.posDeliveryStageTouched = false;
      } else {
        if (emptyMsg) emptyMsg.classList.add('hidden');
        window.appState.cart.forEach((item, index) => {
          const door = window.appState.doors.find(d => d.id === item.doorId);
          const availStock = door ? Number(door.stock || 0) : 0;
          const backorderQty = Math.max(0, item.qty - availStock);
          if (backorderQty > 0) anyBackorderNeeded = true;

          const stockNotice = backorderQty > 0
            ? `<span class="text-[9px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">${backorderQty} to Order from Vendor</span>`
            : `<span class="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">From Showroom Stock</span>`;

          container.innerHTML += `
            <div class="bg-white border border-slate-200 rounded-xl p-2 space-y-1.5 shadow-2xs">
              <div class="flex items-center justify-between">
                <div class="flex-1 min-w-0 pr-2">
                  <span class="font-bold text-xs text-brandNavy block truncate">${escHtml(item.title)}</span>
                  <div class="flex items-center space-x-1.5 mt-0.5">
                    <span class="text-[10px] text-brandGold font-semibold">${escHtml(item.style)} • ₹${Number(item.price) || 0}</span>
                    ${stockNotice}
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <div class="flex items-center space-x-1 bg-slate-100 rounded-lg p-0.5">
                    <button onclick="updateCartQty(${index}, -1)" class="w-5 h-5 bg-white text-slate-700 rounded font-bold shadow-2xs hover:bg-slate-200 text-xs">-</button>
                    <span class="text-xs font-bold w-5 text-center">${item.qty}</span>
                    <button onclick="updateCartQty(${index}, 1)" class="w-5 h-5 bg-white text-slate-700 rounded font-bold shadow-2xs hover:bg-slate-200 text-xs">+</button>
                  </div>
                  <span class="font-bold text-xs text-brandNavy w-16 text-right">₹${(Number(item.price) * Number(item.qty) || 0).toLocaleString('en-IN')}</span>
                  <button onclick="removeFromCart(${index})" class="text-rose-500 hover:text-rose-700 text-xs px-1"><i class="fa-solid fa-xmark"></i></button>
                </div>
              </div>
              <div class="grid grid-cols-3 gap-1.5 pt-1 border-t border-slate-100 text-[10px]">
                <input type="text" value="${escHtml(item.size || '')}" onchange="updateCartItemSpec(${index}, 'size', this.value)" placeholder='Size (84"x36")' class="bg-slate-50 border border-slate-200 rounded px-1.5 py-1 text-slate-700 font-medium focus:outline-none focus:border-brandGold">
                <select onchange="updateCartItemSpec(${index}, 'swing', this.value)" class="bg-slate-50 border border-slate-200 rounded px-1 py-1 text-slate-700 font-medium focus:outline-none focus:border-brandGold">
                  <option value="Left-Hand Inswing" ${item.swing === 'Left-Hand Inswing' ? 'selected' : ''}>LH Inswing</option>
                  <option value="Right-Hand Inswing" ${item.swing === 'Right-Hand Inswing' ? 'selected' : ''}>RH Inswing</option>
                  <option value="Left-Hand Outswing" ${item.swing === 'Left-Hand Outswing' ? 'selected' : ''}>LH Outswing</option>
                  <option value="Right-Hand Outswing" ${item.swing === 'Right-Hand Outswing' ? 'selected' : ''}>RH Outswing</option>
                  <option value="Standard Slab" ${item.swing === 'Standard Slab' ? 'selected' : ''}>Standard Slab</option>
                </select>
                <input type="text" value="${escHtml(item.finish || '')}" onchange="updateCartItemSpec(${index}, 'finish', this.value)" placeholder="Color / Finish" class="bg-slate-50 border border-slate-200 rounded px-1.5 py-1 text-slate-700 font-medium focus:outline-none focus:border-brandGold">
              </div>
            </div>
          `;
        });
      }

      const stageSelect = document.getElementById('pos-delivery-stage');
      if (stageSelect && window.appState.cart.length > 0 && !window.posDeliveryStageTouched) {
        stageSelect.value = anyBackorderNeeded ? 'Needs Vendor Order' : 'Ready at Showroom';
      }

      window.updateCartTotals();
    };

    window.updateCartQty = function(index, change) {
      const item = window.appState.cart[index];
      if (!item) return;
      const newQty = item.qty + change;
      if (newQty <= 0) {
        window.removeFromCart(index);
      } else {
        item.qty = newQty;
        window.renderCart();
      }
    };

    window.removeFromCart = function(index) {
      window.appState.cart.splice(index, 1);
      window.renderCart();
    };

    window.clearCart = function() {
      window.appState.cart = [];
      window.renderCart();
    };

    window.toggleAdvancePaymentFields = function() {
      const payType = document.getElementById('pos-pay-type').value;
      const advBox = document.getElementById('pos-advance-box');
      if (payType === 'Advance') {
        advBox.classList.remove('hidden');
      } else {
        advBox.classList.add('hidden');
      }
      window.updateCartTotals();
    };

    window.updateCartTotals = function() {
      const subtotal = window.appState.cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
      const discount = Number(document.getElementById('pos-discount')?.value) || 0;
      const grandTotal = Math.max(0, subtotal - discount);

      const payType = document.getElementById('pos-pay-type')?.value || 'Advance';
      const advInput = document.getElementById('pos-advance-paid');
      let advancePaid = Number(advInput?.value) || 0;

      if (payType === 'Full') {
        advancePaid = grandTotal;
        if (advInput) advInput.value = grandTotal;
      }

      const balanceDue = Math.max(0, grandTotal - advancePaid);

      const subtotalEl = document.getElementById('pos-summary-subtotal');
      const grandtotalEl = document.getElementById('pos-summary-grandtotal');
      const balDueEl = document.getElementById('pos-summary-baldue');

      if (subtotalEl) subtotalEl.innerText = `₹${subtotal.toLocaleString('en-IN')}`;
      if (grandtotalEl) grandtotalEl.innerText = `₹${grandTotal.toLocaleString('en-IN')}`;
      if (balDueEl) balDueEl.innerText = `₹${balanceDue.toLocaleString('en-IN')}`;
    };

    window.processSaleCheckout = async function() {
      if (window.appState.cart.length === 0) {
        alert('Cart is empty! Add products to proceed.');
        return;
      }

      const custName = document.getElementById('pos-cust-name').value.trim() || 'Walk-in Customer';
      const custPhone = document.getElementById('pos-cust-phone').value.trim() || 'N/A';
      const siteAddress = document.getElementById('pos-site-address').value.trim();
      const deliveryDate = document.getElementById('pos-delivery-date').value;
      const carpenter = document.getElementById('pos-carpenter').value.trim();
      const paymentMode = document.getElementById('pos-payment-mode').value;
      const deliveryStage = document.getElementById('pos-delivery-stage').value;
      const discount = Number(document.getElementById('pos-discount').value) || 0;
      const payType = document.getElementById('pos-pay-type').value;

      const subtotal = window.appState.cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
      const grandTotal = Math.max(0, subtotal - discount);

      let advancePaid = grandTotal;
      let balanceDue = 0;

      if (payType === 'Advance') {
        advancePaid = Number(document.getElementById('pos-advance-paid').value) || 0;
        balanceDue = Math.max(0, grandTotal - advancePaid);
      }

      const processedItems = window.appState.cart.map(cartItem => {
        const door = window.appState.doors.find(d => d.id === cartItem.doorId);
        const availStock = door ? Number(door.stock || 0) : 0;
        const fromStock = Math.min(availStock, cartItem.qty);
        const backorderQty = Math.max(0, cartItem.qty - fromStock);
        return {
          ...cartItem,
          fromStock,
          backorderQty
        };
      });

      const saleId = nextNumericId('s', window.appState.sales, 1000);
      const saleData = {
        id: saleId,
        custName,
        custPhone,
        siteAddress,
        deliveryDate,
        carpenter,
        paymentMode,
        deliveryStage,
        payType,
        advancePaid,
        balanceDue,
        items: processedItems,
        subtotal,
        discount,
        grandTotal,
        date: new Date().toISOString().split('T')[0]
      };

      if (isCloud && db) {
        const saleRef = await db.collection('sales').add(saleData);
        saleData.fbId = saleRef.id;
        for (const item of processedItems) {
          const door = window.appState.doors.find(d => d.id === item.doorId);
          if (door && item.fromStock > 0) {
            const updatedStock = Math.max(0, door.stock - item.fromStock);
            await db.collection('doors').doc(cloudDocId(door)).update({ stock: updatedStock });
          }
        }
      } else {
        window.appState.sales.push(saleData);
        processedItems.forEach(item => {
          const door = window.appState.doors.find(d => d.id === item.doorId);
          if (door && item.fromStock > 0) {
            door.stock = Math.max(0, door.stock - item.fromStock);
          }
        });
        window.persistLocal();
      }

      window.showInvoiceModal(saleData, false, false);
      window.clearCart();
      document.getElementById('pos-cust-name').value = '';
      document.getElementById('pos-cust-phone').value = '';
      document.getElementById('pos-site-address').value = '';
      document.getElementById('pos-delivery-date').value = '';
      document.getElementById('pos-carpenter').value = '';
      document.getElementById('pos-discount').value = 0;
      document.getElementById('pos-pay-type').value = 'Advance';
      document.getElementById('pos-advance-paid').value = 0;
      window.toggleAdvancePaymentFields();
      window.updateDashboardMetrics();
      window.renderPOSCatalog();
    };

    // QUOTATION / ESTIMATE GENERATOR LOGIC
    window.saveAsQuotation = async function() {
      if (window.appState.cart.length === 0) {
        alert('Cart is empty! Add products to create a quotation.');
        return;
      }

      const custName = document.getElementById('pos-cust-name').value.trim() || 'Walk-in Client';
      const custPhone = document.getElementById('pos-cust-phone').value.trim() || 'N/A';
      const siteAddress = document.getElementById('pos-site-address').value.trim();
      const discount = Number(document.getElementById('pos-discount').value) || 0;
      const subtotal = window.appState.cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
      const grandTotal = Math.max(0, subtotal - discount);

      const quoteId = nextNumericId('QT-', window.appState.quotes, 100);
      const quoteData = {
        id: quoteId,
        custName,
        custPhone,
        siteAddress,
        items: [...window.appState.cart],
        subtotal,
        discount,
        grandTotal,
        date: new Date().toISOString().split('T')[0]
      };

      if (isCloud && db) {
        const quoteRef = await db.collection('quotes').add(quoteData);
        quoteData.fbId = quoteRef.id;
      } else {
        window.appState.quotes.push(quoteData);
        window.persistLocal();
      }

      window.showInvoiceModal(quoteData, true, false);
      window.clearCart();
      document.getElementById('pos-cust-name').value = '';
      document.getElementById('pos-cust-phone').value = '';
      document.getElementById('pos-site-address').value = '';
      document.getElementById('pos-discount').value = 0;
    };

    window.renderQuotesTable = function() {
      const tbody = document.getElementById('quotes-tbody');
      if (!tbody) return;
      tbody.innerHTML = '';

      const quotes = window.appState.quotes.slice().reverse();
      if (quotes.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="p-6 text-center text-slate-400 text-xs">No saved quotations yet.</td></tr>`;
        return;
      }

      quotes.forEach(q => {
        const count = (q.items || []).reduce((sum, i) => sum + (Number(i.qty) || 1), 0);
        const qid = jsArg(q.id);
        tbody.innerHTML += `
          <tr class="hover:bg-slate-50">
            <td class="p-3 font-mono font-bold text-brandNavy">${escHtml(q.id)}</td>
            <td class="p-3 font-semibold text-slate-800">${escHtml(q.custName)} <span class="block text-[10px] text-slate-400">${escHtml(q.custPhone)}</span></td>
            <td class="p-3">${count} door(s)</td>
            <td class="p-3 font-bold text-brandGold">₹${(Number(q.grandTotal) || 0).toLocaleString('en-IN')}</td>
            <td class="p-3 text-slate-500">${escHtml(q.date || '')}</td>
            <td class="p-3 text-right space-x-1 whitespace-nowrap">
              <button onclick="convertQuoteToOrder('${qid}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded"><i class="fa-solid fa-check mr-1"></i>Convert to Order</button>
              <button onclick="shareQuoteWhatsApp('${qid}')" class="px-2 py-1 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-[10px] rounded"><i class="fa-brands fa-whatsapp"></i></button>
              <button onclick="viewQuote('${qid}')" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-brandNavy font-bold text-[10px] rounded"><i class="fa-solid fa-file-pdf mr-1"></i>PDF</button>
              <button onclick="deleteQuote('${qid}')" class="px-2 py-1 text-rose-600 hover:bg-rose-50 text-[10px] rounded"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      });
    };

    window.viewQuote = function(quoteId) {
      const quote = window.appState.quotes.find(q => q.id === quoteId);
      if (quote) window.showInvoiceModal(quote, true, false);
    };

    window.convertQuoteToOrder = function(quoteId) {
      const quote = window.appState.quotes.find(q => q.id === quoteId);
      if (!quote) return;

      window.appState.cart = JSON.parse(JSON.stringify(quote.items || []));
      window.switchTab('pos');
      document.getElementById('pos-cust-name').value = quote.custName || '';
      document.getElementById('pos-cust-phone').value = quote.custPhone || '';
      document.getElementById('pos-site-address').value = quote.siteAddress || '';
      document.getElementById('pos-discount').value = quote.discount || 0;
      window.renderCart();
      alert(`Loaded Quote ${quote.id} into POS Cart! Enter customer advance payment and click Confirm Order.`);
    };

    window.deleteQuote = async function(id) {
      if (!confirm('Delete this quotation?')) return;
      const quote = window.appState.quotes.find(q => q.id === id || q.fbId === id);
      if (isCloud && db) {
        await db.collection('quotes').doc((quote && quote.fbId) || id).delete();
      } else {
        window.appState.quotes = window.appState.quotes.filter(q => q.id !== id);
        window.persistLocal();
        window.renderQuotesTable();
      }
    };

    // WHATSAPP SHARING HELPERS
    window.formatWhatsAppLink = function(phone, message) {
      const cleanDigits = String(phone || '').replace(/\D/g, '');
      const formattedPhone = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
      if (!formattedPhone) return null;
      return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
    };

    window.openWhatsAppOrAlert = function(phone, msg) {
      const link = window.formatWhatsAppLink(phone, msg);
      if (link) {
        window.open(link, '_blank');
      } else {
        alert('No valid phone number saved for this customer. Please add one first.');
      }
    };

    window.shareSaleWhatsApp = function(saleId) {
      const sale = window.appState.sales.find(s => s.id === saleId);
      if (!sale) return;
      const brand = window.appState.brand.name || 'Elevate Spaces';
      const itemLines = (sale.items || []).map(i => `• ${i.title} (${i.style}, ${i.size || 'Std'}) x${i.qty} = ₹${(i.price * i.qty).toLocaleString('en-IN')}`).join('\n');
      const balLine = (sale.balanceDue || 0) > 0 
        ? `*Advance Paid:* ₹${(sale.advancePaid || 0).toLocaleString('en-IN')}\n*Balance Due on Delivery:* ₹${sale.balanceDue.toLocaleString('en-IN')}`
        : `*Payment Status:* PAID FULL (₹${sale.grandTotal.toLocaleString('en-IN')})`;

      const msg = `*${brand.toUpperCase()} - ORDER RECEIPT*\nOrder #: ${sale.id} | Date: ${sale.date}\nCustomer: ${sale.custName}${sale.siteAddress ? `\nSite: ${sale.siteAddress}` : ''}\n\n*Doors Ordered:*\n${itemLines}\n\n*Grand Total:* ₹${sale.grandTotal.toLocaleString('en-IN')}\n${balLine}\n*Order Status:* ${sale.deliveryStage || 'Order Booked'}\n\nThank you for choosing ${brand}!`;
      window.openWhatsAppOrAlert(sale.custPhone, msg);
    };

    window.shareQuoteWhatsApp = function(quoteId) {
      const quote = window.appState.quotes.find(q => q.id === quoteId);
      if (!quote) return;
      const brand = window.appState.brand.name || 'Elevate Spaces';
      const itemLines = (quote.items || []).map(i => `• ${i.title} (${i.style}, ${i.size || 'Std'}) x${i.qty} = ₹${(i.price * i.qty).toLocaleString('en-IN')}`).join('\n');

      const msg = `*${brand.toUpperCase()} - PRICE QUOTATION*\nEstimate #: ${quote.id} | Date: ${quote.date}\nPrepared for: ${quote.custName}\n\n*Door Specifications:*\n${itemLines}\n\n*Estimated Total:* ₹${quote.grandTotal.toLocaleString('en-IN')}\n\nReply to confirm your order and schedule delivery!`;
      window.openWhatsAppOrAlert(quote.custPhone, msg);
    };

    window.shareCurrentDocWhatsApp = function() {
      if (!currentActiveDoc) return;
      if (isCurrentDocQuote) {
        window.shareQuoteWhatsApp(currentActiveDoc.id);
      } else {
        window.shareSaleWhatsApp(currentActiveDoc.id);
      }
    };

    window.viewInvoice = function(saleId) {
      const sale = window.appState.sales.find(s => s.id === saleId);
      if (sale) {
        window.showInvoiceModal(sale, false, false);
      }
    };

    window.viewDeliveryChallan = function(saleId) {
      const sale = window.appState.sales.find(s => s.id === saleId);
      if (sale) {
        window.showInvoiceModal(sale, false, true);
      }
    };

    // EXPENSES & PAYROLL LOGIC
    window.handleReceiptImageInput = function() {
      const url = document.getElementById('rec-img-url').value.trim();
      const preview = document.getElementById('rec-img-preview');
      const box = document.getElementById('rec-img-preview-box');
      if (url) {
        preview.src = url;
        box.classList.remove('hidden');
        document.getElementById('rec-img-data').value = url;
      }
    };

    window.handleReceiptFileUpload = function(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(evt) {
        const dataUrl = evt.target.result;
        document.getElementById('rec-img-data').value = dataUrl;
        document.getElementById('rec-img-preview').src = dataUrl;
        document.getElementById('rec-img-preview-box').classList.remove('hidden');
      };
      reader.readAsDataURL(file);
    };

    window.handleSaveReceipt = async function(e) {
      e.preventDefault();
      const receiptData = {
        title: document.getElementById('rec-title').value,
        category: document.getElementById('rec-category').value,
        amount: Number(document.getElementById('rec-amount').value),
        workerName: document.getElementById('rec-worker-name')?.value || '',
        salaryMonth: document.getElementById('rec-salary-month')?.value || '',
        date: document.getElementById('rec-date').value,
        image: document.getElementById('rec-img-data').value || document.getElementById('rec-img-url').value.trim(),
        notes: document.getElementById('rec-notes').value
      };

      if (isCloud && db) {
        await db.collection('receipts').add(receiptData);
      } else {
        window.appState.receipts.push({ id: 'r_' + Date.now(), ...receiptData });
        window.persistLocal();
        window.renderReceipts();
      }

      document.getElementById('receipt-form').reset();
      document.getElementById('rec-img-data').value = '';
      document.getElementById('rec-img-preview-box').classList.add('hidden');
      document.getElementById('salary-fields-box').classList.add('hidden');
      alert('Expense record saved!');
      window.updateDashboardMetrics();
    };

    window.renderReceipts = function() {
      const tbody = document.getElementById('receipts-tbody');
      if (!tbody) return;
      tbody.innerHTML = '';
      const receipts = window.appState.receipts;
      document.getElementById('receipts-count-badge').innerText = `${receipts.length} Expenses`;

      receipts.slice().reverse().forEach(r => {
        const isSalary = r.category === 'Workers Salary';
        const rid = jsArg(r.id);
        const rtitle = jsArg(r.title || '');
        tbody.innerHTML += `
          <tr class="hover:bg-slate-50">
            <td class="p-3 font-semibold text-brandNavy">
              ${escHtml(r.title)}
              ${isSalary && r.workerName ? `<span class="block text-[10px] text-brandGold font-bold">Worker: ${escHtml(r.workerName)} (${escHtml(r.salaryMonth || '-')})</span>` : ''}
              ${r.notes ? `<span class="block text-[10px] text-slate-400 font-normal">${escHtml(r.notes)}</span>` : ''}
            </td>
            <td class="p-3"><span class="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-full">${escHtml(r.category)}</span></td>
            <td class="p-3 text-slate-500">${escHtml(r.date || '')}</td>
            <td class="p-3 font-bold text-rose-600">₹${(Number(r.amount) || 0).toLocaleString('en-IN')}</td>
            <td class="p-3 text-center">
              ${r.image ? `<button onclick="viewReceiptImage('${jsArg(r.image)}', '${rtitle}')" class="text-xs text-brandNavy font-bold hover:underline"><i class="fa-solid fa-image mr-1"></i>View</button>` : '<span class="text-slate-300">-</span>'}
            </td>
            <td class="p-3 text-right">
              <button onclick="deleteReceipt('${rid}')" class="text-rose-600 hover:text-rose-700 text-xs p-1"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      });
    };

    window.viewReceiptImage = function(imgUrl, title) {
      document.getElementById('view-receipt-title').innerText = title || 'Receipt Attachment';
      document.getElementById('view-receipt-img').src = imgUrl;
      document.getElementById('modal-view-receipt').classList.remove('hidden');
    };

    window.deleteReceipt = async function(id) {
      if (!confirm('Delete this expense entry?')) return;
      const receipt = window.appState.receipts.find(r => r.id === id || r.fbId === id);
      if (isCloud && db) {
        await db.collection('receipts').doc(cloudDocId(receipt) || id).delete();
      } else {
        window.appState.receipts = window.appState.receipts.filter(r => r.id !== id && r.fbId !== id);
        window.persistLocal();
        window.renderReceipts();
      }
      window.updateDashboardMetrics();
    };

    // INVOICE, WARRANTY CARD & PRICE-FREE DELIVERY CHALLAN MODAL
    window.showInvoiceModal = function(sale, isQuote = false, startAsChallan = false) {
      currentActiveDoc = sale;
      isCurrentDocQuote = isQuote;

      document.getElementById('inv-modal-number').innerText = sale.id;
      document.getElementById('inv-modal-date').innerText = sale.date;
      document.getElementById('inv-modal-cust-name').innerText = sale.custName;
      document.getElementById('inv-modal-cust-phone').innerText = `Phone: ${sale.custPhone}`;
      document.getElementById('inv-modal-paymode').innerText = isQuote ? 'Valid for 15 Days' : `Mode: ${sale.paymentMode}`;

      const siteEl = document.getElementById('inv-modal-site-address');
      if (siteEl) {
        if (sale.siteAddress) {
          siteEl.querySelector('span').innerText = `Site: ${sale.siteAddress}`;
          siteEl.classList.remove('hidden');
        } else {
          siteEl.classList.add('hidden');
        }
      }

      const delivMetaEl = document.getElementById('inv-modal-delivery-meta');
      if (delivMetaEl) {
        const parts = [];
        if (sale.deliveryDate) parts.push(`Due: ${sale.deliveryDate}`);
        if (sale.carpenter) parts.push(`Carpenter: ${sale.carpenter}`);
        if (parts.length > 0) {
          delivMetaEl.innerText = parts.join(' | ');
          delivMetaEl.classList.remove('hidden');
        } else {
          delivMetaEl.classList.add('hidden');
        }
      }

      const statusEl = document.getElementById('inv-modal-paystatus');
      const hasBal = (sale.balanceDue || 0) > 0;

      if (isQuote) {
        statusEl.innerText = `ESTIMATE / QUOTATION`;
        statusEl.className = 'font-bold text-brandGold';
      } else if (hasBal) {
        statusEl.innerText = `ADVANCE BOOKING (BAL DUE)`;
        statusEl.className = 'font-bold text-amber-600';
      } else {
        statusEl.innerText = `PAID FULL`;
        statusEl.className = 'font-bold text-emerald-600';
      }

      const advBox = document.getElementById('inv-modal-advance-breakdown');
      if (!isQuote && (hasBal || sale.payType === 'Advance')) {
        document.getElementById('inv-modal-advance-amount').innerText = `₹${(sale.advancePaid || 0).toLocaleString('en-IN')}`;
        document.getElementById('inv-modal-baldue-amount').innerText = `₹${(sale.balanceDue || 0).toLocaleString('en-IN')}`;
        advBox.classList.remove('hidden');
      } else {
        advBox.classList.add('hidden');
      }

      const brand = window.appState.brand;
      document.getElementById('inv-modal-brand-name').innerText = (brand.name || 'ELEVATE SPACES').toUpperCase();
      document.getElementById('inv-modal-brand-address').innerText = brand.address || 'Main Road, Hardware & Doors Market';
      document.getElementById('inv-modal-brand-phone').innerText = `Contact: ${brand.phone || '+91 98765 43210'}`;
      document.getElementById('inv-modal-footer-thankyou').innerText = `Thank you for trusting ${brand.name || 'Elevate Spaces'} for your architectural doors & hardware!`;
      if (brand.terms) {
        document.getElementById('inv-modal-footer-terms').innerText = brand.terms;
      }

      const upiBox = document.getElementById('inv-modal-upi-box');
      const upiText = document.getElementById('inv-modal-upi-text');
      if (upiBox && upiText) {
        if (brand.upiDetails && !isQuote) {
          upiText.innerText = brand.upiDetails;
          upiBox.classList.remove('hidden');
        } else {
          upiBox.classList.add('hidden');
        }
      }

      const logoWrap = document.getElementById('inv-modal-logo-wrap');
      const logoImg = document.getElementById('inv-modal-logo-img');
      const pdfLogoSrc = brand.pdfLogo || DUMMY_PDF_LOGO;
      if (pdfLogoSrc) {
        logoImg.src = pdfLogoSrc;
        logoWrap.classList.remove('hidden');
      } else {
        logoWrap.classList.add('hidden');
      }

      const gstOptWrap = document.getElementById('inv-opt-gst-wrap');
      if (gstOptWrap) {
        gstOptWrap.classList.toggle('hidden', !brand.enableOutwardGst);
      }

      const challanOptWrap = document.getElementById('inv-opt-challan-wrap');
      if (challanOptWrap) {
        challanOptWrap.classList.toggle('hidden', isQuote);
      }

      document.getElementById('inv-opt-challan').checked = startAsChallan;
      document.getElementById('inv-opt-gst').checked = false;
      document.getElementById('inv-opt-warranty').checked = false;

      const tbody = document.getElementById('inv-modal-tbody');
      tbody.innerHTML = '';
      (sale.items || []).forEach(item => {
        const specs = [item.size, item.swing, item.finish].filter(Boolean).map(escHtml).join(' • ');
        tbody.innerHTML += `
          <tr>
            <td class="py-2.5 font-medium text-slate-800 flex items-center space-x-2">
              ${item.image ? `<img src="${escHtml(item.image)}" alt="" class="w-7 h-7 rounded object-cover">` : ''}
              <div>
                <span class="font-bold">${escHtml(item.title)}</span>
                ${specs ? `<span class="block text-[10px] text-slate-500 font-semibold">${specs}</span>` : ''}
                ${item.warrantyYears ? `<span class="block text-[10px] text-amber-700 font-semibold inv-price-col"><i class="fa-solid fa-shield-halved mr-1 text-amber-500"></i>${Number(item.warrantyYears)} Year Warranty</span>` : ''}
              </div>
            </td>
            <td class="py-2.5 text-slate-600">${escHtml(item.style || '-')}</td>
            <td class="py-2.5 text-center font-bold">${Number(item.qty) || 0}</td>
            <td class="py-2.5 text-right inv-price-col">₹${Number(item.price) || 0}</td>
            <td class="py-2.5 text-right font-bold text-brandNavy inv-price-col">₹${(Number(item.price) || 0) * (Number(item.qty) || 0)}</td>
          </tr>
        `;
      });

      const warrantyContainer = document.getElementById('inv-modal-warranty-items-list');
      if (warrantyContainer) {
        warrantyContainer.innerHTML = '';
        (sale.items || []).forEach(item => {
          const yrs = item.warrantyYears || 0;
          const terms = item.warrantyCoverage || 'Standard physical defect replacement';
          warrantyContainer.innerHTML += `
            <div class="bg-white/80 p-2.5 rounded-lg border border-amber-200">
              <div class="flex justify-between items-center mb-1">
                <span class="font-bold text-brandNavy">${escHtml(item.title)} (${escHtml(item.style || 'Standard')})</span>
                <span class="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">${yrs > 0 ? `${yrs} Years Coverage` : 'No Warranty'}</span>
              </div>
              <p class="text-[10px] text-slate-600"><b>Coverage Details:</b> ${escHtml(terms)}</p>
            </div>
          `;
        });
      }

      document.getElementById('inv-modal-subtotal').innerText = `₹${(sale.subtotal || 0).toLocaleString('en-IN')}`;
      document.getElementById('inv-modal-discount').innerText = `₹${(sale.discount || 0).toLocaleString('en-IN')}`;
      document.getElementById('inv-modal-grandtotal').innerText = `₹${(sale.grandTotal || 0).toLocaleString('en-IN')}`;

      window.toggleInvoiceOptions();
      document.getElementById('modal-invoice').classList.remove('hidden');
    };

    window.toggleInvoiceOptions = function() {
      const isChallan = document.getElementById('inv-opt-challan').checked;
      const showGst = document.getElementById('inv-opt-gst').checked;
      const showWarranty = document.getElementById('inv-opt-warranty').checked;

      const gstBox = document.getElementById('inv-modal-gst-box');
      const warrantyBox = document.getElementById('inv-modal-warranty-box');
      const financialFooter = document.getElementById('inv-modal-financial-footer');
      const payInfoWrap = document.getElementById('inv-modal-pay-info-wrap');
      const challanSigs = document.getElementById('inv-modal-challan-signatures');
      const badge = document.getElementById('inv-modal-badge');

      // Hide all prices & payment amounts if Delivery Challan mode is active
      document.querySelectorAll('.inv-price-col').forEach(el => {
        el.classList.toggle('hidden', isChallan);
      });
      if (financialFooter) financialFooter.classList.toggle('hidden', isChallan);
      if (payInfoWrap) payInfoWrap.classList.toggle('hidden', isChallan);
      if (challanSigs) challanSigs.classList.toggle('hidden', !isChallan);

      if (gstBox) gstBox.classList.toggle('hidden', isChallan || !showGst);
      if (warrantyBox) warrantyBox.classList.toggle('hidden', isChallan || !showWarranty);

      if (badge) {
        if (isChallan) {
          badge.innerText = 'DELIVERY CHALLAN / GATE PASS';
          badge.className = 'bg-brandNavy text-brandGold border border-brandGold font-bold text-xs px-3 py-1 rounded';
        } else if (isCurrentDocQuote) {
          badge.innerText = 'OFFICIAL QUOTATION / ESTIMATE';
          badge.className = 'bg-brandGold text-white font-bold text-xs px-3 py-1 rounded shadow-sm';
        } else if (showWarranty) {
          badge.innerText = 'INVOICE & WARRANTY CARD';
          badge.className = 'bg-amber-600 text-white font-bold text-xs px-3 py-1 rounded shadow-sm';
        } else {
          badge.innerText = 'CUSTOMER RECEIPT';
          badge.className = 'bg-brandNavy text-white font-bold text-xs px-3 py-1 rounded';
        }
      }
    };

    window.downloadCustomerPDF = function() {
      const element = document.getElementById('printable-invoice');
      const invNum = document.getElementById('inv-modal-number').innerText || 'Receipt';
      const custName = document.getElementById('inv-modal-cust-name').innerText.replace(/[^a-zA-Z0-9]/g, '_');
      const isChallan = document.getElementById('inv-opt-challan').checked;
      const isWarranty = document.getElementById('inv-opt-warranty').checked;

      const suffix = isChallan ? 'Delivery_Challan' : (isWarranty ? 'Warranty_Card' : 'Invoice');

      const opt = {
        margin:       [0.4, 0.4, 0.4, 0.4],
        filename:     `${invNum}_${custName}_${suffix}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, logging: false },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
      };

      html2pdf().set(opt).from(element).save();
    };

    // SALES ANALYTICS CHARTS
    window.renderAnalyticsCharts = function() {
      const revCtx = document.getElementById('analyticsRevenueChart');
      const topCtx = document.getElementById('analyticsTopModelsChart');
      if (!revCtx || !topCtx) return;

      const sales = window.appState.sales;
      const purchases = window.appState.purchases;

      const dates = Array.from(new Set([...sales.map(s => s.date), ...purchases.map(p => p.date)])).sort();

      const revData = dates.map(d => sales.filter(s => s.date === d).reduce((sum, s) => sum + (Number(s.grandTotal) || 0), 0));
      const costData = dates.map(d => purchases.filter(p => p.date === d).reduce((sum, p) => sum + (Number(p.totalPaidWithGST) || 0), 0));

      if (revChartInstance) revChartInstance.destroy();
      revChartInstance = new Chart(revCtx, {
        type: 'line',
        data: {
          labels: dates.length ? dates : ['No Data'],
          datasets: [
            { label: 'Customer Orders (₹)', data: revData, borderColor: '#BA8646', backgroundColor: 'rgba(186, 134, 70, 0.1)', fill: true, tension: 0.3 },
            { label: 'Vendor POs + Freight (₹)', data: costData, borderColor: '#041625', backgroundColor: 'rgba(4, 22, 37, 0.05)', fill: true, tension: 0.3 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });

      const itemSalesMap = {};
      sales.forEach(s => {
        (s.items || []).forEach(item => {
          itemSalesMap[item.title] = (itemSalesMap[item.title] || 0) + (item.qty || 1);
        });
      });

      const topModels = Object.keys(itemSalesMap);
      const topCounts = Object.values(itemSalesMap);

      if (topModelsChartInstance) topModelsChartInstance.destroy();
      topModelsChartInstance = new Chart(topCtx, {
        type: 'bar',
        data: {
          labels: topModels.length ? topModels : ['No Sales Yet'],
          datasets: [{
            label: 'Units Ordered',
            data: topCounts.length ? topCounts : [0],
            backgroundColor: '#BA8646',
            borderRadius: 8
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    };

    async function initFirebase() {
      if (localStorage.getItem('es_force_local') === 'true') {
        isCloud = false;
        window.persistLocal();
        return;
      }
      let config = null;
      const savedConfig = localStorage.getItem('es_firebase_config');
      if (savedConfig) {
        try {
          config = JSON.parse(savedConfig);
        } catch (e) {
          console.error("Invalid saved Firebase config:", e);
        }
      }
      if (!config && window.FIREBASE_CONFIG) {
        config = window.FIREBASE_CONFIG;
      }
      if (config) {
        try {
          firebase.initializeApp(config);
          db = firebase.firestore();
          isCloud = true;

          db.collection('doors').onSnapshot((snapshot) => {
            window.appState.doors = snapshot.docs.map(mapFirestoreDoc);
            window.updateDashboardMetrics();
            window.renderInventory();
            window.renderPOSCatalog();
            window.updatePurchaseDropdown();
          });

          db.collection('purchases').onSnapshot((snapshot) => {
            window.appState.purchases = snapshot.docs.map(mapFirestoreDoc);
            window.updateDashboardMetrics();
            window.renderPurchases();
            window.renderDemandPooling();
          });

          db.collection('sales').onSnapshot((snapshot) => {
            window.appState.sales = snapshot.docs.map(mapFirestoreDoc);
            window.updateDashboardMetrics();
            window.renderDemandPooling();
          });

          db.collection('receipts').onSnapshot((snapshot) => {
            window.appState.receipts = snapshot.docs.map(mapFirestoreDoc);
            window.renderReceipts();
          });

          db.collection('quotes').onSnapshot((snapshot) => {
            window.appState.quotes = snapshot.docs.map(mapFirestoreDoc);
            window.renderQuotesTable();
          });

          db.collection('frpBatches').onSnapshot((snapshot) => {
            window.appState.frpBatches = snapshot.docs.map(mapFirestoreDoc);
            window.renderFrpBatches();
          });

          document.getElementById('db-status-dot').className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0';
          document.getElementById('db-status-text').innerText = 'Firebase Cloud Active';
        } catch(e) {
          console.error("Firebase init failed:", e);
        }
      }
    }

    // ON DOM LOAD INITIALIZATION
    window.addEventListener('DOMContentLoaded', () => {
      window.applyThemeStyles(window.appState.theme.navy, window.appState.theme.gold);
      window.applyBrandBranding();
      window.applySidebarState();
      window.applyRoleModeUI();
      initFirebase();
      window.switchTab(window.appState.isStaffMode ? 'pos' : 'dashboard');
      window.addEventListener('resize', () => window.applySidebarState());
    });
