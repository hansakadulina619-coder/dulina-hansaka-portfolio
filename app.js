const work=[
 ['Endpoint support','Windows & desktops','Keeping workstations and everyday applications running for end users.','M3 4h18v13H3z M8 21h8 M12 17v4',['Installed and configured Windows desktops, laptops and business applications.','Diagnosed printer, scanner and peripheral faults and coordinated vendor repairs.']],
 ['Network operations','Networks & storage','Tracing connectivity issues and helping teams access shared resources.','M9 3h6v5H9z M2 17h6v5H2z M16 17h6v5h-6z M12 8v5 M5 17v-4h14v4',['Supported IP configuration and diagnosed connectivity across routers, switches and access points.','Configured NAS permissions and shared folders under guidance and tested connectivity.']],
 ['Cloud & applications','Microsoft 365 & cloud','Supporting user accounts, email and the transition to cloud applications.','M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5.5 5.5 0 0 1 0 11z',['Managed Microsoft 365 accounts, password resets and email issues.','Reported ColourLab cloud migration issues and worked with developers. Resolved Convocation application issues and escalated complex cases.']]
];
const dialog=document.querySelector('dialog');
work.forEach(([tag,title,summary,icon,items])=>{
 const card=document.createElement('div');card.className='card';
 card.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icon+'"/></svg><small>'+tag+'</small><h3>'+title+'</h3><p>'+summary+'</p><button>View details</button>';
 card.querySelector('button').onclick=()=>{dt.textContent=title;desc.textContent=summary;details.replaceChildren(...items.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));dialog.showModal()};
 cards.append(card)
});
document.querySelector('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog && !e.target.matches(':hover'))dialog.close()};
document.querySelector('#copy').onclick=async()=>{const email='dulinahansaka829@gmail.com';try{await navigator.clipboard.writeText(email);document.querySelector('#status').textContent='Email address copied.'}catch{document.querySelector('#status').textContent=email}};
