'use strict';
// Shared SVG artwork for the running characters and their enamel portraits.
const DinoArt=(()=>{
  const colors={
    rex:['#eeff83','#95dc35','#3f9a3b','#307b30'],
    spino:['#b8ffed','#42dace','#20769f','#146382'],
    raptor:['#c4ecff','#649ffa','#4153bc','#293982'],
    trike:['#ffde77','#ff8b41','#df4331','#b23224'],
    pachy:['#ffd7ff','#d28af8','#8642c4','#703194']
  };
  const gradient=(id,[light,base,dark])=>
    `<radialGradient id="d-${id}" cx=".38" cy=".24" r=".82">
      <stop stop-color="${light}"/><stop offset=".56" stop-color="${base}"/><stop offset="1" stop-color="${dark}"/>
    </radialGradient>`;
  const defs=Object.entries(colors).map(([id,palette])=>gradient(id,palette)).join('')+
    gradient('cream',['#fffef3','#fff1bd','#f2b264'])+
    gradient('flame',['#fff583','#ffa125','#e44924'])+
    gradient('iris',['#3c1713','#7e340f','#ffb02a'])+
    gradient('dome',['#eaffff','#7adfff','#5273ed'])+
    gradient('pink',['#ffa077','#ff6f69','#d82b55']);
  const crest={
    rex:`<path fill="url(#d-flame)" d="M49 31Q49 3 60 9L76 21Q91 -2 96 14L100 29Q122 17 123 30L119 46Q144 43 139 56L127 69 112 81Z"/>`,
    spino:`<path fill="url(#d-flame)" d="M61 50Q47 10 65 20L78 27Q88 7 94 21L99 35Q115 24 119 39L116 55Z"/>`,
    raptor:`<path fill="url(#d-flame)" d="M52 39Q60 10 109 7L95 23Q119 13 141 20L113 43Q131 36 143 44L117 65Z"/>
      <path d="M67 29Q81 16 96 14" stroke="#fff8ae" fill="none" stroke-width="4"/>`,
    trike:`<path fill="url(#d-cream)" d="M44 50L39 16 72 32 84 5 102 28 125 13 122 43 147 42 133 68 148 86 122 94 123 118 90 104Z"/>
      <path fill="url(#d-flame)" d="M42 75Q25 37 59 34Q71 1 98 26Q128 20 127 51Q148 68 130 82Q132 112 102 110L71 107Z"/>
      <path fill="#e45722" stroke="none" d="M115 59Q137 55 129 71L114 81ZM102 47Q107 25 117 38L118 55ZM79 39Q72 19 91 28L96 44Z"/>
      <path fill="url(#d-cream)" d="M58 46Q43 27 18 19Q21 38 39 57Z"/>`,
    pachy:`<path fill="url(#d-cream)" d="M38 62Q23 39 38 36Q32 16 53 22Q60 3 75 14Q89 0 99 20Q121 13 120 34Q142 34 131 56Q151 68 127 76L110 78Z"/>`
  };
  const faces={
    rex:'M14 92C3 85 4 59 24 55L35 52C38 10 112 6 126 50Q146 105 99 117Q40 133 14 92Z',
    spino:'M11 95Q-1 74 12 68L25 70Q45 77 54 53Q70 18 105 33C137 46 142 96 112 111Q69 136 11 95Z',
    raptor:'M12 89Q5 77 15 70L32 63Q45 30 85 30Q122 26 131 63L139 79 126 78 134 100 119 97Q106 123 66 123Q29 118 12 89Z',
    trike:'M19 92Q9 71 30 63Q38 36 74 41C113 38 136 96 99 115Q52 139 19 92Z',
    pachy:'M15 89Q6 65 32 60L43 46C94 11 125 45 128 74Q133 112 95 119Q41 130 15 89Z'
  };
  const features={
    rex:`<path fill="#448d2c" stroke="none" d="M87 25Q93 48 104 31L96 27ZM109 34Q98 59 119 45ZM122 51Q103 62 126 66Z"/>`,
    spino:`<path fill="#227295" stroke="none" d="M105 37L98 52 118 47ZM125 54L108 63 128 65ZM129 71L112 76 127 82Z"/>
      <path fill="url(#d-spino)" d="M34 71Q40 51 50 64" />`,
    raptor:`<path fill="#263881" stroke="none" d="M32 68Q78 39 127 58L102 63 125 68Q90 71 80 81Q68 68 32 75Z"/>
      <path fill="#fff199" stroke="none" d="M83 42Q103 32 120 48L99 44 103 51Z"/>`,
    trike:`<path fill="url(#d-cream)" d="M65 49Q52 35 48 10Q76 20 87 43Q85 53 65 49ZM20 79Q7 64 7 49Q21 54 35 74Q32 81 20 79Z"/>
      <path stroke="white" stroke-width="4" d="M60 25L69 37M15 61L20 69"/>`,
    pachy:`<path fill="url(#d-dome)" d="M31 54Q24 4 81 8C115 10 132 30 125 58Q81 36 31 54Z"/>
      <path fill="none" stroke="white" stroke-width="7" d="M45 32Q51 21 68 19M79 18L82 18"/>
      <path fill="url(#d-cream)" d="M102 51Q107 39 117 48Q133 44 131 62Q137 76 122 77Q112 71 118 62Q106 65 102 51Z"/>`
  };
  const eye=`<ellipse rx="17" ry="20" fill="#fffcf4" stroke-width="3.4"/>
    <ellipse cx="-3" cy="2" rx="12.5" ry="16" fill="url(#d-iris)" stroke-width="2"/>
    <ellipse cx="-4" cy="-1" rx="9.6" ry="12" fill="#321316" stroke="none"/>
    <g fill="white" stroke="none"><circle cx="1" cy="-6" r="5.6"/><circle cx="-8" cy="6" r="2.6"/></g>`;
  const mouth=`<g class="dino-mouth">
    <path fill="#842528" d="M21 87Q53 93 82 84Q72 108 54 111Q35 114 21 87Z"/>
    <path fill="url(#d-pink)" stroke="none" d="M34 100Q51 96 63 105Q48 116 34 100Z"/>
    <path fill="#fffef1" stroke-width="2" d="M27 88L33 97 38 89M48 90L54 97 59 89M65 88L73 96 76 86"/>
    </g>`;
  function head(id){
    const long=id==='spino', horns=id==='trike', swift=id==='raptor';
    const x=long?88:horns?77:79, y=horns?70:long?65:62;
    return `${crest[id]}
      <path d="${faces[id]}" fill="url(#d-${id})"/>
      <path d="M20 87Q62 101 91 87Q115 83 115 99Q103 119 68 119Q34 118 20 87" fill="url(#d-cream)" stroke="none"/>
      ${features[id]}
      <path d="M${long?70:horns?42:48} ${long?48:horns?59:swift?49:42}q7 -9 16 -10" stroke="#fff" opacity=".75" fill="none" stroke-width="5"/>
      <g transform="translate(${x} ${y}) scale(${horns?.86:1})">${eye}</g>
      <g stroke="none">
        <ellipse cx="103" cy="88" rx="10" ry="5" fill="#ff7370" opacity=".83"/>
        <ellipse cx="99" cy="87" rx="3.3" ry="1.6" fill="#ffd7b9"/>
        <ellipse cx="${horns?44:long?22:26}" cy="${horns||long?79:72}" rx="3" ry="4" fill="#51200f"/>
        <path d="M35 78q3 -5 6 0q-4 4 -6 0M43 74q3 -5 6 0q-4 4 -6 0" fill="#fff8af" transform="translate(0 ${horns?-7:0})"/>
      </g>
      ${mouth}`;
  }
  const sail=`<path fill="url(#d-flame)" d="M106 70Q107 27 126 31Q141 5 163 21Q186 19 192 41Q214 40 211 60L228 81 177 102Z"/>
    <path d="M127 35L136 73M155 27L152 76M183 38L168 83M202 56L180 86" stroke="#db5626" stroke-width="6"/>`;
  function leg(id,far,front=false){
    const trike=id==='trike',x=(front?108:trike?164:147)-(far?19:0);
    return `<g transform="translate(${x} 113) scale(${trike?.8:1} 1)">
      <g class="dino-leg ${far!==front?'far':''}">
        <path fill="${far?colors[id][3]:'url(#d-'+id+')'}" d="M-19 0C-28 17 -20 25 -12 31Q-10 37 -24 41Q-32 44 -28 55Q-23 60 2 57Q14 55 9 45L7 32Q23 25 17 1"/>
        <path d="M-28 54Q-26 42 -18 50L-18 56M-16 56Q-15 44 -7 50L-5 56" fill="url(#d-cream)" stroke-width="2"/>
        ${id==='raptor'?'<path fill="url(#d-cream)" d="M-21 43Q-35 48 -35 28Q-21 29 -21 43Z"/>':''}
      </g>
    </g>`;
  }
  function runner(id){
    const trike=id==='trike';
    return `<svg class="dino-art ${id}" aria-hidden="true" viewBox="0 0 260 180">
      <g class="dino-body">
      ${leg(id,true)}${trike?leg(id,true,true):''}
      ${id==='spino'?sail:''}
      <g class="dino-tail">
        <path fill="url(#d-${id})" d="M159 79Q196 94 241 65C259 55 253 87 231 103Q213 126 165 132"/>
        <path stroke="none" fill="#fff0a0" d="M173 127Q226 113 244 82Q233 114 173 129Z"/>
        <path stroke="none" fill="${colors[id][3]}" d="M197 85L210 82Q206 103 197 85M220 78L230 73Q231 92 220 78"/>
      </g>
      <path fill="url(#d-${id})" d="M70 92Q85 55 132 66Q181 65 189 101Q194 139 152 144Q89 160 70 92Z"/>
      <path fill="url(#d-cream)" stroke="none" d="M78 103Q120 96 138 136Q98 156 78 103Z"/>
      <path stroke="none" fill="${colors[id][3]}" d="M125 69Q126 96 137 70ZM142 70Q139 94 155 73ZM160 76Q153 90 176 86Z"/>
      ${leg(id,false)}
      ${trike?leg(id,false,true):`<path class="dino-arm" fill="url(#d-${id})" d="M121 110Q118 133 95 134Q82 133 83 125Q84 119 90 122Q92 116 97 121L107 111"/>`}
      <g transform="${trike?'translate(0 10)':'translate(2 -2)'}">
        <g class="dino-head">${head(id)}</g>
      </g></g></svg>`;
  }
  const portrait=id=>`<svg class="dino-art" aria-hidden="true" viewBox="0 0 150 130">${head(id)}</svg>`;
  return {defs,runner,portrait};
})();
