'use client'
import { useEffect, useRef } from 'react'

// Illustrative 10-year portfolio scenario (ported from the reference site's wealth.js).
// The calculation is unchanged; only the text is localized.

const R = 0.0475 / 12, AMORT = 360, LTV = 0.75, CAP = 0.055, K = R / (1 - (1 + R) ** -AMORT)
const PROJECTS = [
  { start: 0, end: 0, price: 600000, before: 650000, units: 2, rent: 31200, cost: 15000, works: 0 },
  { start: 0, end: 12, convert: true, after: 850000, finalUnits: 3, afterRent: 52800, works: 105000, fee: 3500 },
  { start: 24, end: 36, price: 760000, before: 810000, units: 3, rent: 44400, cost: 19000, works: 105000, after: 1020000, finalUnits: 4, afterRent: 67200, fee: 4000 },
  { start: 48, end: 60, price: 950000, units: 5, rent: 85200, cost: 24000, works: 45000, afterRent: 90000, fee: 5000 },
  { start: 66, end: 78, price: 1650000, units: 10, rent: 150000, cost: 42000, works: 90000, afterRent: 164400, fee: 7000 },
  { start: 84, end: 96, price: 2500000, units: 15, rent: 235200, cost: 63000, works: 140000, afterRent: 246000, fee: 10000 },
  { start: 108, end: 120, price: 3350000, units: 20, rent: 315000, cost: 84000, works: 170000, afterRent: 330000, fee: 14000 },
]

function simulate() {
  let props = [], capital = 0, reserve = 0, month = 0, repayTotal = 0
  const spend = (amount) => { if (reserve >= amount) reserve -= amount; else { capital += amount - reserve; reserve = 0 } }
  const age = (to) => {
    while (month < to) {
      let monthlyFlow = 0
      for (const p of props) {
        monthlyFlow += p.rent * (1 - p.exp) / 12 - p.pay
        const before = p.debt
        p.debt = Math.max(0, p.debt * (1 + R) - p.pay)
        repayTotal += before - p.debt
      }
      if (monthlyFlow >= 0) reserve += monthlyFlow; else spend(-monthlyFlow)
      month++
    }
  }
  const snapshot = () => {
    const value = props.reduce((s, p) => s + p.value, 0), debt = props.reduce((s, p) => s + p.debt, 0)
    return { value, debt, doors: props.reduce((s, p) => s + p.units, 0), acquisitions: props.length }
  }
  return PROJECTS.map((p) => {
    const startingRepay = repayTotal
    age(p.start)
    let q, beforeValue
    if (p.convert) { q = props[0]; beforeValue = q.value }
    else {
      const exp = 0.35
      beforeValue = p.before ?? p.rent * (1 - exp) / CAP
      let loan = Math.min(p.price, beforeValue) * LTV
      if (p.units >= 5) loan = Math.min(loan, p.rent * (1 - exp) / (1.2 * K * 12))
      q = { value: beforeValue, debt: loan, rent: p.rent, exp, pay: loan * K, units: p.units }
      props.push(q)
      spend(p.price - loan + p.cost)
    }
    spend(p.works)
    const bought = snapshot()
    age(p.end)
    if (p.afterRent) {
      q.rent = p.afterRent; q.exp = q.units >= 5 ? 0.34 : 0.30; q.units = p.finalUnits ?? q.units
      q.value = p.after ?? q.rent * (1 - q.exp) / CAP
    }
    const improved = snapshot()
    if (p.afterRent) {
      const maxLoan = Math.min(q.value * LTV, q.rent * (1 - q.exp) / ((q.units >= 5 ? 1.2 : 1.0) * K * 12))
      const potential = Math.max(0, maxLoan - q.debt)
      if (potential > p.fee) { q.debt += potential; q.pay = q.debt * K; reserve += potential; spend(p.fee) }
    }
    const completed = snapshot()
    return { year: p.end / 12, startYear: p.start / 12, bought, improved, completed, repayment: repayTotal - startingRepay }
  })
}
const HISTORY = simulate()

const BUILDINGS = [{ units: 3, rows: 3, cols: 1 }, { units: 4, rows: 2, cols: 2 }, { units: 5, rows: 3, cols: 2 }, { units: 10, rows: 5, cols: 2 }, { units: 15, rows: 5, cols: 3 }, { units: 20, rows: 5, cols: 4 }]

const TEXT = {
  fr: {
    kicker: 'Scénario illustratif · 10 ans', unitsWord: 'logements', doors: 'portes', yearWord: 'Année', yearShort: 'An',
    headings: ['Premier duplex', 'Duplex → Triplex', 'Triplex → Quadruplex', '5 logements', '10 logements', '15 logements', '20 logements'],
    names: { duplex: 'Duplex', triplex: 'Triplex', quad: 'Quadruplex', n: (u) => `${u} logements` },
    phases: ['Acquisition', 'Création de valeur', 'Refinancement'],
    phaseText: {
      first: 'La première acquisition.', prepUnit: 'Un nouveau logement en préparation.', newBuilding: 'Un nouvel immeuble rejoint le portefeuille.',
      tri: 'Le duplex devient un triplex. La valeur augmente.', quad: 'Un logement de plus. Un quadruplex prend forme.', opt: 'L’optimisation augmente la valeur de l’immeuble.',
      refi: 'L’équité est mobilisée pour préparer le prochain projet.',
    },
    metrics: ['Valeur des immeubles', 'Dette hypothécaire totale', 'Patrimoine immobilier net'],
    chartTitle: 'La croissance de ton patrimoine', chartSub: 'La valeur créée et le capital remboursé augmentent l’équité.',
    legend: ['Valeur', 'Dette', 'Équité'],
    repaid: 'Capital remboursé', repaidSub: 'Depuis l’étape précédente',
    debtNote: 'La dette diminue avec les paiements, mais peut remonter lors d’une acquisition ou d’un refinancement.',
    foot: 'Scénario fictif et ambitieux sur dix ans, incluant des acquisitions sous la valeur, des conversions autorisées et environ 2,25 M$ de capital externe cumulé. Les valeurs, les financements et les résultats ne sont pas garantis. Le patrimoine immobilier net correspond à la valeur moins la dette, avant frais de vente et fiscalité.',
    assumptions: 'Hypothèses et repères de marché',
    assumptionsBody: 'Modèle illustratif sans appréciation automatique du marché : achat initial à 600 000 $, valeur estimée 650 000 $, conversion hypothétique en triplex à 850 000 $ après 105 000 $ de travaux. Les projets suivants supposent des achats négociés et des optimisations légales. Taux hypothétique de 4,75 %, amortissement de 30 ans, financement plafonné à 75 % et selon la couverture de dette. Les coûts et apports sont pris en compte dans le modèle; aucun résultat personnel n’est présumé. Les repères sont des prix demandés, non des ventes conclues : ',
    links: ['duplex', 'triplex', 'quadruplex'], conv: '. Toute conversion dépend des ', convLink: 'autorisations municipales', convEnd: ' et de l’étude de faisabilité.',
    prev: 'Projet précédent', next: 'Projet suivant', pause: 'Pause', play: 'Lecture', replay: 'Rejouer',
    pauseAria: 'Mettre l’animation en pause', playAria: 'Lancer l’animation', pickYear: 'Choisir une année', steps: 'Étapes de création de valeur',
    portfolio: (b, d) => `Portefeuille illustré : ${b} immeubles, ${d} logements`,
    chartAria: (y, v, d) => `Année ${y}, valeur des immeubles ${v}, dette ${d}`,
    locale: 'fr-CA', money: (s) => `${s} $`, short: (n, loc) => n >= 1e6 ? (n / 1e6).toLocaleString(loc, { maximumFractionDigits: 1 }) + ' M$' : Math.round(n / 1000).toLocaleString(loc) + ' k$',
  },
  en: {
    kicker: 'Illustrative scenario · 10 years', unitsWord: 'units', doors: 'units', yearWord: 'Year', yearShort: 'Yr',
    headings: ['First duplex', 'Duplex → Triplex', 'Triplex → Fourplex', '5 units', '10 units', '15 units', '20 units'],
    names: { duplex: 'Duplex', triplex: 'Triplex', quad: 'Fourplex', n: (u) => `${u} units` },
    phases: ['Acquisition', 'Value creation', 'Refinancing'],
    phaseText: {
      first: 'The first acquisition.', prepUnit: 'A new unit in preparation.', newBuilding: 'A new building joins the portfolio.',
      tri: 'The duplex becomes a triplex. Its value goes up.', quad: 'One more unit. A fourplex takes shape.', opt: 'Optimization increases the building’s value.',
      refi: 'Equity is put to work to prepare the next project.',
    },
    metrics: ['Property value', 'Total mortgage debt', 'Net real estate equity'],
    chartTitle: 'How your wealth grows', chartSub: 'Value created and principal repaid build equity.',
    legend: ['Value', 'Debt', 'Equity'],
    repaid: 'Principal repaid', repaidSub: 'Since the previous step',
    debtNote: 'Debt goes down with payments, but can go back up with an acquisition or a refinancing.',
    foot: 'A fictional, ambitious ten-year scenario, including below-value purchases, authorized conversions and about $2.25M of cumulative outside capital. Values, financing and results are not guaranteed. Net real estate equity is value minus debt, before selling costs and taxes.',
    assumptions: 'Assumptions and market references',
    assumptionsBody: 'Illustrative model with no automatic market appreciation: initial purchase at $600,000, estimated value $650,000, hypothetical conversion to a triplex worth $850,000 after $105,000 of work. Later projects assume negotiated purchases and legal optimizations. Hypothetical rate of 4.75%, 30-year amortization, financing capped at 75% and by debt coverage. Costs and contributions are included in the model; no personal result is assumed. References are asking prices, not completed sales: ',
    links: ['duplex', 'triplex', 'fourplex'], conv: '. Any conversion depends on ', convLink: 'municipal approvals', convEnd: ' and a feasibility study.',
    prev: 'Previous project', next: 'Next project', pause: 'Pause', play: 'Play', replay: 'Replay',
    pauseAria: 'Pause the animation', playAria: 'Play the animation', pickYear: 'Choose a year', steps: 'Value creation steps',
    portfolio: (b, d) => `Illustrated portfolio: ${b} buildings, ${d} units`,
    chartAria: (y, v, d) => `Year ${y}, property value ${v}, debt ${d}`,
    locale: 'en-CA', money: (s) => `$${s}`, short: (n, loc) => n >= 1e6 ? '$' + (n / 1e6).toLocaleString(loc, { maximumFractionDigits: 1 }) + 'M' : '$' + Math.round(n / 1000).toLocaleString(loc) + 'K',
  },
}

const REF_LINKS = [
  'https://www.centris.ca/fr/duplex~a-vendre~montreal-montreal-nord/14277111',
  'https://www.centris.ca/fr/triplex~a-vendre~montreal-montreal-nord/11031626',
  'https://www.centris.ca/fr/quadruplex~a-vendre~montreal-montreal-nord/11228106',
]

export default function WealthSim({ lang = 'fr' }) {
  const T = TEXT[lang] || TEXT.fr
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const el = (k) => root.querySelector(`[data-w="${k}"]`)
    const fmt = new Intl.NumberFormat(T.locale, { maximumFractionDigits: 0 })
    const money = (n) => T.money(fmt.format(Math.round(n)))
    const short = (n) => T.short(n, T.locale)
    const yrs = (n) => n.toLocaleString(T.locale, { maximumFractionDigits: 1 })
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const history = HISTORY
    let current = 0, phase = 2, playing = !reduced, started = false, timer = null, frame = null
    let displayed = { ...history[0].completed, repay: 0 }, visualYear = 0, visualCeiling = 1000000
    const phaseEls = [el('stageBuy'), el('stageGrow'), el('stageRefi')]
    const skyline = el('skyline'), timeline = el('timeline')
    skyline.innerHTML = ''; timeline.innerHTML = ''
    const nodes = [], ticks = []

    BUILDINGS.forEach((b, i) => {
      const plot = document.createElement('div'); plot.className = 'w-plot design-' + i
      const fig = document.createElement('div'); fig.className = 'w-arch'
      const roof = document.createElement('div'); roof.className = 'w-roof'
      const cornice = document.createElement('div'); cornice.className = 'w-cornice'
      const body = document.createElement('div'); body.className = 'w-facade'
      body.style.setProperty('--floors', b.rows); body.style.setProperty('--windows', b.cols)
      const windows = []
      for (let j = 0; j < b.rows * b.cols; j++) { const w = document.createElement('span'); w.className = 'w-window'; body.append(w); windows.push(w) }
      const entrance = document.createElement('div'); entrance.className = 'w-entrance'; entrance.append(document.createElement('i'))
      const ground = document.createElement('div'); ground.className = 'w-ground'
      fig.append(roof, cornice, body, entrance, ground)
      const label = document.createElement('span'); label.className = 'w-label'
      const unit = document.createElement('small'); unit.className = 'w-count'
      plot.append(fig, label, unit); skyline.append(plot); nodes.push({ plot, body, windows, label, unit })
    })
    history.forEach((step, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'w-tick'
      b.setAttribute('aria-label', `${T.yearWord} ${yrs(step.year)} : ${T.headings[i]}`)
      const dot = document.createElement('i'); const t = document.createElement('span'); t.textContent = yrs(step.year)
      b.append(dot, t); b.addEventListener('click', () => { pause(); render(i, 2, false) })
      timeline.append(b); ticks.push(b)
    })

    function updateSkyline(index, which, target) {
      const acquired = target.acquisitions
      nodes.forEach(({ plot, body, windows, label, unit }, i) => {
        const held = i < acquired
        let count = BUILDINGS[i].units
        if (i === 0) count = index === 0 || (index === 1 && which === 0) ? 2 : 3
        if (i === 1) count = index === 2 && which === 0 ? 3 : 4
        plot.classList.toggle('owned', held); plot.classList.toggle('newest', held && i === acquired - 1); plot.classList.toggle('pending', !held)
        plot.classList.toggle('is-duplex', i === 0 && count === 2)
        body.style.setProperty('--active-floors', i === 0 ? count : BUILDINGS[i].rows)
        windows.forEach((w, j) => { w.classList.toggle('unused', j >= count); w.classList.toggle('unit-added', (i === 0 && count === 3 && j === 2) || (i === 1 && count === 4 && j === 3)) })
        label.textContent = i === 0 ? (count === 2 ? T.names.duplex : T.names.triplex) : i === 1 ? (count === 3 ? T.names.triplex : T.names.quad) : T.names.n(BUILDINGS[i].units)
        unit.textContent = `${count} ${T.doors}`
      })
      skyline.setAttribute('aria-label', T.portfolio(target.acquisitions, target.doors))
      ticks.forEach((b, i) => { b.classList.toggle('past', i < index); b.classList.toggle('selected', i === index); b.setAttribute('aria-pressed', String(i === index)) })
    }
    function stagePoints(index, which, data, year) {
      const pts = []; const add = (t, s) => pts.push({ t, value: s.value, debt: s.debt })
      add(0, history[0].completed)
      for (let i = 1; i < index; i++) { add(history[i].startYear, history[i].bought); add(history[i].year, history[i].improved); add(history[i].year, history[i].completed) }
      if (index > 0) { const x = history[index]; if (which >= 1) add(x.startYear, x.bought); if (which >= 2) add(x.year, x.improved); add(year, data) }
      else pts[0] = { t: year, value: data.value, debt: data.debt }
      return pts
    }
    function drawChart(index, which, data, year, ceiling) {
      const plot = stagePoints(index, which, data, year), xx = (t) => 12 + (t / 10) * 976, yy = (v) => 230 - Math.min(1, v / ceiling) * 220
      const val = plot.map((p, i) => (i ? 'L' : 'M') + xx(p.t).toFixed(2) + ' ' + yy(p.value).toFixed(2)).join(' ')
      const debt = plot.map((p, i) => (i ? 'L' : 'M') + xx(p.t).toFixed(2) + ' ' + yy(p.debt).toFixed(2)).join(' ')
      const area = val + ' ' + plot.slice().reverse().map((p) => 'L' + xx(p.t).toFixed(2) + ' ' + yy(p.debt).toFixed(2)).join(' ') + ' Z'
      el('valuePath').setAttribute('d', val); el('debtPath').setAttribute('d', debt); el('equityArea').setAttribute('d', area)
      const last = plot[plot.length - 1]
      el('valueDot').setAttribute('cx', xx(last.t)); el('valueDot').setAttribute('cy', yy(last.value))
      el('debtDot').setAttribute('cx', xx(last.t)); el('debtDot').setAttribute('cy', yy(last.debt))
      el('yTop').textContent = short(ceiling); el('yMid').textContent = short(ceiling / 2)
      el('chart').setAttribute('aria-label', T.chartAria(yrs(year), money(data.value), money(data.debt)))
    }
    function renderNumbers(d) {
      el('value').textContent = money(d.value); el('debt').textContent = money(d.debt); el('equity').textContent = money(d.value - d.debt)
      el('repayment').textContent = money(Math.max(0, d.repay)); el('doors').textContent = fmt.format(Math.round(d.doors))
    }
    function animate(target, index, which, year, repay, doAnimate) {
      if (frame !== null) cancelAnimationFrame(frame)
      const to = { ...target, repay }, from = { ...displayed }, fromYear = visualYear, fromCeiling = visualCeiling
      const ceiling = Math.max(1000000, Math.ceil(history[index].completed.value / 1000000) * 1000000)
      const apply = (d, t, c) => { displayed = d; visualYear = t; visualCeiling = c; renderNumbers(d); drawChart(index, which, d, t, c) }
      if (!doAnimate || reduced) { apply(to, year, ceiling); return }
      const start = performance.now(), duration = 1050
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration), ease = 1 - (1 - progress) ** 3
        const next = Object.fromEntries(Object.keys(to).map((k) => [k, from[k] + (to[k] - from[k]) * ease]))
        next.doors = to.doors
        const minYear = which === 0 ? 0 : history[index].startYear
        apply(next, Math.max(minYear, fromYear + (year - fromYear) * ease), Math.max(fromCeiling + (ceiling - fromCeiling) * ease, next.value * 1.02))
        if (progress < 1) frame = requestAnimationFrame(tick); else { frame = null; apply(to, year, ceiling) }
      }
      frame = requestAnimationFrame(tick)
    }
    function render(index, which, doAnimate = true) {
      const previous = current
      current = Math.min(history.length - 1, Math.max(0, index)); phase = current === 0 ? 2 : which
      const x = history[current], target = phase === 0 ? x.bought : phase === 1 ? x.improved : x.completed, year = phase === 0 ? x.startYear : x.year
      el('headline').textContent = T.headings[current]
      el('year').textContent = `${T.yearWord} ${yrs(year)}`
      const P = T.phaseText
      el('phase').textContent = current === 0 ? P.first
        : phase === 0 ? (current === 1 ? P.prepUnit : P.newBuilding)
        : phase === 1 ? (current === 1 ? P.tri : current === 2 ? P.quad : P.opt)
        : P.refi
      phaseEls.forEach((e, i) => { const active = current === 0 ? i === 0 : i === phase; e.classList.toggle('active', active); e.classList.toggle('done', current > 0 && i < phase) })
      updateSkyline(current, phase, target)
      if (current < previous) doAnimate = false
      animate(target, current, phase, year, phase === 0 ? 0 : x.repayment, doAnimate)
      updateControl()
    }
    function updateControl() {
      const atEnd = current === history.length - 1 && phase === 2
      el('playLabel').textContent = playing ? T.pause : atEnd ? T.replay : T.play
      el('playIcon').textContent = playing ? 'Ⅱ' : atEnd ? '↻' : '▶'
      el('play').setAttribute('aria-label', playing ? T.pauseAria : atEnd ? T.replay : T.playAria)
      el('prev').disabled = current === 0; el('next').disabled = current === history.length - 1
    }
    function pause() { playing = false; clearTimeout(timer); timer = null; updateControl() }
    function advance() { if (current === history.length - 1 && phase === 2) { pause(); return } if (phase === 2) render(current + 1, 0); else render(current, phase + 1); schedule() }
    function schedule() { clearTimeout(timer); if (!playing || !started || document.hidden) return; timer = setTimeout(advance, phase === 2 ? 2600 : phase === 0 ? 1900 : 2100) }

    const onPlay = () => { if (playing) { pause(); return } if (current === history.length - 1 && phase === 2) render(0, 2, false); playing = true; started = true; updateControl(); schedule() }
    const onPrev = () => { pause(); render(current - 1, 2, false) }
    const onNext = () => { pause(); render(current + 1, 2, false) }
    const onVis = () => { if (document.hidden) { clearTimeout(timer); timer = null } else schedule() }
    el('play').addEventListener('click', onPlay); el('prev').addEventListener('click', onPrev); el('next').addEventListener('click', onNext)
    document.addEventListener('visibilitychange', onVis)
    render(0, 2, false)
    const io = new IntersectionObserver((entries) => { for (const e of entries) { if (e.isIntersecting) { started = true; schedule() } else { started = false; clearTimeout(timer); timer = null } } }, { threshold: 0.1 })
    io.observe(root)

    return () => {
      clearTimeout(timer); if (frame !== null) cancelAnimationFrame(frame); io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      el('play')?.removeEventListener('click', onPlay); el('prev')?.removeEventListener('click', onPrev); el('next')?.removeEventListener('click', onNext)
      skyline.innerHTML = ''; timeline.innerHTML = ''
    }
  }, [lang]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="w-sim" ref={rootRef}>
      <div className="w-city">
        <div className="w-city-top">
          <div>
            <p className="w-kicker">{T.kicker}</p>
            <div className="w-city-heading"><h3 data-w="headline">{T.headings[0]}</h3><span className="w-year" data-w="year">{T.yearWord} 0</span></div>
            <p className="w-phase" data-w="phase" aria-live="polite">{T.phaseText.first}</p>
          </div>
          <div className="w-doors-big"><strong data-w="doors">2</strong><span>{T.unitsWord}</span></div>
        </div>
        <div className="w-skyline" data-w="skyline" role="img" />
        <div className="w-timeline" data-w="timeline" role="group" aria-label={T.pickYear} />
        <div className="w-city-bottom">
          <div className="w-steps" aria-label={T.steps}>
            <span data-w="stageBuy"><i />{T.phases[0]}</span><span className="w-step-connector" />
            <span data-w="stageGrow"><i />{T.phases[1]}</span><span className="w-step-connector" />
            <span data-w="stageRefi"><i />{T.phases[2]}</span>
          </div>
          <div className="w-controls">
            <button type="button" className="w-icon-btn" data-w="prev" aria-label={T.prev}>←</button>
            <button type="button" className="w-play" data-w="play"><span data-w="playIcon">Ⅱ</span><span data-w="playLabel">{T.pause}</span></button>
            <button type="button" className="w-icon-btn" data-w="next" aria-label={T.next}>→</button>
          </div>
        </div>
      </div>
      <div className="w-bank">
        <div className="w-metrics">
          <div><span>{T.metrics[0]}</span><strong data-w="value">–</strong></div>
          <div><span>{T.metrics[1]}</span><strong data-w="debt">–</strong></div>
          <div className="w-net"><span>{T.metrics[2]}</span><strong data-w="equity">–</strong></div>
        </div>
        <div className="w-chart-card">
          <div className="w-chart-title">
            <div><h4>{T.chartTitle}</h4><p>{T.chartSub}</p></div>
            <div className="w-legend"><span><i className="lg-value" />{T.legend[0]}</span><span><i className="lg-debt" />{T.legend[1]}</span><span><i className="lg-equity" />{T.legend[2]}</span></div>
          </div>
          <div className="w-graph">
            <div className="w-axis-y"><span data-w="yTop">–</span><span data-w="yMid">–</span><span>0</span></div>
            <div className="w-plot-wrap">
              <div className="w-plot">
                <svg viewBox="0 0 1000 240" preserveAspectRatio="none" data-w="chart" role="img">
                  <defs><linearGradient id="wEq" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#a4c99a" stopOpacity=".55" /><stop offset="1" stopColor="#a4c99a" stopOpacity=".12" /></linearGradient></defs>
                  <line x1="0" x2="1000" y1="10" y2="10" className="w-grid" /><line x1="0" x2="1000" y1="120" y2="120" className="w-grid" /><line x1="0" x2="1000" y1="230" y2="230" className="w-grid" />
                  <path data-w="equityArea" fill="url(#wEq)" />
                  <path data-w="debtPath" className="w-debt-line" />
                  <path data-w="valuePath" className="w-value-line" />
                  <ellipse data-w="debtDot" rx="7" ry="5" className="w-debt-dot" />
                  <ellipse data-w="valueDot" rx="8" ry="6" className="w-value-dot" />
                </svg>
              </div>
              <div className="w-axis-x"><span>{T.yearShort} 0</span><span>2</span><span>4</span><span>6</span><span>8</span><span>10</span></div>
            </div>
          </div>
          <div className="w-debt-note">
            <span className="w-down">↓</span>
            <div><strong>{T.repaid}</strong><span>{T.repaidSub}</span></div>
            <strong className="w-paydown" data-w="repayment">–</strong>
            <p>{T.debtNote}</p>
          </div>
        </div>
        <div className="w-foot">
          <p>{T.foot}</p>
          <details>
            <summary>{T.assumptions}</summary>
            <p>
              {T.assumptionsBody}
              {T.links.map((l, i) => <span key={l}><a href={REF_LINKS[i]} target="_blank" rel="noopener nofollow">{l}</a>{i < 2 ? ', ' : ''}</span>)}
              {T.conv}<a href="https://montreal.ca/demarches/renover-linterieur-dun-batiment" target="_blank" rel="noopener nofollow">{T.convLink}</a>{T.convEnd}
            </p>
          </details>
        </div>
      </div>
    </div>
  )
}
