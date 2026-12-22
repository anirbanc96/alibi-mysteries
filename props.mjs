// Small engraved objects. All dimensions are in the same 120 × 100 world.
const ink='#09141d', navy='#192b35', slate='#42606a', jade='#23706c', sea='#77b9ac',
  cream='#fff0be', gold='#df9e40', sienna='#945437', red='#9e2533', ruby='#df4639', wine='#491827';
const line=(d,c=ink,w=1.3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const p=(d,c,w=2.5,s=ink)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const f=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const o=(x,y,a,b,c,w=2.1,s=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const dot=(x,y,r,c=ink,w=0,s=ink)=>o(x,y,r,r,c,w,s);
const g=(tr,art)=>`<g transform="${tr}">${art}</g>`;
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const spark=(x,y,k=1)=>g(`translate(${x} ${y}) scale(${k})`,f('M0-10L1.6-2 7 0 1.6 1.6 0 10-1.6 1.6-7 0-1.6-2Z','#fff9d6'));
const print=(x,y,w,n)=>many(n,i=>line(`M${x} ${y+i*2.3}h${w-(i%4===3?6:i%3)}`,navy,.93));
const paper='url(#paper)',brass='url(#brass)',steel='url(#steel)',wood='url(#wood)',velvet='url(#velvet)',teal='url(#teal)',wax='url(#wax)',glass='url(#glass)',shade='url(#shade)',hatch='url(#hatch)';
function ramp(id,colors,angle=0){
  return `<linearGradient id="${id}" gradientTransform="rotate(${angle} .5 .5)">${colors.map((color,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${color}"/>`).join('')}</linearGradient>`;
}
const paints={
  paper:ramp('paper',['#ffedb7','#eed293','#ddb16e','#ae7645'],54),
  brass:ramp('brass',['#b66b32','#ffdb77','#fff7b2','#c58932','#814120','#db9b45','#fff2a5'],5),
  steel:ramp('steel',['#304752','#8fa4a0','#fff4c3','#9caeae','#49616a','#152936','#75959a'],13),
  wood:ramp('wood',['#b2693e','#733829','#3c2424','#281b20'],36),
  velvet:ramp('velvet',['#e76647','#992636','#5b1428','#260f1b'],58),
  teal:ramp('teal',['#4bafa0','#26746b','#124849','#0b222a'],54),
  wax:ramp('wax',['#ffe6a1','#ffffda','#edc67c','#a95728'],5),
  glass:ramp('glass',['#0b3236','#6bc8a5','#197565','#054944','#09252c','#217165'],0),
  shade:ramp('shade',['#69808b','#304651','#152531','#0a131c'],57),
  hatch:'<pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M-1 1L1-1M0 4L4 0M3 5L5 3" stroke="#07111a" stroke-width="1.05" opacity=".66"/></pattern>'
};
const draws={
  newspaper:()=>g('rotate(-7 60 60) skewY(3)',
    p('M14 21L100 18 108 79 98 85 11 85Z',sienna)+
    p('M12 17L57 14 101 17 106 80 58 84 10 80Z',paper)+
    f('M57 15L64 79 105 80 100 17Z','#81523042')+
    line('M16 24L57 20 97 23M15 37L57 34 98 36M15 40L98 39M15 77L58 81 101 77',navy,1.1)+
    '<text x="17" y="34" fill="#101925" font-family="Georgia,serif" font-size="9.7" letter-spacing=".16" font-weight="bold">THE GAZETTE</text>'+
    p('M17 44H53L54 62H16Z',slate,1)+dot(24,50,5,cream)+
    f('M16 60L21 55 26 57V50L30 46 34 50V54L40 50 44 52V49L47 46 50 49V57L54 59V62H16Z',navy)+
    line('M29 52v3m2-3v3m9-1v3m7-6v4',gold,1)+
    print(16,65,37,6)+print(60,43,17,15)+print(81,43,18,15)+
    f('M55 15L60 81 64 79Z',cream)+line('M59 16L61 82M79 42L80 76',navy,.85)+
    f('M11 64L17 77 58 83 12 80Z',hatch)),
  letter:()=>g('rotate(-9 60 63)',
    p('M9 32L108 30 111 84 9 86Z',paper,3)+
    f('M9 32L50 62 9 86Z','#ba8049')+f('M108 30L69 62 111 84Z','#b37942')+
    p('M10 85L51 56Q59 51 68 56L110 84Z',paper,1.5)+
    f('M12 36L53 67 64 68 108 35 108 30 11 33Z','#704231')+
    p('M9 32L108 30Q84 49 64 60Q59 63 54 60Z',paper,2)+
    line('M15 34L102 32M14 83L39 65',cream,1.5)+
    f('M14 33L45 55 18 41Z M105 33L85 48 106 36Z',hatch)+
    p('M51 51Q54 45 61 49Q69 47 69 54Q75 60 69 65Q65 71 59 68Q51 72 49 65Q43 58 51 51Z',velvet,1.5)+
    dot(59,58,7,wine,1.5,ruby)+line('M55 60Q58 51 62 56L59 62 60 57 64 59M50 55L54 51',ruby,1.3)),
  book:()=>p('M8 42Q5 36 15 33L73 15 110 36V73L48 94Q41 95 34 89L8 67Z',velvet,3.2)+
    p('M45 57L107 37 107 68 46 89Z',paper,2)+f('M47 67L107 44V69L47 89Z',hatch)+
    line('M50 62L104 44M50 76L105 59M52 83L98 67',sienna,1)+
    p('M10 36L72 14 111 36 48 58Q44 59 40 56Z',velvet,2.5)+
    line('M18 36L71 18 103 36 48 54ZM25 36L71 21 97 36 48 51Z',gold,1)+
    g('translate(60 36) scale(1.2 .62)',dot(0,0,12,wine,2,gold)+spark(0,0,1.2))+
    f('M10 41L41 61V88L10 66Z',wine)+line('M11 43L40 62M10 63L40 84M15 45V66M19 48V69M34 58V80M37 60V82',gold,1.5)+
    line('M12 37L42 56Q45 59 49 57L86 44',ruby,1.8)+
    p('M73 77L84 73 90 91 83 89 76 95Z',red,1.6)+line('M78 77L82 86',ruby,1),
  notebook:()=>p('M7 37L48 32 60 39 106 31 115 84 72 90Q63 98 55 92L8 86Z',teal,3)+
    p('M10 33Q39 19 58 37Q74 22 104 26L111 78Q77 76 61 89Q42 80 11 81Z',paper,2.4)+
    f('M50 32Q57 59 61 88Q64 54 69 31L58 37Z','#a76d3f')+
    line('M58 37L61 88M12 78Q39 76 54 84M67 82Q83 73 108 75',sienna,1)+
    line('M15 35Q35 29 48 35M67 39Q86 30 101 31',cream,2)+
    g('translate(17 39) skewY(5)',many(6,i=>line(`M0 ${i*5}q6 -5 4 0t6 -1q-1 5 3 1t3 -1 5 -1t6 0l${i%2?2:7} -1`,navy,1)))+
    g('translate(69 43) rotate(-7)',print(0,0,30,4)+print(0,13,26,6))+
    p('M44 78L50 67 94 26 100 32 54 72Z',brass,1.8)+f('M44 78L47 70 51 74Z',ink)+
    line('M55 68L95 30',red,2)+p('M91 28L98 21 105 28 99 34Z',velvet,1.5),
  portrait:()=>p('M36 66L33 93 44 92 49 75 75 78 79 93H88L79 64Z',wood)+
    o(59,48,36,43,wood,3)+o(59,47,34,40,brass)+o(59,47,30,36,sienna,1.4)+
    o(59,47,27,33,teal,2.4)+
    f('M40 70Q43 59 53 55L54 49 48 42Q40 22 60 22Q75 21 71 39L77 46 72 47 72 54 65 56 75 67 78 71Q57 90 40 70',ink)+
    f('M56 36Q66 34 69 30L70 39 74 45 70 46 71 51 62 53 57 48 54 43 52 40Z',paper)+
    f('M57 37L54 46 58 49 64 46 66 43 63 51 67 54 61 58 55 53Z',sienna)+
    f('M51 32Q57 31 62 27L61 30 69 31 60 36 57 45 54 40 51 42Z',navy)+
    f('M49 30Q42 35 47 40C38 46 49 56 54 48Q52 56 46 55Q56 61 58 47Z',ink)+
    p('M47 29L48 23Q53 17 65 19L69 25 78 21Q89 29 60 32Q43 37 38 33Z',shade,1.6)+
    line('M48 27L65 24M44 33Q60 33 76 27',gold,1)+
    line('M64 38L69 37M65 40L68 40M65 47L70 46',ink,1.4)+
    f('M54 51L66 57 69 74 60 63Z',cream)+p('M52 53L47 61 55 63 52 66 65 77Z',slate,1)+
    f('M60 59L65 57 68 60 65 63Z',red)+line('M46 66L41 70M49 66L44 72M52 68L47 74',slate,.9)+
    many(36,i=>dot(59+32*Math.cos(i*Math.PI/18),47+38*Math.sin(i*Math.PI/18),1.05,cream,.5,sienna))+
    p('M45 10Q44 4 54 8L59 2 65 8Q76 4 73 10L63 12 59 16 55 12Z',brass,1.7)+dot(59,9,3,red,1)+
    line('M33 45Q33 18 56 15',cream,1.4),
  map:()=>p('M8 29L40 20 73 31 104 20 113 81 79 92 44 82 9 93Z',paper,2.6)+
    f('M40 21L72 32 78 91 44 81Z','#8953316e')+
    f('M8 29L30 24 29 40 16 45 10 66Z M104 22L94 28 91 39 108 48Z M78 91L80 78 93 66 109 62 113 80Z',hatch)+
    line('M10 45L24 41 30 33 58 45 68 40 90 49 106 38M11 65L22 60 34 62 55 70 67 61 82 60 107 72M24 86L26 66 42 44 52 30M65 84L60 71 71 55 81 46 88 30',sienna,1.3)+
    line('M10 77Q24 69 39 74T60 58Q60 48 83 54T106 45',jade,4)+
    line('M11 76Q24 68 39 73T60 57Q60 47 83 53T105 44',sea,1)+
    line('M40 21L44 81M73 32L79 90',cream,1.4)+
    '<path d="M25 73Q28 52 43 55T67 47 91 39" fill="none" stroke="#912436" stroke-width="2.2" stroke-dasharray="3 3"/>'+
    line('M85 35L96 44M94 33L87 46',red,3)+
    dot(28,45,8,paper,1.3)+f('M28 32L30 43 38 45 30 47 28 55 26 47 18 45 26 43Z',navy)+f('M28 32V45L30 43',cream),
  boot:()=>p('M19 13Q37 8 62 15L58 43Q66 62 81 68Q108 66 110 84Q102 96 74 94L53 87 40 87 40 93 13 92 12 78Q8 67 19 50Z',wood,3.2)+
    p('M12 78L37 78Q62 82 78 87Q98 88 110 81V88Q95 98 75 94L48 86 40 86V93L13 92Z',navy,2.5)+
    p('M19 13Q43 5 63 14L62 24Q36 19 18 25Z',wood,2)+
    f('M22 27L36 24 32 43 36 47 26 49 37 55 23 56 14 69 22 53Z',sienna)+
    p('M43 24L56 25Q53 52 78 68L64 76 46 61 39 49Z',wood,1.6)+
    line('M16 63L34 60 52 77M17 66L33 63 47 76M79 70L73 80M76 70L70 78',ink,1.3)+
    f('M14 68L32 64 48 77 20 76ZM56 54L69 69 61 72Z',hatch)+
    line('M21 15Q38 10 58 15M18 59L24 48 25 28M84 71Q100 70 104 77M16 80L40 81',gold,1.5)+
    many(6,i=>{const x=[46,45,44,47,51,57][i],y=29+i*6.5;return dot(x,y,2.1,brass,1)+line(`M${x} ${y}l11 -4m-10 4 12 3`,ink,1.8)}),
  bottle:()=>p('M47 10L45 5Q59 2 74 5L72 15H47Z',paper,2)+
    p('M46 15H74L75 24Q74 30 84 32Q91 35 91 46V85Q90 95 61 94Q29 94 29 85V44Q29 33 43 31Q48 30 46 15Z',glass,3)+
    p('M43 12Q60 9 78 12V19Q60 22 43 19Z',glass,1.8)+
    f('M30 43Q60 49 89 42L89 86Q69 95 32 87Z','#071e2ba8')+
    p('M33 46Q60 52 86 46V79Q60 85 33 79Z',paper,1.6)+
    line('M36 49Q60 54 83 49V76Q60 82 36 76Z',sienna,1.2)+
    line('M50 71L70 61M69 72L51 61',ink,2.4)+
    p('M55 66Q46 52 60 52Q73 53 65 66V69H55Z',cream,1.4)+
    dot(56,60,2.45)+dot(64,60,2.45)+f('M60 62L58 65H62Z',ink)+
    line('M48 14H53M51 23V28Q52 32 41 34Q36 36 36 40M38 84L48 86',cream,2)+
    line('M85 39V43M85 83L79 86',sea,2),
  cup:()=>o(56,82,49,12,paper,3)+o(56,81,43,8,steel,1.3)+o(56,80,36,7,navy,1)+
    line('M84 49C118 26 122 74 82 72',ink,11)+line('M84 49C118 26 122 74 82 72',brass,6)+
    p('M32 75Q31 85 56 85Q78 84 77 75Z',brass,2)+
    p('M15 40Q17 82 55 81Q90 82 93 40Z',wax,2.7)+
    f('M18 50Q53 64 90 50L87 60Q56 72 22 61Z','#15425a')+
    many(7,i=>g(`translate(${26+10*i} ${56+6*Math.sin(i*.52)})`,f('M0-3L3 0 0 3-3 0Z',paper)))+
    o(54,39,39,10,brass,2.6)+o(54,39,34,7,cream,1.3)+o(54,41,32,5,wood,1.3)+
    line('M23 42Q42 46 67 45M19 51Q24 69 35 73',cream,1.8)+
    f('M85 61Q81 81 50 79Q74 76 73 65Z',hatch),
  cane:()=>p('M11 88L79 27 86 34 15 94 9 94Z',wood,3.6)+
    line('M19 86L77 34',gold,1.45)+p('M9 90L17 83 22 89 15 95 8 95Z',brass,1.7)+
    p('M70 32L82 20C106 -3 123 32 100 41Q90 44 91 35C105 31 101 20 94 24L79 40Z',brass,3)+
    line('M76 31L90 18Q99 11 106 22',cream,2.4)+line('M105 22Q111 36 97 37M78 25L88 34',sienna,1.6)+
    p('M67 31L72 26 84 39 79 44Z',steel,1.7)+line('M70 29L81 41M63 37L73 46',ink,1.6)+dot(100,37,2.6,teal,1),
  clock:()=>p('M23 89H96L90 80 75 75H43L30 80Z',wood)+p('M18 87H101L105 94H14Z',brass)+
    dot(60,48,41,wood,3)+dot(60,47,37,brass)+dot(60,47,31,paper,2.2)+
    dot(60,47,27,'none',.85,sienna)+
    many(60,i=>g(`rotate(${i*6} 60 47)`,line(i%5?'M60 18V20':'M60 18V25',ink,i%5?.7:2.4)))+
    line('M40 57L60 47 71 32',navy,3.4)+f('M41 53L37 59 45 59M65 33L73 29 71 38',ink)+dot(60,47,3.7,brass,1.4)+
    line('M60 52V62',red,1.5)+dot(60,66,5,'none',1,red)+line('M25 43Q29 15 57 12M25 90H48',cream,2)+
    f('M93 63L91 82 78 79ZM25 64L31 80 38 78Z',hatch),
  key:()=>g('translate(16 84) rotate(-40)',
    p('M0-5H79V5H31V20H23V14H19V23H11V5H0Z',brass,2.7)+
    line('M3-2H71',cream,2)+line('M3 2H65M16 7V16M26 7V11',sienna,1.4)+
    p('M64-7H71V7H64ZM56-6H60V6H56Z',brass,1.6)+
    line('M79 0C63-18 88-27 94-13C114-14 114 14 94 13C86 27 62 16 79 0Z',ink,10)+
    line('M79 0C63-18 88-27 94-13C114-14 114 14 94 13C86 27 62 16 79 0Z',gold,6)+
    line('M74-9Q74-19 86-18M94-15Q105-15 108-6M75 13L80 17',cream,2.2)+
    p('M82-12L98 0 82 12 77 0Z',brass,1.7)+dot(85,0,5,teal,1.7)),
  jewel:()=>p('M11 47L34 23 85 23 109 47 61 93Z','#e59421',3.1)+
    f('M12 47L34 24 39 47 60 24 83 47 86 24 107 47Z','#fff1a0')+
    f('M12 47L61 93 40 47ZM60 24L86 24 82 47Z','#9b481d')+
    f('M39 47L60 24 82 47 61 91Z','#ffd947')+
    f('M39 47L60 24 53 47 61 91Z','#fffacb')+f('M82 47L61 91 97 47Z',gold)+
    line('M12 47H108M34 24L39 47 60 24 82 47 86 24M39 47L61 92 82 47M25 47L60 92 97 47','#763926',1.4)+
    line('M17 44L35 25 83 25M41 48H63',cream,2)+spark(36,26,1.6)+spark(87,45,.9)+spark(100,22,.75),
  case:()=>p('M42 32L43 17Q45 10 66 12Q78 12 79 18V30H72L70 20H51L50 34Z',wood,3)+
    p('M9 35L27 26 101 24Q110 23 110 32L113 80 100 92 16 94Q8 94 8 87Z',wood,3)+
    p('M9 35L98 32 101 92 14 94Q8 94 8 88Z',wood,2)+
    f('M99 33L110 26 111 80 101 91Z',hatch)+line('M9 52L99 49 111 42M15 37L97 35',ink,2)+
    line('M11 37L92 34M11 54L93 51M47 15L66 14',gold,1.2)+
    many(2,i=>g(`translate(${21+55*i} ${35-i*2})`,p('M0 0L13-1 15 55H2Z',wood,1.7)+
      p('M0 9H14V24H0Z',brass,1.5)+p('M3 12H11V20H3Z',wine,1)+dot(7,17,2,cream)+line('M4 27L5 53',sienna,1.2)))+
    p('M47 44H61V57H47Z',brass,1.6)+dot(54,49,2.3)+line('M54 49V54',ink,2)+
    p('M57 30L66 31 74 47 62 54 53 38Z',paper,1.6)+dot(60,35,1.8)+line('M61 35L51 21',sienna,1.2)+
    f('M10 81L22 93H12ZM99 78L87 92H100Z',brass),
  fabric:()=>p('M7 72Q18 39 42 44L56 23 72 26 81 40 98 42 112 76 97 72 93 87 70 84 56 94 26 81 12 85Z',velvet,3)+
    f('M12 79L36 48 54 39 40 47 22 78 36 72 57 94 25 81ZM56 26Q65 43 50 65L46 53 56 44ZM68 36L77 52 73 69 94 49 72 85 63 82Z',wine)+
    f('M17 55L36 46 48 43 57 24 52 45 33 52 13 68ZM75 40L93 44 77 49ZM35 76L49 67 55 87Z',ruby)+
    line('M12 75L20 78 31 76 55 88 68 79 91 83 97 67 107 71M13 70L20 74 32 72 55 84 68 75 90 79 95 65 105 67',gold,1.4)+
    f('M63 31L71 45 61 70 72 79 56 87 67 77 57 66ZM84 55L94 44 93 56 80 72Z',hatch)+
    line('M23 51L42 46 55 27M74 32L80 43 94 45',cream,1.1),
  lantern:()=>line('M35 53Q16 3 60 5Q104 5 85 53',ink,5)+line('M30 34Q27 4 60 5',gold,1.4)+
    p('M40 28H80L86 77H35Z',brass,2.7)+p('M45 34H75L80 75H40Z','#f69b27',2)+
    f('M46 35H74L78 61 69 49 69 64 59 44 50 67 48 52 43 64Z','#ffcf64')+
    p('M58 72Q47 66 57 55Q63 48 59 42Q72 56 66 68Z','#fffbd2',1.5,sienna)+
    p('M35 29L46 19 47 12H73L74 19 85 29V34H35Z',shade)+
    p('M34 73H86L89 82 94 88V93H26V88L31 82Z',shade,2.7)+
    p('M43 12Q60 8 77 12V17H43Z',brass,1.5)+
    line('M39 34L79 72M80 34L40 72',ink,2)+line('M35 29H83M35 78H86M29 89H91',gold,2.3)+
    line('M41 28L49 21H57M42 36L39 63M34 83L47 83',cream,1.45)+
    many(6,i=>line(`M${48+i*5} 23v4`,ink,2)),
  footprint:()=>g('rotate(21 60 56)',
    p('M14 52L19 46 24 47 35 20 47 23 54 15 60 23 71 14 77 23 93 26 91 38 104 48 99 66 90 67 92 76 77 88 63 84 55 91 48 88 31 90 33 83 20 75 22 69 14 61Z',wood,1.5)+
    f('M19 59L26 42 48 32 40 53 43 74 34 82 25 74ZM65 24L89 28 85 39 95 51 80 55 84 80 59 82Z',hatch)+
    p('M35 73Q34 64 46 59Q61 36 74 60Q93 71 81 80Q75 85 62 78Q39 87 35 73Z',ink,1.6,sienna)+
    line('M37 75Q35 68 47 61Q55 50 60 51',gold,1.5)+
    [[30,50,-21],[49,36,-10],[69,35,8],[89,48,21]].map(([x,y,r])=>g(`translate(${x} ${y}) rotate(${r})`,
      o(0,0,8,11,ink,1.6,sienna)+f('M-3-13L0-21 3-13Z',ink)+line('M-7 2Q-9-8-2-11',gold,1.5))).join('')),
  flower:()=>line('M18 93Q67 77 79 39',ink,6)+line('M18 92Q67 76 78 39',jade,2.5)+
    p('M50 77Q21 76 19 45L29 48 34 46 47 54 52 50Z',teal,2)+p('M59 69Q84 54 106 69Q91 86 59 69Z',teal,2)+
    line('M24 50L50 74 40 55M31 66L40 63M64 70L99 69M74 69L85 63M83 70L88 75',sea,1.25)+
    p('M61 54L49 43 62 42Q54 32 65 24Q73 7 94 17Q109 18 106 34L109 44 96 52Q86 62 72 57Z',velvet,2.8)+
    p('M66 40Q61 33 68 24L84 20 98 25 89 29 88 37 75 47Z',red,1.5)+
    line('M74 38Q78 24 87 30L84 36 80 33M85 43Q99 35 102 26M60 44Q77 46 81 56',wine,2)+
    line('M63 34L68 24 82 19M78 31L85 29M91 41L99 36M52 43L68 47',ruby,2.6)+
    line('M69 21L79 17M97 19L102 22M61 44L69 46',cream,1.25)+
    f('M71 57L49 56 64 62 85 63 78 56Z',jade),
  knife:()=>p('M8 94Q31 64 63 35L80 48Q45 91 8 94Z',steel,3)+
    f('M11 92L66 42 72 47 50 67Z',slate)+f('M12 92L58 66 39 84Z',cream)+
    line('M9 93Q38 83 72 46M48 61L64 44',navy,1.4)+
    p('M64 37L94 9 109 24 79 51Z',wood,3)+
    many(6,i=>line(`M${70+4.6*i} ${37-4*i}l9 9`,i%2?ink:gold,1.7))+
    p('M56 27Q65 35 76 38L87 57 82 61Q68 41 53 36ZM93 11L102 5 115 19 108 26Z',brass,2.1)+
    dot(70,42,4,red,1)+line('M58 30L69 37M97 12L102 9 108 15M35 68L55 46',cream,1.7),
  rope:()=>many(4,i=>g(`translate(${57+i*1.4} ${72-i*11}) rotate(-6)`,
    o(0,0,42,15,'none',14,ink)+o(0,0,42,15,'none',9,'#b37b44')+
    o(0,-1.5,42,15,'none',3,'#efbe6f')+
    many(28,j=>{const a=j*Math.PI/14;return g(`translate(${42*Math.cos(a)} ${15*Math.sin(a)}) rotate(${Math.atan2(15*Math.cos(a),-42*Math.sin(a))*180/Math.PI})`,line('M-3 4L3-4','#633b29',1.5))})))+
    line('M89 24Q69 35 87 68T109 79',ink,14)+line('M89 24Q69 35 87 68T109 79','#d4924b',9)+
    line('M86 24Q67 37 84 69T106 81',cream,1.8)+
    line('M79 31L87 33M76 40L85 42M77 49L85 50M79 57L87 58M82 65L90 65M86 73L94 72M93 82L98 77M101 88L103 81',sienna,2),
  hat:()=>p('M6 69Q4 48 57 47Q115 47 114 64Q117 88 63 94Q20 96 6 69Z',shade,3)+
    f('M13 65Q39 84 98 62L114 62Q116 82 67 92Q15 90 13 65Z',hatch)+
    p('M22 26Q28 10 86 14Q98 15 95 33L91 63Q64 81 29 67Z',shade,3)+
    f('M26 27Q34 14 67 15L44 21 39 28 46 51 32 54Z',slate)+
    p('M27 53Q63 65 94 48L92 64Q62 82 29 67Z',velvet,2)+
    p('M43 58L58 59 59 72 44 71Z',brass,1.4)+p('M47 61L55 62V69L47 68Z',wine,1)+
    line('M31 20Q39 14 77 15M28 29L32 49M9 67Q17 86 68 91M30 55L40 58',cream,1.55)+
    line('M13 70Q38 88 83 77M79 19L89 21M82 20L89 25M87 31L89 24',slate,1.25),
  box:()=>p('M18 52L10 21Q47 10 93 12L104 48Z',wood,3)+
    p('M23 47L17 25Q53 16 89 18L98 44Z',velvet,1.8)+
    line('M24 43L21 28Q49 21 85 21L93 40Z',gold,1.1)+
    p('M10 61L21 46 104 42 111 60 101 91 19 94Z',wood,3)+
    p('M11 61L23 47 101 43 110 58 61 73Z',brass,1.8)+
    p('M18 60L27 50 96 47 104 57 60 69Z',velvet,1.7)+
    f('M26 57Q53 45 92 54L77 62 52 65Z',wine)+
    p('M11 61L111 58 106 90 15 94Z',wood,2.8)+
    line('M15 65L106 62 103 86 19 90Z',gold,1.3)+
    p('M50 60L70 59 69 73 61 80 53 75Z',brass,1.6)+dot(60,67,2.6)+line('M60 67V74',ink,2)+
    f('M16 83L28 92 17 93ZM93 90L106 80 105 90ZM14 62L26 62 15 71ZM96 59H110L109 69Z',brass),
  glass:()=>p('M60 57L100 91Q107 98 114 86L71 46Z',wood,3)+
    p('M62 60L76 49 85 58 71 69ZM97 88L109 77 116 84Q111 97 104 94Z',brass,2)+
    line('M76 68L99 87M83 61L104 79',sienna,1.7)+
    dot(45,39,33,brass,3)+dot(45,39,27,'#1f4956a8',2.5)+
    f('M19 41Q20 18 47 13L28 43 25 56ZM31 60L55 15 61 18 37 62Z','#98daca88')+
    line('M24 28Q31 16 46 16M16 38Q17 22 31 15M61 59L67 51M79 62L94 76',cream,2)+spark(65,14,.9),
  glove:()=>p('M23 85L31 68Q22 58 22 49L15 31Q15 23 21 27L36 44Q37 18 41 15Q46 13 47 18L46 40 57 9Q62 4 66 12L59 41 75 12Q82 7 84 16L70 46 88 26Q95 23 95 32L79 58 65 73 67 91 56 95Z',paper,2.7)+
    f('M28 54L38 59 45 69 65 67 78 54 92 31 80 56 63 73 31 71ZM42 43L47 22 47 39 56 28 50 50ZM64 45L76 25 70 44 84 32 66 56Z','#af7b4b')+
    line('M48 47L43 62M57 46L52 63M67 49L60 65M35 43Q35 54 44 55M32 68Q45 75 65 72',sienna,1.3)+
    p('M30 69L65 75 68 92 58 96 21 86Z',wax,1.8)+
    line('M26 83L57 92 65 89M37 73L32 85M41 72L37 85',sienna,1.2)+dot(56,84,4,brass,1.4)+
    line('M18 30L25 44M40 23L39 37M61 12L56 27M78 15L68 34',cream,2),
  pistol:()=>g('rotate(-12 60 55)',
    p('M10 24H55L62 18 75 20 82 30 88 21 94 24 88 36 93 49 81 60H53L45 45H10Z',steel,3)+
    p('M41 42Q35 76 67 63L80 49H73Q69 64 51 61L46 56 48 43Z',brass,1.7)+
    line('M61 51Q60 57 66 58',ink,2.6)+
    p('M80 49Q98 56 105 92Q97 101 75 95Q84 76 68 60Z',wood,3)+
    f('M77 59Q89 73 83 94L102 91Q94 69 82 57Z',hatch)+
    p('M77 92Q91 97 104 89L106 96Q95 102 75 97Z',steel,1.8)+
    p('M50 24H78V49H50Z',steel,2.3)+line('M11 36H49M12 40H43M54 30H74M54 36H74M54 44H74',ink,2.2)+
    line('M14 26H45M54 26H73M77 61L84 79',cream,1.6)+
    dot(85,43,3,brass,1)+dot(88,69,3.5,brass,1)+p('M14 24L18 18 25 24Z',navy,1.8)),
  ticket:()=>g('translate(9 32) rotate(7)',p('M0 0H98V48H0Z',paper)+line('M4 4H94V44H4ZM8 6V42M89 6V42',sienna,1))+
    g('translate(5 43) rotate(-12)',
      p('M0 0H99V16Q87 22 99 28V49H0V28Q10 23 0 17Z',paper,3)+
      line('M5 5H94V13Q82 22 94 31V44H5V31Q15 22 5 14Z',red,1.9)+
      line('M15 8V41M76 8V41M18 20H71M18 35H71',ink,1.1)+
      '<text x="20" y="17" fill="#571729" font-size="8.8" font-family="Georgia,serif" font-weight="bold" letter-spacing=".45">RAILWAY</text>'+
      f('M23 30V26L26 25V22H30V25L45 27V22H55V31H22ZM57 25H68V31H57Z',navy)+
      dot(31,31,2.5)+dot(44,31,2.5)+dot(52,31,2.5)+dot(60,31,2.5)+dot(66,31,2.5)+
      line('M19 38H41M44 38H71M79 7V41',sienna,1.2)+
      many(6,i=>line(`M82 ${11+i*5}h${i===2||i===3?2:6}`,ink,1.7))),
  window:()=>p('M18 9H102V90H18Z',wood,3)+p('M23 14H97V87H23Z',teal,2.2)+
    dot(76,35,15,cream)+
    f('M24 58L35 43 42 53 45 46 53 55 59 57 70 51 79 60 89 47 97 59V87H23Z',navy)+
    f('M23 73L38 62 46 71V53H52V68L62 78 76 61 97 72V85H23Z',ink)+
    line('M38 70V77M41 70V77M74 71V78M78 71V78',gold,2.2)+
    f('M28 16H40L25 44V30ZM46 16H50L26 58V52ZM88 16H95L61 74V59Z','#b6dcca68')+
    p('M56 14H63V46H97V53H63V87H56V53H23V46H56Z',wood,1.7)+
    p('M12 5H108V14H12ZM10 86H110V94H10Z',wood,2.4)+
    line('M15 8H104M14 88H106M20 16V82M58 15V46M24 48H92',gold,1.4)+p('M54 49H67V54H54Z',brass,1.1),
  bell:()=>p('M21 81H99L108 89 105 95H14L11 89Z',wood,2.8)+
    p('M54 26H65V46H54Z',steel,2)+o(60,25,15,6,brass,2.6)+
    p('M17 76L24 69Q25 39 56 37Q92 35 96 69L104 77V82Q61 92 17 82Z',brass,3)+
    f('M27 71Q43 79 96 69L103 79Q62 89 18 80Z','#91542680')+
    f('M69 41Q82 48 83 71L93 69Q90 47 69 41Z',hatch)+
    line('M26 69Q64 76 95 69M18 77Q57 86 102 77M13 89Q57 94 106 89',ink,1.9)+
    line('M33 60Q38 45 53 44M22 76L39 79M51 24L60 23',cream,2.8)+spark(39,49,.82),
  ash:()=>p('M8 85L19 80 27 70 38 72 47 61 70 58 79 67 89 71 95 78 113 84 98 89 69 88 49 94 25 90Z',shade,2.5)+
    f('M18 80L39 76 47 63 63 62 77 69 67 72 52 69 48 72 64 75 34 82Z','#98a297')+
    f('M15 85L39 76 47 79 59 68 85 74 74 83 96 83 68 87 49 91Z',hatch)+
    p('M38 72L34 47 39 50 46 41 52 49 64 44 74 53 83 50 80 71 64 77Z',wood,2.5)+
    f('M40 53L46 49 57 54 64 47 71 56 79 55 76 69 68 64 49 72Z',paper)+
    line('M46 56L62 57M44 60L72 61M45 63L68 65',sienna,1.6)+
    line('M26 82L35 80M54 80L66 82M39 69L48 72M74 78L78 76',ruby,2.5)+
    line('M29 81L35 80M57 80L62 81M43 70L46 71',gold,1.7)+
    f('M46 44Q56 36 45 28Q33 17 57 6Q43 19 53 26Q66 38 46 44ZM68 47Q63 41 70 32Q79 23 63 15Q86 21 78 35Q68 41 68 47Z','#b4cdc492'),
  candle:()=>line('M80 71C110 32 120 89 84 83',ink,11)+line('M80 71C110 32 120 89 84 83',brass,6)+
    p('M12 74H98Q95 95 54 94Q14 92 12 74Z',brass,2.9)+o(55,73,43,9,brass,2.3)+o(55,73,36,5,wood,1.2)+
    p('M41 30H68V74H41Z',wax,2.1)+
    p('M41 32Q48 28 58 32L67 30Q72 34 67 48Q64 52 63 42L58 38Q57 55 53 53Q49 52 51 40Q43 36 44 47Q43 53 40 49Z',wax,1.8)+
    p('M37 65H72L70 75Q53 80 39 75Z',brass,2)+
    p('M54 28Q38 23 56 3Q56 12 61 16Q68 26 54 28Z','#ffa225',1.5,'#612d20')+
    f('M54 26Q48 22 55 15Q62 24 54 26Z',cream)+line('M54 33L53 24',ink,1.4)+
    line('M46 40V61M40 68H51M22 82L47 86M99 60L103 61',cream,2),
  photo:()=>g('translate(26 8) rotate(8)',p('M0 0H64V76H0Z',paper)+p('M5 6H60V69H5Z',wood,1))+
    g('translate(32 18) rotate(-11)',
      p('M0 0H69V78H0Z',wax,2.7)+p('M5 5H64V69H5Z',wood,1.8)+
      f('M7 6H62V66H7Z',hatch)+o(35,37,25,30,'#b29169',1,cream)+
      f('M12 66L16 48Q17 42 29 40L31 36 23 32Q16 25 23 19Q25 9 37 12Q49 12 49 24L43 30 41 38 55 47 59 65Z',ink)+
      f('M37 16L44 22 43 25 47 31 43 32 41 36 37 36 38 40 47 45 36 56 25 44 31 39 31 31 28 26 32 25Z',paper)+
      f('M28 23L36 18 32 29 36 35 41 36 34 38 30 33Z',sienna)+
      line('M39 25H43M39 32H43M18 50L35 64 52 50M21 54L34 66',sienna,1.4)+
      dot(31,31,2,cream,1)+line('M26 44L36 51 47 45',cream,1.4)+
      f('M6 6H24L6 41Z','#ffefb92f')+line('M5 71H64M12 73H45',sienna,.9)),
  money:()=>g('translate(9 39) rotate(-12)',p('M0 0H89V51H0Z',paper,2.6)+
    p('M5 5H84V46H5Z','#6c9573',1.6)+line('M9 8H80V43H9ZM11 11H77V40H11Z',cream,1.2)+
    o(44,25,16,18,paper,1.5)+o(44,25,12,15,teal,1.4)+print(14,15,13,9)+print(62,15,13,9)+
    f('M34 34L41 29 39 23Q34 14 44 14Q52 13 51 25L47 30 53 36 43 39Z',paper))+
    many(5,i=>o(40,86-i*5,23,8,brass,1.6))+
    o(40,64,19,6,gold,1.3,sienna)+o(40,64,13,4,'none',.8,sienna)+
    dot(83,73,21,brass,2.4)+dot(83,73,17,gold,1.6,sienna)+
    many(22,i=>dot(83+15*Math.cos(Math.PI*i/11),73+15*Math.sin(Math.PI*i/11),1,cream))+
    f('M74 80L81 75 78 67Q78 61 85 62L90 67 92 72 89 73 88 77 85 78 87 82 78 83Z',sienna)+
    line('M69 65Q74 55 87 56M19 63L33 57',cream,1.7),
  dog:()=>p('M45 55L36 68 43 79 54 83 56 87 39 87 24 69 28 53Z M70 56L78 62 95 66 103 73 102 80 98 79 92 73 67 72 62 62Z',navy,2.5)+
    p('M5 21Q10 32 19 32Q36 27 49 34Q65 37 75 23L82 16Q92 13 98 23L101 28 115 30 111 39 99 41 96 39 104 45 110 44Q108 52 101 51L90 46 85 51 80 61 73 66 72 69 83 85 94 87Q99 88 98 94L80 94 76 91 63 75 56 62Q47 59 39 55L36 62 24 71 20 87 28 89 29 94 12 94 14 71 21 61 20 45Q2 38 5 21Z',shade,2.9)+
    f('M8 30Q15 39 30 36L38 39 27 43 20 65 36 54 42 41 61 44 78 37 58 50 53 48 56 54 41 49 54 57 64 64 64 71 81 92 91 91 82 87 67 67 69 59 76 60 81 44 89 39 97 39 92 29 88 24 80 26 67 38 55 42 44 36 30 33Z',ink)+
    p('M82 21Q74 14 67 23L58 25Q63 34 76 32Z',shade,1.7)+
    p('M73 30L86 47 82 55 68 34Z',velvet,1.5)+dot(77,43,2,gold,1)+
    line('M10 32L19 33 29 31M25 43L21 55M33 31L47 35 59 36M66 24L76 20M83 17L92 18 100 28 111 31M76 64L72 69 83 85',gold,1.3)+
    f('M88 34L110 36 99 40 108 47 99 48 92 43Z',teal)+
    line('M91 36L109 37M98 44L104 47',sea,2.35)+
    f('M95 37L97 42 99 37 102 41 104 37Z',cream)+dot(111,32,3)+
    p('M88 25L95 27 91 30Z',gold,1)+line('M49 44L45 50M53 46L49 52M27 52L25 60M63 56L69 51M91 90L93 93M21 90L22 93',slate,1),
  stone:()=>p('M8 80L15 49 39 24 74 21 99 41 111 78 101 90 63 94 25 90Z',shade,3.1)+
    f('M16 50L39 25 73 23 57 35 66 39 41 57 31 51 10 77Z','#758987')+
    f('M41 57L65 39 82 39 99 44 80 61 61 66 44 82 31 82Z',slate)+
    f('M44 83L64 65 82 60 98 43 110 79 100 89 63 94Z',navy)+
    f('M12 79L34 54 43 59 32 79 49 72 53 66 71 58 45 82 20 88ZM66 90L79 76 97 58 107 80Z',hatch)+
    line('M17 50L38 27 71 23M26 40L20 50M44 54L63 40 82 39M22 65L14 77',cream,1.6)+
    line('M71 24L58 33 62 39M40 58L54 59 46 70M98 49L93 64 103 78M53 49L43 41 34 44M50 88L74 81 81 69',ink,1.35)
};
export const propIds=Object.keys(draws);
let serial=0;
export function prop(id){
  const art=(Object.hasOwn(draws,id)?draws[id]:draws.letter)();
  const defs=Object.keys(paints).filter(k=>art.includes('url(#'+k+')')).map(k=>paints[k]).join('');
  // Every instance has private paint IDs so tabletop and close-up can coexist.
  const scope='alibiProp'+(++serial)+'-';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100" width="100%" height="100%" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><defs>${defs.replaceAll('id="','id="'+scope)}</defs>${art.replaceAll('url(#','url(#'+scope)}</svg>`;
}
