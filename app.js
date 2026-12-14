function mountSteps(steps, jump) {
  var css = document.createElement('style');
  css.textContent = '#wt{position:fixed;left:0;top:0;bottom:0;width:248px;background:#FFFFFF;border-right:1px solid #E4E7EC;z-index:60;font-family:Inter,Figtree,system-ui,sans-serif;display:flex;flex-direction:column;transform:translateX(-100%);transition:transform .2s;box-shadow:0 0 30px rgba(16,24,40,.07)}'+
  '#wt.open{transform:none}#wt .h{display:flex;align-items:center;justify-content:space-between;padding:18px 16px 10px;font-weight:600;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#6B7280}'+
  '#wt .h button{background:none;border:0;color:#6B7280;cursor:pointer;font-size:18px;line-height:1;padding:2px 6px;border-radius:4px}'+
  '#wt .h button:hover{background:#F0F1F4;color:#1B2133}'+
  '#wt ol{list-style:none;margin:0;padding:4px 10px 16px;overflow:auto}#wt li{margin:0}'+
  '#wt li button{width:100%;display:flex;gap:10px;align-items:flex-start;text-align:left;background:none;border:0;color:#1B2133;font:inherit;font-size:13.5px;padding:9px 10px;border-radius:6px;cursor:pointer;line-height:19px}'+
  '#wt li button:hover{background:#F0F1F4}#wt li.on button{background:#F0F1F4;color:#3F5F8A}'+
  '#wt li i{flex:none;width:20px;height:20px;border-radius:50%;background:#EEF1F6;color:#3F5F8A;font-style:normal;font-size:11px;font-weight:600;display:flex;align-items:center;justify-content:center;margin-top:-1px}'+
  '#wt li.on i{background:#3F5F8A;color:#fff}'+
  '#wtb{position:fixed;left:20px;top:20px;z-index:19;background:#FFFFFF;color:#1B2133;border:1px solid #E4E7EC;border-radius:999px;padding:9px 14px;font:500 13px Inter,Figtree,system-ui,sans-serif;cursor:pointer;box-shadow:0 1px 4px rgba(16,24,40,.08);display:none}'+
  '#wtb:hover{border-color:#C9D2E0;color:#3F5F8A}#wtb.show{display:block}'+
  '@media(max-width:899px){#wtb.show{display:none}}'+
  'body.wt-pad{padding-left:248px}@media(max-width:760px){#wt{width:236px}body.wt-pad{padding-left:0}}';
  document.head.appendChild(css);
  var p = document.createElement('div'); p.id = 'wt'; p.setAttribute('aria-label', 'Walkthrough steps');
  p.innerHTML = '<div class="h"><span>Walkthrough</span><button type="button" aria-label="Hide steps" data-c>&times;</button></div><ol>' +
    steps.map(function (s, i) { return '<li><button type="button" data-i="' + i + '"><i>' + (i + 1) + '</i><span>' + s + '</span></button></li>'; }).join('') + '</ol>';
  var b = document.createElement('button'); b.id = 'wtb'; b.type = 'button'; b.textContent = 'Steps';
  document.body.appendChild(p); document.body.appendChild(b);
  function setOpen(o) { p.classList.toggle('open', o); document.body.classList.toggle('wt-pad', o); b.classList.toggle('show', !o); }
  p.addEventListener('click', function (e) {
    if (e.target.closest('[data-c]')) { setOpen(false); return; }
    var x = e.target.closest('[data-i]'); if (!x) return;
    var i = +x.getAttribute('data-i');
    [].forEach.call(p.querySelectorAll('li'), function (li, k) { li.classList.toggle('on', k === i); });
    jump(i);
    if (window.innerWidth <= 760) setOpen(false);
  });
  b.addEventListener('click', function () { setOpen(true); });
  setOpen(window.innerWidth >= 1000);
}

(function () {
  var S = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var P = {
    award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.6-7 8-7s8 2.5 8 7"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    bell: '<path d="M6 9a6 6 0 1112 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9zM10 20a2 2 0 004 0"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    bm: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    filter: '<path d="M4 7h16M7 12h10M10 17h4"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
    warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
    shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    edit: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/>',
    team: '<circle cx="9" cy="9" r="3.5"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20c0-3.5 3-5.5 6-5.5s6 2 6 5.5M16 15c3 0 5 1.8 5 5"/>',
    gift: '<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-3 0-5-1-4-3s4 1 4 3zm0 0c3 0 5-1 4-3s-4 1-4 3z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17v.5"/>',
    out: '<path d="M9 4H4v16h5M15 8l4 4-4 4M19 12H9"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v6h-4M14 18h2"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    cap: '<path d="M3 9l9-5 9 5-9 5-9-5zM7 11.5V16c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5v-4.5"/>',
    brief: '<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>'
  };
  function ic(n, sz, col) { return '<svg viewBox="0 0 24 24" ' + S + (sz ? ' width="' + sz + '" height="' + sz + '"' : '') + (col ? ' style="color:' + col + '"' : '') + '>' + P[n] + '</svg>'; }

  var BASE = [
    { id: 'fork', type: 'Certificate', name: 'Forklift Operator (OSHA 1910.178)', sub: 'Powered Industrial Trucks', iss: 'Peach State Distribution Center', issued: '03/14/2024', exp: '03/14/2027', cid: 'PS-2214' },
    { id: 'dl', type: 'License', name: "Georgia Driver's License, Class C", sub: 'Class C', iss: 'Georgia Department of Driver Services', issued: '06/02/2021', exp: '06/02/2029', cid: '' }
  ];
  var UM = [
    { id: 'nfpa', type: 'Certificate', name: 'NFPA 70E Qualified Person', sub: 'Electrical safety', iss: 'Southeast Electrical Safety Training', issued: '08/19/2025', exp: '08/19/2028', um: 1 },
    { id: 'osha30', type: 'Certificate', name: 'OSHA 30-Hour General Industry', sub: 'Outreach Training Program', iss: 'OSHA Outreach Training Program', issued: '05/07/2024', exp: '', um: 1 },
    { id: 'epa', type: 'License', name: 'EPA Section 608 Universal', sub: 'Refrigerant handling', iss: 'EPA', issued: '09/22/2019', exp: '', um: 1 },
    { id: 'plc', type: 'Certificate', name: 'PLC Troubleshooting: Allen-Bradley ControlLogix', sub: 'Unmudl Original', iss: 'West Georgia Technical College', issued: '11/03/2025', exp: '', um: 1 },
    { id: 'fanuc', type: 'Certificate', name: 'FANUC Robot Operations & Programming', sub: 'Teach pendant programming', iss: 'FANUC America Certified Education', issued: '02/11/2024', exp: '02/11/2029', um: 1 },
    { id: 'nims', type: 'Certificate', name: 'NIMS Industrial Technology Maintenance L1', sub: 'Credential', iss: 'National Institute for Metalworking Skills', issued: '04/30/2023', exp: '', um: 1 }
  ];
  var JOBS = [
    { id: 'ctpipe', src: 'ct', title: 'Pipefitting Crew Lead', co: 'Delta Pipefitters Shop 114', loc: 'Lake Charles, LA', mode: 'On-Site', pay: '$46 / hr', per: '$175 / day', type: 'Contract', shift: '8 hrs x 6 days', open: 4, posted: 'Posted today', need: ['osha30', 'nims'], pref: '', about: 'Delta Pipefitters Shop 114 is hiring for 4 positions on an industrial plant project in Lake Charles, LA. Work starts November 9, 2026. Fabricate and install process and mechanical pipe from isometrics, hydro-test and turn over spools with the paperwork complete, and keep the pipefitting scope on programme alongside the other trades on site.' },
    { id: 'ctmill', src: 'ct', title: 'Journeyman Millwright', co: 'Quarry Ridge Aggregate', loc: 'Reno, NV', mode: 'On-Site', pay: '$33 - $40 / hr', per: '$180 / day', type: 'Temporary', shift: 'Rotating shifts', open: 2, posted: 'Posted 1d ago', need: ['osha30', 'nfpa'], pref: '', about: 'Install, align and rebuild crushers, screens and conveyors at an aggregate plant outside Reno. Millwright-level precision on rotating equipment, laser alignment and vibration checks, with travel and per diem for the length of the project.' },
    { id: 'cthvac', src: 'ct', title: 'HVAC Installer', co: 'Harborline Mechanical', loc: 'Tacoma, WA', mode: 'On-Site', pay: '$34 - $40 / hr', per: '$125 / day', type: 'Full time', shift: 'Day shift, Mon to Fri', open: 3, posted: 'Posted 3d ago', need: ['epa', 'osha30'], pref: '', about: 'Install rooftop units, split systems and ductwork on commercial buildings across the Puget Sound area. EPA 608 certification is required for refrigerant work, and the crew runs a strict safety programme on every site.' },
    { id: 'bfxmaint', src: 'bf', title: 'Maintenance Technician II', co: 'Southern Polymer Components', loc: 'LaGrange, GA', mode: 'On-Site', pay: '$28 - $32 / hr', per: '', type: 'Full time', shift: 'Rotating 12-hour shifts', open: 2, posted: 'Posted 2d ago', need: ['nfpa', 'plc', 'osha30'], pref: 'Siemens S7 / TIA Portal', about: 'Keep injection moulding cells and automated assembly lines running on a three-shift moulding floor. You will troubleshoot PLC-controlled equipment, hydraulics and 480V systems, support the robotic cells and record all work in the CMMS.' },
    { id: 'bfxelec', src: 'bf', title: 'Industrial Electrician', co: 'Southline Constructors', loc: 'Columbus, GA', mode: 'On-Site', pay: '$34 - $41 / hr', per: '$95 / day', type: 'Contract', shift: '10 hrs x 5 days', open: 5, posted: 'Posted 4d ago', need: ['nfpa', 'osha30'], pref: '', about: 'Rough-in and terminate power and controls on a greenfield distribution centre. Conduit, cable tray, panel builds and motor connections, with NFPA 70E practice on every task and a per diem for electricians travelling in.' },
    { id: 'kia', src: 'un', title: 'Industrial Maintenance Technician', co: 'Kia Motors Manufacturing Georgia', loc: 'West Point, GA', mode: 'On-Site', pay: '$30 - $34 / hr', per: '', type: 'Full time', shift: 'Rotating 12-hour shifts', open: 3, posted: 'Posted 5d ago', need: ['nfpa', 'plc'], pref: 'Siemens S7 / TIA Portal', about: 'Diagnose and repair PLC-controlled equipment, robots, conveyors, presses and welding systems. Perform preventive and predictive maintenance and record all work in the CMMS. Follow lockout/tagout and NFPA 70E procedures on every job.' },
    { id: 'lake', src: 'un', title: 'Robotics Maintenance Technician', co: 'Lakeshore Automotive Seating', loc: 'LaGrange, GA', mode: 'On-Site', pay: '$29 - $33 / hr', per: '', type: 'Full time', shift: 'Permanent night shift', open: 2, posted: 'Posted 1w ago', need: ['fanuc', 'nfpa', 'osha30'], pref: '', about: 'Keep 40+ FANUC and Yaskawa robots running across seat-frame welding and assembly lines. You are the first responder for robot faults on nights and help the day crew plan preventive maintenance.' },
    { id: 'peach', src: 'un', title: 'Maintenance Technician', co: 'Peachtree Foods Packaging', loc: 'Newnan, GA', mode: 'On-Site', pay: '$26 - $29 / hr', per: '', type: 'Full time', shift: 'Day shift, 7 AM to 3:30 PM', open: 1, posted: 'Posted 1w ago', need: ['epa'], pref: '', about: 'Keep high-speed fillers, cartoners and palletizers running on a food packaging floor. Mechanical, electrical and refrigeration repairs as part of a small multi-craft team.' },
    { id: 'river', src: 'un', title: 'Electro-Mechanical Technician', co: 'Riverbend Logistics', loc: 'Union City, GA', mode: 'On-Site', pay: '$27 - $31 / hr', per: '', type: 'Full time', shift: 'Weekend, Fri to Sun 12-hour', open: 2, posted: 'Posted 2w ago', need: ['nfpa', 'osha30'], pref: '', about: 'Support 12 miles of conveyor and high-speed sortation in a large Southeast fulfillment center. Diagnose electrical and mechanical faults fast to keep orders moving on peak weekends.' }
  ];
  var LOGO = {
    ctpipe: ['#123B63', '<path d="M4 20h16L12 5z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><path d="M8.6 15.6h6.8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'],
    ctmill: ['#5B6472', '<rect x="4" y="6.5" width="16" height="3.4" rx="1.7" fill="#fff"/><rect x="4" y="12" width="12" height="3.4" rx="1.7" fill="#fff" opacity=".82"/><rect x="4" y="17.5" width="8" height="3.4" rx="1.7" fill="#fff" opacity=".62"/>'],
    cthvac: ['#0E6E6E', '<path d="M3 14.5c3-4.5 6 4.5 9 0s6 4.5 9 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M3 8.5c3-4.5 6 4.5 9 0s6 4.5 9 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>'],
    bfxmaint: ['#4B2E83', '<path d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.4" fill="#fff"/>'],
    bfxelec: ['#1F2937', '<path d="M6.5 5l6 7-6 7M13.5 5l6 7-6 7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'],
    kia: ['#BB162B', '<text x="12" y="16.8" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="12" font-weight="800" fill="#fff">K</text>'],
    lake: ['#1D4ED8', '<rect x="6.5" y="4" width="11" height="9.5" rx="2" fill="#fff"/><rect x="4.5" y="14.5" width="15" height="4.5" rx="2" fill="#fff" opacity=".78"/>'],
    peach: ['#0F7A4A', '<path d="M19.5 4.5C19.5 13 13 19.5 4.5 19.5 4.5 11 11 4.5 19.5 4.5z" fill="#fff"/>'],
    river: ['#C2410C', '<path d="M4 12h11l-3-3M20 12H9l3 3" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>']
  };
  function logoTile(id, cls) { var l = LOGO[id] || ['#4A5068', '<circle cx="12" cy="12" r="5" fill="#fff"/>']; return '<div class="' + (cls || 'jlogo') + '" style="background:' + l[0] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + l[1] + '</svg></div>'; }
  function srcLabel(s) { return s === 'ct' ? 'Construction Traveler' : s === 'bf' ? 'BuilderFax' : 'Unmudl'; }
  function matchLine(j) { var n = j.need.filter(has).length; return '<span class="jmatch' + (n === j.need.length ? '' : ' no') + '">' + n + ' of ' + j.need.length + ' credentials</span>'; }
  var COURSE = { title: 'Siemens S7-1500 and TIA Portal Fundamentals', by: 'West Georgia Technical College', meta: '6 weeks, online. Industry credential on completion.' };
  var NEWS = [
    { t: 'Want Better Pay? Become a Certified Rigger', d: 'Sep 15', x: 'Rigging is one of the fastest ways for laborers to move into a higher-paying specialty, with NCCCO certification opening the door to crane and lift crews across the country.' },
    { t: '7 Certifications you need to get hired in 2026', d: 'Sep 15', x: 'What certifications do you need to get hired in 2026? Check out the list of 7 construction certifications you should have on your resume this year.' }
  ];

  var st = { tab: 'cred', pill: 'all', screen: null, job: null, cred: null, imported: UM.map(function (c) { return c.id; }), banner: true, drawer: false, sheet: null, toast: '', applied: [], share: true, consent: false, cconsent: false, enrolled: false, epill: 'all', jpill: 'all' };
  var app = document.getElementById('app');

  function all() { return BASE.concat(UM.filter(function (c) { return st.imported.indexOf(c.id) > -1; })); }
  function has(id) { return st.imported.indexOf(id) > -1; }
  function um(id) { return UM.filter(function (c) { return c.id === id; })[0]; }
  function metN(j) { return j.need.filter(has).length; }
  function expired(c) { return c.exp && new Date(c.exp) < new Date('2026-12-09'); }

  function hdr(right) {
    return '<div class="hdr"><div class="av">RM</div><div class="hi">Hi, Ryan!</div>' + right + '</div>';
  }
  var bellMenu = '<button class="ib" data-a="bell">' + ic('bell') + '</button><button class="ib" data-a="drawer">' + ic('menu') + '</button>';
  var bmBell = '<button class="ib" data-a="noop">' + ic('bm') + '<span class="dot"></span></button><button class="ib" data-a="bell">' + ic('bell') + '</button>';

  function credCard(c) {
    var flag = c.um ? '<span class="cflag" style="color:#12B76A">' + ic('shield', 22) + '</span>' : (expired(c) ? '<span class="cflag" style="color:#EE3B30">' + ic('warn', 20) + '</span>' : '');
    var e = c.exp ? (expired(c) ? '<span class="exp">' + c.exp + ' ' + ic('warn', 13) + '</span>' : '<b>' + c.exp + '</b>') : '<b>No expiry</b>';
    return '<div class="card" data-a="cred" data-id="' + c.id + '"><div class="crow"><div class="thumb">' + ic('award', 34, '#fff') + '</div><div class="cmeta"><div class="iss">' + c.iss + '</div><div class="ctitle">' + c.name + '</div><div class="csub">' + c.sub + '</div>' + (c.um ? '<span class="fromum">' + ic('link', 12) + 'From Unmudl</span>' : '') + '</div></div>' + flag +
      '<div class="facts"><div class="fact">Type<b>' + c.type + '</b></div><div class="fact">Issued<b>' + c.issued + '</b></div><div class="fact">Expired' + (c.exp ? '' : '') + '<br>' + e + '</div></div></div>';
  }

  function credTab() {
    var list = all();
    var certs = list.filter(function (c) { return c.type === 'Certificate'; }), lic = list.filter(function (c) { return c.type === 'License'; });
    var shown = st.pill === 'cert' ? certs : st.pill === 'lic' ? lic : list;
    var h = hdr(bellMenu);
    if (st.imported.length) {
      h += '<div class="syncbar">' + ic('shield', 16) + '<span><b>Imported from Unmudl</b> on Oct 25, 2026: ' + UM.length + ' credentials, every one verified with the issuer. New credentials sync on their own.</span></div>';
    } else if (st.banner) {
      h += '<div class="banner" data-a="connect"><b>Connect Unmudl ' + ic('chev', 16) + '</b><p>One consent brings in every credential and your profile. Nothing to pick, nothing to type.</p><button class="x" data-a="dismiss">' + ic('x', 16) + '</button></div>';
    }
    h += '<div class="pills"><button class="pill ' + (st.pill === 'all' ? 'on' : '') + '" data-a="pill" data-id="all">All (' + list.length + ')</button><button class="pill ' + (st.pill === 'cert' ? 'on' : '') + '" data-a="pill" data-id="cert">Certificates (' + certs.length + ')</button><button class="pill ' + (st.pill === 'lic' ? 'on' : '') + '" data-a="pill" data-id="lic">Licenses (' + lic.length + ')</button></div>';
    h += '<div class="list">' + shown.map(credCard).join('') + '</div>';
    return '<div class="screen">' + h + '</div><div class="fab"><button class="addnew" data-a="add">' + ic('plus', 22) + 'Add New</button><button class="round" data-a="noop">' + ic('search', 22) + '</button><button class="round" data-a="noop">' + ic('filter', 22) + '</button></div>';
  }

  function jobPost(j) {
    var m = st.imported.length
      ? '<div class="match m-ok">' + ic('shield', 18) + metN(j) + ' of ' + j.need.length + ' required credentials verified</div>'
      : '<div class="match m-no">' + ic('shield', 18) + 'Import your Unmudl credentials to see your match</div>';
    return '<div class="post"><div class="ph"><div class="pav" style="background:#EEE8F3;color:#4E2A6E">UN</div><div><div class="pn">UNMUDL</div><div class="pd">Dec 8</div></div></div>' +
      '<div class="pt2">' + j.title + ' at ' + j.co + '</div><div class="pdsc">' + j.loc + '. ' + j.type + ', ' + j.shift + '.</div>' + m +
      '<div class="pfoot"><div class="l" data-a="job" data-id="' + j.id + '">' + ic('ext', 22) + 'View Job</div>' + (st.applied.indexOf(j.id) > -1 ? '<span class="pd" style="font-weight:600">On Unmudl</span>' : '') + ic('bm', 22) + ic('share', 22) + '</div></div>';
  }
  function coursePost() {
    return '<div class="post"><div class="ph"><div class="pav" style="background:#EEE8F3;color:#4E2A6E">UN</div><div><div class="pn">UNMUDL</div><div class="pd">Dec 7</div></div></div>' +
      '<div class="pt2">' + COURSE.title + '</div><div class="pdsc">' + COURSE.by + '. ' + COURSE.meta + ' Preferred by Kia Motors Manufacturing Georgia.</div>' +
      '<div class="pfoot"><div class="l" data-a="enroll">' + ic('ext', 22) + (st.enrolled ? 'Enrolled on Unmudl' : 'Enroll on Unmudl') + '</div>' + ic('bm', 22) + ic('share', 22) + '</div></div>';
  }
  function newsPost(n) {
    return '<div class="post"><div class="ph"><div class="pav">BU</div><div><div class="pn">BUILDERFAX</div><div class="pd">' + n.d + '</div></div></div><div class="pt2">' + n.t + '</div><div class="pdsc">' + n.x.slice(0, 95) + '... <span class="more">more</span></div><div class="pimg" style="background:#E5E7EB"></div><div class="pfoot"><div class="l">' + ic('ext', 22) + 'Open Link</div>' + ic('bm', 22) + ic('share', 22) + '</div></div>';
  }
  function exploreTab() {
    var p = ['all', 'course'], lab = { all: 'All', course: 'Courses' };
    var h = hdr(bmBell) + '<div class="pills" style="padding-top:6px;padding-bottom:12px">' + p.map(function (k) { return '<button class="pill ' + (st.epill === k ? 'on' : '') + '" data-a="epill" data-id="' + k + '">' + lab[k] + '</button>'; }).join('') + '</div><div style="height:8px;background:#F0F1F4"></div>';
    if (st.epill === 'all') h += coursePost() + newsPost(NEWS[0]) + newsPost(NEWS[1]);
    if (st.epill === 'course') h += coursePost();
    return '<div class="screen">' + h + '<div style="height:20px"></div></div>';
  }
  function profileTab() {
    var n = all().length;
    return '<div class="screen">' + (st.screen === 'profile' ? '<div class="top"><button class="circ" data-a="back">' + ic('back', 22) + '</button><div class="topt">Profile</div></div>' : '<div class="pt">Profile</div>') + '<div class="ring">RM<i>' + ic('edit', 18) + '</i></div><div style="text-align:center;font-size:24px;font-weight:600;color:#1B2133">Ryan Mitchell</div>' +
      '<div class="stats"><div><b>8<small style="font-size:16px;font-weight:500">yr</small></b>Work Experience</div><div><b>' + n + '</b>Credentials</div></div>' +
      '<div class="pad" style="display:flex;gap:10px;margin-bottom:18px"><button class="btn line" style="flex:1" data-a="noop">' + ic('share', 20) + ' &nbsp;Share Profile</button><button class="circ" style="border-radius:50%" data-a="noop">' + ic('qr', 22) + '</button></div>' +
      '<div style="height:8px;background:#F0F1F4"></div><div style="display:flex;justify-content:space-between;padding:20px 16px 8px;font-size:17px;font-weight:600"><span>Personal Details</span>' + ic('edit', 22) + '</div>' +
      [['Email', 'ryan.mitchell@example.com'], ['City', 'LaGrange, GA'], ['Language', 'English']].map(function (r) { return '<div class="kv"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') +
      '<div style="height:8px;background:#F0F1F4;margin-top:14px"></div><div style="padding:20px 16px 8px;font-size:17px;font-weight:600">Work Experience</div>' +
      [['Industrial Maintenance Technician II', 'Southern Polymer Components, Jun 2021 to Present'], ['Industrial Maintenance Technician', 'Peach State Distribution Center, Mar 2018 to May 2021'], ['Power-Generation Equipment Repairer', 'U.S. Army, Jul 2012 to Jun 2016']].map(function (r) { return '<div style="padding:8px 16px"><div style="font-weight:600;font-size:15px;color:#1B2133">' + r[0] + '</div><div class="csub">' + r[1] + '</div></div>'; }).join('') + '<div style="height:20px"></div></div>';
  }
  function settingsTab() {
    var cbx = function (t) { return '<div style="display:flex;gap:14px;align-items:center;padding:9px 16px;font-size:17px;font-weight:500"><div class="cb on">' + ic('check', 14, '#fff') + '</div>' + t + '</div>'; };
    return '<div class="screen"><div class="pt" style="border:0">Settings</div><div class="sec">Language Preferences</div><div class="pad" style="padding-top:10px"><div class="sub" style="margin-bottom:8px;font-size:16px">Select your language preference:</div><div style="display:flex;background:#EEF0F4;border-radius:40px;padding:4px"><div style="flex:1;text-align:center;background:#141416;color:#fff;border-radius:36px;padding:14px;font-weight:600">English</div><div style="flex:1;text-align:center;padding:14px;color:#4A5068;font-weight:600">Español</div></div></div>' +
      '<div class="sec" style="margin-top:16px">Connected Accounts</div><div class="pad" style="padding-top:12px;padding-bottom:12px;display:flex;align-items:center;gap:12px"><div class="umlogo" style="font-size:20px">unmudl<i style="width:10px;height:2px;margin-top:4px"></i></div><div style="flex:1;font-size:14px;color:#6B7280">' + (st.imported.length ? 'Connected' : 'Not connected') + '</div>' + (st.imported.length ? '' : '<button class="btn" style="width:auto;height:38px;padding:0 16px;font-size:14px" data-a="connect">Connect</button>') + '</div>' +
      '<div class="sec" style="margin-top:8px">Profile &amp; Credential Sharing</div><div style="padding:8px 0"><div class="sub" style="padding:0 16px 6px;font-size:16px">Select what appears when someone visits your shared profile link:</div>' + cbx('Credentials') + cbx('Work Experience') + cbx('Email') + '</div>' +
      '<div class="pad"><button class="btn line" data-a="noop">' + ic('share', 20) + ' &nbsp;Share Profile</button></div><div style="border-top:1px solid #E4E7EC;margin-top:16px;padding:16px;display:flex;gap:12px;font-weight:600;font-size:17px">' + ic('out', 24) + 'Log Out</div><div style="border-top:1px solid #E4E7EC;border-bottom:1px solid #E4E7EC;padding:16px;display:flex;gap:12px;font-weight:600;font-size:17px;color:#EE3B30">' + ic('trash', 24) + 'Delete Account</div></div>';
  }

  function credDetail(c) {
    var kv = function (k, v) { return '<div class="k">' + k + '</div><div class="v">' + (v || '<span style="color:#9AA1AE">Edit to complete</span>') + '</div>'; };
    return '<div class="screen" style="background:#F0F1F4"><div class="top"><button class="circ" data-a="back">' + ic('back', 22) + '</button><div style="flex:1"></div><button class="circ" data-a="noop">' + ic('qr', 22) + '</button><button class="circ" data-a="noop"><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg></button></div>' +
      '<div style="background:#fff;margin:0 16px 20px;border-radius:16px;padding:16px;box-shadow:0 2px 10px rgba(0,0,0,.08)"><div class="crow"><div class="thumb">' + ic('award', 34, '#fff') + '</div><div class="cmeta"><div class="iss">' + c.iss + '</div><div class="ctitle">' + c.name + '</div><div class="csub">' + c.sub + '</div></div></div>' +
      '<div class="facts"><div class="fact">Type<b>' + c.type + '</b></div><div class="fact">Issued<b>' + c.issued + '</b></div><div class="fact">Expired<br>' + (c.exp ? '<b>' + c.exp + '</b>' : '<b>No expiry</b>') + '</div></div>' +
      (c.um ? '<div class="vrow">' + ic('shield', 20) + 'Verified with issuer, via Unmudl</div>' : '') +
      '<button class="btn line" style="margin-top:14px;height:46px;background:#F5F6F8">Edit Credential</button>' +
      '<div style="font-size:19px;font-weight:600;margin:22px 0 4px;color:#1B2133;border-bottom:1px solid #E4E7EC;padding-bottom:8px">Credential Details</div><div class="dl">' + kv('Credential Type*', c.type) + kv('Credential Name*', c.name) + kv('Credential Sub-Title', c.sub) + kv('Issuing Authority*', c.iss) + kv('Credential ID', c.um ? 'Private' : c.cid) + kv('Issue Date*', c.issued) + kv('Expiration Date', c.exp || 'Does not expire') + '</div></div></div>';
  }

  function addScreen() {
    return '<div class="screen"><div class="top"><button class="ib" data-a="back">' + ic('back', 24) + '</button><div class="topt">Add Credential</div></div><div class="pad">' +
      '<div class="imp"><div class="ic">' + ic('cap', 22, '#3F5F8A') + '</div><div><b>Import from Unmudl</b><p>Bring in the verified certificates and training you earned on Unmudl. No typing needed.</p><button class="btn" data-a="connect">Import credentials</button></div></div>' +
      ['Credential Type*', 'Credential Name*', 'Credential Sub-Title', 'Issuing Authority*', 'Credential ID', 'Issue Date*'].map(function (l, i) { return '<label class="f">' + l + '</label><div class="inp"><span>' + ['Select Credential Type', 'Enter Credential Name', 'Enter Credential Sub-Title', 'Select Issuing Authority', 'Enter Credential ID', 'Select Issue Date'][i] + '</span>' + (i === 0 || i === 3 ? ic('down', 20, '#6B7280') : i === 5 ? ic('cal', 20, '#6B7280') : '') + '</div>'; }).join('') +
      '<div style="height:24px"></div><button class="btn" data-a="back">Save</button><div style="height:24px"></div></div></div>';
  }
  function connectScreen() {
    return '<div class="screen"><div class="top"><button class="ib" data-a="back">' + ic('back', 24) + '</button><div class="topt">Connect Unmudl</div></div><div class="pad"><div class="center"><div class="umlogo">unmudl<i></i></div><div style="font-size:22px;font-weight:700;margin:18px 0 6px;color:#1B2133">One consent, then it is done</div><div class="sub">You connect Unmudl once. Everything you have earned there comes across at the same moment, and anything new syncs as you earn it.</div></div>' +
      '<div class="card2" style="margin-top:20px"><div style="font-weight:600;font-size:15px;margin-bottom:6px">BuilderFax receives, in one go</div>' +
      ['Your name, email and phone number', 'All ' + UM.length + ' credentials, verified with the issuer', 'Your Unmudl profile: trade, skills, work history and courses'].map(function (t) { return '<div class="li"><span style="color:#12B76A">' + ic('check', 18) + '</span>' + t + '</div>'; }).join('') +
      '<div class="sub" style="margin-top:8px;font-size:13px">Credential IDs stay private. You can disconnect at any time in Settings.</div></div>' +
      '<div class="ln" data-a="cctgl" style="border:0;align-items:flex-start"><div class="cb ' + (st.cconsent ? 'on' : '') + '">' + ic('check', 14, '#fff') + '</div><div class="csub" style="margin-top:0">I agree to share my Unmudl credentials and profile with BuilderFax, and I accept the Terms of Use and the Privacy Policy.</div></div>' +
      '<div style="height:8px"></div><button class="btn" data-a="doconnect" ' + (st.cconsent ? '' : 'disabled') + '>Connect and import everything</button><div style="height:24px"></div></div></div>';
  }
  function jobCard(j) {
    return '<div class="jcard" data-a="job" data-id="' + j.id + '"><div class="jtop">' + logoTile(j.id) +
      '<div style="flex:1;min-width:0"><div class="jco">' + j.co + '</div><div class="jloc">' + j.loc + ' &bull; ' + j.mode + '</div></div>' +
      '<button class="jbm" data-a="noop">' + ic('bm', 22) + '</button></div>' +
      '<div class="jtitle">' + j.title + '</div>' +
      '<div class="jfacts"><div class="jf">PAY<b>' + j.pay + '</b></div><div class="jf">PER DIEM<b>' + (j.per || '&mdash;') + '</b></div><div class="jf">JOB TYPE<b>' + j.type + '</b></div></div>' +
      '<div class="jfoot"><span class="jsrc s-' + j.src + '">' + srcLabel(j.src) + '</span>' + (st.imported.length ? matchLine(j) : '') + '<span class="jposted">' + j.posted + '</span></div></div>';
  }
  function jobsTab() {
    var keys = ['all', 'ct', 'bf', 'un'], lab = { all: 'All jobs', ct: 'Construction Traveler', bf: 'BuilderFax', un: 'Unmudl' };
    var list = JOBS.filter(function (j) { return st.jpill === 'all' || j.src === st.jpill; });
    var h = '<div class="pt" style="border:0;padding-bottom:2px">Jobs</div><div class="pad"><div class="sub" style="font-size:13.5px">Openings from Construction Traveler, BuilderFax and Unmudl in one place.</div></div>';
    h += '<div class="pills wrap">' + keys.map(function (k) { var n = k === 'all' ? JOBS.length : JOBS.filter(function (j) { return j.src === k; }).length; return '<button class="pill ' + (st.jpill === k ? 'on' : '') + '" data-a="jpill" data-id="' + k + '">' + lab[k] + ' (' + n + ')</button>'; }).join('') + '</div>';
    h += '<div style="padding:0 16px 24px">' + list.map(jobCard).join('') + '</div>';
    return '<div class="screen" style="background:#F7F8FA">' + h + '</div>';
  }
  function jobScreen() {
    var j = JOBS.filter(function (x) { return x.id === st.job; })[0];
    var need = st.imported.length ? '<div class="card2"><div style="font-weight:600;margin-bottom:4px">Your credentials for this job</div><div class="sub" style="font-size:13px;margin-bottom:6px">' + metN(j) + ' of ' + j.need.length + ' required credentials verified</div>' +
      j.need.map(function (id) { return '<div class="li"><span style="color:' + (has(id) ? '#12B76A' : '#B54708') + '">' + ic(has(id) ? 'check' : 'warn', 18) + '</span>' + um(id).name + '</div>'; }).join('') +
      (j.pref ? '<div class="li"><span style="color:#B54708">' + ic('warn', 18) + '</span><span>Preferred: ' + j.pref + '. <a data-a="tolearn" style="color:#FD6A3E;font-weight:600;cursor:pointer">Find a course</a></span></div>' : '') + '</div>'
      : '<div class="match m-no" style="margin:12px 0">' + ic('shield', 18) + 'Connect Unmudl to see your credential match</div>';
    var done = st.applied.indexOf(j.id) > -1;
    return '<div class="screen"><div class="top"><button class="circ" data-a="back">' + ic('back', 22) + '</button><div style="flex:1"></div><span class="jsrc s-' + j.src + '">' + srcLabel(j.src) + '</span></div><div class="pad">' +
      logoTile(j.id) + '<div style="font-size:22px;font-weight:700;color:#1B2133;line-height:1.25;margin-top:10px">' + j.title + '</div>' +
      '<div class="sub" style="margin-top:4px;font-size:15px;font-weight:600;color:#30374F">' + j.co + '</div>' +
      '<div class="sub">' + j.loc + ' &bull; ' + j.mode + ' &bull; ' + j.type + '</div>' +
      '<div class="jfacts" style="border-top:0;padding-top:0"><div class="jf">PAY<b>' + j.pay + '</b></div><div class="jf">PER DIEM<b>' + (j.per || '&mdash;') + '</b></div><div class="jf">SHIFT<b>' + j.shift + '</b></div><div class="jf">OPENINGS<b>' + j.open + '</b></div></div>' + need +
      '<div style="font-size:17px;font-weight:600;margin:16px 0 6px;color:#1B2133">About the role</div><div style="font-size:15px;line-height:1.5;color:#4A5068">' + j.about + '</div><div style="height:20px"></div>' +
      (done ? '<button class="btn" disabled>Application sent</button>' : '<button class="btn" data-a="apply">Apply now</button>') +
      '<div style="height:10px"></div><button class="btn line" data-a="browse">Browse more jobs on Unmudl</button>' +
      '<div class="sub" style="font-size:12.5px;margin-top:10px;text-align:center">Applying happens right here in BuilderFax. Nothing else to fill in.</div><div style="height:30px"></div></div></div>';
  }
  function learnScreen() {
    return '<div class="screen"><div class="top"><button class="circ" data-a="back">' + ic('back', 22) + '</button></div><div class="pad"><div style="font-size:22px;font-weight:700;color:#1B2133">' + COURSE.title + '</div></div></div>';
  }

  function sheetHtml() {
    var s = st.sheet; if (!s) return '';
    var j = st.job ? JOBS.filter(function (x) { return x.id === st.job; })[0] : null;
    var b = '';
    if (s === 'apply') {
      b = '<h3>Apply to ' + j.co + '</h3><div class="sub" style="margin-bottom:12px">' + j.title + ' &bull; ' + j.loc + '</div><div class="card2" style="margin-top:0"><div style="font-weight:600;margin-bottom:4px">The employer receives</div>' +
        '<div class="li"><span style="color:#12B76A">' + ic('check', 18) + '</span>Your BuilderFax work profile: contact details, skills and experience</div>' +
        (st.imported.length ? '<div class="li"><span style="color:#12B76A">' + ic('check', 18) + '</span>' + st.imported.length + ' verified credentials with name, issuer and dates (IDs stay private)</div>' : '') + '</div>' +
        '<div class="ln" data-a="tglconsent" style="border:0"><div class="cb ' + (st.consent ? 'on' : '') + '">' + ic('check', 14, '#fff') + '</div><div class="csub" style="margin-top:0">I agree to share my BuilderFax work profile and verified credentials with ' + j.co + ' and have read the Job Applicant Privacy Policy.</div></div>' +
        '<div style="height:8px"></div><button class="btn" data-a="submit" ' + (st.consent ? '' : 'disabled') + '>Submit application</button><div style="height:10px"></div><button class="btn line" data-a="closesheet">Cancel</button>';
    } else if (s === 'applied') {
      b = '<div class="center"><div class="bigok">' + ic('check', 32, '#067647') + '</div><h3>Application sent</h3><div class="sub" style="margin-bottom:18px">' + j.co + ' has your application for ' + j.title + '. Your BuilderFax work profile and verified credentials went with it.</div><button class="btn" data-a="closesheet">Done</button><div style="height:10px"></div><button class="btn line" data-a="browse">Browse more jobs on Unmudl</button></div>';
    } else if (s === 'browse') {
      b = '<div class="center"><div class="umlogo">unmudl<i></i></div><h3 style="margin-top:14px">Browse more on Unmudl</h3><div class="sub" style="margin-bottom:18px">Unmudl lists every job on the network, including courses that add credentials to your BuilderFax wallet. Your BuilderFax profile comes with you.</div><button class="btn" data-a="dounmudl">Open Unmudl job board</button><div style="height:10px"></div><button class="btn line" data-a="closesheet">Stay in BuilderFax</button></div>';
    } else if (s === 'enroll') {
      b = '<div class="center"><div class="umlogo">unmudl<i></i></div><h3 style="margin-top:14px">Continue on Unmudl</h3><div class="sub" style="margin-bottom:18px">Finish enrollment on Unmudl. When you complete the course, the credential is added to your BuilderFax wallet as verified.</div><button class="btn" data-a="doenroll">Continue to Unmudl</button><div style="height:10px"></div><button class="btn line" data-a="closesheet">Cancel</button></div>';
    }
    return '<div class="scrim" data-a="scrim"><div class="sheet">' + b + '</div></div>';
  }
  function drawerHtml() {
    if (!st.drawer) return '';
    var it = function (i, t, a) { return '<div class="di" data-a="' + (a || 'noop') + '">' + ic(i) + '<span>' + t + '</span>' + ic('chev') .replace('<svg', '<svg class="ch"') + '</div>'; };
    return '<div class="scrim" style="z-index:24;align-items:stretch" data-a="closedrawer"></div><div class="drawer"><div class="dh"><span data-a="closedrawer" style="cursor:pointer">' + ic('x', 24) + '</span>Menu</div><div class="dsh"><span style="color:#4A5068">' + ic('share', 24) + '</span><div><b>Share Profile</b><span>Review Share settings before sharing</span></div></div><div class="ds">Account</div>' +
      it('gear', 'Settings', 'gotoset') + it('team', 'My Organizations') + it('doc', 'Import from Resume') + it('user', 'Profile', 'goprofile') + it('gift', 'Invite a friend') + it('help', 'Support') +
      '<div class="dft"><div class="av" style="width:44px;height:44px">RM</div><div><b>Ryan Mitchell</b><span>ryan.mitchell@example.com</span></div></div></div>';
  }
  function tabsHtml() {
    var t = [['cred', 'award', 'Credentials'], ['explore', 'globe', 'Explore'], ['jobs', 'brief', 'Jobs'], ['settings', 'gear', 'Settings']];
    return '<div class="tabs">' + t.map(function (x) { return '<button class="tab ' + (st.tab === x[0] ? 'on' : '') + '" data-a="tab" data-id="' + x[0] + '">' + ic(x[1]) + x[2] + '</button>'; }).join('') + '</div>';
  }

  function render() {
    var body, tabs = true;
    if (st.screen === 'detail') { body = credDetail(all().concat(UM).filter(function (c) { return c.id === st.cred; })[0]); tabs = false; }
    else if (st.screen === 'add') { body = addScreen(); tabs = false; }
    else if (st.screen === 'connect') { body = connectScreen(); tabs = false; }
    else if (st.screen === 'profile') { body = profileTab(); tabs = false; }
    else if (st.screen === 'job') { body = jobScreen(); tabs = false; }
    else body = st.tab === 'cred' ? credTab() : st.tab === 'explore' ? exploreTab() : st.tab === 'jobs' ? jobsTab() : settingsTab();
    var scroll = app.querySelector('.screen'), top = scroll ? scroll.scrollTop : 0;
    app.innerHTML = body + (tabs ? tabsHtml() : '') + drawerHtml() + sheetHtml() + (st.toast ? '<div class="toast">' + ic('check', 20, '#3DE0A8') + st.toast + '</div>' : '');
    var sc = app.querySelector('.screen'); if (sc && !st.reset) sc.scrollTop = top; st.reset = false;
  }
  var stack = [];
  function go(s) { stack.push({ screen: st.screen, tab: st.tab, job: st.job }); st.screen = s; st.reset = true; }
  function back() { var p = stack.pop() || { screen: null }; st.screen = p.screen; if (p.tab) st.tab = p.tab; st.reset = true; }
  function toast(t) { st.toast = t; render(); setTimeout(function () { st.toast = ''; render(); }, 2600); }

  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-a]'); if (!el) return;
    var a = el.getAttribute('data-a'), id = el.getAttribute('data-id');
    if (a === 'scrim' && e.target !== el) return;
    switch (a) {
      case 'tab': st.tab = id; st.screen = null; stack = []; st.reset = true; break;
      case 'pill': st.pill = id; break;
      case 'epill': st.epill = id; break;
      case 'dismiss': e.stopPropagation(); st.banner = false; break;
      case 'cred': st.cred = id; go('detail'); break;
      case 'add': go('add'); break;
      case 'connect': st.drawer = false; st.cconsent = false; go('connect'); break;
      case 'cctgl': st.cconsent = !st.cconsent; break;
      case 'doconnect': st.imported = allIds(); st.cconsent = false; stack = []; st.screen = null; st.tab = 'cred'; st.reset = true; render(); toast(UM.length + ' credentials and your Unmudl profile imported'); return;
      case 'goprofile': st.drawer = false; go('profile'); break;
      case 'jpill': st.jpill = id; break;
      case 'browse': st.sheet = 'browse'; break;
      case 'dounmudl': st.sheet = null; render(); toast('Opening Unmudl. Your BuilderFax profile comes with you.'); return;
      case 'back': back(); break;
      case 'job': st.job = id; go('job'); break;
      case 'apply': st.consent = false; st.share = true; st.sheet = 'apply'; break;
      case 'tglshare': st.share = !st.share; break;
      case 'tglconsent': st.consent = !st.consent; break;
      case 'submit': st.applied.push(st.job); st.sheet = 'applied'; break;
      case 'closesheet': st.sheet = null; break;
      case 'scrim': st.sheet = null; break;
      case 'enroll': if (!st.enrolled) st.sheet = 'enroll'; break;
      case 'doenroll': st.enrolled = true; st.sheet = null; break;
      case 'tolearn': stack = []; st.screen = null; st.tab = 'explore'; st.epill = 'course'; st.reset = true; break;
      case 'drawer': st.drawer = true; break;
      case 'closedrawer': st.drawer = false; break;
      case 'gotoset': st.drawer = false; st.tab = 'settings'; st.screen = null; st.reset = true; break;
      default: return;
    }
    render();
  });
    var STEPS = ['Onboarding: one consent connects Unmudl', 'Credentials arrive already verified', 'Jobs from all three sources', 'Job detail and credential match', 'Apply from BuilderFax', 'Browse more opportunities on Unmudl', 'Courses: enroll on Unmudl', 'Settings: connected account'];
  function allIds() { return UM.map(function (c) { return c.id; }); }
  function baseState() { st.screen = null; st.tab = 'cred'; st.sheet = null; st.drawer = false; st.job = null; st.cred = null; st.imported = allIds(); st.banner = true; st.applied = []; st.enrolled = false; st.epill = 'all'; st.pill = 'all'; st.jpill = 'all'; st.consent = false; st.cconsent = false; st.share = true; st.toast = ''; stack = []; st.reset = true; }
  function jump(i) {
    baseState();
    if (i === 0) { st.imported = []; stack = [{ screen: null, tab: 'cred' }]; st.screen = 'connect'; st.tab = 'cred'; }
    if (i === 1) { st.tab = 'cred'; }
    if (i === 2) { st.tab = 'jobs'; }
    if (i === 3 || i === 4) { st.tab = 'jobs'; stack = [{ screen: null, tab: 'jobs' }]; st.job = 'ctpipe'; st.screen = 'job'; }
    if (i === 4) st.sheet = 'apply';
    if (i === 5) { st.tab = 'jobs'; stack = [{ screen: null, tab: 'jobs' }]; st.job = 'ctpipe'; st.screen = 'job'; st.sheet = 'browse'; }
    if (i === 6) { st.tab = 'explore'; st.epill = 'course'; st.sheet = 'enroll'; }
    if (i === 7) st.tab = 'settings';
    render();
  }
  mountSteps(STEPS, jump);
  render();
})();
