import {j as jsx} from './index-C2ivgf9s.js'
const rooms=[
 ['Archive','archive','A Roman athlete in three materials','Drag through the head to lift the clippings. The fragments keep the shadows of the original marble as they move. Switch to Type and the same shadows become letters. Original shows the photograph used for both studies.'],
 ['Signal','signal','A figure drawn by sound','Start the synthesizer or choose an audio file on your device. Eight frequency bands move different groups of points. Watch the wing tips when a bass note enters. Audio stays in your browser.'],
 ['Knight','knight','A walk through a hall','Use the arrow keys or drag to move through the light. Notice how the figure changes against the floor as the distance closes.']
]
function link(href,children){return jsx.jsx('a',{href,children})}
export default function Index(){
 return jsx.jsxs('div',{className:'idx',children:[
  jsx.jsxs('header',{className:'idx__head',children:[
   jsx.jsx('h1',{className:'idx__title',children:'Index'}),
   jsx.jsx('p',{className:'idx__lead',children:'Three studies in light, sound and movement by Ian Gavilan.'})
  ]}),
  ...rooms.map(([name,hash,title,body])=>jsx.jsxs('section',{className:'idx__section',children:[
   jsx.jsx('h2',{className:'idx__h2',children:link('#/'+hash,name)}),
   jsx.jsx('h3',{className:'idx__h3',children:title}),
   jsx.jsx('p',{className:'idx__body',children:body})
  ]},hash)),
  jsx.jsxs('section',{className:'idx__section',children:[
   jsx.jsx('h2',{className:'idx__h2',children:'Sources'}),
   jsx.jsxs('p',{className:'idx__body',children:[link('https://www.metmuseum.org/art/collection/search/248579','Marble head of an athlete'),' · Roman, ca. 138–192 CE. The Metropolitan Museum of Art, Open Access, CC0. The reference image is mirrored and cropped. The newsprint and the winged figure are generated in the browser.']}),
   jsx.jsxs('p',{className:'idx__body',children:[link('https://www.youtube.com/watch?v=VVHK-Yy16Aw','Listen to Ian play Hindemith'),' · Viola Sonata, Op. 11 No. 4, first movement. The audio in Signal is synthesized unless you choose a file.']}),
   link('/#work','Return to Ian’s portfolio')
  ]})
 ]})
}
