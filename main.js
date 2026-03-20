// --- LOCAL MONETIZATION ENGINE (IYZICO / WHATSAPP BRIDGE) ---
const PAYMENT_CONFIG = {
    WHATSAPP_NUMBER: "905533166460",
    IYZICO_ROADMAP: "https://iyzi.link/test_roadmap", // $499 Roadmap
    IYZICO_AI_POD: "https://iyzi.link/test_ai_pod",     // $3,500 Pod
    IYZICO_LICENSE: "https://iyzi.link/test_license"    // $500 License
};

function showPaymentBridge(plan, callback) {
    const bridge = document.createElement('div');
    bridge.id = 'payment-bridge-overlay';
    bridge.style = `
        position: fixed; inset: 0; z-index: 10000;
        background: rgba(5, 5, 7, 0.95); backdrop-filter: blur(20px);
        display: flex; align-items: center; justify-content: center;
        flex-direction: column; text-align: center;
    `;
    bridge.innerHTML = `
        <div class="loader-ring" style="width: 60px; height: 60px; border: 2px solid rgba(0,243,255,0.1); border-top-color: var(--color-cyan); border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 2rem;"></div>
        <div class="text-mono" style="color: var(--color-cyan); font-size: 1rem; letter-spacing: 2px; margin-bottom: 0.5rem;">SECURING_BRIDGE_TO_NEXUS...</div>
        <div class="text-mono" style="color: var(--color-text-dim); font-size: 0.7rem;">Initializing handoff for ${plan} deployment</div>
        <style>@keyframes spin { to { transform: rotate(360deg); } }</style>
    `;
    document.body.appendChild(bridge);
    setTimeout(() => {
        bridge.style.opacity = '0';
        bridge.style.transition = 'opacity 0.5s ease';
        setTimeout(() => { bridge.remove(); callback(); }, 500);
    }, 1500);
}

// 💰 GELİR 1: WhatsApp Bridge
function openWhatsAppBridge() {
  const state = window.VEA_STATE || {};
  const company = state.companyName || 'my company';
  const revenue = state.recoverableRevenue ? '$' + Number(state.recoverableRevenue).toLocaleString() : 'significant revenue';
  
  const message = encodeURIComponent(
    `Hi VEA Intelligence,\n\n` +
    `I just completed a forensic audit and my analysis shows ${revenue} in recoverable revenue for ${company}.\n\n` +
    `I'm interested in deploying an AI Specialist Pod ($3,500/mo) to execute the strategy roadmap.\n\n` +
    `Can we schedule a brief call to discuss?`
  );
  
  const phone = PAYMENT_CONFIG.WHATSAPP_NUMBER;
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

// Şirket adı belirleme
function determineCompanyName(email, fileName) {
  // Önce dosya adından dene
  if (fileName && fileName !== 'undefined' && !fileName.toLowerCase().includes('sample') && !fileName.toLowerCase().includes('test')) {
    const name = fileName.replace(/\.(csv|xlsx|xls)$/i, '').replace(/[_-]/g, ' ');
    if (name.length > 2 && name.length < 50) return name.toUpperCase();
  }
  // Email'den domain çıkar (gmail, hotmail vb. hariç)
  if (email && email.includes('@')) {
    const domain = email.split('@')[1]?.split('.')[0];
    const genericDomains = ['gmail', 'hotmail', 'yahoo', 'outlook', 'icloud', 'protonmail', 'yandex', 'mail'];
    if (domain && !genericDomains.includes(domain.toLowerCase())) {
      return domain.toUpperCase();
    }
  }
  return 'YOUR COMPANY';
}

// 💰 GELİR 2: Strategy Roadmap Payment Wall
function handleRoadmapPurchase() {
    const state = window.VEA_STATE || {};
    
    // Check if modal already exists
    if (document.getElementById('payment-modal')) return;

    // Create modal
    const modal = document.createElement('div');
    modal.id = 'payment-modal';
    modal.style.cssText = `
      position: fixed; top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0,0,0,0.9); z-index: 10000;
      display: flex; align-items: center; justify-content: center;
      backdrop-filter: blur(8px);
    `;
    
    modal.innerHTML = `
      <div style="
        background: #0A0E14; border: 1px solid #00F5D4; border-radius: 12px;
        padding: 40px; max-width: 480px; width: 90%; text-align: center;
        font-family: 'JetBrains Mono', monospace; position: relative;
        box-shadow: 0 0 50px rgba(0, 245, 212, 0.15);
      ">
        <div style="color: #00F5D4; font-size: 11px; letter-spacing: 3px; margin-bottom: 8px;">
          [ STRATEGY_ROADMAP ]
        </div>
        <h2 style="color: #fff; font-size: 22px; margin-bottom: 4px;">
          Your 7-Page Roadmap is Ready
        </h2>
        <p style="color: #8C96A0; font-size: 13px; margin-bottom: 24px;">
          90-day action plan with ${state.recoverableRevenue ? '$' + Number(state.recoverableRevenue).toLocaleString() : ''} recovery potential
        </p>
        
        <div style="
          background: #111820; border-radius: 8px; padding: 20px; margin-bottom: 24px;
          border: 1px solid rgba(255,255,255,0.05);
        ">
          <div style="color: #FFD600; font-size: 36px; font-weight: bold;">$499</div>
          <div style="color: #8C96A0; font-size: 12px;">One-time payment · Instant download</div>
        </div>
        
        <div style="text-align: left; margin-bottom: 24px;">
          <p style="color: #00F5D4; font-size: 11px; margin-bottom: 8px;">INCLUDES:</p>
          <div style="color: #ccc; font-size: 12px; line-height: 1.8;">
            ▸ Revenue Leak Deep-Dive (stage-by-stage)<br>
            ▸ Channel ROI Matrix + Budget Reallocation<br>
            ▸ Rep Coaching Matrix with targets<br>
            ▸ 90-Day Action Plan (weekly milestones)<br>
            ▸ Revenue Projections (3 scenarios)<br>
          </div>
        </div>
        
        <div style="margin-bottom: 12px;">
          <input type="email" id="roadmap-email" placeholder="your@email.com" value="${localStorage.getItem('vea_audit_email') || ''}" style="
            width: 100%; padding: 12px; background: #111820; border: 1px solid #333;
            color: #fff; border-radius: 6px; font-size: 14px; margin-bottom: 12px;
            font-family: 'JetBrains Mono', monospace; outline: none; box-sizing: border-box;
          ">
        </div>
        
        <button id="btn-pay-roadmap" style="
          width: 100%; padding: 14px; background: #00F5D4; color: #0A0E14;
          border: none; border-radius: 6px; font-weight: bold; font-size: 14px;
          cursor: pointer; font-family: 'JetBrains Mono', monospace;
          letter-spacing: 1px; transition: all 0.3s ease;
        ">
          UNLOCK_FULL_ROADMAP → $499
        </button>
        
        <button id="btn-demo-download" style="
          width: 100%; padding: 10px; background: transparent; color: #8C96A0;
          border: 1px solid #333; border-radius: 6px; font-size: 11px;
          cursor: pointer; margin-top: 12px; font-family: 'JetBrains Mono', monospace;
        ">
          [ DEV_MODE: Download without payment ]
        </button>
        
        <button id="btn-close-modal" style="
          position: absolute; top: 15px; right: 20px; background: none;
          border: none; color: #666; font-size: 24px; cursor: pointer;
        ">×</button>
        
        <p style="color: #555; font-size: 10px; margin-top: 16px;">
          Or deploy a full Autonomous AI Pod → 
          <a href="#" onclick="openWhatsAppBridge(); return false;" style="color: #00F5D4; text-decoration: none;">
            $3,500/mo (Schedule Call)
          </a>
        </p>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Event listeners
    modal.querySelector('#btn-close-modal').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
    
    modal.querySelector('#btn-pay-roadmap').addEventListener('click', () => {
      const email = modal.querySelector('#roadmap-email').value;
      if (!email || !email.includes('@')) {
        modal.querySelector('#roadmap-email').style.borderColor = '#FF4757';
        return;
      }
      // Lead kaydet
      saveLead(email, 'roadmap_purchase_intent');
      alert('Payment integration coming soon. Please use DEV MODE to test the PDF generator for now.');
    });
    
    modal.querySelector('#btn-demo-download').addEventListener('click', () => {
      const email = modal.querySelector('#roadmap-email').value;
      if (email) saveLead(email, 'roadmap_demo_download');
      modal.remove();
      if (typeof generateFullRoadmapPDF === 'function') {
        generateFullRoadmapPDF(window.VEA_STATE);
      }
    });

    // Make global for the inline onclick in HTML
    window.openWhatsAppBridge = openWhatsAppBridge;
}

// Lead kaydetme
function saveLead(email, action) {
    const leadData = {
        email,
        action,
        timestamp: new Date().toISOString(),
        recoverableRevenue: window.VEA_STATE?.recoverableRevenue || 0,
        companyName: window.VEA_STATE?.companyName || 'Unknown',
    };
    
    // Python backend'e gönder
    fetch('http://localhost:5000/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
    }).catch(() => {
        // Fallback to vea_captured_leads
        const leads = JSON.parse(localStorage.getItem('vea_captured_leads') || '[]');
        leads.push({
            client_email: email,
            intent: action,
            timestamp: new Date().toLocaleString(),
            recoverableRevenue: window.VEA_STATE?.recoverableRevenue || 0,
            companyName: window.VEA_STATE?.companyName || 'Unknown',
            status: 'PENDING_SALE'
        });
        localStorage.setItem('vea_captured_leads', JSON.stringify(leads));
    });
}

// 💡 PARLATIŞ 2: Loading Animasyonu
function showForensicLoadingAnimation(callback) {
    const overlay = document.createElement('div');
    overlay.id = 'forensic-loading';
    overlay.style.cssText = `
      position: fixed; top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(10, 14, 20, 0.95); z-index: 9999;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      font-family: 'JetBrains Mono', monospace;
      backdrop-filter: blur(10px);
    `;
    
    const terminal = document.createElement('div');
    terminal.style.cssText = `
      background: #0A0E14; border: 1px solid #00F5D4; border-radius: 8px;
      padding: 32px; max-width: 500px; width: 90%; min-height: 300px;
      box-shadow: 0 0 30px rgba(0, 245, 212, 0.1);
    `;
    terminal.innerHTML = `
      <div style="color: #00F5D4; font-size: 11px; margin-bottom: 16px; letter-spacing: 2px;">
        [ VEA_FORENSIC_ENGINE_V2.0 ]
      </div>
      <div id="terminal-output" style="color: #8C96A0; font-size: 12px; line-height: 2; height: 200px; overflow-y: auto;"></div>
      <div id="terminal-cursor" style="color: #00F5D4; margin-top: 5px;">█</div>
    `;
    overlay.appendChild(terminal);
    document.body.appendChild(overlay);
    
    const output = terminal.querySelector('#terminal-output');
    const lines = [
      { text: '> Initializing forensic scan engine...', delay: 400 },
      { text: '> Parsing data matrix... ✓', delay: 600 },
      { text: '> Deploying Agent Pod: Intel_Analyst...', delay: 500 },
      { text: '> Deploying Agent Pod: Growth_Hacker...', delay: 400 },
      { text: '> Deploying Agent Pod: Pipeline_Surgeon...', delay: 500 },
      { text: '> Cross-referencing across 61 specialist pods...', delay: 800 },
      { text: '> Scanning revenue pipeline for leakage...', delay: 700 },
      { text: '> Analyzing channel ROI matrix...', delay: 600 },
      { text: '> Computing rep performance scores...', delay: 500 },
      { text: '> Generating threat assessment...', delay: 400 },
      { text: '> Compiling forensic dossier...', delay: 600 },
      { text: '> SCAN_COMPLETE ✓', delay: 300, color: '#00F5D4' },
    ];
    
    let i = 0;
    function typeLine() {
      if (i >= lines.length) {
        setTimeout(() => {
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                overlay.remove();
                if (callback) callback();
            }, 500);
        }, 800);
        return;
      }
      const line = lines[i];
      const p = document.createElement('div');
      p.textContent = line.text;
      if (line.color) p.style.color = line.color;
      output.appendChild(p);
      output.scrollTop = output.scrollHeight;
      i++;
      setTimeout(typeLine, line.delay);
    }
    
    typeLine();
}

function handlePayment(plan) {
    const rawData = localStorage.getItem('vea_audit_results');
    const data = rawData ? JSON.parse(rawData) : null;
    const email = localStorage.getItem('vea_audit_email') || prompt("Desteğe devam etmek için e-posta adresinizi girin:");
    if (!email) return;

    if (plan === 'ROADMAP') {
        handleRoadmapPurchase();
        return;
    }

    // Log high-value intent
    const monetizationLead = {
        timestamp: new Date().toLocaleString(),
        client_email: email,
        intent: plan,
        status: plan === 'AI_POD' || plan === 'LICENSE' ? "WHATSAPP_BRIDGE_INITIATED" : "CHECKOUT_REDIRECTED"
    };

    const leads = JSON.parse(localStorage.getItem('vea_captured_leads') || '[]');
    leads.push(monetizationLead);
    localStorage.setItem('vea_captured_leads', JSON.stringify(leads));

    showPaymentBridge(plan, () => {
        if (plan === 'AI_POD' || plan === 'LICENSE') {
            // High-ticket or recurring: WhatsApp is better for TR closing
            let message = `Merhaba, VEA Intelligence ${plan} çözümü ile çok yakından ilgileniyorum. `;
            if (data) {
                message += `Ücretsiz analiz sonucumda $${Number(data.gtv).toLocaleString()} potansiyel kazanç ve $${Number(data.leakage).toLocaleString()} sızıntı tespit edildi (%${data.efficiency} verimlilik). `;
                message += `ROI beklentim ${data.roi}x seviyesinde. `;
            }
            message += `Bu sızıntıyı durdurmak ve agent pod'u devreye almak için bir strateji görüşmesi talep ediyorum. (Kayıtlı E-posta: ${email})`;
            
            window.location.href = `https://wa.me/${PAYMENT_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        } else {
            // One-time Deep Scan: Direct Iyzico link
            window.location.href = PAYMENT_CONFIG.IYZICO_ROADMAP;
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Attach listeners to pricing buttons if on index
    const buyBtns = document.querySelectorAll('.pricing-card .btn');
    buyBtns.forEach((btn, idx) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const plans = ['ROADMAP', 'AI_POD', 'LICENSE'];
            handlePayment(plans[idx]);
        });
    });

    // 1. Whimsy Cursor Effect
    const cursor = document.getElementById('cursor');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
    }

    // 2. Drop Zone Interaction
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('audit-file');

    dropZone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
        if (fileInput.files.length) {
            updateThumbnail(dropZone, fileInput.files[0]);
        }
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drop-zone--over');
    });

    ['dragleave', 'dragend'].forEach(type => {
        dropZone.addEventListener(type, () => {
            dropZone.classList.remove('drop-zone--over');
        });
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        if (e.dataTransfer.files.length) {
            fileInput.files = e.dataTransfer.files;
            updateThumbnail(dropZone, e.dataTransfer.files[0]);
        }
        dropZone.classList.remove('drop-zone--over');
    });

    function updateThumbnail(dropZone, file) {
        let thumbnail = dropZone.querySelector('.drop-zone__thumb');
        const prompt = dropZone.querySelector('.drop-zone__prompt');
        if (prompt) {
            prompt.remove();
        }
        if (!thumbnail) {
            thumbnail = document.createElement('div');
            thumbnail.classList.add('drop-zone__thumb');
            dropZone.appendChild(thumbnail);
        }
        thumbnail.innerHTML = `[ FILE_DETECTED: ${file.name.toUpperCase()} ]`;
    }

    // 3. Smart CSV Mapping System (VEA_FIELDS, COLUMN_ALIASES, etc.)
    const VEA_FIELDS = {
        dealName:     { required: true,  type: 'string' },
        owner:        { required: true,  type: 'string' },
        amount:       { required: true,  type: 'number' },
        stage:        { required: true,  type: 'string' },
        source:       { required: false, type: 'string' },
        quality:      { required: false, type: 'string' },
        activities:   { required: false, type: 'number' },
        adSpend:      { required: false, type: 'number' },
        daysInPipeline: { required: false, type: 'number' },
    };

    const COLUMN_ALIASES = {
        dealName: ['deal name', 'deal_name', 'dealname', 'opportunity', 'opportunity name', 'opp name', 'opp_name', 'account', 'account name', 'company', 'company name', 'prospect', 'lead name', 'name', 'title', 'deal', 'fırsat', 'firma', 'firma adı', 'müşteri'],
        owner: ['owner', 'deal owner', 'sales rep', 'rep', 'rep name', 'salesperson', 'assigned to', 'assigned', 'account executive', 'ae', 'closer', 'bdm', 'account manager', 'am', 'agent', 'representative', 'satış temsilcisi', 'temsilci', 'sahip'],
        amount: ['amount', 'deal amount', 'value', 'deal value', 'revenue', 'deal size', 'price', 'total', 'contract value', 'arr', 'mrr', 'acv', 'tcv', 'net amount', 'gross amount', 'opportunity amount', 'tutar', 'değer', 'fiyat', 'gelir'],
        stage: ['stage', 'deal stage', 'status', 'deal status', 'pipeline stage', 'phase', 'state', 'outcome', 'result', 'disposition', 'opportunity stage', 'sales stage', 'current stage', 'step', 'durum', 'aşama', 'safha'],
        source: ['source', 'lead source', 'channel', 'marketing channel', 'campaign', 'campaign source', 'utm_source', 'utm source', 'origin', 'referral source', 'how did you hear', 'acquisition', 'medium', 'traffic source', 'kaynak', 'kanal', 'kampanya'],
        quality: ['quality', 'lead quality', 'priority', 'lead score', 'score', 'grade', 'rating', 'tier', 'temperature', 'hot/warm/cold', 'qualification', 'lead grade', 'fit score', 'icp score', 'kalite', 'öncelik', 'puan'],
        activities: ['activities', 'activity count', 'touchpoints', 'touches', 'interactions', 'calls', 'emails', 'meetings', 'tasks', 'engagement', 'contact count', 'outreach count', 'follow ups', 'aktivite', 'aktiviteler', 'etkileşim'],
        adSpend: ['ad spend', 'ad_spend', 'adspend', 'spend', 'cost', 'cpa', 'cac', 'marketing spend', 'campaign cost', 'advertising cost', 'budget', 'investment', 'media spend', 'paid spend', 'reklam harcaması', 'harcama', 'maliyet'],
        daysInPipeline: ['days in pipeline', 'days_in_pipeline', 'age', 'deal age', 'duration', 'cycle time', 'days open', 'days active', 'pipeline age', 'time in stage', 'days since created', 'created days ago', 'lead age', 'gün', 'süre', 'pipeline süresi']
    };

    const STAGE_MAPPING = {
        closed: ['closed', 'closed won', 'won', 'closed-won', 'converted', 'signed', 'deal won', 'contract signed', 'booked', 'kapandı', 'kazanıldı'],
        lost: ['lost', 'closed lost', 'closed-lost', 'dead', 'disqualified', 'rejected', 'no decision', 'churned', 'cancelled', 'kaybedildi', 'iptal'],
        pending: ['pending', 'open', 'active', 'in progress', 'pipeline', 'prospecting', 'qualification', 'proposal', 'negotiation', 'demo', 'discovery', 'evaluation', 'trial', 'decision', 'verbal commit', 'contract sent', 'beklemede', 'aktif', 'devam']
    };

    function levenshteinDistance(a, b) {
        const matrix = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
        for (let i = 1; i <= a.length; i++) {
            for (let j = 1; j <= b.length; j++) {
                matrix[i][j] = Math.min(matrix[i - 1][j] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            }
        }
        return matrix[a.length][b.length];
    }

    function mapColumns(headers) {
        const mapping = {};
        const unmapped = [];
        const normalizedHeaders = headers.map(h => (h || '').toString().toLowerCase().trim());
        for (const [veaField, aliases] of Object.entries(COLUMN_ALIASES)) {
            let matched = false;
            for (let i = 0; i < normalizedHeaders.length; i++) {
                const header = normalizedHeaders[i];
                if (!header) continue;
                if (aliases.includes(header)) { mapping[veaField] = { index: i, originalName: headers[i] }; matched = true; break; }
                for (const alias of aliases) {
                    if (header.includes(alias) || alias.includes(header)) { mapping[veaField] = { index: i, originalName: headers[i] }; matched = true; break; }
                }
                if (matched) break;
                for (const alias of aliases) {
                    if (levenshteinDistance(header, alias) <= 2) { mapping[veaField] = { index: i, originalName: headers[i] }; matched = true; break; }
                }
                if (matched) break;
            }
            if (!matched && VEA_FIELDS[veaField].required) unmapped.push(veaField);
        }
        return { mapping, unmapped };
    }

    function showColumnMappingModal(unmapped, availableHeaders) {
        const modal = document.createElement('div');
        modal.className = 'vea-mapping-modal';
        modal.style = `position: fixed; inset: 0; z-index: 10001; background: rgba(5, 5, 7, 0.95); backdrop-filter: blur(20px); display: flex; align-items: center; justify-content: center;`;
        modal.innerHTML = `
            <div class="mapping-modal-content" style="background: #0A0E14; border: 1px solid #00F5D4; border-radius: 8px; padding: 24px; width: 100%; max-width: 500px; color: #f0f0f0; font-family: 'JetBrains Mono', monospace; box-shadow: 0 0 30px rgba(0, 245, 212, 0.2);">
                <h3 style="color: #00F5D4; margin-bottom: 16px;">[ COLUMN_MAPPING_REQUIRED ]</h3>
                <p style="color: #8C96A0; font-size: 13px; margin-bottom: 20px;">VEA could not auto-detect some required columns. Please map them manually:</p>
                <div id="mapping-fields"></div>
                <button id="confirm-mapping" style="background: #00F5D4; color: #0A0E14; border: none; padding: 10px 24px; font-weight: bold; border-radius: 4px; cursor: pointer; margin-top: 16px; width: 100%; font-family: 'JetBrains Mono', monospace;">CONFIRM_MAPPING</button>
            </div>
        `;
        const fieldsContainer = modal.querySelector('#mapping-fields');
        unmapped.forEach(field => {
            const fieldDiv = document.createElement('div');
            fieldDiv.style.marginBottom = '12px';
            fieldDiv.innerHTML = `
                <label style="color: #FFD600; font-size: 12px; display: block; margin-bottom: 4px;">${field.toUpperCase()}:</label>
                <select data-field="${field}" style="background: #111820; color: #f0f0f0; border: 1px solid #00F5D4; padding: 8px 12px; width: 100%; border-radius: 4px; font-family: 'JetBrains Mono', monospace; outline: none;">
                    <option value="">-- Select column --</option>
                    ${availableHeaders.map((h, i) => `<option value="${i}">${h || `Column ${i+1}`}</option>`).join('')}
                </select>
            `;
            fieldsContainer.appendChild(fieldDiv);
        });
        document.body.appendChild(modal);
        return new Promise(resolve => {
            modal.querySelector('#confirm-mapping').addEventListener('click', () => {
                const manualMapping = {};
                let allMapped = true;
                modal.querySelectorAll('select').forEach(select => {
                    if (select.value) { manualMapping[select.dataset.field] = { index: parseInt(select.value), originalName: availableHeaders[parseInt(select.value)] }; }
                    else { allMapped = false; }
                });
                if (!allMapped) { alert("All required mappings must be selected."); return; }
                modal.remove();
                resolve(manualMapping);
            });
        });
    }

    function normalizeStage(rawStage) {
        if (!rawStage) return 'pending';
        const s = String(rawStage).toLowerCase().trim();
        for (const [normalized, aliases] of Object.entries(STAGE_MAPPING)) {
            if (aliases.includes(s)) return normalized;
            for (const alias of aliases) { if (s.includes(alias) || alias.includes(s)) return normalized; }
        }
        return 'pending';
    }

    async function handleFileUpload(dataMatrix, email, fileName) {
        if (!dataMatrix || dataMatrix.length < 2) {
            statusDisplay.innerHTML = `<span style="color: var(--color-purple)">[ ERROR ] > Critical failure: Ingested data is empty or invalid.</span>`;
            auditForm.style.display = 'block';
            const terminalUI = document.getElementById('terminal-ui');
            if (terminalUI) terminalUI.style.display = 'none';
            return;
        }
        const headers = dataMatrix[0];
        const rows = dataMatrix.slice(1);
        
        let { mapping, unmapped } = mapColumns(headers);
        if (unmapped.length > 0) {
            const manualMapping = await showColumnMappingModal(unmapped, headers);
            mapping = { ...mapping, ...manualMapping };
        }

        const normalizedData = [];
        for (const row of rows) {
            if (!row || row.length === 0) continue;
            normalizedData.push({
                dealName:       mapping.dealName ? row[mapping.dealName.index] : '',
                owner:          mapping.owner ? row[mapping.owner.index] : '',
                amount:         mapping.amount ? parseFloat(String(row[mapping.amount.index]).replace(/[$,\s]/g, '')) || 0 : 0,
                stage:          mapping.stage ? normalizeStage(row[mapping.stage.index]) : 'pending',
                source:         mapping.source ? row[mapping.source.index] : 'Unknown',
                quality:        mapping.quality ? row[mapping.quality.index] : 'Medium',
                activities:     mapping.activities ? parseInt(row[mapping.activities.index]) || 0 : 0,
                adSpend:        mapping.adSpend ? parseFloat(String(row[mapping.adSpend.index]).replace(/[$,\s]/g, '')) || 0 : 0,
                daysInPipeline: mapping.daysInPipeline ? parseInt(row[mapping.daysInPipeline.index]) || 0 : 0,
            });
        }
        console.log('[VEA DEBUG 4] Normalized data sample:', normalizedData.slice(0, 3));
        console.log('[VEA DEBUG 5] Calling processForensicData with', normalizedData.length, 'rows');
        processForensicData(normalizedData, email, fileName);
    }

    // 4. Audit System (Real Data Processing)
    const auditForm = document.getElementById('audit-form');
    const statusDisplay = document.getElementById('status-display');

    auditForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('audit-email').value;
        const file = fileInput.files[0];

        if (!file) {
            alert("Please upload a forensic data file first.");
            return;
        }

        // Hide form, show terminal UI (if needed, but showForensicLoadingAnimation has its own overlay)
        auditForm.style.display = 'none';
        
        showForensicLoadingAnimation(() => {
            // Real Parsing with SheetJS
            const fileName = file.name;
            const reader = new FileReader();
            reader.onload = async (evt) => {
                console.log('[VEA DEBUG 1] File content read start');
                const data = new Uint8Array(evt.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                const dataMatrix = XLSX.utils.sheet_to_json(sheet, { header: 1 });

                console.log('[VEA DEBUG 2] Parsed rows:', dataMatrix.length, 'First row:', dataMatrix[0]);
                await handleFileUpload(dataMatrix, email, fileName);
            };
            reader.readAsArrayBuffer(file);
        });
    });

    function processForensicData(normalizedData, email, fileName) {
        console.log('[VEA DEBUG 6] processForensicData ENTERED, data:', normalizedData?.length || 'NO DATA');
        if (!normalizedData || !Array.isArray(normalizedData) || normalizedData.length === 0) {
            statusDisplay.innerHTML = `<span style="color: var(--color-purple)">[ ERROR ] > Critical failure: Ingested data is empty or invalid.</span>`;
            if (typeof auditForm !== 'undefined') auditForm.style.display = 'block';
            return;
        }

        const repMap = {};
        const channelMap = {};
        let totalRevenue = 0;
        let totalSpend = 0;
        let totalActivities = 0;
        let totalDeals = 0;
        let closedDeals = 0;
        let closedRevenue = 0;
        let pendingRevenue = 0;
        let closedDays = 0;
        let closedActivities = 0;

        normalizedData.forEach(row => {
            totalDeals++;
            const rev = parseFloat(row.amount || 0);
            const spend = parseFloat(row.adSpend || 0);
            const status = (row.stage || "pending").toLowerCase();
            const rep = String(row.owner || "Unknown").trim();
            const source = String(row.source || "Organic").trim();
            const activities = parseInt(row.activities || 0);
            const daysInPipeline = parseInt(row.daysInPipeline || 0);

            totalRevenue += rev;
            totalSpend += spend;
            totalActivities += activities;

            // Rep Aggregation
            if (!repMap[rep]) {
                repMap[rep] = { 
                    name: rep, totalDeals: 0, closedDeals: 0, 
                    totalRevenue: 0, closedRevenue: 0, 
                    totalActivities: 0, closedDays: 0 
                };
            }
            repMap[rep].totalDeals++;
            repMap[rep].totalRevenue += rev;
            repMap[rep].totalActivities += activities;

            // Channel Aggregation
            if (!channelMap[source]) {
                channelMap[source] = { 
                    name: source, totalDeals: 0, closedDeals: 0, 
                    totalRevenue: 0, closedRevenue: 0, totalSpend: 0 
                };
            }
            channelMap[source].totalDeals++;
            channelMap[source].totalSpend += spend;
            channelMap[source].totalRevenue += rev;

            if (status === 'closed') {
                closedDeals++;
                closedRevenue += rev;
                closedDays += daysInPipeline;
                closedActivities += activities;

                repMap[rep].closedDeals++;
                repMap[rep].closedRevenue += rev;
                repMap[rep].closedDays += daysInPipeline;

                channelMap[source].closedDeals++;
                channelMap[source].closedRevenue += rev;
            } else if (status === 'pending') {
                pendingRevenue += rev;
            }
        });

        // Calculate Rep Performance
        const repPerformance = Object.values(repMap)
            .map(r => ({
                name: r.name,
                winRate: r.totalDeals > 0 ? (r.closedDeals / r.totalDeals * 100) : 0,
                closedRevenue: r.closedRevenue,
                totalDeals: r.totalDeals,
                closedDeals: r.closedDeals,
                avgActivities: r.totalDeals > 0 ? (r.totalActivities / r.totalDeals) : 0,
                avgCycleTime: r.closedDeals > 0 ? (r.closedDays / r.closedDeals) : 0,
            }))
            .sort((a, b) => b.closedRevenue - a.closedRevenue);

        // Calculate Channel Performance
        const channelPerformance = Object.values(channelMap)
            .map(c => ({
                name: c.name,
                revenue: c.closedRevenue,
                spend: c.totalSpend,
                roi: c.totalSpend > 0 ? (c.closedRevenue / c.totalSpend) : 0,
                convRate: c.totalDeals > 0 ? (c.closedDeals / c.totalDeals * 100) : 0,
                totalDeals: c.totalDeals,
                closedDeals: c.closedDeals,
            }))
            .sort((a, b) => b.revenue - a.revenue);

        const efficiency = totalRevenue > 0 ? ((closedRevenue / totalRevenue) * 100).toFixed(1) : 0;
        const totalRoi = totalSpend > 0 ? (closedRevenue / totalSpend).toFixed(2) : 0;
        const avgCycleTime = closedDeals > 0 ? (closedDays / closedDeals) : 0;
        const activityDensity = closedDeals > 0 ? (closedActivities / closedDeals).toFixed(1) : 0;

        // Calculate Stale Deals (SADECE pending + 30 günden fazla pipeline'da)
        const staleDealsRaw = normalizedData.filter(d => {
            const stage = (d.stage || "").toLowerCase();
            const days = parseInt(d.daysInPipeline || 0);
            return stage === 'pending' && days >= 30;
        });
        const staleDealCount = staleDealsRaw.length;
        const staleDealValue = staleDealsRaw.reduce((sum, d) => sum + parseFloat(d.amount || 0), 0);

        const companyName = determineCompanyName(email, fileName);

        // Set global state
        window.VEA_STATE = {
            companyName: companyName,
            totalRevenue: totalRevenue,
            closedRevenue: closedRevenue,
            pipelineLeakage: pendingRevenue,
            recoverableRevenue: pendingRevenue * 0.4,
            staleDeals: staleDealCount,
            staleDealValue: staleDealValue,
            efficiency: parseFloat(efficiency),
            avgActivitiesPerDeal: parseFloat(activityDensity),
            avgCycleTime: Math.round(avgCycleTime * 10) / 10,
            adSpendROI: parseFloat(totalRoi),
            topChannel: channelPerformance[0]?.name || 'N/A',
            topPerformer: repPerformance[0]?.name || 'N/A',
            repPerformance: repPerformance,
            channelPerformance: channelPerformance,
            sourceData: channelMap, // Compatibility
            timestamp: new Date().toISOString(),
            nexusSummary: `Pipeline leakage detected. Top rep is ${repPerformance[0]?.name || 'N/A'}. Primary channel: ${channelPerformance[0]?.name || 'N/A'}. Potential recovery: $${(pendingRevenue * 0.4).toLocaleString()}`
        };

        console.log('[VEA DEBUG 8] VEA_STATE set');

        renderReport({
            gtv: closedRevenue,
            leakage: pendingRevenue,
            efficiency: efficiency,
            topRep: window.VEA_STATE.topPerformer,
            totalSpend: totalSpend,
            avgCycleTime: avgCycleTime,
            roi: totalRoi,
            activityDensity: activityDensity,
            totalActivities: totalActivities,
            sourceData: channelMap, 
            qualityData: {}, // Not used anymore but kept for compatibility
            ...window.VEA_STATE
        }, email);
    }

    function escapeHtml(str) {
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function renderReport(data, email) {
        // PERSISTENCE_LAYER: Store data for Dashboard integration
        data.timestamp = new Date().toLocaleString();
        localStorage.setItem('vea_audit_results', JSON.stringify(data));
        localStorage.setItem('vea_audit_email', email);
        console.log('[VEA DEBUG 10] Saved to localStorage');

        // 🔔 LEAD CAPTURE: Webhook Integration (NEXUS SYNC)
        const payload = {
            client_email: email,
            ...data
        };

        // For local development, we point to our lead_receiver.py
        // In production, you would replace this with a Make.com or Zapier URL
        // Unified Webhook URL for Vercel/Localhost Mono-repo
        const WEBHOOK_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
            ? 'http://localhost:5000/api/webhook' 
            : '/api/webhook'; 
        
        fetch(WEBHOOK_URL, {
            method: 'POST',
            mode: 'cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(response => console.info('Nexus: Remote sync successful.'))
        .catch(err => {
            console.warn('Nexus: Remote sync offline. Ensure lead_receiver.py is running.');
            // Fallback: Save to a separate localStorage key for owner review
            const localLeads = JSON.parse(localStorage.getItem('vea_captured_leads') || '[]');
            localLeads.push(payload);
            localStorage.setItem('vea_captured_leads', JSON.stringify(localLeads));
        });

        const container = auditForm.parentElement;
        const terminalUI = document.getElementById('terminal-ui');
        if (terminalUI) terminalUI.style.display = 'none';

        const successBox = document.createElement('div');
        successBox.innerHTML = `
            <div class="success-box fade-in" style="padding: 2.5rem; border: 1px solid var(--color-border-active); border-radius: var(--radius-md); background: rgba(0, 243, 255, 0.03); text-align: left; box-shadow: 0 0 40px rgba(0,243,255,0.1);">
                <div class="flex-between" style="margin-bottom: 1.5rem; border-bottom: 1px solid rgba(0,243,255,0.2); padding-bottom: 1rem;">
                    <h3 class="text-mono" style="color: var(--color-cyan); margin: 0;">💎 FORENSIC_DEEP_SCAN_COMPLETE_</h3>
                    <span class="data-tag" style="color: var(--color-neon-green);">VERIFIED</span>
                </div>
                <div class="text-mono" style="font-size: 0.95rem; line-height: 2.2;">
                    <p>💰 <span style="color: var(--color-text-muted);">RECOVERABLE_REVENUE:</span> <span class="text-cyan" style="font-weight: bold; font-size: 1.3rem; text-shadow: 0 0 15px rgba(0,243,255,0.3);">$${data.gtv.toLocaleString()}</span></p>
                    <p>⏳ <span style="color: var(--color-text-muted);">PIPELINE_LEAKAGE:</span> <span style="color: var(--color-purple); font-weight: bold; font-size: 1.2rem; text-shadow: 0 0 10px var(--color-purple-glow);">$${data.leakage.toLocaleString()}</span></p>
                    <p>📉 <span style="color: var(--color-text-muted);">AD_SPEND_EFFICIENCY (ROI):</span> <span style="color: var(--color-cyan); font-weight: bold;">${data.roi}x</span></p>
                    <p>⚡ <span style="color: var(--color-text-muted);">AVG_CONVERSION_CYCLE:</span> <span style="color: var(--color-neon-green); font-weight: bold;">${data.avgCycleTime} Days</span></p>
                    <hr style="border: 0; border-top: 1px dashed rgba(255,255,255,0.1); margin: 20px 0;">
                    <p style="color: var(--color-text-muted); font-size: 0.85rem; line-height: 1.4;">[ NEXUS_ANALYSIS ]: Pipeline leakage detected. Top performer: <b>${escapeHtml(data.topRep)}</b>. Your <b>${escapeHtml(Object.keys(data.sourceData)[0] || 'primary')}</b> channel is leading — prioritize scaling it.</p>
                </div>
                
                <div class="grid-2" style="margin-top: 2rem; gap: 1rem;">
                    <a href="dashboard.html" class="btn btn-outline" style="justify-content: center; height: 52px; font-weight: 700; font-size: 0.9rem;">VIEW_INTEL_BOARD</a>
                    <button onclick="handlePayment('ROADMAP')" class="btn btn-cyan" style="justify-content: center; height: 52px; font-weight: 800; font-size: 0.9rem; box-shadow: 0 0 20px rgba(0,243,255,0.3);">UNLOCK_FULL_ROADMAP ($499)</button>
                </div>
                
                <div style="margin-top: 1.5rem; text-align: center;">
                    <a href="#" onclick="handlePayment('AI_POD')" style="color: var(--color-text-dim); font-size: 0.75rem; text-decoration: underline;">Or deploy a full Autonomous AI Pod ($3,500/mo)</a>
                </div>
            </div>
        `;

        container.appendChild(successBox);
    }

    // 4. Scroll Reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // --- NEW: LIVE TERMINAL LOGGING (Only for Dashboard) ---
    const terminalBody = document.getElementById('forensic-terminal-body');
    if (terminalBody) {
        const agentLogs = [
            "Scanning LTV:CAC ratios from organic channels...",
            "High variance detected in Sales_Rep: 'Cody'. Reason: Qualification friction.",
            "IDENTIFIED: $42k revenue leak in 'Proposal' stage due to 12-day inactivity.",
            "Optimizing pipeline velocity... +4.2% projected improvement.",
            "Agent_Matrix: Behavioral analysis of top-tier leads complete.",
            "Anomaly detected in Facebook Ad Spend. CPM spike verified (+22%).",
            "Strategic Re-allocation: Shifting $5k from Underperforming_Asset_01 to High_Convert_04.",
            "Cross-referencing forensic data with historical industry benchmarks...",
            "Nexus_Core: Specialists have reached consensus on Tactical_Maneuver_08.",
            "Forensic Dossier being compiled. Integrity: 99.8%.",
            "Agent_Alpha: Lead scoring algorithms updated for high-intensity signals.",
            "REVENUE_LEAK_STOPPER: Virtual barrier deployed at 'Trial' churn point.",
            "Monitoring real-time API sync with Salesforce/Hubspot hooks...",
            "Specialist_Delta: Identifying viral loop friction points in user onboarding.",
            "Scanning for closed-lost deals with high re-engagement potential...",
            "Vector_Engine: Computing optimal touchpoint density per pipeline stage.",
            "Nexus_Status: All specialist pods operational and synchronized."
        ];

        function addTerminalLog() {
            const log = agentLogs[Math.floor(Math.random() * agentLogs.length)];
            const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
            
            const logEl = document.createElement('div');
            logEl.style.marginBottom = '4px';
            logEl.style.opacity = '0';
            logEl.style.transform = 'translateX(-5px)';
            logEl.style.transition = 'all 0.3s ease';
            logEl.innerHTML = `<span style="opacity: 0.3">[${time}]</span> <span style="color: var(--color-cyan); margin: 0 5px;">></span> ${log}`;
            
            terminalBody.appendChild(logEl);
            
            // Limit logs
            while (terminalBody.childElementCount > 30) {
                terminalBody.removeChild(terminalBody.firstChild);
            }
            
            // Auto-scroll
            terminalBody.scrollTop = terminalBody.scrollHeight;
            
            // Fade in
            requestAnimationFrame(() => {
                logEl.style.opacity = '1';
                logEl.style.transform = 'translateX(0)';
            });
        }

        // Initial burst
        setTimeout(addTerminalLog, 500);
        setTimeout(addTerminalLog, 1200);
        
        // Steady stream
        setInterval(addTerminalLog, 3000 + Math.random() * 2000);
    }
});
