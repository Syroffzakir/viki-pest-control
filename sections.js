const equipmentCards=all('.equipment-grid button')
const equipmentModal=$('#equipment-modal')
let equipmentIndex=0
function showEquipment(index){
  const total=equipmentCards.length
  equipmentIndex=(index+total)%total
  const card=equipmentCards[equipmentIndex]
  const image=card.querySelector('img')
  const large=$('#equipment-modal img')
  large.src=image.src
  large.alt=image.alt
  $('#equipment-title').textContent=card.querySelector('strong').textContent
  $('#equipment-modal p').textContent=card.querySelector('span').textContent
  $('#equipment-modal .carousel-controls span').textContent=(equipmentIndex+1)+' / '+total
  if(!equipmentModal.open)equipmentModal.showModal()
  equipmentModal.scrollTop=0
}
equipmentCards.forEach((button,index)=>button.onclick=()=>showEquipment(index))
all('#equipment-modal [data-step]').forEach(b=>b.onclick=()=>showEquipment(equipmentIndex+Number(b.dataset.step)))
equipmentModal.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault()
    showEquipment(equipmentIndex+(e.key==='ArrowRight'?1:-1))
  }
}

// Gallery and articles share the same original set of service illustrations.
const gallery=[
  ['business','Inspecting a kitchen','A torch helps reveal gaps behind plumbing and corners inside a commercial kitchen cabinet.'],
  ['door','Tracing termite activity','A raised trail on the wall next to a wooden frame is a reason to inspect the adjoining timber.'],
  ['bed','Checking mattress seams','An inspection can include the piping around a mattress, the bed frame and the space behind the headboard.'],
  ['home','Targeting a specific area','A narrow wand can reach the edge of a cabinet. The treatment and product depend on the inspection findings.'],
  ['industrial','Monitoring a warehouse','Recording where activity is detected helps identify recurring issues near storage bays and loading doors.'],
  ['visit','Reviewing the findings','A conversation after the inspection helps clarify which areas need attention, the estimated cost and the next steps.']
]
const photoModal=$('#photo-modal')
let photoIndex=0
function showPhoto(index){
  photoIndex=(index+gallery.length)%gallery.length
  const [key,title,description]=gallery[photoIndex]
  $('#photo-modal img').src='images/'+key+'.webp'
  $('#photo-modal img').alt='Illustration: '+title
  $('#photo-caption').textContent=title
  $('.photo-copy p').textContent=description
  $('.photo-copy span').textContent=(photoIndex+1)+' / '+gallery.length
  if(!photoModal.open)photoModal.showModal()
}
gallery.forEach(([key,title],i)=>{
  const button=document.createElement('button')
  button.innerHTML='<img loading="lazy" src="images/'+key+'.webp" alt=""><span>'+title+'</span>'
  button.onclick=()=>showPhoto(i)
  $('#photos').append(button)
})
all('#photo-modal [data-step]').forEach(b=>b.onclick=()=>showPhoto(photoIndex+Number(b.dataset.step)))
photoModal.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft')showPhoto(photoIndex+(e.key==='ArrowRight'?1:-1))
}

// These examples are always marked, and are never included as reviews in structured data.
// Replace with approved entries in the form {name,service,rating,text} before public launch.
const approvedReviews=[]
const examples=[
  {service:'Cockroach control',text:'The technician showed us where the pipes entered our kitchen and explained which gaps needed attention.'},
  {service:'Termite inspection',text:'We spotted a line beside the bedroom door. Seeing the affected areas on the inspection photos made the options much clearer.'},
  {service:'Rodent control',text:'We walked through the stockroom together and marked the places to check when the next delivery arrived.'},
  {service:'Mosquito control',text:'The balcony check helped us notice water collecting in a tray behind our planters after each rain.'},
  {service:'Bed bug treatment',text:'The room preparation list was useful. We knew which furniture to leave in place for the inspection.'}
]
const demo=approvedReviews.length===0
let reviewIndex=0
function renderReviews(){
  const list=demo?examples:approvedReviews
  const count=Math.min(list.length,innerWidth<750?1:innerWidth<1050?2:3)
  $('.samples > p').hidden=!demo
  $('.quotes').replaceChildren()
  for(let i=0;i<count;i++){
    const entry=list[(reviewIndex+i)%list.length]
    const card=document.createElement('article')
    card.innerHTML='<span></span><h3></h3><blockquote></blockquote>'
    card.querySelector('span').textContent=demo?'Sample review':entry.name+' · '+'★'.repeat(entry.rating)
    card.querySelector('h3').textContent=entry.service
    card.querySelector('blockquote').textContent='“'+entry.text+'”'
    $('.quotes').append(card)
  }
  $('#position').textContent=(reviewIndex+1)+' / '+list.length
  $('.samples .carousel-controls').hidden=count===list.length
}
all('#reviews [data-step]').forEach(b=>b.onclick=()=>{
  const length=(demo?examples:approvedReviews).length
  reviewIndex=(reviewIndex+Number(b.dataset.step)+length)%length
  renderReviews()
})
renderReviews()
for(const query of ['(max-width:749px)','(max-width:1049px)'])matchMedia(query).addEventListener('change',renderReviews)

const feedback=$('#feedback'),feedbackForm=$('#feedback-form'),preview=$('#feedback-preview')
function editReview(){
  preview.hidden=true
  feedbackForm.hidden=false
  feedback.scrollTop=0
}
$('#write').onclick=()=>{editReview();feedback.showModal()}
$('#feedback-preview button').onclick=()=>{editReview();feedbackForm.elements.experience.focus()}
feedbackForm.onsubmit=e=>{
  e.preventDefault()
  const data=Object.fromEntries(new FormData(feedbackForm))
  const message=[data.author.trim()+' · '+data.rating,'',data.experience.trim(),'',data.permission?'You may publish my review with my first name.':'Private feedback only. Please do not publish.'].join('\n')
  $('#feedback-preview pre').textContent=message
  $('#feedback-preview a').href='mailto:vikipestcontrol@gmail.com?subject=Service%20feedback&body='+encodeURIComponent(message)
  feedbackForm.hidden=true
  preview.hidden=false
  feedback.scrollTop=0
  $('#feedback-preview a').focus()
}

const articles=[
  ['rain',3,'After the rain','Where does water collect on your balcony?',
    'A covered balcony can still collect rainwater. Check the saucers beneath large plants, the folds of furniture covers and the rim of a spare bucket. A small puddle is easier to miss when it is hidden behind a row of pots.',
    'Look again after the next shower. If the same patch stays wet, take a photo for your building manager. Note whether the drain is blocked or the slope carries water away from it.',
    'For an apartment association, put shared terraces, parking areas and the garden on the same checklist. Tell the technician which spaces you can access and where you notice mosquitoes most often.'],
  ['door',1,'Termites','A raised line beside the door frame',
    'A narrow brown line running from a skirting tile to a timber frame can be a termite mud tube. It is a clue worth inspecting, but it cannot tell you how much of the wood is affected.',
    'Photograph the entire frame and a close-up of the line. Include a nearby landmark such as the door hinge so the inspector can locate it easily. Note any recent leaks or wood repairs.',
    'During the visit, ask which adjoining frames should be checked. If you live in a flat, ask whether the building association should be involved before any structural work is proposed.'],
  ['bed',4,'Bed bugs','What to note before a bedroom inspection',
    'A few spots on a sheet do not identify a pest. The useful details are where you noticed them, whether they recur and whether other beds or upholstered furniture show similar signs.',
    'Photograph visible marks along mattress seams, the headboard or nearby furniture. Note when you first noticed the marks and whether a suitcase or second-hand item recently came into the room.',
    'Before rearranging furniture, ask the technician what needs to be accessible. A room-by-room plan helps clarify which fabrics and furnishings need attention and when to arrange another check.'],
  ['business',0,'Cockroaches','Why your kitchen sightings keep repeating',
    'A clean countertop can sit just above a warm, damp cupboard. Pay attention to the time of day and whether sightings group around a sink, an appliance or one stretch of cabinets.',
    'Make a short list of leaking taps, loose pipe collars and gaps around shelves. In a flat, ask whether the kitchen shares a service duct with another unit.',
    'Share the pattern during the inspection. It can help the technician decide where monitoring makes sense and which repairs to discuss with a plumber or carpenter.'],
  ['industrial',2,'Rodents','From loading bay to stockroom',
    'A damaged carton tells you where a problem was discovered. The point of entry might be a roller shutter, a service opening or the route from the delivery vehicle.',
    'Record the date, aisle and shelf whenever staff notice damaged packaging. Compare that record with delivery times and note when doors are usually open.',
    'Use a floor plan to discuss monitoring locations with the technician. Agree who will check each area, how concerns should be reported and when to review the results.'],
  ['visit',5,'Planning a visit','Booking pest control for an apartment block',
    'Start by separating reports inside individual flats from issues in common spaces. A simple list of blocks, floors and affected rooms makes the scope of an inspection clearer.',
    'Choose a contact for the association and identify who can provide access to the terrace, service ducts and parking areas. Record time limits for visiting occupied flats.',
    'Ask for a quote that distinguishes shared work from individual treatments. Confirm what residents need to prepare, what information they will receive and who will handle follow-up questions.']
]
const article=$('#article')
articles.forEach(([key,serviceIndex,topic,title,...paragraphs],i)=>{
  const button=document.createElement('button')
  button.hidden=i>=3
  button.innerHTML='<img src="images/'+key+'.webp" alt="" loading="lazy"><span>'+topic+'</span><strong>'+title+'</strong><b>Read article</b>'
  button.onclick=()=>{
    selected=serviceIndex
    $('#article img').src='images/'+key+'.webp'
    $('#article-title').textContent=title
    $('#story').replaceChildren(...paragraphs.map(t=>{const p=document.createElement('p');p.textContent=t;return p}))
    article.showModal()
    article.scrollTop=0
  }
  $('.articles').append(button)
})
$('#more').onclick=e=>{
  const more=e.currentTarget
  const open=more.getAttribute('aria-expanded')!=='true'
  all('.articles button').slice(3).forEach(b=>b.hidden=!open)
  more.setAttribute('aria-expanded',open)
  more.textContent=open?'Show fewer articles':'Show more articles'
  if(open)all('.articles button')[3].focus()
  else $('#blog').scrollIntoView()
}

const locations={
  'Central Chennai':['Choolai','Egmore','Kilpauk','Nungambakkam','T. Nagar'],
  'North Chennai':['Perambur','Purasawalkam','Royapuram','Madhavaram','Tiruvottiyur'],
  'West Chennai':['Anna Nagar','Koyambedu','Mogappair','Ambattur','Porur'],
  'South Chennai':['Adyar','Guindy','Velachery','Thoraipakkam','Sholinganallur'],
  'Surrounding areas':['Avadi','Poonamallee','Pallavaram','Tambaram','Chengalpattu']
}
Object.entries(locations).forEach(([region,areas])=>{
  const group=document.createElement('div')
  const heading=document.createElement('h3')
  heading.textContent=region
  group.append(heading)
  areas.forEach(area=>{
    const button=document.createElement('button')
    button.textContent=area
    button.onclick=()=>{
      form.elements.area.value=area
      reviewing(false)
      quote.showModal()
    }
    group.append(button)
  })
  $('.area-grid').append(group)
})

const toggle=$('#contact-toggle'),panel=$('#contact-menu')
function togglePanel(open){
  toggle.setAttribute('aria-expanded',open)
  panel.hidden=!open
  $('#contact-toggle path').setAttribute('d',open?icons.close:icons.phone)
}
toggle.onclick=()=>togglePanel(panel.hidden)
document.addEventListener('click',e=>{if(!toggle.contains(e.target))togglePanel(false)})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!panel.hidden){togglePanel(false);toggle.focus()}
})
