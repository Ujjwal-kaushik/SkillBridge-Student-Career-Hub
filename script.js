const $=s=>document.querySelector(s),modal=$('#modal');
const icon=d=>`<span class="ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></span>`;
const list=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';
const tags=a=>'<div class="tags">'+a.map(x=>`<span>${x}</span>`).join('')+'</div>';
function ask(t){modal.close();$('#msg').value=t;$('#contact').scrollIntoView();$('#name').focus({preventScroll:true})}
function show(title,html,label,msg){$('#mt').textContent=title;$('#mb').innerHTML=html;$('#ma').textContent=label;$('#ma').onclick=()=>ask(msg);modal.showModal()}

const skills=[
['Python Programming','Write clean code and automate everyday tasks.','M8 6l-6 6 6 6M16 6l6 6-6 6',['Variables, loops and functions','Lists, dictionaries and files','Object-oriented programming'],'A command-line expense tracker'],
['AI & Machine Learning','Teach computers to find patterns and predict.','M7 7h10v10H7zM10 2v5M14 2v5M10 17v5M14 17v5M2 10h5M2 14h5M17 10h5M17 14h5',['Statistics and linear algebra basics','Regression and classification','Model evaluation with scikit-learn'],'A spam message classifier'],
['Web Development','Design and build responsive websites and apps.','M3 4h18v16H3zM3 9h18',['HTML and CSS layouts','JavaScript and the DOM','A back end with Flask or Node.js'],'A responsive portfolio site'],
['Data Science','Turn raw data into clear, useful decisions.','M4 20V10M10 20V4M16 20v-7M22 20H2',['Data cleaning with pandas','Charts with Matplotlib','Asking testable questions'],'A report on a public dataset'],
['SQL & Databases','Store, query and organise data reliably.','M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',['SELECT, JOIN and GROUP BY','Table design and keys','Indexes and transactions'],'A library database'],
['Data Structures & Algorithms','Solve problems efficiently and ace coding rounds.','M12 3v6M12 9l-7 8M12 9l7 8M3 17h4v4H3zM17 17h4v4h-4z',['Arrays, strings and hashing','Stacks, queues, trees and graphs','Recursion and dynamic programming'],'A route finder for a campus map']];
$('#skillGrid').innerHTML=skills.map((s,i)=>`<article class="card">${icon(s[2])}<h3>${s[0]}</h3><p>${s[1]}</p><button class="btn ghost sm" data-s="${i}">Explore</button></article>`).join('');

const jobs=[
['Web','Web Development Intern','Build and improve responsive pages for a student-facing product.',['HTML','CSS','JavaScript','Git'],['Turn designs into pages','Fix layout and accessibility bugs']],
['Python','Python Developer Intern','Write scripts and small APIs that automate routine work.',['Python','Flask','SQL'],['Build and test API endpoints','Document your code']],
['Data','Data Analytics Intern','Clean datasets and build dashboards that answer team questions.',['Excel','SQL','pandas'],['Prepare weekly reports','Explain findings in plain language']],
['AI/ML','AI/ML Intern','Help prepare data, train baseline models and compare results.',['Python','scikit-learn','Statistics'],['Label and clean data','Track experiments']]];
function drawJobs(f){$('#jobGrid').innerHTML=jobs.map((j,i)=>f=='All'||j[0]==f?`<article class="card"><span class="demo">Demo listing</span><h3>${j[1]}</h3><p>${j[2]}</p>${tags(j[3])}<button class="btn sm" data-j="${i}">Learn More</button></article>`:'').join('');
$('#filters').innerHTML=['All','Web','Python','Data','AI/ML'].map(x=>`<button class="btn sm" data-f="${x}" aria-pressed="${x==f}">${x}</button>`).join('')}
drawJobs('All');

const box=(x,y,w,h,o=.25,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" opacity="${o}"/>`;
const projects=[
['AI-powered chatbot','Answers common student questions about exams, deadlines and courses.',['Python','NLP','Flask'],box(70,30,170,30)+box(150,75,180,30,.8)+box(70,120,210,30)],
['Student management system','Keeps records, attendance and marks in one searchable place.',['Java','MySQL','CRUD'],box(60,30,280,26,.8)+[68,104,140].map(y=>box(60,y,50,24)+box(120,y,150,24)+box(280,y,60,24)).join('')],
['Personal portfolio website','A fast, responsive home for your work, skills and contact details.',['HTML','CSS','JavaScript'],'<circle cx="105" cy="70" r="34" fill="#fff" opacity=".8"/>'+box(160,48,170,18,.8)+box(160,78,120,12)+[70,162,254].map(x=>box(x,122,76,42)).join('')],
['Data analytics dashboard','Shows trends in study hours and scores through simple charts.',['Python','pandas','Chart.js'],[60,95,75,125,105,145].map((h,i)=>box(62+i*48,165-h,30,h,i==5?.9:.35)).join('')]];
$('#projGrid').innerHTML=projects.map(p=>`<article class="card"><svg viewBox="0 0 400 180" role="img" aria-label="Illustration of ${p[0]}">${p[3]}</svg><div><h3>${p[0]}</h3><p>${p[1]}</p>${tags(p[2])}</div></article>`).join('');

const guides=[
['Resume-building guidance',['Keep it to one page with clear headings.','Describe projects as action, tool and result.','Add GitHub and LinkedIn links and check they work.','List only skills you can discuss confidently.']],
['Interview preparation',['Prepare a 60-second introduction.','Practise two project stories: the problem, your choice, the outcome.','Think aloud while solving and ask clarifying questions.','Have one thoughtful question for the interviewer.']],
['Technical interview questions',['<b>List or tuple in Python?</b> Lists can change; tuples cannot.','<b>WHERE or HAVING?</b> WHERE filters rows before grouping; HAVING filters groups.','<b>What is overfitting?</b> A model learns training noise and performs poorly on new data.','<b>Stack or queue?</b> A stack is last in, first out; a queue is first in, first out.']],
['Career roadmaps',['<b>Web:</b> HTML, CSS, JavaScript, a framework, back end, deployment.','<b>Data:</b> Excel, SQL, Python, statistics, dashboards.','<b>AI/ML:</b> Python, maths, ML basics, projects, deep learning.']],
['Portfolio development',['Show three strong projects rather than ten unfinished ones.','Give each a README, screenshots and a live demo.','Say what you learned and what you would improve.']]];
$('#guides').innerHTML=guides.map((g,i)=>`<details${i?'':' open'}><summary>${g[0]}</summary>${list(g[1])}</details>`).join('');

document.addEventListener('click',e=>{const b=e.target.closest('[data-s],[data-j],[data-f]');if(!b)return;const d=b.dataset;
if(d.f){drawJobs(d.f);$(`[data-f="${d.f}"]`).focus()}
else if(d.s){const s=skills[d.s];show(s[0],'<p>Learn in this order:</p>'+list(s[3])+`<p><b>First project:</b> ${s[4]}.</p>`,'Ask about this track',`I’m interested in the ${s[0]} track.`)}
else{const j=jobs[d.j];show(j[1],`<span class="demo">Demo listing, not a real opening</span><p>${j[2]}</p><p><b>What you would do</b></p>${list(j[4])}${tags(j[3])}`,'Express interest',`I’m interested in the demo ${j[1]} role.`)}});

const links=$('#links'),menu=$('#menu');
const setMenu=o=>{links.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'✕':'☰'};
menu.onclick=()=>setMenu(!links.classList.contains('open'));
links.onclick=e=>{if(e.target.closest('a'))setMenu(false)};

const checks=[...document.querySelectorAll('.task input')];
checks.forEach(c=>c.onchange=()=>{const p=Math.round(checks.filter(x=>x.checked).length/checks.length*100);$('#pct').textContent=p+'%';$('#goal').style.width=p+'%'});

function send(){let ok=true;['name','email','msg'].forEach(id=>{const f=$('#'+id),good=f.value.trim()&&f.checkValidity();f.nextElementSibling.textContent=good?'':id=='email'?'Enter a valid email address.':'Please fill in this field.';if(!good)ok=false});
if(ok){$('#done').textContent=`Thanks, ${$('#name').value.trim()}. Your message passed all checks. This is a demo form, so nothing was sent.`;$('#form').reset()}else $('#done').textContent=''}
$('#send').onclick=send;
$('#form').onsubmit=e=>{e.preventDefault();send()};

if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('hide');io.unobserve(e.target)}}),{threshold:.05});
document.querySelectorAll('main section>.wrap:not(:first-child),main section:not(.hero)>.wrap').forEach(el=>{el.classList.add('rv','hide');io.observe(el)});
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.querySelectorAll('a:not(.btn)').forEach(a=>a.classList.toggle('on',a.hash=='#'+e.target.id))}),{rootMargin:'-40% 0px -55%'});
document.querySelectorAll('main section').forEach(s=>spy.observe(s))}
