const $ = s => document.querySelector(s)
const all = s => Array.from(document.querySelectorAll(s))
const icons = {
  phone:'M5 3h3l2 5-2.5 2a15 15 0 0 0 6.5 6.5l2-2.5 5 2v3c0 1.3-1 2.2-2.3 2C10.4 20.1 3.9 13.6 3 5.3 2.8 4 3.7 3 5 3Z',
  menu:'M3 6h18M3 12h18M3 18h18',
  close:'M6 6l12 12M18 6 6 18',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4M17 3v4M3 10h18M9 15l2 2 4-4',
  grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
  home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z',
  building:'M4 21V3h11v18M2 21h20M15 9h5v12M8 7h.1M11 7h.1M8 11h.1M11 11h.1M8 15h.1M11 15h.1M9 21v-3',
  factory:'M2 21V10l7 4v-4l7 4 1-11h3l1 18ZM6 17h1M11 17h1M16 17h1',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 12l9-9',
  shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6',
  flask:'M8 3h8M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
  email:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 6l9 7 9-7',
  instagram:'M9 3h6q6 0 6 6v6q0 6-6 6H9q-6 0-6-6V9q0-6 6-6ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 7h.1'
}
all('[data-icon]').forEach(i=>{
  i.setAttribute('aria-hidden','true')
  i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i.dataset.icon]+'"/></svg>'
})
const menu = $('.menu'), nav = $('nav')
function toggleMenu(open){
  menu.setAttribute('aria-expanded',open)
  nav.classList.toggle('open',open)
  $('.menu path').setAttribute('d',open?icons.close:icons.menu)
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){toggleMenu(false);menu.focus()}})
const links=all('nav a')
function markSection(){
  const last=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3
  const current=last?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<=145).pop()
  links.forEach(a=>a.classList.toggle('active',a===current))
}
window.addEventListener('scroll',markSection,{passive:true})
markSection()

const descriptions=[$('#summary').textContent,
  'Pest control for shops, restaurants and offices in Chennai. Ask about a suitable time for a visit.',
  'Inspection and pest management for warehouses, factories and storage areas in Chennai.']
const form=$('#enquiry')
function select(buttons,idx){buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===idx))}
const sectors=all('.sectors button')
sectors.forEach((b,i)=>b.onclick=()=>{
  select(sectors,i)
  all('.backdrop img').forEach((img,j)=>img.classList.toggle('shown',i===j))
  $('#summary').textContent=descriptions[i]
  form.elements.property.selectedIndex=i
})
const steps=all('#steps details')
const scenes=[['business','inspecting the plumbing under a sink'],['home','using a sprayer near a cabinet'],['industrial','checking a monitoring station in a warehouse']]
steps.forEach((step,i)=>step.ontoggle=()=>{
  if(!step.open)return
  steps.forEach(s=>{if(s!==step)s.open=false})
  $('figure img').src='images/'+scenes[i][0]+'.webp'
  $('figure img').alt='Illustration of a technician '+scenes[i][1]
})

const services=[
  ['Cockroach control','Spotted cockroaches behind appliances, dark specks in cupboards or egg cases under a sink? Note which rooms are affected.','Ask about an inspection of kitchen fittings, plumbing gaps and storage areas, and whether targeted bait or another treatment suits the space.'],
  ['Termite control','Mud tubes across walls, loose wings near windows or hollow-sounding wood can warrant a closer look.','Tell the team about recent repairs or damp areas. Ask which timber and structural areas need inspection and how treatment will be monitored.'],
  ['Rodent control','Droppings, gnawed packaging or scratching in a ceiling can point to rodent activity.','Ask about entry points around pipes and doors, how monitoring stations work and which gaps may need sealing.'],
  ['Mosquito control','Mention where mosquitoes gather and whether the problem is indoors, near drains or around the garden.','Ask the technician to check for potential breeding areas and explain which measures are appropriate for your site.'],
  ['Bed bug treatment','Dark spotting on mattress seams, shed skins or insects near the headboard are useful details for an inspection.','Ask about inspecting furniture and adjoining rooms, how to prepare fabrics and whether another visit may be needed.'],
  ['General pest management','Seeing ants, several kinds of pests or something you can’t identify? Note the location, time of day and frequency.','Describe your home or workplace and ask about identification, a site inspection and options for ongoing pest management.']
]
const service=$('#service'),quote=$('#quote')
const treatments=[
  'An inspection starts around hinges, warm appliance motors and the gaps where pipes meet walls. Depending on the findings, the team can discuss gel bait, monitoring traps and repairs to remove sources of food or moisture.',
  'An inspection can map the visible trails, check neighbouring frames and distinguish a single affected fitting from a wider building issue. Ask whether a local timber treatment or a broader structural plan is appropriate.',
  'The technician can look for gaps around shutters, pipes and doors, then discuss monitoring, trapping and repairs. For a shop or warehouse, note where deliveries enter and how stock is stored.',
  'The first step is to identify places where water collects, including plant trays, roof drains and unused containers. The team can discuss removing breeding sites, screen repairs and targeted treatment where needed.',
  'A room inspection may extend from the mattress and bed frame to adjoining furniture. Once the affected areas are identified, discuss treatment options for each surface and the timing of a second check.',
  'A general inspection looks at the pest itself, where it travels and what attracts it. The findings can guide a mix of cleaning, repairs, monitoring and targeted treatment. For shared buildings, include common spaces in the discussion.'
]
let selected=0
function serviceChatUrl(name){
  const url=new URL($('#floating-chat').href)
  url.searchParams.set('text',[
    'Hello Viki Pest Control! 👋',
    '',
    'I am interested in '+name+'.',
    '',
    '📍 Location: ',
    '🏠 Property type: ',
    '📅 Preferred service date: ',
    '',
    'Could you please share the price and availability?'
  ].join('\n'))
  return url.href
}
all('[data-service]').forEach((btn,i)=>{
  const [name,signs,discuss]=services[i]
  form.elements.service.add(new Option(name))
  btn.onclick=()=>{
    selected=i
    $('#portrait').className=btn.firstElementChild.className
    $('#service-name').textContent=name
    $('#signs').textContent=signs
    $('#treatment').textContent=treatments[i]
    $('#discuss').textContent=discuss
    $('#service-chat').href=serviceChatUrl(name)
    $('#service-chat').setAttribute('aria-label','WhatsApp enquiry for '+name)
    service.showModal()
    service.scrollTop=0
  }
})
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close()
  d.addEventListener('click',e=>{
    if(e.target!==d)return
    const r=d.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
  })
})
const review=$('#review')
function reviewing(show){
  form.hidden=show
  form.style.display=show?'none':'grid'
  review.hidden=!show
  $('#quote-title').textContent=show?'Review request':'Get a quote'
  quote.scrollTop=0
}
const productQuestion='Which equipment, products and active ingredients would you use? Please share the labels, safety data sheets and re-entry instructions.'
all('[data-quote]').forEach(b=>b.onclick=()=>{
  if(service.open)service.close()
  if($('#article').open)$('#article').close()
  if(b.dataset.quote==='other')form.elements.area.value=''
  if(b.dataset.quote==='service')form.elements.service.selectedIndex=selected+1
  const notes=form.elements.notes
  if(b.dataset.quote==='products'&&!notes.value.includes(productQuestion)){
    notes.value=(notes.value+'\n'+productQuestion).trim()
  }
  reviewing(false)
  quote.showModal()
})
form.onsubmit=e=>{
  e.preventDefault()
  const data=Object.fromEntries(new FormData(form))
  const body=['Hello Viki Pest Control,','', 'I would like a quote for my property in '+data.area.trim()+'.','Service: '+data.service,'Property: '+data.property,'',data.notes.trim(),'','Thank you,',data.customer.trim(),data.phone.trim(),data.email.trim()].join('\n').trim().replace(/\n{3,}/g,'\n\n')
  $('#review pre').textContent=body
  $('#draft').href='mailto:vikipestcontrol@gmail.com?subject='+encodeURIComponent('Quote request – '+data.service)+'&body='+encodeURIComponent(body)
  $('#copy').textContent='Copy text'
  reviewing(true)
  $('#draft').focus()
}
$('#edit').onclick=()=>{reviewing(false);form.elements.service.focus()}
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('pre').textContent);$('#copy').textContent='Copied'}
  catch{window.getSelection().selectAllChildren($('pre'));$('#copy').textContent='Text selected'}
}
