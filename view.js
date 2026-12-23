const controls = document.querySelector('form')
const fields = [
  ['設置高さ','m',0.5,10,0.1,3],
  ['俯角','°',5,90,1,45],
  ['垂直画角','°',10,120,1,60],
  ['水平画角','°',10,150,1,90],
  ['移動速度','m/s',0,20,0.1,1.5],
  ['露光時間','ms',0.1,50,0.1,5],
  ['水平画素数','px',320,7680,1,1920]
]
controls.innerHTML = fields.map(([name,unit,min,max,step,value],i) =>
  `<label for="v${i}">${name}<output></output></label>
   <input type="range" id="v${i}" min="${min}" max="${max}" step="${step}" value="${value}">`).join('')

function draw() {
  const values = Array.from(controls.querySelectorAll('input'), el => el.valueAsNumber)
  controls.querySelectorAll('output').forEach((el,i) => el.value = values[i]+' '+fields[i][1])
  const [h,tilt,v] = values
  const {near,far,center,width,blur} = calculate(...values)
  const limit = Math.max(center*1.2, 3*h, Math.min(far*1.1, 7*h))
  const scale = 600/limit
  const x = d => 50 + scale*d
  const y = 245 - h*scale
  const end = x(Math.min(limit,far))
  const top = Math.min(245,y+scale*limit*Math.tan((tilt-v/2)*Math.PI/180))
  document.querySelector('svg').innerHTML = `
    <g font-size="19" fill="#def1f6">
    <text x="220" y="31" fill="#ffbb74">━ 死角</text>
    <text x="340" y="31" fill="#64ebca">━ 撮影範囲</text>
    <text x="510" y="31">┄ 光軸</text>
    <path d="M50 ${y} L${x(near)} 245 H${end} V${top} Z" fill="#35dec0" opacity=".24"/>
    <path d="M50 ${y} L${x(center)} 245" stroke="white" stroke-dasharray="6 6"/>
    <path d="M50 ${y} V245 H650" stroke="#97afbd" stroke-width="3" fill="none"/>
    <path d="M50 245 H${x(near)}" stroke="#ffbb74" stroke-width="8"/>
    <path d="M${x(near)} 245 H${end}" stroke="#64ebca" stroke-width="8"/>
    <circle cx="50" cy="${y}" r="10" fill="white"/>
    <text x="70" y="${y-10}">${h} m</text>
    ${[0,1,2,3,4].map(i=>`<text x="${50+i*150}" y="282" text-anchor="middle">${+(limit*i/4).toFixed(2)} m</text>`).join('')}
    </g>`
  const metres = n => n.toFixed(2)+' m'
  document.querySelector('section').innerHTML = [
    ['足元の死角',metres(near)],['撮影範囲の遠端',far===Infinity?'上限なし':metres(far)],
    ['光軸位置の撮影幅',metres(width)],['露光中のブレ',blur.toFixed(2)+' px']
  ].map(([label,value])=>`<div>${label}<b>${value}</b></div>`).join('')
}
controls.oninput = draw
controls.onreset = () => requestAnimationFrame(draw)
draw()
