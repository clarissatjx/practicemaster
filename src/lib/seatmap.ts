import seatmapPng from '../../assets/bts-seatmap.png'

export interface SectionInfo { id: string; cat: string }
export interface SeatMapOptions { onPick?: (s: SectionInfo) => void }

const IMG = { src: seatmapPng as string, w: 2018, h: 1966 }
const cx = 987
const cy_base = 835

const RINGS = {
  inner: {
    inner: { cy: cy_base, rx: 328, ry: 325 },
    outer: { cy: cy_base, rx: 473, ry: 390 },
  },
  mid: {
    inner: { cy: cy_base, rx: 692, ry: 426 },
    outer: { cy: cy_base, rx: 803, ry: 494 },
  },
  outer: {
    inner: { cy: cy_base, rx: 850, ry: 540 },
    outer: { cy: cy_base, rx: 940, ry: 646 },
  },
}

export const CAT_COLORS: Record<string, string> = {
  VIP: '#e84a9a',
  'CAT 1': '#f4d63a',
  'CAT 2': '#4ec3e0',
  'CAT 3': '#e74c5f',
  'CAT 4': '#5fb963',
  'CAT 5': '#f0a04a',
  'CAT 6': '#b39ad6',
}
export const PRICES: Record<string, number> = {
  VIP: 388, 'CAT 1': 328, 'CAT 2': 288, 'CAT 3': 238, 'CAT 4': 208, 'CAT 5': 168, 'CAT 6': 148,
}

type Pt = [number, number]
type Ell = { cy: number; rx: number; ry: number }

function ptOn(ell: Ell, deg: number): Pt {
  const r = (deg * Math.PI) / 180
  return [cx + ell.rx * Math.cos(r), ell.cy + ell.ry * Math.sin(r)]
}
function lerp(a: Pt, b: Pt, t: number): Pt {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
function bandPath(outerEll: Ell, innerEll: Ell, a0: number, a1: number): string {
  const p1 = ptOn(outerEll, a0), p2 = ptOn(outerEll, a1)
  const p3 = ptOn(innerEll, a1), p4 = ptOn(innerEll, a0)
  const sweep = a1 > a0 ? 1 : 0
  return `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A${outerEll.rx} ${outerEll.ry} 0 0 ${sweep} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)} L${p3[0].toFixed(1)} ${p3[1].toFixed(1)} A${innerEll.rx} ${innerEll.ry} 0 0 ${1 - sweep} ${p4[0].toFixed(1)} ${p4[1].toFixed(1)} Z`
}
function quadPath(pts: Pt[]): string {
  return 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L') + ' Z'
}
function gridQuad(quad: Pt[], rows: number | number[], cols: number | number[]): Pt[][] {
  const [tl, tr, br, bl] = quad
  const rowFracs = Array.isArray(rows) ? cumFracs(rows) : evenFracs(rows)
  const rowsLeft = rowFracs.map((t) => lerp(tl, bl, t))
  const rowsRight = rowFracs.map((t) => lerp(tr, br, t))
  const colFracs = Array.isArray(cols) ? cumFracs(cols) : evenFracs(cols)
  const out: Pt[][] = []
  for (let r = 0; r < rowsLeft.length - 1; r++) {
    const tL = rowsLeft[r], tR = rowsRight[r], bL = rowsLeft[r + 1], bR = rowsRight[r + 1]
    for (let c = 0; c < colFracs.length - 1; c++) {
      const t1 = colFracs[c], t2 = colFracs[c + 1]
      out.push([lerp(tL, tR, t1), lerp(tL, tR, t2), lerp(bL, bR, t2), lerp(bL, bR, t1)])
    }
  }
  return out
}
function evenFracs(n: number): number[] { return Array.from({ length: n + 1 }, (_, i) => i / n) }
function cumFracs(weights: number[]): number[] {
  const total = weights.reduce((a, b) => a + b, 0)
  const out: number[] = [0]; let acc = 0
  weights.forEach((w) => { acc += w / total; out.push(acc) })
  return out
}
function splitH(quad: Pt[], t: number): [Pt[], Pt[]] {
  const [tl, tr, br, bl] = quad
  return [
    [tl, lerp(tl, tr, t), lerp(bl, br, t), bl],
    [lerp(tl, tr, t), tr, br, lerp(bl, br, t)],
  ]
}

// Bowl sections
const BOWL: [string, string, keyof typeof RINGS, number, number][] = [
  ['109','CAT 2','inner',101,92],['110','CAT 2','inner',92,84],['111','CAT 2','inner',84,75],
  ['112','CAT 1','inner',75,64],['113','CAT 1','inner',64,53],['114','CAT 1','inner',53,42],
  ['115','CAT 2','inner',42,34],['116','CAT 2','inner',34,26],['117','CAT 2','inner',26,19],
  ['119A','CAT 3','inner',19,16],['119B','CAT 3','inner',16,13],['120','CAT 3','inner',13,7],
  ['121','CAT 3','inner',7,1],['122','CAT 3','inner',1,-5],['123','CAT 3','inner',-5,-11],
  ['124','CAT 3','inner',-11,-17],['125','CAT 3','inner',-17,-23],['126','CAT 3','inner',-23,-29],
  ['127','CAT 3','inner',-29,-35],['128','CAT 3','inner',-35,-41],['129','CAT 3','inner',-41,-47],
  ['130','CAT 3','inner',-47,-53],['131','CAT 3','inner',-53,-59],['132A','CAT 3','inner',-59,-62],
  ['132B','CAT 3','inner',-62,-65],['134','CAT 2','inner',-65,-73],['135','CAT 2','inner',-73,-81],
  ['136','CAT 2','inner',-81,-87],['137','CAT 1','inner',-87,-93],['138','CAT 1','inner',-93,-100],
  ['139','CAT 1','inner',-100,-107],['140','CAT 1','inner',-107,-114],['141','CAT 2','inner',-114,-121],
  ['142','CAT 2','inner',-121,-128],['144A','CAT 3','inner',-128,-131],['144B','CAT 3','inner',-131,-134],
  ['145','CAT 3','inner',-134,-140],['146','CAT 3','inner',-140,-146],['147','CAT 3','inner',-146,-152],
  ['148','CAT 3','inner',-152,-158],['149','CAT 3','inner',-158,-164],['150','CAT 3','inner',-164,-170],
  ['101','CAT 3','inner',170,164],['102','CAT 3','inner',164,158],['103','CAT 3','inner',158,152],
  ['104','CAT 3','inner',152,146],['105','CAT 3','inner',146,140],['106','CAT 3','inner',140,134],
  ['107A','CAT 3','inner',134,131],['107B','CAT 3','inner',131,128],
  ['408','CAT 3','mid',101,92],['409','CAT 3','mid',92,83],['410','CAT 3','mid',83,74],
  ['411','CAT 3','mid',74,66],['412','CAT 3','mid',66,58],['413','CAT 3','mid',58,50],
  ['414','CAT 3','mid',50,42],['415','CAT 3','mid',42,34],['416','CAT 3','mid',34,26],
  ['417','CAT 3','mid',26,18],['418','CAT 3','mid',18,10],['419','CAT 4','mid',10,3],
  ['420','CAT 4','mid',3,-4],['421','CAT 4','mid',-4,-11],['422','CAT 4','mid',-11,-18],
  ['423','CAT 4','mid',-18,-25],['424','CAT 4','mid',-25,-32],['425','CAT 4','mid',-32,-39],
  ['426','CAT 4','mid',-39,-46],['427','CAT 4','mid',-46,-53],['428','CAT 4','mid',-53,-60],
  ['429','CAT 4','mid',-60,-67],['430','CAT 4','mid',-67,-74],['431','CAT 4','mid',-74,-81],
  ['432','CAT 4','mid',-81,-88],['433','CAT 3','mid',-88,-96],['434','CAT 3','mid',-96,-104],
  ['435','CAT 3','mid',-104,-112],['436','CAT 3','mid',-112,-120],['437','CAT 3','mid',-120,-128],
  ['438','CAT 3','mid',-128,-136],['439','CAT 3','mid',-136,-144],['440','CAT 3','mid',-144,-152],
  ['441','CAT 3','mid',-152,-160],['442','CAT 3','mid',-160,-168],['443','CAT 3','mid',-168,-176],
  ['444','CAT 4','mid',176,169],['445','CAT 4','mid',169,162],['446','CAT 4','mid',162,155],
  ['405','CAT 4','mid',148,141],['406','CAT 4','mid',141,134],['407','CAT 4','mid',134,127],
  ['606','CAT 6','outer',152,145],['607','CAT 6','outer',145,138],['608','CAT 5','outer',138,129],
  ['609','CAT 5','outer',129,119],['610','CAT 5','outer',119,110],['611','CAT 5','outer',110,101],
  ['612','CAT 5','outer',101,92],['613','CAT 5','outer',92,82],['614','CAT 5','outer',82,73],
  ['615','CAT 5','outer',73,64],['616','CAT 5','outer',64,55],['617','CAT 5','outer',55,46],
  ['618','CAT 5','outer',46,37],['619','CAT 6','outer',37,30],['620','CAT 6','outer',30,23],
  ['631','CAT 6','outer',-23,-30],['632','CAT 6','outer',-30,-37],['633','CAT 5','outer',-37,-46],
  ['634','CAT 5','outer',-46,-55],['635','CAT 5','outer',-55,-64],['636','CAT 5','outer',-64,-73],
  ['637','CAT 5','outer',-73,-82],['638','CAT 5','outer',-82,-91],['639','CAT 5','outer',-91,-100],
  ['640','CAT 5','outer',-100,-109],['641','CAT 5','outer',-109,-118],['642','CAT 5','outer',-118,-128],
  ['643','CAT 5','outer',-128,-138],['644','CAT 6','outer',-138,-145],['645','CAT 6','outer',-145,-152],
]

const SNE: Pt=[1126,748],SNW: Pt=[848,748],SSE: Pt=[1126,936],SSW: Pt=[848,936]
const FNE: Pt=[1313,613],FNW: Pt=[661,613],FSE: Pt=[1313,1067],FSW: Pt=[661,1067]

interface FloorSection { id: string; cat: string; quad: Pt[] }
const FLOOR: FloorSection[] = []

// PA
{
  const PA: Pt[] = [FNW,FNE,SNE,SNW]
  const back = gridQuad(PA,[0.5,0.5],7).slice(0,7)
  const backLabels=['PA14','PA13','PA12','PA11','PA10','PA9','PA8']
  back.forEach((q,i)=>FLOOR.push({id:backLabels[i],cat:'CAT 1',quad:q}))
  const PA_front: Pt[]=[lerp(PA[0],PA[3],0.5),lerp(PA[1],PA[2],0.5),PA[2],PA[3]]
  const front=gridQuad(PA_front,1,[0.7,1.1,1.1,1.1,1.1,1.1,0.7])
  const fl=['PA7','PA6','PA5','PA4','PA3','PA2','PA1']
  const fc=['CAT 1','VIP','VIP','VIP','VIP','VIP','CAT 1']
  front.forEach((q,i)=>FLOOR.push({id:fl[i],cat:fc[i],quad:q}))
}
// PC
{
  const PC: Pt[]=[SSW,SSE,FSE,FSW]
  const innerQ: Pt[]=[PC[0],PC[1],lerp(PC[1],PC[2],0.5),lerp(PC[0],PC[3],0.5)]
  const inner=gridQuad(innerQ,1,[0.7,1.1,1.1,1.1,1.1,1.1,0.7])
  const il=['PC1','PC2','PC3','PC4','PC5','PC6','PC7']
  const ic=['CAT 1','VIP','VIP','VIP','VIP','VIP','CAT 1']
  inner.forEach((q,i)=>FLOOR.push({id:il[i],cat:ic[i],quad:q}))
  const outerQ: Pt[]=[lerp(PC[0],PC[3],0.5),lerp(PC[1],PC[2],0.5),PC[2],PC[3]]
  const outer=gridQuad(outerQ,1,7)
  const ol=['PC8','PC9','PC10','PC11','PC12','PC13','PC14']
  outer.forEach((q,i)=>FLOOR.push({id:ol[i],cat:'CAT 1',quad:q}))
}
// PB
{
  const PB: Pt[]=[SNE,FNE,FSE,SSE]
  const cols3=gridQuad(PB,1,[0.6,1.0,1.0])
  const [colInner,colMid,colOuter]=cols3
  gridQuad(colInner,3,1).forEach((q,i)=>FLOOR.push({id:['PB3','PB2','PB1'][i],cat:'VIP',quad:q}))
  const mr=gridQuad(colMid,[0.5,1,1,1,1,0.5],1)
  const ml=['PB8','PB7','PB6','PB5','PB4','PB9']
  const mc=['CAT 1','VIP','VIP','VIP','VIP','CAT 1']
  mr.forEach((q,i)=>FLOOR.push({id:ml[i],cat:mc[i],quad:q}))
  gridQuad(colOuter,4,1).forEach((q,i)=>{
    const [ih,oh]=splitH(q,0.5)
    FLOOR.push({id:['PB13','PB12','PB11','PB10'][i],cat:'CAT 1',quad:ih})
    FLOOR.push({id:['PB13','PB12','PB11','PB10'][i],cat:'CAT 2',quad:oh})
  })
}
// PD
{
  const PD: Pt[]=[FNW,SNW,SSW,FSW]
  const cols3=gridQuad(PD,1,[1.0,1.0,0.6])
  const [colOuter,colMid,colInner]=cols3
  gridQuad(colOuter,5,1).forEach((q,i)=>{
    const [oh,ih]=splitH(q,0.5)
    FLOOR.push({id:['PD9','PD10','PD11','PD12','PD13'][i],cat:'CAT 2',quad:oh})
    FLOOR.push({id:['PD9','PD10','PD11','PD12','PD13'][i],cat:'CAT 1',quad:ih})
  })
  const mr=gridQuad(colMid,[0.5,1,1,1,0.5],1)
  const ml=['PD4','PD5','PD6','PD7','PD8']
  const mc=['CAT 1','VIP','VIP','VIP','CAT 1']
  mr.forEach((q,i)=>FLOOR.push({id:ml[i],cat:mc[i],quad:q}))
  gridQuad(colInner,3,1).forEach((q,i)=>FLOOR.push({id:['PD1','PD2','PD3'][i],cat:'VIP',quad:q}))
}

function svgNS(tag: string): Element {
  return document.createElementNS('http://www.w3.org/2000/svg', tag)
}

export function render(container: HTMLElement, opts?: SeatMapOptions): SVGSVGElement {
  container.innerHTML = ''
  const svg = svgNS('svg') as SVGSVGElement
  svg.setAttribute('viewBox', `0 0 ${IMG.w} ${IMG.h}`)
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet')
  svg.style.width = '100%'
  svg.style.height = 'auto'
  svg.style.display = 'block'
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', "BTS World Tour 'Arirang' seat map")

  const img = svgNS('image') as SVGImageElement
  img.setAttribute('href', IMG.src)
  img.setAttribute('x', '0'); img.setAttribute('y', '0')
  img.setAttribute('width', String(IMG.w)); img.setAttribute('height', String(IMG.h))
  img.setAttribute('preserveAspectRatio', 'none')
  svg.appendChild(img)

  const gSections = svgNS('g') as SVGGElement
  svg.appendChild(gSections)

  function mkSection(id: string, cat: string, d: string) {
    const path = svgNS('path') as SVGPathElement
    path.setAttribute('d', d)
    path.setAttribute('fill', CAT_COLORS[cat] || '#ffffff')
    path.setAttribute('fill-opacity', '0')
    path.setAttribute('stroke', 'transparent')
    path.setAttribute('stroke-width', '2')
    path.setAttribute('class', 'seatmap-section')
    path.setAttribute('data-id', id)
    path.setAttribute('data-cat', cat)
    path.setAttribute('data-label', id)
    path.setAttribute('tabindex', '0')
    path.setAttribute('role', 'button')
    path.setAttribute('aria-label', `${cat} section ${id}, $${PRICES[cat]}`)
    const handler = () => opts?.onPick?.({ id, cat })
    path.addEventListener('click', handler)
    path.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler() }
    })
    return path
  }

  BOWL.forEach(([id, cat, ring, a0, a1]) => {
    const r = RINGS[ring]
    gSections.appendChild(mkSection(id, cat, bandPath(r.outer, r.inner, a0, a1)))
  })
  FLOOR.forEach((item) => {
    gSections.appendChild(mkSection(item.id, item.cat, quadPath(item.quad)))
  })

  container.appendChild(svg)
  return svg
}

export function clearSelection(svg: SVGSVGElement) {
  svg.querySelectorAll('.seatmap-section.selected').forEach((p) => p.classList.remove('selected'))
}

export function setSelected(svg: SVGSVGElement, label: string) {
  clearSelection(svg)
  svg.querySelectorAll('.seatmap-section').forEach((p) => {
    if (p.getAttribute('data-label') === label) p.classList.add('selected')
  })
}
