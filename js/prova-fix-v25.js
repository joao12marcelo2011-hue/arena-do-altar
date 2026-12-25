/* =====================================================================
   Arena do Altar v2.5 — Sincronia dinâmica da aba Prova
   Arquivo: ./js/prova-fix-v25.js (100% offline-first, CSP-safe)
   - Subtítulo sincronizado com o ritmo (60s/q, 90s/q, 120s/q, min/q, Livre)
   - Texto de tamanho sincronizado com lições (incluindo 0 lições) e filtros ativos
   - Bloqueio de 10/20/30 e "Iniciar Simulado" conforme questões disponíveis
   - Marcação data-pf-pill / data-pf-active para alto contraste nos 4 temas
   ===================================================================== */
(function () {
  'use strict';

  const ACTIVE_CLASSES = ['active', 'is-active', 'selected'];
  const TYPE_SHORT = {
    'multipla escolha': 'ME',
    'múltipla escolha': 'ME',
    'v / f': 'VF',
    'v/f': 'VF',
    'multipla selecao': 'MS',
    'múltipla seleção': 'MS'
  };

  let observer = null;
  let rafId = null;
  let lastFallbackKey = '';

  function normText(str) {
    return String(str || '').replace(/\s+/g, ' ').trim();
  }

  function isActiveBtn(btn) {
    if (!btn) return false;
    if (btn.getAttribute('aria-pressed') === 'true') return true;
    if (btn.getAttribute('aria-checked') === 'true') return true;
    if (btn.dataset.active === 'true') return true;
    return ACTIVE_CLASSES.some((c) => btn.classList.contains(c));
  }

  function isFilterBtnCandidate(btn) {
    if (!btn || btn.tagName !== 'BUTTON') return false;
    if (btn.hasAttribute('data-elen')) return false;
    if (btn.id === 'btnStartExam' || btn.id === 'btnResumeExam') return false;
    const t = normText(btn.textContent);
    if (/^(restaurar\s+tudo|iniciar\s+simulado|retomar\s+salvo|sem\s+questões|todas|nenhuma|limpar)/i.test(t)) return false;
    return true;
  }

  function getGroupButtons(setup, headingRegex) {
    const els = Array.from(setup.querySelectorAll('div, span, label, p, h3, h4, h5, strong, legend'))
      .filter((el) => {
        if (el.querySelector('button')) return false;
        const txt = normText(el.textContent);
        return txt.length > 0 && txt.length <= 40 && headingRegex.test(txt);
      });
    const heading = els[els.length - 1];
    if (!heading) return [];

    // Caso 1: irmão seguinte é um container com os botões
    const next = heading.nextElementSibling;
    if (next) {
      if (next.tagName === 'BUTTON' && isFilterBtnCandidate(next)) {
        const list = [];
        let cur = next;
        while (cur && cur.tagName === 'BUTTON' && isFilterBtnCandidate(cur)) {
          list.push(cur);
          cur = cur.nextElementSibling;
        }
        if (list.length) return list;
      }
      const sibBtns = Array.from(next.querySelectorAll('button')).filter(isFilterBtnCandidate);
      if (sibBtns.length) return sibBtns;
    }

    // Caso 2: pai envolve o título e os botões diretamente
    const parent = heading.parentElement;
    if (parent && parent !== setup) {
      const pBtns = Array.from(parent.querySelectorAll('button')).filter(isFilterBtnCandidate);
      if (pBtns.length && pBtns.length <= 6) return pBtns;
    }
    return [];
  }

  function setTextIfChanged(el, nextText) {
    if (el && normText(el.textContent) !== nextText) {
      el.textContent = nextText;
    }
  }

  function tagGroup(btns, groupName) {
    btns.forEach((btn) => {
      if (btn.dataset.pfPill !== '1') btn.dataset.pfPill = '1';
      if (btn.dataset.pfGroup !== groupName) btn.dataset.pfGroup = groupName;
      const active = isActiveBtn(btn) ? 'true' : 'false';
      if (btn.dataset.pfActive !== active) btn.dataset.pfActive = active;
    });
  }

  function getLessonNumbers(lessonBtns) {
    const nums = [];
    lessonBtns.forEach((btn) => {
      if (!isActiveBtn(btn)) return;
      const m = normText(btn.textContent).match(/L\s*0?(\d+)/i);
      if (m) nums.push(Number(m[1]));
    });
    return Array.from(new Set(nums)).sort((a, b) => a - b);
  }

  function formatLessonsPhrase(nums) {
    if (!nums.length) return '';
    const pad = (n) => String(n).padStart(2, '0');
    if (nums.length === 1) return `a Lição ${pad(nums[0])}`;
    const isContiguous = nums[nums.length - 1] - nums[0] === nums.length - 1;
    if (isContiguous) {
      return nums.length === 2
        ? `as Lições ${pad(nums[0])} e ${pad(nums[1])}`
        : `as Lições ${pad(nums[0])}–${pad(nums[nums.length - 1])}`;
    }
    return `as Lições ${nums.slice(0, -1).map(pad).join(', ')} e ${pad(nums[nums.length - 1])}`;
  }

  function getActiveFiltersTag(typeBtns, extraBtns) {
    const parts = [];
    if (typeBtns.length) {
      const activeTypes = typeBtns.filter(isActiveBtn);
      if (activeTypes.length > 0 && activeTypes.length < typeBtns.length) {
        const labels = activeTypes.map((b) => {
          const raw = normText(b.textContent);
          return TYPE_SHORT[raw.toLowerCase()] || raw;
        });
        parts.push(labels.join(', '));
      }
    }
    if (extraBtns.length) {
      extraBtns.filter(isActiveBtn).forEach((b) => {
        parts.push(normText(b.textContent));
      });
    }
    return parts.length ? ` (${parts.join(' • ')})` : '';
  }

  function getPaceLabel(paceBtns) {
    const active = paceBtns.find(isActiveBtn);
    if (!active) return null;
    const txt = normText(active.textContent);
    if (/(livre|sem\s+limite)/i.test(txt)) return 'tempo livre (sem limite)';
    const mSec = txt.match(/(\d+)\s*s/i);
    if (mSec) {
      const sec = Number(mSec[1]);
      if (!Number.isFinite(sec) || sec <= 0) return null;
      if (sec === 60) return '1 min por questão';
      if (sec === 90) return '1,5 min por questão';
      if (sec === 120) return '2 min por questão';
      const minVal = (sec / 60).toFixed(sec % 60 === 0 ? 0 : 1).replace('.', ',');
      return `${minVal} min por questão`;
    }
    const mMin = txt.match(/(\d+(?:[.,]\d+)?)\s*min/i);
    if (mMin) {
      return `${mMin[1].replace('.', ',')} min por questão`;
    }
    return null;
  }

  function getAvailableCount(setup) {
    const els = setup.querySelectorAll('p, div, span, strong');
    for (const el of els) {
      if (el.querySelector('button') || el.closest('.hidden')) continue;
      const txt = normText(el.textContent);
      if (!txt || txt.length > 100) continue;
      const m = txt.match(/(\d+)\s+quest(?:ão|ões)\s+disponíve(?:l|is)/i);
      if (m) return Number(m[1]);
    }
    return null;
  }

  function findLeadSubtitle(tabProva) {
    const cached = tabProva.querySelector('[data-pf-role="lead"]');
    if (cached) return cached;
    const leads = tabProva.querySelectorAll('p.section-lead, p');
    for (const p of leads) {
      if (p.closest('#provaMode-timer')) continue;
      if (/sem gabarito imediato/i.test(normText(p.textContent))) {
        p.dataset.pfRole = 'lead';
        return p;
      }
    }
    return null;
  }

  function findSetupHint(setup) {
    const cached = setup.querySelector('[data-pf-role="setup-hint"]');
    if (cached) return cached;
    const ps = setup.querySelectorAll('p, div, span');
    for (const el of ps) {
      if (el.querySelector('button')) continue;
      const txt = normText(el.textContent);
      if (/^escolha o tamanho do simulado/i.test(txt)) {
        el.dataset.pfRole = 'setup-hint';
        return el;
      }
    }
    return null;
  }

  function getSafeStartLabel(startBtn) {
    if (startBtn.dataset.origLabel) return startBtn.dataset.origLabel;
    const cur = normText(startBtn.textContent);
    const valid = cur && !/^sem\s+questões/i.test(cur) && !/\(\d+\s+quest(?:ão|ões)\)/i.test(cur);
    startBtn.dataset.origLabel = valid ? cur : 'Iniciar Simulado';
    return startBtn.dataset.origLabel;
  }

  function syncProvaUI() {
    const tabProva = document.getElementById('tab-prova');
    const setup = document.getElementById('examSetup');
    if (!tabProva || !setup || setup.classList.contains('hidden')) return;

    if (observer) observer.disconnect();
    try {
      const lessonBtns = getGroupButtons(setup, /^lições\s+incluídas$/i);
      const typeBtns = getGroupButtons(setup, /^tipos\s+de\s+questão$/i);
      const extraBtns = getGroupButtons(setup, /^filtros\s+extras$/i);
      const paceBtns = getGroupButtons(setup, /^ritmo\s+do\s+cronômetro$/i);

      tagGroup(lessonBtns, 'lessons');
      tagGroup(typeBtns, 'types');
      tagGroup(extraBtns, 'extras');
      tagGroup(paceBtns, 'pace');

      // 1. Atualiza o subtítulo conforme o ritmo selecionado
      const leadEl = findLeadSubtitle(tabProva);
      const paceLabel = getPaceLabel(paceBtns);
      if (leadEl && paceLabel) {
        setTextIfChanged(
          leadEl,
          `Sem gabarito imediato até a entrega final — ${paceLabel}, nota 0–10 e gabarito comentado.`
        );
      }

      // 2. Atualiza o texto "Escolha o tamanho do simulado..." (inclusive com 0 lições)
      const hintEl = findSetupHint(setup);
      const activeLessons = getLessonNumbers(lessonBtns);
      if (hintEl && lessonBtns.length) {
        if (activeLessons.length) {
          const lessonPhrase = formatLessonsPhrase(activeLessons);
          const filterTag = getActiveFiltersTag(typeBtns, extraBtns);
          setTextIfChanged(
            hintEl,
            `Escolha o tamanho do simulado abrangendo ${lessonPhrase}${filterTag}:`
          );
        } else {
          setTextIfChanged(
            hintEl,
            'Escolha o tamanho do simulado (nenhuma lição selecionada):'
          );
        }
      }

      // 3. Bloqueia botões 10/20/30 e "Iniciar Simulado" conforme quantidade disponível
      const available = getAvailableCount(setup);
      if (available !== null) {
        const sizeBtns = Array.from(setup.querySelectorAll('button[data-elen]'));
        sizeBtns.forEach((btn) => {
          const n = Number(btn.dataset.elen) || 0;
          const blocked = available < n;
          if (btn.disabled !== blocked) btn.disabled = blocked;
          btn.setAttribute('aria-disabled', blocked ? 'true' : 'false');
          const nextTitle = blocked ? `Requer ao menos ${n} questões (disponíveis: ${available})` : '';
          if (btn.title !== nextTitle) btn.title = nextTitle;
        });

        // Se o tamanho ativo ficou acima do disponível (>= 10), recua para o maior válido
        const activeSize = sizeBtns.find(isActiveBtn);
        if (activeSize && activeSize.disabled && available >= 10) {
          const best = sizeBtns
            .filter((b) => !b.disabled)
            .sort((a, b) => (Number(b.dataset.elen) || 0) - (Number(a.dataset.elen) || 0))[0];
          const fbKey = `${available}:${best ? best.dataset.elen : 'none'}`;
          if (best && lastFallbackKey !== fbKey) {
            lastFallbackKey = fbKey;
            setTimeout(() => {
              if (!best.disabled && !isActiveBtn(best)) best.click();
            }, 0);
          }
        } else {
          lastFallbackKey = '';
        }

        const startBtn = document.getElementById('btnStartExam');
        if (startBtn) {
          const origLabel = getSafeStartLabel(startBtn);
          if (available === 0) {
            if (!startBtn.disabled) startBtn.disabled = true;
            startBtn.setAttribute('aria-disabled', 'true');
            setTextIfChanged(startBtn, 'Sem questões disponíveis');
          } else if (available < 10) {
            if (startBtn.disabled) startBtn.disabled = false;
            startBtn.setAttribute('aria-disabled', 'false');
            setTextIfChanged(
              startBtn,
              `${origLabel} (${available} ${available === 1 ? 'questão' : 'questões'})`
            );
          } else {
            if (startBtn.disabled) startBtn.disabled = false;
            startBtn.setAttribute('aria-disabled', 'false');
            setTextIfChanged(startBtn, origLabel);
          }
        }
      }
    } finally {
      if (observer) {
        observer.observe(tabProva, {
          childList: true,
          subtree: true,
          characterData: true,
          attributes: true,
          attributeFilter: ['class', 'aria-pressed', 'aria-checked', 'data-active']
        });
      }
    }
  }

  function scheduleSync() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      syncProvaUI();
    });
  }

  function boot() {
    const tabProva = document.getElementById('tab-prova');
    if (!tabProva) return;

    observer = new MutationObserver(scheduleSync);
    syncProvaUI();

    tabProva.addEventListener('click', (e) => {
      if (e.target.closest('#btnStartExam')) {
        const setup = document.getElementById('examSetup');
        if (setup && getAvailableCount(setup) === 0) {
          e.preventDefault();
          e.stopPropagation();
          window.ALTAR_UTILS?.toast('Ajuste os filtros para ter ao menos 1 questão disponível.');
          return;
        }
      }
      scheduleSync();
      setTimeout(syncProvaUI, 30);
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 0));
  } else {
    setTimeout(boot, 0);
  }
})();
