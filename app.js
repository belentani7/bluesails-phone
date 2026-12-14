const repos=[
{name:'Catamaran',repo:'catamaran-costa-brava',icon:'\u26F5',color:'#199b97',web:'https://catamaran-costa-brava.vercel.app'},
{name:'BlueSail 3D',repo:'bluesail3d',icon:'\u25C8',color:'#1474ac'},
{name:'BlueSail',repo:'bluesail-costa-brava',icon:'\u2248',color:'#147bbf'},
{name:'Despedidas',repo:'despedidas-costa-brava',icon:'\u2726',color:'#c36550',web:'https://despedidas-costa-brava.vercel.app'},
{name:'Refit Catamaran',repo:'costa-brava-refit',icon:'\u2693',color:'#8866c2',web:'https://costa-brava-refit-catamaran.vercel.app'},
{name:'Refit Despedidas',repo:'costa-brava-refit',icon:'\u2605',color:'#ad567e',web:'https://costa-brava-refit-despedidas.vercel.app'},
{name:'Icons',repo:'costa-brava-icons',icon:'\u25A6',color:'#397e93'},
{name:'3D Studio',repo:'bluesail3d-studio',icon:'\u25C7',color:'#168ca9',web:'https://bluesail3d-studio.vercel.app'}
];const root=document.querySelector('#apps');
function render(q=''){root.replaceChildren();for(const p of repos){if(![p.name,p.repo].join(' ').toLowerCase().includes(q.toLowerCase()))continue;const article=document.createElement('article');article.className='app';const a=document.createElement('a');a.className='app';a.href=p.web||'https://github.com/belentani7/'+p.repo;a.target='_blank';a.rel='noopener noreferrer';const g=document.createElement('span');g.className='glyph';g.style.setProperty('--c',p.color);g.textContent=p.icon;g.setAttribute('aria-hidden','true');const label=document.createElement('span');label.textContent=p.name;a.append(g,label);const source=document.createElement('a');source.href='https://github.com/belentani7/'+p.repo;source.target='_blank';source.rel='noopener noreferrer';source.textContent=p.web?'GitHub':'GitHub - fuente';source.style.cssText='font-size:10px;color:#a6d9e2;text-decoration:none';article.append(a,source);root.append(article)}}document.querySelector('#search').addEventListener('input',e=>render(e.target.value));render();