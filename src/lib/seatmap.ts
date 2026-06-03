import rawSvg from '../../assets/seatmap.svg?raw'

export interface SectionInfo { id: string; cat: string }
export interface SeatMapOptions { onPick?: (s: SectionInfo) => void }

// Normal colours taken from the legend rects in seapmapsvg.html
export const CAT_COLORS: Record<string, string> = {
  VIP: '#ff33ff',
  'CAT 1': '#ede83f',
  'CAT 2': '#32a6da',
  'CAT 3': '#ef5454',
  'CAT 4': '#5fba46',
  'CAT 5': '#e89123',
  'CAT 6': '#b678ff',
}

// Hover colours taken from the lighter "empty" section fills in seapmapsvg.html.
// Where no same-hue lighter section exists (VIP) the colour is computed at 50% white.
const HOVER_COLORS: Record<string, string> = {
  VIP: '#ff99ff',      // computed lighter – all PA/PB/PC/PD sections are empty/yellow, no VIP-hue ref
  'CAT 1': '#f3f19e',  // field_112 / 113 / 114 (empty, light yellow)
  'CAT 2': '#98d1ea',  // field_109_B / 111_B (empty, light blue)
  'CAT 3': '#f3a7a7',  // field_101 / 103 / 144A (empty, light pink)
  'CAT 4': '#aad39f',  // field_419 / 426 (empty, light green)
  'CAT 5': '#f1c58f',  // field_615 / 616 (empty, light peach)
  'CAT 6': '#d8bafc',  // field_607 (empty, light lavender)
}

export const PRICES: Record<string, number> = {
  VIP: 388, 'CAT 1': 328, 'CAT 2': 288, 'CAT 3': 238, 'CAT 4': 208, 'CAT 5': 168, 'CAT 6': 148,
}

// section id (after normalising _A/_B) → ticket category
const SEC_CAT: Record<string, string> = {
  // PA – centre sections VIP, side + back rows CAT 1
  PA1:'CAT 1',PA2:'VIP',PA3:'VIP',PA4:'VIP',PA5:'VIP',PA6:'VIP',PA7:'CAT 1',
  PA8:'CAT 1',PA9:'CAT 1',PA10:'CAT 1',PA11:'CAT 1',PA12:'CAT 1',PA13:'CAT 1',PA14:'CAT 1',
  // PC – mirror of PA
  PC1:'CAT 1',PC2:'VIP',PC3:'VIP',PC4:'VIP',PC5:'VIP',PC6:'VIP',PC7:'CAT 1',
  PC8:'CAT 1',PC9:'CAT 1',PC10:'CAT 1',PC11:'CAT 1',PC12:'CAT 1',PC13:'CAT 1',PC14:'CAT 1',
  // PB – _A = nearer centre (VIP or CAT1), _B = further from centre (CAT1 or CAT2)
  PB1:'VIP',PB2:'VIP',PB3:'VIP',
  PB4:'CAT 1',
  PB5A:'VIP',PB5B:'CAT 1',PB6A:'VIP',PB6B:'CAT 1',PB7A:'VIP',PB7B:'CAT 1',
  PB8:'CAT 1',
  PB9A:'CAT 1',PB9B:'CAT 2',PB10A:'CAT 1',PB10B:'CAT 2',
  PB11A:'CAT 1',PB11B:'CAT 2',PB12A:'CAT 1',PB12B:'CAT 2',PB13A:'CAT 1',PB13B:'CAT 2',
  // PD – mirror of PB
  PD1:'VIP',PD2:'VIP',PD3:'VIP',
  PD4:'CAT 1',
  PD5A:'VIP',PD5B:'CAT 1',PD6A:'VIP',PD6B:'CAT 1',PD7A:'VIP',PD7B:'CAT 1',
  PD8:'CAT 1',
  PD9A:'CAT 1',PD9B:'CAT 2',PD10A:'CAT 1',PD10B:'CAT 2',
  PD11A:'CAT 1',PD11B:'CAT 2',PD12A:'CAT 1',PD12B:'CAT 2',PD13A:'CAT 1',PD13B:'CAT 2',

  // Inner bowl – CAT 1
  '112':'CAT 1','113':'CAT 1','114':'CAT 1',
  '137':'CAT 1','138':'CAT 1','139':'CAT 1',
  // 140: nearer (_A) CAT 1, further (_B) CAT 2
  '140A':'CAT 1','140B':'CAT 2',

  // Inner bowl – split sections: _A = nearer (CAT 1), _B = further (CAT 2)
  '109A':'CAT 1','109B':'CAT 2','110A':'CAT 1','110B':'CAT 2','111A':'CAT 1','111B':'CAT 2',
  '115A':'CAT 1','115B':'CAT 2','116A':'CAT 1','116B':'CAT 2','117A':'CAT 1','117B':'CAT 2',
  '134A':'CAT 1','134B':'CAT 2','135A':'CAT 1','135B':'CAT 2','136A':'CAT 1','136B':'CAT 2',
  '141A':'CAT 1','141B':'CAT 2','142A':'CAT 1','142B':'CAT 2',

  // Inner bowl – CAT 3
  '101':'CAT 3','102':'CAT 3','103':'CAT 3','104':'CAT 3','105':'CAT 3','106':'CAT 3',
  '107A':'CAT 3','107B':'CAT 3',
  '119A':'CAT 3','119B':'CAT 3',
  '120':'CAT 3','121':'CAT 3','122':'CAT 3','123':'CAT 3','124':'CAT 3','125':'CAT 3',
  '126':'CAT 3','127':'CAT 3','128':'CAT 3','129':'CAT 3','130':'CAT 3','131':'CAT 3',
  '132A':'CAT 3','132B':'CAT 3',
  '144A':'CAT 3','144B':'CAT 3',
  '145':'CAT 3','146':'CAT 3','147':'CAT 3','148':'CAT 3','149':'CAT 3','150':'CAT 3',

  // Mid ring – CAT 3
  '408':'CAT 3','409':'CAT 3','410':'CAT 3','411':'CAT 3','412':'CAT 3','413':'CAT 3',
  '414':'CAT 3','415':'CAT 3','416':'CAT 3','417':'CAT 3','418':'CAT 3',
  '433':'CAT 3','434':'CAT 3','435':'CAT 3','436':'CAT 3','437':'CAT 3','438':'CAT 3',
  '439':'CAT 3','440':'CAT 3','441':'CAT 3','442':'CAT 3','443':'CAT 3',

  // Mid ring – CAT 4
  '405':'CAT 4','406':'CAT 4','407':'CAT 4',
  '419':'CAT 4','420':'CAT 4','421':'CAT 4','422':'CAT 4','423':'CAT 4','424':'CAT 4',
  '425':'CAT 4','426':'CAT 4','427':'CAT 4','428':'CAT 4','429':'CAT 4','430':'CAT 4',
  '431':'CAT 4','432':'CAT 4',
  '444':'CAT 4','445':'CAT 4','446':'CAT 4',

  // Outer ring – CAT 5
  '608':'CAT 5','609':'CAT 5','610':'CAT 5','611':'CAT 5','612':'CAT 5','613':'CAT 5',
  '614':'CAT 5','615':'CAT 5','616':'CAT 5','617':'CAT 5','618':'CAT 5',
  '633':'CAT 5','634':'CAT 5','635':'CAT 5','636':'CAT 5','637':'CAT 5','638':'CAT 5',
  '639':'CAT 5','640':'CAT 5','641':'CAT 5','642':'CAT 5','643':'CAT 5',

  // Outer ring – CAT 6
  '606':'CAT 6','607':'CAT 6','619':'CAT 6','620':'CAT 6',
  '631':'CAT 6','632':'CAT 6','644':'CAT 6','645':'CAT 6',
}

function normId(raw: string): string {
  return raw.replace(/_([AB])$/, '$1')
}

export function render(container: HTMLElement, opts?: SeatMapOptions): SVGSVGElement {
  container.innerHTML = ''

  const doc = new DOMParser().parseFromString(rawSvg, 'image/svg+xml')
  const svg = doc.documentElement.cloneNode(true) as SVGSVGElement
  svg.removeAttribute('width')
  svg.removeAttribute('height')
  svg.style.width = '100%'
  svg.style.height = 'auto'
  svg.style.display = 'block'
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', "BTS World Tour 'Arirang' seat map")

  svg.querySelectorAll('g[id^="field_"]').forEach(g => {
    const rawId = g.id.replace(/^field_/, '')
    const id = normId(rawId)
    const cat = SEC_CAT[id]
    if (!cat) return

    g.setAttribute('data-id', id)
    g.setAttribute('data-cat', cat)
    g.setAttribute('class', 'seatmap-section')
    g.setAttribute('tabindex', '0')
    g.setAttribute('role', 'button')
    g.setAttribute('aria-label', `${cat} section ${id}, $${PRICES[cat]}`)
    ;(g as SVGGElement).style.cursor = 'pointer'

    // Overlay group: same shapes filled with category colour at 0.5 opacity.
    // The original SVG colour shows through (40–50%), preserving the slight shade
    // variation between sections in the same category ("empty" vs "active" fills).
    const overlayG = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    overlayG.classList.add('seatmap-overlay')
    overlayG.style.pointerEvents = 'none'

    g.querySelectorAll('polygon, rect, path').forEach(shape => {
      const clone = shape.cloneNode(false) as SVGElement
      clone.setAttribute('fill', CAT_COLORS[cat])
      clone.setAttribute('fill-opacity', '0.5')
      clone.removeAttribute('stroke')
      overlayG.appendChild(clone)
    })
    g.appendChild(overlayG)

    const paint = (fill: string, opacity: number) =>
      overlayG.querySelectorAll('polygon, rect, path').forEach(el => {
        el.setAttribute('fill', fill)
        el.setAttribute('fill-opacity', String(opacity))
      })

    // Initialise at normal colour
    paint(CAT_COLORS[cat], 0.5)

    g.addEventListener('mouseenter', () =>
      paint(HOVER_COLORS[cat], g.classList.contains('selected') ? 0.75 : 0.5)
    )
    g.addEventListener('mouseleave', () =>
      paint(CAT_COLORS[cat], g.classList.contains('selected') ? 0.75 : 0.5)
    )
    g.addEventListener('click', () => opts?.onPick?.({ id, cat }))
    g.addEventListener('keydown', (e: Event) => {
      const ke = e as KeyboardEvent
      if (ke.key === 'Enter' || ke.key === ' ') { ke.preventDefault(); opts?.onPick?.({ id, cat }) }
    })
  })

  container.appendChild(svg)
  return svg
}

export function clearSelection(svg: SVGSVGElement) {
  svg.querySelectorAll('.seatmap-section.selected').forEach(g => {
    g.classList.remove('selected')
    const cat = g.getAttribute('data-cat')!
    g.querySelector('.seatmap-overlay')?.querySelectorAll('polygon, rect, path').forEach(el => {
      el.setAttribute('fill', CAT_COLORS[cat])
      el.setAttribute('fill-opacity', '0.5')
    })
  })
}

export function setSelected(svg: SVGSVGElement, id: string) {
  clearSelection(svg)
  const g = svg.querySelector(`.seatmap-section[data-id="${CSS.escape(id)}"]`)
  if (!g) return
  g.classList.add('selected')
  const cat = g.getAttribute('data-cat')!
  g.querySelector('.seatmap-overlay')?.querySelectorAll('polygon, rect, path').forEach(el => {
    el.setAttribute('fill', CAT_COLORS[cat])
    el.setAttribute('fill-opacity', '0.75')
  })
}
