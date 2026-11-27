/* VJ-Sync Software Pharmacy Compliance Website - Vanilla JS */
const WHATSAPP_NUMBER = '918059882099';

(function () {
  'use strict';

  // 0. Bind single WHATSAPP_NUMBER constant to all WhatsApp links
  document.querySelectorAll('a[data-wa-text]').forEach(function (link) {
    var msg = link.getAttribute('data-wa-text') || 'FSDA website chahiye';
    link.setAttribute('href', 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg));
  });

  // 1. FAQ Accordion on index.html
  var faqButtons = document.querySelectorAll('.faq-btn');
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        var b = openItem.querySelector('.faq-btn');
        if (b) {
          b.setAttribute('aria-expanded', 'false');
          var ic = b.querySelector('.faq-icon');
          if (ic) ic.textContent = '+';
        }
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        var icon = btn.querySelector('.faq-icon');
        if (icon) icon.textContent = '−';
      }
    });
  });

  // 2. Demo Page Logic (demo.html)
  var stockTable = document.getElementById('stockTable');
  if (!stockTable) return;

  var sampleMedicines = [
    { brand: 'Dolo 650 Tablet', generic: 'Paracetamol 650 mg', mfg: 'Micro Labs', pack: '15 Tabs', batch: 'DL2604A', expiry: '08/2028', qty: 84, mrp: 33.76, ptr: 24.10, ptc: 30.50, status: 'In stock' },
    { brand: 'Azithral 500 Tablet', generic: 'Azithromycin 500 mg', mfg: 'Alembic Pharma', pack: '5 Tabs', batch: 'AZ2511B', expiry: '05/2028', qty: 42, mrp: 131.90, ptr: 94.20, ptc: 118.00, status: 'In stock' },
    { brand: 'Pan-D Capsule PR', generic: 'Pantoprazole 40 mg + Domperidone 30 mg', mfg: 'Alkem Laboratories', pack: '15 Caps', batch: 'PD2602C', expiry: '11/2027', qty: 56, mrp: 218.00, ptr: 155.00, ptc: 195.00, status: 'In stock' },
    { brand: 'Augmentin 625 Duo', generic: 'Amoxicillin 500 mg + Clavulanic Acid 125 mg', mfg: 'GSK', pack: '10 Tabs', batch: 'AG2601M', expiry: '04/2028', qty: 35, mrp: 223.00, ptr: 162.00, ptc: 205.00, status: 'In stock' },
    { brand: 'Glycomet-GP 1', generic: 'Glimepiride 1 mg + Metformin 500 mg', mfg: 'USV Ltd', pack: '15 Tabs', batch: 'GL2603K', expiry: '09/2028', qty: 68, mrp: 162.50, ptr: 116.00, ptc: 146.00, status: 'In stock' },
    { brand: 'Telma 40 Tablet', generic: 'Telmisartan 40 mg', mfg: 'Glenmark', pack: '15 Tabs', batch: 'TL2512P', expiry: '07/2028', qty: 49, mrp: 189.00, ptr: 135.00, ptc: 170.00, status: 'In stock' },
    { brand: 'Atorva 10 Tablet', generic: 'Atorvastatin 10 mg', mfg: 'Zydus Cadila', pack: '15 Tabs', batch: 'AT2509R', expiry: '03/2027', qty: 6, mrp: 102.00, ptr: 72.50, ptc: 92.00, status: 'Low' },
    { brand: 'Montair LC Tablet', generic: 'Montelukast 10 mg + Levocetirizine 5 mg', mfg: 'Cipla', pack: '15 Tabs', batch: 'ML2605N', expiry: '10/2028', qty: 38, mrp: 285.00, ptr: 204.00, ptc: 256.00, status: 'In stock' },
    { brand: 'Cetzine 10 Tablet', generic: 'Cetirizine 10 mg', mfg: 'GSK', pack: '10 Tabs', batch: 'CZ2602T', expiry: '06/2028', qty: 95, mrp: 21.50, ptr: 15.20, ptc: 19.00, status: 'In stock' },
    { brand: 'Shelcal 500 Tablet', generic: 'Calcium 500 mg + Vitamin D3 250 IU', mfg: 'Torrent Pharma', pack: '15 Tabs', batch: 'SH2604D', expiry: '08/2028', qty: 52, mrp: 144.00, ptr: 103.00, ptc: 130.00, status: 'In stock' },
    { brand: 'Becosules Capsule', generic: 'Vitamin B-Complex + Vitamin C', mfg: 'Pfizer', pack: '20 Caps', batch: 'BC2601H', expiry: '05/2028', qty: 74, mrp: 54.00, ptr: 38.50, ptc: 48.50, status: 'In stock' },
    { brand: 'Electral Powder', generic: 'Oral Rehydration Salts (ORS)', mfg: 'FDC Ltd', pack: '21.8 g Sachet', batch: 'EL2606W', expiry: '12/2028', qty: 120, mrp: 22.00, ptr: 15.60, ptc: 20.00, status: 'In stock' },
    { brand: 'Combiflam Tablet', generic: 'Ibuprofen 400 mg + Paracetamol 325 mg', mfg: 'Sanofi', pack: '20 Tabs', batch: 'CF2603J', expiry: '09/2028', qty: 63, mrp: 47.00, ptr: 33.80, ptc: 42.50, status: 'In stock' },
    { brand: 'Taxim-O 200 Tablet', generic: 'Cefixime 200 mg', mfg: 'Alkem Laboratories', pack: '10 Tabs', batch: 'TX2510V', expiry: '02/2027', qty: 5, mrp: 118.00, ptr: 84.00, ptc: 106.00, status: 'Low' },
    { brand: 'Omez 20 Capsule', generic: 'Omeprazole 20 mg', mfg: 'Dr. Reddys', pack: '20 Caps', batch: 'OM2602F', expiry: '07/2028', qty: 46, mrp: 63.00, ptr: 44.50, ptc: 56.00, status: 'In stock' },
    { brand: 'Ecosprin 75 Tablet', generic: 'Aspirin 75 mg', mfg: 'USV Ltd', pack: '14 Tabs', batch: 'EC2605S', expiry: '11/2028', qty: 88, mrp: 5.50, ptr: 3.90, ptc: 5.00, status: 'In stock' },
    { brand: 'Thyronorm 50 mcg', generic: 'Levothyroxine 50 mcg', mfg: 'Abbott', pack: '120 Tabs', batch: 'TH2601L', expiry: '04/2028', qty: 27, mrp: 175.00, ptr: 126.00, ptc: 158.00, status: 'In stock' },
    { brand: 'Amlokind-AT Tablet', generic: 'Amlodipine 5 mg + Atenolol 50 mg', mfg: 'Mankind Pharma', pack: '15 Tabs', batch: 'AK2604E', expiry: '10/2028', qty: 58, mrp: 48.00, ptr: 34.00, ptc: 43.00, status: 'In stock' },
    { brand: 'Ascoril LS Syrup', generic: 'Levosalbutamol + Ambroxol + Guaiphenesin', mfg: 'Glenmark', pack: '100 ml Bottle', batch: 'AS2511Q', expiry: '01/2027', qty: 4, mrp: 129.00, ptr: 92.00, ptc: 116.00, status: 'Low' },
    { brand: 'Allegra 120 Tablet', generic: 'Fexofenadine 120 mg', mfg: 'Sanofi', pack: '10 Tabs', batch: 'AL2508Z', expiry: '03/2027', qty: 0, mrp: 228.00, ptr: 164.00, ptc: 205.00, status: 'Out' },
    { brand: 'Metrogyl 400 Tablet', generic: 'Metronidazole 400 mg', mfg: 'JB Chemicals', pack: '15 Tabs', batch: 'MG2603U', expiry: '08/2028', qty: 71, mrp: 24.50, ptr: 17.40, ptc: 22.00, status: 'In stock' },
    { brand: 'Calpol 500 Tablet', generic: 'Paracetamol 500 mg', mfg: 'GSK', pack: '15 Tabs', batch: 'CP2605X', expiry: '09/2028', qty: 92, mrp: 15.80, ptr: 11.20, ptc: 14.50, status: 'In stock' },
    { brand: 'Sinarest New Tablet', generic: 'Paracetamol + Phenylephrine + Chlorpheniramine', mfg: 'Centaur Pharma', pack: '15 Tabs', batch: 'SN2602Y', expiry: '06/2028', qty: 44, mrp: 98.00, ptr: 70.00, ptc: 88.00, status: 'In stock' },
    { brand: 'Rantac 150 Tablet', generic: 'Ranitidine 150 mg', mfg: 'JB Chemicals', pack: '30 Tabs', batch: 'RN2507B', expiry: '02/2027', qty: 0, mrp: 44.00, ptr: 31.50, ptc: 40.00, status: 'Out' },
    { brand: 'Volini Gel 30g', generic: 'Diclofenac Diethylamine + Linseed Oil + Menthol', mfg: 'Sun Pharma', pack: '30 g Tube', batch: 'VL2604G', expiry: '10/2028', qty: 31, mrp: 145.00, ptr: 104.00, ptc: 132.00, status: 'In stock' },
    { brand: 'Zincovit Tablet', generic: 'Multivitamin + Multimineral + Grape Seed Extract', mfg: 'Apex Laboratories', pack: '15 Tabs', batch: 'ZN2606C', expiry: '11/2028', qty: 65, mrp: 110.00, ptr: 78.50, ptc: 99.00, status: 'In stock' },
    { brand: 'Ciplox 500 Tablet', generic: 'Ciprofloxacin 500 mg', mfg: 'Cipla', pack: '10 Tabs', batch: 'CX2512M', expiry: '04/2027', qty: 7, mrp: 49.00, ptr: 35.00, ptc: 44.00, status: 'Low' },
    { brand: 'Betadine Ointment 20g', generic: 'Povidone-Iodine 5% w/w', mfg: 'Win-Medicare', pack: '20 g Tube', batch: 'BT2603K', expiry: '07/2028', qty: 29, mrp: 136.00, ptr: 97.00, ptc: 122.00, status: 'In stock' }
  ];

  var tbody = document.getElementById('stockBody');
  var searchInput = document.getElementById('stockSearch');
  var countEl = document.getElementById('stockCount');
  var emptyState = document.getElementById('emptyState');

  function getChipClass(status) {
    if (status === 'In stock') return 'chip chip-in';
    if (status === 'Low') return 'chip chip-low';
    return 'chip chip-out';
  }

  function renderRows(query) {
    var q = (query || '').trim().toLowerCase();
    var filtered = sampleMedicines.filter(function (item) {
      if (!q) return true;
      return (
        item.brand.toLowerCase().indexOf(q) !== -1 ||
        item.generic.toLowerCase().indexOf(q) !== -1 ||
        item.mfg.toLowerCase().indexOf(q) !== -1 ||
        item.batch.toLowerCase().indexOf(q) !== -1 ||
        item.status.toLowerCase().indexOf(q) !== -1
      );
    });

    tbody.innerHTML = '';
    if (filtered.length === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
      filtered.forEach(function (item) {
        var tr = document.createElement('tr');
        tr.innerHTML =
          '<td><strong>' + item.brand + '</strong></td>' +
          '<td>' + item.generic + '</td>' +
          '<td>' + item.mfg + '</td>' +
          '<td>' + item.pack + '</td>' +
          '<td>' + item.batch + '</td>' +
          '<td>' + item.expiry + '</td>' +
          '<td>' + item.qty + '</td>' +
          '<td>Rs ' + item.ptr.toFixed(2) + '</td>' +
          '<td>Rs ' + item.ptc.toFixed(2) + '</td>' +
          '<td>Rs ' + item.mrp.toFixed(2) + '</td>' +
          '<td><span class="' + getChipClass(item.status) + '">' + item.status + '</span></td>';
        tbody.appendChild(tr);
      });
    }

    if (countEl) {
      countEl.textContent = filtered.length + ' / ' + sampleMedicines.length + ' medicines';
    }
  }

  renderRows('');

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderRows(searchInput.value);
    });
  }

  // 3. QR Code Generation (avoid exposing local file:// path)
  var qrContainer = document.getElementById('qrCodeBox');
  var qrUrlText = document.getElementById('qrUrlText');
  var pageUrl = window.location.protocol === 'file:'
    ? 'https://yourstore.vjsync.com'
    : window.location.href;

  if (qrUrlText) {
    qrUrlText.textContent = pageUrl;
  }

  if (qrContainer) {
    if (typeof QRCode !== 'undefined') {
      new QRCode(qrContainer, {
        text: pageUrl,
        width: 142,
        height: 142,
        colorDark: '#0f172a',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
      });
    } else {
      qrContainer.innerHTML = '<span style="font-size:12px;color:#475569;text-align:center;">QR preview loads online</span>';
    }
  }
})();
