import type { Vehicle } from '@/data/portfolio';

function Wheel({ x, y, size = 1, id }: { x: number; y: number; size?: number; id: string }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}>
    <g className="wheel-assembly">
    {/* Rubber sidewall and shoulder: these details rotate with the complete wheel. */}
    <circle r="29" fill="#030507" stroke="#252d35" strokeWidth="2" />
    <circle r="26.5" fill="none" stroke="#59636e" strokeWidth="1.1" strokeDasharray="1.5 2.2" opacity=".8" />
    <circle r="24.5" fill="#080c11" stroke="#89939d" strokeWidth=".8" />
    <circle r="22" fill="#151c24" stroke="#05080b" strokeWidth="2" />
    {/* Directional tread blocks make the tyre read as rubber, not a plain disc. */}
    <g fill="#77818a" opacity=".58">
      {Array.from({ length: 24 }, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d="M-1.1 -27.1 L1.1 -27.1 L1.7 -24.7 L-1.7 -24.7Z" />)}
    </g>
    <g className="wheel-rotor">
      <circle r="19.5" fill="#252e37" stroke="#b7c1ca" strokeWidth="1.1" />
      <circle r="17" fill="#111820" stroke="#5d6975" strokeWidth="1" />
      <circle r="14.5" fill="#303a44" stroke="#d0d7de" strokeWidth=".8" />
      {/* Ventilated brake disc with drilled holes. */}
      <circle r="12.3" fill="#171e26" stroke="#89949f" strokeWidth="1" />
      <g fill="#9ba7b2" opacity=".85">
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={Math.cos(i * Math.PI / 6) * 10.1} cy={Math.sin(i * Math.PI / 6) * 10.1} r=".85" />)}
      </g>
      {/* Ten paired spokes with tapered metallic highlights. */}
      <g strokeLinecap="round" fill="none">
        {Array.from({ length: 10 }, (_, i) => <g key={i} transform={`rotate(${i * 36})`}>
          <path d="M-2.1 -3 L-5.1 -15.5" stroke="#080d12" strokeWidth="3.7" />
          <path d="M2.1 -3 L5.1 -15.5" stroke="#c2ccd5" strokeWidth="2.5" />
          <path d="M2.1 -3 L5.1 -15.5" stroke="#596571" strokeWidth=".8" />
        </g>)}
      </g>
      <circle r="6.2" fill="#687582" stroke="#e0e6eb" strokeWidth="1" />
      <circle r="3.1" fill="#111820" stroke="#aeb8c1" strokeWidth=".8" />
      <circle r="1.1" fill="#e4e9ee" />
      <path d="M-15 -8 Q-19 -3 -16 5 L-12 5 Q-10 -2 -12 -8Z" fill="#e1b34f" stroke="#4a3520" strokeWidth=".8" />
    </g>
    <path d="M-25 -10 Q-28 0 -23 12" fill="none" stroke="#dce3e9" strokeWidth=".65" opacity=".42" />
    <path d="M-4 -24 Q0 -27 4 -24" fill="none" stroke={`url(#rim-${id})`} strokeWidth="1.5" />
    </g>
  </g>;
}

export default function VehicleArt({ vehicle, selected = false }: { vehicle: Vehicle; selected?: boolean }) {
  const id = `vehicle-${vehicle.id}`;
  const isFormula = vehicle.model === 'formula';
  const isHyper = vehicle.model === 'hypercar';
  return <svg className={`vehicle-art ${vehicle.model} ${selected ? 'is-selected' : ''}`} viewBox="0 0 620 260" role="img" aria-label={`${vehicle.model} performance vehicle illustration`}>
    <defs>
      <linearGradient id={`paint-${id}`} x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stopColor={vehicle.accent}/><stop offset=".48" stopColor={vehicle.accent}/><stop offset="1" stopColor="#171c22"/></linearGradient>
      <linearGradient id={`glass-${id}`} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#a8c4d7" stopOpacity=".8"/><stop offset=".45" stopColor="#263b4c"/><stop offset="1" stopColor="#070b10"/></linearGradient>
      <linearGradient id={`rim-${id}`}><stop stopColor="#fff"/><stop offset="1" stopColor="#59636e"/></linearGradient>
      <filter id={`lamp-${id}`} x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id={`shadow-${id}`}><feGaussianBlur stdDeviation="8"/></filter>
    </defs>
    <ellipse cx="310" cy="224" rx="250" ry="13" fill="#000" opacity=".65" filter={`url(#shadow-${id})`}/>
    <ellipse className="vehicle-underglow" cx="310" cy="219" rx="205" ry="8" fill={vehicle.accent} opacity=".32" />
    {isFormula ? <g>
      <path d="M48 174 L102 164 L168 155 L214 129 L254 105 L363 105 L408 137 L466 153 L568 163 L578 178 L510 184 L445 178 L405 170 L217 170 L163 183 L78 184Z" fill={`url(#paint-${id})`} stroke={vehicle.accent} strokeWidth="2.5"/>
      <path d="M232 127 L257 82 L346 82 L382 130Z" fill={`url(#glass-${id})`} stroke="#aebdca" strokeWidth="2"/>
      <path d="M257 82 L273 66 L335 66 L350 82 M281 67 L287 49 L327 49 L334 67" fill="#111820" stroke={vehicle.accent} strokeWidth="3"/>
      <path d="M268 129 L360 129 L390 153 L220 153Z" fill="#0a0e13" stroke="#667582" strokeWidth="2"/>
      <path d="M62 160 L154 155 L154 174 L58 181Z M470 153 L568 162 L573 179 L470 175Z" fill="#080c11" stroke="#687582" strokeWidth="2"/>
      <path d="M44 153 L162 151 L158 160 L45 164Z M465 148 L580 158 L584 166 L466 160Z" fill="#161e27" stroke="#b6c1cb" strokeWidth="2"/>
      <path d="M280 103 L318 103 L324 129 L272 129Z" fill="#e5eaf0" opacity=".8"/>
      <path d="M199 155 L230 155 L224 170 L191 170 M386 155 L414 155 L430 170 L397 170" fill="#111820" stroke="#e9edf1" strokeWidth="2"/>
      <path d="M92 188 L92 199 L175 199 L175 188 M441 188 L441 199 L526 199 L526 188" fill="none" stroke="#c8d1da" strokeWidth="5"/>
      <path d="M98 193 L169 193 M447 193 L519 193" stroke="#f2f4f6" strokeWidth="2" opacity=".6"/>
      <Wheel x={147} y={183} size={1.08} id={id}/><Wheel x={478} y={183} size={1.08} id={id}/>
      <path d="M291 82 L291 50 M290 51 L322 51" stroke="#d6dde4" strokeWidth="3"/>
      <path d="M269 135 L352 135" stroke="#f5f7f8" strokeWidth="2" opacity=".5"/>
    </g> : <g>
      <path d={isHyper ? "M42 178 L66 151 L134 134 L190 100 Q218 82 264 82 L348 87 Q385 90 414 124 L472 138 L556 161 L581 183 L540 194 L75 194 L38 186Z" : "M35 179 L66 151 L133 139 L196 94 Q222 77 267 76 L354 82 Q388 85 421 124 L480 138 L563 164 L585 185 L546 196 L69 196 L32 188Z"} fill={`url(#paint-${id})`} stroke={vehicle.accent} strokeWidth="2.5"/>
      <path d={isHyper ? "M174 111 Q210 88 259 88 L341 93 Q376 96 401 133 L205 139Z" : "M177 108 Q213 83 262 83 L347 88 Q381 91 405 130 L205 137Z"} fill={`url(#glass-${id})`} stroke="#9babb8" strokeWidth="2"/>
      <path d="M260 85 L239 137 M346 90 L376 132" stroke="#dce5ec" strokeWidth="2" opacity=".4"/>
      <path d="M60 154 L133 142 L190 135 L419 136 L492 151" fill="none" stroke="#fff" strokeWidth="2" opacity=".42"/>
      <path d="M44 166 L111 157 L103 170 L45 178Z M502 153 L570 169 L577 181 L509 173Z" fill="#070b10" stroke="#8996a2" strokeWidth="1.5"/>
      <path d="M53 163 L109 155 L103 160 L54 169Z M510 155 L567 168 L572 174 L514 164Z" fill="#f5f8fa" filter={`url(#lamp-${id})`} className="vehicle-headlamp"/>
      <path d="M68 184 L546 184" stroke="#080b0f" strokeWidth="9"/>
      <path d="M94 192 L180 192 M435 192 L522 192" stroke="#d8e0e7" strokeWidth="3" opacity=".55"/>
      <Wheel x={151} y={190} size={1.04} id={id}/><Wheel x={470} y={190} size={1.04} id={id}/>
      {isHyper && <g fill="none" stroke="#d9e2e9" strokeWidth="3" opacity=".75"><path d="M84 145 L139 112 L183 109 L149 143 M405 134 L458 108 L501 118 L541 151"/><path d="M215 139 L247 151 L355 151 L392 138"/></g>}
      {!isHyper && <g fill="none" stroke="#10151b" strokeWidth="6"><path d="M180 120 L199 91 L221 88 M407 125 L429 111 L446 121"/><path d="M93 174 L132 167 M494 166 L540 176"/></g>}
      <path d="M207 141 L395 141" stroke="#fff" strokeWidth="2" opacity=".4"/>
    </g>}
    <path d="M70 220 H550" stroke="currentColor" opacity=".12" strokeDasharray="5 9"/>
  </svg>;
}
