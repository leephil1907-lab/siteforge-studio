export const presets = [
{id:"corporate",name:"Corporate",note:"Trust · Precision",description:"Confident structure, clean grids and clear conversion paths.",colors:["#e9eee8","#1b2923","#a6b5a8"],mood:"Editorial corporate, restrained forest green, confident typography"},
{id:"luxury",name:"Luxury",note:"Quiet · Refined",description:"Warm materials, expressive type and generous negative space.",colors:["#eee9df","#211d19","#b69a70"],mood:"Quiet luxury, warm ivory, ink black, muted brass, elegant serif"},
{id:"web3",name:"Web3",note:"Electric · Immersive",description:"Dark interfaces, luminous accents and precise visual energy.",colors:["#11121b","#f3f1ff","#9c8cff"],mood:"Dark immersive technology, violet light, subtle glass surfaces"},
{id:"real-estate",name:"Real estate",note:"Spatial · Aspirational",description:"Architecture-led imagery, calm navigation and tactile neutrals.",colors:["#e9e5dc","#252922","#a2a18b"],mood:"Architectural editorial, stone neutrals, restrained olive"},
{id:"fashion",name:"Fashion",note:"Expressive · Editorial",description:"Image-led storytelling, bold art direction and oversized type.",colors:["#f0eee9","#171717","#c9c0b6"],mood:"High-fashion editorial, monochrome, oversized typography"}
] as const;
export const sections = [
["01","Hero / first impression","Foundation","A memorable opening statement with a strong visual anchor."],
["02","Navigation system","Foundation","Responsive navigation with clear information hierarchy."],
["03","Brand proof","Trust","A restrained client, partner or credibility strip."],
["04","Editorial introduction","Story","Asymmetric copy and image composition."],
["05","Feature architecture","Product","Benefits arranged in a distinctive visual grid."],
["06","Showcase / portfolio","Proof","Large visual case studies or product imagery."],
["07","Process / timeline","Story","A clear sequence that explains how the offer works."],
["08","Testimonials","Trust","Customer voices presented with editorial restraint."],
["09","Pricing / packages","Conversion","Transparent options with a clear recommended path."],
["10","Closing CTA + footer","Conversion","A decisive final action and useful navigation."]
].map(([number,name,category,description])=>({number,name,category,description}));
export type PresetId = typeof presets[number]["id"];