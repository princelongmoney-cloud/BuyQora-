(function(){var s=document.createElement('style');s.textContent='#bqNav [data-n="sell"]{background:#ff6b00 !important;color:#fff !important;border-radius:14px !important;font-weight:bold !important}#bqNav [data-n="sell"] b{filter:brightness(0) invert(1) !important}';document.head.appendChild(s);})();/* BuyQora home + bottom nav + New/Used. Runs after index.html's own script (defer). */
(function(){var map=[['profileOverlay','me'],['inboxOverlay','msg'],['favoritesOverlay','saved'],['sellOverlay','sell']];var last='home';function open(id){var e=document.getElementById(id);return e&&e.classList.contains('show');}function other(){if(document.querySelector('.modal-overlay.show'))return true;return ['bqPayOv','bqSavedOv','bqAlertOv','bqSetScr','bqDashOv','bqOvOv','bqAuditOv'].some(function(i){return document.getElementById(i);});}function tick(){var n=document.getElementById('bqNav');if(!n)return;var cur=null;for(var i=0;i<map.length;i++){if(open(map[i][0])){cur=map[i][1];break;}}if(!cur){cur=other()?last:'home';}last=cur;n.querySelectorAll('[data-n]').forEach(function(b){b.classList.toggle('on',b.dataset.n===cur);});}})();(function(){var m=document.querySelector('#adminOverlay .modal h3');if(!m)return;m.insertAdjacentHTML('afterend','<button class="button" id="bqOvBtn" style="margin-bottom:12px;background:#37474f">📈 Overview numbers</button>');function $(i){return document.getElementById(i);}async function cnt(t,f){try{var q=supabaseClient.from(t).select('id',{count:'exact',head:true});if(f)q=f(q);var r=await q;return r.error?'—':r.count;}catch(e){return '—';}}function card(t,v){return '<div style="border:1px solid #e3e3e3;border-radius:12px;padding:12px"><div style="font-size:12.5px;color:#666">'+t+'</div><div style="font-weight:bold;font-size:20px;color:#0b6b3a;margin-top:4px">'+v+'</div></div>';}function naira(n){return '₦'+Number(n||0).toLocaleString();}$('bqOvBtn').onclick=async function(){var o=$('bqOvOv');if(o)o.remove();o=document.createElement('div');o.id='bqOvOv';o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:var(--bqnavh,72px);z-index:100003;background:#fff;overflow-y:auto;padding:16px;color:#222;font-family:inherit';o.innerHTML='<div style="display:flex;align-items:center;gap:14px;margin-bottom:14px"><button id="bqOvX" style="font-size:30px;background:none;border:0;padding:6px 10px;color:#222">←</button><h2 style="margin:0;font-size:20px">Overview</h2></div><div id="bqOvBody">Loading...</div>';document.body.appendChild(o);$('bqOvX').onclick=function(){o.remove();};var b=$('bqOvBody');try{var now=new Date().toISOString();var d30=new Date(Date.now()-30*864e5).toISOString();var R=await Promise.all([cnt('profiles'),cnt('profiles',function(q){return q.eq('verification_status','verified');}),cnt('profiles',function(q){return q.eq('verification_status','pending');}),cnt('listings'),cnt('listings',function(q){return q.eq('status','active');}),cnt('listings',function(q){return q.eq('status','pending_payment');}),cnt('promotions',function(q){return q.eq('status','active').gt('expires_at',now);}),cnt('ad_campaigns',function(q){return q.eq('status','active').gt('expires_at',now);}),cnt('reports',function(q){return q.eq('status','open');}),cnt('payments',function(q){return q.eq('status','submitted');}),supabaseClient.from('payments').select('amount,confirmed_at').eq('status','confirmed')]);var pr=R[10];var all='—',mo='—',n='—';if(!pr.error){var rows=pr.data||[];n=rows.length;all=naira(rows.reduce(function(a,x){return a+(Number(x.amount)||0);},0));mo=naira(rows.filter(function(x){return x.confirmed_at&&x.confirmed_at>=d30;}).reduce(function(a,x){return a+(Number(x.amount)||0);},0));}b.innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'+card('Registered users',R[0])+card('Verified sellers',R[1])+card('Verification requests waiting',R[2])+card('Total listings (ever)',R[3])+card('Live listings',R[4])+card('Listings awaiting payment',R[5])+card('Active promotions',R[6])+card('Active banner ads',R[7])+card('Open reports',R[8])+card('Payments waiting to confirm',R[9])+card('Confirmed payments',n)+card('Confirmed, last 30 days',mo)+'</div><div style="margin-top:10px">'+card('Total confirmed payments',all)+'</div><p style="color:#666;font-size:13px;margin-top:12px">All numbers come from your real records, including any test payments you confirmed.</p>';}catch(e){b.textContent='Could not load: '+(e&&e.message?e.message:e);}};document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('#bqNav [data-n]')){var o=$('bqOvOv');if(o)o.remove();}},true);})();(function(){var $=function(i){return document.getElementById(i);};function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}function closeDash(){var o=$('bqDashOv');if(o)o.remove();}function card(t,v){return '<div style="border:1px solid #e3e3e3;border-radius:12px;padding:12px"><div style="font-size:12.5px;color:#666">'+t+'</div><div style="font-weight:bold;font-size:20px;color:#0b6b3a;margin-top:4px">'+v+'</div></div>';}async function openDash(){closeDash();var o=document.createElement('div');o.id='bqDashOv';o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:var(--bqnavh,72px);z-index:99999;background:#fff;overflow-y:auto;padding:16px;color:#222;font-family:inherit';o.innerHTML='<div style="display:flex;align-items:center;gap:14px;margin-bottom:14px"><button id="bqDashX" style="font-size:30px;background:none;border:0;padding:6px 10px;color:#222">←</button><h2 style="margin:0;font-size:20px">Seller dashboard</h2></div><div id="bqDashBody">Loading...</div>';document.body.appendChild(o);$('bqDashX').onclick=closeDash;var b=$('bqDashBody');try{var s=await supabaseClient.auth.getSession();var ses=s.data.session;if(!ses){b.textContent='Please log in.';return;}var uid=ses.user.id;var r=await Promise.all([supabaseClient.from('app_settings').select('key,value'),supabaseClient.from('seller_listing_counts').select('posted').eq('user_id',uid).maybeSingle(),supabaseClient.from('listings').select('status').eq('seller_id',uid),supabaseClient.from('profiles').select('verification_status,verified_at').eq('id',uid).maybeSingle(),supabaseClient.from('payments').select('amount,status').eq('user_id',uid),supabaseClient.from('promotions').select('status,expires_at').eq('seller_id',uid),supabaseClient.rpc('listing_bonus',{uid:uid})]);var S={};(r[0].data||[]).forEach(function(x){S[x.key]=x.value;});var lim=parseInt(S.free_listings,10);if(isNaN(lim))lim=5;var bonus=(r[6]&&!r[6].error&&typeof r[6].data==='number'&&r[6].data>0)?r[6].data:0;lim+=bonus;var mo=parseInt(S.verification_months,10)||12;var posted=r[1].data?r[1].data.posted:0;var used=Math.min(posted,lim),left=Math.max(0,lim-posted);var L=r[2].data||[];var cnt=function(st){return L.filter(function(x){return x.status===st;}).length;};var p=r[3].data||{};var vs=p.verification_status||'none';var vt='Not verified';if(vs==='verified'){vt='✅ Verified';if(p.verified_at){var d=new Date(p.verified_at);d.setMonth(d.getMonth()+mo);vt+=' until '+d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}}else if(vs==='pending')vt='⏳ Waiting for review';else if(vs==='rejected')vt='Not approved';var P=r[4].data||[];var tot=P.filter(function(x){return x.status==='confirmed';}).reduce(function(a,x){return a+(Number(x.amount)||0);},0);var wait=P.filter(function(x){return x.status==='submitted';}).length;var pr=(r[5].data||[]).filter(function(x){return x.status==='active'&&new Date(x.expires_at)>new Date();}).length;var adm=typeof isAdmin!=='undefined'&&isAdmin;var msg,col;if(adm){msg='Admin: you can post without paying.';col='#0277bd';}else if(left>0){msg='You have used '+used+' of your '+lim+' free listings. '+left+' remaining.';col='#2e7d32';}else{msg='You have used all '+lim+' free listing'+(lim===1?'':'s')+'. To publish another item, choose a listing package (7 or 30 days).';col='#c0392b';}if(bonus&&!adm)msg+=' Includes '+bonus+' bonus free listing'+(bonus>1?'s':'')+' from your BuyQora membership.';b.innerHTML='<div style="font-weight:bold;border-radius:12px;padding:14px;margin-bottom:12px;background:#f7f7f7;color:'+col+'">'+msg+'</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'+card('Listings posted (ever)',posted)+card('Live listings',cnt('active'))+card('Paused',cnt('paused'))+card('Sold',cnt('sold'))+card('Awaiting payment',cnt('pending_payment'))+card('Active promotions',pr)+card('Verification','<span style="font-size:15px">'+esc(vt)+'</span>')+card('Payments confirmed','₦'+tot.toLocaleString())+'</div>'+(wait?'<p style="margin-top:12px;color:#666;font-size:14px">⏳ '+wait+' payment(s) waiting for confirmation.</p>':'');}catch(e){b.textContent='Could not load: '+(e&&e.message?e.message:e);}}setInterval(function(){var g=$('bqProfGrid');if(!g||$('bqDashBtn'))return;g.insertAdjacentHTML('beforeend','<button class="button" id="bqDashBtn" style="margin:0 !important;width:100% !important;min-height:62px !important;padding:10px 8px !important;border-radius:14px !important;font-size:15px !important;font-weight:bold !important;background:#fff !important;color:#0b6b3a !important;border:1.5px solid #0b6b3a !important;grid-column:1 / span 2 !important">📊 Seller dashboard</button>');$('bqDashBtn').onclick=function(){try{closeProfile();}catch(e){}openDash();};},1000);document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('#bqNav [data-n]'))closeDash();},true);})();(function(){var m=document.querySelector('#adminOverlay .modal h3');if(!m)return;m.insertAdjacentHTML('afterend','<button class="button" id="bqAuditBtn" style="margin-bottom:12px;background:#455a64">📜 Audit log</button>');function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}document.getElementById('bqAuditBtn').onclick=async function(){var o=document.getElementById('bqAuditOv');if(o)o.remove();o=document.createElement('div');o.id='bqAuditOv';o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:var(--bqnavh,72px);z-index:100003;background:#fff;overflow-y:auto;padding:16px;color:#222;font-family:inherit';o.innerHTML='<div style="display:flex;align-items:center;gap:14px;margin-bottom:14px"><button id="bqAuditX" style="font-size:30px;background:none;border:0;padding:6px 10px;color:#222">←</button><h2 style="margin:0;font-size:20px">Audit log</h2></div><div id="bqAuditBody">Loading...</div>';document.body.appendChild(o);document.getElementById('bqAuditX').onclick=function(){o.remove();};var b=document.getElementById('bqAuditBody');try{var r=await supabaseClient.from('audit_log').select('*').order('created_at',{ascending:false}).limit(100);if(r.error){b.textContent='Could not load: '+r.error.message;return;}var d=r.data||[];if(!d.length){b.innerHTML='<p style="color:#666">No changes recorded yet.</p>';return;}var ids=[...new Set(d.map(function(x){return x.actor_id;}).filter(Boolean))];var nm={};for(var i=0;i<ids.length;i++){try{nm[ids[i]]=await getProfileName(ids[i]);}catch(e){}}b.innerHTML=d.map(function(x){return '<div style="border:1px solid #e3e3e3;border-radius:12px;padding:12px 14px;margin-bottom:10px"><div style="font-weight:bold">'+esc(x.action)+'</div><div style="font-size:14px;margin:4px 0">'+esc(x.old_value)+' → <b>'+esc(x.new_value)+'</b></div><div style="font-size:12.5px;color:#666">By: '+esc(nm[x.actor_id]||(x.actor_id?'Unknown':'System'))+' · '+new Date(x.created_at).toLocaleString('en-GB')+'</div></div>';}).join('');}catch(e){b.textContent='Could not load: '+e.message;}};})();(function(){var s=document.createElement('style');s.textContent='.bqRcBtn{margin-top:10px;padding:10px 16px;border-radius:10px;border:1.5px solid #0b6b3a;background:#fff;color:#0b6b3a;font-weight:bold;font-size:14px}.bqRcHead{display:none}@media print{body.bq-printing>*:not(#bqPayOv){display:none!important}body.bq-printing #bqPayOv{position:static!important;overflow:visible!important;padding:0!important}body.bq-printing #bqPayOv>div:first-child,body.bq-printing .bqRc:not(.bqPrintOne),body.bq-printing .bqRcBtn{display:none!important}body.bq-printing .bqRcHead{display:block!important;margin-bottom:10px}}';document.head.appendChild(s);window.addEventListener('afterprint',function(){document.body.classList.remove('bq-printing');});function dress(){var b=document.getElementById('bqPayBody');if(!b)return;b.querySelectorAll(':scope>div').forEach(function(c){if(c.dataset.rc)return;c.dataset.rc='1';if(c.textContent.indexOf('Confirmed')<0)return;c.classList.add('bqRc');var h=document.createElement('div');h.className='bqRcHead';h.innerHTML='<b style="font-size:20px">BuyQora</b><br>Payment receipt<br>Support: support.buyqora@gmail.com<hr>';c.insertBefore(h,c.firstChild);var x=document.createElement('button');x.className='bqRcBtn';x.textContent='Print / Save as PDF';x.onclick=function(){document.querySelectorAll('.bqPrintOne').forEach(function(e){e.classList.remove('bqPrintOne');});c.classList.add('bqPrintOne');document.body.classList.add('bq-printing');window.print();};c.appendChild(x);});}setInterval(dress,800);})();(function(){var s=document.createElement('style');s.textContent='#bqCats .bq-cat{width:100% !important}#bqCats .bq-cat i{width:100% !important}';document.head.appendChild(s);})();(function(){var s=document.createElement('style');s.textContent='#bqCats{align-items:start !important}#bqCats .bq-cat{display:flex !important;flex-direction:column !important;justify-content:flex-start !important;align-items:center !important;align-self:start !important}#bqCats .bq-cat i{flex:none !important}';document.head.appendChild(s);})();(function(){
const CATS=[['trending','🔥','Trending'],['vehicles','🚗','Vehicles'],['property','🏡','Property'],['phones','📱','Phones & Tablets'],['electronics','💻','Electronics'],['home','🛋️','Home, Furniture & Appliances'],['fashion','👗','Fashion'],['beauty','🧴','Beauty & Personal Care'],['services','🔧','Services'],['repair','⛑️','Repair & Construction'],['equipment','🏭','Commercial Equipment & Tools'],['leisure','🏋️','Leisure & Activities'],['kids','🧸','Babies & Kids'],['food','🥕','Food, Agriculture & Farming'],['animals','🐕','Animals & Pets'],['jobs','💼','Jobs'],['seeking','📄','Seeking Work - CVs'],['business','🧳','Business & Industry']];
CATS.forEach(c=>{CATEGORY_ICONS[c[0]]=c[1];CATEGORY_LABELS[c[0]]=c[2];});
const SUBCATS={vehicles:[['parts','Vehicle Parts & Accessories','🔧'],['cars','Cars','🚗'],['motorcycles','Motorcycles & Scooters','🏍️'],['tricycles','Tricycles (Keke)','🛺'],['buses','Buses & Microbuses','🚌'],['trucks','Trucks & Trailers','🚚'],['heavy','Construction & Heavy Machinery','🚜'],['boats','Watercraft & Boats','🚤'],['personal','Personal Mobility','🛴'],['sv_car','Car Services','🛞']],property:[['new_builds','New Builds','🏗️'],['rent_homes','Houses & Apartments For Rent','🏠'],['sale_homes','Houses & Apartments For Sale','🏡'],['short_let','Short Let','🔑'],['land_rent','Land & Plots for Rent','🌱'],['land_sale','Land & Plots For Sale','🌳'],['venues','Event Centres, Venues & Workstations','🏛️'],['comm_rent','Commercial Property For Rent','🏬'],['comm_sale','Commercial Property For Sale','🏪']],phones:[['ph_phones','Mobile Phones','📱'],['ph_acc','Accessories for Phones & Tablets','🔌'],['ph_watches','Smart Watches','⌚'],['ph_tablets','Tablets','📲'],['ph_head','Headphones','🎧'],['ph_parts','Phone Parts & Repair','🛠️']],electronics:[['el_laptops','Laptops & Computers','💻'],['el_tv','TV & Video Equipment','📺'],['el_games','Video Game Consoles','🎮'],['el_audio','Audio & Music Equipment','🔊'],['el_head','Headphones','🎧'],['el_cam','Photo & Video Cameras','📷'],['el_sec','Security & Surveillance','📹'],['el_net','Networking Products','📡'],['el_print','Printers & Scanners','🖨️'],['el_monitor','Computer Monitors','🖥️'],['el_hw','Computer Hardware','🖲️'],['el_compacc','Computer Accessories','⌨️'],['el_elacc','Accessories & Supplies for Electronics','🔋'],['el_vgames','Video Games','🕹️'],['el_soft','Software','💿'],['el_power','Generators, Solar & Inverters','⚡']],home:[['hm_furn','Furniture','🛋️'],['hm_light','Lighting','💡'],['hm_store','Storage & Organization','🗄️'],['hm_decor','Home Accessories','🖼️'],['hm_app','Home Appliances','🔌'],['hm_kit','Kitchen Appliances','🍳'],['hm_ware','Kitchenware & Cookware','🥘'],['hm_chem','Household Chemicals','🧴'],['hm_garden','Garden Supplies','🌿'],['hm_bed','Bedding & Linens','🛏️'],['hm_cool','Air Conditioners & Fans','❄️']],fashion:[['fa_women','Women\'s Fashion','👗'],['fa_men','Men\'s Fashion','👔'],['fa_kids','Baby&Kids\' Fashion','🧒']],beauty:[['be_hair','Hair Beauty','💇'],['be_face','Face Care','🧴'],['be_oral','Oral Care','🪥'],['be_body','Body Care','🧼'],['be_fra','Fragrance','🌸'],['be_make','Makeup','💄'],['be_tools','Tools & Accessories','🪮'],['be_sex','Sexual Wellness','💞'],['be_vit','Vitamins & Supplements','💊'],['lz_massage','Massagers','💆'],['sv_beauty','Health & Beauty Services','💅'],['be_skin','Skin Care','✨'],['be_well','Health & Wellness','🌿']],services:[['sv_build','Building & Trades Services','🧱'],['sv_car','Car Services','🛞'],['sv_it','Computer & IT Services','🖥️'],['rp_repair','Repair Services','🧰'],['sv_clean','Cleaning Services','🧹'],['sv_print','Printing Services','🖨️'],['sv_manu','Manufacturing Services','🧵'],['sv_log','Logistics Services','🚚'],['sv_legal','Legal Services','⚖️'],['sv_tax','Tax & Financial Services','🧮'],['sv_recruit','Recruitment Services','🧑‍💼'],['sv_rental','Rental Services','🏷️'],['sv_chauf','Chauffeur & Airport Transfer Services','🚕'],['sv_travel','Travel Agents & Tours','✈️'],['sv_edu','Classes & Courses','🎓'],['sv_childcare','Child Care & Education Services','🧸'],['sv_beauty','Health & Beauty Services','💅'],['sv_fitness','Fitness & Personal Training Services','🏋️'],['sv_event','Party, Catering & Event Services','🎉'],['sv_dj','DJ & Entertainment Services','🎧'],['sv_wedding','Wedding Venues & Services','💒'],['sv_photo','Photography & Video Services','📸'],['sv_land','Landscaping & Gardening Services','🌳'],['sv_pet','Pet Services','🐕'],['sv_other','Other Services','🛠️'],['sv_cater','Catering & Food Services','🍲']],repair:[['rp_elec','Electrical Equipment','⚡'],['rp_mat','Building Materials & Supplies','🧱'],['rp_plumb','Plumbing & Water Systems','🚰'],['rp_etools','Electrical Hand Tools','🔧'],['rp_tools','Hand Tools','🔨'],['rp_measure','Measuring & Testing Tools','📏'],['rp_hw','Hardware & Fasteners','🔩'],['rp_doors','Doors & Security','🚪'],['rp_win','Windows & Glass','🪟'],['rp_other','Other Repair & Construction Items','🪜'],['sv_build','Building & Trades Services','🧱'],['rp_repair','Repair Services','🧰'],['rp_tiles','Tiles, Paint & Flooring','🎨']],equipment:[['eq_med','Medical Equipment & Supplies','🩺'],['eq_safety','Safety Equipment & Protective Gear','🦺'],['eq_manu','Manufacturing Equipment','🏭'],['eq_manmat','Manufacturing Materials & Supplies','🔩'],['eq_shop','Retail & Store Equipment','🏪'],['eq_rest','Restaurant & Catering Equipment','🍽️'],['eq_office','Stationery & Office Equipment','🖇️'],['eq_salon','Salon & Beauty Equipment','💈'],['eq_print','Printing & Graphics Equipment','🖨️'],['eq_stage','Stage & Event Equipment','🎤'],['sv_manu','Manufacturing Services','🧵']],leisure:[['personal','Personal Mobility','🛴'],['lz_sport','Sports Equipment','🏀'],['lz_massage','Massagers','💆'],['lz_music','Musical Instruments & Gear','🎹'],['lz_books','Books & Table Games','📚'],['lz_art','Arts, Crafts & Awards','🎨'],['lz_camp','Outdoor Gear','⛺'],['lz_media','Music & Video','💿'],['sv_fitness','Fitness & Personal Training Services','🏋️'],['lz_gym','Fitness & Gym','💪']],kids:[['kd_toys','Toys & Games','🧸'],['kd_furn','Children\'s Furniture','🛏️'],['kd_kidcl','Children\'s Clothing','👕'],['kd_shoes','Children\'s Shoes','👟'],['kd_acc','Babies & Kids Accessories','🎀'],['kd_gear','Baby Gear & Equipment','🍼'],['kd_feed','Care & Feeding','🍼'],['kd_mat','Maternity & Pregnancy','🤰'],['kd_trans','Transport & Safety','👶'],['kd_play','Playground Equipment','🛝'],['sv_childcare','Child Care & Education Services','🧑‍🏫'],['kd_babycl','Baby Clothing','🍼'],['kd_school','School Supplies','🎒']],food:[['fd_food','Food & Beverages','🥕'],['fd_farmanimals','Farm Animals','🐔'],['fd_seed','Seeds & Fertilizers','🌱'],['fd_mach','Farm Machinery & Equipment','🚜'],['fd_feed','Farm Animal Feed & Supplements','🌾'],['fd_produce','Farm Produce','🥬'],['fd_fert','Fertilizers & Chemicals','🧪'],['fd_fish','Fish & Fishery','🐟']],animals:[['an_acc','Pet\'s Accessories','🦴'],['an_cats','Cats & Kittens','🐈'],['an_dogs','Dogs & Puppies','🐕'],['an_fish','Fish','🐠'],['an_birds','Birds','🦜'],['an_other','Other Animals','🐹'],['sv_pet','Pet Services','🐾'],['an_live','Livestock (Goats, Cattle, Pigs)','🐐']],jobs:[['jb_full','Full-time Jobs','💼'],['jb_part','Part-time Jobs','⏰'],['jb_contract','Contract & Freelance','📝'],['jb_intern','Internships & Training','🎓'],['jb_remote','Remote Jobs','🏠'],['jb_driver','Drivers & Delivery','🚚'],['jb_sales','Sales & Marketing','📣'],['jb_domestic','Domestic & Home Help','🧹']],seeking:[['sk_admin','Admin & Office','🗂️'],['sk_sales','Sales & Marketing','📣'],['sk_driver','Drivers & Delivery','🚚'],['sk_tech','Technical & Trades','🔧'],['sk_it','IT & Computing','💻'],['sk_edu','Teaching & Training','📚'],['sk_domestic','Domestic & Home Help','🧹'],['sk_other','Other','📄']],business:[['bz_sale','Business for Sale & Investment','💼'],['bz_logistics','Import/Export & Logistics','🛵'],['bz_whole','Wholesale & Bulk','📦'],['bz_serv','Business Services','🧾'],['comm_rent','Commercial Property For Rent','🏬'],['bz_equip','Commercial Equipment & Tools','🏭'],['bz_partner','Partnerships & Investments','🤝'],['bz_franchise','Franchises','🏷️'],['bz_supply','Commercial Supplies','🛒']]};
const SUBLABEL={};Object.keys(SUBCATS).forEach(k=>SUBCATS[k].forEach(x=>{SUBLABEL[x[0]]=x[1];}));
window.SUBCATS=SUBCATS;window.SUBLABEL=SUBLABEL;
window.SUB3={fa_women:[['fw_clothing','Women\'s Clothing','👗'],['fw_shoes','Women\'s Shoes','👠'],['fw_acc','Women\'s Clothing Accessories','☂️'],['fw_bags','Women\'s Bags','👜'],['fw_jewel','Women\'s Jewelry','💍'],['fw_watch','Women\'s Watches','⌚'],['fw_wedding','Women\'s Wedding Wear & Accessories','💐']],fa_men:[['fm_clothing','Men\'s Clothing','👔'],['fm_shoes','Men\'s Shoes','👞'],['fm_acc','Men\'s Clothing Accessories','🧢'],['fm_bags','Men\'s Bags','🎒'],['fm_jewel','Men\'s Jewelry','📿'],['fm_watch','Men\'s Watches','⌚'],['fm_wedding','Men\'s Wedding Wear & Accessories','💍']],fa_kids:[['fk_clothing','Children\'s Clothing','👕'],['fk_shoes','Children\'s Shoes','👟'],['fk_acc','Babies & Kids Accessories','🎀']],rp_elec:[['re_gen','Generators','⚙️'],['re_solar','Solar & Renewable','☀️'],['re_inv','Inverters & Backup Batteries','🔋'],['re_switch','Switches, Sockets & Distribution','🔌'],['re_stab','Stabilizers & Voltage Protection','⚡'],['re_weld','Welding Machinery & Construction','🔥'],['re_ind','Industrial Electrical & Automation','🏭'],['re_comp','Electronic Components & Sensors','🔬'],['re_cable','Cables & Wires','🧵']]};Object.keys(window.SUB3).forEach(p=>window.SUB3[p].forEach(x=>{SUBLABEL[x[0]]=x[1];}));
Object.assign(SUBLABEL,{fa_shoes:'Shoes & Footwear',fa_bags:'Bags',fa_watch:'Watches',fa_jewel:'Jewelry',fa_acc:'Clothing Accessories',fa_trad:'Traditional & Wedding Wear'});
window.bqSubMatch=(ls,as)=>ls===as||!!(window.SUB3&&window.SUB3[as]&&window.SUB3[as].some(c=>c[0]===ls));
window.bqOpts=(list,esc)=>list.map(x=>{const ch=window.SUB3&&window.SUB3[x[0]];if(!ch)return '<option value="'+x[0]+'">'+esc(x[1])+'</option>';return '<optgroup label="'+esc(x[1])+'">'+ch.map(c=>'<option value="'+c[0]+'">'+esc(c[1])+'</option>').join('')+'</optgroup>';}).join('');

window.subLabel=l=>(l&&l.subcategory&&SUBLABEL[l.subcategory])||'';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
async function authed(fn){const{data:{session}}=await supabaseClient.auth.getSession();if(!session){openAuth('login');return;}fn(session);}
let condFilter='all',sortMode='new',activeSub='all';
window.bqGetView=()=>({cat:activeCategory,sub:activeSub,st:activeState,cond:condFilter,sort:sortMode,q:(document.getElementById('bqQ')?document.getElementById('bqQ').value.trim():'')});
window.bqOpenPicker=c=>{openSubPicker(c);};
window.bqSetView=v=>{activeCategory=v.cat;activeSub=v.sub;activeState=v.st;condFilter=v.cond;sortMode=v.sort;
 const g=id=>document.getElementById(id);
 if(g('bqQ'))g('bqQ').value=v.q||'';
 if(g('bqState'))g('bqState').value=v.st;
 if(g('bqSort'))g('bqSort').value=v.sort;
 document.querySelectorAll('#bqCond button').forEach(x=>x.classList.toggle('on',x.dataset.v===v.cond));
 document.querySelectorAll('.bq-cat').forEach(x=>x.classList.toggle('on',v.cat!=='all'&&x.dataset.c===v.cat));
 if(window.renderListings)window.renderListings();};

const root=document.createElement('div');root.id='bq';
root.innerHTML=`<div class="bq-top"><div class="bq-bar"><span class="bq-logo">BuyQora</span><button id="bqBell" aria-label="Notifications">🔔<span id="bqBellBadge" class="bq-badge"></span></button></div>
<h2>What are you looking for?</h2><div class="bq-search"><select id="bqState"></select><div class="bq-input"><input id="bqQ" type="search" placeholder="I am looking for..."><span>🔍</span></div></div></div>
<div class="bq-chips"><button data-a="sell">💰 How to sell</button><button data-a="buy">🛒 How to buy</button><button data-a="admin" id="bqAdmin" style="display:none">🛡️ Admin</button></div>
<h3 class="bq-h" id="bqRecH" style="display:none">Recommended for you</h3><div class="bq-rec" id="bqRec"></div>
<div class="bq-cats" id="bqCats">${CATS.map(c=>`<button class="bq-cat" data-c="${c[0]}"><i>${c[1]}</i>${esc(c[2])}</button>`).join('')}</div>
<div class="bq-filter"><div class="bq-seg" id="bqCond"><button data-v="all" class="on">All</button><button data-v="new">New</button><button data-v="used">Used</button></div><select id="bqSort"><option value="new">Newest</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></div>`;
document.body.prepend(root);
const nav=document.createElement('nav');nav.id='bqNav';
nav.innerHTML=[['home','🏠','Home'],['saved','🔖','Saved'],['sell','➕','Sell'],['msg','💬','Messages'],['me','👤','Profile']].map(n=>`<button data-n="${n[0]}"${n[0]==='home'?' class="on"':''}><b>${n[1]}</b>${n[2]}</button>`).join('');
document.body.appendChild(nav);

$('bqState').innerHTML='<option value="all">All states</option>'+(window.bqStateOptionsHtml?window.bqStateOptionsHtml(''):BUYQORA_STATES.map(s=>`<option>${s}</option>`).join(''));
$('bqState').onchange=e=>{activeState=e.target.value;renderListings();};
$('bqQ').oninput=()=>renderListings();
$('bqQ').onkeydown=e=>{if(e.key==='Enter'){e.target.blur();$('products').scrollIntoView({behavior:'smooth'});}};
$('bqCond').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;condFilter=b.dataset.v;
 document.querySelectorAll('#bqCond button').forEach(x=>x.classList.toggle('on',x===b));renderListings();};
$('bqSort').onchange=e=>{sortMode=e.target.value;renderListings();};
$('bqBell').onclick=()=>authed(openNotifications);
$('bqCats').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=b.dataset.c;if(SUBCATS[c]){openSubPicker(c);return;}activeCategory=c==='trending'?'all':c;activeSub='all';
 document.querySelectorAll('.bq-cat').forEach(x=>x.classList.toggle('on',x===b&&c!=='trending'));renderListings();$('products').scrollIntoView({behavior:'smooth'});};
document.querySelector('.bq-chips').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(a==='admin')openAdmin();
 if(a==='sell')alert('How to sell:\n1. Log in or sign up\n2. Tap Sell\n3. Add title, price, category, New or Used, state and a photo\n4. Post, then reply to buyers in Messages');
 if(a==='buy')alert('How to buy:\n1. Search or pick a category\n2. Open a listing and tap Contact seller\n3. Agree a price and meet in a safe public place\n4. Pay only after you inspect the item');};
nav.onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n;
 if(n==='home'){activeCategory='all';activeSub='all';activeState='all';condFilter='all';sortMode='new';$('bqState').value='all';$('bqQ').value='';$('bqSort').value='new';
  document.querySelectorAll('#bqCond button').forEach(x=>x.classList.toggle('on',x.dataset.v==='all'));
  document.querySelectorAll('.bq-cat').forEach(x=>x.classList.remove('on'));renderListings();window.scrollTo({top:0,behavior:'smooth'});}
 if(n==='saved')authed(openFavorites);
 if(n==='sell')authed(openSell);
 if(n==='msg')authed(openInbox);
 if(n==='me')authed(openProfile);};

document.querySelector('#profileOverlay .modal').insertAdjacentHTML('beforeend','<button class="button" id="bqLogout" style="background:#555;margin-top:10px">Log out</button>');
$('bqLogout').onclick=async()=>{closeProfile();await logout();};

function sync(){const b=$('notifBadge');const t=b&&b.style.display!=='none'?b.textContent:'';const bb=$('bqBellBadge');bb.textContent=t;bb.style.display=t?'inline-block':'none';$('bqAdmin').style.display=isAdmin?'':'none';}
new MutationObserver(sync).observe($('accountBar'),{childList:true,subtree:true,characterData:true,attributes:true});

const sc=$('sellCategory');sc.innerHTML=CATS.filter(c=>c[0]!=='trending').map(c=>`<option value="${c[0]}">${esc(c[2])}</option>`).join('');
sc.insertAdjacentHTML('afterend','<label id="sellSubL" style="display:none">Type</label><select id="sellSub" style="display:none"></select>');
function fillSub(prefix,cat,val){const L=document.getElementById(prefix+'SubL'),S=document.getElementById(prefix+'Sub');if(!L||!S)return;const list=SUBCATS[cat];if(!list){L.style.display=S.style.display='none';S.innerHTML='';return;}S.innerHTML='<option value="">Choose a type</option>'+(window.bqOpts?window.bqOpts(list,esc):list.map(x=>'<option value="'+x[0]+'">'+esc(x[1])+'</option>').join(''));S.value=val&&SUBLABEL[val]?val:'';L.style.display=S.style.display='';}
window.fillSub=fillSub;sc.addEventListener('change',()=>fillSub('sell',sc.value));fillSub('sell',sc.value);
sc.insertAdjacentHTML('afterend','<label>Condition</label><select id="sellCondition"><option value="new">New</option><option value="used">Used</option></select>');

document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="subOverlay"><div class="modal" style="color:#222;padding:0"><div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #eee;position:sticky;top:0;background:#fff;z-index:2"><h3 id="subTitle" style="margin:0"></h3><span id="subClose" style="font-size:22px;cursor:pointer;padding:4px 8px">✕</span></div><div id="subList"></div></div></div>');
let subCat=null;
function subRow(icon,name,note,key){const f='sub-'+(key==='all'?'all-'+subCat:key)+'.jpg?v=2';return '<div class="bqSubRow" data-k="'+key+'" style="display:flex;align-items:center;gap:14px;padding:14px 16px;border-bottom:1px solid #eee;cursor:pointer"><div style="position:relative;overflow:hidden;width:56px;height:56px;border-radius:12px;background:#fff3e8;display:flex;align-items:center;justify-content:center;font-size:26px;flex:0 0 56px">'+icon+'<img src="'+f+'" alt="" loading="lazy" onerror="this.remove()" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></div><div style="flex:1;min-width:0"><div style="font-weight:bold;font-size:15px;color:#222">'+esc(name)+'</div><div style="font-size:12.5px;color:#777;margin-top:2px">'+note+'</div></div><div style="color:#999;font-size:20px">›</div></div>';}
function openSubPicker(c){
 subCat=c;$('subTitle').textContent=CATEGORY_LABELS[c]||'Category';
 const live=currentListings.filter(l=>l.category_id===c);
 const cnt=k=>{const n=live.filter(l=>window.bqSubMatch(l.subcategory,k)).length;return n?n+(n>1?' ads':' ad'):'No ads yet';};
 $('subList').innerHTML='<div style="padding:10px 16px;border-bottom:1px solid #eee"><input id="bqSubQ" type="search" placeholder="I am looking for..." style="width:100%;box-sizing:border-box;padding:11px 14px;border-radius:10px;border:1px solid #d9e2dc;font-size:16px"></div>'+SUBCATS[c].map(x=>subRow(x[2],x[1],cnt(x[0]),x[0])).join('')+subRow(CATEGORY_ICONS[c]||'🛍️','All '+(CATEGORY_LABELS[c]||''),live.length+(live.length===1?' ad':' ads'),'all');
 $('subOverlay').classList.add('show');
}
$('subClose').onclick=()=>$('subOverlay').classList.remove('show');
$('subList').onclick=e=>{const r=e.target.closest('.bqSubRow');if(!r||!subCat)return;
 activeCategory=subCat;activeSub=r.dataset.k;$('subOverlay').classList.remove('show');
 document.querySelectorAll('.bq-cat').forEach(x=>x.classList.toggle('on',x.dataset.c===subCat));
 renderListings();$('products').scrollIntoView({behavior:'smooth'});};
function renderRec(){const rec=currentListings.filter(l=>l.image_url).slice(0,10);$('bqRecH').style.display=rec.length?'':'none';
 $('bqRec').innerHTML=rec.map(l=>`<div data-id="${l.id}"><img src="${esc(l.image_url)}" alt="" loading="lazy"><span>${esc(l.title)}</span></div>`).join('');}
$('bqRec').onclick=e=>{const d=e.target.closest('[data-id]');if(!d)return;const l=currentListings.find(x=>String(x.id)===d.dataset.id);if(l)openDetail(l);};

window.renderListings=function(){
 const grid=$('productGrid'),q=$('bqQ').value.trim().toLowerCase();
 const f=currentListings.filter(l=>(activeCategory==='all'||l.category_id===activeCategory)&&(activeSub==='all'||window.bqSubMatch(l.subcategory,activeSub))&&(activeState==='all'||l.state===activeState)&&(condFilter==='all'||l.condition===condFilter)&&(!q||(l.title||'').toLowerCase().includes(q)||(l.description||'').toLowerCase().includes(q))&&(!window.bqExtraFilter||window.bqExtraFilter(l)));
 if(sortMode==='lo')f.sort((a,b)=>window.bqPriceCmp?window.bqPriceCmp(a,b,1):Number(a.price)-Number(b.price));
 else if(sortMode==='hi')f.sort((a,b)=>window.bqPriceCmp?window.bqPriceCmp(a,b,-1):Number(b.price)-Number(a.price));
 else f.sort((a,b)=>new Date(b.created_at||0)-new Date(a.created_at||0));
 currentFilteredListings=f;
 document.querySelector('#products h2').textContent=activeCategory==='all'?'Trending':(activeSub!=='all'&&SUBLABEL[activeSub]?SUBLABEL[activeSub]:(CATEGORY_LABELS[activeCategory]||'Listings'));
 renderRec();
 if(!f.length){grid.innerHTML='<div class="empty-state">No listings match yet. Try another category or state, or post one yourself.</div>';return;}
 grid.innerHTML=f.map((l,i)=>`<div class="product" data-idx="${i}"><div class="product-image">${l.image_url?`<img src="${esc(l.image_url)}" alt="" loading="lazy">`:(CATEGORY_ICONS[l.category_id]||'🛍️')}${l.condition?`<span class="bq-cond ${esc(l.condition)}">${l.condition==='new'?'New':'Used'}</span>`:''}<button class="fav-btn" data-listing-id="${l.id}">${currentFavorites.has(l.id)?'♥':'♡'}</button></div><h3>${esc(l.title)}</h3><p class="price">₦${Number(l.price).toLocaleString()}</p><p class="loc">📍 ${esc(l.state)}</p></div>`).join('');
};

window.submitListing=async function(){
 const{data:{session}}=await supabaseClient.auth.getSession();if(!session){alert('Please log in first.');return;}
 const err=$('sellError'),ok=$('sellSuccess');err.style.display='none';ok.style.display='none';
 const title=$('sellTitle').value.trim(),priceRaw=$('sellPrice').value.trim(),category_id=$('sellCategory').value,state=$('sellState').value,description=$('sellDesc').value.trim(),condition=$('sellCondition').value,fileInput=$('sellImage'),file=fileInput.files[0];
 const price=parseFloat(priceRaw.replace(/[^0-9.]/g,''));
 if(!title||!priceRaw||isNaN(price)){err.textContent='Add a title and a valid price.';err.style.display='block';return;}
 const btn=$('sellSubmitBtn');btn.disabled=true;btn.textContent='Posting...';
 const fail=m=>{err.textContent=m;err.style.display='block';btn.disabled=false;btn.textContent='Post listing';};
 let image_url=null;
 if(file){const path=`${session.user.id}/${Date.now()}.${file.name.split('.').pop()}`;
  const{error:ue}=await supabaseClient.storage.from('listing-images').upload(path,file);
  if(ue)return fail('Image upload failed: '+ue.message);
  image_url=supabaseClient.storage.from('listing-images').getPublicUrl(path).data.publicUrl;}
 const row={seller_id:session.user.id,title,description,price,category_id,state,image_url,condition};
 let{error}=await supabaseClient.from('listings').insert(row);
 if(error&&/condition/i.test(error.message)){delete row.condition;({error}=await supabaseClient.from('listings').insert(row));}
 if(error)return fail(error.message);
 btn.disabled=false;btn.textContent='Post listing';ok.textContent='Listing posted!';ok.style.display='block';
 $('sellTitle').value='';$('sellPrice').value='';$('sellDesc').value='';fileInput.value='';loadListings();setTimeout(closeSell,1200);
};
renderListings();
})();
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
document.body.insertAdjacentHTML('beforeend',`
<div class="modal-overlay" id="myOverlay"><div class="modal" style="color:#222;max-width:600px"><span class="close" id="myClose">✕</span><h3>My listings</h3><div id="myList"></div></div></div>
<div class="modal-overlay" id="editOverlay"><div class="modal" style="color:#222"><span class="close" id="editClose">✕</span><h3>Edit listing</h3><p class="error" id="editError"></p>
<label>Title</label><input id="editTitle"><label>Price (₦)</label><input id="editPrice">
<label>Category</label><select id="editCategory"></select><label id="editSubL" style="display:none">Type</label><select id="editSub" style="display:none"></select>
<label>Condition</label><select id="editCondition"><option value="new">New</option><option value="used">Used</option></select>
<label>State</label><select id="editState"></select>
<label>Description</label><textarea id="editDesc"></textarea>
<button class="button" id="editSave">Save changes</button></div></div>`);
$('editCategory').innerHTML=$('sellCategory').innerHTML;
$('editCategory').addEventListener('change',()=>fillSub('edit',$('editCategory').value));
$('editState').innerHTML=window.bqStateOptionsHtml?window.bqStateOptionsHtml(''):BUYQORA_STATES.map(s=>'<option>'+s+'</option>').join('');
const lo=$('bqLogout');
if(lo){lo.insertAdjacentHTML('beforebegin','<button class="button" id="bqMine" style="margin-top:10px">My listings</button>');
 $('bqMine').onclick=()=>{closeProfile();openMine();};}
$('myClose').onclick=()=>$('myOverlay').classList.remove('show');
$('editClose').onclick=()=>$('editOverlay').classList.remove('show');
let mine=[],editing=null;
const LBL={active:['Live','#2e7d32'],paused:['Paused','#777'],sold:['Sold','#0277bd']};
async function openMine(){
 $('myOverlay').classList.add('show');
 const box=$('myList');box.innerHTML='<p style="color:#999">Loading...</p>';
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){box.innerHTML='<p>Please log in.</p>';return;}
 const{data,error}=await supabaseClient.from('listings').select('*').eq('seller_id',session.user.id).neq('status','removed').order('created_at',{ascending:false});
 if(error){box.innerHTML='<p style="color:#c0392b">'+esc(error.message)+'</p>';return;}
 mine=data||[];
 if(!mine.length){box.innerHTML='<p style="color:#999">You have no listings yet. Tap Sell to post one.</p>';return;}
 box.innerHTML=mine.map(l=>{
  const B=(a,t,c)=>'<button data-a="'+a+'" data-id="'+l.id+'" style="background:'+(c||'#ff6b00')+';color:#fff;border:0;border-radius:6px;padding:6px 10px;font-size:12px;font-weight:bold">'+t+'</button>';
  const st=LBL[l.status]||[l.status,'#777'];
  let btns='';
  if(l.status==='active')btns=B('edit','Edit')+B('pause','Pause','#777')+B('sold','Sold','#2e7d32')+B('renew','Bump up','#0277bd')+B('delete','Delete','#c0392b');
  else if(l.status==='paused')btns=B('edit','Edit')+B('resume','Resume','#2e7d32')+B('sold','Sold','#0277bd')+B('delete','Delete','#c0392b');
  else btns=B('relist','Relist','#2e7d32')+B('delete','Delete','#c0392b');
  return '<div style="display:flex;gap:10px;padding:12px 0;border-bottom:1px solid #eee"><div style="width:64px;height:64px;flex:0 0 64px;border-radius:8px;background:#eee;overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:26px">'+(l.image_url?'<img src="'+esc(l.image_url)+'" style="width:100%;height:100%;object-fit:cover">':'🛍️')+'</div><div style="flex:1;min-width:0"><div style="font-weight:bold;font-size:14px">'+esc(l.title)+'</div><div style="color:#ff6b00;font-weight:bold;font-size:13px">₦'+Number(l.price).toLocaleString()+' <span style="background:'+st[1]+';color:#fff;border-radius:999px;padding:1px 8px;font-size:11px;margin-left:4px">'+st[0]+'</span></div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'+btns+'</div></div></div>';
 }).join('');
}
window.openMine=openMine;
$('myList').onclick=async e=>{
 const b=e.target.closest('button[data-a]');if(!b)return;
 const l=mine.find(x=>String(x.id)===b.dataset.id);if(!l)return;
 const a=b.dataset.a;
 if(a==='edit'){editing=l;$('editError').style.display='none';
  $('editTitle').value=l.title||'';$('editPrice').value=(Number(l.price)===0?'0':(l.price||''));$('editCategory').value=l.category_id;fillSub('edit',l.category_id,l.subcategory);
  $('editCondition').value=l.condition||'used';$('editState').value=l.state;$('editDesc').value=l.description||'';
  $('editOverlay').classList.add('show');return;}
 let upd=null;
 if(a==='pause')upd={status:'paused'};
 if(a==='resume'||a==='relist')upd={status:'active'};
 if(a==='sold')upd={status:'sold'};
 if(a==='renew')upd={status:'active',created_at:new Date().toISOString()};
 if(a==='delete'){if(!confirm('Delete this listing?'))return;upd={status:'removed'};}
 if(!upd)return;
 b.disabled=true;
 const{error}=await supabaseClient.from('listings').update(upd).eq('id',l.id);
 if(error){alert('Could not update: '+error.message);b.disabled=false;return;}
 await openMine();loadListings();
};
$('editSave').onclick=async()=>{
 if(!editing)return;
 const err=$('editError');err.style.display='none';
 const price=parseFloat(String($('editPrice').value).replace(/[^0-9.]/g,''));
 const title=$('editTitle').value.trim();
 if(!title||isNaN(price)){err.textContent='Add a title and a valid price.';err.style.display='block';return;}
 const editCat=$('editCategory').value;
 if(SUBCATS[editCat]&&!$('editSub').value){err.textContent='Choose the type of '+(CATEGORY_LABELS[editCat]||'item')+'.';err.style.display='block';return;}
 const upd={title,price,category_id:editCat,state:$('editState').value,condition:$('editCondition').value,description:$('editDesc').value.trim(),subcategory:SUBCATS[editCat]?$('editSub').value:null};
 let{error}=await supabaseClient.from('listings').update(upd).eq('id',editing.id);
 if(error&&/condition/i.test(error.message)){delete upd.condition;({error}=await supabaseClient.from('listings').update(upd).eq('id',editing.id));}
 if(error&&/subcategory/i.test(error.message)){delete upd.subcategory;({error}=await supabaseClient.from('listings').update(upd).eq('id',editing.id));}
 if(error){err.textContent=error.message;err.style.display='block';return;}
 $('editOverlay').classList.remove('show');
 await openMine();loadListings();
};
})();
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const MAXP=8;
$('sellPrice').insertAdjacentHTML('afterend','<label style="display:flex;gap:8px;align-items:center;margin-bottom:12px"><input type="checkbox" id="sellNeg" style="width:auto;margin:0"> Price is negotiable</label>');
$('sellState').insertAdjacentHTML('afterend','<label>City / area</label><input type="text" id="sellCity" placeholder="e.g. Owerri, Ikeja, Onitsha">');
const si=$('sellImage');si.multiple=true;
if(si.previousElementSibling)si.previousElementSibling.textContent='Photos (at least 2, up to 8)';
function shrink(file){return new Promise(res=>{
 const img=new Image(),u=URL.createObjectURL(file);
 img.onload=()=>{const r=Math.min(1,1280/Math.max(img.width,img.height));
  const c=document.createElement('canvas');c.width=Math.round(img.width*r);c.height=Math.round(img.height*r);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
  c.toBlob(b=>res(b||file),'image/jpeg',0.8);};
 img.onerror=()=>{URL.revokeObjectURL(u);res(file);};
 img.src=u;});}
window.submitListing=async function(){
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){alert('Please log in first.');return;}
 const err=$('sellError'),ok=$('sellSuccess');err.style.display='none';ok.style.display='none';
 const title=$('sellTitle').value.trim(),priceRaw=$('sellPrice').value.trim();
 const price=parseFloat(priceRaw.replace(/[^0-9.]/g,''));
 if(!title||!priceRaw||isNaN(price)){err.textContent='Add a title and a valid price.';err.style.display='block';return;}
 const files=Array.from(si.files||[]).slice(0,MAXP);
 const btn=$('sellSubmitBtn');btn.disabled=true;btn.textContent='Posting...';
 const fail=m=>{err.textContent=m;err.style.display='block';btn.disabled=false;btn.textContent='Post listing';};
 if(SUBCATS[$('sellCategory').value]&&!$('sellSub').value)return fail('Choose the type of '+(CATEGORY_LABELS[$('sellCategory').value]||'item')+' you are listing.');
 const images=[];
 for(let i=0;i<files.length;i++){
  btn.textContent='Uploading photo '+(i+1)+' of '+files.length+'...';
  const blob=await shrink(files[i]);
  const path=session.user.id+'/'+Date.now()+'-'+i+'.jpg';
  const{error:ue}=await supabaseClient.storage.from('listing-images').upload(path,blob,{contentType:'image/jpeg'});
  if(ue)return fail('Image upload failed: '+ue.message);
  images.push(supabaseClient.storage.from('listing-images').getPublicUrl(path).data.publicUrl);
 }
 btn.textContent='Posting...';
 const row={seller_id:session.user.id,title,description:$('sellDesc').value.trim(),price,category_id:$('sellCategory').value,state:$('sellState').value,city:(window.bqCanonCity?window.bqCanonCity($('sellState').value,$('sellCity').value):$('sellCity').value.trim())||null,negotiable:$('sellNeg').checked,condition:$('sellCondition').value,image_url:images[0]||null,images,subcategory:SUBCATS[$('sellCategory').value]?($('sellSub').value||null):null,details:(window.getListingDetails?window.getListingDetails():{})};
 let{error}=await supabaseClient.from('listings').insert(row);
 if(error&&/condition/i.test(error.message)){delete row.condition;({error}=await supabaseClient.from('listings').insert(row));}
 if(error&&/subcategory/i.test(error.message)){delete row.subcategory;({error}=await supabaseClient.from('listings').insert(row));}
 if(error&&/details/i.test(error.message)){delete row.details;({error}=await supabaseClient.from('listings').insert(row));}
 if(error)return fail(error.message);
 btn.disabled=false;btn.textContent='Post listing';ok.textContent='Listing posted!';ok.style.display='block';
 ['sellTitle','sellPrice','sellDesc','sellCity'].forEach(id=>$(id).value='');$('sellNeg').checked=false;si.value='';
 loadListings();setTimeout(closeSell,1200);
};
function ago(d){const s=(Date.now()-new Date(d))/1000;if(!(s>=0))return '';if(s<3600)return Math.max(1,Math.round(s/60))+' min ago';if(s<86400)return Math.round(s/3600)+' hr ago';const n=Math.round(s/86400);return n<30?n+' day'+(n>1?'s':'')+' ago':new Date(d).toLocaleDateString();}
const openDetailCore=async function(l){
 currentDetailListing=l;
 const{data:{session}}=await supabaseClient.auth.getSession();
 const own=session&&session.user.id===l.seller_id;
 let rawImgs=l.images;if(typeof rawImgs==='string'){try{rawImgs=JSON.parse(rawImgs);}catch(e){rawImgs=rawImgs?[rawImgs]:[];}}
 const imgs=Array.isArray(rawImgs)&&rawImgs.length?rawImgs.filter(Boolean):(l.image_url?[l.image_url]:[]);
 const sim=currentListings.filter(x=>x.id!==l.id&&x.category_id===l.category_id).slice(0,6);
 const where=l.city?l.state+', '+l.city:l.state;
 $('detailContent').innerHTML=
 '<div class="detail-image">'+(imgs.length?'<img id="dMainImg" src="'+esc(imgs[0])+'" alt="">':(CATEGORY_ICONS[l.category_id]||'🛍️'))+'<button class="fav-btn detail-fav-btn" id="detailFavBtn">'+(currentFavorites.has(l.id)?'♥':'♡')+'</button></div>'+
 (imgs.length>1?'<div class="bq-thumbs">'+imgs.map((u,i)=>'<img src="'+esc(u)+'" data-i="'+i+'" class="'+(i?'':'on')+'">').join('')+'</div>':'')+
 '<h3>'+esc(l.title)+'</h3>'+
 '<p class="price" style="font-size:18px;margin:6px 0 6px">₦'+Number(l.price).toLocaleString()+(l.negotiable?'<span class="bq-neg">Negotiable</span>':'')+'</p>'+
 '<p class="bq-meta">👁 <span id="dViews">'+(l.views||0)+'</span> views · Posted '+ago(l.created_at)+'</p>'+
 '<span class="detail-tag">📍 '+esc(where)+'</span><span class="detail-tag">'+esc(CATEGORY_LABELS[l.category_id]||l.category_id)+'</span>'+(subLabel(l)?'<span class="detail-tag">'+esc(subLabel(l))+'</span>':'')+(l.condition?'<span class="detail-tag">'+(l.condition==='new'?'New':'Used')+'</span>':'')+
 ((l.details&&typeof l.details==='object')?Object.keys(l.details).map(k=>{const v=l.details[k];if(!v)return '';const nl=['brand','storage','make','model'].includes(k)?'':(k.charAt(0).toUpperCase()+k.slice(1)+': ');return '<span class="detail-tag">'+nl+esc(v)+'</span>';}).join(''):'')+
 (l.status&&l.status!=='active'?'<p style="color:#c0392b !important;font-weight:bold;margin:8px 0">This listing is '+esc(l.status)+'.</p>':'')+
 '<p class="detail-desc" style="white-space:pre-wrap">'+esc(l.description||'No description provided.')+'</p>'+
 '<p class="bq-meta">Seller: <b id="dSeller">...</b></p>'+
 (own?'<button class="button" id="dManage">Manage this listing</button>':'<button class="button" id="contactSellerBtn" onclick="contactSeller()">Contact seller</button><button class="button" id="dShare" style="background:#0277bd;margin-top:8px">Share</button><button class="report-btn button" onclick="openReport(currentDetailListing.id, currentDetailListing.seller_id)">🚩 Report this listing</button>')+
 (own?'<button class="button" id="dShare" style="background:#0277bd;margin-top:8px">Share</button>':'')+
 (sim.length?'<h4 class="bq-simh">Similar listings</h4><div class="bq-sim">'+sim.map(x=>'<div data-id="'+x.id+'">'+(x.image_url?'<img src="'+esc(x.image_url)+'" alt="">':'<img alt="" style="background:#eee">')+'<span>'+esc(x.title)+'</span><b>₦'+Number(x.price).toLocaleString()+'</b></div>').join('')+'</div>':'');
 $('detailFavBtn').onclick=()=>toggleFavorite(l.id,$('detailFavBtn'));
 document.querySelectorAll('.bq-thumbs img').forEach(t=>t.onclick=()=>{$('dMainImg').src=t.src;document.querySelectorAll('.bq-thumbs img').forEach(x=>x.classList.toggle('on',x===t));});
 $('dShare').onclick=async()=>{const url=location.origin+location.pathname+'?l='+l.id;try{if(navigator.share){await navigator.share({title:l.title,text:l.title+' - '+(Number(l.price)>0?'₦'+Number(l.price).toLocaleString():'Contact for price')+' on BuyQora',url});}else{await navigator.clipboard.writeText(url);alert('Link copied!');}}catch(e){}};
 if($('dManage'))$('dManage').onclick=()=>{closeDetail();openMine();};
 document.querySelectorAll('.bq-sim div').forEach(d=>d.onclick=()=>{const x=currentListings.find(z=>String(z.id)===d.dataset.id);if(x)openDetail(x);});
 $('detailOverlay').classList.add('show');
 getProfileName(l.seller_id).then(n=>{const s=$('dSeller');if(s)s.textContent=n;});
 if(!own){try{const k='bqv'+l.id;if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,'1');supabaseClient.rpc('increment_listing_views',{p_id:String(l.id)}).then(r=>{if(!r.error){l.views=(l.views||0)+1;const v=$('dViews');if(v)v.textContent=l.views;}});}}catch(e){}}
};
window.openDetail=async function(l){
 try{await openDetailCore(l);}
 catch(e){
  try{$('detailOverlay').classList.remove('show');}catch(x){}
  alert('Could not open this listing. Error: '+(e&&e.message?e.message:e)+'. Please screenshot this message and send it to support.');
 }
};
const f2=document.createElement('div');f2.className='bq-filter2';
f2.innerHTML='<input id="bqMin" type="number" inputmode="numeric" placeholder="Min ₦"><input id="bqMax" type="number" inputmode="numeric" placeholder="Max ₦"><input id="bqCity" type="text" placeholder="City">';
document.querySelector('.bq-filter').insertAdjacentElement('afterend',f2);
const baseRender=window.renderListings;
window.renderListings=function(){
 const lo=parseFloat($('bqMin').value),hi=parseFloat($('bqMax').value),cq=$('bqCity').value.trim().toLowerCase();
 const all=currentListings;
 if(lo>0||hi>0||cq){currentListings=all.filter(l=>((!(lo>0)&&!(hi>0))||Number(l.price)>0)&&(!(lo>0)||Number(l.price)>=lo)&&(!(hi>0)||Number(l.price)<=hi)&&(!cq||(l.city||'').toLowerCase().includes(cq)));}
 try{baseRender();}finally{currentListings=all;}
};
['bqMin','bqMax','bqCity'].forEach(id=>$(id).addEventListener('input',()=>renderListings()));
$('bqNav').addEventListener('click',e=>{if(e.target.closest('[data-n="home"]')){['bqMin','bqMax','bqCity'].forEach(id=>$(id).value='');renderListings();}});
const p=new URLSearchParams(location.search).get('l');
if(p){let n=0;const t=setInterval(()=>{const x=currentListings.find(z=>String(z.id)===p);if(x){clearInterval(t);openDetail(x);}else if(++n>20)clearInterval(t);},500);}
})();
(function(){
const $=id=>document.getElementById(id);
const MAX=1000000000;
function bad(raw){
 const n=parseFloat(String(raw).replace(/[^0-9.]/g,''));
 if(String(raw).trim()==='0')return '';
 if(isNaN(n)||n<=0)return 'Enter a price greater than zero.';
 if(n>MAX)return 'Price is too high. The maximum is ₦1,000,000,000. Check for extra digits.';
 return '';
}
const orig=window.submitListing;
window.submitListing=function(){
 const m=bad($('sellPrice').value);
 if(m){const e=$('sellError');e.textContent=m;e.style.display='block';$('sellSuccess').style.display='none';return;}
 return orig.apply(this,arguments);
};
const es=$('editSave'),oe=es.onclick;
es.onclick=function(){
 const m=bad($('editPrice').value);
 if(m){const e=$('editError');e.textContent=m;e.style.display='block';return;}
 return oe.apply(this,arguments);
};
})();
(function(){
const $=id=>document.getElementById(id);
document.querySelector('#authOverlay .switch').insertAdjacentHTML('afterend','<p class="switch" id="bqForgotWrap"><a id="bqForgot">Forgot password?</a></p>');
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="resetOverlay"><div class="modal" style="color:#222"><h3>Set a new password</h3><p class="error" id="resetError"></p><p class="success" id="resetSuccess"></p><input type="password" id="resetPw1" placeholder="New password (6+ characters)"><input type="password" id="resetPw2" placeholder="Repeat new password"><button class="button" id="resetSave">Save new password</button></div></div>');
const oldUI=window.updateAuthUI;
window.updateAuthUI=function(){oldUI.apply(this,arguments);$('bqForgotWrap').style.display=(authMode==='login')?'block':'none';};
window.updateAuthUI();
$('bqForgot').onclick=async()=>{
 const err=$('authError');err.style.display='none';
 const email=$('authEmail').value.trim();
 if(!email){err.textContent='Type your email in the box above first, then tap Forgot password.';err.style.display='block';return;}
 const{error}=await supabaseClient.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
 if(error){err.textContent=error.message;err.style.display='block';return;}
 alert('Done! We sent a password reset link to '+email+'. Open your email and tap the link.');
};
function showReset(){$('resetError').style.display='none';$('resetSuccess').style.display='none';$('resetOverlay').classList.add('show');}
supabaseClient.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY'){closeAuth();showReset();}});
if(location.hash.indexOf('type=recovery')>-1){closeAuth();showReset();}
$('resetSave').onclick=async()=>{
 const e=$('resetError'),s=$('resetSuccess');e.style.display='none';s.style.display='none';
 const a=$('resetPw1').value,b=$('resetPw2').value;
 if(a.length<6){e.textContent='Password must be at least 6 characters.';e.style.display='block';return;}
 if(a!==b){e.textContent='The two passwords do not match.';e.style.display='block';return;}
 const{error}=await supabaseClient.auth.updateUser({password:a});
 if(error){e.textContent=error.message;e.style.display='block';return;}
 s.textContent='Password changed! You are now logged in.';s.style.display='block';
 history.replaceState(null,'',location.pathname);
 setTimeout(()=>{$('resetOverlay').classList.remove('show');refreshAccountBar();},1500);
};
})();
(function(){
const SUPPORT_EMAIL='support.buyqora@gmail.com';
const $=id=>document.getElementById(id);
const PAGES={
terms:['Terms of Use',`<p><i>Last updated: October 2026</i></p>
<h4>1. About BuyQora</h4><p>BuyQora is an online marketplace where people in Nigeria post items and services and contact each other. BuyQora is only a platform. We are not the buyer or the seller, and we do not handle payments between buyers and sellers, delivery or returns. Fees for BuyQora's own services (extra listings, promotions and business verification) are explained in the Advertising Terms.</p>
<h4>2. Your account</h4><p>You must be 18 or older. Give correct details and keep your password safe. You are responsible for everything done with your account.</p>
<h4>3. Posting listings</h4><p>Only post items you own or are allowed to sell. Use an honest title, price, photos and description. Mark an item as sold or remove it when it is gone.</p>
<h4>4. Not allowed</h4><p>Illegal items, weapons, drugs, stolen goods, fake or counterfeit goods, adult content, fake listings, scams, spam, harassment, impersonation, and sharing other people's private details.</p>
<h4>5. Staying safe</h4><p>Meet in a public place, inspect the item before you pay, and never send money in advance to someone you do not know. BuyQora will never ask for your password or any code sent to your email. BuyQora is not responsible for deals between users.</p>
<h4>6. Reports and enforcement</h4><p>You can report any listing or user inside the app. We may remove listings and suspend or ban accounts that break these rules, with or without notice.</p>
<h4>7. Your content</h4><p>You keep ownership of your photos and text. You allow BuyQora to show them in the app so your listing can be seen.</p>
<h4>8. Liability</h4><p>BuyQora is provided as it is. To the extent the law allows, we are not liable for losses from deals between users.</p>
<h4>9. Changes</h4><p>We may update these terms. Using BuyQora after an update means you accept it.</p>
<h4>10. Contact</h4><p>Questions? Email ${SUPPORT_EMAIL}.</p>`],
privacy:['Privacy Policy',`<p><i>Last updated: October 2026</i></p>
<h4>What we collect</h4><p>Your name, email, phone number and state; the listings, photos and descriptions you post; your messages to other users; your favorites; and reports you make.</p>
<h4>How we use it</h4><p>To run your account, show your listings, let buyers and sellers message each other, send account emails such as sign-up confirmation and password reset, keep the marketplace safe, and handle reports.</p>
<h4>What other people can see</h4><p>Your name, your listings and photos, and your listing city and state are visible to other users. Your email is not shown publicly. Messages are visible only to the people in that conversation and to our admins when a report needs review.</p>
<h4>Who we share data with</h4><p>We do not sell your data. We use trusted services to run BuyQora, including Supabase for hosting data and photos and Brevo for sending emails. They only handle data to provide those services.</p>
<h4>Keeping your data</h4><p>We keep your data while your account is active. You can ask us to delete your account and data at any time by emailing ${SUPPORT_EMAIL}.</p>
<h4>Security</h4><p>We take reasonable steps to protect your data, but no online service is completely secure. Choose a strong password and never share it.</p>
<h4>Children</h4><p>BuyQora is for people aged 18 and over.</p>
<h4>Changes and contact</h4><p>We may update this policy. For any question, email ${SUPPORT_EMAIL}.</p>`],
contact:['Contact Us',`<p><b>BuyQora</b> &middot; <i>Buy. Sell. Discover. Promote. Grow.</i></p>
<p>Need help? Email our support team and we will reply by email.</p>
<p style="margin:14px 0 6px"><b>Support email:</b><br><a href="mailto:${SUPPORT_EMAIL}?subject=BuyQora%20Customer%20Support" style="color:#0b6b3a;font-size:17px;font-weight:bold;word-break:break-all">${SUPPORT_EMAIL}</a></p>
<p style="margin:12px 0 18px"><a href="mailto:${SUPPORT_EMAIL}?subject=BuyQora%20Customer%20Support" style="display:block;text-align:center;background:#0b6b3a;color:#fff;text-decoration:none;font-weight:bold;font-size:16px;padding:14px;border-radius:12px">&#9993; Email Support</a></p>
<h4>You can contact us about</h4>
<ul style="padding-left:20px;margin:0 0 12px">
<li><b>Account and login</b> &ndash; trouble signing in or changing account details.</li>
<li><b>Buyers and sellers</b> &ndash; questions about buying, selling or a seller page.</li>
<li><b>Listing problems</b> &ndash; a listing that will not post, edit or show correctly.</li>
<li><b>Payments and transactions</b> &ndash; questions about a BuyQora fee, receipt or promotion payment.</li>
<li><b>Suspicious listings or users</b> &ndash; tell us about scams or bad behaviour.</li>
</ul>
<p>Please include the email you use on BuyQora and a short description. For a scam report, include the listing title and the seller name.</p>
<p>To report a listing or user quickly, open the listing or chat and tap the <b>Report</b> button.</p>
<p style="color:#666;font-size:13px">Support is by email only. BuyQora does not have live chat or a ticket system yet. Never share your password with anyone.</p>`]
};
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="legalOverlay"><div class="modal" style="color:#222;max-width:600px"><span class="close" id="legalClose">✕</span><h3 id="legalTitle"></h3><div id="legalBody" style="font-size:14px;line-height:1.6"></div></div></div>');
function openLegal(k){
 $('legalTitle').textContent=PAGES[k][0];
 $('legalBody').innerHTML=PAGES[k][1];
 $('legalBody').querySelectorAll('h4').forEach(h=>{h.style.margin='14px 0 4px';});
 $('legalOverlay').classList.add('show');
}
$('legalClose').onclick=()=>$('legalOverlay').classList.remove('show');
const f=document.querySelector('footer');
if(f){
 f.style.paddingBottom='100px';
 f.insertAdjacentHTML('afterbegin','<p id="legalLinks" style="margin-bottom:12px"><a data-l="terms" style="color:#ff6b00;cursor:pointer">Terms</a> &nbsp;·&nbsp; <a data-l="privacy" style="color:#ff6b00;cursor:pointer">Privacy</a> &nbsp;·&nbsp; <a data-l="contact" style="color:#ff6b00;cursor:pointer">Contact Us</a></p>');
 $('legalLinks').onclick=e=>{const a=e.target.closest('[data-l]');if(a)openLegal(a.dataset.l);};
}
})();
(function(){
const links=document.getElementById('legalLinks');
const p=document.getElementById('products');
if(!links||!p)return;
const box=document.createElement('div');
box.style.cssText='text-align:center;padding:24px 16px 110px;font-size:14px;color:#aaa';
links.style.marginBottom='8px';
box.appendChild(links);
box.insertAdjacentHTML('beforeend','<p style="font-size:12px">© 2026 BuyQora</p>');
p.insertAdjacentElement('afterend',box);
})();
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="blockOverlay"><div class="modal" style="color:#222"><span class="close" id="blockClose">✕</span><h3>Blocked users</h3><div id="blockList"></div></div></div>');
$('blockClose').onclick=()=>$('blockOverlay').classList.remove('show');
const rep=document.querySelector('#chatOverlay button[onclick="reportCurrentChatUser()"]');
if(rep){
 rep.insertAdjacentHTML('beforebegin','<button id="chatBlockBtn" style="background:none;border:none;color:#c0392b;font-size:12.5px;cursor:pointer;float:right;margin:2px 0 0 12px">🚫 Block</button>');
 $('chatBlockBtn').onclick=async()=>{
  if(!currentChat)return;
  const{data:{session}}=await supabaseClient.auth.getSession();
  if(!session)return;
  if(!confirm('Block this user? You will not be able to message each other. You can unblock them later in Profile.'))return;
  const{error}=await supabaseClient.from('blocks').insert({blocker_id:session.user.id,blocked_id:currentChat.otherUserId});
  if(error&&error.code!=='23505'){alert('Could not block: '+error.message);return;}
  alert('User blocked.');
  closeChat();
 };
}
async function openBlocked(){
 const box=$('blockList');
 box.innerHTML='<p style="color:#999">Loading...</p>';
 $('blockOverlay').classList.add('show');
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){box.innerHTML='<p>Please log in.</p>';return;}
 const{data,error}=await supabaseClient.from('blocks').select('id,blocked_id').eq('blocker_id',session.user.id).order('created_at',{ascending:false});
 if(error){box.innerHTML='<p style="color:#c0392b">'+esc(error.message)+'</p>';return;}
 if(!data.length){box.innerHTML='<p style="color:#999">You have not blocked anyone.</p>';return;}
 for(const b of data){b.name=await getProfileName(b.blocked_id);}
 box.innerHTML=data.map(b=>'<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #eee"><span style="font-weight:bold">'+esc(b.name)+'</span><button data-id="'+b.id+'" style="background:#555;color:#fff;border:0;border-radius:6px;padding:7px 12px;font-size:12px;font-weight:bold">Unblock</button></div>').join('');
}
$('blockList').onclick=async e=>{
 const b=e.target.closest('button[data-id]');
 if(!b)return;
 b.disabled=true;
 const{error}=await supabaseClient.from('blocks').delete().eq('id',b.dataset.id);
 if(error){alert('Could not unblock: '+error.message);b.disabled=false;return;}
 openBlocked();
};
const lo=$('bqLogout');
if(lo){
 lo.insertAdjacentHTML('beforebegin','<button class="button" id="bqBlocked" style="background:#555;margin-top:10px">Blocked users</button>');
 $('bqBlocked').onclick=()=>{closeProfile();openBlocked();};
}
})();
(function(){
const s=document.createElement('style');
s.textContent='.modal{color:#222 !important} #inboxList .inbox-row>div:first-child{color:#222 !important}';
document.head.appendChild(s);
})();
(function(){
const $=id=>document.getElementById(id);
const st=document.createElement('style');
st.textContent='.detail-image{height:300px !important} #dMainImg{cursor:zoom-in} #bqViewer button{position:absolute;background:rgba(255,255,255,.2);color:#fff;border:0;border-radius:999px;width:46px;height:46px;font-size:26px;line-height:1;cursor:pointer;z-index:2} #bqVClose{top:16px;right:16px} #bqVPrev{left:10px;top:50%;transform:translateY(-50%)} #bqVNext{right:10px;top:50%;transform:translateY(-50%)}';
document.head.appendChild(st);
document.body.insertAdjacentHTML('beforeend','<div id="bqViewer" style="display:none;position:fixed;inset:0;background:#000;z-index:300;align-items:center;justify-content:center"><button id="bqVClose">✕</button><button id="bqVPrev">‹</button><img id="bqVImg" alt="" style="max-width:100%;max-height:100%;object-fit:contain"><button id="bqVNext">›</button><div id="bqVCount" style="position:absolute;bottom:22px;left:0;right:0;text-align:center;color:#fff;font-size:14px"></div></div>');
let list=[],idx=0;
function show(i){
 if(!list.length)return;
 idx=(i+list.length)%list.length;
 $('bqVImg').src=list[idx];
 $('bqVCount').textContent=list.length>1?(idx+1)+'/'+list.length:'';
 const m=list.length>1?'block':'none';
 $('bqVPrev').style.display=m;
 $('bqVNext').style.display=m;
}
function openV(){
 const l=currentDetailListing;
 if(!l)return;
 list=l.images&&l.images.length?l.images:(l.image_url?[l.image_url]:[]);
 if(!list.length)return;
 const cur=$('dMainImg')?$('dMainImg').src:'';
 let i=list.findIndex(u=>new URL(u,location.href).href===cur);
 if(i<0)i=0;
 $('bqViewer').style.display='flex';
 show(i);
}
function closeV(){$('bqViewer').style.display='none';}window.bqVShow=show;window.bqVList=()=>list;window.bqVIdx=()=>idx;
$('bqVClose').onclick=closeV;
$('bqVPrev').onclick=()=>show(idx-1);
$('bqVNext').onclick=()=>show(idx+1);
let sx=0;
$('bqViewer').addEventListener('touchstart',e=>{sx=e.touches[0].clientX;},{passive:true});
$('bqViewer').addEventListener('touchend',e=>{
 const dx=e.changedTouches[0].clientX-sx;
 if(Math.abs(dx)>60&&list.length>1)show(idx+(dx<0?1:-1));
},{passive:true});
$('detailContent').addEventListener('click',e=>{
 if(e.target.id==='dMainImg')openV();
});
new MutationObserver(()=>{
 const box=document.querySelector('#detailContent .detail-image');
 if(box&&!$('bqHint')&&$('dMainImg')){
  box.insertAdjacentHTML('afterend','<p id="bqHint" style="font-size:12px;color:#999;margin:-6px 0 8px;text-align:center">🔍 Tap the photo to view it full size</p>');
 }
}).observe($('detailContent'),{childList:true});
})();
(function(){
const $=id=>document.getElementById(id);
const sel=$('profileState');
if(!sel)return;
sel.insertAdjacentHTML('afterend','<label>Account type</label><select id="profileType"><option value="personal">Personal seller</option><option value="business">Business</option></select><div id="profileBizBox" style="display:none"><label>Business name</label><input type="text" id="profileBizName" placeholder="e.g. Ada Fashion Store"><label>About your business</label><textarea id="profileBizDesc" placeholder="What you sell, where you are, opening hours"></textarea><label>Logo or profile photo</label><div style="display:flex;align-items:center;gap:12px;margin-bottom:12px"><img id="profileLogoPrev" alt="" style="width:56px;height:56px;border-radius:50%;object-fit:cover;background:#eee;display:none"><input type="file" id="profileLogo" accept="image/*" style="margin-bottom:0;flex:1;min-width:0"></div><p id="profileVerifyLine" style="font-size:13px;margin-bottom:10px"></p><button class="button" id="profileVerifyBtn" style="background:#0277bd;margin-bottom:12px;display:none">Request verification</button></div><label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="profileShowPhone" style="width:auto;margin:0"> Show my phone number on my seller page</label><div style="height:12px"></div>');
let curStatus='none';
function toggle(){$('profileBizBox').style.display=$('profileType').value==='business'?'block':'none';}
$('profileType').onchange=toggle;
function verifyUI(){
 const map={none:'Not verified yet',pending:'⏳ Verification requested. We will review it soon.',verified:'✅ Verified business',rejected:'Verification was not approved. Update your details and request again.'};
 $('profileVerifyLine').textContent='Status: '+(map[curStatus]||map.none);
 $('profileVerifyBtn').style.display=(curStatus==='none'||curStatus==='rejected')?'block':'none';
}
function shrink(file){return new Promise(res=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const r=Math.min(1,512/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*r);c.height=Math.round(img.height*r);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>res(b||file),'image/jpeg',0.85);};img.onerror=()=>{URL.revokeObjectURL(u);res(file);};img.src=u;});}
$('profileLogo').onchange=()=>{const f=$('profileLogo').files[0];if(f){$('profileLogoPrev').src=URL.createObjectURL(f);$('profileLogoPrev').style.display='block';}};
const origOpen=window.openProfile;
window.openProfile=async function(){
 await origOpen.apply(this,arguments);
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session)return;
 const{data:p}=await supabaseClient.from('profiles').select('account_type,business_name,business_description,logo_url,show_phone,verification_status').eq('id',session.user.id).single();
 if(!p)return;
 $('profileType').value=p.account_type||'personal';
 $('profileBizName').value=p.business_name||'';
 $('profileBizDesc').value=p.business_description||'';
 $('profileShowPhone').checked=!!p.show_phone;
 $('profileLogo').value='';
 if(p.logo_url){$('profileLogoPrev').src=p.logo_url;$('profileLogoPrev').style.display='block';}else{$('profileLogoPrev').style.display='none';}
 curStatus=p.verification_status||'none';
 toggle();verifyUI();
};
const origSave=window.saveProfile;
window.saveProfile=async function(){
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session)return;
 if(!$('profileName').value.trim())return origSave.apply(this,arguments);
 const err=$('profileError');
 err.style.display='none';
 const type=$('profileType').value;
 const biz=$('profileBizName').value.trim();
 if(type==='business'&&!biz){err.textContent='Enter your business name.';err.style.display='block';return;}
 const upd={account_type:type,business_name:biz||null,business_description:$('profileBizDesc').value.trim()||null,show_phone:$('profileShowPhone').checked};
 const f=$('profileLogo').files[0];
 if(f){
  const blob=await shrink(f);
  const path=session.user.id+'/logo-'+Date.now()+'.jpg';
  const{error:ue}=await supabaseClient.storage.from('business-logos').upload(path,blob,{contentType:'image/jpeg'});
  if(ue){err.textContent='Logo upload failed: '+ue.message;err.style.display='block';return;}
  upd.logo_url=supabaseClient.storage.from('business-logos').getPublicUrl(path).data.publicUrl;
 }
 const{error}=await supabaseClient.from('profiles').update(upd).eq('id',session.user.id);
 if(error){err.textContent=error.message;err.style.display='block';return;}
 return origSave.apply(this,arguments);
};
$('profileVerifyBtn').onclick=async()=>{
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session)return;
 const{data:p}=await supabaseClient.from('profiles').select('business_name,account_type').eq('id',session.user.id).single();
 if(!p||p.account_type!=='business'||!p.business_name){alert('Save your business details first (account type Business and a business name), then request verification.');return;}
 if(!confirm('Request verification for '+p.business_name+'? Our team will review your business.'))return;
 const{error}=await supabaseClient.from('profiles').update({verification_status:'pending'}).eq('id',session.user.id);
 if(error){alert('Could not send request: '+error.message);return;}
 curStatus='pending';verifyUI();
 alert('Verification requested. We will review it.');
};
})();
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="verOverlay"><div class="modal" style="color:#222;max-width:650px"><span class="close" id="verClose">✕</span><h3>Verification requests</h3><div class="filter-row" id="verTabs" style="justify-content:flex-start"><div class="filter-chip active" data-s="pending">Pending</div><div class="filter-chip" data-s="verified">Verified</div><div class="filter-chip" data-s="rejected">Rejected</div></div><div id="verList"></div></div></div>');
let tab='pending',rows=[];
$('verClose').onclick=()=>$('verOverlay').classList.remove('show');
function btn(a,id,t,c){return '<button data-a="'+a+'" data-id="'+id+'" style="background:'+c+';color:#fff;border:0;border-radius:6px;padding:7px 12px;font-size:12px;font-weight:bold;margin-right:6px">'+t+'</button>';}
async function load(){
 const box=$('verList');
 box.innerHTML='<p style="color:#999">Loading...</p>';
 const{data,error}=await supabaseClient.from('profiles').select('id,full_name,state,business_name,business_description,logo_url,verification_status').eq('verification_status',tab).order('full_name');
 if(error){box.innerHTML='<p style="color:#c0392b">'+esc(error.message)+'</p>';return;}
 rows=data||[];
 if(!rows.length){box.innerHTML='<p style="color:#999">None in this list.</p>';return;}
 try{const q=await supabaseClient.rpc('get_phones',{p_ids:rows.map(r=>r.id)});if(!q.error&&q.data){const pm={};q.data.forEach(x=>{pm[x.id]=x.phone;});rows.forEach(r=>{r.phone=pm[r.id]||'';});}else{const o=await supabaseClient.from('profiles').select('id,phone').in('id',rows.map(r=>r.id));(o.data||[]).forEach(x=>{const r=rows.find(y=>y.id===x.id);if(r)r.phone=x.phone;});}}catch(e){}
 box.innerHTML=rows.map(p=>{
  let b='';
  if(tab==='pending')b=btn('approve',p.id,'Approve','#2e7d32')+btn('reject',p.id,'Reject','#c0392b');
  else if(tab==='verified')b=btn('revoke',p.id,'Revoke','#777');
  else b=btn('approve',p.id,'Approve','#2e7d32');
  return '<div style="display:flex;gap:12px;padding:14px 0;border-bottom:1px solid #eee"><div style="width:56px;height:56px;flex:0 0 56px;border-radius:50%;background:#eee;overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:24px">'+(p.logo_url?'<img src="'+esc(p.logo_url)+'" style="width:100%;height:100%;object-fit:cover">':'🏪')+'</div><div style="flex:1;min-width:0"><div style="font-weight:bold;font-size:15px">'+esc(p.business_name||'(no business name)')+'</div><div style="color:#666;font-size:13px;margin:2px 0">Owner: '+esc(p.full_name||'')+' · '+esc(p.state||'')+(p.phone?' · '+esc(p.phone):'')+'</div><div style="font-size:13px;margin-bottom:8px">'+esc(p.business_description||'No description')+'</div>'+b+'</div></div>';
 }).join('');
}
$('verTabs').onclick=e=>{
 const c=e.target.closest('.filter-chip');
 if(!c)return;
 tab=c.dataset.s;
 document.querySelectorAll('#verTabs .filter-chip').forEach(x=>x.classList.toggle('active',x===c));
 load();
};
$('verList').onclick=async e=>{
 const b=e.target.closest('button[data-a]');
 if(!b)return;
 const a=b.dataset.a,id=b.dataset.id;
 const p=rows.find(r=>r.id===id);
 const name=p?(p.business_name||p.full_name):'this business';
 const cfg={approve:['verified','Approve verification for '+name+'?','Your business is verified','Congratulations! Your business is now verified on BuyQora.'],reject:['rejected','Reject verification for '+name+'?','Verification not approved','We could not verify your business yet. Update your business details and request again.'],revoke:['none','Remove verification from '+name+'?','Verification removed','Your verified status was removed. Contact support if you have questions.']}[a];
 if(!cfg||!confirm(cfg[1]))return;
 b.disabled=true;
 const upd={verification_status:cfg[0],verified_at:a==='approve'?new Date().toISOString():null};
 const{error}=await supabaseClient.from('profiles').update(upd).eq('id',id);
 if(error){alert('Could not update: '+error.message);b.disabled=false;return;}
 try{await supabaseClient.from('notifications').insert({user_id:id,title:cfg[2],message:cfg[3]});}catch(x){}
 load();
};
const ao=document.querySelector('#adminOverlay .modal h3');
if(ao){
 ao.insertAdjacentHTML('afterend','<button class="button" id="bqVerBtn" style="margin-bottom:12px;background:#0277bd">✅ Verification requests</button>');
 $('bqVerBtn').onclick=()=>{$('verOverlay').classList.add('show');load();};
}
})();
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString();
async function getSettings(){
 const{data}=await supabaseClient.from('app_settings').select('key,value');
 const o={};(data||[]).forEach(r=>{o[r.key]=r.value;});return o;
}
async function setKey(k,v){
 const{data,error}=await supabaseClient.from('app_settings').update({value:String(v),updated_at:new Date().toISOString()}).eq('key',k).select();
 if(error)return error;
 if(!data||!data.length){const r=await supabaseClient.from('app_settings').insert({key:k,value:String(v)});return r.error;}
 return null;
}

/* ---------- SELLER: payment step ---------- */
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="payOverlay"><div class="modal" style="color:#222"><span class="close" id="payClose">✕</span><h3>Verification payment</h3><p class="error" id="payError"></p><div id="payInfo" style="font-size:14px;line-height:1.6;margin-bottom:12px"></div><label>Payment reference</label><input type="text" id="payRef" placeholder="Sender name or transaction ID"><button class="button" id="paySubmit">I have paid, submit request</button></div></div>');
$('payClose').onclick=()=>$('payOverlay').classList.remove('show');
let pay={price:0,months:'12',instr:''};
$('profileVerifyBtn').onclick=async()=>{
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session)return;
 const{data:p}=await supabaseClient.from('profiles').select('business_name,account_type').eq('id',session.user.id).single();
 if(!p||p.account_type!=='business'||!p.business_name){alert('Save your business details first (account type Business and a business name), then request verification.');return;}
 const s=await getSettings();
 pay={price:parseFloat(s.verification_price)||0,months:s.verification_months||'12',instr:(s.payment_instructions||'').trim()};
 if(pay.price<=0){
  if(!confirm('Request verification for '+p.business_name+'? Our team will review your business.'))return;
  const{error}=await supabaseClient.from('profiles').update({verification_status:'pending'}).eq('id',session.user.id);
  if(error){alert('Could not send request: '+error.message);return;}
  alert('Verification requested. We will review it.');
  if(window.openProfile)window.openProfile();
  return;
 }
 $('payError').style.display='none';
 $('payInfo').innerHTML='<p><b>Price:</b> '+naira(pay.price)+' for '+esc(pay.months)+' months</p><p style="margin-top:8px"><b>Pay by bank transfer to:</b></p><p style="white-space:pre-wrap;background:#f7f7f7;border-radius:8px;padding:10px">'+(pay.instr?esc(pay.instr):'Payment details are not set up yet. Please contact support.')+'</p><p style="margin-top:8px;color:#666;font-size:13px">After paying, enter your payment reference below. Verification does not guarantee a risk-free transaction.</p>';
 $('payOverlay').classList.add('show');
};
$('paySubmit').onclick=async()=>{
 const err=$('payError');err.style.display='none';
 const ref=$('payRef').value.trim();
 if(!pay.instr){err.textContent='Payment details are not set up yet. Please contact support.';err.style.display='block';return;}
 if(ref.length<3){err.textContent='Enter your payment reference (sender name or transaction ID).';err.style.display='block';return;}
 const b=$('paySubmit');b.disabled=true;
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){b.disabled=false;return;}
 const{error:pe}=await supabaseClient.from('payments').insert({user_id:session.user.id,purpose:'verification',related_id:session.user.id,amount:pay.price,reference:ref,status:'submitted'});
 if(pe){err.textContent='Could not record payment: '+pe.message;err.style.display='block';b.disabled=false;return;}
 const{error:ue}=await supabaseClient.from('profiles').update({verification_status:'pending'}).eq('id',session.user.id);
 b.disabled=false;
 if(ue){err.textContent='Payment saved, but the request failed: '+ue.message;err.style.display='block';return;}
 $('payOverlay').classList.remove('show');$('payRef').value='';
 alert('Request sent. We will check your payment and review your business.');
 if(window.openProfile)window.openProfile();
};

/* ---------- ADMIN: settings ---------- */
const h=document.querySelector('#verOverlay .modal h3');
if(h){
 h.insertAdjacentHTML('afterend','<details id="verSet" style="margin-bottom:12px"><summary style="cursor:pointer;font-weight:bold;color:#0277bd;padding:6px 0">⚙️ Verification price &amp; payment details</summary><label style="margin-top:8px">Price (₦, 0 = free)</label><input type="number" id="verSetPrice" inputmode="numeric"><label>Verified for (months)</label><input type="number" id="verSetMonths" inputmode="numeric"><label>Payment instructions (bank, account name, account number)</label><textarea id="verSetInstr" placeholder="Bank: ...&#10;Account name: ...&#10;Account number: ..."></textarea><button class="button" id="verSetSave">Save settings</button></details>');
 async function loadSet(){
  const s=await getSettings();
  $('verSetPrice').value=s.verification_price||'0';
  $('verSetMonths').value=s.verification_months||'12';
  $('verSetInstr').value=s.payment_instructions||'';
 }
 const vb=$('bqVerBtn');
 if(vb){const old=vb.onclick;vb.onclick=function(){if(old)old.apply(this,arguments);loadSet();};}
 $('verSetSave').onclick=async()=>{
  const price=parseFloat(String($('verSetPrice').value).replace(/[^0-9.]/g,''));
  const months=parseInt($('verSetMonths').value,10);
  const instr=$('verSetInstr').value.trim();
  if(isNaN(price)||price<0){alert('Enter a valid price (0 for free).');return;}
  if(!(months>0)){alert('Enter the number of months.');return;}
  if(price>0&&!instr&&!confirm('Price is above 0 but payment instructions are empty. Save anyway?'))return;
  const b=$('verSetSave');b.disabled=true;
  for(const[k,v]of[['verification_price',price],['verification_months',months],['payment_instructions',instr]]){
   const er=await setKey(k,v);
   if(er){alert('Could not save: '+er.message);b.disabled=false;return;}
  }
  b.disabled=false;alert('Settings saved.');
 };
}

/* ---------- ADMIN: payment check on each request ---------- */
const list=$('verList');
let busy=false;
async function decorate(){
 if(busy)return;
 const todo=[];
 list.querySelectorAll('button[data-a][data-id]').forEach(b=>{
  const par=b.parentElement;
  if(!par.querySelector('.bqPay')){
   const d=document.createElement('div');
   d.className='bqPay';d.dataset.uid=b.dataset.id;d.dataset.need='1';
   d.style.cssText='background:#f7f7f7;border-radius:8px;padding:8px 10px;font-size:12.5px;margin-bottom:8px';
   d.textContent='Checking payment...';
   par.insertBefore(d,b);todo.push(d);
  }
 });
 if(!todo.length)return;
 busy=true;
 try{
  const s=await getSettings();
  const price=parseFloat(s.verification_price)||0;
  const uids=[...new Set(todo.map(d=>d.dataset.uid))];
  const{data}=await supabaseClient.from('payments').select('id,user_id,amount,reference,status,created_at').eq('purpose','verification').in('user_id',uids).order('created_at',{ascending:false});
  const latest={};(data||[]).forEach(p=>{if(!latest[p.user_id])latest[p.user_id]=p;});
  todo.forEach(d=>{
   const p=latest[d.dataset.uid];
   d.dataset.need=(price>0&&!(p&&p.status==='confirmed'))?'1':'0';
   if(!p){d.innerHTML='💳 No payment submitted'+(price>0?' (required: '+naira(price)+')':'');}
   else{d.innerHTML='💳 '+naira(p.amount)+' · Ref: <b>'+esc(p.reference)+'</b> · '+esc(p.status)+(p.status==='submitted'?' <button data-pay="'+p.id+'" style="background:#2e7d32;color:#fff;border:0;border-radius:6px;padding:5px 10px;font-size:12px;font-weight:bold;margin-left:6px">Payment received</button>':'');}
  });
 }finally{busy=false;}
 decorate();
}
new MutationObserver(()=>decorate()).observe(list,{childList:true,subtree:true});
list.addEventListener('click',async e=>{
 const pb=e.target.closest('button[data-pay]');
 if(pb){
  e.stopImmediatePropagation();
  pb.disabled=true;
  const{data:{session}}=await supabaseClient.auth.getSession();
  const{error}=await supabaseClient.from('payments').update({status:'confirmed',confirmed_by:session.user.id,confirmed_at:new Date().toISOString()}).eq('id',pb.dataset.pay);
  if(error){alert('Could not confirm: '+error.message);pb.disabled=false;return;}
  const d=pb.closest('.bqPay');if(d)d.remove();
  decorate();
  return;
 }
 const ab=e.target.closest('button[data-a="approve"]');
 if(ab){
  const d=ab.parentElement.querySelector('.bqPay');
  if(d&&d.dataset.need==='1'){
   e.stopImmediatePropagation();
   alert('Confirm the payment first: check your bank, then tap "Payment received".');
  }
 }
},true);
})();
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString();
const NAMES={basic:'Basic Boost',featured:'Featured',premium:'Premium',top:'Top Advert',vip:'VIP',diamond:'Diamond',bq_std:'Promoted',bq_prem:'Boost Premium',bq_basic:'Basic',bq_featured:'Featured',bq_premium:'Premium',bq_top:'TOP',bq_topplus:'TOP+',bq_viptop:'VIP TOP',bq_viptopplus:'VIP TOP+',bq_vip2x:'2X VIP TOP+',boost1:'Boost 1',boost2:'Boost 2',boost3:'Boost 3',boost4:'Boost 4'};
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="promoOverlay"><div class="modal" style="color:#222"><span class="close" id="promoClose">✕</span><h3>Promote this listing</h3><p id="promoTitle" style="font-weight:bold;margin-bottom:10px"></p><p class="error" id="promoError"></p><label>Package</label><div id="promoPkgs"></div><label>Duration</label><select id="promoDays"></select><div id="promoTotal" style="font-size:16px;font-weight:bold;color:#ff6b00;margin:4px 0 12px"></div><div id="promoPay" style="font-size:14px;line-height:1.6"></div><label>Payment reference</label><input type="text" id="promoRef" placeholder="Sender name or transaction ID"><button class="button" id="promoSubmit">I have paid, submit promotion</button></div></div>');
$('promoClose').onclick=()=>$('promoOverlay').classList.remove('show');
const st={listing:null,pkgs:[],durs:[],pkg:null,instr:'',vipOk:false,quote:[]};
const QK={bq_std:1,bq_prem:1};
function qList(id){if(!QK[id])return null;const q=Array.isArray(st.quote)?st.quote:[];return q.filter(x=>x&&Number(x.price)>0&&(id==='bq_std'?String(x.kind)==='standard':String(x.kind)!=='standard'));}
function qText(id){const l=qList(id)||[];return l.map(x=>naira(x.price)+' / '+x.days+' days').join('<br>');}
function yearPrice(p){const y=Number(p.price_year);if(y>0)return Math.round(y);const d=yearDur();return Math.round(Number(p.price_7d)*Number(d?d.multiplier:40));}
function isYr(id){return id==='vip'||id==='diamond';}
function yearDur(){return st.durs.find(x=>Number(x.days)===365);}
function fillDays(){
 if(QK[st.pkg]){const ql=qList(st.pkg)||[];$('promoDays').innerHTML=ql.map((x,i)=>'<option value="'+x.days+'"'+(i===0?' selected':'')+'>'+x.days+' days</option>').join('');return;}
 const fp0=st.pkgs.find(x=>x.id===st.pkg);if(fp0&&fp0.fixed_days){$('promoDays').innerHTML='<option value="'+fp0.fixed_days+'" selected>'+fp0.fixed_days+' days</option>';return;}
const y=yearDur();
 if(isYr(st.pkg)&&y){
  $('promoDays').innerHTML='<option value="365" selected>1 year (365 days)</option>';
 }else{
  const list=st.durs.filter(d=>Number(d.days)!==365);
  const use=list.length?list:st.durs;
  $('promoDays').innerHTML=use.map(d=>'<option value="'+d.days+'"'+(d.days===7?' selected':'')+'>'+d.days+' day'+(d.days>1?'s':'')+'</option>').join('');
 }
}

function total(){
 const p=st.pkgs.find(x=>x.id===st.pkg);
 if(QK[st.pkg]){const x=(qList(st.pkg)||[]).find(y=>String(y.days)===$('promoDays').value);return x?Math.round(Number(x.price)):0;}
 if(p&&p.fixed_days)return Math.round(Number(p.price_7d));
const d=st.durs.find(x=>String(x.days)===$('promoDays').value);
 if(!p||!d)return 0;
 if(isYr(p.id)&&Number(d.days)===365)return yearPrice(p);
 return Math.round(Number(p.price_7d)*Number(d.multiplier));
}
function showTotal(){
 const p=st.pkgs.find(x=>x.id===st.pkg);
 if(!p){$('promoTotal').textContent='Choose a package';return;}
 let t='Total: '+naira(total())+' for '+(p.fixed_days||$('promoDays').value)+' day(s) · shown as "'+p.label+'"';
 if(isYr(p.id)&&yearDur())t='Total: '+naira(total())+' for 1 year · '+(p.id==='vip'?'VIP crown':'Diamond badge')+'\nPay once and it stays on your listing for a full year. After the year ends you can renew it.';
 if(p.id==='top')t+='\nTop Advert is reviewed by our team before it goes live. Larger campaigns may cost more.';
 $('promoTotal').style.whiteSpace='pre-line';
 $('promoTotal').textContent=t;
}
function drawPkgs(){
 $('promoPkgs').innerHTML=st.pkgs.filter(p=>!QK[p.id]||(qList(p.id)||[]).length).map(p=>(p.id==='vip'&&!st.vipOk)?'<div data-lock="1" style="border:2px dashed #ccc;border-radius:10px;padding:10px;margin-bottom:8px;cursor:pointer;opacity:.75"><b>'+esc(p.name)+'</b><span style="float:right;color:#888;font-weight:bold">Locked</span><div style="font-size:12.5px;color:#666;margin-top:2px">The VIP crown is for verified business brands only.</div></div>':'<div data-p="'+p.id+'" style="border:2px solid '+(p.id===st.pkg?'#ff6b00':'#ddd')+';border-radius:10px;padding:10px;margin-bottom:8px;cursor:pointer"><b>'+esc(p.name)+'</b><span style="float:right;color:#ff6b00;font-weight:bold">'+(QK[p.id]?qText(p.id):(isYr(p.id)&&yearDur())?naira(yearPrice(p))+' / year':(p.fixed_days?naira(p.price_7d)+' / '+p.fixed_days+' days':naira(p.price_7d)+' / 7 days'))+'</span><div style="font-size:12.5px;color:#666;margin-top:2px">'+esc(p.description||'')+'</div></div>').join('');
{const fb=$('promoPkgs').querySelector('[data-p^="boost"]');if(fb&&!$('promoPkgs').querySelector('.bqBoostH'))fb.insertAdjacentHTML('beforebegin','<div class="bqBoostH" style="font-weight:700;margin:14px 0 6px;color:#00695c">\u26A1 BuyQora Boost <span style="font-weight:400;color:#666;font-size:12.5px">extra exposure, ranked below Basic</span></div>');}
}
$('promoPkgs').onclick=e=>{if(e.target.closest('[data-lock]')){alert('The VIP crown is for verified business brands only. Set your account type to Business and get verified to unlock it.');return;}const c=e.target.closest('[data-p]');if(!c)return;st.pkg=c.dataset.p;fillDays();drawPkgs();showTotal();};
$('promoDays').onchange=showTotal;

async function openPromo(listingId){
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){openAuth('login');return;}
 const err=$('promoError');err.style.display='none';
 const[{data:l},{data:pk},{data:du},{data:se}]=await Promise.all([
  supabaseClient.from('listings').select('id,title,status,seller_id').eq('id',listingId).single(),
  supabaseClient.from('promotion_packages').select('*').eq('active',true).order('sort_order'),
  supabaseClient.from('promotion_durations').select('*').eq('active',true).order('days'),
  supabaseClient.from('app_settings').select('value').eq('key','payment_instructions').maybeSingle()
 ]);
 if(!l||l.seller_id!==session.user.id){alert('Listing not found.');return;}
 if(l.status!=='active'){alert('Only live listings can be promoted.');return;}
 if(!pk||!pk.length||!du||!du.length){alert('Promotions are not available yet. Please try again later.');return;}
 const{data:cur}=await supabaseClient.from('promotions').select('id,status,expires_at,package_id').eq('listing_id',l.id).in('status',['active','pending_payment']).order('created_at',{ascending:false}).limit(1);
 let renewOf=null;
 if(cur&&cur.length){
  const c=cur[0];
  if(c.status==='active'&&new Date(c.expires_at)>new Date()){
   const left=(new Date(c.expires_at)-Date.now())/86400000;
   if((c.package_id==='vip'||c.package_id==='diamond')&&left<=30)renewOf=c;
   else{alert(left>30&&(c.package_id==='vip'||c.package_id==='diamond')?'You can renew in the last 30 days of the year. Your '+(c.package_id==='vip'?'VIP':'Diamond')+' runs until '+new Date(c.expires_at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})+'.':'This listing already has an active promotion.');return;}
  }
  if(c.status==='pending_payment'){
   const{data:pp}=await supabaseClient.from('payments').select('id').eq('purpose','promotion').eq('related_id',c.id).limit(1);
   if(pp&&pp.length){alert('A promotion for this listing is already waiting for payment confirmation.');return;}
  }
 }
 const{data:mp}=await supabaseClient.from('profiles').select('account_type,verification_status').eq('id',session.user.id).maybeSingle();
 st.vipOk=true;
 st.listing=l;st.pkgs=pk;st.durs=du.concat(du.some(d=>Number(d.days)===365)?[]:[{days:365,multiplier:40}]);st.pkg=(pk.find(p=>p.id!=='vip'||st.vipOk)||pk[0]).id;st.instr=((se&&se.value)||'').trim();
 if(renewOf)st.pkg=renewOf.package_id;
 try{const qr=await supabaseClient.rpc('promo_quote',{p_listing:l.id});st.quote=Array.isArray(qr.data)?qr.data:[];}catch(e){st.quote=[];}
 if(QK[st.pkg]&&!(qList(st.pkg)||[]).length){const okp=st.pkgs.find(p=>!QK[p.id]||(qList(p.id)||[]).length);if(okp)st.pkg=okp.id;}
 $('promoTitle').textContent=l.title+(renewOf?' (renewal: your new year starts when the current one ends)':'');
 fillDays();
 $('promoPay').innerHTML=st.instr?'<p><b>Pay by bank transfer to:</b></p><p style="white-space:pre-wrap;background:#f7f7f7;border-radius:8px;padding:10px;margin-bottom:10px">'+esc(st.instr)+'</p>':'<p style="color:#c0392b">Payment details are not set up yet. Please contact support.</p>';
 $('promoRef').value='';
 drawPkgs();showTotal();
 $('promoOverlay').classList.add('show');
}

$('promoSubmit').onclick=async()=>{
 const err=$('promoError');err.style.display='none';
 const ref=$('promoRef').value.trim();
 const show=m=>{err.textContent=m;err.style.display='block';};
 if(!st.listing||!st.pkg)return;
 if(st.pkg==='vip'&&!st.vipOk)return show('VIP is for verified business brands only.');
 if(!st.instr)return show('Payment details are not set up yet. Please contact support.');
 if(ref.length<3)return show('Enter your payment reference (sender name or transaction ID).');
 const b=$('promoSubmit');b.disabled=true;b.textContent='Submitting...';
 const reset=()=>{b.disabled=false;b.textContent='I have paid, submit promotion';};
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){reset();return;}
 const{data:pr,error:pe}=await supabaseClient.from('promotions').insert({listing_id:st.listing.id,seller_id:session.user.id,package_id:st.pkg,days:parseInt($('promoDays').value,10),status:'pending_payment'}).select('id,amount').single();
 if(pe){reset();return show('Could not create promotion: '+pe.message);}
 const{error:ye}=await supabaseClient.from('payments').insert({user_id:session.user.id,purpose:'promotion',related_id:pr.id,amount:pr.amount,reference:ref,status:'submitted'});
 reset();
 if(ye)return show('Promotion created but the payment record failed: '+ye.message+'. Please contact support.');
 $('promoOverlay').classList.remove('show');
 alert('Promotion request sent. Once we confirm your payment, your promotion goes live.');
 if(window.openMine)window.openMine();
};

async function decorate(){
 const box=$('myList');
 const pauseBtns=[...box.querySelectorAll('button[data-a="pause"]')].filter(b=>!b.parentElement.querySelector('[data-a="promote"]'));
 if(!pauseBtns.length)return;
 const ids=[];
 pauseBtns.forEach(b=>{
  const wrap=b.parentElement;
  const pb=document.createElement('button');
  pb.dataset.a='promote';pb.dataset.id=b.dataset.id;pb.textContent='🚀 Promote';
  pb.style.cssText='background:#8e24aa;color:#fff;border:0;border-radius:6px;padding:6px 10px;font-size:12px;font-weight:bold';
  wrap.insertBefore(pb,wrap.firstChild);
  const line=document.createElement('div');
  line.className='bqPromoLine';line.dataset.lid=b.dataset.id;
  line.style.cssText='font-size:12.5px;color:#666;margin-top:6px';
  wrap.parentElement.insertBefore(line,wrap);
  ids.push(b.dataset.id);
 });
 const{data:pr}=await supabaseClient.from('promotions').select('id,listing_id,package_id,days,status,expires_at,created_at').in('listing_id',ids).order('created_at',{ascending:false});
 if(!pr||!pr.length)return;
 const{data:pays}=await supabaseClient.from('payments').select('related_id,status').eq('purpose','promotion').in('related_id',pr.map(x=>x.id));
 const paid={};(pays||[]).forEach(p=>{paid[p.related_id]=p.status;});
 const seen={};
 pr.forEach(p=>{
  if(seen[p.listing_id])return;seen[p.listing_id]=1;
  const line=box.querySelector('.bqPromoLine[data-lid="'+p.listing_id+'"]');
  if(!line)return;
  const nm=NAMES[p.package_id]||p.package_id;
  let t='';
  if(p.status==='active'&&new Date(p.expires_at)>new Date())t='🚀 '+nm+' · Active · Expires '+new Date(p.expires_at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  else if(p.status==='pending_payment')t='⏳ '+nm+' · '+(paid[p.id]?'Payment submitted, awaiting confirmation':'Awaiting payment');
  else if(p.status==='active'||p.status==='expired')t='Promotion ended ('+nm+')';
  else if(p.status==='rejected')t='Promotion not approved ('+nm+')';
  else if(p.status==='suspended')t='Promotion suspended ('+nm+')';
  if(t)line.textContent=t;
  if(t&&p.status==='active'&&(p.package_id==='vip'||p.package_id==='diamond')){
   const left=(new Date(p.expires_at)-Date.now())/86400000;
   if(left>0&&left<=30)line.insertAdjacentHTML('beforeend',' <button type="button" class="bqRenewBtn" data-id="'+p.listing_id+'" style="margin-left:6px;padding:4px 12px;border:1px solid #d4af37;background:#1b1b1d;color:#d4af37;border-radius:6px;font-size:12px;font-weight:700;cursor:pointer">Renew '+esc(nm)+'</button>');
  }
 });
}
new MutationObserver(()=>decorate()).observe($('myList'),{childList:true,subtree:true});
$('myList').addEventListener('click',e=>{
 const rn=e.target.closest('.bqRenewBtn');
 if(rn){e.stopImmediatePropagation();openPromo(rn.dataset.id);return;}
 const b=e.target.closest('button[data-a="promote"]');
 if(!b)return;
 e.stopImmediatePropagation();
 openPromo(b.dataset.id);
},true);
})();
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString();
const dt=d=>d?new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'-';
const NAMES={basic:'Basic Boost',featured:'Featured',premium:'Premium',top:'Top Advert',vip:'VIP',diamond:'Diamond',bq_std:'Promoted',bq_prem:'Boost Premium',bq_basic:'Basic',bq_featured:'Featured',bq_premium:'Premium',bq_top:'TOP',bq_topplus:'TOP+',bq_viptop:'VIP TOP',bq_viptopplus:'VIP TOP+',bq_vip2x:'2X VIP TOP+',boost1:'Boost 1',boost2:'Boost 2',boost3:'Boost 3',boost4:'Boost 4'};
const sty=document.createElement('style');
sty.textContent='.modal-overlay#aprOverlay>.modal{position:fixed !important;inset:0 !important;width:100% !important;height:100% !important;max-width:none !important;max-height:none !important;margin:0 !important;border-radius:0 !important;box-sizing:border-box !important;overflow-y:auto !important;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px calc(env(safe-area-inset-bottom,0px) + 12px) !important}';
document.head.appendChild(sty);
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="aprOverlay"><div class="modal" style="color:#222"><span class="close" id="aprClose">✕</span><h3>Promotions</h3><div id="aprRev" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px"></div><details id="aprSet" style="margin-bottom:12px"><summary style="cursor:pointer;font-weight:bold;color:#0277bd;padding:6px 0">⚙️ Promotion prices (per 7 days)</summary><div id="aprPk" style="margin-top:8px"></div><button class="button" id="aprPkSave">Save prices</button></details><div class="filter-row" id="aprTabs" style="justify-content:flex-start"><div class="filter-chip active" data-t="pending">Pending</div><div class="filter-chip" data-t="active">Active</div><div class="filter-chip" data-t="expired">Expired</div><div class="filter-chip" data-t="other">Rejected</div></div><div id="aprList"></div></div></div>');
$('aprClose').onclick=()=>$('aprOverlay').classList.remove('show');
let tab='pending',rows=[],pays={},names={};
function grp(r){
 if(r.status==='pending_payment')return 'pending';
 if(r.status==='active')return new Date(r.expires_at)>new Date()?'active':'expired';
 if(r.status==='expired')return 'expired';
 return 'other';
}
function btn(a,id,t,c){return '<button data-a="'+a+'" data-id="'+id+'" style="background:'+c+';color:#fff;border:0;border-radius:6px;padding:7px 12px;font-size:12px;font-weight:bold;margin:6px 6px 0 0">'+t+'</button>';}
function render(){
 const box=$('aprList');
 const f=rows.filter(r=>grp(r)===tab);
 if(!f.length){box.innerHTML='<p style="color:#999">None in this list.</p>';return;}
 box.innerHTML=f.map(r=>{
  const p=pays[r.id];
  const pl=p?'💳 '+naira(p.amount)+' · Ref: <b>'+esc(p.reference)+'</b> · '+esc(p.status):'💳 No payment submitted';
  let b='';
  const g=grp(r);
  if(g==='pending'){
   if(p&&p.status==='submitted')b+=btn('paid',r.id,'Payment received &amp; activate','#2e7d32');
   else if(p&&p.status==='confirmed')b+=btn('activate',r.id,'Activate','#2e7d32');
   b+=btn('reject',r.id,'Reject','#c0392b');
  }else if(g==='active'){
   b+=btn('extend',r.id,'Extend +7 days','#0277bd')+btn('suspend',r.id,'Suspend','#777');
  }else if(r.status==='suspended'){
   b+=btn('reinstate',r.id,'Reinstate','#2e7d32');
  }
  return '<div style="padding:14px 0;border-bottom:1px solid #eee"><div style="font-weight:bold;font-size:15px">'+esc(r.listings&&r.listings.title||'Listing')+'</div><div style="color:#666;font-size:13px;margin:2px 0">Seller: '+esc(names[r.seller_id]||'')+'</div><div style="font-size:13px">'+esc(NAMES[r.package_id]||r.package_id)+' · '+r.days+' day(s) · '+naira(r.amount)+'</div><div style="font-size:12.5px;color:#666;margin:2px 0">'+(r.starts_at?'Starts '+dt(r.starts_at)+' · Expires '+dt(r.expires_at):'Requested '+dt(r.created_at))+'</div><div style="background:#f7f7f7;border-radius:8px;padding:6px 10px;font-size:12.5px;margin-top:6px">'+pl+'</div>'+b+'</div>';
 }).join('');
}
async function revenue(){
 const{data}=await supabaseClient.from('payments').select('amount,confirmed_at').eq('purpose','promotion').eq('status','confirmed');
 const now=Date.now(),day=86400000;let t=0,w=0,m=0,all=0;
 (data||[]).forEach(p=>{
  const a=Number(p.amount)||0;all+=a;
  const age=now-new Date(p.confirmed_at||0).getTime();
  if(age<day)t+=a;if(age<7*day)w+=a;if(age<30*day)m+=a;
 });
 const c=(l,v)=>'<div style="background:#f7f7f7;border-radius:8px;padding:8px 10px"><div style="font-size:12px;color:#666">'+l+'</div><div style="font-weight:bold;color:#ff6b00">'+naira(v)+'</div></div>';
 $('aprRev').innerHTML=c('Last 24 hours',t)+c('Last 7 days',w)+c('Last 30 days',m)+c('Total promotion revenue',all);
}
async function load(){
 $('aprList').innerHTML='<p style="color:#999">Loading...</p>';
 const{data,error}=await supabaseClient.from('promotions').select('*, listings(title)').order('created_at',{ascending:false}).limit(200);
 if(error){$('aprList').innerHTML='<p style="color:#c0392b">'+esc(error.message)+'</p>';return;}
 rows=data||[];pays={};
 if(rows.length){
  const{data:py}=await supabaseClient.from('payments').select('id,related_id,amount,reference,status').eq('purpose','promotion').in('related_id',rows.map(r=>r.id));
  (py||[]).forEach(p=>{pays[p.related_id]=p;});
 }
 for(const uid of [...new Set(rows.map(r=>r.seller_id))]){names[uid]=await getProfileName(uid);}
 render();revenue();
}
async function joinRenewal(r){
 try{
  if(r.package_id!=='vip'&&r.package_id!=='diamond')return;
  const{data:prev}=await supabaseClient.from('promotions').select('id,expires_at').eq('listing_id',r.listing_id).eq('package_id',r.package_id).eq('status','active').neq('id',r.id).gt('expires_at',new Date().toISOString()).order('expires_at',{ascending:false}).limit(1);
  if(!prev||!prev.length)return;
  const days=Number(r.days)>0?Number(r.days):365;
  const nx=new Date(new Date(prev[0].expires_at).getTime()+days*86400000).toISOString();
  await supabaseClient.from('promotions').update({expires_at:nx}).eq('id',r.id);
  await supabaseClient.from('promotions').update({status:'expired'}).eq('id',prev[0].id);
 }catch(e){}
}
async function loadPk(){
let r=await supabaseClient.from('promotion_packages').select('id,name,price_7d,price_year,fixed_days,active,kind').order('sort_order');
if(r.error)r=await supabaseClient.from('promotion_packages').select('id,name,price_7d,price_year').order('sort_order');
if(r.error)r=await supabaseClient.from('promotion_packages').select('id,name,price_7d').order('sort_order');
const data=r.data||[];
const DAYS=[1,3,7,14,21,30];
const row=p=>{
const yr=(p.id==='vip'||p.id==='diamond');
const fx=p.fixed_days!=null&&p.fixed_days!=='';
const val=yr?(Number(p.price_year)>0?p.price_year:Math.round(Number(p.price_7d)*40)):p.price_7d;
const lab=esc(p.name)+(yr?' (₦ per YEAR)':fx?' (₦ for '+p.fixed_days+' days)':' (₦ per 7 days)');
const act=('active' in p)?'<label style="display:inline-flex;align-items:center;gap:6px;font-weight:400;margin-left:10px"><input type="checkbox" data-act="1"'+(p.active?' checked':'')+'> On sale</label>':'';
const days=fx?'<label style="font-weight:400;margin-left:10px">Days <select data-fd="1">'+DAYS.map(d=>'<option value="'+d+'"'+(Number(p.fixed_days)===d?' selected':'')+'>'+d+'</option>').join('')+'</select></label>':'';
return '<div class="bqPkRow" style="border-bottom:1px solid #eee;padding:8px 0"><label>'+lab+'</label><input type="number" inputmode="numeric" data-pk="'+p.id+'"'+(yr?' data-yr="1"':'')+' value="'+val+'">'+days+act+'</div>';
};
const head=t=>'<div style="font-weight:700;margin:14px 0 4px;color:#0b6b3a">'+t+'</div>';
const pk=data.filter(p=>p.fixed_days!=null&&p.fixed_days!==''&&p.kind!=='boost');
const bo=data.filter(p=>p.kind==='boost');
const old=data.filter(p=>!(p.fixed_days!=null&&p.fixed_days!==''));
$('aprPk').innerHTML=(pk.length?head('BuyQora packages (fixed price and days)')+pk.map(row).join(''):'')+(bo.length?head('\u26A1 BuyQora Boost')+bo.map(row).join(''):'')+(old.length?head('Old packages')+old.map(row).join(''):'');
}
$('aprPkSave').onclick=async()=>{
 const b=$('aprPkSave');b.disabled=true;
 for(const i of document.querySelectorAll('#aprPk input[data-pk]')){
  const v=parseFloat(i.value);
  if(isNaN(v)||v<0){alert('Enter valid prices.');b.disabled=false;return;}
  const rw=i.closest('.bqPkRow');const upd=i.dataset.yr?{price_year:v}:{price_7d:v};const fdS=rw&&rw.querySelector('select[data-fd]');const acC=rw&&rw.querySelector('input[data-act]');if(fdS)upd.fixed_days=parseInt(fdS.value,10);if(acC)upd.active=acC.checked;
const{error}=await supabaseClient.from('promotion_packages').update(upd).eq('id',i.dataset.pk);
  if(error){alert('Could not save: '+error.message);b.disabled=false;return;}
 }
 b.disabled=false;alert('Prices saved. New requests will use them.');
};
$('aprTabs').onclick=e=>{
 const c=e.target.closest('.filter-chip');if(!c)return;
 tab=c.dataset.t;
 document.querySelectorAll('#aprTabs .filter-chip').forEach(x=>x.classList.toggle('active',x===c));
 render();
};
async function note(r,title,msg){try{await supabaseClient.from('notifications').insert({user_id:r.seller_id,title,message:msg});}catch(x){}}
$('aprList').onclick=async e=>{
 const b=e.target.closest('button[data-a]');if(!b)return;
 const r=rows.find(x=>x.id===b.dataset.id);if(!r)return;
 const a=b.dataset.a,name=r.listings&&r.listings.title||'this listing';
 b.disabled=true;
 let err=null;
 if(a==='paid'){
  if(!confirm('Have you checked your bank and received '+naira(r.amount)+'? This will start the promotion for "'+name+'".')){b.disabled=false;return;}
  const{data:{session}}=await supabaseClient.auth.getSession();
  const p=pays[r.id];
  ({error:err}=await supabaseClient.from('payments').update({status:'confirmed',confirmed_by:session.user.id,confirmed_at:new Date().toISOString()}).eq('id',p.id));
  if(!err)({error:err}=await supabaseClient.rpc('activate_promotion',{p_id:r.id}));
  if(!err)await joinRenewal(r);
  if(!err)note(r,'Your promotion is live','Payment confirmed. "'+name+'" is now promoted.');
 }else if(a==='activate'){
  ({error:err}=await supabaseClient.rpc('activate_promotion',{p_id:r.id}));
  if(!err)await joinRenewal(r);
  if(!err)note(r,'Your promotion is live','"'+name+'" is now promoted.');
 }else if(a==='reject'){
  if(!confirm('Reject the promotion for "'+name+'"? If the seller already paid, you must refund them yourself.')){b.disabled=false;return;}
  ({error:err}=await supabaseClient.from('promotions').update({status:'rejected'}).eq('id',r.id));
  if(!err)note(r,'Promotion not approved','We could not approve the promotion for "'+name+'". Contact support if you paid.');
 }else if(a==='suspend'){
  if(!confirm('Suspend this promotion?')){b.disabled=false;return;}
  ({error:err}=await supabaseClient.from('promotions').update({status:'suspended'}).eq('id',r.id));
 }else if(a==='reinstate'){
  ({error:err}=await supabaseClient.from('promotions').update({status:'active'}).eq('id',r.id));
 }else if(a==='extend'){
  const nx=new Date(new Date(r.expires_at).getTime()+7*86400000).toISOString();
  ({error:err}=await supabaseClient.from('promotions').update({expires_at:nx}).eq('id',r.id));
 }
 if(err){alert('Could not update: '+err.message);b.disabled=false;return;}
 load();
};
const anchor=$('bqVerBtn')||document.querySelector('#adminOverlay .modal h3');
if(anchor){
 const html='<button class="button" id="bqPromoAdmin" style="margin-bottom:12px;background:#8e24aa">🚀 Promotions &amp; revenue</button>';
 if(anchor.id==='bqVerBtn')anchor.insertAdjacentHTML('afterend',html);else anchor.insertAdjacentHTML('afterend',html);
 $('bqPromoAdmin').onclick=()=>{$('aprOverlay').classList.add('show');load();loadPk();};
}
})();
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const LBL={basic:['Promoted','#0277bd'],featured:['Featured','#ff6b00'],premium:['Premium','#8e24aa'],top:['Sponsored','#c62828'],vip:['⭐ VIP','#b8860b'],diamond:['💎 Diamond','#00838f'],bq_basic:['Basic','#0277bd'],bq_std:['Promoted','#0277bd'],bq_prem:['🔥 Boost Premium','#c62828'],bq_featured:['Featured','#ff6b00'],bq_premium:['Premium','#8e24aa'],bq_top:['TOP','#c62828'],bq_topplus:['TOP+','#ad1457'],bq_viptop:['👑 VIP TOP','#b8860b'],bq_viptopplus:['👑 VIP TOP+','#9a6700'],bq_vip2x:['👑 2X VIP TOP+','#4a148c'],boost1:['⚡ Boost','#00897b'],boost2:['⚡ Boost','#00897b'],boost3:['⚡ Boost','#00897b'],boost4:['⚡ Boost','#00897b']};
const RANK={basic:1,featured:2,premium:3,top:4,diamond:5,vip:6,boost1:.4,boost2:.5,boost3:.6,boost4:.7,bq_basic:1,bq_std:4,bq_prem:7,bq_featured:2,bq_premium:3,bq_top:4,bq_topplus:5,bq_viptop:7,bq_viptopplus:8,bq_vip2x:9};
let promoMap={};
window.bqPromoOf=l=>promoMap[l.id]||null;
window.bqPromoLbl=LBL;

async function loadPromos(){
 try{
  const{data}=await supabaseClient.from('promotions').select('listing_id,package_id,expires_at').eq('status','active').gt('expires_at',new Date().toISOString());
  const m={};
  (data||[]).forEach(p=>{const c=m[p.listing_id];if(!c||RANK[p.package_id]>RANK[c.package_id])m[p.listing_id]=p;});
  promoMap=m;
 }catch(e){}
}
function rankOf(l){
 const p=promoMap[l.id];if(!p)return 0;
 if(['basic','bq_basic','boost1','boost2','boost3','boost4'].includes(p.package_id)&&activeCategory==='all'&&!$('bqQ').value.trim())return 0;
 return RANK[p.package_id]||0;
}
function tag(pk,style){
 if((pk==='vip'||pk==='diamond'||/^bq_vip/.test(pk))&&window.bqBadge)return '<span class="bqPromoTag" style="position:absolute;'+style+';z-index:3">'+window.bqBadge(pk)+'</span>';
 const t=LBL[pk]||LBL.basic;
 return '<b class="bqPromoTag" style="position:absolute;'+style+';background:'+t[1]+';color:#fff;font-size:10px;padding:2px 7px;border-radius:999px;z-index:3">'+t[0]+'</b>';
}

const rec=$('bqRec');
const fh=document.createElement('h3');fh.className='bq-h';fh.id='bqFeatH';fh.textContent='⭐ Featured';
const fr=document.createElement('div');fr.className='bq-rec';fr.id='bqFeat';
if(rec){rec.after(fr);rec.after(fh);}
fr.onclick=e=>{
 const d=e.target.closest('[data-id]');if(!d)return;
 const l=currentListings.find(x=>String(x.id)===d.dataset.id);
 if(l)openDetail(l);
};
function renderFeatured(){
 const items=currentListings.filter(l=>{const p=promoMap[l.id];return p&&['featured','premium','top','vip','diamond','bq_featured','bq_premium','bq_top','bq_topplus','bq_viptop','bq_viptopplus','bq_vip2x','bq_prem'].includes(p.package_id);})
  .sort((a,b)=>RANK[promoMap[b.id].package_id]-RANK[promoMap[a.id].package_id]).slice(0,10);
 fh.style.display=fr.style.display=items.length?'':'none';
 fr.innerHTML=items.map(l=>'<div data-id="'+l.id+'" style="position:relative">'+(l.image_url?'<img src="'+esc(l.image_url)+'" alt="" loading="lazy">':'<img alt="" style="background:#eee">')+'<span>'+esc(l.title)+'</span>'+tag(promoMap[l.id].package_id,'top:6px;left:6px')+'</div>').join('');
}

const prev=window.renderListings;
window.renderListings=function(){
 prev.apply(this,arguments);
 try{
  const grid=$('productGrid');
  const sortVal=$('bqSort')?$('bqSort').value:'new';
  const items=[...grid.querySelectorAll('.product[data-idx]')].map(c=>({c,l:currentFilteredListings[c.dataset.idx]})).filter(x=>x.l);
  if(sortVal==='new')items.sort((a,b)=>rankOf(b.l)-rankOf(a.l));
  items.forEach((x,i)=>{
   x.c.dataset.idx=i;grid.appendChild(x.c);
   const p=promoMap[x.l.id];
   const box=x.c.querySelector('.product-image');
   if(p&&box&&!box.querySelector('.bqPromoTag'))box.insertAdjacentHTML('beforeend',tag(p.package_id,'left:6px;top:6px'));
  });
  currentFilteredListings=items.map(x=>x.l);
  renderFeatured();
 }catch(e){}
};

const ol=window.loadListings;
if(ol)window.loadListings=async function(){
 await ol.apply(this,arguments);
 await loadPromos();
 window.renderListings();
};
loadPromos().then(()=>window.renderListings());
})();
(function(){
const sub=document.getElementById('promoSubmit');
if(!sub)return;
const orig=sub.onclick;
sub.onclick=function(){
 const line=(document.getElementById('promoTotal').textContent||'').split('\n')[0];
 if(!confirm(line+'\n\nSubmit this promotion?'))return;
 return orig.apply(this,arguments);
};
})();
(function(){
const wrap=document.getElementById('promoPkgs');
if(!wrap)return;
wrap.insertAdjacentHTML('beforebegin','<select id="promoPkgSel" style="display:none;margin-bottom:10px"><option value="basic">Basic Boost</option><option value="featured">Featured</option><option value="premium">Premium</option><option value="top">Top Advert</option></select><div id="promoPicked" style="font-weight:bold;margin-bottom:10px;color:#8e24aa"></div>');
const sel=document.getElementById('promoPkgSel');
const days=document.getElementById('promoDays');
function show(){
 const t=(document.getElementById('promoTotal').textContent||'').split('\n')[0];
 document.getElementById('promoPicked').textContent='Selected → '+t;
}
sel.onchange=function(){
 const card=wrap.querySelector('[data-p="'+sel.value+'"]');
 if(card)card.click();
 show();
};
days.addEventListener('change',function(){setTimeout(show,0);});
wrap.addEventListener('click',function(e){
 const c=e.target.closest('[data-p]');
 if(c){sel.value=c.dataset.p;}
 setTimeout(show,0);
});
new MutationObserver(function(){
 if(document.getElementById('promoOverlay').classList.contains('show')){
  sel.value='basic';
  setTimeout(show,0);
 }
}).observe(document.getElementById('promoOverlay'),{attributes:true,attributeFilter:['class']});
})();
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString();
async function cfg(){
 const{data}=await supabaseClient.from('app_settings').select('key,value');
 const o={};(data||[]).forEach(r=>{o[r.key]=r.value;});
 const l=parseInt(o.free_listings,10);
 return{lim:isNaN(l)?5:l,instr:(o.payment_instructions||'').trim()};
}

/* ---- Sell screen: remaining free listings ---- */
const sh=document.querySelector('#sellOverlay .modal h3');
sh.insertAdjacentHTML('afterend','<div id="quotaNote" style="font-size:13.5px;font-weight:bold;border-radius:8px;padding:8px 10px;margin-bottom:12px;background:#f7f7f7;display:none"></div>');
$('quotaNote').insertAdjacentHTML('afterend','<div id="oneItemNote" style="font-size:13px;line-height:1.5;border-radius:8px;padding:8px 10px;margin-bottom:12px;background:#fff6ec;color:#8a4b00">One listing = one item. You can add up to 8 photos of the same item. To sell another item, post it as a separate listing.</div>');
async function showQuota(){
 const n=$('quotaNote');n.style.display='none';
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session)return;
 const c=await cfg();
 const{data:row}=await supabaseClient.from('seller_listing_counts').select('posted').eq('user_id',session.user.id).maybeSingle();
 let bonus=0;try{const q=await supabaseClient.rpc('listing_bonus',{uid:session.user.id});if(!q.error&&typeof q.data==='number'&&q.data>0)bonus=q.data;}catch(e){}
 const lim=c.lim+bonus;
 const left=Math.max(0,lim-(row?row.posted:0));
 let t,col;
 if(isAdmin){t='Admin: you can post without paying.';col='#0277bd';}
 else if(left>0){t='You have '+left+' free listing'+(left>1?'s':'')+' remaining.'+(bonus?' This includes '+bonus+' bonus free listing'+(bonus>1?'s':'')+' from your BuyQora membership.':'');col='#2e7d32';}
 else{t="You've used your "+lim+' free listing'+(lim===1?'':'s')+'. To publish another item, choose a listing package (7 or 30 days) after you save it. The price depends on the category, and your listing goes live after we confirm your payment.';col='#c0392b';}
 n.textContent=t;n.style.color=col;n.style.display='block';
}
const oOpen=window.openSell;
window.openSell=function(){oOpen.apply(this,arguments);showQuota();};

/* ---- Seller payment screen ---- */
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="postOverlay" style="z-index:10001"><div class="modal" style="color:#222"><span class="close" id="postClose">✕</span><h3>Choose your listing package</h3><p id="postTitle" style="font-weight:bold;margin-bottom:8px"></p><p class="error" id="postError"></p><div id="postInfo" style="font-size:14px;line-height:1.6;margin-bottom:12px"></div><label>Payment reference</label><input type="text" id="postRef" placeholder="Sender name or transaction ID"><button class="button" id="postSubmit">I have paid, submit</button></div></div>');
$('postClose').onclick=()=>$('postOverlay').classList.remove('show');
const ps={id:null,days:0,instr:'',prices:{},cat:''};
const psCat=id=>{try{const r=(typeof CATS!=='undefined'?CATS:[]).find(x=>x[0]===id);return r?r[2]:(id||'');}catch(e){return id||'';}};
function psDraw(){
 const info=$('postInfo');
 const pr=ps.prices;
 if(pr[7]==null&&pr[30]==null){
  info.innerHTML='<p>Your listing is saved but hidden until a package is paid and confirmed.</p><p style="margin-top:8px;color:#c0392b">Listing packages are not available for this category yet. Please contact support.</p>';
  return;
 }
 const bt=(d,lab)=>{if(pr[d]==null)return '';const on=ps.days===d;return '<button type="button" class="psPk" data-d="'+d+'" style="flex:1;padding:12px 6px;border-radius:12px;border:2px solid '+(on?'#0b6b3a':'#ccc')+';background:'+(on?'#e8f5ee':'#fff')+';color:#222;font-size:14px;font-weight:bold;line-height:1.5">'+lab+'<br><span style="font-size:17px">'+naira(pr[d])+'</span></button>';};
 const sel=ps.days?'<p style="margin-top:8px"><b>Selected:</b> '+ps.days+' days for '+naira(pr[ps.days])+'. Your listing stays live for '+ps.days+' days after we confirm your payment.</p>':'<p style="margin-top:8px;color:#666">Choose a package to see the payment details.</p>';
 info.innerHTML='<p>Your listing is saved but hidden until your payment is confirmed.</p><p style="margin-top:8px"><b>Category:</b> '+esc(psCat(ps.cat))+'</p><p style="margin-top:8px"><b>Listing package</b></p><div style="display:flex;gap:10px;margin-top:6px">'+bt(7,'7 days')+bt(30,'30 days')+'</div>'+sel+(ps.days?'<p style="margin-top:8px"><b>Pay by bank transfer to:</b></p>'+(ps.instr?'<p style="white-space:pre-wrap;background:#f7f7f7;border-radius:8px;padding:10px">'+esc(ps.instr)+'</p>':'<p style="color:#c0392b">Payment details are not set up yet. Please contact support.</p>'):'');
}
$('postInfo').addEventListener('click',e=>{const b=e.target.closest('.psPk');if(!b)return;ps.days=parseInt(b.dataset.d,10);psDraw();});
async function openPostPay(id,title){
 const err=$('postError');err.style.display='none';
 const{data:ex}=await supabaseClient.from('payments').select('status').eq('purpose','posting').eq('related_id',id).in('status',['submitted','confirmed']).limit(1);
 if(ex&&ex.length){alert('Payment for this listing was already submitted. Please wait for confirmation.');return;}
 const c=await cfg();
 ps.id=id;ps.instr=c.instr;ps.days=0;ps.prices={};ps.cat='';
 $('postTitle').textContent=title||'';
 $('postInfo').innerHTML='<p style="color:#666">Loading packages...</p>';
 $('postRef').value='';
 $('postOverlay').classList.add('show');
 try{const{data:lr}=await supabaseClient.from('listings').select('category_id').eq('id',id).maybeSingle();ps.cat=lr?lr.category_id:'';}catch(e){}
 for(const d of [7,30]){try{const q=await supabaseClient.rpc('listing_package_price',{p_listing:id,p_days:d});if(!q.error&&q.data!=null&&Number(q.data)>0)ps.prices[d]=Number(q.data);}catch(e){}}
 psDraw();
}
$('postSubmit').onclick=async()=>{
 const err=$('postError');err.style.display='none';
 const ref=$('postRef').value.trim();
 const show=m=>{err.textContent=m;err.style.display='block';};
 if(!ps.days||ps.prices[ps.days]==null)return show('Choose a listing package (7 or 30 days) first.');
 if(!ps.instr)return show('Payment details are not set up yet. Please contact support.');
 if(ref.length<3)return show('Enter your payment reference (sender name or transaction ID).');
 const b=$('postSubmit');b.disabled=true;
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){b.disabled=false;return;}
 const sp=await supabaseClient.rpc('select_listing_package',{p_listing:ps.id,p_days:ps.days});
 if(sp.error||sp.data==null){b.disabled=false;return show('Could not save your package: '+(sp.error?sp.error.message:'try again'));}
 const{error}=await supabaseClient.from('payments').insert({user_id:session.user.id,purpose:'posting',related_id:ps.id,amount:Number(sp.data),reference:ref,status:'submitted'});
 b.disabled=false;
 if(error)return show('Could not record payment: '+error.message);
 $('postOverlay').classList.remove('show');
 alert('Payment submitted. Your listing goes live for '+ps.days+' days once we confirm it.');
 if(window.openMine&&$('myOverlay').classList.contains('show'))window.openMine();
};

/* ---- after posting: open payment screen if the listing was held ---- */
const oSub=window.submitListing;
window.submitListing=async function(){
 await oSub.apply(this,arguments);
 try{
  const{data:{session}}=await supabaseClient.auth.getSession();
  if(!session)return;
  const since=new Date(Date.now()-60000).toISOString();
  const{data:l}=await supabaseClient.from('listings').select('id,title').eq('seller_id',session.user.id).eq('status','pending_payment').gte('created_at',since).order('created_at',{ascending:false}).limit(1);
  if(l&&l.length){
   const s=$('sellSuccess');s.textContent='Listing saved. Choose a listing package to publish it.';s.style.display='block';
   openPostPay(l[0].id,l[0].title);
  }
  showQuota();
 }catch(e){}
};

/* ---- My listings: show held listings ---- */
async function decoratePend(){
 const box=$('myList');
 const rows=[...box.children].filter(r=>r.textContent.indexOf('pending_payment')>-1&&!r.dataset.pp);
 if(!rows.length)return;
 rows.forEach(r=>{r.dataset.pp='1';});
 const ids=rows.map(r=>{const b=r.querySelector('button[data-id]');return b&&b.dataset.id;}).filter(Boolean);
 const{data:py}=await supabaseClient.from('payments').select('related_id,status').eq('purpose','posting').in('related_id',ids).order('created_at');
 const map={};(py||[]).forEach(p=>{map[p.related_id]=p.status;});
 rows.forEach(r=>{
  const b=r.querySelector('button[data-id]');if(!b)return;
  const id=b.dataset.id;
  r.querySelectorAll('span').forEach(s=>{if(s.textContent==='pending_payment')s.textContent='Awaiting payment';});
  const rel=r.querySelector('button[data-a="relist"]');if(rel)rel.remove();
  const wrap=b.parentElement;
  const st=map[id];
  if(st==='submitted'||st==='confirmed'){
   wrap.insertAdjacentHTML('afterbegin','<span style="font-size:12.5px;color:#666;width:100%">⏳ Payment submitted, awaiting confirmation</span>');
  }else{
   wrap.insertAdjacentHTML('afterbegin','<button data-a="postpay" data-id="'+id+'" style="background:#00897b;color:#fff;border:0;border-radius:6px;padding:6px 10px;font-size:12px;font-weight:bold">💳 Choose package &amp; pay</button>');
  }
 });
}
new MutationObserver(()=>decoratePend()).observe($('myList'),{childList:true,subtree:true});
$('myList').addEventListener('click',e=>{
 const b=e.target.closest('button[data-a="postpay"]');
 if(!b)return;
 e.stopImmediatePropagation();
 const t=b.closest('div[style*="border-bottom"]');
 const title=t?(t.querySelector('div[style*="font-weight:bold"]')||{}).textContent:'';
 openPostPay(b.dataset.id,title);
},true);

/* ---- Admin: listing payments ---- */
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="lpOverlay" style="z-index:10000"><div class="modal" style="color:#222"><span class="close" id="lpClose">✕</span><h3>Listing payments</h3><div id="lpList"></div></div></div>');
$('lpClose').onclick=()=>$('lpOverlay').classList.remove('show');
async function lpLoad(){
 const box=$('lpList');box.innerHTML='<p style="color:#999">Loading...</p>';
 const c=await cfg();
 const{data:pays,error}=await supabaseClient.from('payments').select('id,user_id,related_id,reference,created_at,amount').eq('purpose','posting').eq('status','submitted').order('created_at',{ascending:false});
 if(error){box.innerHTML='<p style="color:#c0392b">'+esc(error.message)+'</p>';return;}
 if(!pays||!pays.length){box.innerHTML='<p style="color:#999">No listing payments waiting.</p>';return;}
 const{data:ls}=await supabaseClient.from('listings').select('id,title,package_days').in('id',pays.map(p=>p.related_id));
 const lm={};(ls||[]).forEach(l=>{lm[l.id]=l;});
 const names={};
 for(const uid of [...new Set(pays.map(p=>p.user_id))]){names[uid]=await getProfileName(uid);}
 const bt=(a,p,t,col)=>'<button data-a="'+a+'" data-id="'+p.id+'" data-lid="'+p.related_id+'" data-uid="'+p.user_id+'" style="background:'+col+';color:#fff;border:0;border-radius:6px;padding:7px 12px;font-size:12px;font-weight:bold;margin:6px 6px 0 0">'+t+'</button>';
 box.innerHTML=pays.map(p=>'<div style="padding:14px 0;border-bottom:1px solid #eee"><div style="font-weight:bold;font-size:15px">'+esc(lm[p.related_id]?lm[p.related_id].title:'Listing')+'</div><div style="color:#666;font-size:13px;margin:2px 0">Seller: '+esc(names[p.user_id]||'')+'</div><div style="background:#f7f7f7;border-radius:8px;padding:6px 10px;font-size:12.5px;margin-top:6px">💳 Expected '+naira(p.amount)+(lm[p.related_id]&&lm[p.related_id].package_days?' · '+lm[p.related_id].package_days+' days':' · no package chosen')+' · Ref: <b>'+esc(p.reference)+'</b></div>'+bt('pub',p,'Payment received &amp; publish','#2e7d32')+bt('rej',p,'Reject','#c0392b')+'</div>').join('');
}
$('lpList').onclick=async e=>{
 const b=e.target.closest('button[data-a]');if(!b)return;
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session)return;
 b.disabled=true;
 if(b.dataset.a==='pub'){
  if(!confirm('Have you checked your bank and received the payment? This will publish the listing for the days the seller chose.')){b.disabled=false;return;}
  const pk=await supabaseClient.from('listings').select('package_days').eq('id',b.dataset.lid).maybeSingle();
  if(!(pk.data&&pk.data.package_days)){alert('This seller has not chosen a listing package. Ask them to choose one first.');b.disabled=false;return;}
  const r1=await supabaseClient.from('listings').update({status:'active'}).eq('id',b.dataset.lid).select('id');
  if(r1.error||!(r1.data&&r1.data.length)){alert('Could not publish the listing: '+(r1.error?r1.error.message:'no permission'));b.disabled=false;return;}
  const r2=await supabaseClient.from('payments').update({status:'confirmed',confirmed_by:session.user.id,confirmed_at:new Date().toISOString()}).eq('id',b.dataset.id);
  if(r2.error){alert('Listing published but the payment record failed: '+r2.error.message);}
  await supabaseClient.from('notifications').insert({user_id:b.dataset.uid,title:'Your listing is live',message:'Payment confirmed. Your listing is now published.'});
  if(window.loadListings)window.loadListings();
 }else{
  if(!confirm('Reject this payment? The seller can submit a new one.')){b.disabled=false;return;}
  const r=await supabaseClient.from('payments').update({status:'rejected',confirmed_by:session.user.id,confirmed_at:new Date().toISOString()}).eq('id',b.dataset.id);
  if(r.error){alert('Could not update: '+r.error.message);b.disabled=false;return;}
  await supabaseClient.from('notifications').insert({user_id:b.dataset.uid,title:'Payment not confirmed',message:'We could not confirm your posting payment. Please check the details and submit it again.'});
 }
 lpLoad();
};
const anc=$('bqPromoAdmin')||$('bqVerBtn')||document.querySelector('#adminOverlay .modal h3');
if(anc){
 anc.insertAdjacentHTML('afterend','<button class="button" id="bqLpAdmin" style="margin-bottom:12px;background:#00897b">💳 Listing payments</button>');
 $('bqLpAdmin').onclick=()=>{$('lpOverlay').classList.add('show');lpLoad();};
}
})();

/* Results count under the category heading */
(function(){
const prev=window.renderListings;
window.renderListings=function(){
 prev.apply(this,arguments);
 try{
  const h=document.querySelector('#products h2'),n=(window.currentFilteredListings||currentFilteredListings||[]).length;
  if(h&&!/·/.test(h.textContent))h.textContent=h.textContent+' · '+n+(n===1?' ad':' ads');
 }catch(e){}
};
window.renderListings();
})();

/* Vehicles: brand chips + year filter (matches words in the title/description) */
(function(){
const BR=[['Toyota',['toyota']],['Lexus',['lexus']],['Mercedes-Benz',['mercedes','benz']],['Honda',['honda']],['Nissan',['nissan']],['Hyundai',['hyundai']],['Kia',['kia']],['Ford',['ford']],['BMW',['bmw']],['Peugeot',['peugeot']],['Volkswagen',['volkswagen']],['Other',null]];
const known=BR.filter(b=>b[1]).flatMap(b=>b[1]);
let brand='';
const css=document.createElement('style');
css.textContent='.bq-veh{display:none;padding:6px 12px}.bq-veh.on{display:block}.bq-vb{display:flex;gap:8px;overflow-x:auto;padding-bottom:8px}.bq-vb button{flex:0 0 auto;padding:7px 14px;border-radius:18px;border:1px solid #888;background:transparent;color:inherit;font-size:14px}.bq-vb button.on{background:#f97316;border-color:#f97316;color:#fff}.bq-vy{display:flex;gap:8px}.bq-vy input{flex:1;min-width:0;padding:8px;border-radius:8px;border:1px solid #888;background:transparent;color:inherit}';
document.head.appendChild(css);
const bar=document.createElement('div');bar.className='bq-veh';
bar.innerHTML='<div class="bq-vb">'+BR.map(b=>'<button data-b="'+b[0]+'">'+b[0]+'</button>').join('')+'</div><div class="bq-vy"><input id="bqYf" type="number" inputmode="numeric" placeholder="Year from"><input id="bqYt" type="number" inputmode="numeric" placeholder="Year to"></div>';
const anchor=document.querySelector('.bq-filter2')||document.querySelector('.bq-filter');
anchor.insertAdjacentElement('afterend',bar);
const hasW=(t,w)=>new RegExp('\\b'+w+'\\b').test(t);
const yearOf=l=>{const re=/\b(19[89]\d|20[0-3]\d)\b/;const m=re.exec(l.title||'')||re.exec(l.description||'');return m?+m[1]:0;};
const prev=window.renderListings;
window.renderListings=function(){
 const on=activeCategory==='vehicles';
 bar.classList.toggle('on',on);
 if(!on){brand='';document.getElementById('bqYf').value='';document.getElementById('bqYt').value='';}
 bar.querySelectorAll('.bq-vb button').forEach(b=>b.classList.toggle('on',b.dataset.b===brand));
 const yf=parseInt(document.getElementById('bqYf').value),yt=parseInt(document.getElementById('bqYt').value);
 const all=currentListings;
 if(on&&(brand||yf>0||yt>0)){
  const def=BR.find(b=>b[0]===brand);
  currentListings=all.filter(l=>{
   const t=((l.title||'')+' '+(l.description||'')).toLowerCase();
   if(brand){const words=def[1]||null;
    if(words){if(!words.some(w=>hasW(t,w)))return false;}
    else if(known.some(w=>hasW(t,w)))return false;}
   if(yf>0||yt>0){const y=yearOf(l);if(!y)return false;if(yf>0&&y<yf)return false;if(yt>0&&y>yt)return false;}
   return true;});
 }
 try{prev.apply(this,arguments);}finally{currentListings=all;}
};
bar.addEventListener('click',e=>{const b=e.target.closest('button[data-b]');if(!b)return;brand=(brand===b.dataset.b)?'':b.dataset.b;renderListings();});
['bqYf','bqYt'].forEach(id=>document.getElementById(id).addEventListener('input',()=>renderListings()));
window.renderListings();
})();

/* Bundle: Advertising terms page + grid/list toggle + Recently viewed row */
(function(){
const $=id=>document.getElementById(id);
const store={get(k){try{return localStorage.getItem(k);}catch(e){return null;}},set(k,v){try{localStorage.setItem(k,v);}catch(e){}}};

/* 1. Advertising terms */
const EMAIL='support.buyqora@gmail.com';
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="adTermsOverlay"><div class="modal" style="color:#222;max-width:600px"><span class="close" id="adTermsClose">✕</span><h3>Advertising Terms</h3><div id="adTermsBody" style="font-size:14px;line-height:1.6"></div></div></div>');
$('adTermsBody').innerHTML='<p><i>Last updated: December 2026</i></p>'+
'<h4>1. Who can advertise</h4><p>Any registered BuyQora seller, business, company or brand aged 18 or over can promote a listing or place an advert, as long as the content follows our Terms of Use.</p>'+
'<h4>2. Promotion and advert types</h4><p>BuyQora offers paid listing promotions (Promoted for 7 or 30 days and Boost Premium for 28 days, with prices set by listing category), yearly VIP and Diamond packages, and business adverts such as banners and video. Promoted items are clearly labelled, for example Promoted, Boost Premium, VIP or Diamond.</p>'+
'<h4>3. Prices and duration</h4><p>Prices and durations are shown before you pay and may be changed by BuyQora at any time. A change does not affect a promotion you have already paid for.</p>'+
'<h4>4. Payment</h4><p>A promotion or advert starts only after BuyQora has received and confirmed your payment. Payments are currently made by bank transfer and confirmed by our team. Keep your proof of payment.</p>'+
'<h4>5. Refunds</h4><p>Once a promotion or advert is active, the fee is not refundable. If we fail to show a paid promotion, contact us and we will extend it or refund you.</p>'+
'<h4>6. Advert content</h4><p>Adverts must be honest and lawful. No illegal, fake, counterfeit, misleading or adult content, no scams, and no content that harms or insults others. You must have the right to use all text, images and video in your advert.</p>'+
'<h4>7. Our right to reject or remove</h4><p>BuyQora may reject, pause or remove any advert or promotion that breaks these terms or our Terms of Use, without a refund where the breach is serious.</p>'+
'<h4>8. No guarantee of results</h4><p>A promotion increases visibility but we cannot guarantee a number of views, messages or sales.</p>'+
'<h4>9. Verified business badge</h4><p>The verified badge is a paid service. We may remove it if the business information turns out to be false.</p>'+
'<h4>10. Extra listing fee</h4><p>Every seller can post 1 listing for free. After that, a fee applies for each extra listing and is shown before you pay. Listings you delete still count towards the free listing. Sellers who stay on BuyQora for longer also earn extra free listings as a membership reward, based on how long their account has existed (see Understand our badges). This reward is separate from paid packages and verification. A listing is published only after BuyQora has received and confirmed your payment.</p>'+
'<h4>11. Contact</h4><p>For any advertising question, email '+EMAIL+'.</p>';
$('adTermsBody').querySelectorAll('h4').forEach(h=>{h.style.margin='14px 0 4px';});
$('adTermsClose').onclick=()=>$('adTermsOverlay').classList.remove('show');
const links=$('legalLinks');
if(links){
 links.insertAdjacentHTML('beforeend',' &nbsp;·&nbsp; <a id="adTermsLink" style="color:#ff6b00;cursor:pointer">Advertising</a>');
 $('adTermsLink').onclick=()=>$('adTermsOverlay').classList.add('show');
}

/* 2. Grid / list toggle */
const css=document.createElement('style');
css.textContent='#bqView{display:flex;justify-content:flex-end;padding:0 12px 8px}#bqView button{padding:7px 14px;border-radius:18px;border:1px solid #888;background:transparent;color:inherit;font-size:14px}'+
'#productGrid.bq-list{display:flex!important;flex-direction:column;gap:10px}'+
'#productGrid.bq-list .product{display:grid!important;grid-template-columns:120px 1fr;column-gap:12px;align-items:start;width:100%}'+
'#productGrid.bq-list .product>.product-image{grid-column:1;grid-row:1/span 10;width:120px;height:120px;min-height:0}'+
'#productGrid.bq-list .product>.product-image img{width:100%;height:100%;object-fit:cover}'+
'#productGrid.bq-list .product>*:not(.product-image){grid-column:2}';
document.head.appendChild(css);
const grid=$('productGrid');
const vb=document.createElement('div');vb.id='bqView';vb.innerHTML='<button type="button"></button>';
grid.before(vb);
const btn=vb.firstChild;
function applyView(){const list=store.get('bq_view')==='list';grid.classList.toggle('bq-list',list);btn.textContent=list?'▦ Grid view':'☰ List view';}
btn.onclick=()=>{store.set('bq_view',store.get('bq_view')==='list'?'grid':'list');applyView();};
applyView();

/* 3. Recently viewed */
const rec=$('bqRec');
const rh=document.createElement('h3');rh.className='bq-h';rh.id='bqRvH';rh.textContent='🕘 Recently viewed';rh.style.display='none';
const rr=document.createElement('div');rr.className='bq-rec';rr.id='bqRv';
if(rec){rec.after(rr);rec.after(rh);}
rr.onclick=e=>{const d=e.target.closest('[data-id]');if(!d)return;const l=currentListings.find(x=>String(x.id)===d.dataset.id);if(l)openDetail(l);};
const ids=()=>{try{return JSON.parse(store.get('bq_recent')||'[]');}catch(e){return [];}};
function renderRecent(){
 const items=ids().map(id=>currentListings.find(l=>String(l.id)===String(id))).filter(Boolean).slice(0,10);
 rh.style.display=items.length?'':'none';
 rr.innerHTML=items.map(l=>'<div data-id="'+l.id+'">'+(l.image_url?'<img src="'+String(l.image_url).replace(/"/g,'&quot;')+'" alt="" loading="lazy">':'')+'<span>'+String(l.title||'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))+'</span></div>').join('');
}
const od=window.openDetail;
window.openDetail=async function(l){
 try{if(l&&l.id!=null){const a=ids().filter(x=>String(x)!==String(l.id));a.unshift(l.id);store.set('bq_recent',JSON.stringify(a.slice(0,12)));}}catch(e){}
 try{return await od.apply(this,arguments);}finally{try{renderRecent();}catch(e){}}
};
const prev=window.renderListings;
window.renderListings=function(){prev.apply(this,arguments);try{renderRecent();applyView();}catch(e){}};
window.renderListings();
})();

/* Back arrow (←) instead of ✕ on every popup screen */
(function(){
const css=document.createElement('style');
css.textContent='.modal>.close{float:none!important;position:static!important;display:inline-block!important;margin:0 12px 0 0!important;vertical-align:middle;font-size:30px!important;line-height:1;cursor:pointer;color:inherit}'+
'.modal>.close+h3,.modal>.close+h2{display:inline-block!important;vertical-align:middle;margin:0!important}'+
'#bqVClose{right:auto!important;left:16px!important}';
document.head.appendChild(css);
const GLYPHS=['✕','×','✖','✗','X','x'];
function fix(){
 document.querySelectorAll('.close,#subClose,#bqVClose').forEach(el=>{
  if(GLYPHS.includes(el.textContent.trim())){el.textContent='←';el.setAttribute('aria-label','Back');}
  if(el.id==='subClose'&&!el.dataset.moved){
   const p=el.parentElement;
   if(p){p.insertBefore(el,p.firstChild);p.style.justifyContent='flex-start';p.style.gap='10px';el.dataset.moved='1';el.style.fontSize='28px';}
  }
 });
}
fix();
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});
})();


/* Verified sellers only filter */
(function(){
const $=id=>document.getElementById(id);
const anchor=document.querySelector('.bq-filter2')||document.querySelector('.bq-filter');
if(!anchor||typeof supabaseClient==='undefined')return;
const css=document.createElement('style');
css.textContent='#bqVerRow{padding:0 12px 8px}#bqVerBtn{padding:7px 14px;border-radius:18px;border:1px solid #888;background:transparent;color:inherit;font-size:14px}#bqVerBtn.on{background:#1b8a3a;border-color:#1b8a3a;color:#fff}';
document.head.appendChild(css);
const row=document.createElement('div');row.id='bqVerRow';row.innerHTML='<button type="button" id="bqVerBtn">✅ Verified sellers only</button>';
anchor.insertAdjacentElement('afterend',row);
let on=false,ids=null;
async function load(){
 try{
  const{data,error}=await supabaseClient.from('profiles').select('id').eq('verification_status','verified');
  if(error)throw error;
  ids=new Set((data||[]).map(r=>String(r.id)));
 }catch(e){ids=null;}
}
const prev=window.renderListings;
window.renderListings=function(){
 const all=currentListings;
 if(on&&ids)currentListings=all.filter(l=>ids.has(String(l.seller_id)));
 try{prev.apply(this,arguments);}finally{currentListings=all;}
};
$('bqVerBtn').onclick=async()=>{
 on=!on;$('bqVerBtn').classList.toggle('on',on);
 if(on&&!ids)await load();
 if(on&&!ids){on=false;$('bqVerBtn').classList.remove('on');alert('Could not load verified sellers right now. Please try again.');}
 renderListings();
};
load();
})();
/* Banner ads: Advertise form, home banner, My ads, admin Banner ads */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString();
const dt=d=>d?new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'-';
async function getCfg(){
 const{data}=await supabaseClient.from('app_settings').select('key,value');
 const o={};(data||[]).forEach(r=>{o[r.key]=r.value;});
 return{price:parseFloat(o.banner_price_per_day)||5000,instr:(o.payment_instructions||'').trim()};
}
function fixLink(raw){
 const v=String(raw||'').trim();if(!v)return null;
 const d=v.replace(/[\s+()-]/g,'');
 if(/^\d{10,15}$/.test(d)){return 'https://wa.me/'+(d.startsWith('0')?'234'+d.slice(1):d);}
 if(/^https?:\/\//i.test(v))return v;
 if(/^[^\s]+\.[^\s]+$/.test(v))return 'https://'+v;
 return undefined;
}
function cropBanner(file){return new Promise(res=>{
 const img=new Image(),u=URL.createObjectURL(file);
 img.onload=()=>{const W=1200,H=400,r=Math.max(W/img.width,H/img.height),w=img.width*r,h=img.height*r;
  const c=document.createElement('canvas');c.width=W;c.height=H;
  c.getContext('2d').drawImage(img,(W-w)/2,(H-h)/2,w,h);URL.revokeObjectURL(u);
  c.toBlob(b=>res(b||file),'image/jpeg',0.85);};
 img.onerror=()=>{URL.revokeObjectURL(u);res(file);};
 img.src=u;});}

/* ---------- Home banner ---------- */
const box=document.createElement('div');box.id='bqAds';box.style.cssText='margin:0 12px 12px';
document.querySelector('.bq-chips').insertAdjacentElement('afterend',box);
let ads=[],shown=[],cur=0,timer=null,key='';
async function loadAds(){
 try{
  const{data}=await supabaseClient.from('ad_campaigns').select('id,title,image_url,video_url,link_url,states').eq('status','active').gt('expires_at',new Date().toISOString());
  ads=(data||[]).sort(()=>Math.random()-0.5);
 }catch(e){ads=[];}
 drawAds();
}
function show(i){
 cur=(i+shown.length)%shown.length;
 box.querySelectorAll('[data-ad]').forEach((im,j)=>{im.style.opacity=j===cur?1:0;im.style.pointerEvents=j===cur?'auto':'none';});
 const d=$('bqAdDots');
 if(d)d.innerHTML=shown.map((a,j)=>'<span style="display:inline-block;width:6px;height:6px;border-radius:50%;margin:0 2px;background:'+(j===cur?'#fff':'rgba(255,255,255,.4)')+'"></span>').join('');
 const a=shown[cur];
 try{const k='bqad'+a.id;if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,'1');supabaseClient.rpc('banner_view',{p_id:a.id}).then(()=>{},()=>{});}}catch(e){}
}
function drawAds(){
 const st=(typeof activeState!=='undefined')?activeState:'all';
 shown=ads.filter(a=>st==='all'||!a.states||!a.states.length||a.states.includes(st));
 const k=shown.map(a=>a.id).join(',');
 if(k===key&&box.firstChild)return;
 key=k;cur=0;clearInterval(timer);
 if(!shown.length){
  box.innerHTML='<div id="bqAdsEmpty" style="border:1px dashed #888;border-radius:12px;padding:14px;text-align:center;font-size:14px;cursor:pointer">📢 Advertise your business here<div style="font-size:12px;opacity:.7;margin-top:2px">Reach buyers across Nigeria. Tap to learn more.</div></div>';
  return;
 }
 box.innerHTML='<div style="position:relative;border-radius:12px;overflow:hidden;aspect-ratio:3/1;background:#222">'+
  shown.map((a,i)=>{const st='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:'+(i?0:1)+';transition:opacity .5s;'+(a.link_url?'cursor:pointer':'');return a.video_url?'<video data-ad="'+a.id+'" src="'+esc(a.video_url)+'" poster="'+esc(a.image_url)+'" muted autoplay loop playsinline preload="metadata" style="'+st+'"></video>':'<img data-ad="'+a.id+'" src="'+esc(a.image_url)+'" alt="'+esc(a.title)+'" style="'+st+'">';}).join('')+
  '<span style="position:absolute;top:6px;left:6px;background:rgba(0,0,0,.6);color:#fff;font-size:10px;padding:2px 7px;border-radius:999px">Sponsored</span>'+
  (shown.length>1?'<div id="bqAdDots" style="position:absolute;bottom:6px;left:0;right:0;text-align:center"></div>':'')+
  '</div><div style="text-align:right;font-size:12px;margin-top:4px"><a id="bqAdsHere" style="color:#ff6b00;cursor:pointer">📢 Advertise here</a></div>';
 show(0);
 try{box.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{});});}catch(e){}
 if(shown.length>1)timer=setInterval(()=>show(cur+1),5000);
}
box.onclick=e=>{
 if(e.target.closest('#bqAdsHere,#bqAdsEmpty')){openForm();return;}
 const im=e.target.closest('[data-ad]');if(!im)return;
 const a=shown.find(x=>x.id===im.dataset.ad);
 if(!a||!a.link_url)return;
 supabaseClient.rpc('banner_click',{p_id:a.id}).then(()=>{},()=>{});
 window.open(a.link_url,'_blank','noopener');
};
const prevR=window.renderListings;
window.renderListings=function(){prevR.apply(this,arguments);try{drawAds();}catch(e){}};
loadAds();

/* ---------- Advertise form ---------- */
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="adFormOverlay" style="z-index:10001"><div class="modal" style="color:#222"><span class="close" id="adFormClose">✕</span><h3>Advertise on BuyQora</h3><p style="font-size:13.5px;line-height:1.5;margin-bottom:10px">Show your banner on the home screen to buyers in the states you choose. Your ad goes live after we confirm your payment.</p><p class="error" id="adFormError"></p>'+
'<label>Ad title</label><input id="adTitle" maxlength="60" placeholder="e.g. Ada Fashion Store - New arrivals">'+
'<label>Banner image (wide, best size 1200 x 400)</label><input type="file" id="adImage" accept="image/*"><img id="adPrev" alt="" style="display:none;width:100%;aspect-ratio:3/1;object-fit:cover;border-radius:10px;margin-bottom:12px">'+
'<label>Video (optional, up to 20 MB, plays muted on the banner)</label><input type="file" id="adVideo" accept="video/*" style="margin-bottom:12px">'+
'<label>Link when tapped (optional)</label><input id="adLink" placeholder="WhatsApp number or website link">'+
'<label>Show in</label><div id="adStates" style="max-height:150px;overflow:auto;border:1px solid #ddd;border-radius:8px;padding:8px;margin-bottom:12px"></div>'+
'<label>Duration</label><select id="adDays"><option value="1">1 day</option><option value="7" selected>7 days</option><option value="14">14 days</option><option value="30">30 days</option></select>'+
'<div id="adTotal" style="font-size:16px;font-weight:bold;color:#ff6b00;margin:4px 0 12px"></div><div id="adPayInfo" style="font-size:14px;line-height:1.6;margin-bottom:10px"></div>'+
'<label>Payment reference</label><input id="adRef" placeholder="Sender name or transaction ID"><button class="button" id="adSubmit">I have paid, submit ad</button></div></div>');
$('adFormClose').onclick=()=>$('adFormOverlay').classList.remove('show');
let cfg={price:5000,instr:''},blob=null;
function renderStates(){
 $('adStates').innerHTML='<label style="display:flex;gap:8px;align-items:center;margin-bottom:6px;font-weight:bold"><input type="checkbox" id="adAll" checked style="width:auto;margin:0"> All states</label>'+
 BUYQORA_STATES.map(s=>'<label style="display:flex;gap:8px;align-items:center;margin-bottom:6px"><input type="checkbox" class="adSt" value="'+esc(s)+'" style="width:auto;margin:0"> '+esc(s)+'</label>').join('');
}
$('adStates').onchange=e=>{
 const all=$('adAll'),sts=[...document.querySelectorAll('.adSt')];
 if(e.target===all&&all.checked)sts.forEach(x=>x.checked=false);
 else if(e.target!==all&&e.target.checked)all.checked=false;
 if(!sts.some(x=>x.checked))all.checked=true;
};
function total(){return cfg.price*parseInt($('adDays').value,10);}
function showTotal(){$('adTotal').textContent='Total: '+naira(total())+' ('+naira(cfg.price)+' per day)';}
$('adDays').onchange=showTotal;
$('adImage').onchange=async()=>{
 const f=$('adImage').files[0];blob=null;$('adPrev').style.display='none';
 if(!f)return;
 blob=await cropBanner(f);
 $('adPrev').src=URL.createObjectURL(blob);$('adPrev').style.display='block';
};
async function openForm(){
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){openAuth('login');return;}
 cfg=await getCfg();
 $('adFormError').style.display='none';
 ['adTitle','adLink','adRef'].forEach(id=>$(id).value='');
 $('adImage').value='';$('adVideo').value='';blob=null;$('adPrev').style.display='none';$('adDays').value='7';
 renderStates();showTotal();
 $('adPayInfo').innerHTML=cfg.instr?'<p><b>Pay by bank transfer to:</b></p><p style="white-space:pre-wrap;background:#f7f7f7;border-radius:8px;padding:10px">'+esc(cfg.instr)+'</p>':'<p style="color:#c0392b">Payment details are not set up yet. Please contact support.</p>';
 $('adFormOverlay').classList.add('show');
}
window.openAdForm=openForm;
$('adSubmit').onclick=async()=>{
 const err=$('adFormError');err.style.display='none';
 const bad=m=>{err.textContent=m;err.style.display='block';};
 const title=$('adTitle').value.trim(),ref=$('adRef').value.trim(),link=fixLink($('adLink').value);
 if(title.length<3)return bad('Enter an ad title.');
 if(!blob)return bad('Choose a banner image.');
 if($('adVideo').files[0]&&$('adVideo').files[0].size>20*1024*1024)return bad('The video is too big. Maximum 20 MB.');
 if(link===undefined)return bad('The link is not valid. Use a WhatsApp number or a website address.');
 if(!cfg.instr)return bad('Payment details are not set up yet. Please contact support.');
 if(ref.length<3)return bad('Enter your payment reference (sender name or transaction ID).');
 const b=$('adSubmit');b.disabled=true;b.textContent='Submitting...';
 const reset=()=>{b.disabled=false;b.textContent='I have paid, submit ad';};
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){reset();return;}
 const path=session.user.id+'/'+Date.now()+'.jpg';
 const{error:ue}=await supabaseClient.storage.from('ad-banners').upload(path,blob,{contentType:'image/jpeg'});
 if(ue){reset();return bad('Image upload failed: '+ue.message);}
 const image_url=supabaseClient.storage.from('ad-banners').getPublicUrl(path).data.publicUrl;
 let video_url=null;
 const vf=$('adVideo').files[0];
 if(vf){
  const ext=(vf.name.split('.').pop()||'mp4').toLowerCase().replace(/[^a-z0-9]/g,'')||'mp4';
  const vpath=session.user.id+'/'+Date.now()+'.'+ext;
  const{error:ve}=await supabaseClient.storage.from('ad-videos').upload(vpath,vf,{contentType:vf.type||'video/mp4'});
  if(ve){reset();return bad('Video upload failed: '+ve.message);}
  video_url=supabaseClient.storage.from('ad-videos').getPublicUrl(vpath).data.publicUrl;
 }
 const states=$('adAll').checked?[]:[...document.querySelectorAll('.adSt:checked')].map(x=>x.value);
 const{data:ad,error:ae}=await supabaseClient.from('ad_campaigns').insert({title,image_url,video_url,media_type:video_url?'video':'image',link_url:link,states,days:parseInt($('adDays').value,10)}).select('id,amount').single();
 if(ae){reset();return bad('Could not create ad: '+ae.message);}
 const{error:pe}=await supabaseClient.from('payments').insert({user_id:session.user.id,purpose:'banner',related_id:ad.id,amount:ad.amount,reference:ref,status:'submitted'});
 reset();
 if(pe)return bad('Ad saved but the payment record failed: '+pe.message+'. Please contact support.');
 $('adFormOverlay').classList.remove('show');
 alert('Ad submitted. It goes live once we confirm your payment.');
};

/* ---------- My ads ---------- */
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="myAdsOverlay" style="z-index:10000"><div class="modal" style="color:#222"><span class="close" id="myAdsClose">✕</span><h3>My ads</h3><div id="myAdsList"></div></div></div>');
$('myAdsClose').onclick=()=>$('myAdsOverlay').classList.remove('show');
async function openMyAds(){
 const l=$('myAdsList');l.innerHTML='<p style="color:#999">Loading...</p>';
 $('myAdsOverlay').classList.add('show');
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){l.innerHTML='<p>Please log in.</p>';return;}
 const{data,error}=await supabaseClient.from('ad_campaigns').select('*').eq('advertiser_id',session.user.id).order('created_at',{ascending:false});
 if(error){l.innerHTML='<p style="color:#c0392b">'+esc(error.message)+'</p>';return;}
 if(!data.length){l.innerHTML='<p style="color:#999">You have no ads yet.</p>';return;}
 const{data:py}=await supabaseClient.from('payments').select('related_id,status').eq('purpose','banner').in('related_id',data.map(r=>r.id));
 const paid={};(py||[]).forEach(p=>{paid[p.related_id]=p.status;});
 l.innerHTML=data.map(r=>{
  let t;
  if(r.status==='active'&&new Date(r.expires_at)>new Date())t='🟢 Live until '+dt(r.expires_at);
  else if(r.status==='pending_payment')t=paid[r.id]?'⏳ Payment submitted, awaiting confirmation':'Awaiting payment';
  else if(r.status==='active'||r.status==='expired')t='Ended '+dt(r.expires_at);
  else if(r.status==='rejected')t='Not approved. Contact support if you paid.';
  else t='Paused by BuyQora';
  return '<div style="padding:12px 0;border-bottom:1px solid #eee"><img src="'+esc(r.image_url)+'" alt="" style="width:100%;aspect-ratio:3/1;object-fit:cover;border-radius:8px"><div style="font-weight:bold;margin-top:6px">'+esc(r.title)+'</div><div style="font-size:13px;color:#666">'+r.days+' day(s) · '+naira(r.amount)+'</div><div style="font-size:13px;margin-top:2px">'+t+'</div><div style="font-size:12.5px;color:#666;margin-top:2px">👁 '+r.views+' views · 👆 '+r.clicks+' taps</div></div>';
 }).join('');
}
const lo=$('bqLogout');
if(lo){
 lo.insertAdjacentHTML('beforebegin','<button class="button" id="bqAdBtn" style="margin-top:10px;background:#8e24aa">📢 Advertise on BuyQora</button><button class="button" id="bqMyAds" style="margin-top:10px;background:#555">My ads</button>');
 $('bqAdBtn').onclick=()=>{closeProfile();openForm();};
 $('bqMyAds').onclick=()=>{closeProfile();openMyAds();};
}

/* ---------- Admin: Banner ads ---------- */
const sty=document.createElement('style');
sty.textContent='.modal-overlay#adsAdmOverlay>.modal{position:fixed !important;inset:0 !important;width:100% !important;height:100% !important;max-width:none !important;max-height:none !important;margin:0 !important;border-radius:0 !important;box-sizing:border-box !important;overflow-y:auto !important;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px calc(env(safe-area-inset-bottom,0px) + 12px) !important}';
document.head.appendChild(sty);
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="adsAdmOverlay" style="z-index:10000"><div class="modal" style="color:#222"><span class="close" id="adsAdmClose">✕</span><h3>Banner ads</h3><details style="margin-bottom:12px"><summary style="cursor:pointer;font-weight:bold;color:#0277bd;padding:6px 0">⚙️ Banner price</summary><label style="margin-top:8px">Price per day (₦)</label><input type="number" id="adsAdmPrice" inputmode="numeric"><button class="button" id="adsAdmSave">Save price</button></details><div class="filter-row" id="adsAdmTabs" style="justify-content:flex-start"><div class="filter-chip active" data-t="pending">Pending</div><div class="filter-chip" data-t="active">Active</div><div class="filter-chip" data-t="expired">Expired</div><div class="filter-chip" data-t="other">Rejected</div></div><div id="adsAdmList"></div></div></div>');
$('adsAdmClose').onclick=()=>$('adsAdmOverlay').classList.remove('show');
let tab='pending',rows=[],pays={},names={};
function grp(r){
 if(r.status==='pending_payment')return 'pending';
 if(r.status==='active')return new Date(r.expires_at)>new Date()?'active':'expired';
 if(r.status==='expired')return 'expired';
 return 'other';
}
function bt(a,id,t,c){return '<button data-a="'+a+'" data-id="'+id+'" style="background:'+c+';color:#fff;border:0;border-radius:6px;padding:7px 12px;font-size:12px;font-weight:bold;margin:6px 6px 0 0">'+t+'</button>';}
function admRender(){
 const l=$('adsAdmList'),f=rows.filter(r=>grp(r)===tab);
 if(!f.length){l.innerHTML='<p style="color:#999">None in this list.</p>';return;}
 l.innerHTML=f.map(r=>{
  const p=pays[r.id],g=grp(r);
  const pl=p?'💳 '+naira(p.amount)+' · Ref: <b>'+esc(p.reference)+'</b> · '+esc(p.status):'💳 No payment submitted';
  let b='';
  if(g==='pending'){
   if(p&&p.status==='submitted')b+=bt('paid',r.id,'Payment received &amp; activate','#2e7d32');
   else if(p&&p.status==='confirmed')b+=bt('activate',r.id,'Activate','#2e7d32');
   b+=bt('reject',r.id,'Reject','#c0392b');
  }else if(g==='active'){
   b+=bt('extend',r.id,'Extend +7 days','#0277bd')+bt('suspend',r.id,'Suspend','#777');
  }else if(r.status==='suspended'){
   b+=bt('reinstate',r.id,'Reinstate','#2e7d32');
  }
  return '<div style="padding:14px 0;border-bottom:1px solid #eee"><img src="'+esc(r.image_url)+'" alt="" style="width:100%;aspect-ratio:3/1;object-fit:cover;border-radius:8px"><div style="font-weight:bold;font-size:15px;margin-top:6px">'+esc(r.title)+'</div><div style="color:#666;font-size:13px">Advertiser: '+esc(names[r.advertiser_id]||'')+'</div><div style="font-size:13px">'+r.days+' day(s) · '+naira(r.amount)+' · '+((r.states&&r.states.length)?esc(r.states.join(', ')):'All states')+'</div><div style="font-size:12.5px;color:#666;word-break:break-all">Link: '+esc(r.link_url||'none')+'</div><div style="font-size:12.5px;color:#666">'+(r.starts_at?'Starts '+dt(r.starts_at)+' · Expires '+dt(r.expires_at)+' · ':'Requested '+dt(r.created_at)+' · ')+'👁 '+r.views+' · 👆 '+r.clicks+'</div><div style="background:#f7f7f7;border-radius:8px;padding:6px 10px;font-size:12.5px;margin-top:6px">'+pl+'</div>'+b+'</div>';
 }).join('');
}
async function admLoad(){
 $('adsAdmList').innerHTML='<p style="color:#999">Loading...</p>';
 const{data,error}=await supabaseClient.from('ad_campaigns').select('*').order('created_at',{ascending:false}).limit(200);
 if(error){$('adsAdmList').innerHTML='<p style="color:#c0392b">'+esc(error.message)+'</p>';return;}
 rows=data||[];pays={};
 if(rows.length){
  const{data:py}=await supabaseClient.from('payments').select('id,related_id,amount,reference,status').eq('purpose','banner').in('related_id',rows.map(r=>r.id));
  (py||[]).forEach(p=>{pays[p.related_id]=p;});
 }
 for(const uid of [...new Set(rows.map(r=>r.advertiser_id))]){names[uid]=await getProfileName(uid);}
 admRender();
}
$('adsAdmTabs').onclick=e=>{
 const c=e.target.closest('.filter-chip');if(!c)return;
 tab=c.dataset.t;
 document.querySelectorAll('#adsAdmTabs .filter-chip').forEach(x=>x.classList.toggle('active',x===c));
 admRender();
};
async function note(r,t,m){try{await supabaseClient.from('notifications').insert({user_id:r.advertiser_id,title:t,message:m});}catch(x){}}
$('adsAdmList').onclick=async e=>{
 const b=e.target.closest('button[data-a]');if(!b)return;
 const r=rows.find(x=>x.id===b.dataset.id);if(!r)return;
 const a=b.dataset.a;
 b.disabled=true;
 let err=null;
 if(a==='paid'){
  if(!confirm('Have you checked your bank and received '+naira(r.amount)+'? This will start the ad "'+r.title+'".')){b.disabled=false;return;}
  const{data:{session}}=await supabaseClient.auth.getSession();
  ({error:err}=await supabaseClient.from('payments').update({status:'confirmed',confirmed_by:session.user.id,confirmed_at:new Date().toISOString()}).eq('id',pays[r.id].id));
  if(!err)({error:err}=await supabaseClient.rpc('activate_banner',{p_id:r.id}));
  if(!err)await note(r,'Your ad is live','Payment confirmed. Your banner "'+r.title+'" is now showing on BuyQora.');
 }else if(a==='activate'){
  ({error:err}=await supabaseClient.rpc('activate_banner',{p_id:r.id}));
  if(!err)await note(r,'Your ad is live','Your banner "'+r.title+'" is now showing on BuyQora.');
 }else if(a==='reject'){
  if(!confirm('Reject this ad? If the advertiser already paid, you must refund them yourself.')){b.disabled=false;return;}
  ({error:err}=await supabaseClient.from('ad_campaigns').update({status:'rejected'}).eq('id',r.id));
  if(!err)await note(r,'Ad not approved','We could not approve your banner "'+r.title+'". Contact support if you paid.');
 }else if(a==='suspend'){
  if(!confirm('Suspend this ad?')){b.disabled=false;return;}
  ({error:err}=await supabaseClient.from('ad_campaigns').update({status:'suspended'}).eq('id',r.id));
 }else if(a==='reinstate'){
  ({error:err}=await supabaseClient.from('ad_campaigns').update({status:'active'}).eq('id',r.id));
 }else if(a==='extend'){
  const nx=new Date(new Date(r.expires_at).getTime()+7*86400000).toISOString();
  ({error:err}=await supabaseClient.from('ad_campaigns').update({expires_at:nx}).eq('id',r.id));
 }
 if(err){alert('Could not update: '+err.message);b.disabled=false;return;}
 admLoad();loadAds();
};
$('adsAdmSave').onclick=async()=>{
 const v=parseFloat($('adsAdmPrice').value);
 if(isNaN(v)||v<=0){alert('Enter a valid price.');return;}
 const b=$('adsAdmSave');b.disabled=true;
 const now=new Date().toISOString();
 let{data,error}=await supabaseClient.from('app_settings').update({value:String(v),updated_at:now}).eq('key','banner_price_per_day').select();
 if(!error&&(!data||!data.length))({error}=await supabaseClient.from('app_settings').insert({key:'banner_price_per_day',value:String(v)}));
 b.disabled=false;
 if(error){alert('Could not save: '+error.message);return;}
 alert('Price saved. New ads will use it.');
};
const anc=$('bqLpAdmin')||$('bqPromoAdmin')||document.querySelector('#adminOverlay .modal h3');
if(anc){
 anc.insertAdjacentHTML('afterend','<button class="button" id="bqAdsAdmin" style="margin-bottom:12px;background:#d81b60">📢 Banner ads</button>');
 $('bqAdsAdmin').onclick=async()=>{
  $('adsAdmOverlay').classList.add('show');
  const c=await getCfg();$('adsAdmPrice').value=c.price;
  admLoad();
 };
}
})();
/* Reviews & ratings */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const dt=d=>d?new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';
const stars=n=>{const r=Math.round(n||0);return '★'.repeat(r)+'☆'.repeat(5-r);};
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="revOverlay" style="z-index:10002"><div class="modal" style="color:#222"><span class="close" id="revClose">✕</span><h3 id="revTitle">Reviews</h3><div id="revSum" style="font-size:15px;margin:8px 0 12px"></div><div id="revForm"></div><div id="revList"></div></div></div>');
$('revClose').onclick=()=>$('revOverlay').classList.remove('show');
let sid=null,sname='',pick=0,mine=null;

async function getSummary(id){
 try{const{data}=await supabaseClient.from('seller_ratings').select('avg_rating,review_count').eq('seller_id',id).maybeSingle();return data;}catch(e){return null;}
}
function sumText(s){return s&&s.review_count>0?'<span style="color:#f5a623">'+stars(s.avg_rating)+'</span> <b>'+Number(s.avg_rating).toFixed(1)+'</b> ('+s.review_count+' review'+(s.review_count>1?'s':'')+')':'No reviews yet';}

function drawPick(){
 document.querySelectorAll('#revStars button').forEach(b=>{b.style.color=(+b.dataset.s<=pick)?'#f5a623':'#bbb';});
}
async function openReviews(id,name){
 sid=id;sname=name||'this seller';pick=0;mine=null;
 $('revTitle').textContent='Reviews: '+sname;
 $('revSum').textContent='Loading...';$('revForm').innerHTML='';$('revList').innerHTML='';
 $('revOverlay').classList.add('show');
 const{data:{session}}=await supabaseClient.auth.getSession();
 const[{data:rows,error},sum]=await Promise.all([
  supabaseClient.from('reviews').select('id,reviewer_id,rating,comment,created_at').eq('seller_id',id).order('created_at',{ascending:false}).limit(100),
  getSummary(id)
 ]);
 if(error){$('revSum').textContent='';$('revList').innerHTML='<p style="color:#c0392b">'+esc(error.message)+'</p>';return;}
 $('revSum').innerHTML=sumText(sum);
 const list=rows||[];
 const names={};
 for(const u of [...new Set(list.map(r=>r.reviewer_id))]){names[u]=await getProfileName(u);}
 const me=session?session.user.id:null;
 mine=me?list.find(r=>r.reviewer_id===me):null;
 if(mine)pick=mine.rating;
 if(!me){
  $('revForm').innerHTML='<button class="button" id="revLogin">Log in to leave a review</button>';
  $('revLogin').onclick=()=>{$('revOverlay').classList.remove('show');openAuth('login');};
 }else if(me===id){
  $('revForm').innerHTML='<p style="color:#777;font-size:13px">You cannot review yourself.</p>';
 }else{
  $('revForm').innerHTML='<div style="background:#f7f7f7;border-radius:10px;padding:12px;margin-bottom:12px"><div style="font-weight:bold;margin-bottom:6px">'+(mine?'Update your review':'Rate this seller')+'</div><div id="revStars" style="font-size:34px;line-height:1;margin-bottom:8px">'+[1,2,3,4,5].map(n=>'<button type="button" data-s="'+n+'" style="background:none;border:0;font-size:34px;padding:0 4px;cursor:pointer">★</button>').join('')+'</div><textarea id="revComment" maxlength="500" placeholder="Share your experience (optional)" style="width:100%;min-height:70px;margin-bottom:8px"></textarea><p class="error" id="revErr"></p><button class="button" id="revSend">'+(mine?'Update review':'Submit review')+'</button></div>';
  $('revComment').value=mine&&mine.comment?mine.comment:'';
  drawPick();
  $('revStars').onclick=e=>{const b=e.target.closest('button[data-s]');if(!b)return;pick=+b.dataset.s;drawPick();};
  $('revSend').onclick=async()=>{
   const err=$('revErr');err.style.display='none';
   if(pick<1){err.textContent='Tap a star to choose your rating.';err.style.display='block';return;}
   const b=$('revSend');b.disabled=true;
   const{error:ue}=await supabaseClient.from('reviews').upsert({seller_id:id,reviewer_id:me,rating:pick,comment:$('revComment').value.trim()||null},{onConflict:'seller_id,reviewer_id'});
   b.disabled=false;
   if(ue){err.textContent='Could not save: '+ue.message;err.style.display='block';return;}
   openReviews(id,sname);refreshLine();
  };
 }
 if(!list.length){$('revList').innerHTML='<p style="color:#999">No reviews yet. Be the first.</p>';return;}
 $('revList').innerHTML=list.map(r=>{
  const own=r.reviewer_id===me;
  const del=(own||isAdmin)?'<a data-del="'+r.id+'" style="color:#c0392b;cursor:pointer;font-size:12.5px;float:right">'+(own?'Delete':'Remove')+'</a>':'';
  return '<div style="padding:12px 0;border-bottom:1px solid #eee">'+del+'<div style="font-weight:bold">'+esc(names[r.reviewer_id]||'User')+(own?' (you)':'')+'</div><div style="color:#f5a623;font-size:15px">'+stars(r.rating)+' <span style="color:#999;font-size:12px">'+dt(r.created_at)+'</span></div>'+(r.comment?'<div style="font-size:14px;margin-top:4px;white-space:pre-wrap">'+esc(r.comment)+'</div>':'')+'</div>';
 }).join('');
}
$('revList').onclick=async e=>{
 const a=e.target.closest('[data-del]');if(!a)return;
 if(!confirm('Delete this review?'))return;
 const{error}=await supabaseClient.from('reviews').delete().eq('id',a.dataset.del);
 if(error){alert('Could not delete: '+error.message);return;}
 openReviews(sid,sname);refreshLine();
};

/* rating line on the listing screen */
async function refreshLine(){
 const t=$('bqRateTxt');if(!t||!window.currentDetailListing)return;
 const s=await getSummary(currentDetailListing.seller_id);
 t.innerHTML=sumText(s);
}
function addLine(l){
 const sel=$('dSeller');
 if(!sel||$('bqRate'))return;
 sel.parentElement.insertAdjacentHTML('afterend','<div id="bqRate" style="margin:6px 0 10px;font-size:14px"><span id="bqRateTxt" style="color:#999">Loading rating...</span> <a id="bqRateLink" style="color:#ff6b00;cursor:pointer;font-weight:bold;margin-left:6px">Reviews</a></div>');
 $('bqRateLink').onclick=()=>openReviews(l.seller_id,($('dSeller')&&$('dSeller').textContent!=='...')?$('dSeller').textContent:'this seller');
 refreshLine();
}
const od=window.openDetail;
window.openDetail=async function(l){
 const r=await od.apply(this,arguments);
 try{addLine(l);}catch(e){}
 return r;
};
})();
/* Fix: rating line on listing screen */
(function(){
const $=id=>document.getElementById(id);
const stars=n=>{const r=Math.round(n||0);return '★'.repeat(r)+'☆'.repeat(5-r);};
async function fill(){
 const t=$('bqRateTxt');
 if(!t||t.dataset.f||typeof currentDetailListing==='undefined'||!currentDetailListing)return;
 t.dataset.f='1';
 let d=null;
 try{({data:d}=await supabaseClient.from('seller_ratings').select('avg_rating,review_count').eq('seller_id',currentDetailListing.seller_id).maybeSingle());}catch(e){}
 t.innerHTML=d&&d.review_count>0?'<span style="color:#f5a623">'+stars(d.avg_rating)+'</span> <b>'+Number(d.avg_rating).toFixed(1)+'</b> ('+d.review_count+' review'+(d.review_count>1?'s':'')+')':'No reviews yet';
}
new MutationObserver(fill).observe($('detailContent'),{childList:true,subtree:true});
new MutationObserver(()=>{
 if(!$('revOverlay').classList.contains('show')){const t=$('bqRateTxt');if(t){delete t.dataset.f;fill();}}
}).observe($('revOverlay'),{attributes:true,attributeFilter:['class']});
})();

/* Phone alerts (web push) */
(function(){
const $=id=>document.getElementById(id);
const VAPID='BBi-GQBfLogfGYbiqT7vNTSCfm7T8zTOOp6LYqAlbhRJaSSu8x0-AVa_vDWsODJF_TY3wGHNusgKI5c1iagj9gw';
function toKey(s){const p='='.repeat((4-s.length%4)%4);const raw=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...raw].map(c=>c.charCodeAt(0)));}
const lo=$('bqLogout');
if(!lo)return;
lo.insertAdjacentHTML('beforebegin','<button class="button" id="bqPush" style="margin-top:10px;background:#00897b">🔔 Turn on phone alerts</button>');
async function getReg(){
 let r=await navigator.serviceWorker.getRegistration();
 if(!r)r=await navigator.serviceWorker.register('service-worker.js');
 await navigator.serviceWorker.ready;
 return r;
}
$('bqPush').onclick=async()=>{
 const b=$('bqPush');
 try{
  if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window)){alert('Phone alerts are not supported on this browser. Try Chrome on Android.');return;}
  const{data:{session}}=await supabaseClient.auth.getSession();
  if(!session){alert('Please log in first.');return;}
  const perm=await Notification.requestPermission();
  if(perm!=='granted'){alert('Alerts were not allowed. You can allow them in your phone browser settings.');return;}
  b.disabled=true;b.textContent='Turning on...';
  const r=await getReg();
  let sub=await r.pushManager.getSubscription();
  if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:toKey(VAPID)});
  const j=sub.toJSON();
  const{error}=await supabaseClient.from('push_subscriptions').upsert({user_id:session.user.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:'endpoint'});
  if(error){b.textContent='🔔 Turn on phone alerts';alert('Could not save: '+error.message);return;}
  b.textContent='🔔 Phone alerts are on';
  alert('Phone alerts are on.');
 }catch(e){b.textContent='🔔 Turn on phone alerts';alert('Could not turn on alerts: '+e.message);}
 finally{b.disabled=false;}
};
})();

/* Bigger back arrow + phone back button closes the open screen */
(function(){
const css=document.createElement('style');
css.textContent='.modal>.close,#subClose{display:inline-flex!important;align-items:center;justify-content:center;min-width:52px;height:52px;font-size:40px!important;line-height:1;font-weight:700;margin:0 6px 0 -8px!important;cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:50%}'+
'.modal>.close:active,#subClose:active{background:rgba(128,128,128,.25)}'+
'#bqVClose{min-width:52px;height:52px;font-size:38px!important;display:inline-flex!important;align-items:center;justify-content:center}';
document.head.appendChild(css);

const stack=[];let ignore=0;
function openIds(){
 const ids=[...document.querySelectorAll('.modal-overlay.show')].map(e=>e.id).filter(Boolean);
 const v=document.getElementById('bqViewer');
 if(v&&getComputedStyle(v).display!=='none')ids.push('bqViewer');
 return ids;
}
function closeEl(id){
 if(id==='bqViewer'){
  const b=document.getElementById('bqVClose');
  if(b)b.click();else document.getElementById('bqViewer').style.display='none';
  return;
 }
 const el=document.getElementById(id);
 if(!el)return;
 const c=el.querySelector('.close,[id$="Close"]');
 if(c)c.click();else el.classList.remove('show');
}
function sync(){
 const now=openIds();
 now.forEach(id=>{
  if(!stack.includes(id)){stack.push(id);try{history.pushState({bqOv:id},'');}catch(e){}}
 });
 const gone=stack.filter(id=>!now.includes(id));
 if(gone.length){
  gone.forEach(id=>stack.splice(stack.indexOf(id),1));
  let n=gone.length;
  if(gone.includes('subOverlay')&&window.bqGetView&&window.__bqLast){
   const v=window.bqGetView();
   if(JSON.stringify(v)!==window.__bqLast.key){
    try{history.replaceState({bqOv:'subOverlay',cat:v.cat,prev:window.__bqLast.view},'');}catch(e){}
    n--;
   }
  }
  if(n>0){
   ignore++;
   try{history.go(-n);}catch(e){ignore=Math.max(0,ignore-1);}
   setTimeout(()=>{ignore=0;},500);
  }
 }
}
try{if(history.state&&history.state.bqOv)history.replaceState(null,'');}catch(e){}
window.addEventListener('popstate',(ev)=>{
 if(ignore>0){ignore--;window.__bqConsumed=true;return;}
 const top=stack.pop();
 if(top){window.__bqConsumed=true;closeEl(top);return;}
 if(ev&&ev.state&&ev.state.bqOv){
  window.__bqConsumed=true;
  const s0=ev.state;
  if(s0.bqOv==='subOverlay'&&s0.cat&&window.bqOpenPicker){
   try{if(s0.prev&&window.bqRestoreView)window.bqRestoreView(s0.prev);}catch(e){}
   stack.push('subOverlay');
   try{window.bqOpenPicker(s0.cat);}catch(e){}
  }else{try{history.back();}catch(e){}}
 }
});
setInterval(sync,200);
})();

/* Chat header layout, live chat refresh, and stay on the same screen after refresh */
(function(){
const css=document.createElement('style');
css.textContent='#chatOverlay .modal{display:grid!important;grid-template-columns:auto 1fr auto auto;grid-template-rows:auto minmax(0,1fr) auto;align-items:center;column-gap:8px}'+
'#chatOverlay .modal>.close{grid-column:1;grid-row:1;margin:0 0 0 -8px!important}'+
'#chatOverlay #chatTitle{grid-column:2;grid-row:1;margin:0!important;font-size:18px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'#chatOverlay #chatBlockBtn{grid-column:3;grid-row:1;float:none!important;margin:0!important}'+
'#chatOverlay button[onclick="reportCurrentChatUser()"]{grid-column:4;grid-row:1;float:none!important;margin:0!important}'+
'#chatOverlay .modal>div[style*="clear"]{display:none!important}'+
'#chatOverlay #chatMessages{grid-column:1/-1;grid-row:2;min-height:0}'+
'#chatOverlay .modal>div:last-child{grid-column:1/-1;grid-row:3}';
document.head.appendChild(css);

/* live refresh of messages while a chat is open */
setInterval(async()=>{
 try{
  if(document.hidden)return;
  const ov=document.getElementById('chatOverlay');
  if(!ov||!ov.classList.contains('show'))return;
  if(typeof currentChat==='undefined'||!currentChat||typeof loadChatMessages!=='function')return;
  const box=document.getElementById('chatMessages');
  const atBottom=box.scrollHeight-box.scrollTop-box.clientHeight<40;
  const st=box.scrollTop;
  await loadChatMessages();
  if(!atBottom)box.scrollTop=st;
 }catch(e){}
},5000);

/* remember the open screen so a page refresh brings the person back to it */
const KEY='bqScreen';
const OPEN={profileOverlay:'openProfile',favoritesOverlay:'openFavorites',notifOverlay:'openNotifications',inboxOverlay:'openInbox'};
function save(){
 try{
  const shown=[...document.querySelectorAll('.modal-overlay.show')].map(e=>e.id);
  if(!shown.length){sessionStorage.removeItem(KEY);return;}
  if(shown.includes('chatOverlay')&&typeof currentChat!=='undefined'&&currentChat){
   sessionStorage.setItem(KEY,JSON.stringify({t:'chat',c:currentChat}));return;
  }
  const id=shown.find(i=>OPEN[i]);
  if(id&&shown.length===1)sessionStorage.setItem(KEY,JSON.stringify({t:id}));
  else sessionStorage.removeItem(KEY);
 }catch(e){}
}
let restored=false;
setInterval(()=>{if(restored)save();},500);
setTimeout(async()=>{
 try{
  const raw=sessionStorage.getItem(KEY);
  if(raw){
   const s=JSON.parse(raw);
   if(s.t==='chat'&&s.c&&typeof openChat==='function')await openChat(s.c.listingId,s.c.listingTitle,s.c.otherUserId);
   else if(OPEN[s.t]&&typeof window[OPEN[s.t]]==='function')await window[OPEN[s.t]]();
  }
 }catch(e){}
 restored=true;
},1500);
})();


/* Back button goes back one step at a time through searches, categories and filters */
(function(){
if(!window.bqGetView||!window.bqSetView||typeof window.renderListings!=='function')return;
const key=v=>JSON.stringify(v);
let lastKey=key(window.bqGetView()),timer=null,restoring=false;
window.__bqLast={key:lastKey,view:window.bqGetView()};
window.bqRestoreView=function(v){
 clearTimeout(timer);
 restoring=true;
 try{window.bqSetView(v);}catch(e){}
 lastKey=key(window.bqGetView());
 window.__bqLast={key:lastKey,view:window.bqGetView()};
 restoring=false;
};
try{if(!history.state)history.replaceState({bqView:window.bqGetView()},'');}catch(e){}
const orig=window.renderListings;
function commit(){
 const v=window.bqGetView(),k=key(v);
 if(k===lastKey)return;
 lastKey=k;
 window.__bqLast={key:k,view:v};
 try{history.pushState({bqView:v},'');}catch(e){}
}
window.renderListings=function(){
 const r=orig.apply(this,arguments);
 if(!restoring){clearTimeout(timer);timer=setTimeout(commit,700);}
 return r;
};
window.addEventListener('popstate',ev=>{
 if(window.__bqConsumed){window.__bqConsumed=false;return;}
 const st=ev&&ev.state;
 if(st&&st.bqView){
  window.bqRestoreView(st.bqView);
 }
});
})();

/* Product page, top half: photo count, location row, Call button, chat with the seller, seller time on BuyQora */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const ago=d=>{const s=(Date.now()-new Date(d))/1000;if(!(s>=0))return '';if(s<3600)return Math.max(1,Math.round(s/60))+' min ago';if(s<86400)return Math.round(s/3600)+' hr ago';const n=Math.round(s/86400);if(n<30)return n+' day'+(n===1?'':'s')+' ago';const m=Math.round(n/30);if(m<12)return m+' month'+(m===1?'':'s')+' ago';const y=Math.round(n/365);return y+' year'+(y===1?'':'s')+' ago';};
const css=document.createElement('style');
css.textContent='.bq-photocount{position:absolute;left:10px;bottom:10px;background:rgba(0,0,0,.6);color:#fff;font-size:13px;font-weight:700;padding:4px 10px;border-radius:99px}'+
'.bq-locrow{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:10px 0 4px;color:#5d6d64;font-size:14px}'+
'.bq-badge2{background:#e8f5ee;color:#0b6b3a;font-weight:700;font-size:12.5px;padding:4px 10px;border-radius:99px;white-space:nowrap}'+
'.bq-call{display:flex;align-items:center;justify-content:center;gap:8px;background:#0b6b3a;color:#fff!important;text-decoration:none;font-weight:700;font-size:17px;border-radius:12px;padding:13px;margin:10px 0}'+
'.bq-chatbox{background:#f5f7f6;border:1px solid #e3ebe6;border-radius:14px;padding:14px;margin:12px 0}'+
'.bq-chatbox h4{margin:0 0 10px;font-size:16px;color:#14261c}'+
'.bq-qchips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}'+
'.bq-qchips button{background:#fff;color:#0b6b3a;border:1.5px solid #0b6b3a;border-radius:99px;padding:8px 12px;font-size:13.5px;font-weight:600;cursor:pointer}'+
'.bq-chatbox textarea{width:100%;box-sizing:border-box;min-height:64px;border:1px solid #cfdad4;border-radius:12px;padding:12px;font-size:15px;background:#fff;color:#1b2a22;resize:vertical;margin-bottom:10px}'+
'.bq-chatbox .bq-start{width:100%;background:#ff6b00;color:#fff;border:0;border-radius:12px;padding:14px;font-size:16px;font-weight:700;cursor:pointer}'+
'.bq-clamp{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}'+
'.bq-more{display:inline-block;color:#0b6b3a;font-weight:700;margin:2px 0 8px;cursor:pointer}'+
'.bq-seller{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e3ebe6;border-radius:14px;padding:12px;margin:12px 0}'+
'.bq-av{width:54px;height:54px;border-radius:50%;background:#e8f5ee;color:#0b6b3a;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;overflow:hidden;flex:none}'+
'.bq-av img{width:100%;height:100%;object-fit:cover}'+
'.bq-sinfo{flex:1;min-width:0}.bq-sinfo b{font-size:16px;color:#14261c;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.bq-sinfo .bq-sub{font-size:13px;color:#5d6d64;margin-top:2px}'+
'.bq-viewads{color:#0b6b3a;font-weight:700;font-size:14px;white-space:nowrap;cursor:pointer}'+
'.bq-fb{background:#fff;border:1px solid #e3ebe6;border-radius:14px;padding:12px;margin:12px 0}.bq-fb h4{margin:0 0 8px;font-size:16px;color:#14261c}'+
'.bq-fbcard{background:#f5f7f6;border-radius:12px;padding:10px 12px;font-size:14px;color:#1b2a22}.bq-fbcard .st{color:#f5a623}'+
'.bq-viewall{display:block;margin-top:8px;color:#0b6b3a;font-weight:700;cursor:pointer}'+
'.bq-act{display:block;width:100%;box-sizing:border-box;text-align:center;background:#fff;border-radius:12px;padding:14px;font-size:16px;font-weight:700;margin:10px 0;cursor:pointer}';
document.head.appendChild(css);

function since(d){
 if(!d)return '';
 const t=new Date(d);if(isNaN(t))return '';
 const days=(Date.now()-t)/86400000;
 if(days<7)return 'New on BuyQora';
 if(days<30){const w=Math.floor(days/7);return w+' week'+(w===1?'':'s')+' on BuyQora';}
 const m=Math.floor(days/30.44);
 if(m<12)return m+' month'+(m===1?'':'s')+' on BuyQora';
 const y=Math.floor(days/365.25);
 return y+(m%12?'+':'')+' year'+(y===1?'':'s')+' on BuyQora';
}
async function sellerProfile(id){
 let r=await supabaseClient.from('profiles').select('full_name,business_name,logo_url,show_phone,verification_status,created_at,last_seen').eq('id',id).maybeSingle();
 if(r.error){r=await supabaseClient.from('profiles').select('full_name,business_name,logo_url,show_phone,verification_status,created_at').eq('id',id).maybeSingle();}
 if(r.error){r=await supabaseClient.from('profiles').select('full_name,business_name,logo_url,show_phone,verification_status').eq('id',id).maybeSingle();}
 const d=r.data||null;
 if(d){try{const q=await supabaseClient.rpc('get_phones',{p_ids:[id]});if(!q.error&&q.data){d.phone=(q.data[0]&&q.data[0].phone)||null;}else{const o=await supabaseClient.from('profiles').select('phone').eq('id',id).maybeSingle();d.phone=(o.data&&o.data.phone)||null;}}catch(e){}}
 return d;
}
const seenTxt=t=>{if(!t)return '';const s=(Date.now()-new Date(t))/1000;if(!(s>=0))return '';if(s<300)return '<span style="color:#1fbf63;font-weight:700">● Online now</span>';let w;if(s<3600)w=Math.round(s/60)+' min ago';else if(s<86400){const h=Math.round(s/3600);w=h+' hour'+(h===1?'':'s')+' ago';}else{const d=Math.round(s/86400);w=d===1?'yesterday':d<30?d+' days ago':new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}return 'Online '+w;};
async function bottom(l,prof,own){
 const root=$('detailContent');
 if(!root||root.querySelector('.bq-bottom'))return;
 /* description: show more */
 const desc=root.querySelector('.detail-desc');
 if(desc&&(desc.textContent||'').length>180){
  desc.classList.add('bq-clamp');
  const t=document.createElement('a');t.className='bq-more';t.textContent='Show more ▾';
  t.onclick=()=>{const c=desc.classList.toggle('bq-clamp');t.textContent=c?'Show more ▾':'Show less ▴';};
  desc.insertAdjacentElement('afterend',t);
 }
 /* seller card */
 const sp=$('dSeller')?$('dSeller').closest('p'):null;
 const nm=prof?(prof.business_name||prof.full_name||'User'):'User';
 const ver=prof&&prof.verification_status==='verified';
 const all=(typeof currentListings!=='undefined'&&currentListings)?currentListings.filter(x=>x.seller_id===l.seller_id):[];
 const others=all.filter(x=>String(x.id)!==String(l.id)).slice(0,10);
 const total=Math.max(all.length,1);
 const card=document.createElement('div');card.className='bq-bottom bq-seller';
 const PL='display:inline-flex;align-items:center;gap:6px;background:rgba(128,128,128,.2);border-radius:10px;padding:5px 11px;font-size:14px;font-weight:600;white-space:nowrap';
 const IV='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6 1.5 0 2.8.3 3.8.9"/><path d="M15 18l2.2 2.2L22 15.5"/></svg>';
 const IP='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>';
 card.style.flexWrap='wrap';card.style.alignItems='flex-start';
 card.innerHTML='<div class="bq-av" style="width:68px;height:68px;border-radius:14px;flex:0 0 68px">'+(prof&&prof.logo_url?'<img src="'+esc(prof.logo_url)+'" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:14px">':esc(nm.charAt(0).toUpperCase()))+'</div>'+
  '<div class="bq-sinfo"><b>'+esc(nm)+'</b><div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin-top:6px">'+(ver?'<span style="'+PL+'"><span style="color:#2f8cff;display:inline-flex">'+IV+'</span>Verified ID</span>':'')+'<span style="'+PL+'"><span style="display:inline-flex">'+IP+'</span>'+esc(since(prof&&prof.created_at))+'</span>'+(window.bqStarChip?window.bqStarChip(prof&&prof.created_at):'')+'</div>'+(prof&&prof.last_seen?'<div class="bq-sub" style="margin-top:8px">'+seenTxt(prof.last_seen)+'</div>':'')+'</div>'+
  '<a class="bq-viewads" style="align-self:flex-start">View ads ('+total+') ›</a>'+
  '<div class="bqReply" style="flex:1 1 100%;display:none;margin-top:4px"></div>';
 supabaseClient.rpc('seller_reply_time',{p_seller:l.seller_id}).then(r=>{
  const m=r&&r.data;if(typeof m!=='number')return;
  const t=m<=10?'Replies within minutes':m<=60?'Replies within an hour':m<=360?'Replies in a few hours':m<=1440?'Replies within a day':'Replies in a few days';
  const el=card.querySelector('.bqReply');if(!el)return;
  el.style.display='block';
  el.innerHTML='<span style="'+PL+'"><span style="display:inline-flex"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>'+t+'</span>';
 }).catch(()=>{});
 if(sp){sp.insertAdjacentElement('beforebegin',card);sp.style.display='none';}
 else root.appendChild(card);
 /* more from this seller */
 let moreH=null;
 if(others.length){
  moreH=document.createElement('div');moreH.className='bq-bottom';
  moreH.innerHTML='<h4 class="bq-simh">More from this seller</h4><div class="bq-sim">'+others.map(x=>'<div data-id="'+x.id+'">'+(x.image_url?'<img src="'+esc(x.image_url)+'" alt="">':'<img alt="" style="background:#eee">')+'<span>'+esc(x.title)+'</span><b>₦'+Number(x.price).toLocaleString()+'</b></div>').join('')+'</div>';
  const simh=root.querySelector('.bq-simh');
  if(simh)simh.insertAdjacentElement('beforebegin',moreH);else root.appendChild(moreH);
  moreH.querySelectorAll('.bq-sim div').forEach(d=>d.onclick=()=>{const x=currentListings.find(z=>String(z.id)===d.dataset.id);if(x)openDetail(x);});
 }
 card.querySelector('.bq-viewads').onclick=()=>{(moreH||card).scrollIntoView({behavior:'smooth',block:'center'});};
 /* feedback preview */
 try{
  const {data:rv}=await supabaseClient.from('reviews').select('id,rating,comment,created_at,reviewer_id').eq('seller_id',l.seller_id).order('created_at',{ascending:false}).limit(5);
  const {data:sm}=await supabaseClient.from('seller_ratings').select('review_count').eq('seller_id',l.seller_id).maybeSingle();
  if(rv&&rv.length){
   const pm={};
   try{const ids=[...new Set(rv.map(x=>x.reviewer_id))];const{data:pp}=await supabaseClient.from('profiles').select('id,full_name,business_name,logo_url').in('id',ids);(pp||[]).forEach(p=>{pm[p.id]=p;});}catch(e){}
   const dt=d=>{const x=new Date(d);const z=n=>String(n).padStart(2,'0');return z(x.getDate())+'/'+z(x.getMonth()+1)+'/'+String(x.getFullYear()).slice(2);};
   const cardH=r=>{
    const p=pm[r.reviewer_id]||{};const who=p.business_name||p.full_name||'Buyer';const n=Math.round(r.rating||0);
    const av=p.logo_url?'<img src="'+esc(p.logo_url)+'" alt="" style="width:100%;height:100%;object-fit:cover">':esc(who.charAt(0).toUpperCase());
    return '<div data-rid="'+esc(r.id)+'" style="background:#f5f7f6;border-radius:14px;padding:14px;margin-top:12px;color:#1b2a22">'+
     '<div style="display:flex;align-items:center;gap:10px"><span style="width:40px;height:40px;border-radius:50%;background:#dfe7e2;flex:0 0 40px;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;font-weight:bold">'+av+'</span><b style="font-size:16px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(who)+'</b><span style="color:#777;font-size:13px">'+esc(dt(r.created_at))+'</span></div>'+
     '<div style="font-size:20px;margin:8px 0 6px;letter-spacing:2px"><span style="color:#f5a623">'+'★'.repeat(n)+'</span><span style="color:#cdd5d0">'+'★'.repeat(5-n)+'</span></div>'+
     (r.comment?'<div style="font-size:15px;line-height:1.5">'+esc(r.comment)+'</div>':'')+'</div>';
   };
   const fb=document.createElement('div');fb.className='bq-bottom bq-fb';
   fb.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h4 style="margin:0">Feedback about seller</h4><a class="bq-viewall" style="display:inline!important;margin:0!important;color:#0b6b3a;font-weight:600;white-space:nowrap;cursor:pointer">View all'+(sm&&sm.review_count?' ('+sm.review_count+')':'')+' ›</a></div>'+rv.map(cardH).join('');
   const anchor=$('bqRate')||sp||card;
   anchor.insertAdjacentElement('afterend',fb);
   fb.querySelector('.bq-viewall').onclick=()=>{const a=$('bqRateLink');if(a)a.click();};
   setTimeout(()=>{const br=$('bqRate');if(br&&fb.previousElementSibling!==br)br.insertAdjacentElement('afterend',fb);},700);
  }
 }catch(e){}
 /* buttons */
 const end=document.createElement('div');end.className='bq-bottom';
 end.innerHTML=(own?'<button class="bq-act" id="bqUnavail" style="color:#0277bd;border:2px solid #0277bd">Mark unavailable</button>':'')+'<button class="bq-act" id="bqPostLike" style="color:#0b6b3a;border:2px solid #0b6b3a">Post ad like this</button>';
 const rep=root.querySelector('.report-btn')||$('dManage')||$('dShare');
 if(rep)rep.insertAdjacentElement('afterend',end);else root.appendChild(end);
 if($('bqUnavail'))$('bqUnavail').onclick=async()=>{
  if(!confirm('Mark this listing as unavailable (sold)? Buyers will no longer see it.'))return;
  const {error}=await supabaseClient.from('listings').update({status:'sold'}).eq('id',l.id);
  if(error){alert('Could not update: '+error.message);return;}
  closeDetail();
  try{if(typeof loadListings==='function')loadListings();}catch(e){}
  alert('Marked as unavailable.');
 };
 $('bqPostLike').onclick=()=>{
  closeDetail();
  const sb=document.querySelector('#bqNav [data-n="sell"]');
  if(sb)sb.click();else if(typeof openSell==='function')openSell();
  setTimeout(()=>{try{
   const c=$('sellCategory');if(c&&l.category_id){c.value=l.category_id;c.dispatchEvent(new Event('change'));}
   setTimeout(()=>{try{if(l.subcategory&&$('sellSub')){$('sellSub').value=l.subcategory;$('sellSub').dispatchEvent(new Event('change'));}}catch(e){}},250);
   if(l.condition&&$('sellCondition'))$('sellCondition').value=l.condition;
   if(l.state&&$('sellState'))$('sellState').value=l.state;
   if(l.city&&$('sellCity'))$('sellCity').value=l.city;
  }catch(e){}},400);
 };
}
async function enhance(l){
 const root=$('detailContent');
 if(!root||!l)return;
 const {data:{session}}=await supabaseClient.auth.getSession();
 const own=!!session&&session.user.id===l.seller_id;
 const prof=await sellerProfile(l.seller_id);
 try{
  const rs=await supabaseClient.rpc('seller_since',{uid:l.seller_id});
  if(!rs.error&&rs.data&&prof&&(!prof.created_at||new Date(rs.data)<new Date(prof.created_at)))prof.created_at=rs.data;
 }catch(e){}

 /* photo count */
 const img=root.querySelector('.detail-image');
 const n=root.querySelectorAll('.bq-thumbs img').length||(l.image_url?1:0);
 if(img&&n>1&&!img.querySelector('.bq-photocount')){const b=document.createElement('span');b.className='bq-photocount';b.textContent='📷 '+n;img.appendChild(b);}

 /* location + time row, verified badge */
 const h3=root.querySelector('h3');
 if(h3&&!root.querySelector('.bq-locrow')){
  const where=l.city?l.state+', '+l.city:l.state;
  const row=document.createElement('div');row.className='bq-locrow';
  const verified=prof&&prof.verification_status==='verified';
  const pr=window.bqPromoOf?window.bqPromoOf(l):null;
  const pl=pr&&window.bqPromoLbl?window.bqPromoLbl[pr.package_id]:null;
  const promoBadge=pr&&window.bqBadge?window.bqBadge(pr.package_id,'mini'):'';
  const MEDAL='<span class="bqMedal" role="img" aria-label="Verified seller" title="Verified seller" style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:26px;border-radius:6px;background:#1b1b1d;border:1px solid #4da3ff;box-shadow:0 1px 4px rgba(0,0,0,.35)"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M7 1.5h10l-5 8.5z" fill="#4da3ff"/><circle cx="12" cy="15.5" r="6.5" fill="#d9dee2" stroke="#8fa0ab" stroke-width="1.4"/><circle cx="12" cy="15.5" r="3.6" fill="none" stroke="#8fa0ab" stroke-width="1.3"/></svg></span>';
  row.innerHTML='<span>📍 '+esc(where||'')+' · '+esc(ago(l.created_at))+'</span><span style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">'+promoBadge+(verified?MEDAL:'')+'</span>';
  h3.parentNode.insertBefore(row,h3);
  root.querySelectorAll('.detail-tag').forEach(t=>{if(t.textContent.trim().startsWith('📍'))t.remove();});
 }

 /* seller line: name and time on BuyQora */
 const ds=$('dSeller');
 if(ds&&prof){
  const nm=prof.business_name||prof.full_name||'User';
  const sn=since(prof.created_at);
  ds.textContent=nm;
  if(sn&&!ds.parentNode.querySelector('.bq-since')){const s=document.createElement('span');s.className='bq-since';s.textContent=' · '+sn;ds.parentNode.appendChild(s);}
 }

 try{await bottom(l,prof,own);}catch(e){}
 if(own||root.querySelector('.bq-chatbox'))return;

 /* Call button (only when the seller chose to show their number) */
 const priceP=root.querySelector('p.price');
 let anchor=priceP;
 {
  const wrap=document.createElement('div');wrap.className='bq-contactrow';wrap.style.cssText='margin:10px 0';
  const hasPhone=!!(prof&&prof.show_phone&&prof.phone);
  const tel=hasPhone?String(prof.phone).replace(/[^0-9+]/g,''):'';
  const BS='display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700;font-size:16px;border-radius:12px;padding:13px 8px;text-decoration:none;box-sizing:border-box;cursor:pointer;';
  const rb=document.createElement('button');rb.id='bqCallBack';rb.type='button';
  rb.style.cssText=BS+'flex:1;min-width:0;background:#fff;color:#0b6b3a;border:2px solid #0b6b3a';
  rb.textContent='Request call back';
  const row1=document.createElement('div');row1.style.cssText='display:flex;gap:10px';
  row1.appendChild(rb);
  if(tel){const a=document.createElement('a');a.className='bq-call';a.href='tel:'+tel;a.innerHTML='📞 Call';a.style.cssText='flex:1;min-width:0;margin:0';row1.appendChild(a);}
  wrap.appendChild(row1);
  if(tel){
   let d=String(prof.phone).trim();const plus=d.charAt(0)==='+';d=d.replace(/\D/g,'');
   if(!plus){if(d.indexOf('00')===0)d=d.slice(2);else if(d.charAt(0)==='0')d='234'+d.slice(1);else if(d.length===10)d='234'+d;}
   const link=location.origin+location.pathname+'?l='+l.id;
   const msg='Hello, I saw "'+l.title+'" ('+(Number(l.price)>0?'₦'+Number(l.price).toLocaleString():'contact for price')+') on BuyQora and I am interested. '+link;
   const w=document.createElement('a');w.id='bqWhatsApp';w.href='https://wa.me/'+d+'?text='+encodeURIComponent(msg);w.target='_blank';w.rel='noopener';
   w.style.cssText=BS+'margin-top:10px;background:#fff;color:#0b6b3a;border:2px solid #0b6b3a';
   w.innerHTML='💬 WhatsApp';
   wrap.appendChild(w);
  }
  anchor.insertAdjacentElement('afterend',wrap);anchor=wrap;
  rb.onclick=async()=>{
   const {data:{session:s3}}=await supabaseClient.auth.getSession();
   if(!s3){alert('Please log in first.');if(typeof openAuth==='function')openAuth('login');return;}
   let ph='';
   try{const q=await supabaseClient.rpc('get_phones',{p_ids:[s3.user.id]});if(!q.error&&q.data&&q.data[0]){ph=q.data[0].phone||'';}else{const {data:mp}=await supabaseClient.from('profiles').select('phone').eq('id',s3.user.id).maybeSingle();ph=(mp&&mp.phone)||'';}}catch(e){}
   if(!ph){ph=(prompt('Enter your phone number so the seller can call you back:')||'').trim();}
   if(!ph)return;
   rb.disabled=true;
   try{
    closeDetail();
    await openChat(l.id,l.title,l.seller_id);
    const ci=$('chatInput');if(ci){ci.value='📞 Please call me back on '+ph+' about "'+l.title+'".';await sendChatMessage();}
   }catch(e){}
   rb.disabled=false;
  };
 }

 /* Chat with the seller */
 const box=document.createElement('div');box.className='bq-chatbox';
 box.innerHTML='<h4>Chat with the seller</h4><div class="bq-qchips"><button data-m="Hello, I would like to make an offer for this item.">Make an offer</button><button data-m="Hello, is this still available?">Is this available</button><button data-m="Hello, what is your last price?">Last price</button></div><textarea id="bqMsgBox" placeholder="Write your message here"></textarea><button class="bq-start" id="bqStartChat">Start chat</button>';
 anchor.insertAdjacentElement('afterend',box);
 box.querySelectorAll('.bq-qchips button').forEach(b=>b.onclick=()=>{$('bqMsgBox').value=b.dataset.m;$('bqMsgBox').focus();});
 $('bqStartChat').onclick=async()=>{
  const text=$('bqMsgBox').value.trim();
  const {data:{session:s2}}=await supabaseClient.auth.getSession();
  if(!s2){alert('Please log in first.');if(typeof openAuth==='function')openAuth('login');return;}
  const btn=$('bqStartChat');btn.disabled=true;
  try{
   closeDetail();
   await openChat(l.id,l.title,l.seller_id);
   if(text){const ci=$('chatInput');if(ci){ci.value=text;await sendChatMessage();}}
  }catch(e){}
  btn.disabled=false;
 };
 const old=$('contactSellerBtn');if(old)old.style.display='none';
}
const prevOD=window.openDetail;
window.openDetail=async function(l){
 const r=await prevOD.apply(this,arguments);
 try{await enhance(l);}catch(e){}
 return r;
};
})();

/* My listings: big, joined action buttons */
(function(){
const css=document.createElement('style');
css.textContent='#myList button[data-a]{border-radius:0!important;padding:14px 4px!important;font-size:14px!important;font-weight:700!important;min-height:48px;white-space:nowrap;cursor:pointer}'+
'#myList .bqBtnGrid{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:2px;background:#fff;border-radius:12px;overflow:hidden;margin-top:10px}';
document.head.appendChild(css);
function fix(){
 const box=document.getElementById('myList');
 if(!box)return;
 box.querySelectorAll('button[data-a]').forEach(b=>{
  const p=b.parentElement;
  if(p&&p!==box&&!p.classList.contains('bqBtnGrid')){p.classList.add('bqBtnGrid');p.removeAttribute('style');}
 });
}
const box=document.getElementById('myList');
if(box)new MutationObserver(fix).observe(box,{childList:true,subtree:true});
setInterval(fix,700);
})();

/* BuyQora logo and tagline in the header */
(function(){
const logo=document.querySelector('.bq-logo');
if(!logo||logo.querySelector('.bq-mark'))return;
const css=document.createElement('style');
css.textContent='.bq-logo{display:flex!important;align-items:center;gap:10px}'+
'.bq-mark{width:42px;height:42px;border-radius:12px;background:#ff6b00;color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;box-shadow:0 2px 6px rgba(0,0,0,.25);flex:none;font-family:inherit}'+
'.bq-word{display:flex;flex-direction:column;line-height:1.1;font-size:24px;font-weight:800;letter-spacing:.2px}'+
'.bq-word small{font-size:11px;font-weight:500;letter-spacing:.2px;color:#d6efe0;margin-top:3px;white-space:nowrap}';
document.head.appendChild(css);
logo.innerHTML='<span class="bq-mark">B</span><span class="bq-word">BuyQora<small>Buy. Sell. Discover. Promote. Grow.</small></span>';
})();

/* Messages inbox: search, tabs, thumbnails, unread counts, closed ads */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const css=document.createElement('style');
css.textContent='.bq-isearch{width:100%;box-sizing:border-box;padding:12px 14px;border:1px solid #cfdad4;border-radius:12px;font-size:15px;margin:6px 0 10px;background:#fff;color:#1b2a22}'+
'.bq-tabs{display:flex;gap:4px;border-bottom:1px solid #e3ebe6;margin-bottom:4px;overflow-x:auto}'+
'.bq-tabs button{background:none;border:0;padding:10px 12px;font-size:15px;color:#6b7c73;font-weight:600;border-bottom:3px solid transparent;white-space:nowrap;cursor:pointer}'+
'.bq-tabs button.on{color:#0b6b3a;border-bottom-color:#0b6b3a}'+
'.bq-badge3{background:#e53935;color:#fff;border-radius:99px;font-size:11px;padding:1px 6px;margin-left:4px}'+
'#inboxList .bq-ir{display:flex!important;gap:12px;align-items:center;padding:12px 0!important}'+
'.bq-thumb{position:relative;width:64px;height:64px;flex:none}'+
'.bq-thumb img.m{width:64px;height:64px;border-radius:12px;object-fit:cover;background:#e8ece9;display:block}'+
'.bq-av2{position:absolute;right:-6px;bottom:-6px;width:28px;height:28px;border-radius:50%;background:#0b6b3a;color:#fff;border:2px solid #fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;overflow:hidden}'+
'.bq-av2 img{width:100%;height:100%;object-fit:cover}'+
'.bq-imain{flex:1;min-width:0}'+
'.bq-irow1{display:flex;justify-content:space-between;gap:8px;align-items:baseline}'+
'.bq-iname{font-size:15px;color:#33443b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.bq-iname.u{font-weight:800;color:#14261c}'+
'.bq-idate{font-size:12.5px;color:#6b7c73;white-space:nowrap}'+
'.bq-ilast{font-size:14px;color:#6b7c73;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}'+
'.bq-ilast.u{color:#14261c;font-weight:700}'+
'.bq-ititle{font-size:13.5px;color:#5d6d64;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.bq-closed{background:#e8ece9;color:#33443b;font-size:12px;font-weight:700;padding:2px 8px;border-radius:6px;margin-right:6px}'+
'.bq-strike{text-decoration:line-through}'+
'.bq-ucount{background:#0b6b3a;color:#fff;min-width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex:none}';
document.head.appendChild(css);

let tab='all',q='',convos=[];
function fmt(d){
 const t=new Date(d),n=new Date();
 if(t.toDateString()===n.toDateString())return t.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
 return t.toLocaleDateString('en-GB',{day:'numeric',month:'short'});
}
function ensureUI(){
 if($('bqInboxSearch'))return;
 const h=$('inboxOverlay').querySelector('h3');
 if(!h)return;
 h.insertAdjacentHTML('afterend','<input id="bqInboxSearch" class="bq-isearch" placeholder="Search in Messages"><div class="bq-tabs" id="bqInboxTabs"><button data-t="all" class="on">All</button><button data-t="unread">Unread<span id="bqUnreadN"></span></button><button data-t="unanswered">Unanswered</button></div>');
 $('bqInboxSearch').oninput=e=>{q=e.target.value.trim().toLowerCase();render();};
 $('bqInboxTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.t;$('bqInboxTabs').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));render();};
}
function render(){
 const list=$('inboxList');
 const unreadChats=convos.filter(c=>c.unread>0).length;
 const un=$('bqUnreadN');if(un)un.innerHTML=unreadChats?'<span class="bq-badge3">'+unreadChats+'</span>':'';
 const rows=convos.map((c,i)=>({c,i})).filter(({c})=>{
  if(tab==='unread'&&!c.unread)return false;
  if(tab==='unanswered'&&!c.unanswered)return false;
  if(q&&!(c.otherName+' '+c.listingTitle+' '+c.lastBody).toLowerCase().includes(q))return false;
  return true;
 });
 if(!rows.length){list.innerHTML='<p style="color:#999;font-size:14px;padding:14px 0">'+(convos.length?'No conversations here.':'No conversations yet.')+'</p>';return;}
 list.innerHTML=rows.map(({c,i})=>{
  const u=c.unread>0;
  const tick=c.lastMine?(c.lastRead?'<span style="color:#0b6b3a"> ✓✓</span>':'<span style="color:#9aa7a0"> ✓</span>'):'';
  const av=c.logo?'<img src="'+esc(c.logo)+'" alt="">':esc((c.otherName||'?').charAt(0).toUpperCase());
  return '<div class="inbox-row bq-ir" data-idx="'+i+'"><div class="bq-thumb"><img class="m" '+(c.image?'src="'+esc(c.image)+'"':'')+' alt=""><span class="bq-av2">'+av+'</span></div>'+
   '<div class="bq-imain"><div class="bq-irow1"><span class="bq-iname'+(u?' u':'')+'">'+esc(c.otherName)+'</span><span class="bq-idate">'+esc(fmt(c.lastTime))+tick+'</span></div>'+
   '<div class="bq-ilast'+(u?' u':'')+'">'+esc(c.lastBody)+'</div>'+
   '<div class="bq-ititle">'+(c.closed?'<span class="bq-closed">CLOSED AD</span>':'')+'<span class="'+(c.closed?'bq-strike':'')+'">'+esc(c.listingTitle)+'</span></div></div>'+
   (u?'<span class="bq-ucount">'+c.unread+'</span>':'')+'</div>';
 }).join('');
}
window.openInbox=async function(){
 ensureUI();
 const list=$('inboxList');
 list.innerHTML='<p style="color:#999;font-size:14px;">Loading...</p>';
 $('inboxOverlay').classList.add('show');
 const {data:{session}}=await supabaseClient.auth.getSession();
 if(!session)return;
 const me=session.user.id;
 let r=await supabaseClient.from('messages').select('*, listings(title,status,image_url)').or('sender_id.eq.'+me+',recipient_id.eq.'+me).order('created_at',{ascending:false});
 if(r.error)r=await supabaseClient.from('messages').select('*, listings(title)').or('sender_id.eq.'+me+',recipient_id.eq.'+me).order('created_at',{ascending:false});
 if(r.error){list.innerHTML='<p style="color:#c0392b;font-size:13px;">'+esc(r.error.message)+'</p>';return;}
 const data=r.data||[];
 if(!data.length){convos=[];currentConversations=[];render();return;}
 const map={};
 for(const m of data){
  const other=m.sender_id===me?m.recipient_id:m.sender_id;
  const key=m.listing_id+'::'+other;
  let c=map[key];
  if(!c){
   const L=m.listings;
   c=map[key]={listingId:m.listing_id,listingTitle:(L&&L.title)||'Listing',otherId:other,lastBody:m.body,lastTime:m.created_at,lastMine:m.sender_id===me,lastRead:!!m.read,unread:0,
    image:L&&L.image_url||'',closed:!L||(L.status!==undefined&&L.status!=='active'),logo:'',otherName:'',unanswered:m.sender_id!==me};
  }
  if(m.recipient_id===me&&!m.read)c.unread++;
 }
 convos=Object.values(map);
 const ids=[...new Set(convos.map(c=>c.otherId))];
 try{
  const {data:ps}=await supabaseClient.from('profiles').select('id,full_name,business_name,logo_url').in('id',ids);
  const pm={};(ps||[]).forEach(p=>{pm[p.id]=p;});
  for(const c of convos){const p=pm[c.otherId];if(p){c.otherName=p.business_name||p.full_name||'';c.logo=p.logo_url||'';}}
 }catch(e){}
 for(const c of convos){if(!c.otherName){try{c.otherName=await getProfileName(c.otherId)||'User';}catch(e){c.otherName='User';}}}
 currentConversations=convos;
 render();
};
})();

/* Post an item: red "required" messages under empty fields */
(function(){
const $=id=>document.getElementById(id);
const css=document.createElement('style');
css.textContent='.bq-bad{border-color:#e53935!important;background:#fff5f5!important}'+
'.bq-req{color:#e53935;font-size:13px;font-weight:600;margin:-6px 0 12px}';
document.head.appendChild(css);
function clearOne(el){
 if(!el)return;
 el.classList.remove('bq-bad');
 const n=el.nextElementSibling;
 if(n&&n.classList.contains('bq-req'))n.remove();
}
function mark(el,msg){
 clearOne(el);
 el.classList.add('bq-bad');
 el.insertAdjacentHTML('afterend','<div class="bq-req">'+msg+'</div>');
}
function validate(){
 let first=null;
 const bad=(el,msg)=>{mark(el,msg);if(!first)first=el;};
 ['sellTitle','sellPrice','sellSub','sellDesc','sellImage'].forEach(id=>clearOne($(id)));
 const t=$('sellTitle'),p=$('sellPrice'),s=$('sellSub'),d=$('sellDesc');
 if(t&&!t.value.trim())bad(t,'This field is required. Enter a title for your item.');
 if(p&&!(document.getElementById('sellContact')&&document.getElementById('sellContact').checked)){
  const raw=p.value.trim(),num=parseFloat(raw.replace(/[^0-9.]/g,''));
  if(!raw)bad(p,'This field is required. Enter a price, for example 85000.');
  else if(isNaN(num)||num<=0)bad(p,'Enter a valid price in naira.');
 }
 if(s&&s.style.display!=='none'&&!s.value)bad(s,'This field is required. Choose the type.');
 if(d&&d.value.trim().length<10)bad(d,'This field is required. Add a short description (at least 10 characters).');
 const im=$('sellImage');
 if(im){const n=(im.files||[]).length;if(n<2)bad(im,'This field is required. Add at least 2 photos (up to 8).');else if(n>8)bad(im,'You can add up to 8 photos. Only the first 8 will be used.');}
 if(first){
  const err=$('sellError');if(err)err.style.display='none';
  first.scrollIntoView({behavior:'smooth',block:'center'});
  try{first.focus({preventScroll:true});}catch(e){}
  return false;
 }
 return true;
}
document.addEventListener('click',e=>{
 const b=e.target&&e.target.closest?e.target.closest('#sellSubmitBtn'):null;
 if(!b)return;
 if(!validate()){e.stopImmediatePropagation();e.preventDefault();}
},true);
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{
 const el=e.target;
 if(el&&['sellTitle','sellPrice','sellSub','sellDesc','sellImage'].includes(el.id))clearOne(el);
}));
})();

/* ===== Category fields (all categories) ===== */
(function(){
const yrs=[];for(let y=new Date().getFullYear()+1;y>=1990;y--)yrs.push(String(y));
const nums=['1','2','3','4','5','6','7','8+'];
const F={
 phones:[['brand','Brand','s',['Apple (iPhone)','Samsung','Tecno','Infinix','Itel','Xiaomi','Oppo','Nokia','Huawei','Google Pixel','Other']],['storage','Storage','s',['16GB','32GB','64GB','128GB','256GB','512GB','1TB']],['color','Color','t','e.g. Black, Blue']],
 vehicles:[['make','Make','s',['Toyota','Honda','Lexus','Mercedes-Benz','Hyundai','Kia','Nissan','Ford','Peugeot','Volkswagen','BMW','Mazda','Suzuki','Qlink','Kymco','Yamaha','Bajaj','TVS','Haojue','Kawasaki','Caterpillar','JCB','Komatsu','Case','Bobcat','Sany','XCMG','Volvo','Other']],['year','Year','s',yrs],['mileage','Mileage (km)','t','e.g. 85000'],['transmission','Transmission','s',['Automatic','Manual']],['fuel','Fuel','s',['Petrol','Diesel','Electric','Hybrid','Gas']]],
 property:[['bedrooms','Bedrooms','s',nums],['bathrooms','Bathrooms','s',nums],['furnished','Furnished','s',['Yes','No','Semi-furnished']]],
 electronics:[['brand','Brand','s',['Apple','Samsung','JBL','HP','Dell','Lenovo','LG','Sony','Hisense','TCL','Other']],['model','Model','t','e.g. MacBook Air M1']],
 fashion:[['size','Size','t','e.g. M, L, 42'],['color','Color','t','e.g. Black, Blue']]
};
const ages=['Under 1 month','1-3 months','3-6 months','6-12 months','1-2 years','2+ years'];
const ACC=[['type','Type','s',['Power Bank','Cases','Stands & Holders','Chargers & Cables','Screen Protectors','Memory Cards','Other']],['brand','Brand','t','e.g. Oraimo, Anker']];
const PET={an_dogs:[['breed','Breed','s',['Rottweiler','German Shepherd','Lhasa Apso','Caucasian Shepherd','Cane Corso','Boerboel','Alsatian','Pitbull','Husky','Poodle','Local / Mixed','Other']],['gender','Gender','s',['Male','Female']],['age','Age','s',ages]],
 an_cats:[['breed','Breed','s',['Persian','Siamese','Maine Coon','British Shorthair','Local / Mixed','Other']],['gender','Gender','s',['Male','Female']],['age','Age','s',ages]]};
function ready(){
 const d=document.getElementById('sellDesc');
 if(!d)return false;
 if(document.getElementById('catFields'))return true;
 const lb=d.previousElementSibling&&d.previousElementSibling.tagName==='LABEL'?d.previousElementSibling:d;
 lb.insertAdjacentHTML('beforebegin','<div id="catFields" data-cat=""></div>');
 return true;
}
function build(){
 if(!ready())return;
 const c=document.getElementById('sellCategory'),box=document.getElementById('catFields');
 const cat=c?c.value:'';
 const sb=document.getElementById('sellSub');const sub=((cat==='animals'||cat==='phones')&&sb)?sb.value:'';
 const subv=sb?sb.value:'';const hasO=!!(window.bqSubF&&window.bqSubF[subv]);
 const key=cat+':'+sub+(hasO?'|'+subv:'');
 if(box.dataset.cat===key)return;
 box.dataset.cat=key;
 const list=hasO?window.bqSubF[subv]:(cat==='animals')?(PET[sub]||[]):(cat==='phones'&&sub==='ph_acc')?ACC:(F[cat]||[]);
 box.innerHTML=list.map(f=>'<label>'+f[1]+'</label>'+(f[2]==='s'?'<select data-k="'+f[0]+'"><option value="">Choose</option>'+f[3].map(o=>'<option>'+o+'</option>').join('')+'</select>':'<input data-k="'+f[0]+'" placeholder="'+f[3]+'">')).join('');
}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='sellCategory')build();});
setInterval(build,800);
window.getListingDetails=function(){
 const o={},box=document.getElementById('catFields');
 if(!box)return o;
 box.querySelectorAll('[data-k]').forEach(el=>{
  let v=(el.value||'').trim();if(!v)return;
  if(el.dataset.k==='mileage'){const n=v.replace(/[^0-9]/g,'');if(!n)return;v=Number(n).toLocaleString()+' km';}
  o[el.dataset.k]=v;
 });
 return o;
};
})();

/* ===== My payments & receipts ===== */
(function(){
const PURP={posting:'Listing package',verification:'Business verification',promotion:'Listing promotion',banner:'Banner / video ad'};
const STAT={submitted:'⏳ Waiting for confirmation',confirmed:'✅ Confirmed',rejected:'❌ Not confirmed'};
function rno(id){return 'BQ-'+String(id).replace(/-/g,'').slice(0,8).toUpperCase();}
function fd(t){try{return new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}catch(e){return '';}}
function close(){const o=document.getElementById('bqPayOv');if(o)o.remove();}
async function open(){
 close();
 const ov=document.createElement('div');ov.id='bqPayOv';
 ov.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;overflow-y:auto;padding:16px;color:#222;font-family:inherit';
 ov.innerHTML='<div style="display:flex;align-items:center;gap:14px;margin-bottom:14px"><button id="bqPayX" style="font-size:30px;background:none;border:0;padding:6px 10px;color:#222">←</button><h2 style="margin:0;font-size:20px">My payments</h2></div><div id="bqPayBody">Loading...</div>';
 document.body.appendChild(ov);
 document.getElementById('bqPayX').onclick=close;
 const body=document.getElementById('bqPayBody');
 try{
  const{data:{session}}=await supabaseClient.auth.getSession();
  if(!session){body.textContent='Please log in.';return;}
  const{data,error}=await supabaseClient.from('payments').select('*').eq('user_id',session.user.id).order('created_at',{ascending:false});
  if(error){body.textContent='Could not load: '+error.message;return;}
  if(!data||!data.length){body.innerHTML='<p style="color:#666">No payments yet.</p>';return;}
  body.innerHTML=data.map(p=>'<div style="border:1px solid #e3e3e3;border-radius:12px;padding:12px 14px;margin-bottom:12px">'+
   '<div style="font-weight:bold;font-size:16px">'+(PURP[p.purpose]||p.purpose||'Payment')+'</div>'+
   '<div style="color:#ff6b00;font-weight:bold;font-size:18px;margin:4px 0">₦'+Number(p.amount||0).toLocaleString()+'</div>'+
   '<div style="font-size:14px;line-height:1.7">'+(STAT[p.status]||p.status||'')+'<br>Receipt no: <b>'+rno(p.id)+'</b><br>Your transfer reference: '+(p.reference?String(p.reference).replace(/</g,'&lt;'):'-')+'<br>Date: '+fd(p.created_at)+'</div></div>').join('');
 }catch(e){body.textContent='Could not load: '+e.message;}
}
function add(){
 if(document.getElementById('bqPayBtn'))return;
 const a=document.getElementById('bqPush');
 if(!a)return;
 a.insertAdjacentHTML('afterend','<button class="button" id="bqPayBtn" style="margin-top:10px;background:#0b6b3a">🧾 My payments</button>');
 document.getElementById('bqPayBtn').onclick=open;
}
setInterval(add,1000);
})();

/* ===== Profile screen: tidy button layout ===== */
(function(){
const ORDER=['bqAdBtn','bqMine','bqPayBtn','bqMyAds','bqBlocked','bqSavedBtn','bqPush','bqAlertBtn','bqHelpBtn','bqBadgeBtn'];
const ICON={bqMine:'📦 ',bqMyAds:'📊 ',bqBlocked:'🚫 '};
const LABEL={bqAdBtn:'📢 Advertise on BuyQora',bqMine:'📦 My listings',bqPayBtn:'🧾 My payments',bqMyAds:'📊 My ads',bqBlocked:'🚫 Blocked users',bqSavedBtn:'🔍 Saved searches',bqAlertBtn:'⚙️ Alert settings',bqHelpBtn:'💬 Help & Support',bqBadgeBtn:'🏆 Understand our badges'};
function css(b,full,bg,color,border){
 b.style.setProperty('margin','0','important');
 b.style.setProperty('width','100%','important');
 b.style.setProperty('min-height','62px','important');
 b.style.setProperty('padding','10px 8px','important');
 b.style.setProperty('border-radius','14px','important');
 b.style.setProperty('font-size','15px','important');
 b.style.setProperty('font-weight','bold','important');
 b.style.setProperty('line-height','1.3','important');
 b.style.setProperty('background',bg,'important');
 b.style.setProperty('color',color,'important');
 b.style.setProperty('border',border,'important');
 b.style.setProperty('grid-column',full?'1 / span 2':'auto','important');
}
function tidy(){
 const lo=document.getElementById('bqLogout');
 if(!lo)return;
 let g=document.getElementById('bqProfGrid');
 if(!g){
  lo.insertAdjacentHTML('beforebegin','<div id="bqProfTitle" style="margin:22px 0 10px;font-weight:bold;font-size:16px;color:#0b6b3a">My account</div><div id="bqProfGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:12px"></div>');
  g=document.getElementById('bqProfGrid');
 }
 const present=ORDER.map(id=>document.getElementById(id)).filter(Boolean);
 present.forEach((b,i)=>{if(g.children[i]!==b)g.insertBefore(b,g.children[i]||null);});
 ORDER.forEach(id=>{
  const b=document.getElementById(id);
  if(!b)return;
  if(LABEL[id]&&b.textContent!==LABEL[id])b.textContent=LABEL[id];
  if(id==='bqAdBtn')css(b,true,'#8e24aa','#fff','0');
  else if(id==='bqBadgeBtn')css(b,true,'#fff','#0b6b3a','1.5px solid #0b6b3a');
  else if(id==='bqAlertBtn')css(b,false,'#fff','#0b6b3a','1.5px solid #0b6b3a');
  else if(id==='bqPush')css(b,false,'#e8f5ee','#0b6b3a','1.5px solid #0b6b3a');
  else if(id==='bqHelpBtn')css(b,true,'#fff','#0b6b3a','1.5px solid #0b6b3a');
  else if(id==='bqMyAds')css(b,true,'#fff','#0b6b3a','1.5px solid #0b6b3a');
  else css(b,false,'#fff','#0b6b3a','1.5px solid #0b6b3a');
 });
 css(lo,true,'#fff','#c0392b','1.5px solid #c0392b');
 lo.style.setProperty('margin-top','22px','important');
 lo.style.setProperty('min-height','50px','important');
}
setInterval(tidy,700);
})();

/* ===== Saved searches ===== */
(function(){
const g=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const CL=()=>window.CATEGORY_LABELS||{};
function label(v){
 const a=[];
 if(v.q)a.push('"'+v.q+'"');
 if(v.cat&&v.cat!=='all')a.push((CL()[v.cat])||v.cat);
 if(v.st&&v.st!=='all')a.push(v.st);
 if(v.cond&&v.cond!=='all')a.push(v.cond==='new'?'New':'Used');
 if(v.city)a.push(v.city);
 if(v.min)a.push('from ₦'+Number(v.min).toLocaleString());
 if(v.max)a.push('up to ₦'+Number(v.max).toLocaleString());
 return a.join(' · ')||'All listings';
}
function view(){
 const v=window.bqGetView?window.bqGetView():{};
 v.min=g('bqMin')?g('bqMin').value.trim():'';
 v.max=g('bqMax')?g('bqMax').value.trim():'';
 v.city=g('bqCity')?g('bqCity').value.trim():'';
 return v;
}
async function save(){
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){if(window.openAuth)openAuth('login');return;}
 const v=view();
 const name=prompt('Name this search',label(v).slice(0,40));
 if(name===null)return;
 const{error}=await supabaseClient.from('saved_searches').insert({user_id:session.user.id,name:name.trim()||label(v).slice(0,40),view:v});
 alert(error?('Could not save: '+error.message):'Search saved. Find it in Profile → Saved searches.');
}
function addSaveBtn(){
 if(g('bqSaveSearch'))return;
 const a=document.querySelector('.bq-filter2');
 if(!a)return;
 a.insertAdjacentHTML('afterend','<div style="padding:0 14px 8px"><button id="bqSaveSearch" style="background:#fff;color:#0b6b3a;border:1.5px solid #0b6b3a;border-radius:12px;padding:9px 14px;font-weight:bold;font-size:14px">💾 Save this search</button></div>');
 g('bqSaveSearch').onclick=save;
}
function closeOv(){const o=g('bqSavedOv');if(o)o.remove();}
function runSearch(v){
 closeOv();
 try{if(window.closeProfile)closeProfile();else{const p=g('profileOverlay');if(p)p.classList.remove('show');}}catch(e){}
 if(g('bqMin'))g('bqMin').value=v.min||'';
 if(g('bqMax'))g('bqMax').value=v.max||'';
 if(g('bqCity'))g('bqCity').value=v.city||'';
 if(window.bqSetView)window.bqSetView({cat:v.cat||'all',sub:v.sub||'all',st:v.st||'all',cond:v.cond||'all',sort:v.sort||'new',q:v.q||''});
 const h=document.querySelector('#products h2');if(h)h.scrollIntoView({behavior:'smooth'});
}
async function openSaved(){
 closeOv();
 const ov=document.createElement('div');ov.id='bqSavedOv';
 ov.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;overflow-y:auto;padding:16px;color:#222;font-family:inherit';
 ov.innerHTML='<div style="display:flex;align-items:center;gap:14px;margin-bottom:14px"><button id="bqSavedX" style="font-size:30px;background:none;border:0;padding:6px 10px;color:#222">←</button><h2 style="margin:0;font-size:20px">Saved searches</h2></div><div id="bqSavedBody">Loading...</div>';
 document.body.appendChild(ov);
 g('bqSavedX').onclick=closeOv;
 const body=g('bqSavedBody');
 try{
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session){body.textContent='Please log in.';return;}
 const{data,error}=await supabaseClient.from('saved_searches').select('*').eq('user_id',session.user.id).order('created_at',{ascending:false});
 if(error){body.textContent='Could not load: '+error.message;return;}
 if(!data||!data.length){body.innerHTML='<p style="color:#666">No saved searches yet. On the home page, set your search or filters, then tap "Save this search".</p>';return;}
 body.innerHTML=data.map(r=>'<div style="border:1px solid #e3e3e3;border-radius:12px;padding:12px 14px;margin-bottom:12px"><div style="font-weight:bold;font-size:16px">'+esc(r.name)+'</div><div style="color:#666;font-size:14px;margin:4px 0 10px">'+esc(label(r.view||{}))+'</div><button data-open="'+r.id+'" style="background:#0b6b3a;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-weight:bold;font-size:15px;margin-right:10px">Open</button><button data-del="'+r.id+'" style="background:#fff;color:#c0392b;border:1.5px solid #c0392b;border-radius:10px;padding:9px 16px;font-weight:bold;font-size:15px">Delete</button></div>').join('');
 body.onclick=async e=>{
  const o=e.target.closest('[data-open]'),d=e.target.closest('[data-del]');
  if(o){const r=data.find(x=>String(x.id)===o.dataset.open);if(r)runSearch(r.view||{});}
  if(d){if(!confirm('Delete this saved search?'))return;const{error:de}=await supabaseClient.from('saved_searches').delete().eq('id',d.dataset.del);if(de){alert('Could not delete: '+de.message);return;}openSaved();}
 };
 }catch(e){body.textContent='Could not load: '+(e&&e.message?e.message:e);}
}
function addTile(){
 if(g('bqSavedBtn'))return;
 const a=g('bqPayBtn')||g('bqBlocked');
 if(!a)return;
 a.insertAdjacentHTML('afterend','<button class="button" id="bqSavedBtn">🔍 Saved searches</button>');
 g('bqSavedBtn').onclick=openSaved;
}
setInterval(()=>{addSaveBtn();addTile();},1000);
})();

/* ===== Alert settings ===== */
(function(){
const g=id=>document.getElementById(id);
function closeOv(){const o=g('bqAlertOv');if(o)o.remove();}
function row(id,title,sub,on){
 return '<label style="display:flex;align-items:center;gap:14px;border:1px solid #e3e3e3;border-radius:12px;padding:14px;margin-bottom:12px"><input type="checkbox" id="'+id+'" '+(on?'checked':'')+' style="width:26px;height:26px;flex:none"><span><b style="font-size:16px">'+title+'</b><br><span style="color:#666;font-size:14px">'+sub+'</span></span></label>';
}
async function openAlerts(){
 closeOv();
 const ov=document.createElement('div');ov.id='bqAlertOv';
 ov.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;overflow-y:auto;padding:16px;color:#222;font-family:inherit';
 ov.innerHTML='<div style="display:flex;align-items:center;gap:14px;margin-bottom:14px"><button id="bqAlertX" style="font-size:30px;background:none;border:0;padding:6px 10px;color:#222">←</button><h2 style="margin:0;font-size:20px">Alert settings</h2></div><div id="bqAlertBody">Loading...</div>';
 document.body.appendChild(ov);
 g('bqAlertX').onclick=closeOv;
 const body=g('bqAlertBody');
 try{
  const{data:{session}}=await supabaseClient.auth.getSession();
  if(!session){body.textContent='Please log in.';return;}
  const uid=session.user.id;
  const r1=await supabaseClient.from('notification_prefs').select('*').eq('user_id',uid).maybeSingle();
  if(r1.error){body.textContent='Could not load: '+r1.error.message;return;}
  const pr=r1.data||{};
  let st='';
  try{const r2=await supabaseClient.from('profiles').select('state').eq('id',uid).maybeSingle();st=(r2.data&&r2.data.state)||'';}catch(e){}
  const nl=pr.new_listings!==false,so=!!pr.my_state_only;
  body.innerHTML=row('bqAlNew','New listing alerts','Get a phone alert when someone posts a new listing.',nl)+row('bqAlState','Only my state','Only alert me about listings in '+(st||'your state')+(st?'':' (set your state in Profile first)')+'.',so)+'<p id="bqAlMsg" style="color:#0b6b3a;font-weight:bold;min-height:22px"></p><p style="color:#666;font-size:13.5px">To receive phone alerts, also turn on "Turn on phone alerts" in your Profile.</p>';
  async function save(){
   const m=g('bqAlMsg');m.textContent='Saving...';
   const{error}=await supabaseClient.from('notification_prefs').upsert({user_id:uid,new_listings:g('bqAlNew').checked,my_state_only:g('bqAlState').checked,updated_at:new Date().toISOString()},{onConflict:'user_id'});
   m.textContent=error?('Could not save: '+error.message):'Saved ✓';
  }
  g('bqAlNew').onchange=save;g('bqAlState').onchange=save;
 }catch(e){body.textContent='Could not load: '+(e&&e.message?e.message:e);}
}
function addTile(){
 if(g('bqAlertBtn'))return;
 const a=g('bqPush');
 if(!a)return;
 a.insertAdjacentHTML('afterend','<button class="button" id="bqAlertBtn">⚙️ Alert settings</button>');
 g('bqAlertBtn').onclick=openAlerts;
}
setInterval(addTile,1000);
})();

/* ===== Bottom menu stays visible on every screen ===== */
(function(){
const nav=document.getElementById('bqNav');
if(!nav)return;
const css=document.createElement('style');
css.textContent=
 '#bqNav{z-index:100000 !important}'+
 '.modal-overlay,#bqPayOv,#bqSavedOv,#bqAlertOv{bottom:var(--bqnavh,72px) !important;height:auto !important}'+
 'html body .modal-overlay:not(#chatOverlay)>.modal,html body #chatOverlay>.modal,html body #inboxOverlay>.modal{bottom:var(--bqnavh,72px) !important;height:auto !important;overflow-y:auto !important}'+
 'html body #chatOverlay>.modal{overflow-y:hidden !important}'+
 '#profileOverlay .modal{padding-bottom:30px !important}'+
 'html body .modal-overlay.show{background:#f5f7f6 !important}'+
 'html body.bq-kb .modal-overlay:not(#chatOverlay)>.modal,html body.bq-kb #chatOverlay>.modal,html body.bq-kb #inboxOverlay>.modal{bottom:0 !important}'+
 'body.bq-kb #bqNav{display:none !important}'+
 'body.bq-kb .modal-overlay,body.bq-kb #bqPayOv,body.bq-kb #bqSavedOv,body.bq-kb #bqAlertOv{bottom:0 !important}';
document.head.appendChild(css);
function size(){const r=nav.getBoundingClientRect();const h=Math.round(document.documentElement.clientHeight-r.top);if(h>20&&h<260)document.documentElement.style.setProperty('--bqnavh',h+'px');}
size();window.addEventListener('resize',size);setInterval(size,1500);
/* hide the menu while typing so the keyboard has room */
let t;
document.addEventListener('focusin',e=>{const k=e.target&&e.target.tagName;if(k==='INPUT'||k==='TEXTAREA'){clearTimeout(t);if(e.target.type!=='checkbox'&&e.target.type!=='file'&&e.target.type!=='radio')document.body.classList.add('bq-kb');}});
document.addEventListener('focusout',()=>{clearTimeout(t);t=setTimeout(()=>document.body.classList.remove('bq-kb'),250);});
/* hide the menu under the full-screen photo viewer */
setInterval(()=>{const v=document.getElementById('bqViewer');nav.style.visibility=(v&&v.style.display!=='none'&&v.style.display!=='')?'hidden':'';},500);
/* tapping a menu button first closes whatever screen is open */
document.addEventListener('click',e=>{
 const b=e.target&&e.target.closest?e.target.closest('#bqNav [data-n]'):null;
 if(!b)return;
 document.querySelectorAll('.modal-overlay.show').forEach(o=>o.classList.remove('show'));
 ['bqPayOv','bqSavedOv','bqAlertOv','bqCatScr','bqSetScr'].forEach(id=>{const o=document.getElementById(id);if(o)o.remove();});
 try{document.body.style.overflow='';}catch(x){}
},true);
})();

/* ===== Choose a promotion while posting ===== */
(function(){
const g=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString();
let pkgs=[],chosen='none',loaded=false,yearMult=40,vipOk=false;
function draw(){
 const box=g('bqPostPromo');if(!box)return;
 const card=(id,name,desc,right,on)=>'<div data-pp="'+id+'" style="border:2px solid '+(on?'#0b6b3a':'#ddd')+';background:'+(on?'#f0f9f4':'#fff')+';border-radius:12px;padding:12px 14px;margin-bottom:10px;cursor:pointer"><div style="display:flex;justify-content:space-between;gap:10px"><b style="font-size:16px">'+esc(name)+'</b><span style="color:#ff6b00;font-weight:bold;white-space:nowrap">'+right+'</span></div>'+(desc?'<div style="color:#555;font-size:13.5px;margin-top:5px;line-height:1.45">'+esc(desc)+'</div>':'')+'</div>';
 box.innerHTML='<div style="font-weight:bold;font-size:17px;margin:18px 0 4px;color:#0b6b3a">Promote your ad (optional)</div><div style="color:#666;font-size:13.5px;margin-bottom:10px">Get more views and sell faster. You choose how long and pay after posting.</div>'+
  card('none','No promo','Post a normal listing. Your ad stays live for free for the standard period.','Free',chosen==='none')+
  pkgs.map(p=>{
   if(p.id==='vip'&&!vipOk)return card('lock',p.name,'For verified business brands only.','Locked',false);
   if(p.id==='vip'||p.id==='diamond')return card(p.id,p.name,(p.description||'').replace(/[.\s]*$/,'.')+' Pay once for a full year, then renew.',naira(Number(p.price_year)>0?Math.round(Number(p.price_year)):Math.round(Number(p.price_7d)*yearMult))+' / year',chosen===p.id);
   if(p.id==='bq_std'||p.id==='bq_prem')return card(p.id,p.name,p.description,'Price by category',chosen===p.id);
   return card(p.id,p.name,p.description,naira(p.price_7d)+' / '+(p.fixed_days?p.fixed_days:7)+' days',chosen===p.id);
  }).join('');
}
async function load(){
 if(loaded)return;loaded=true;
 try{const{data}=await supabaseClient.from('promotion_packages').select('*').eq('active',true).order('sort_order');pkgs=data||[];}catch(e){}
 try{const{data:du}=await supabaseClient.from('promotion_durations').select('days,multiplier');const y=(du||[]).find(d=>Number(d.days)===365);if(y)yearMult=Number(y.multiplier);}catch(e){}
 try{const{data:{session}}=await supabaseClient.auth.getSession();if(session){const{data:mp}=await supabaseClient.from('profiles').select('account_type,verification_status').eq('id',session.user.id).maybeSingle();vipOk=true;}}catch(e){}
 draw();
}
function add(){
 const b=g('sellSubmitBtn');
 if(!b||g('bqPostPromo'))return;
 b.insertAdjacentHTML('beforebegin','<div id="bqPostPromo"></div>');
 g('bqPostPromo').onclick=e=>{const c=e.target.closest('[data-pp]');if(!c)return;if(c.dataset.pp==='lock'){alert('The VIP crown is for verified business brands only. Set your account type to Business and get verified to unlock it.');return;}chosen=c.dataset.pp;draw();};
 draw();load();
}
setInterval(add,800);
/* after a successful post, open the promotion payment for the new listing */
async function afterPost(){
 const pick=chosen;
 if(pick==='none')return;
 const{data:{session}}=await supabaseClient.auth.getSession();
 if(!session)return;
 const{data}=await supabaseClient.from('listings').select('id,status,created_at').eq('seller_id',session.user.id).order('created_at',{ascending:false}).limit(1);
 const l=data&&data[0];
 if(!l||Date.now()-new Date(l.created_at)>120000)return;
 chosen='none';draw();
 if(l.status!=='active'){setTimeout(()=>alert('Your listing goes live after your posting payment is confirmed. After that, open My listings and tap Promote to add your promotion.'),1500);return;}
 setTimeout(()=>{
  const box=g('myList');if(!box)return;
  const tmp=document.createElement('button');tmp.dataset.a='promote';tmp.dataset.id=l.id;tmp.style.display='none';
  box.appendChild(tmp);tmp.click();tmp.remove();
  let n=0;const t=setInterval(()=>{
   const ov=g('promoOverlay');
   if(ov&&ov.classList.contains('show')){const c=ov.querySelector('[data-p="'+pick+'"]');if(c)c.click();clearInterval(t);}
   else if(++n>20)clearInterval(t);
  },300);
 },1400);
}
let last='';
const ok=g('sellSuccess');
if(ok)new MutationObserver(()=>{
 const t=ok.textContent||'';
 if(ok.style.display!=='none'&&t!==last&&/Listing (posted|saved)/.test(t)){last=t;afterPost();}
 if(ok.style.display==='none')last='';
}).observe(ok,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['style']});
})();

/* ===== Help & Support tile in Profile ===== */
(function(){
function add(){
 if(document.getElementById('bqHelpBtn'))return;
 const a=document.getElementById('bqAlertBtn')||document.getElementById('bqPush');
 if(!a)return;
 a.insertAdjacentHTML('afterend','<button class="button" id="bqHelpBtn">💬 Help & Support</button>');
 document.getElementById('bqHelpBtn').onclick=function(){
  const l=document.querySelector('#legalLinks [data-l="contact"]');
  if(l)l.click();
 };
}
setInterval(add,1000);
})();

/* ===== Guarantee: the end of every screen scrolls clear of the bottom menu ===== */
(function(){
function fix(){
 const nav=document.getElementById('bqNav');
 if(!nav)return;
 const navTop=nav.getBoundingClientRect().top;
 document.querySelectorAll('.modal-overlay.show>.modal').forEach(m=>{
  if(m.parentElement.id==='chatOverlay')return;
  let sp=m.querySelector(':scope>.bqSpacer');
  if(!sp){sp=document.createElement('div');sp.className='bqSpacer';}
  if(m.lastElementChild!==sp)m.appendChild(sp);
  const covered=m.getBoundingClientRect().bottom>navTop+2;
  const h=covered?(nav.offsetHeight+28):20;
  if(sp.dataset.h!==String(h)){sp.dataset.h=h;sp.style.cssText='height:'+h+'px;flex:none;width:100%';}
 });
}
setInterval(fix,600);
})();

/* ===== Dogs & Cats: Filters button + screen (breed, gender) ===== */
(function(){
let sel={breed:'',gender:''},lastSub='';
const BREEDS={an_dogs:['Rottweiler','German Shepherd','Lhasa Apso','Caucasian Shepherd','Cane Corso','Boerboel','Other'],an_cats:['Persian','Siamese','Maine Coon','Other']};
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
window.bqExtraFilter=function(l){
 if(!sel.breed&&!sel.gender)return true;
 const d=(l&&l.details&&typeof l.details==='object')?l.details:{};
 if(sel.breed){
  const known=(BREEDS[l.subcategory]||[]).filter(x=>x!=='Other');
  const b=d.breed||'';
  if(sel.breed==='Other'){if(!b||known.indexOf(b)>-1)return false;}
  else if(b!==sel.breed)return false;
 }
 if(sel.gender&&d.gender!==sel.gender)return false;
 return true;
};
function chip(k,v,on){return '<button data-k="'+k+'" data-v="'+esc(v)+'" style="padding:11px 18px;margin:0 8px 10px 0;border-radius:22px;font-size:16px;font-weight:600;border:1.5px solid '+(on?'#0b6b3a':'#cfd8d3')+';background:'+(on?'#0b6b3a':'#fff')+';color:'+(on?'#fff':'#333')+'">'+esc(v)+'</button>';}
function closeOv(){const o=document.getElementById('bqPetOv');if(o)o.remove();}
function openOv(sub){
 closeOv();
 const tmp={breed:sel.breed,gender:sel.gender};
 const ov=document.createElement('div');ov.id='bqPetOv';
 ov.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;overflow-y:auto;padding:16px 16px 110px;color:#222;font-family:inherit';
 function paint(){
  ov.innerHTML='<div style="display:flex;align-items:center;gap:14px;margin-bottom:14px"><button id="bqPetX" style="font-size:30px;background:none;border:0;padding:6px 10px;color:#222">←</button><h2 style="margin:0;font-size:20px">Filters</h2></div>'+
  '<div style="font-weight:bold;margin:12px 0 10px">Breed</div><div>'+BREEDS[sub].map(x=>chip('breed',x,tmp.breed===x)).join('')+'</div>'+
  '<div style="font-weight:bold;margin:14px 0 10px">Gender</div><div>'+['Male','Female'].map(x=>chip('gender',x,tmp.gender===x)).join('')+'</div>'+
  '<div style="position:fixed;left:0;right:0;bottom:0;background:#fff;padding:12px 16px;border-top:1px solid #e3e3e3;display:flex;gap:10px"><button id="bqPetClear" style="flex:1;padding:14px;border-radius:12px;border:1.5px solid #0b6b3a;background:#fff;color:#0b6b3a;font-weight:bold;font-size:16px">Clear</button><button id="bqPetApply" style="flex:2;padding:14px;border-radius:12px;border:0;background:#0b6b3a;color:#fff;font-weight:bold;font-size:16px">Show results</button></div>';
  document.getElementById('bqPetX').onclick=closeOv;
  document.getElementById('bqPetClear').onclick=()=>{tmp.breed='';tmp.gender='';paint();};
  document.getElementById('bqPetApply').onclick=()=>{sel={breed:tmp.breed,gender:tmp.gender};closeOv();if(window.renderListings)window.renderListings();const b=document.getElementById('bqPetBar');if(b)b.dataset.sig='';draw();};
  ov.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=b.dataset.v;tmp[k]=tmp[k]===v?'':v;paint();});
 }
 paint();document.body.appendChild(ov);
}
const ICON={an_dogs:'🐕',an_cats:'🐈'};
function sheet(){
 closeOv();
 const ov=document.createElement('div');ov.id='bqPetOv';
 ov.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.45);display:flex;align-items:flex-end';
 ov.innerHTML='<div style="background:#fff;width:100%;border-radius:18px 18px 0 0;padding:18px 16px 30px"><div style="font-weight:bold;font-size:18px;margin-bottom:12px">Gender</div>'+['Male','Female'].map(x=>'<button data-g="'+x+'" style="display:block;width:100%;text-align:left;padding:14px;margin-bottom:8px;border-radius:12px;font-size:17px;border:1.5px solid '+(sel.gender===x?'#0b6b3a':'#e0e0e0')+';background:'+(sel.gender===x?'#e8f5ee':'#fff')+';color:#222">'+x+'</button>').join('')+'<button data-g="" style="display:block;width:100%;padding:14px;border-radius:12px;font-size:16px;border:0;background:#f1f1f1;color:#444">Any gender</button></div>';
 ov.onclick=e=>{const g=e.target.closest('[data-g]');if(g){sel.gender=g.dataset.g;closeOv();if(window.renderListings)window.renderListings();const bb=document.getElementById('bqPetBar');if(bb)bb.dataset.sig='';draw();return;}if(e.target===ov)closeOv();};
 document.body.appendChild(ov);
}
function pill(txt,on,act){return '<button data-act="'+act+'" style="flex:none;padding:10px 16px;border-radius:12px;font-size:15px;font-weight:600;border:1.5px solid '+(on?'#0b6b3a':'#cfd8d3')+';background:'+(on?'#e8f5ee':'#fff')+';color:'+(on?'#0b6b3a':'#333')+'">'+txt+'</button>';}
function draw(){
 let sub='all';try{sub=window.bqGetView().sub;}catch(e){}
 let bar=document.getElementById('bqPetBar');
 const list=BREEDS[sub];
 if(sub!==lastSub){lastSub=sub;sel={breed:'',gender:''};if(window.renderListings)window.renderListings();}
 if(!list){if(bar)bar.remove();return;}
 const h=document.querySelector('#products h2');if(!h)return;
 if(!bar){
  bar=document.createElement('div');bar.id='bqPetBar';bar.style.cssText='margin:6px 0 12px';h.insertAdjacentElement('afterend',bar);
  bar.onclick=e=>{
   const t=e.target.closest('[data-breed]');
   if(t){const v=t.dataset.breed;sel.breed=sel.breed===v?'':v;bar.dataset.sig='';if(window.renderListings)window.renderListings();draw();return;}
   const p=e.target.closest('[data-act]');if(!p)return;
   const act=p.dataset.act;
   if(act==='more')openOv(lastSub);
   else if(act==='gender')sheet();
   else if(act==='xgender'){sel.gender='';bar.dataset.sig='';if(window.renderListings)window.renderListings();draw();}
   else if(act==='xbreed'){sel.breed='';bar.dataset.sig='';if(window.renderListings)window.renderListings();draw();}
  };
 }
 const sig=sub+'|'+sel.breed+'|'+sel.gender;
 if(bar.dataset.sig===sig)return;bar.dataset.sig=sig;
 const top3=list.slice(0,3);
 const tile=(lbl,ic,on,attr)=>'<button '+attr+' style="padding:10px 4px 8px;border-radius:14px;background:#fff;border:2px solid '+(on?'#0b6b3a':'#e3e8e5')+';display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0"><span style="width:52px;height:52px;border-radius:50%;background:'+(on?'#e8f5ee':'#f1f4f2')+';display:flex;align-items:center;justify-content:center;font-size:28px">'+ic+'</span><span style="font-size:13px;font-weight:600;color:#222;line-height:1.2;max-width:100%;word-break:break-word;text-align:center">'+esc(lbl)+'</span></button>';
 let html='<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px">'+top3.map(x=>tile(x,ICON[sub]||'🐾',sel.breed===x,'data-breed="'+esc(x)+'"')).join('')+tile('Other','⋯',false,'data-act="more"')+'</div>';
 html+='<div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:4px">';
 if(sel.breed&&top3.indexOf(sel.breed)<0)html+=pill('✓ '+esc(sel.breed)+' ✕',true,'xbreed');
 html+=sel.gender?pill('✓ '+esc(sel.gender)+' ✕',true,'xgender'):pill('Gender ▾',false,'gender');
 html+=pill('More ▾',!!sel.breed&&top3.indexOf(sel.breed)<0,'more')+'</div>';
 bar.innerHTML=html;
}
setInterval(draw,600);
})();

/* ===== Sub-category opens its own screen (like Jiji) ===== */
(function(){
const $=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
{const st=document.createElement('style');st.textContent='body.bq-kb #bqCatScr{bottom:0 !important}';document.head.appendChild(st);}
const yrs=[];for(let y=new Date().getFullYear()+1;y>=1990;y--)yrs.push(String(y));
const nums=['1','2','3','4','5','6','7','8+'];
const ages=['Under 1 month','1-3 months','3-6 months','6-12 months','1-2 years','2+ years'];
const DOGB=['Rottweiler','German Shepherd','Lhasa Apso','Caucasian Shepherd','Cane Corso','Boerboel','Alsatian','Pitbull','Husky','Poodle','Local / Mixed','Other'];
const CATB=['Persian','Siamese','Maine Coon','British Shorthair','Local / Mixed','Other'];
const CARB=['Toyota','Honda','Lexus','Mercedes-Benz','Hyundai','Kia','Nissan','Ford','Peugeot','Volkswagen','BMW','Mazda','Suzuki','Qlink','Kymco','Yamaha','Bajaj','TVS','Haojue','Kawasaki','Caterpillar','JCB','Komatsu','Case','Bobcat','Sany','XCMG','Volvo','Other'];
const PHB=['Apple (iPhone)','Samsung','Tecno','Infinix','Itel','Xiaomi','Oppo','Nokia','Huawei','Google Pixel','Other'];
const ELB=['Apple','Samsung','JBL','HP','Dell','Lenovo','LG','Sony','Hisense','TCL','Other'];
const ACCT=['Power Bank','Cases','Stands & Holders','Chargers & Cables','Screen Protectors','Memory Cards','Other'];
/* tiles: key stored in details, full list, 3 shown tiles, word */
const TILES={
 an_dogs:{k:'breed',all:DOGB,top:['Rottweiler','German Shepherd','Lhasa Apso','Caucasian Shepherd','Cane Corso','Boerboel'],w:'Breed',ic:'🐕'},
 an_cats:{k:'breed',all:CATB,top:['Persian','Siamese','Maine Coon','British Shorthair'],w:'Breed',ic:'🐈'},
 cars:{k:'make',all:CARB,top:['Toyota','Honda','Lexus','Mercedes-Benz','Hyundai','Kia'],w:'Make'},
 buses:{k:'make',all:CARB,top:['Toyota','Hyundai','Honda','Mercedes-Benz','Kia','Nissan'],w:'Make'},
 trucks:{k:'make',all:CARB,top:['Toyota','Ford','Nissan','Mercedes-Benz','Hyundai','Kia'],w:'Make'},
 motorcycles:{k:'make',all:CARB,top:['Qlink','Honda','Kymco','Yamaha','Suzuki','Bajaj'],w:'Make'},
 sv_car:{k:'type',kw:{'Taxi Services':['taxi','cab','ride'],'Tuning Services':['tuning','tune','remap','ecu','speed limiter'],'Detailing Services':['detailing','polish','ceramic','coating'],'Car Wash':['car wash','carwash','washing']},all:['Taxi Services','Tuning Services','Detailing Services','Car Wash'],top:['Taxi Services','Tuning Services','Detailing Services','Car Wash'],w:'Type',ic:'🚗'},
 heavy:{k:'type',kw:{'Excavators':['excavator','digger','backhoe'],'Loaders':['loader','payloader','bobcat','skid steer'],'LPG Tanks':['lpg','gas tank','gas cylinder','cylinder']},all:['Excavators','Loaders','LPG Tanks'],top:['Excavators','Loaders','LPG Tanks'],w:'Type',ic:'🚜'},
 ph_phones:{k:'brand',all:PHB,top:['Apple (iPhone)','Samsung','Tecno','Infinix','Itel','Xiaomi'],w:'Brand'},
 ph_tablets:{k:'brand',all:PHB,top:['Apple (iPhone)','Samsung','Tecno','Huawei','Xiaomi'],w:'Brand'},
 el_laptops:{k:'brand',all:ELB,top:['Apple','HP','Dell','Lenovo','Samsung','Sony'],w:'Brand'},
 el_tv:{k:'brand',all:ELB,top:['Samsung','LG','Sony','Hisense','TCL'],w:'Brand'},
 el_audio:{k:'brand',all:ELB,top:['Sony','Samsung','LG'],w:'Brand'},
 el_head:{k:'brand',all:ELB,top:['Apple','JBL','Samsung'],w:'Brand'},
 ph_acc:{k:'type',all:ACCT,top:['Power Bank','Cases','Stands & Holders'],w:'Type'},
 el_cam:{k:'brand',all:ELB,top:['Sony','Samsung','Apple'],w:'Brand'},
 el_games:{k:'brand',all:ELB,top:['Sony','Samsung','Apple'],w:'Brand'}
};
/* extra filter buttons: k, label, type s=choose t=type, opts */
const VEH=[{k:'year',l:'Year',t:'s',o:yrs},{k:'transmission',l:'Transmission',t:'s',o:['Automatic','Manual']},{k:'fuel',l:'Fuel',t:'s',o:['Petrol','Diesel','Electric','Hybrid','Gas']}];
const PRO=[{k:'bedrooms',l:'Bedrooms',t:'s',o:nums},{k:'bathrooms',l:'Bathrooms',t:'s',o:nums},{k:'furnished',l:'Furnished',t:'s',o:['Yes','No','Semi-furnished']}];
const PHX=[{k:'storage',l:'Storage',t:'s',o:['16GB','32GB','64GB','128GB','256GB','512GB','1TB']},{k:'color',l:'Color',t:'t'}];
const FAS=[{k:'size',l:'Size',t:'t'},{k:'color',l:'Color',t:'t'}];
const PETX=[{k:'gender',l:'Gender',t:'s',o:['Male','Female']},{k:'age',l:'Age',t:'s',o:ages}];
const HVX=[{k:'make',l:'Make',t:'s',o:['Caterpillar','JCB','Komatsu','Case','Bobcat','Sany','XCMG','Volvo','Hyundai','Other']}];
const PMX=[{k:'ptype',l:'Type',t:'s',o:['E-bike','Electric scooter','Bicycle','Skateboard','Hoverboard'],kw:{'E-bike':['e-bike','ebike','electric bike'],'Electric scooter':['scooter'],'Bicycle':['bicycle','bike'],'Skateboard':['skateboard'],'Hoverboard':['hoverboard']}}];
const EXTRA={an_dogs:PETX,an_cats:PETX,cars:VEH,buses:VEH,trucks:VEH,motorcycles:[],heavy:HVX,personal:PMX,new_builds:PRO,rent_homes:PRO,sale_homes:PRO,short_let:PRO,ph_phones:PHX,ph_tablets:PHX,fa_women:FAS,fa_men:FAS,fa_shoes:FAS,fa_bags:[{k:'color',l:'Color',t:'t'}],fa_trad:FAS};
const NOCOND={animals:1,services:1,jobs:1,food:1};
let st='all',cat='',sub='',tileSel='',vals={},cond='',pmin='',pmax='',sort='new',pop=null,q='',onlyVer=false,view='grid',profs={},shown=[],chips={},_med=null;
function close(){const o=$('bqCatScr');if(o)o.remove();}
function base(){return (currentListings||[]).filter(l=>l.category_id===cat&&(sub==='all'||window.bqSubMatch(l.subcategory,sub)));}
function det(l){return (l&&l.details&&typeof l.details==='object')?l.details:{};}
function matches(l){
 if(st!=='all'&&l.state!==st)return false;
 if(onlyVer){const p=profs[l.seller_id];if(!p||p.verification_status!=='verified')return false;}
 if(q){const t=((l.title||'')+' '+(l.description||'')).toLowerCase();if(t.indexOf(q)<0)return false;}
 if(cond&&l.condition!==cond)return false;
 const pr=Number(l.price);if((pmin!==''||pmax!=='')&&!(pr>0))return false;if(pmin!==''&&pr<Number(pmin))return false;if(pmax!==''&&pr>Number(pmax))return false;
 const d=det(l),T=TILES[sub];
 if(chips.budget){if(_med===null){const a=base().map(x=>Number(x.price)).filter(x=>x>0).sort((p,q)=>p-q);_med=a.length?a[Math.floor((a.length-1)/2)]:0;}if(!(Number(l.price)>0&&Number(l.price)<=_med))return false;}
 {const RG={r1:[0,3e6],r2:[3e6,6e6],r3:[6e6,12e6],r4:[12e6,1e15]};for(const k in RG){if(chips[k]){const p=Number(l.price);if(!(p>0)||p<RG[k][0]||p>RG[k][1])return false;}}}
 if(chips.kids||chips.sim){const t=((l.title||'')+' '+(l.description||'')).toLowerCase();
  if(chips.kids&&!/\b(kid|kids|child|children|baby|toddler)\b/.test(t))return false;
  if(chips.sim&&!/\bsim\b|sim card|\b4g\b|\blte\b|cellular/.test(t))return false;}
 if(T&&tileSel&&T.kw){const tt=((l.title||'')+' '+(l.description||'')).toLowerCase();const hit=n=>(T.kw[n]||[n.toLowerCase()]).some(w=>tt.indexOf(w)>-1);if(tileSel==='Other'){if(T.all.some(hit))return false;}else if(!hit(tileSel))return false;}
 else if(T&&tileSel){const known=T.all.filter(x=>x!=='Other');const b=d[T.k]||'';
  if(tileSel==='Other'){if(!b||known.indexOf(b)>-1)return false;}else if(b!==tileSel)return false;}
 for(const f of (EXTRA[sub]||[])){const v=vals[f.k];if(!v)continue;if(f.kw){const tt=((l.title||'')+' '+(l.description||'')).toLowerCase();if(!(f.kw[v]||[v.toLowerCase()]).some(w=>tt.indexOf(w)>-1))return false;continue;}const x=String(d[f.k]||'');
  if(f.t==='s'){if(x!==v)return false;}else if(x.toLowerCase().indexOf(v.toLowerCase())<0)return false;}
 return true;
}
function since(t){
 if(!t)return '';const m=Math.max(0,Math.floor((Date.now()-new Date(t).getTime())/2592000000));
 if(m<1)return 'New on BuyQora';if(m<12)return m+' month'+(m>1?'s':'')+' on BuyQora';const y=Math.floor(m/12);return y+' year'+(y>1?'s':'')+' on BuyQora';
}
async function loadProfs(){
 const ids=[...new Set(base().map(l=>l.seller_id).filter(x=>x&&!profs[x]))];
 if(!ids.length)return;
 try{const{data}=await supabaseClient.from('profiles').select('id,full_name,business_name,logo_url,verification_status,created_at').in('id',ids);
  (data||[]).forEach(p=>{profs[p.id]=p;});ids.forEach(x=>{if(!profs[x])profs[x]={id:x};});
  try{const{data:rv}=await supabaseClient.from('reviews').select('seller_id,rating').in('seller_id',ids);const rs2={};(rv||[]).forEach(r=>{(rs2[r.seller_id]=rs2[r.seller_id]||[]).push(Number(r.rating));});ids.forEach(x=>{const a=rs2[x];if(a&&a.length){profs[x].avg=a.reduce((m,n)=>m+n,0)/a.length;profs[x].cnt=a.length;}});}catch(e){}
  if($('bqCatScr'))paint();}catch(e){}
}
function card(l,i){
 const p=profs[l.seller_id]||{};const ver=p.verification_status==='verified';
 const nm=p.business_name||p.full_name||'Seller';
 const img='<div class="product-image" style="'+(view==='list'?'width:130px;flex:0 0 130px;height:130px':'')+'">'+(l.image_url?'<img src="'+esc(l.image_url)+'" alt="" loading="lazy">':(CATEGORY_ICONS[l.category_id]||'🛍️'))+(l.image_url&&window.bqWm?window.bqWm(nm,false):'')+(l.condition?'<span class="bq-cond '+esc(l.condition)+'">'+(l.condition==='new'?'New':'Used')+'</span>':'')+(()=>{const pr=window.bqPromoOf&&window.bqPromoOf(l);if(!pr||!window.bqBadge)return '';return '<span style="position:absolute;top:8px;left:8px;z-index:2;max-width:calc(100% - 16px)">'+window.bqBadge(pr.package_id)+'</span>';})()+'</div>';
 const info='<div style="min-width:0;flex:1"><p class="price" style="margin:6px 0 2px;color:#0b6b3a;font-weight:bold">₦'+Number(l.price).toLocaleString()+'</p><h3 style="margin:0 0 3px;font-size:15px;line-height:1.3">'+esc(l.title)+'</h3><p class="loc" style="margin:0 0 6px">'+esc((l.city||l.state||'')+(l.condition?' • '+(l.condition==='new'?'Brand New':'Used'):'')+(window.bqSpec&&window.bqSpec(l)?' • '+window.bqSpec(l):''))+'</p>'+
  '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px">'+(ver&&window.bqMedalChip?window.bqMedalChip():'')+(p.created_at?'<span style="font-size:12px;padding:3px 8px;border-radius:12px;background:#f1f4f2;color:#444">'+esc(since(p.created_at))+'</span>':'')+(window.bqStarChip?window.bqStarChip(p.created_at,true):'')+'</div>'+
  (nm?'<div style="display:flex;align-items:center;gap:6px;font-size:13px;color:#444"><span style="width:22px;height:22px;border-radius:50%;background:#dfe7e2;flex:0 0 22px;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:bold">'+(p.logo_url?'<img src="'+esc(p.logo_url)+'" alt="" style="width:100%;height:100%;object-fit:cover">':esc(nm.charAt(0).toUpperCase()))+'</span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(nm)+'</span>'+(p.avg?'<span style="margin-left:auto;font-weight:600;white-space:nowrap"><span style="color:#f5a623">★</span> '+p.avg.toFixed(1)+'</span>':'')+'</div>':'')+'</div>';
 return '<div class="product" data-i="'+i+'" style="'+(view==='list'?'display:flex;gap:12px;align-items:flex-start;padding:10px':'')+'">'+img+info+'</div>';
}
function save(){try{sessionStorage.setItem('bqCatScr',JSON.stringify({cat,sub,st,tileSel,vals,cond,pmin,pmax,sort,q,onlyVer,view}));}catch(e){}}
function paint(){
 const body=$('bqCatBody');if(!body)return;
 save();
 _med=null;
 const T=TILES[sub],X=EXTRA[sub]||[];
 let f=base().filter(matches);
 if(sort==='lo')f.sort((a,b)=>window.bqPriceCmp?window.bqPriceCmp(a,b,1):Number(a.price)-Number(b.price));
 else if(sort==='hi')f.sort((a,b)=>window.bqPriceCmp?window.bqPriceCmp(a,b,-1):Number(b.price)-Number(a.price));
 else f.sort((a,b)=>new Date(b.created_at||0)-new Date(a.created_at||0));
 shown=f;
 const tile=(lbl,ic,on,attr)=>'<button '+attr+' style="flex:none;width:calc(25% - 6px);padding:10px 4px 8px;border-radius:14px;background:#fff;border:2px solid '+(on?'#0b6b3a':'#e3e8e5')+';display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0"><span style="width:52px;height:52px;border-radius:50%;background:'+(on?'#e8f5ee':'#f1f4f2')+';display:flex;align-items:center;justify-content:center;font-size:28px">'+ic+'</span><span style="font-size:12.5px;font-weight:600;color:#222;line-height:1.2;max-width:100%;min-height:2.4em;white-space:normal;word-break:break-word;text-align:center">'+esc(lbl)+'</span></button>';
 const pill=(t,on,act)=>'<button data-act="'+act+'" style="flex:none;padding:8px 13px;border-radius:12px;font-size:14px;font-weight:600;border:1.5px solid '+(on?'#0b6b3a':'#cfd8d3')+';background:'+(on?'#e8f5ee':'#fff')+';color:'+(on?'#0b6b3a':'#333')+'">'+t+'</button>';
 let top='';
 {const CH=[['budget','Budget-friendly']].concat((sub==='ph_tablets'||/kid|baby|toy/.test(sub))?[['kids','For kids']]:[]).concat(sub==='ph_tablets'?[['sim','With SIM']]:[]).concat(sub==='cars'?[['r1','< ₦3M'],['r2','₦3M - 6M'],['r3','₦6M - 12M'],['r4','> ₦12M']]:[]);
  top+='<div style="display:flex;gap:8px;overflow-x:auto;padding:12px 12px 0">'+CH.map(c=>pill((chips[c[0]]?'✓ ':'')+c[1],!!chips[c[0]],'chip:'+c[0])).join('')+'</div>';}
 if(T)top+='<div style="display:flex;gap:8px;overflow-x:auto;padding:12px 12px 4px">'+T.top.map(x=>tile(x,T.ic||('<b style="font-size:26px;color:#0b6b3a">'+esc(String(x).charAt(0))+'</b>'),tileSel===x,'data-tile="'+esc(x)+'"')).join('')+tile('Other','⋯',false,'data-act="o:tile"')+'</div>';
 top+='<div style="display:flex;flex-wrap:wrap;gap:8px;padding:10px 12px 4px">';
 top+=(st!=='all')?pill('📍 '+esc(window.bqStateLabel?window.bqStateLabel(st):st)+' ✕',true,'x:state'):pill('📍 State ▾',false,'o:state');
 if(T&&tileSel&&T.top.indexOf(tileSel)<0)top+=pill('✓ '+esc(tileSel)+' ✕',true,'x:tile');
 X.forEach(fd=>{const v=vals[fd.k];top+=v?pill('✓ '+esc(v)+' ✕',true,'x:'+fd.k):pill(esc(fd.l)+' ▾',false,'o:'+fd.k);});
 if(!NOCOND[cat])top+=cond?pill('✓ '+(cond==='new'?'New':'Used')+' ✕',true,'x:cond'):pill('Condition ▾',false,'o:cond');
 top+=(pmin!==''||pmax!=='')?pill('✓ ₦'+esc(pmin||'0')+(pmax!==''?'–'+esc(pmax):'+')+' ✕',true,'x:price'):pill('Price ▾',false,'o:price');
 top+=onlyVer?pill('✓ Verified sellers ✕',true,'x:ver'):pill('Verified sellers ▾',false,'o:ver');
 if(T)top+=pill('More ▾',false,'o:tile');
 top+='</div>';
 const wrap=inner=>'<div data-act="shClose" style="position:fixed;left:0;right:0;top:0;bottom:var(--bqnavh,72px);z-index:5;background:rgba(0,0,0,.45);display:flex;align-items:flex-end"><div style="background:#fff;width:100%;max-height:78%;overflow-y:auto;border-radius:18px 18px 0 0;padding:18px 16px 24px">'+inner+'</div></div>';
 const head=t=>'<div style="font-weight:bold;font-size:18px;margin-bottom:12px">'+esc(t)+'</div>';
 const opt=(attr,txt,on)=>'<button '+attr+' style="display:block;width:100%;text-align:left;padding:14px;margin-bottom:8px;border-radius:12px;font-size:17px;border:1.5px solid '+(on?'#0b6b3a':'#e0e0e0')+';background:'+(on?'#e8f5ee':'#fff')+';color:#222">'+esc(txt)+'</button>';
 const anyb=attr=>'<button '+attr+' style="display:block;width:100%;padding:14px;border-radius:12px;font-size:16px;border:0;background:#f1f1f1;color:#444">Any</button>';
 let sheet='';
 const stOpts=[];try{const so=$('bqState');if(so)for(const o of so.options){if(o.value&&o.value!=='all')stOpts.push(o.value);}}catch(e){}
 const inSt=base().filter(l=>st==='all'||l.state===st);const nVer=inSt.filter(l=>{const p=profs[l.seller_id];return p&&p.verification_status==='verified';}).length;
 if(pop==='state')sheet=wrap(head('Select state')+stOpts.map(x=>opt('data-st="'+esc(x)+'"',window.bqStateLabel?window.bqStateLabel(x):x,st===x)).join('')+anyb('data-st="all"'));
 else if(pop==='sort')sheet=wrap(head('Sort by')+opt('data-sort="new"','Newest',sort==='new')+opt('data-sort="lo"','Lowest price',sort==='lo')+opt('data-sort="hi"','Highest price',sort==='hi'));
 else if(pop==='ver')sheet=wrap(head('Select verified sellers')+opt('data-ver="0"','Show all ('+inSt.length+' ads)',!onlyVer)+opt('data-ver="1"','Verified sellers ('+nVer+' ads)',onlyVer));
 else if(pop==='tile'&&T)sheet=wrap(head(T.w)+T.all.map(x=>opt('data-pick="'+esc(x)+'"',x,tileSel===x)).join('')+anyb('data-pick=""'));
 else if(pop==='cond')sheet=wrap(head('Condition')+opt('data-cond="new"','New',cond==='new')+opt('data-cond="used"','Used',cond==='used')+anyb('data-cond=""'));
 else if(pop==='price')sheet=wrap(head('Price (₦)')+'<input id="bqPmin" type="number" inputmode="numeric" placeholder="Min" value="'+esc(pmin)+'" style="width:100%;padding:13px;border:1.5px solid #cfd8d3;border-radius:12px;font-size:16px;margin-bottom:10px"><input id="bqPmax" type="number" inputmode="numeric" placeholder="Max" value="'+esc(pmax)+'" style="width:100%;padding:13px;border:1.5px solid #cfd8d3;border-radius:12px;font-size:16px;margin-bottom:12px"><button data-act="priceok" style="width:100%;padding:14px;border-radius:12px;border:0;background:#0b6b3a;color:#fff;font-weight:bold;font-size:16px">Apply</button>');
 else if(pop){const fd=X.find(z=>z.k===pop);if(fd){
  if(fd.t==='s')sheet=wrap(head(fd.l)+fd.o.map(x=>opt('data-val="'+esc(x)+'"',x,vals[fd.k]===x)).join('')+anyb('data-val=""'));
  else sheet=wrap(head(fd.l)+'<input id="bqTxt" placeholder="Type '+esc(fd.l.toLowerCase())+'" value="'+esc(vals[fd.k]||'')+'" style="width:100%;padding:13px;border:1.5px solid #cfd8d3;border-radius:12px;font-size:16px;margin-bottom:12px"><button data-act="txtok" style="width:100%;padding:14px;border-radius:12px;border:0;background:#0b6b3a;color:#fff;font-weight:bold;font-size:16px">Apply</button>');}}
 body.innerHTML=top+
  '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 12px 8px"><div style="font-weight:bold;font-size:16px">Found '+f.length+' ad'+(f.length===1?'':'s')+'</div><div style="display:flex;gap:8px"><button data-act="o:sort" style="padding:9px 14px;border-radius:10px;border:1.5px solid #cfd8d3;background:#fff;font-size:14px;font-weight:600">⇅ Sort: '+(sort==='lo'?'Lowest price':sort==='hi'?'Highest price':'Newest')+'</button><button data-act="view" style="padding:9px 14px;border-radius:10px;border:1.5px solid #cfd8d3;background:#fff;font-size:18px">'+(view==='grid'?'☰':'▦')+'</button></div></div>'+
  (f.length?'<div style="display:grid;grid-template-columns:'+(view==='grid'?'1fr 1fr':'1fr')+';gap:12px;padding:0 12px 24px">'+f.map(card).join('')+'</div>':'<div style="padding:30px 20px;color:#666;text-align:center">No listings match yet. Try another filter, or post one yourself.</div>')+sheet;
 
}
function open(c,s){
 close();st=(typeof activeState!=='undefined'&&activeState)||'all';cat=c;sub=s;tileSel='';vals={};cond='';pmin='';pmax='';sort='new';pop=null;q='';onlyVer=false;view='grid';
 const title=sub==='all'?(CATEGORY_LABELS[cat]||'Listings'):(SUBLABEL[sub]||'Listings');
 const ov=document.createElement('div');ov.id='bqCatScr';
 ov.style.cssText='position:fixed;left:0;right:0;top:0;bottom:var(--bqnavh,72px);z-index:900;background:#f5f7f6;overflow-y:auto;color:#222;font-family:inherit';
 ov.innerHTML='<div style="position:sticky;top:0;z-index:3;background:#0b6b3a;display:flex;align-items:center;gap:10px;padding:10px 12px"><button data-act="back" aria-label="Back" style="flex:none;width:52px;height:52px;font-size:40px;line-height:1;font-weight:bold;background:rgba(255,255,255,.18);border:0;border-radius:14px;color:#fff;display:flex;align-items:center;justify-content:center;padding:0 0 4px">←</button><input id="bqCatQ" placeholder="Search in '+esc(title)+'" style="flex:1;min-width:0;padding:11px 14px;border-radius:10px;border:0;font-size:16px;background:#fff;color:#222"><button data-act="savesearch" aria-label="Save this search" style="flex:none;width:52px;height:52px;font-size:26px;background:rgba(255,255,255,.18);border:0;border-radius:14px;color:#fff;display:flex;align-items:center;justify-content:center;padding:0">🔖</button></div><div id="bqCatBody"></div>';
 ov.onclick=e=>{
  const cd=e.target.closest('.product[data-i]');
  if(cd){const l=shown[+cd.dataset.i];if(l){ov.style.display='none';try{window.openDetail(l);}catch(x){}
    const iv=setInterval(()=>{const d=$('detailOverlay');if(!$('bqCatScr')){clearInterval(iv);return;}if(!d||!d.classList.contains('show')){clearInterval(iv);ov.style.display='';}},400);}return;}
  const sk=e.target.closest('[data-st]');if(sk){st=sk.dataset.st;pop=null;paint();return;}
  const sr=e.target.closest('[data-sort]');if(sr){sort=sr.dataset.sort;pop=null;paint();return;}
  const vr=e.target.closest('[data-ver]');if(vr){onlyVer=vr.dataset.ver==='1';pop=null;paint();return;}
  const pk=e.target.closest('[data-pick]');if(pk){tileSel=pk.dataset.pick;pop=null;paint();return;}
  const cn=e.target.closest('[data-cond]');if(cn){cond=cn.dataset.cond;pop=null;paint();return;}
  const vl=e.target.closest('[data-val]');if(vl){if(pop)vals[pop]=vl.dataset.val;pop=null;paint();return;}
  const t=e.target.closest('[data-tile]');if(t){const v=t.dataset.tile;tileSel=tileSel===v?'':v;paint();return;}
  const a=e.target.closest('[data-act]');if(!a)return;
  const act=a.dataset.act;
  if(act==='back'){const c0=cat;try{sessionStorage.removeItem('bqCatScr');}catch(x){}close();try{window.bqOpenPicker(c0);}catch(x){}}
  else if(act&&act.indexOf('chip:')===0){const k=act.slice(5);if(/^r[1-4]$/.test(k)){const was=chips[k];['r1','r2','r3','r4'].forEach(x=>{chips[x]=false;});chips[k]=!was;}else chips[k]=!chips[k];paint();}
  else if(act==='savesearch'){(async()=>{
   const{data:{session}}=await supabaseClient.auth.getSession();
   if(!session){if(window.openAuth)openAuth('login');return;}
   const v={cat:cat,sub:sub||'all',st:st||'all',cond:cond||'all',sort:sort||'new',q:(q||tileSel||''),min:pmin||'',max:pmax||'',city:''};
   const nm=prompt('Name this search',(title+(tileSel?' · '+tileSel:'')+(st&&st!=='all'?' · '+st:'')).slice(0,40));
   if(nm===null)return;
   const{error}=await supabaseClient.from('saved_searches').insert({user_id:session.user.id,name:(nm.trim()||title).slice(0,40),view:v});
   if(error){alert('Could not save: '+error.message);return;}
   a.textContent='✅';setTimeout(()=>{a.textContent='🔖';},1800);
   alert('Search saved. Find it in Profile → Saved searches.');
  })();}
  else if(act==='ver'){onlyVer=!onlyVer;paint();}
  else if(act==='view'){view=view==='grid'?'list':'grid';paint();}
  else if(act==='shClose'){if(e.target===a){pop=null;paint();}}
  else if(act==='priceok'){pmin=($('bqPmin').value||'').trim();pmax=($('bqPmax').value||'').trim();pop=null;paint();}
  else if(act==='txtok'){if(pop)vals[pop]=($('bqTxt').value||'').trim();pop=null;paint();}
  else if(act.indexOf('o:')===0){pop=act.slice(2);paint();}
  else if(act.indexOf('x:')===0){const k=act.slice(2);if(k==='state')st='all';else if(k==='ver')onlyVer=false;else if(k==='tile')tileSel='';else if(k==='cond')cond='';else if(k==='price'){pmin='';pmax='';}else vals[k]='';paint();}
 };
 document.body.appendChild(ov);
 $('bqCatQ').oninput=e=>{q=e.target.value.trim().toLowerCase();paint();};
 paint();loadProfs();
}
let restored=false,tries=0;
const rs=setInterval(()=>{
 tries++;
 if(tries>60){clearInterval(rs);restored=true;return;}
 let sv=null;try{sv=JSON.parse(sessionStorage.getItem('bqCatScr')||'null');}catch(e){}
 if(!sv){clearInterval(rs);restored=true;return;}
 let ready=false;try{ready=Array.isArray(currentListings)&&currentListings.length>0&&!!document.getElementById('bqState');}catch(e){}
 if(!ready)return;
 clearInterval(rs);
 open(sv.cat,sv.sub);
 st=sv.st||'all';tileSel=sv.tileSel||'';vals=sv.vals||{};cond=sv.cond||'';pmin=sv.pmin||'';pmax=sv.pmax||'';sort=sv.sort||'new';q=sv.q||'';onlyVer=!!sv.onlyVer;view=sv.view||'grid';
 const qi=$('bqCatQ');if(qi)qi.value=q;
 paint();restored=true;
},400);
setInterval(()=>{if(restored&&!$('bqCatScr')){try{sessionStorage.removeItem('bqCatScr');}catch(e){}}},800);
document.addEventListener('click',e=>{
 const r=e.target&&e.target.closest?e.target.closest('#subList .bqSubRow'):null;
 if(!r)return;
 const c=(function(){const t=$('subTitle').textContent;for(const k in CATEGORY_LABELS){if(CATEGORY_LABELS[k]===t)return k;}return '';})();
 if(!c)return;
 e.stopImmediatePropagation();e.preventDefault();
 $('subOverlay').classList.remove('show');
 open(c,r.dataset.k);
},true);
})();

/* ===== Settings screen (gear on Profile) ===== */
(function(){
const $=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const SUPPORT='support.buyqora@gmail.com';
let prof={},user=null;
/* ----- dark mode: recolours the app properly (no inversion); photos and emoji are untouched ----- */
{const st=document.createElement('style');st.id='bqDarkCss';
 st.textContent='html.bq-dark{background:#12161a;color-scheme:dark}html.bq-dark ::placeholder{color:#8a949b !important;opacity:1}';
 document.head.appendChild(st);}
const DK={on:false,touched:new Map(),obs:null,pend:new Set(),raf:0};
function pc(str){const m=String(str).match(/[\d.]+/g)||[];return{r:+m[0]||0,g:+m[1]||0,b:+m[2]||0,a:m[3]!==undefined?+m[3]:1};}
function hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);if(mx===r)h=(g-b)/d+(g<b?6:0);else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;}return{h,s,l};}
const H=(h,s,l)=>'hsl('+Math.round(h)+','+Math.round(s*100)+'%,'+Math.round(l*100)+'%)';
function mapBg(c){if(c.a<.9)return null;const{h,s,l}=hsl(c.r,c.g,c.b);
 if(s<.2){if(l>=.985)return '#1c2228';if(l>=.955)return '#12161a';if(l>=.82)return '#252d34';if(l>=.65)return '#323b43';return null;}
 if(l>=.8)return H(h,.3,.17);if(l>=.65)return H(h,.3,.24);return null;}
function mapText(c){if(c.a<.3)return null;const{h,s,l}=hsl(c.r,c.g,c.b);
 if(s<.2){if(l<.4)return '#e6eaed';if(l<.62)return '#a7b1b8';if(l<.78)return '#9aa5ac';return null;}
 if(l<.62)return H(h,Math.min(Math.max(s,.4),.6),.64);return null;}
function mapBd(c){if(c.a<.3)return null;const{h,s,l}=hsl(c.r,c.g,c.b);
 if(s<.2){if(l>=.7)return '#313a41';return null;}
 if(l<.42)return H(h,Math.min(Math.max(s,.4),.6),.45);if(l>=.8)return H(h,.3,.26);return null;}
function dset(el,prop,val){const st=el.style;if(st.getPropertyValue(prop)===val&&st.getPropertyPriority(prop)==='important')return;
 let t=DK.touched.get(el);if(!t){t={};DK.touched.set(el,t);}
 if(!(prop in t))t[prop]=[st.getPropertyValue(prop),st.getPropertyPriority(prop)];
 st.setProperty(prop,val,'important');}
const SKIP={SCRIPT:1,STYLE:1,LINK:1,META:1,IMG:1,VIDEO:1,CANVAS:1,IFRAME:1,NOSCRIPT:1,SOURCE:1};
function dproc(el){
 if(!el||el.nodeType!==1||SKIP[el.tagName]||el instanceof SVGElement)return;
 const cs=getComputedStyle(el);
 let v=mapBg(pc(cs.backgroundColor));if(v)dset(el,'background-color',v);
 v=mapText(pc(cs.color));if(v)dset(el,'color',v);
 for(const sd of ['top','right','bottom','left']){
  if(parseFloat(cs['border-'+sd+'-width'])>0&&cs['border-'+sd+'-style']!=='none'){
   v=mapBd(pc(cs['border-'+sd+'-color']));if(v)dset(el,'border-'+sd+'-color',v);}}
}
function dtree(root){if(!root||root.nodeType!==1)return;dproc(root);const all=root.querySelectorAll('*');for(let i=0;i<all.length;i++)dproc(all[i]);}
function dflush(){DK.raf=0;if(!DK.on)return;const items=[...DK.pend];DK.pend.clear();
 for(const n of items){if(n.nodeType===1&&n.isConnected)dtree(n);}
 if(DK.touched.size>6000){for(const k of [...DK.touched.keys()]){if(!k.isConnected)DK.touched.delete(k);}}}
function dqueue(n){DK.pend.add(n);if(!DK.raf)DK.raf=requestAnimationFrame(dflush);}
function darkOn(){
 if(DK.on)return;DK.on=true;document.documentElement.classList.add('bq-dark');
 dtree(document.body);
 DK.obs=new MutationObserver(ms=>{if(!DK.on)return;for(const m of ms){if(m.type==='attributes')dqueue(m.target);else m.addedNodes.forEach(n=>{if(n.nodeType===1)dqueue(n);});}});
 DK.obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']});
}
function darkOff(){
 if(!DK.on)return;DK.on=false;if(DK.obs){DK.obs.disconnect();DK.obs=null;}DK.pend.clear();
 document.documentElement.classList.remove('bq-dark');
 DK.touched.forEach((t,el)=>{for(const p in t){if(t[p][0]==='')el.style.removeProperty(p);else el.style.setProperty(p,t[p][0],t[p][1]);}});
 DK.touched.clear();
}
function themePref(){let t='system';try{t=localStorage.getItem('bqTheme')||'system';}catch(e){}return t;}
function applyTheme(){
 const t=themePref();let dark=t==='dark';
 if(t==='system'){try{dark=window.matchMedia('(prefers-color-scheme: dark)').matches;}catch(e){}}
 if(dark)darkOn();else darkOff();
}
applyTheme();
try{window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);}catch(e){}
const THEMENAME={system:'System (default)',light:'Light',dark:'Dark'};
function closeSet(){const o=$('bqSetScr');if(o)o.remove();}
function sheetClose(){const o=$('bqSetSheet');if(o)o.remove();}
function sheet(title,body){
 sheetClose();
 const o=document.createElement('div');o.id='bqSetSheet';
 o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:var(--bqnavh,72px);z-index:100002;background:rgba(0,0,0,.45);display:flex;align-items:flex-end';
 o.innerHTML='<div style="background:#fff;width:100%;max-height:85%;overflow-y:auto;border-radius:18px 18px 0 0;padding:18px 16px 26px;color:#222"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><div style="font-weight:bold;font-size:18px">'+esc(title)+'</div><button id="bqShX" style="font-size:26px;background:none;border:0;color:#555;padding:0 6px">✕</button></div>'+body+'</div>';
 o.onclick=e=>{if(e.target===o)sheetClose();};
 ($('bqSetScr')||document.body).appendChild(o);
 $('bqShX').onclick=sheetClose;
}
const inp=(id,label,val,type)=>'<div style="font-size:14px;color:#555;margin:8px 0 5px">'+esc(label)+'</div><input id="'+id+'" type="'+(type||'text')+'" value="'+esc(val||'')+'" style="width:100%;padding:13px;border:1.5px solid #cfd8d3;border-radius:12px;font-size:16px;box-sizing:border-box">';
const btn=(id,t,bg)=>'<button id="'+id+'" style="width:100%;margin-top:16px;padding:14px;border-radius:12px;border:0;background:'+(bg||'#0b6b3a')+';color:#fff;font-weight:bold;font-size:16px">'+esc(t)+'</button><div id="bqShMsg" style="margin-top:10px;font-size:14px"></div>';
const msg=(t,ok)=>{const m=$('bqShMsg');if(m){m.style.color=ok?'#0b6b3a':'#c0392b';m.textContent=t;}};
async function load(){
 try{const{data:{session}}=await supabaseClient.auth.getSession();if(!session)return false;user=session.user;
  let r=await supabaseClient.from('profiles').select('full_name,state,business_name,account_type,feedback_disabled').eq('id',user.id).maybeSingle();
  if(r.error)r=await supabaseClient.from('profiles').select('full_name,state,business_name,account_type').eq('id',user.id).maybeSingle();
  prof=r.data||{};
  try{const q=await supabaseClient.rpc('get_phones',{p_ids:[user.id]});if(!q.error&&q.data&&q.data[0]){prof.phone=q.data[0].phone;}else{const o=await supabaseClient.from('profiles').select('phone').eq('id',user.id).maybeSingle();if(o.data)prof.phone=o.data.phone;}}catch(e){}
  return true;}catch(e){return false;}
}
function row(ic,bg,label,val,act){
 return '<button data-a="'+act+'" style="display:flex;align-items:center;gap:14px;width:100%;padding:12px 14px;background:#fff;border:0;border-bottom:1px solid #eef1ef;text-align:left;color:#222"><span style="width:44px;height:44px;border-radius:10px;background:'+bg+';display:flex;align-items:center;justify-content:center;font-size:22px;flex:none">'+ic+'</span><span style="flex:1;min-width:0;font-size:16px">'+esc(label)+'</span>'+(val?'<span style="color:#777;font-size:14px;max-width:42%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(val)+'</span>':'')+'<span style="color:#999;font-size:22px">›</span></button>';
}
const grp=h=>'<div style="margin:10px 0;background:#fff;border-top:1px solid #eef1ef">'+h+'</div>';
async function openSet(){
 if(!(await load()))return;
 closeSet();
 const o=document.createElement('div');o.id='bqSetScr';
 o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:var(--bqnavh,72px);z-index:100001;background:#f2f4f3;overflow-y:auto;color:#222;font-family:inherit';
 o.innerHTML='<div style="position:sticky;top:0;z-index:3;background:#0b6b3a;color:#fff;display:flex;align-items:center;gap:12px;padding:10px 12px"><button data-a="back" style="flex:none;width:52px;height:52px;font-size:40px;line-height:1;font-weight:bold;background:rgba(255,255,255,.18);border:0;border-radius:14px;color:#fff;display:flex;align-items:center;justify-content:center;padding:0 0 4px">←</button><div style="font-size:20px;font-weight:bold">Settings</div></div>'+
 grp(row('👤','#e8f5ee','Personal details',prof.full_name,'personal')+row('🏢','#fff0e0','Business info',prof.business_name,'business'))+
 grp(row('📞','#e3f7e8','Phone numbers',prof.phone,'phone')+row('✉️','#fff0e0','Change email',user.email,'email')+row('🌐','#e3f7e8','Change language','English','lang'))+
 grp(row('😊','#fff0e0','Disable feedback',prof.feedback_disabled?'Disabled':'Enabled','fb')+row('📲','#e1f1fb','In-app calls','Disabled','calls')+row('🔔','#fde8ea','Manage notifications','','notif')+row('🚫','#fde8ea','Blocked users','','blocked'))+
 grp(row('ℹ️','#e9eef3','About BuyQora','','about')+row('💬','#e3f7e8','Help & Support','','help')+row('🏆','#fff6dd','Understand our badges','','badges')+row('🔖','#e9f5ee','Saved searches','','savedsearch')+row('📶','#e9eef3','Check connection','','conn')+row('🌙','#e9eef3','Dark mode',THEMENAME[themePref()],'theme'))+
 grp(row('🔒','#e9eef3','Change password','','pass')+row('🗑️','#e9eef3','Delete my account permanently','','del')+row('🚪','#e9eef3','Log out','','out'))+
 '<div style="height:30px"></div>';
 o.onclick=e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a);};
 document.body.appendChild(o);
}
async function save(upd){
 const{error}=await supabaseClient.from('profiles').update(upd).eq('id',user.id);
 return error;
}
function act(a){
 if(a==='back'){closeSet();return;}
 if(a==='business'){closeSet();const t=$('profileType');if(t&&t.scrollIntoView)t.scrollIntoView({block:'center'});return;}
 if(a==='out'){closeSet();const l=$('bqLogout');if(l)l.click();return;}
 if(a==='notif'){
  const o=$('bqSetScr'),ab=$('bqAlertBtn');if(!ab)return;
  o.style.display='none';ab.click();
  let n=0;const iv=setInterval(()=>{n++;if(!$('bqSetScr')){clearInterval(iv);return;}if(n>4&&!$('bqAlertOv')){clearInterval(iv);o.style.display='';}if(n>200){clearInterval(iv);o.style.display='';}},400);return;
 }
 if(a==='personal'){
  let so='';try{const sel=$('bqState');if(sel)for(const x of sel.options){if(x.value&&x.value!=='all')so+='<option'+(prof.state===x.value?' selected':'')+'>'+esc(x.value)+'</option>';}}catch(e){}
  sheet('Personal details',inp('bqF1','Full name',prof.full_name)+'<div style="font-size:14px;color:#555;margin:8px 0 5px">State</div><select id="bqF2" style="width:100%;padding:13px;border:1.5px solid #cfd8d3;border-radius:12px;font-size:16px;background:#fff"><option value="">Choose state</option>'+so+'</select>'+btn('bqSv','Save'));
  $('bqSv').onclick=async()=>{const n=$('bqF1').value.trim();if(!n){msg('Enter your name.');return;}const er=await save({full_name:n,state:$('bqF2').value||null});if(er){msg(er.message);return;}prof.full_name=n;prof.state=$('bqF2').value;msg('Saved ✓',true);setTimeout(()=>{sheetClose();openSet();},700);};return;
 }
 if(a==='phone'){
  sheet('Phone number',inp('bqF1','Phone number',prof.phone,'tel')+btn('bqSv','Save'));
  $('bqSv').onclick=async()=>{const v=$('bqF1').value.trim();if(v.length<7){msg('Enter a valid phone number.');return;}const er=await save({phone:v});if(er){msg(er.message);return;}prof.phone=v;msg('Saved ✓',true);setTimeout(()=>{sheetClose();openSet();},700);};return;
 }
 if(a==='email'){
  sheet('Change email','<div style="color:#555;font-size:14px">Current: '+esc(user.email)+'</div>'+inp('bqF1','New email','', 'email')+btn('bqSv','Send confirmation'));
  $('bqSv').onclick=async()=>{const v=$('bqF1').value.trim();if(!/^\S+@\S+\.\S+$/.test(v)){msg('Enter a valid email.');return;}const{error}=await supabaseClient.auth.updateUser({email:v});if(error){msg(error.message);return;}msg('Done. Check your new email and tap the confirmation link.',true);};return;
 }
 if(a==='pass'){
  sheet('Change password',inp('bqF1','New password','','password')+inp('bqF2','Confirm new password','','password')+btn('bqSv','Change password'));
  $('bqSv').onclick=async()=>{const p1=$('bqF1').value,p2=$('bqF2').value;if(p1.length<6){msg('Password must be at least 6 characters.');return;}if(p1!==p2){msg('The two passwords do not match.');return;}const{error}=await supabaseClient.auth.updateUser({password:p1});if(error){msg(error.message);return;}msg('Password changed ✓',true);};return;
 }
 if(a==='about'){
  sheet('About BuyQora','<div style="line-height:1.6;font-size:15px">BuyQora is a Nigerian marketplace where you can buy and sell almost anything, near you.<br><br>Support: <a href="mailto:'+SUPPORT+'" style="color:#0b6b3a;font-weight:bold">'+SUPPORT+'</a><br>Support is by email only.</div>');return;
 }
 if(a==='blocked'){
  closeSet();const bb=$('bqBlocked');if(bb)bb.click();return;
 }
 if(a==='help'){
  closeSet();const hl=document.querySelector('#legalLinks [data-l="contact"]');if(hl)hl.click();return;
 }
 if(a==='savedsearch'){
  closeSet();const sb=$('bqSavedBtn');if(sb)sb.click();return;
 }
 if(a==='badges'){
  sheet('Understand our badges',window.bqBadgesHTML);return;
 }
 if(a==='conn'){
  sheet('Check connection','<div id="bqCn" style="font-size:16px;padding:6px 0">Checking…</div>');
  const t0=Date.now();
  supabaseClient.from('profiles').select('id').limit(1).then(r=>{const c=$('bqCn');if(!c)return;if(r.error){c.style.color='#c0392b';c.textContent='Could not reach BuyQora. Check your internet.';}else{c.style.color='#0b6b3a';c.textContent='✓ Connected ('+(Date.now()-t0)+' ms)';}}).catch(()=>{const c=$('bqCn');if(c){c.style.color='#c0392b';c.textContent='No connection. Check your internet.';}});return;
 }
 if(a==='theme'){
  const cur=themePref();
  const o=(v,t)=>'<button data-th="'+v+'" style="display:block;width:100%;text-align:left;padding:14px;margin-bottom:8px;border-radius:12px;font-size:17px;border:1.5px solid '+(cur===v?'#0b6b3a':'#e0e0e0')+';background:'+(cur===v?'#e8f5ee':'#fff')+';color:#222">'+t+(cur===v?' ✓':'')+'</button>';
  sheet('Dark mode',o('system','System (default)')+o('light','Light')+o('dark','Dark'));
  $('bqSetSheet').querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('bqTheme',b.dataset.th);}catch(e){}applyTheme();sheetClose();openSet();});
  return;
 }
 if(a==='lang'){
  sheet('Change language','<button style="display:block;width:100%;text-align:left;padding:14px;margin-bottom:8px;border-radius:12px;font-size:17px;border:1.5px solid #0b6b3a;background:#e8f5ee;color:#222">English ✓</button>'+['Igbo','Yoruba','Hausa','Pidgin'].map(x=>'<div style="padding:14px;margin-bottom:8px;border-radius:12px;font-size:17px;border:1.5px solid #e0e0e0;color:#999">'+x+' <span style="font-size:13px">· coming soon</span></div>').join(''));return;
 }
 if(a==='calls'){
  sheet('In-app calls','<div style="line-height:1.6;font-size:15px">In-app calls are not available yet. For now, buyers can reach you by <b>Messages</b>, and by your phone number if you choose to show it on your profile.</div>');return;
 }
 if(a==='fb'){
  const off=!!prof.feedback_disabled;
  const o=(v,t,on)=>'<button data-fb="'+v+'" style="display:block;width:100%;text-align:left;padding:14px;margin-bottom:8px;border-radius:12px;font-size:17px;border:1.5px solid '+(on?'#0b6b3a':'#e0e0e0')+';background:'+(on?'#e8f5ee':'#fff')+';color:#222">'+t+'</button>';
  sheet('Feedback','<div style="font-size:14px;color:#555;margin-bottom:12px;line-height:1.5">Choose whether buyers can leave reviews and ratings on your profile.</div>'+o('0','Enabled — buyers can leave feedback',!off)+o('1','Disabled — nobody can leave new feedback',off)+'<div id="bqShMsg" style="margin-top:8px;font-size:14px"></div>');
  $('bqSetSheet').querySelectorAll('[data-fb]').forEach(b=>b.onclick=async()=>{const v=b.dataset.fb==='1';const er=await save({feedback_disabled:v});if(er){msg('This option is not ready yet. Please try again later.');return;}prof.feedback_disabled=v;msg('Saved ✓',true);setTimeout(()=>{sheetClose();openSet();},600);});
  return;
 }
 if(a==='del'){
  sheet('Delete my account','<div style="color:#c0392b;font-size:15px;line-height:1.5">This permanently deletes your account and cannot be undone. Type <b>DELETE</b> to confirm.</div>'+inp('bqF1','','','text')+btn('bqSv','Delete my account permanently','#c0392b'));
  $('bqSv').onclick=async()=>{if($('bqF1').value.trim()!=='DELETE'){msg('Type DELETE in capital letters.');return;}
   const{error}=await supabaseClient.rpc('delete_my_account');
   if(error){const m=$('bqShMsg');if(m){m.style.color='#c0392b';m.innerHTML='We could not delete it automatically. Please email <a href="mailto:'+SUPPORT+'?subject=Delete%20my%20account" style="color:#0b6b3a;font-weight:bold">'+SUPPORT+'</a> and we will delete it for you.';}return;}
   try{await supabaseClient.auth.signOut();}catch(e){}location.reload();};return;
 }
}
function gear(){
 const m=document.querySelector('#profileOverlay .modal');
 if(!m)return;
 const vis=$('profileOverlay')&&$('profileOverlay').classList.contains('show');
 let g=$('bqGearBar');
 if(!vis){return;}
 if(!g){
  m.insertAdjacentHTML('afterbegin','<div id="bqGearBar" style="position:sticky;top:0;z-index:6;display:flex;justify-content:flex-end;background:#fff;padding:2px 0 6px"><button id="bqGear" aria-label="Settings" style="display:flex;align-items:center;gap:8px;padding:9px 16px;border-radius:14px;border:1.5px solid #0b6b3a;background:#fff;color:#0b6b3a;font-weight:bold;font-size:16px"><span style="font-size:22px">⚙️</span>Settings</button></div>');
  $('bqGear').onclick=openSet;
 }
}
setInterval(gear,700);
})();

/* ===== Real photos on the home category tiles (falls back to the emoji if a photo is missing) ===== */
(function(){
{const st=document.createElement('style');st.textContent='#bqCats .bq-cat i{position:relative;overflow:hidden;height:74px !important;border-radius:16px !important;background:#1f272c !important}#bqCats .bq-cat i img.bqCatPh{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}';document.head.appendChild(st);}
function run(){
 document.querySelectorAll('#bqCats .bq-cat').forEach(b=>{
  const i=b.querySelector('i');if(!i||i.querySelector('img.bqCatPh')||i.dataset.ph==='none')return;
  const id=b.dataset.c;
  const im=new Image();im.className='bqCatPh';im.alt='';im.loading='lazy';
  im.onerror=()=>{i.dataset.ph='none';im.remove();};
  im.src='tile-'+id+'.png?v=1';
  i.appendChild(im);
 });
}
setInterval(run,800);run();
})();

/* ===== Strong screen headers: arrow never scrolls away, spaced, shows press ===== */
(function(){
const st=document.createElement('style');
st.textContent=
'.bqHdr{position:sticky;top:0;z-index:30;background:var(--bqhb,#fff);display:flex;align-items:center;gap:10px;padding:8px 4px 10px;margin:0 0 12px}'+
'.bqHdr>.close{position:static!important;float:none!important;margin:0!important;display:inline-flex!important;align-items:center;justify-content:center;min-width:52px;height:52px;font-size:38px!important;line-height:1;font-weight:700;border-radius:14px;background:rgba(11,107,58,.10);-webkit-tap-highlight-color:transparent;transition:background .1s,transform .1s}'+
'.bqHdr>.close:active,#subClose:active{background:rgba(11,107,58,.35)!important;transform:scale(.92)}'+
'.bqHdr>h1,.bqHdr>h2,.bqHdr>h3{margin:0!important;display:block!important}'+
'#subOverlay .modal{padding:0!important}'+
'#subOverlay .modal>div:first-child{position:sticky!important;top:0!important;z-index:30!important;background:#fff!important;padding:8px 12px!important;margin:0!important;min-height:0!important}'+
'#subTitle{margin:0!important;font-size:20px!important}'+
'#subClose{border-radius:14px;background:rgba(11,107,58,.10);transition:background .1s,transform .1s}'+
'#bqNav button{transition:transform .1s}#bqNav button:active{transform:scale(.92)}';
document.head.appendChild(st);
function bgOf(m){
 let e=m;while(e&&e!==document.body){const c=getComputedStyle(e).backgroundColor;if(c&&c!=='transparent'&&c!=='rgba(0, 0, 0, 0)')return c;e=e.parentElement;}
 return '#fff';
}
function wrap(){
 document.querySelectorAll('.modal-overlay>.modal').forEach(m=>{
  if(m.parentElement.id==='chatOverlay'||m.dataset.bqh)return;
  const c=m.querySelector(':scope>.close');if(!c)return;
  const h=c.nextElementSibling;
  const w=document.createElement('div');w.className='bqHdr';
  m.insertBefore(w,c);w.appendChild(c);
  if(h&&/^H[1-3]$/.test(h.tagName))w.appendChild(h);
  w.style.setProperty('--bqhb',bgOf(m));
  m.dataset.bqh='1';
 });
}
setInterval(wrap,500);
/* bottom menu: green highlight moves the instant you tap */
document.addEventListener('click',e=>{
 const b=e.target&&e.target.closest?e.target.closest('#bqNav [data-n]'):null;if(!b)return;
 document.querySelectorAll('#bqNav [data-n]').forEach(x=>x.classList.toggle('on',x===b));
},true);
})();


/* ===== Fix: header gap + bottom menu highlight that really follows the screen ===== */
(function(){
function scroller(h){let e=h.parentElement;while(e&&e!==document.body){const o=getComputedStyle(e).overflowY;if(o==='auto'||o==='scroll')return e;e=e.parentElement;}return null;}
function fixTop(){
 document.querySelectorAll('.bqHdr,#subOverlay .modal>div:first-child').forEach(h=>{
  const sc=scroller(h);if(!sc)return;
  const p=parseFloat(getComputedStyle(sc).paddingTop)||0;
  h.style.setProperty('top',(-p)+'px','important');
 });
}
setInterval(fixTop,300);
const MAP=[['profileOverlay','me'],['inboxOverlay','msg'],['favoritesOverlay','saved'],['sellOverlay','sell']];
let tapped='home';
const G='#1b8a3a',GR='#8b9096';
function shown(id){const e=document.getElementById(id);return !!(e&&e.classList.contains('show'));}
function anyScreen(){return !!document.querySelector('.modal-overlay.show')||['bqPayOv','bqSavedOv','bqAlertOv','bqSetScr','bqDashOv','bqOvOv','bqAuditOv','bqCatScr'].some(i=>document.getElementById(i));}
function byTitle(){
 const o=[...document.querySelectorAll('.modal-overlay.show')].pop();if(!o)return null;
 const h=o.querySelector('h1,h2,h3');const t=(h?h.textContent:'').toLowerCase();
 if(t.indexOf('my profile')>-1)return 'me';
 if(t.indexOf('message')>-1||t.indexOf('inbox')>-1)return 'msg';
 if(t.indexOf('saved')>-1||t.indexOf('favorite')>-1)return 'saved';
 return null;
}
function cur(){
 for(let i=0;i<MAP.length;i++){if(shown(MAP[i][0]))return MAP[i][1];}
 const t=byTitle();if(t)return t;
 if(anyScreen())return tapped;
 tapped='home';return 'home';
}
function paint(c){
 const n=document.getElementById('bqNav');if(!n)return;
 n.querySelectorAll('[data-n]').forEach(b=>{
  const on=b.dataset.n===c;b.classList.toggle('on',on);
  if(b.dataset.n==='sell')return;
  b.style.setProperty('color',on?G:GR,'important');
  b.style.setProperty('font-weight',on?'700':'400','important');
  const ic=b.querySelector('b');if(ic){ic.style.filter=on?'none':'grayscale(1) opacity(.55)';}
 });
}
document.addEventListener('click',e=>{
 const b=e.target&&e.target.closest?e.target.closest('#bqNav [data-n]'):null;if(!b)return;
 tapped=b.dataset.n;paint(tapped);
},true);
setInterval(()=>paint(cur()),200);
})();


/* ===== Seller name on every listing card in the home grid (like Jiji) ===== */
(function(){
const P={};let busy=false;
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function row(p){
 const nm=p.business_name||p.full_name||'Seller';
 const av=p.logo_url?'<img src="'+esc(p.logo_url)+'" alt="" style="width:100%;height:100%;object-fit:cover">':esc(nm.charAt(0).toUpperCase());
 return '<div class="bqSel" style="display:flex;align-items:center;gap:6px;font-size:13px;margin:6px 0 2px"><span style="width:22px;height:22px;border-radius:50%;background:#dfe7e2;color:#244;flex:0 0 22px;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:bold">'+av+'</span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0">'+esc(nm)+'</span>'+'</div>';
}
async function run(){
 if(busy)return;
 const grid=document.getElementById('productGrid');if(!grid)return;
 const cards=[...grid.querySelectorAll('.product[data-idx]')].filter(c=>!c.querySelector('.bqSel'));
 if(!cards.length)return;
 let list=[];try{list=window.currentFilteredListings||currentFilteredListings||[];}catch(e){}
 const need=[...new Set(cards.map(c=>(list[c.dataset.idx]||{}).seller_id).filter(id=>id&&!P[id]))];
 busy=true;
 try{
  if(need.length){
   const{data}=await supabaseClient.from('profiles').select('id,full_name,business_name,logo_url,verification_status').in('id',need);
   (data||[]).forEach(p=>{P[p.id]=p;});
   need.forEach(id=>{if(!P[id])P[id]={id:id};});
  }
  cards.forEach(c=>{
   if(c.querySelector('.bqSel'))return;
   const l=list[c.dataset.idx];if(!l)return;
   c.insertAdjacentHTML('beforeend',row(P[l.seller_id]||{}));
   const pi=c.querySelector('.product-image'),pp=P[l.seller_id]||{};
   if(pi&&l.image_url&&!pi.querySelector('.bqWm')&&window.bqWm)pi.insertAdjacentHTML('beforeend',window.bqWm(pp.business_name||pp.full_name||'Seller',false));
  });
 }catch(e){}
 busy=false;
}
setInterval(run,700);
})();

/* ===== Messages screen: title on top, search and tabs on their own rows ===== */
(function(){
const st=document.createElement('style');
st.textContent='#inboxOverlay .bqHdr{flex-wrap:wrap;row-gap:8px}#inboxOverlay .bqHdr>.bq-isearch{flex:1 1 100%;width:100%;margin:0!important}#inboxOverlay .bqHdr>.bq-tabs{flex:1 1 100%;width:100%;margin:0!important}#inboxOverlay .bqHdr>.bq-tabs button{flex:1 1 0;text-align:center}';
document.head.appendChild(st);
setInterval(()=>{
 const w=document.querySelector('#inboxOverlay .bqHdr');if(!w)return;
 const m=w.parentElement;
 const s=m.querySelector(':scope>.bq-isearch'),t=m.querySelector(':scope>.bq-tabs');
 if(s)w.appendChild(s);
 if(t)w.appendChild(t);
},300);
})();


/* ===== Promotion badge on the listing page (crown etc.) ===== */
(function(){
const IC={basic:'🚀',featured:'⭐',premium:'🥇',top:'🏆',vip:'👑',diamond:'💎'};
setInterval(()=>{
 try{
  const img=document.getElementById('dMainImg');if(!img)return;
  const box=img.parentElement;if(!box)return;
  const l=(typeof currentDetailListing!=='undefined')?currentDetailListing:null;
  const old=box.querySelector('.bqCrown');
  const pr=l&&window.bqPromoOf?window.bqPromoOf(l):null;
  if(!pr){if(old)old.remove();return;}
  if(old&&old.dataset.id===String(l.id))return;
  if(old)old.remove();
  if(getComputedStyle(box).position==='static')box.style.position='relative';
  box.insertAdjacentHTML('beforeend','<span class="bqCrown" data-id="'+l.id+'" style="position:absolute;top:14px;left:14px;z-index:3">'+window.bqBadge(pr.package_id,true)+'</span>');
 }catch(e){}
},500);
})();


/* ===== Review Like + Comment (needs review_likes and review_comments tables) ===== */
(function(){
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const LK={},CM={};let me=null,busy=false;
async function uid(){try{const{data:{session}}=await supabaseClient.auth.getSession();me=session?session.user.id:null;}catch(e){me=null;}return me;}
function needLogin(){if(window.openAuth)openAuth('login');}
function draw(card){
 const id=card.dataset.rid,L=LK[id]||{n:0,mine:false},C=CM[id]||0;
 const lk=card.querySelector('[data-a="like"]');
 lk.innerHTML='👍 Like <b>'+L.n+'</b>';lk.style.color=L.mine?'#0b6b3a':'';lk.style.fontWeight=L.mine?'700':'';
 const cn=card.querySelector('[data-a="cnt"]');
 cn.style.display=C>0?'block':'none';cn.innerHTML='↳ '+C+' comment'+(C===1?'':'s');
}
async function loadComments(card){
 const id=card.dataset.rid,box=card.querySelector('.bqCm');
 box.innerHTML='<div style="color:#777;font-size:13px;margin-top:8px">Loading...</div>';
 const{data,error}=await supabaseClient.from('review_comments').select('id,user_id,body,created_at').eq('review_id',id).order('created_at',{ascending:true}).limit(50);
 if(error){box.innerHTML='<div style="color:#c0392b;font-size:13px;margin-top:8px">Comments are not ready yet. Please try again later.</div>';return;}
 const rows=data||[];CM[id]=rows.length;draw(card);
 const nm={};
 try{const ids=[...new Set(rows.map(r=>r.user_id))];if(ids.length){const{data:pp}=await supabaseClient.from('profiles').select('id,full_name,business_name').in('id',ids);(pp||[]).forEach(p=>{nm[p.id]=p.business_name||p.full_name;});}}catch(e){}
 await uid();
 box.innerHTML=rows.map(r=>'<div style="margin-top:10px;padding:8px 10px;background:rgba(128,128,128,.12);border-radius:10px;font-size:14px"><b>'+esc(nm[r.user_id]||'User')+'</b>'+(r.user_id===me?' <a data-del="'+r.id+'" style="float:right;color:#c0392b;font-size:12.5px;cursor:pointer">Delete</a>':'')+'<div style="margin-top:3px;line-height:1.4">'+esc(r.body)+'</div></div>').join('')+
  '<div style="display:flex;gap:8px;margin-top:10px"><input class="bqCmIn" maxlength="500" placeholder="Write a comment" style="flex:1;min-width:0;padding:10px 12px;border-radius:10px;border:1px solid #cfdad4;font-size:15px"><button class="bqCmGo" style="flex:none;padding:0 16px;border:0;border-radius:10px;background:#0b6b3a;color:#fff;font-weight:700">Send</button></div>';
}
async function init(){
 if(busy)return;
 const cards=[...document.querySelectorAll('.bq-fb [data-rid]')].filter(c=>!c.querySelector('.bqAct'));
 if(!cards.length)return;
 busy=true;
 cards.forEach(c=>c.insertAdjacentHTML('beforeend','<div class="bqAct" style="display:flex;gap:24px;align-items:center;margin-top:12px;font-size:15px;color:#555"><span data-a="like" style="cursor:pointer;padding:4px 0">👍 Like <b>0</b></span><span data-a="cmt" style="cursor:pointer;padding:4px 0">↩ Comment</span></div><div data-a="cnt" style="display:none;margin-top:8px;font-size:14px;color:#555;cursor:pointer">↳ 0 comments</div><div class="bqCm"></div>'));
 const ids=cards.map(c=>c.dataset.rid);
 await uid();
 try{
  const{data:lk}=await supabaseClient.from('review_likes').select('review_id,user_id').in('review_id',ids);
  ids.forEach(i=>{LK[i]={n:0,mine:false};});
  (lk||[]).forEach(r=>{const o=LK[r.review_id];if(o){o.n++;if(r.user_id===me)o.mine=true;}});
  const{data:cm}=await supabaseClient.from('review_comments').select('review_id').in('review_id',ids);
  ids.forEach(i=>{CM[i]=0;});(cm||[]).forEach(r=>{CM[r.review_id]=(CM[r.review_id]||0)+1;});
 }catch(e){}
 cards.forEach(draw);
 busy=false;
}
document.addEventListener('click',async e=>{
 const card=e.target.closest&&e.target.closest('.bq-fb [data-rid]');if(!card)return;
 const id=card.dataset.rid;
 const a=e.target.closest('[data-a]');
 const go=e.target.closest('.bqCmGo');
 const del=e.target.closest('[data-del]');
 if(a&&a.dataset.a==='like'){
  if(!await uid()){needLogin();return;}
  const o=LK[id]||(LK[id]={n:0,mine:false});const was=o.mine;
  o.mine=!was;o.n+=was?-1:1;draw(card);
  const r=was?await supabaseClient.from('review_likes').delete().eq('review_id',id).eq('user_id',me):await supabaseClient.from('review_likes').insert({review_id:id});
  if(r.error){o.mine=was;o.n+=was?1:-1;draw(card);alert('Likes are not ready yet. Please try again later.');}
 }else if(a&&(a.dataset.a==='cmt'||a.dataset.a==='cnt')){
  const box=card.querySelector('.bqCm');
  if(box.innerHTML.trim()){box.innerHTML='';}else{loadComments(card);}
 }else if(go){
  if(!await uid()){needLogin();return;}
  const inp=card.querySelector('.bqCmIn'),t=inp.value.trim();if(!t)return;
  go.disabled=true;
  const{error}=await supabaseClient.from('review_comments').insert({review_id:id,body:t});
  go.disabled=false;
  if(error){alert('Could not send your comment. Please try again later.');return;}
  loadComments(card);
 }else if(del){
  if(!confirm('Delete your comment?'))return;
  const{error}=await supabaseClient.from('review_comments').delete().eq('id',del.dataset.del);
  if(error){alert('Could not delete the comment.');return;}
  loadComments(card);
 }
});
setInterval(init,700);
})();


/* ===== Listing tags: white text on green so they are easy to read ===== */
(function(){
const st=document.createElement('style');
st.textContent='.detail-tag{background:#0b6b3a!important;color:#ffffff!important;border:0!important;font-weight:600!important}';
document.head.appendChild(st);
})();


/* ===== Online status: remember when each user was last active ===== */
(function(){
let last=0;
async function beat(){
 if(document.hidden||Date.now()-last<55000)return;
 try{
  const{data:{session}}=await supabaseClient.auth.getSession();
  if(!session)return;
  last=Date.now();
  await supabaseClient.from('profiles').update({last_seen:new Date().toISOString()}).eq('id',session.user.id);
 }catch(e){}
}
setInterval(beat,30000);beat();
document.addEventListener('visibilitychange',beat);
})();


/* ===== Refined promotion badge (one look everywhere) ===== */
(function(){
const ICON={
 vip:'<path d="M3 8l4.5 4L12 4l4.5 8L21 8l-2 11H5z"/>',
 diamond:'<path d="M6.5 3h11L22 9l-10 12L2 9z"/>',
verified:'<path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z"/><path d="M8.2 12.2l2.7 2.7 5-5.6" fill="none" stroke="#1b1b1d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
 star:'<path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4 6.1 20.7l1.3-6.6L2.5 9.5l6.6-.8z"/>'
};
const ST={
 vip:['VIP','#d4af37','crown'],diamond:['DIAMOND','#2fc4d9','diamond'],top:['SPONSORED','#f08a8a','star'],
 verified:['VERIFIED','#4da3ff','verified'],premium:['PREMIUM','#c995e6','star'],featured:['FEATURED','#ffab66','star'],basic:['PROMOTED','#86bdea','star'],
bq_basic:['BASIC','#86bdea','star'],bq_std:['PROMOTED','#86bdea','star'],bq_prem:['BOOST PREMIUM','#c995e6','star'],bq_featured:['FEATURED','#ffab66','star'],bq_premium:['PREMIUM','#c995e6','star'],bq_top:['TOP','#f08a8a','star'],bq_topplus:['TOP+','#ff6f91','star'],bq_viptop:['VIP TOP','#d4af37','crown'],bq_viptopplus:['VIP TOP+','#f0c040','crown'],bq_vip2x:['2X VIP TOP+','#ffd54f','crown'],boost1:['BOOST','#4db6ac','star'],boost2:['BOOST','#4db6ac','star'],boost3:['BOOST','#4db6ac','star'],boost4:['BOOST','#4db6ac','star']
};
window.bqVerTick=function(){return '<svg width="15" height="15" viewBox="0 0 24 24" fill="#4da3ff" role="img" aria-label="Verified" style="flex:none;display:inline-block;vertical-align:-2px;margin-left:4px"><title>Verified</title>'+ICON.verified+'</svg>';};
window.bqBadge=function(pkg,mode){
 const x=ST[pkg]||ST.basic;
 const ic=(pkg==='vip'||x[2]==='crown')?ICON.vip:(pkg==='diamond')?ICON.diamond:(pkg==='verified')?ICON.verified:ICON.star;
 const col=x[1];
 return '<span class="bqBdg" title="'+x[0]+'" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;height:22px;max-width:100%;box-sizing:border-box;padding:0 8px 0 6px;border-radius:6px;background:#1b1b1d;border:1px solid '+col+';color:'+col+';font-size:10.5px;font-weight:700;letter-spacing:.1em;line-height:1;white-space:nowrap;vertical-align:middle;box-shadow:0 1px 4px rgba(0,0,0,.35)"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex:none;display:block">'+ic+'</svg><span style="display:block;line-height:1">'+x[0]+'</span></span>';
};
})();


/* ===== Seller name on every listing photo (like Jiji) ===== */
(function(){
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
window.bqWm=function(name,big){
 return '<canvas class="bqWm" data-n="'+esc(name)+'" data-big="'+(big?1:0)+'" style="position:absolute;left:4%;width:92%;top:'+(big?'58%':'60%')+';transform:translateY(-50%);height:'+(big?'64px':'32px')+';pointer-events:none;z-index:1"></canvas>';
};
setInterval(()=>{
 document.querySelectorAll('canvas.bqWm:not([data-d])').forEach(c=>{
  const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
  const d=Math.min(window.devicePixelRatio||1,3);
  c.width=Math.round(w*d);c.height=Math.round(h*d);
  const x=c.getContext('2d');x.scale(d,d);
  const big=c.dataset.big==='1';
  x.textAlign='center';x.textBaseline='middle';
  x.shadowColor='rgba(255,255,255,.5)';x.shadowBlur=2;x.fillStyle='rgba(20,20,20,.38)';
  if('letterSpacing' in x)x.letterSpacing=big?'2px':'1px';
  x.font='700 '+(big?10:7)+'px sans-serif';
  x.fillText('POSTED ON BUYQORA',w/2,big?h*0.2:h*0.25);
  const nm=(c.dataset.n||'').toUpperCase();
  let fs=big?21:11;x.font='700 '+fs+'px sans-serif';
  while(x.measureText(nm).width>w-6&&fs>8){fs--;x.font='700 '+fs+'px sans-serif';}
  x.fillText(nm,w/2,big?h*0.66:h*0.7);
  c.dataset.d='1';
 });
},300);
const NM={};window.bqSellerNm=NM;
setInterval(async()=>{
 try{
  const img=document.getElementById('dMainImg');if(!img)return;
  const box=img.parentElement;if(!box)return;
  const l=(typeof currentDetailListing!=='undefined')?currentDetailListing:null;if(!l||!l.seller_id)return;
  const cur=box.querySelector('.bqWm');
  if(cur&&cur.dataset.id===String(l.id))return;
  if(NM[l.seller_id]===undefined){
   const{data}=await supabaseClient.from('profiles').select('full_name,business_name').eq('id',l.seller_id).maybeSingle();
   NM[l.seller_id]=(data&&(data.business_name||data.full_name))||'Seller';
  }
  const again=box.querySelector('.bqWm');if(again)again.remove();
  if(getComputedStyle(box).position==='static')box.style.position='relative';
  box.insertAdjacentHTML('beforeend',window.bqWm(NM[l.seller_id],true));
  box.querySelector('.bqWm').dataset.id=String(l.id);
 }catch(e){}
},600);
})();


/* ===== Full-screen photo viewer: seller name on photo + "Like what you saw?" on the last photo ===== */
(function(){
const $=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
let dismissed=false,lastCount='';
const BTN='display:flex;align-items:center;justify-content:center;gap:10px;width:100%;box-sizing:border-box;padding:16px;border-radius:12px;font-size:19px;font-weight:600;cursor:pointer;';
setInterval(()=>{
 const v=$('bqViewer');if(!v)return;
 if(getComputedStyle(v).display==='none'){dismissed=false;lastCount='';const o=$('bqVCta');if(o)o.remove();const w=$('bqVWm');if(w)w.remove();return;}
 const l=(typeof currentDetailListing!=='undefined')?currentDetailListing:null;
 const nm=(l&&window.bqSellerNm&&window.bqSellerNm[l.seller_id])||'';
 if(nm&&!$('bqVWm')&&window.bqWm){v.insertAdjacentHTML('beforeend',window.bqWm(nm,true));v.lastElementChild.id='bqVWm';v.lastElementChild.style.zIndex='1';}
 const ct=($('bqVCount')||{}).textContent||'';
 if(ct!==lastCount){lastCount=ct;dismissed=false;}
 const m=ct.match(/(\d+)\s*\/\s*(\d+)/);
 const last=!!(m&&m[1]===m[2]&&+m[2]>1);
 let o=$('bqVCta');
 if(last&&!dismissed){
  if(!o){
   const tel=document.querySelector('#detailContent a[href^="tel:"]');
   v.insertAdjacentHTML('beforeend','<div id="bqVCta" style="position:absolute;inset:0;z-index:1;background:rgba(0,0,0,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 12%;text-align:center;color:#fff"><div style="font-size:26px;font-weight:700">Like what you saw?</div><div style="font-size:17px;margin:10px 0 26px">Contact the seller now to negotiate!</div>'+
    (tel?'<a id="bqVCall" href="'+esc(tel.getAttribute('href'))+'" style="'+BTN+'background:#1fb85a;color:#fff;text-decoration:none;margin-bottom:14px"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>Call</a>':'')+
    '<div id="bqVChat" style="'+BTN+'border:2px solid #1fb85a;color:#1fb85a;background:rgba(0,0,0,.45)"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M4 3h16a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H8l-5 4V4a1 1 0 0 1 1-1zm4 6v2h8V9zm0 4v2h5v-2z"/></svg>Start chat</div></div>');
   o=$('bqVCta');
   o.addEventListener('click',e=>{
    if(e.target.closest('#bqVCall'))return;
    if(e.target.closest('#bqVChat')){
     dismissed=true;o.remove();
     const c=$('bqVClose');if(c)c.click();
     setTimeout(()=>{const t=document.querySelector('#detailContent textarea');if(t){t.scrollIntoView({block:'center'});t.focus();}},250);
     return;
    }
    dismissed=true;o.remove();
   });
  }
 }else if(o){o.remove();}
},300);
})();


/* crown now sits in the location row (top right of the info card), not on the photo */
(function(){
const st=document.createElement('style');
st.textContent='.bqCrown{display:none!important}';
document.head.appendChild(st);
})();


/* location line: badge lines up with the text */
(function(){
const st=document.createElement('style');
st.textContent='.bq-locrow{align-items:center!important;min-height:0!important;line-height:1.2!important;margin-bottom:4px!important}';
document.head.appendChild(st);
})();


/* ===== Advert at the top of the listing page (like Jiji) ===== */
(function(){
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
let ads=[],loadedAt=0,timer=null,cur=0,shownAds=[];
async function load(){
 if(Date.now()-loadedAt<60000)return;
 loadedAt=Date.now();
 try{
  const{data}=await supabaseClient.from('ad_campaigns').select('id,title,image_url,video_url,link_url,states').eq('status','active').gt('expires_at',new Date().toISOString());
  ads=(data||[]).sort(()=>Math.random()-0.5);
 }catch(e){ads=[];}
}
function show(box,i){
 cur=(i+shownAds.length)%shownAds.length;
 box.querySelectorAll('[data-lad]').forEach((el,j)=>{el.style.opacity=j===cur?1:0;el.style.pointerEvents=j===cur?'auto':'none';});
 const d=box.querySelector('.bqLadDots');
 if(d)d.innerHTML=shownAds.map((a,j)=>'<span style="display:inline-block;width:6px;height:6px;border-radius:50%;margin:0 2px;background:'+(j===cur?'#fff':'rgba(255,255,255,.45)')+'"></span>').join('');
 const a=shownAds[cur];
 try{const k='bqld'+a.id;if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,'1');supabaseClient.rpc('banner_view',{p_id:a.id}).then(()=>{},()=>{});}}catch(e){}
}
function build(l){
 const st=l.state||'all';
 shownAds=ads.filter(a=>!a.states||!a.states.length||a.states.includes(st));
 clearInterval(timer);
 if(!shownAds.length)return null;
 const box=document.createElement('div');box.id='bqListAd';box.dataset.l=String(l.id);
 box.style.cssText='margin:0 0 12px';
 box.innerHTML='<div style="position:relative;border-radius:12px;overflow:hidden;aspect-ratio:3/1;background:#222">'+
  shownAds.map((a,i)=>{const s='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:'+(i?0:1)+';transition:opacity .5s;'+(a.link_url?'cursor:pointer':'');return a.video_url?'<video data-lad="'+esc(a.id)+'" src="'+esc(a.video_url)+'" poster="'+esc(a.image_url)+'" muted autoplay loop playsinline preload="metadata" style="'+s+'"></video>':'<img data-lad="'+esc(a.id)+'" src="'+esc(a.image_url)+'" alt="'+esc(a.title)+'" style="'+s+'">';}).join('')+
  '<span style="position:absolute;top:6px;left:6px;background:rgba(0,0,0,.6);color:#fff;font-size:10px;padding:2px 7px;border-radius:999px">Sponsored</span>'+
  (shownAds.length>1?'<div class="bqLadDots" style="position:absolute;bottom:6px;left:0;right:0;text-align:center"></div>':'')+'</div>';
 box.addEventListener('click',e=>{
  const el=e.target.closest('[data-lad]');if(!el)return;
  const a=shownAds.find(x=>String(x.id)===el.dataset.lad);
  if(!a||!a.link_url)return;
  supabaseClient.rpc('banner_click',{p_id:a.id}).then(()=>{},()=>{});
  window.open(a.link_url,'_blank','noopener');
 });
 return box;
}
setInterval(async()=>{
 try{
  const photo=document.querySelector('#detailOverlay .detail-image');
  const old=document.getElementById('bqListAd');
  const ov=document.getElementById('detailOverlay');
  if(!photo||!ov||!ov.classList.contains('show')){if(old){old.remove();clearInterval(timer);}return;}
  const l=(typeof currentDetailListing!=='undefined')?currentDetailListing:null;if(!l)return;
  if(old&&old.dataset.l===String(l.id)&&old.nextElementSibling===photo)return;
  if(old)old.remove();
  await load();
  const box=build(l);if(!box)return;
  photo.parentElement.insertBefore(box,photo);
  show(box,0);
  box.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{});});
  if(shownAds.length>1)timer=setInterval(()=>show(box,cur+1),5000);
 }catch(e){}
},700);
})();

/* ===== Side adverts: sponsored tiles in the list (phone) + right-hand column (tablet/computer) ===== */
(function(){
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
let ads=[],loadedAt=0;
async function load(){
 if(Date.now()-loadedAt<60000)return;
 loadedAt=Date.now();
 try{
  const{data}=await supabaseClient.from('ad_campaigns').select('id,title,image_url,video_url,link_url,states').eq('status','active').gt('expires_at',new Date().toISOString());
  ads=(data||[]).sort(()=>Math.random()-0.5);
 }catch(e){ads=[];}
}
function forState(){
 const st=(typeof activeState!=='undefined')?activeState:'all';
 return ads.filter(a=>st==='all'||!a.states||!a.states.length||a.states.includes(st));
}
function seen(a,k){try{const key=k+a.id;if(!sessionStorage.getItem(key)){sessionStorage.setItem(key,'1');supabaseClient.rpc('banner_view',{p_id:a.id}).then(()=>{},()=>{});}}catch(e){}}
function open(a){
 if(!a||!a.link_url)return;
 supabaseClient.rpc('banner_click',{p_id:a.id}).then(()=>{},()=>{});
 window.open(a.link_url,'_blank','noopener');
}
/* ---- A) sponsored tiles inside the home list, always in the right-hand column ---- */
function tile(a){
 const d=document.createElement('div');
 d.className='bqAdTile';d.dataset.ad=a.id;
 d.style.cssText='border:1px solid rgba(128,128,128,.3);border-radius:14px;overflow:hidden;cursor:'+(a.link_url?'pointer':'default')+';align-self:start';
 d.innerHTML='<div style="position:relative;aspect-ratio:1/1;background:#222">'+
  (a.video_url?'<video src="'+esc(a.video_url)+'" poster="'+esc(a.image_url)+'" muted autoplay loop playsinline preload="metadata" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>':'<img src="'+esc(a.image_url)+'" alt="'+esc(a.title)+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">')+
  '<span style="position:absolute;top:8px;left:8px;background:rgba(0,0,0,.6);color:#fff;font-size:10px;padding:2px 8px;border-radius:999px">Sponsored</span></div>'+
  '<div style="padding:10px 12px 12px"><div style="font-weight:700;font-size:15px;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical">'+esc(a.title||'')+'</div>'+(a.link_url?'<div style="margin-top:6px;font-size:13px;font-weight:600;color:#ff6b00">Learn more ›</div>':'')+'</div>';
 d.onclick=()=>open(a);
 const v=d.querySelector('video');if(v){v.muted=true;v.play().catch(()=>{});}
 seen(a,'bqgd');
 return d;
}
function placeTiles(){
 const grid=document.getElementById('productGrid');if(!grid)return;
 const list=forState();
 const cards=[...grid.querySelectorAll('.product[data-idx]')];
 const want=[];
 if(list.length){for(let r=3,k=0;r<cards.length;r+=7,k++)want.push({r,a:list[k%list.length]});}
 const have=[...grid.querySelectorAll('.bqAdTile')];
 const sig=want.map(w=>w.r+':'+w.a.id).join(',')+'|'+cards.length;
 if(grid.dataset.adSig===sig&&have.length===want.length)return;
 have.forEach(t=>t.remove());
 want.forEach(w=>{const before=cards[w.r];if(before)grid.insertBefore(tile(w.a),before);});
 grid.dataset.adSig=sig;
}
/* ---- B) right-hand column on wide screens ---- */
const st=document.createElement('style');
st.textContent='#bqSideAd{display:none}@media (min-width:1000px){#bqSideAd{display:block;position:fixed;right:18px;top:110px;width:250px;max-height:calc(100vh - 140px);overflow:auto;z-index:5}}';
document.head.appendChild(st);
function side(){
 let p=document.getElementById('bqSideAd');
 const list=forState().slice(0,3);
 const sig=list.map(a=>a.id).join(',');
 if(!list.length){if(p)p.remove();return;}
 if(p&&p.dataset.sig===sig)return;
 if(p)p.remove();
 p=document.createElement('div');p.id='bqSideAd';p.dataset.sig=sig;
 p.innerHTML=list.map(a=>'<div data-sa="'+esc(a.id)+'" style="position:relative;border-radius:14px;overflow:hidden;margin-bottom:12px;aspect-ratio:4/5;background:#222;cursor:'+(a.link_url?'pointer':'default')+'">'+
  (a.video_url?'<video src="'+esc(a.video_url)+'" poster="'+esc(a.image_url)+'" muted autoplay loop playsinline preload="metadata" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>':'<img src="'+esc(a.image_url)+'" alt="'+esc(a.title)+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">')+
  '<span style="position:absolute;top:8px;left:8px;background:rgba(0,0,0,.6);color:#fff;font-size:10px;padding:2px 8px;border-radius:999px">Sponsored</span>'+
  '<div style="position:absolute;left:0;right:0;bottom:0;padding:24px 12px 12px;background:linear-gradient(transparent,rgba(0,0,0,.75));color:#fff;font-weight:700;font-size:15px">'+esc(a.title||'')+'</div></div>').join('');
 p.onclick=e=>{const c=e.target.closest('[data-sa]');if(!c)return;open(ads.find(x=>String(x.id)===c.dataset.sa));};
 document.body.appendChild(p);
 list.forEach(a=>seen(a,'bqsd'));
 p.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{});});
}
setInterval(async()=>{try{await load();placeTiles();if(window.innerWidth>=1000)side();}catch(e){}},500);
})();

/* ===== Refresh keeps you on the same screen (listing page, My listings, Sell, settings, admin and more) ===== */
(function(){
const KEY='bqScreen3';
let ready=false;
const $=id=>document.getElementById(id);
const OV=[
 ['bqSetScr','gear'],['bqSavedOv','bqSavedBtn'],['bqAlertOv','bqAlertBtn'],['bqPayOv','bqPayBtn'],
 ['promoOverlay','my'],['editOverlay','my'],
 ['aprOverlay','bqPromoAdmin'],['lpOverlay','bqLpAdmin'],['adsAdmOverlay','bqAdsAdmin'],['verOverlay','bqVerBtn'],
 ['adFormOverlay','adform'],['myAdsOverlay','bqMyAds'],['blockOverlay','bqBlocked'],['sellOverlay','sell'],['myOverlay','my']
];
function isOpen(id){
 const e=$(id);if(!e)return false;
 if(e.classList.contains('modal-overlay'))return e.classList.contains('show');
 return getComputedStyle(e).display!=='none';
}
function now(){
 const d=$('detailOverlay');
 if(d&&d.classList.contains('show')){
  const l=(typeof currentDetailListing!=='undefined')?currentDetailListing:null;
  if(l&&l.id!=null)return{t:'detail',id:String(l.id)};
 }
 for(const[id,code]of OV){if(isOpen(id))return{t:'ov',c:code};}
 return null;
}
setInterval(()=>{
 if(!ready)return;
 try{const s=now();if(s)sessionStorage.setItem(KEY,JSON.stringify(s));else sessionStorage.removeItem(KEY);}catch(e){}
},400);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function waitFor(fn,ms){const t0=Date.now();while(Date.now()-t0<(ms||9000)){const r=fn();if(r)return r;await wait(250);}return null;}
async function logged(){try{const{data:{session}}=await supabaseClient.auth.getSession();return !!session;}catch(e){return false;}}
async function findListing(id){
 try{const hit=(typeof currentListings!=='undefined'?currentListings:[]).find(x=>String(x.id)===id);if(hit)return hit;}catch(e){}
 try{const{data}=await supabaseClient.from('listings').select('*').eq('id',id).maybeSingle();return data||null;}catch(e){return null;}
}
async function replay(code){
 if(code==='my'){if(window.openMine&&await logged())await window.openMine();return;}
 if(code==='sell'){if(window.openSell&&await logged())window.openSell();return;}
 if(code==='adform'){if(window.openAdForm&&await logged())window.openAdForm();return;}
 const id=code==='gear'?'bqGear':code;
 const b=await waitFor(()=>$(id));
 if(b)b.click();
}
setTimeout(async()=>{
 try{
  const raw=sessionStorage.getItem(KEY);
  if(raw){
   const s=JSON.parse(raw);
   if(s.t==='detail'&&s.id&&typeof window.openDetail==='function'){const l=await findListing(s.id);if(l)await window.openDetail(l);}
   else if(s.t==='ov'&&s.c)await replay(s.c);
  }
 }catch(e){}
 ready=true;
},2600);
})();


/* ===== Seller name under Recommended / Featured / Recently viewed rows ===== */
(function(){
const P={};let busy=false;
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const st=document.createElement('style');
st.textContent='.bqRowNm{font-size:12px;color:#555;margin-top:2px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';
document.head.appendChild(st);
async function run(){
 if(busy)return;
 const cells=[...document.querySelectorAll('#bqRec>[data-id],#bqFeat>[data-id],#bqRv>[data-id]')].filter(c=>!c.querySelector('.bqRowNm'));
 if(!cells.length)return;
 let list=[];try{list=currentListings||[];}catch(e){}
 const byId={};list.forEach(l=>{byId[String(l.id)]=l;});
 const need=[...new Set(cells.map(c=>(byId[c.dataset.id]||{}).seller_id).filter(id=>id&&!P[id]))];
 busy=true;
 try{
  if(need.length){
   const{data}=await supabaseClient.from('profiles').select('id,full_name,business_name').in('id',need);
   (data||[]).forEach(p=>{P[p.id]=p;});
   need.forEach(id=>{if(!P[id])P[id]={id:id};});
  }
  cells.forEach(c=>{
   if(c.querySelector('.bqRowNm'))return;
   const l=byId[c.dataset.id];if(!l)return;
   const p=P[l.seller_id]||{};
   c.insertAdjacentHTML('beforeend','<div class="bqRowNm">'+esc(p.business_name||p.full_name||'Seller')+'</div>');
  });
 }catch(e){}
 busy=false;
}
setInterval(run,700);
})();


/* ===== Stop saving/downloading pictures (long-press, right-click, drag) ===== */
(function(){
const st=document.createElement('style');
st.textContent='img,video{-webkit-touch-callout:none !important;-webkit-user-drag:none !important;user-drag:none !important;-webkit-user-select:none !important;user-select:none !important}';
document.head.appendChild(st);
function isPic(t){return t&&t.closest&&(t.tagName==='IMG'||t.closest('.product-image,#bqViewer,#dMainImg,.bq-rec,.bq-sim,.bqWm'));}
document.addEventListener('contextmenu',e=>{if(isPic(e.target))e.preventDefault();},true);
document.addEventListener('dragstart',e=>{if(isPic(e.target))e.preventDefault();},true);
})();


/* ===== Refresh the "Feedback about seller" box when the Reviews screen is closed ===== */
(function(){
const $=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const dt=d=>{const x=new Date(d);const z=n=>String(n).padStart(2,'0');return z(x.getDate())+'/'+z(x.getMonth()+1)+'/'+String(x.getFullYear()).slice(2);};
async function refresh(){
 try{
  const d=$('detailOverlay');if(!d||!d.classList.contains('show'))return;
  const l=(typeof currentDetailListing!=='undefined')?currentDetailListing:null;if(!l||!l.seller_id)return;
  const {data:rv}=await supabaseClient.from('reviews').select('id,rating,comment,created_at,reviewer_id').eq('seller_id',l.seller_id).order('created_at',{ascending:false}).limit(5);
  const {data:sm}=await supabaseClient.from('seller_ratings').select('review_count').eq('seller_id',l.seller_id).maybeSingle();
  let fb=document.querySelector('.bq-fb');
  if(!rv||!rv.length){if(fb)fb.remove();return;}
  const pm={};
  try{const ids=[...new Set(rv.map(x=>x.reviewer_id))];const{data:pp}=await supabaseClient.from('profiles').select('id,full_name,business_name,logo_url').in('id',ids);(pp||[]).forEach(p=>{pm[p.id]=p;});}catch(e){}
  const cardH=r=>{
   const p=pm[r.reviewer_id]||{};const who=p.business_name||p.full_name||'Buyer';const n=Math.round(r.rating||0);
   const av=p.logo_url?'<img src="'+esc(p.logo_url)+'" alt="" style="width:100%;height:100%;object-fit:cover">':esc(who.charAt(0).toUpperCase());
   return '<div data-rid="'+esc(r.id)+'" style="background:#f5f7f6;border-radius:14px;padding:14px;margin-top:12px;color:#1b2a22">'+
    '<div style="display:flex;align-items:center;gap:10px"><span style="width:40px;height:40px;border-radius:50%;background:#dfe7e2;flex:0 0 40px;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;font-weight:bold">'+av+'</span><b style="font-size:16px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(who)+'</b><span style="color:#777;font-size:13px">'+esc(dt(r.created_at))+'</span></div>'+
    '<div style="font-size:20px;margin:8px 0 6px;letter-spacing:2px"><span style="color:#f5a623">'+'★'.repeat(n)+'</span><span style="color:#cdd5d0">'+'★'.repeat(5-n)+'</span></div>'+
    (r.comment?'<div style="font-size:15px;line-height:1.5">'+esc(r.comment)+'</div>':'')+'</div>';
  };
  const html='<div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h4 style="margin:0">Feedback about seller</h4><a class="bq-viewall" style="display:inline!important;margin:0!important;color:#0b6b3a;font-weight:600;white-space:nowrap;cursor:pointer">View all'+(sm&&sm.review_count?' ('+sm.review_count+')':'')+' ›</a></div>'+rv.map(cardH).join('');
  if(!fb){
   const anchor=$('bqRate');if(!anchor)return;
   fb=document.createElement('div');fb.className='bq-bottom bq-fb';
   anchor.insertAdjacentElement('afterend',fb);
  }
  fb.innerHTML=html;
  fb.querySelector('.bq-viewall').onclick=()=>{const a=$('bqRateLink');if(a)a.click();};
 }catch(e){}
}
const rov=$('revOverlay');
if(rov){
 let was=rov.classList.contains('show');
 new MutationObserver(()=>{
  const now=rov.classList.contains('show');
  if(was&&!now)setTimeout(refresh,700);
  was=now;
 }).observe(rov,{attributes:true,attributeFilter:['class']});
}
})();



/* ===== Photo viewer like Jiji: top bar (back, 2/2, save, share) + thumbnail strip ===== */
(function(){
const $=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const st=document.createElement('style');
st.textContent='#bqViewer{padding:64px 0 96px !important;box-sizing:border-box !important}'+
 '#bqVClose,#bqVPrev,#bqVNext{display:none !important}'+
 '#bqVCount{top:0 !important;bottom:auto !important;left:64px !important;right:auto !important;width:auto !important;text-align:left !important;height:64px !important;line-height:64px !important;font-size:19px !important;color:#fff !important;z-index:4 !important;pointer-events:none}'+
 '#bqVBar{position:absolute;top:0;left:0;right:0;height:64px;background:#000;z-index:3;display:flex;align-items:center;justify-content:space-between;padding:0 6px}'+
 '#bqVBar .bqVb{width:52px;height:52px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff}'+
 '#bqVThumbs{position:absolute;bottom:0;left:0;right:0;height:96px;background:#000;z-index:3;display:flex;gap:10px;align-items:center;padding:0 12px;overflow-x:auto;box-sizing:border-box}'+
 '#bqVThumbs img{width:68px;height:68px;object-fit:cover;border-radius:6px;flex:none;cursor:pointer}';
document.head.appendChild(st);
const v=$('bqViewer');if(!v)return;
const ICON={
 back:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 5l-7 7 7 7"/></svg>',
 save:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
 saved:'<svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
 share:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>'
};
v.insertAdjacentHTML('beforeend','<div id="bqVBar"><div class="bqVb" id="bqVBack" role="button" aria-label="Back">'+ICON.back+'</div><div style="display:flex"><div class="bqVb" id="bqVSave" role="button" aria-label="Save">'+ICON.save+'</div><div class="bqVb" id="bqVShare" role="button" aria-label="Share">'+ICON.share+'</div></div></div><div id="bqVThumbs"></div>');
$('bqVBack').onclick=()=>{const c=$('bqVClose');if(c)c.click();};
$('bqVShare').onclick=()=>{const b=$('dShare');if(b)b.click();};
$('bqVSave').onclick=()=>{const b=$('detailFavBtn');if(b)b.click();setTimeout(paintSave,500);};
$('bqVThumbs').onclick=e=>{const im=e.target.closest('img[data-i]');if(im&&window.bqVShow)window.bqVShow(+im.dataset.i);};
function paintSave(){
 try{const l=currentDetailListing;const on=!!(l&&currentFavorites&&currentFavorites.has(l.id));$('bqVSave').innerHTML=on?ICON.saved:ICON.save;}catch(e){}
}
let sig='';
setInterval(()=>{
 if(getComputedStyle(v).display==='none'){sig='';return;}
 if(!window.bqVList)return;
 const list=window.bqVList()||[],idx=window.bqVIdx();
 const s2=list.join('|')+'#'+idx;
 if(s2===sig)return;
 sig=s2;
 const t=$('bqVThumbs');
 t.style.display=list.length>1?'flex':'none';
 t.innerHTML=list.map((u,i)=>'<img data-i="'+i+'" alt="" src="'+esc(u)+'" style="border:2px solid '+(i===idx?'#fff':'transparent')+';opacity:'+(i===idx?'1':'.55')+'">').join('');
 const cur=t.querySelector('img[data-i="'+idx+'"]');if(cur&&cur.scrollIntoView)cur.scrollIntoView({inline:'center',block:'nearest'});
 paintSave();
},250);
})();


/* ===== Photo viewer: keep the screen steady (no shaking) when Share opens ===== */
(function(){
const $=id=>document.getElementById(id);
const v=$('bqViewer'),sh=$('bqVShare');if(!v||!sh)return;
const st=document.createElement('style');
st.textContent='#bqViewer{touch-action:none !important;overscroll-behavior:contain !important}';
document.head.appendChild(st);
function freeze(){
 try{const r=v.getBoundingClientRect();v.style.top='0';v.style.left='0';v.style.right='0';v.style.bottom='auto';v.style.height=Math.round(r.height)+'px';}catch(e){}
}
function unfreeze(){v.style.height='';v.style.bottom='';v.style.top='';v.style.left='';v.style.right='';}
sh.onclick=()=>{freeze();const b=$('dShare');if(b)b.click();};
setInterval(()=>{if(getComputedStyle(v).display==='none'&&v.style.height)unfreeze();},500);
})();


/* ===== Understand our badges: shared text + tile on Profile ===== */
(function(){
window.bqBadgesHTML="<div style=\"line-height:1.55;font-size:15px;max-height:68vh;overflow-y:auto;padding-right:4px\"><p>At BuyQora, our special badges help users recognize sellers who have chosen additional paid services or completed specific requirements on the platform. Each badge has its own meaning, benefits, and eligibility requirements.</p><h4 style=\"margin:14px 0 4px\">👑 1. VIP Crown Badge</h4><p>The VIP Crown represents a seller who has purchased an eligible VIP promotional package on BuyQora.</p><p><b>What it means:</b></p><ul style=\"margin:0 0 6px 18px;padding:0\"><li>The seller has paid for an eligible VIP service.</li><li>The badge identifies the seller's VIP status.</li><li>The seller may receive additional promotional visibility according to the package purchased.</li></ul><p><b>Important:</b> The VIP Crown is not free. Sellers must pay for the eligible VIP package to qualify. The badge does not automatically guarantee that a seller is honest or that every transaction is safe.</p><h4 style=\"margin:14px 0 4px\">💎 2. Diamond Badge</h4><p>The Diamond badge represents a seller who has purchased an eligible premium promotional package on BuyQora.</p><p><b>What it means:</b></p><ul style=\"margin:0 0 6px 18px;padding:0\"><li>The seller has paid for an eligible Diamond or premium service.</li><li>The badge distinguishes the seller's premium promotional status.</li><li>The seller may receive enhanced listing visibility or other benefits included in the package.</li></ul><p><b>Important:</b> The Diamond badge is a paid feature, not a free reward. Its benefits depend on the package purchased. It does not, by itself, confirm the seller's identity.</p><h4 style=\"margin:14px 0 4px\">🥇 3. Medal Badge — Verified Seller</h4><p>The Medal badge represents a seller who has successfully completed BuyQora's identity verification process and paid the required verification fee.</p><p><b>What it means:</b></p><ul style=\"margin:0 0 6px 18px;padding:0\"><li>The seller has paid the required verification fee.</li><li>The seller has completed the required identity checks successfully.</li><li>The badge helps buyers identify sellers whose identities have been verified by BuyQora.</li></ul><p><b>Important:</b> The Medal badge is not free. Sellers must pay the verification fee and pass the required checks before receiving it. Paying alone does not guarantee approval.</p><h4 style=\"margin:14px 0 4px\">🔒 Our Commitment to Transparency</h4><p>BuyQora believes in clear information and honest transactions. Our badges serve different purposes:</p><ul style=\"margin:0 0 6px 18px;padding:0\"><li>👑 VIP Crown: Paid VIP promotional status.</li><li>💎 Diamond: Paid premium promotional status.</li><li>🥇 Medal: Paid identity verification, subject to successful verification.</li></ul><p>Please remember: A promotional badge is not a guarantee of product quality, seller honesty, or a risk-free transaction. Buyers should always check listing details, ask questions, and use caution before making payments.</p><p style=\"color:#0b6b3a;font-weight:bold\">BuyQora — Buy. Sell. Discover. Promote. Grow.</p></div>";

function add(){
 if(document.getElementById('bqBadgeBtn'))return;
 const a=document.getElementById('bqHelpBtn')||document.getElementById('bqAlertBtn');
 if(!a)return;
 a.insertAdjacentHTML('afterend','<button class="button" id="bqBadgeBtn">🏆 Understand our badges</button>');
 document.getElementById('bqBadgeBtn').onclick=open;
}
function close(){const o=document.getElementById('bqBadgeOv');if(o)o.remove();}
function open(){
 close();
 const o=document.createElement('div');o.id='bqBadgeOv';
 o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:var(--bqnavh,72px);z-index:100003;background:rgba(0,0,0,.45);display:flex;align-items:flex-end';
 o.innerHTML='<div style="background:#fff;width:100%;max-height:85%;overflow-y:auto;border-radius:18px 18px 0 0;padding:18px 16px 26px;color:#222"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><div style="font-weight:bold;font-size:20px">Understand our badges</div><span id="bqBadgeX" style="font-size:30px;line-height:1;padding:0 6px;cursor:pointer">✕</span></div>'+window.bqBadgesHTML.replace('max-height:68vh;overflow-y:auto;','')+'</div>';
 o.onclick=e=>{if(e.target===o||e.target.id==='bqBadgeX')close();};
 document.body.appendChild(o);
}
setInterval(add,1000);
})();



/* ===== Seller Longevity Star badge (membership time only; free and automatic) ===== */
(function(){
const LEVELS=[
{k:'legacy',m:96,name:'Legacy',title:'Legacy Member',txt:'at least 8 years',desc:'Recognises sellers who have maintained an active BuyQora membership for eight years. This is a permanent loyalty achievement.',c:'#ffc83d',s:'#8a5a00'},
{k:'royal',m:60,name:'Royal',title:'Distinguished Member',txt:'at least 5 years',desc:'Recognises sellers who have reached five years of active BuyQora membership.',c:'#8e5be8',s:'#4a2c8f'},
{k:'platinum',m:36,name:'Platinum',title:'Veteran Member',txt:'at least 3 years',desc:'Recognises sellers who have reached three years of BuyQora membership.',c:'#9cc3d5',s:'#4f7f95'},
{k:'gold',m:24,name:'Gold',title:'Loyal Member',txt:'at least 2 years',desc:'Recognises sellers who have reached two years of BuyQora membership.',c:'#f2b01e',s:'#a56a00'},
{k:'silver',m:12,name:'Silver',title:'Established Member',txt:'at least 1 year',desc:'Recognises sellers who have reached one year of BuyQora membership.',c:'#c3c9ce',s:'#7a848b'},
{k:'bronze',m:6,name:'Bronze',title:'Recognized Member',txt:'at least 6 months',desc:'Recognises sellers who have reached six months of BuyQora membership.',c:'#cd7f32',s:'#8a4f14'}
];
function addMonths(d,n){const x=new Date(d.getTime());const day=x.getDate();x.setMonth(x.getMonth()+n);if(x.getDate()!==day)x.setDate(0);return x;}
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
window.bqStarLevel=function(created){
 const d=created?new Date(created):null;if(!d||isNaN(d))return null;
 const now=new Date();
 for(const L of LEVELS){if(now>=addMonths(d,L.m))return L;}
 return null;
};
function icon(L,sz){
const star='<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill="'+L.c+'" stroke="'+L.s+'" stroke-width="1.6" stroke-linejoin="round"/>';
let body=star;
if(L.k==='legacy'){
body='<g transform="translate(12 12) scale(.74) translate(-12 -12)">'+star+'</g><path d="M3.2 7c-1.6 4-1.2 8.8 1.6 12" fill="none" stroke="'+L.s+'" stroke-width="1.6" stroke-linecap="round"/><path d="M20.8 7c1.6 4 1.2 8.8-1.6 12" fill="none" stroke="'+L.s+'" stroke-width="1.6" stroke-linecap="round"/>';
}else if(L.k==='royal'){
body='<g transform="translate(12 14.2) scale(.74) translate(-12 -12)">'+star+'</g><path d="M6.8 7.4L8 3.6l2.3 2.5L12 2.8l1.7 3.3L16 3.6l1.2 3.8z" fill="#f2b01e" stroke="#8a5a00" stroke-width="1.1" stroke-linejoin="round"/>';
}
return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" aria-hidden="true" style="flex:none">'+body+'</svg>';
}
window.bqStarIconHTML=icon;window.bqStarLevels=LEVELS;
window.bqStarChip=function(created,small){
 const L=window.bqStarLevel(created);if(!L)return '';
 return '<span class="bqStarChip" role="button" tabindex="0" aria-label="'+esc(L.name)+' — tap for details" data-c="'+esc(created)+'" style="display:inline-flex;align-items:center;gap:'+(small?'4':'6')+'px;background:rgba(128,128,128,.2);border-radius:'+(small?'12':'10')+'px;padding:'+(small?'3px 8px':'5px 11px')+';font-size:'+(small?'12':'14')+'px;font-weight:600;white-space:nowrap;cursor:pointer">'+icon(L,small?13:16)+esc(L.name)+'</span>';
};
function close(){const o=document.getElementById('bqStarOv');if(o)o.remove();}
function open(created){
 const L=window.bqStarLevel(created);if(!L)return;
 close();
 const o=document.createElement('div');o.id='bqStarOv';
 o.style.cssText='position:fixed;inset:0;z-index:100004;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:20px';
 o.innerHTML='<div style="background:#fff;color:#222;border-radius:18px;max-width:420px;width:100%;padding:22px 20px;text-align:center"><div style="display:flex;justify-content:center">'+icon(L,56)+'</div><div style="font-weight:bold;font-size:20px;margin-top:8px">'+esc(L.name)+'</div><div style="color:#0b6b3a;font-weight:bold;margin-top:2px">'+esc(L.title)+'</div><p style="margin:12px 0 8px;line-height:1.5">'+esc(L.desc)+'</p><p style="margin:0 0 10px;line-height:1.55;font-size:14px;text-align:left"><b>Why this seller has it:</b> an active member for '+esc(L.txt)+'.<br><b>Paid or earned:</b> earned automatically. It cannot be bought.<br><b>Permanent:</b> it stays on the profile once earned.<br><b>What it shows:</b> long-term membership on BuyQora.</p><p style="margin:0 0 14px;line-height:1.45;font-size:13px;color:#555">The Star badge shows membership time only. It is not proof of identity, honesty or successful sales, and it does not guarantee a risk-free transaction.</p><button id="bqStarX" style="width:100%;padding:12px;border:0;border-radius:12px;background:#0b6b3a;color:#fff;font-size:16px;font-weight:bold">Close</button></div>';
 o.onclick=e=>{if(e.target===o||e.target.id==='bqStarX')close();};
 document.body.appendChild(o);
}
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.bqStarChip');if(c){e.preventDefault();e.stopPropagation();open(c.dataset.c);}},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('bqStarChip')){e.preventDefault();open(e.target.dataset.c);}});
})();



/* ===== Add the Star badge to the "Understand our badges" text ===== */
(function(){
if(!window.bqBadgesHTML||!window.bqStarLevels)return;
const L=window.bqStarLevels.slice().reverse();
const rows=L.map(x=>'<li style="list-style:none;margin:0 0 8px -18px;display:flex;align-items:center;gap:10px">'+window.bqStarIconHTML(x,24)+'<span><b>'+x.name+'</b> — '+x.title+' ('+x.txt.replace('at least ','')+')</span></li>').join('');
const sec='<h4 style="margin:14px 0 4px">⭐ 4. Loyalty Badges (Star) — Membership Time</h4><p>The Star badge represents how long a seller has maintained a BuyQora account. It is free and automatic, and sellers cannot buy it or edit it.</p><p><b>Levels:</b></p><ul style="margin:0 0 6px 18px;padding:0">'+rows+'</ul><p><b>Important:</b> The Star badge shows membership time only. It is not proof of identity, honesty or successful sales, and it does not by itself make a transaction risk-free.</p>';
let h=window.bqBadgesHTML;
const mark='<h4 style="margin:14px 0 4px">🔒 Our Commitment to Transparency</h4>';
const rew='<h4 style="margin:14px 0 4px">🎁 5. Membership Reward — Extra Free Listings</h4><p>Every seller can post 1 listing for free. Sellers who stay on BuyQora for a long time also earn extra free listings. The reward is free and automatic, and it is not a paid package or a verification badge.</p><p><b>Extra free listings by account age:</b></p><ul style="margin:0 0 6px 18px;padding:0"><li>3 months: 1</li><li>6 months: 2</li><li>9 months: 3</li><li>12 months: 3</li><li>18 months: 4</li><li>24 months: 4</li><li>36 months: 5</li><li>48 months: 6</li><li>60 months: 7</li></ul><p><b>Important:</b> The reward is counted from the real date the account was created. It is shown in the Seller dashboard. It does not mean the seller is verified, honest or risk-free to deal with.</p>';
if(h.indexOf(mark)>-1)h=h.replace(mark,sec+rew+mark);
const med='<li>🥇 Medal: Paid identity verification, subject to successful verification.</li>';
if(h.indexOf(med)>-1)h=h.replace(med,med+'<li>⭐ Star: Free recognition for how long the seller has been on BuyQora.</li><li>🎁 Membership reward: Extra free listings for long-term members. Free and automatic.</li>');
window.bqBadgesHTML=h;
})();


/* ===== Call button opens a contact sheet (like Jiji): WhatsApp, Mobile call, safety tips ===== */
(function(){
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function close(){const o=document.getElementById('bqCallSheet');if(o)o.remove();}
function reveal(a){
const tel=(a.getAttribute('href')||'').replace(/^tel:/,'');
const shown=tel.replace(/^\+234/,'0');
a.innerHTML='\uD83D\uDCDE '+esc(shown);
a.dataset.shown='1';
const wa=document.getElementById('bqWhatsApp');if(wa)wa.classList.add('bq-wa-on');
const wrap=a.closest('.bq-contactrow')||a.parentNode;
if(wrap&&!document.getElementById('bqPayWarn')){
const w=document.createElement('div');w.id='bqPayWarn';
w.style.cssText='display:flex;align-items:center;gap:12px;border:1.5px solid rgba(128,128,128,.55);border-radius:12px;padding:14px;margin:10px 0;font-size:16px;line-height:1.35';
w.innerHTML='<span style="font-size:26px;line-height:1">\u26A0\uFE0F</span><span>Do not pay in advance even for the delivery!</span>';
wrap.insertAdjacentElement('afterend',w);
}
}
function open(a){
 close();
 const tel=(a.getAttribute('href')||'').replace(/^tel:/,'');
 const shown=tel.replace(/^\+234/,'0');
 const card=document.querySelector('#detailContent .bq-seller')||document.querySelector('.bq-seller');
 let name='Seller',since='',ads='',av='';
 if(card){
  const b=card.querySelector('.bq-sinfo b');if(b)name=b.textContent.trim();
  const pills=card.querySelectorAll('.bq-sinfo span[style*="inline-flex"]');
  pills.forEach(p=>{const t=p.textContent.trim();if(/on BuyQora/i.test(t))since=t;});
  const v=card.querySelector('.bq-viewads');if(v){const m=v.textContent.match(/\((\d+)\)/);if(m)ads=m[1]+(m[1]==='1'?' ad':' ads');}
  const im=card.querySelector('.bq-av img');
  av=im?'<img src="'+esc(im.getAttribute('src'))+'" alt="" style="width:100%;height:100%;object-fit:cover">':esc((name.charAt(0)||'S').toUpperCase());
 }else{av=esc((name.charAt(0)||'S').toUpperCase());}
 const wa=document.getElementById('bqWhatsApp');
 const sub=[since,ads].filter(Boolean).join(', ');
 const BTN='display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700;font-size:16px;border-radius:12px;padding:13px 10px;text-decoration:none;min-width:150px;box-sizing:border-box';
 const row=(t,s,btn)=>'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 0;border-top:1px solid #e6ebe8"><div style="min-width:0"><div style="font-size:18px;font-weight:600;overflow:hidden;text-overflow:ellipsis">'+t+'</div><div style="color:#667;font-size:14px;margin-top:2px">'+s+'</div></div>'+btn+'</div>';
 const o=document.createElement('div');o.id='bqCallSheet';
 o.style.cssText='position:fixed;inset:0;z-index:100005;background:rgba(0,0,0,.5);display:flex;align-items:flex-end';
 o.innerHTML='<div style="background:#fff;color:#1b2a22;width:100%;border-radius:18px 18px 0 0;padding:10px 16px 22px;max-height:90%;overflow-y:auto">'+
  '<div style="width:48px;height:5px;border-radius:3px;background:#cfd6d2;margin:0 auto 14px"></div>'+
  '<div style="display:flex;align-items:center;gap:12px;padding-bottom:14px"><span style="width:56px;height:56px;border-radius:14px;background:#dfe7e2;display:inline-flex;align-items:center;justify-content:center;font-weight:bold;font-size:22px;overflow:hidden;flex:none">'+av+'</span><div style="min-width:0"><div style="font-size:20px;font-weight:700;overflow:hidden;text-overflow:ellipsis">'+esc(name)+'</div>'+(sub?'<div style="color:#667;font-size:14px">'+esc(sub)+'</div>':'')+'</div></div>'+
  (wa?row('WhatsApp','Message or call on WhatsApp','<a href="'+esc(wa.getAttribute('href'))+'" target="_blank" rel="noopener" style="'+BTN+';background:#25d366;color:#fff">💬 WhatsApp</a>'):'')+
  row(esc(shown),'Charged at your operator\'s rate','<a href="tel:'+esc(tel)+'" style="'+BTN+';background:#fff;color:#0b6b3a;border:2px solid #0b6b3a">📞 Mobile call</a>')+
  '<div style="border-top:1px solid #e6ebe8;padding-top:14px;font-size:15px;line-height:1.5"><div>❗ <b>Never pay in advance!</b> Even for the delivery.</div><div style="margin-top:8px">✅ Tell the seller you got their number on BuyQora so they know where you came from.</div></div></div>';
 o.onclick=e=>{if(e.target===o)close();};
 document.body.appendChild(o);
}
document.addEventListener('click',e=>{
 const a=e.target.closest&&e.target.closest('a.bq-call');
 if(!a)return;
 if(a.dataset.shown==='1')return;
e.preventDefault();e.stopPropagation();reveal(a);
},true);
})();


/* ===== WhatsApp now lives only inside the Call sheet (page button hidden; its link feeds the sheet) ===== */
(function(){
const st=document.createElement('style');
st.textContent='#bqWhatsApp:not(.bq-wa-on){display:none !important}';
document.head.appendChild(st);
})();



/* ===== "Contact for price": tick-box on Post form; price 0 is shown as "Contact for price" ===== */
(function(){
const $=id=>document.getElementById(id);
const neg=$('sellNeg'),sp=$('sellPrice');
if(neg&&sp&&!$('sellContact')){
 const lab=neg.closest('label')||neg.parentElement;
 lab.insertAdjacentHTML('afterend','<label style="display:flex;gap:8px;align-items:center;margin-bottom:12px"><input type="checkbox" id="sellContact" style="width:auto;margin:0"> Contact for price (no fixed price)</label>');
 const cb=$('sellContact');
 const apply=()=>{
  if(cb.checked){sp.value='0';sp.disabled=true;sp.style.opacity='.5';neg.checked=false;neg.disabled=true;}
  else{if(sp.value==='0')sp.value='';sp.disabled=false;sp.style.opacity='';neg.disabled=false;}
 };
 cb.addEventListener('change',()=>{apply();try{sp.dispatchEvent(new Event('input',{bubbles:true}));}catch(e){}});
 setInterval(()=>{if(cb.checked&&sp.value===''){cb.checked=false;apply();}},700);
}
const SEL='#productGrid,#bqCatBody,#detailContent,#bqRec,#bqFeat,#bqRv,#favoritesOverlay,.bq-sim';
function sweep(){
 document.querySelectorAll(SEL).forEach(root=>{
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
  let n;const hits=[];
  while((n=w.nextNode())){if(/^\s*₦\s*0\s*$/.test(n.nodeValue))hits.push(n);}
  hits.forEach(t=>{t.nodeValue='Contact for price';const p=t.parentElement;if(p){p.style.color='#0b6b3a';p.style.fontWeight='700';}});
 });
}
setInterval(sweep,600);
})();


/* ===== Replace the red 📍 emoji with a normal location icon (like Jiji) ===== */
(function(){
const SVG='<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>';
function sweep(){
 try{
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(n){
   const p=n.parentNode;if(!p)return NodeFilter.FILTER_REJECT;
   const t=p.nodeName;if(t==='SCRIPT'||t==='STYLE'||t==='TEXTAREA')return NodeFilter.FILTER_REJECT;
   return n.nodeValue.indexOf('📍')>-1?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
  }});
  const list=[];let n;while((n=w.nextNode()))list.push(n);
  list.forEach(node=>{
   const v=node.nodeValue,i=v.indexOf('📍');
   const before=v.slice(0,i),after=v.slice(i+2).replace(/^\s+/,'');
   const pin=document.createElement('span');
   pin.className='bqPin';
   pin.style.cssText='display:inline-flex;width:1.05em;height:1.05em;vertical-align:-0.2em;margin-right:5px;opacity:.85';
   pin.innerHTML=SVG;
   const par=node.parentNode;
   if(before)par.insertBefore(document.createTextNode(before),node);
   par.insertBefore(pin,node);
   node.nodeValue=after;
  });
 }catch(e){}
}
setInterval(sweep,700);
})();



/* ===== Medal ("Verified") and Star chips on listing cards, like Jiji ===== */
(function(){
const MED='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" style="flex:none"><path d="M7 1.5h10l-5 8.5z" fill="#4da3ff"/><circle cx="12" cy="15.5" r="6.5" fill="#d9dee2" stroke="#8fa0ab" stroke-width="1.4"/><circle cx="12" cy="15.5" r="3.6" fill="none" stroke="#8fa0ab" stroke-width="1.3"/></svg>';
window.bqMedalChip=function(){
 return '<span class="bqMedalChip" title="Verified seller" style="display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;padding:3px 8px;border-radius:12px;background:#eaf3ff;color:#1f6fd1;white-space:nowrap">'+MED+'Verified</span>';
};
const C={};let busy=false;
async function run(){
 if(busy)return;
 const grid=document.getElementById('productGrid');if(!grid)return;
 const cards=[...grid.querySelectorAll('.product[data-idx]')].filter(c=>!c.hasAttribute('data-bqchips')&&c.querySelector('.bqSel'));
 if(!cards.length)return;
 let list=[];try{list=window.currentFilteredListings||currentFilteredListings||[];}catch(e){}
 const need=[...new Set(cards.map(c=>(list[c.dataset.idx]||{}).seller_id).filter(id=>id&&!C[id]))];
 busy=true;
 try{
  if(need.length){
   const{data}=await supabaseClient.from('profiles').select('id,verification_status,created_at').in('id',need);
   (data||[]).forEach(p=>{C[p.id]=p;});
   need.forEach(id=>{if(!C[id])C[id]={id:id};});
  }
  cards.forEach(c=>{
   const l=list[c.dataset.idx];if(!l)return;
   c.setAttribute('data-bqchips','1');
   const p=C[l.seller_id]||{};
   const ch=(p.verification_status==='verified'?window.bqMedalChip():'')+(window.bqStarChip?window.bqStarChip(p.created_at,true):'');
   if(!ch)return;
   const sel=c.querySelector('.bqSel');
   sel.insertAdjacentHTML('afterend','<div class="bqChips" style="display:flex;flex-wrap:wrap;gap:5px;margin:6px 0 2px">'+ch+'</div>');
  });
 }catch(e){}
 busy=false;
}
setInterval(run,800);
})();


/* ===== Premium VIP crown + faceted Diamond icons, and tap-to-explain for VIP, Diamond and Medal ===== */
(function(){
const CROWN='<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;display:block"><path d="M3 9l4.500 4.500L12 5l4.500 8.500L21 9l-1.800 10H4.800z" fill="#f2c230" stroke="#a8791a" stroke-width="1.2" stroke-linejoin="round"/><path d="M7.500 13.500L12 5l4.500 8.500" fill="none" stroke="#ffe08a" stroke-width="1.200" stroke-linejoin="round"/><rect x="5" y="17" width="14" height="2.600" rx=".7" fill="#c99a18" stroke="#a8791a" stroke-width=".8"/><circle cx="3" cy="8.200" r="1.500" fill="#fff3c4" stroke="#a8791a" stroke-width=".8"/><circle cx="12" cy="4.300" r="1.600" fill="#fff3c4" stroke="#a8791a" stroke-width=".8"/><circle cx="21" cy="8.200" r="1.500" fill="#fff3c4" stroke="#a8791a" stroke-width=".8"/><circle cx="12" cy="13.800" r="1.400" fill="#e0405a" stroke="#8a1c30" stroke-width=".6"/></svg>';
const DIAM='<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;display:block"><g stroke="#14788a" stroke-width=".8" stroke-linejoin="round"><path d="M6.500 3H10L8 9H2z" fill="#aef0f8"/><path d="M10 3h4l2 6H8z" fill="#e3fcff"/><path d="M14 3h3.500L22 9h-6z" fill="#7ddbe8"/><path d="M2 9h6l4 12z" fill="#4fc3d6"/><path d="M8 9h8l-4 12z" fill="#8fe6f2"/><path d="M16 9h6L12 21z" fill="#34a8bd"/></g></svg>';
window.bqCrownSvg=CROWN;window.bqDiamSvg=DIAM;
const orig=window.bqBadge;
if(typeof orig==='function'){
 window.bqBadge=function(pkg,mode){
  const h=orig(pkg,mode);
  if(pkg!=='vip'&&pkg!=='diamond')return h;
  return h.replace(/<svg[\s\S]*?<\/svg>/,pkg==='vip'?CROWN:DIAM).replace('height:22px','height:26px').replace('padding:0 8px 0 6px','padding:0 9px 0 6px').replace('class="bqBdg"','class="bqBdg" data-pk="'+pkg+'" role="button"');
 };
}
const INFO={
 vip:{t:'VIP Crown',s:'Paid VIP promotion',i:CROWN,x:'This seller has purchased an eligible VIP promotional package on BuyQora. It shows VIP status and may give the seller extra visibility, depending on the package. It does not guarantee that the seller is honest or that a transaction is safe.'},
 diamond:{t:'Diamond',s:'Paid premium promotion',i:DIAM,x:'This seller has purchased an eligible Diamond (premium) promotional package on BuyQora. It shows premium promotional status and may give the seller enhanced visibility. It does not, by itself, confirm the seller\'s identity.'},
 medal:{t:'Medal: Verified Seller',s:'Paid identity verification',i:'<svg width="17" height="17" viewBox="0 0 24 24"><path d="M7 1.5h10l-5 8.5z" fill="#4da3ff"/><circle cx="12" cy="15.5" r="6.500" fill="#d9dee2" stroke="#8fa0ab" stroke-width="1.400"/><circle cx="12" cy="15.5" r="3.600" fill="none" stroke="#8fa0ab" stroke-width="1.300"/></svg>',x:'This seller paid the verification fee and completed BuyQora\'s identity verification checks. Paying alone does not give this badge. It does not guarantee a risk-free transaction.'}
};
INFO.vip.w='<b>Why this seller has it:</b> they bought an eligible VIP package.<br><b>Paid or earned:</b> paid promotion. It is not identity verification.<br><b>Active now:</b> yes. The badge shows only while the package is active and goes away when it ends.<br><b>What it does not mean:</b> it does not confirm identity, honesty or a safe transaction.';
INFO.diamond.w='<b>Why this seller has it:</b> they bought an eligible Diamond (premium) package.<br><b>Paid or earned:</b> paid promotion. It is not identity verification.<br><b>Active now:</b> yes. The badge shows only while the package is active and goes away when it ends.<br><b>What it does not mean:</b> it does not confirm identity, honesty or a safe transaction.';
INFO.medal.w='<b>Why this seller has it:</b> they paid the verification fee and passed BuyQora identity checks.<br><b>Paid or earned:</b> identity verification, not a promotion. Paying alone does not give this badge.<br><b>Active now:</b> the badge shows while the seller verification status is verified.<br><b>What it does not mean:</b> it does not guarantee honesty or a risk-free transaction.';
function close(){const o=document.getElementById('bqInfoOv');if(o)o.remove();}
function open(k){
 const d=INFO[k];if(!d)return;
 close();
 const big=d.i.replace('width="17" height="17"','width="56" height="56"');
 const o=document.createElement('div');o.id='bqInfoOv';
 o.style.cssText='position:fixed;inset:0;z-index:100004;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:20px';
 o.innerHTML='<div style="background:#fff;color:#222;border-radius:18px;max-width:420px;width:100%;padding:22px 20px;text-align:center"><div style="display:flex;justify-content:center">'+big+'</div><div style="font-weight:bold;font-size:20px;margin-top:8px">'+d.t+'</div><div style="color:#0b6b3a;font-weight:bold;margin-top:2px">'+d.s+'</div><p style="margin:12px 0 8px;line-height:1.5">'+d.x+'</p><p style="margin:0 0 10px;line-height:1.55;font-size:14px;text-align:left">'+(d.w||'')+'</p><p style="margin:0 0 14px;line-height:1.45;font-size:13px;color:#555">BuyQora badges describe specific membership or verification statuses. A seller without a badge is not suspicious, because many good sellers simply have not chosen one. Always check listing details and take normal care before paying.</p><button id="bqInfoX" style="width:100%;padding:12px;border:0;border-radius:12px;background:#0b6b3a;color:#fff;font-size:16px;font-weight:bold">Close</button></div>';
 o.onclick=e=>{if(e.target===o||e.target.id==='bqInfoX')close();};
 document.body.appendChild(o);
}
document.addEventListener('click',e=>{
 const t=e.target.closest&&e.target.closest('.bqBdg[data-pk],.bqMedalChip,.bqMedal');
 if(!t)return;
 const k=t.dataset&&t.dataset.pk?t.dataset.pk:'medal';
 if(!INFO[k])return;
 e.preventDefault();e.stopPropagation();open(k);
},true);
})();


/* ===== Small app version line at the bottom of the Profile buttons (so we can tell which file is live) ===== */
(function(){
const V='21Oct-Z';
setInterval(()=>{
 const b=document.getElementById('bqBadgeBtn');
 if(!b||document.getElementById('bqVer'))return;
 b.insertAdjacentHTML('afterend','<div id="bqVer" style="grid-column:1 / -1;text-align:center;color:#8a948e;font-size:12px;margin:4px 0 2px">App version '+V+'</div>');
},1000);
})();



/* ===== My listings: crown / diamond icon instead of the rocket in the VIP and Diamond status line ===== */
(function(){
function sweep(){
 try{
  document.querySelectorAll('#myList .bqPromoLine').forEach(line=>{
   const n=line.firstChild;
   if(!n||n.nodeType!==3)return;
   const m=n.nodeValue.match(/^🚀\s*(VIP|Diamond)\b/i);
   if(!m)return;
   const svg=(m[1].toLowerCase()==='vip'?window.bqCrownSvg:window.bqDiamSvg);
   if(!svg)return;
   const sp=document.createElement('span');
   sp.style.cssText='display:inline-flex;vertical-align:-3px;margin-right:6px';
   sp.innerHTML=svg.replace('width="17" height="17"','width="16" height="16"');
   line.insertBefore(sp,n);
   n.nodeValue=n.nodeValue.replace(/^🚀\s*/,'');
  });
 }catch(e){}
}
setInterval(sweep,700);
})();



/* ===== Phone alerts are automatic: no buttons. Hides Saved searches / Phone alerts / Alert settings tiles on Profile ===== */
(function(){
const VAPID='BBi-GQBfLogfGYbiqT7vNTSCfm7T8zTOOp6LYqAlbhRJaSSu8x0-AVa_vDWsODJF_TY3wGHNusgKI5c1iagj9gw';
function toKey(x){const p='='.repeat((4-x.length%4)%4);const raw=atob((x+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...raw].map(c=>c.charCodeAt(0)));}
const st=document.createElement('style');
st.textContent='#bqSavedBtn,#bqPush,#bqAlertBtn{display:none !important}';
document.head.appendChild(st);
let doneFor='',asking=false,nextAsk=0;
async function ensure(canAsk){
 try{
  if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))return;
  const{data:{session}}=await supabaseClient.auth.getSession();
  if(!session)return;
  if(doneFor===session.user.id)return;
  let perm=Notification.permission;
  if(perm==='denied')return;
  if(perm==='default'){
   if(!canAsk||Date.now()<nextAsk)return;
   let last=0;try{last=+localStorage.getItem('bqAskPush')||0;}catch(e){}
   if(Date.now()-last<7*864e5){nextAsk=Date.now()+600000;return;}
   try{localStorage.setItem('bqAskPush',String(Date.now()));}catch(e){}
   nextAsk=Date.now()+600000;
   perm=await Notification.requestPermission();
  }
  if(perm!=='granted')return;
  let r=await navigator.serviceWorker.getRegistration();
  if(!r)r=await navigator.serviceWorker.register('service-worker.js');
  await navigator.serviceWorker.ready;
  let sub=await r.pushManager.getSubscription();
  if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:toKey(VAPID)});
  const j=sub.toJSON();
  const{error}=await supabaseClient.from('push_subscriptions').upsert({user_id:session.user.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:'endpoint'});
  if(!error)doneFor=session.user.id;
 }catch(e){}
}
setTimeout(()=>ensure(false),3000);
setInterval(()=>{if(Notification&&Notification.permission==='granted')ensure(false);},30000);
document.addEventListener('click',()=>{
 try{if(Notification.permission==='default'&&!asking){asking=true;ensure(true).then(()=>{asking=false;},()=>{asking=false;});}}catch(e){}
},true);
})();



/* ===== Cleaner Profile and Home: Log out lives in Settings only; no "Save this search" button on Home ===== */
(function(){
const st=document.createElement('style');
st.textContent='#bqLogout{display:none !important}';
document.head.appendChild(st);
setInterval(()=>{
 const b=document.getElementById('bqSaveSearch');
 if(b&&b.parentElement&&b.parentElement.style.display!=='none')b.parentElement.style.display='none';
},600);
})();



/* ===== Help & Support lives in Settings only (Profile tile hidden) ===== */
(function(){
const st=document.createElement('style');
st.textContent='#bqHelpBtn{display:none !important}';
document.head.appendChild(st);
})();



/* ===== "Understand our badges" lives in Settings only (Profile tile hidden) ===== */
(function(){
const st=document.createElement('style');
st.textContent='#bqBadgeBtn{display:none !important}';
document.head.appendChild(st);
})();



/* ===== App version label: moved from Profile to the bottom of Settings ===== */
(function(){
const st=document.createElement('style');
st.textContent='#bqVer{display:none !important}';
document.head.appendChild(st);
setInterval(()=>{
 const o=document.getElementById('bqSetScr');
 if(!o||document.getElementById('bqVer2'))return;
 o.insertAdjacentHTML('beforeend','<div id="bqVer2" style="text-align:center;color:#8a948e;font-size:12px;padding:0 0 24px">App version 21Oct-Z</div>');
},700);
})();



/* ===== Blocked users lives in Settings only (Profile tile hidden) ===== */
(function(){
const st=document.createElement('style');
st.textContent='#bqBlocked{display:none !important}';
document.head.appendChild(st);
})();



/* ===== Spec line on cards (like Jiji): e.g. "Automatic • Petrol", "128GB • Black", "3 bed • 2 bath" ===== */
(function(){
function d(l){let x=l&&l.details;if(typeof x==='string'){try{x=JSON.parse(x);}catch(e){x=null;}}return x&&typeof x==='object'?x:null;}
window.bqSpec=function(l){
 const x=d(l);if(!x)return '';
 const out=[];
 const put=v=>{if(v!==undefined&&v!==null&&String(v).trim()!==''&&out.length<3)out.push(String(v).trim());};
 put(x.year);put(x.transmission);put(x.fuel);
 if(x.mileage&&!isNaN(Number(x.mileage)))put(Number(x.mileage).toLocaleString()+' km');
 if(x.bedrooms)put(x.bedrooms+' bed');
 if(x.bathrooms)put(x.bathrooms+' bath');
 if(x.furnished)put(x.furnished==='Yes'?'Furnished':(x.furnished==='No'?'Unfurnished':x.furnished));
 put(x.storage);
 if(x.size)put('Size '+x.size);
 put(x.color);put(x.model);put(x.brand);put(x.type);put(x.breed);put(x.gender);put(x.age);
 return out.join(' • ');
};
function sweep(){
 try{
  const grid=document.getElementById('productGrid');if(!grid)return;
  let list=[];try{list=window.currentFilteredListings||currentFilteredListings||[];}catch(e){}
  grid.querySelectorAll('.product[data-idx]').forEach(c=>{
   if(c.hasAttribute('data-bqspec'))return;
   const l=list[c.dataset.idx];if(!l)return;
   const loc=c.querySelector('.loc');if(!loc)return;
   c.setAttribute('data-bqspec','1');
   const t=window.bqSpec(l);if(!t)return;
   loc.insertAdjacentHTML('afterend','<div class="bqSpecLine" style="font-size:13px;color:#667;margin:0 0 6px;max-width:100%;overflow-wrap:anywhere">'+t.replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))+'</div>');
  });
 }catch(e){}
}
setInterval(sweep,800);
})();



/* ===== Keep the home grid inside the screen (long spec lines must never widen a column) ===== */
(function(){
const st=document.createElement('style');
st.textContent='#productGrid .product{min-width:0 !important;max-width:100%}#productGrid .bqSpecLine{min-width:0}';
document.head.appendChild(st);
})();



/* ===== Price sorting: ads with "Contact for price" (price 0) always go last ===== */
window.bqPriceCmp=function(a,b,dir){
 const pa=Number(a.price),pb=Number(b.price);
 const za=!(pa>0),zb=!(pb>0);
 if(za&&zb)return 0;
 if(za)return 1;
 if(zb)return -1;
 return dir>0?pa-pb:pb-pa;
};



/* ===== Listing photo: keep the heart button fully inside the photo (it was cut off at the top) ===== */
(function(){
const st=document.createElement('style');
st.textContent='#detailContent .detail-image{position:relative} #detailContent #detailFavBtn{position:absolute !important;top:10px !important;right:10px !important;bottom:auto !important;left:auto !important;z-index:3}';
document.head.appendChild(st);
})();



/* ===== Featured row: VIP / Diamond badge slightly smaller so it never sticks out past the small photo ===== */
(function(){
const st=document.createElement('style');
st.textContent='#bqFeat .bqBdg{transform:scale(.82);transform-origin:top left}';
document.head.appendChild(st);
})();



/* ===== Subcategory list: the "I am looking for..." box at the top runs the normal search ===== */
document.addEventListener('keydown',e=>{
 try{
  if(e.key!=='Enter'||!e.target||e.target.id!=='bqSubQ')return;
  const v=e.target.value.trim();if(!v)return;
  const ov=document.getElementById('subOverlay');if(ov)ov.classList.remove('show');
  const q=document.getElementById('bqQ');if(q){q.value=v;q.dispatchEvent(new Event('input',{bubbles:true}));}
  const p=document.getElementById('products');if(p)p.scrollIntoView({behavior:'smooth'});
 }catch(err){}
});



/* ===== Third level (like Jiji): tapping Women's / Men's / Baby&Kids' Fashion or Electrical Equipment opens its own list ===== */
(function(){
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function row(icon,name,note,key,all){
 const img=all?'':'<img src="sub-'+key+'.jpg?v=2" alt="" loading="lazy" onerror="this.remove()" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">';
 return '<div class="bqSubRow" data-k="'+key+'"'+(all?' data-all="1"':'')+' style="display:flex;align-items:center;gap:14px;padding:14px 16px;border-bottom:1px solid #eee;cursor:pointer"><div style="position:relative;overflow:hidden;width:56px;height:56px;border-radius:12px;background:#fff3e8;display:flex;align-items:center;justify-content:center;font-size:26px;flex:0 0 56px">'+icon+img+'</div><div style="flex:1;min-width:0"><div style="font-weight:bold;font-size:15px;color:#222">'+esc(name)+'</div><div style="font-size:12.5px;color:#777;margin-top:2px">'+note+'</div></div><div style="color:#999;font-size:20px">›</div></div>';
}
function show(pk){
 let cat='';for(const c in SUBCATS){if(SUBCATS[c].some(x=>x[0]===pk)){cat=c;break;}}
 if(!cat)return false;
 let live=[];try{live=(currentListings||[]).filter(l=>l.category_id===cat);}catch(e){}
 const cnt=k=>{const n=live.filter(l=>window.bqSubMatch(l.subcategory,k)).length;return n?n+(n>1?' ads':' ad'):'No ads yet';};
 const name=SUBLABEL[pk]||'';
 document.getElementById('subList').innerHTML=
  '<div id="bqSubBack" data-c="'+cat+'" style="padding:12px 16px;border-bottom:1px solid #eee;font-weight:bold;font-size:16px;cursor:pointer;color:#0b6b3a">‹ '+esc(name)+'</div>'+
  '<div style="padding:10px 16px;border-bottom:1px solid #eee"><input id="bqSubQ" type="search" placeholder="I am looking for..." style="width:100%;box-sizing:border-box;padding:11px 14px;border-radius:10px;border:1px solid #d9e2dc;font-size:16px"></div>'+
  window.SUB3[pk].map(x=>row(x[2],x[1],cnt(x[0]),x[0],false)).join('')+
  row('🛍️','All '+name,cnt(pk),pk,true);
 return true;
}
window.addEventListener('click',e=>{
 try{
  const t=e.target;if(!t||!t.closest)return;
  const b=t.closest('#bqSubBack');
  if(b){e.stopImmediatePropagation();e.preventDefault();const tile=document.querySelector('.bq-cat[data-c="'+b.dataset.c+'"]');if(tile)tile.click();return;}
  const r=t.closest('#subList .bqSubRow');
  if(!r||r.dataset.all)return;
  if(window.SUB3&&window.SUB3[r.dataset.k]){e.stopImmediatePropagation();e.preventDefault();show(r.dataset.k);}
 }catch(err){}
},true);
})();



/* ===== Sell form: the extra questions depend on the exact type (a motorcycle is not asked about transmission) ===== */
(function(){
const yrs=[];for(let y=new Date().getFullYear()+1;y>=1990;y--)yrs.push(String(y));
const CARS=['Toyota','Honda','Lexus','Mercedes-Benz','Hyundai','Kia','Nissan','Ford','Peugeot','Volkswagen','BMW','Mazda','Suzuki','Other'];
const carF=[['make','Make','s',CARS],['year','Year','s',yrs],['mileage','Mileage (km)','t','e.g. 85000'],['transmission','Transmission','s',['Automatic','Manual']],['fuel','Fuel','s',['Petrol','Diesel','Electric','Hybrid','Gas']]];
const size=lab=>[['size',lab,'t','e.g. 600 sqm']];
window.bqSubF={
 cars:carF,buses:carF,trucks:carF,
 motorcycles:[['make','Make','s',['Qlink','Honda','Kymco','Yamaha','Suzuki','Bajaj','TVS','Haojue','Kawasaki','Other']],['year','Year','s',yrs],['mileage','Mileage (km)','t','e.g. 12000']],
 tricycles:[['make','Make','s',['Bajaj','TVS','Piaggio','Qlink','Other']],['year','Year','s',yrs],['fuel','Fuel','s',['Petrol','Gas','Electric']]],
 heavy:[['make','Make','s',['Caterpillar','JCB','Komatsu','Case','Bobcat','Sany','XCMG','Volvo','Hyundai','Other']],['year','Year','s',yrs]],
 boats:[['year','Year','s',yrs]],
 parts:[['brand','Brand','t','e.g. Toyota, Bosch']],
 personal:[['brand','Brand','t','e.g. Xiaomi, Segway']],
 sv_car:[],
 land_rent:size('Plot size'),land_sale:size('Plot size'),
 comm_rent:size('Size (sqm)'),comm_sale:size('Size (sqm)'),
 venues:[['capacity','Capacity','t','e.g. 300 people']]
};
})();



/* ===== Remember which ads a logged-in person views (used later for the "Still looking?" alert) ===== */
(function(){
const seen={};
async function record(l){
 try{
  if(!l||!l.id||seen[l.id])return;
  const {data:{session}}=await supabaseClient.auth.getSession();
  if(!session)return;
  if(l.seller_id&&l.seller_id===session.user.id)return;
  seen[l.id]=1;
  await supabaseClient.from('user_views').upsert({user_id:session.user.id,listing_id:l.id,category_id:l.category_id||null,subcategory:l.subcategory||null,viewed_at:new Date().toISOString()},{onConflict:'user_id,listing_id'});
 }catch(e){}
}
const prev=window.openDetail;
if(typeof prev==='function'){
 window.openDetail=function(l){
  try{record(l);}catch(e){}
  return prev.apply(this,arguments);
 };
}
})();


/* ===== Ad page details like Jiji: two-column grid (value on top, label below) with Show more ===== */
(function(){
const prev=window.openDetail;
if(typeof prev!=='function')return;
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const st=document.createElement('style');
st.textContent='.bq-specs{margin:12px 0;border:1px solid rgba(128,128,128,.35);border-radius:14px;padding:14px}'
+'.bq-spec-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px 14px}'
+'.bq-spec-grid>div{min-width:0}'
+'.bq-spec-v{font-size:17px;font-weight:600;line-height:1.25;word-break:break-word}'
+'.bq-spec-l{font-size:14px;opacity:.65;margin-top:2px}'
+'.bq-spec-hide{display:none}'
+'.bq-spec-more{display:block;text-align:right;margin-top:14px;font-weight:700;color:#0b6b3a;cursor:pointer}';
document.head.appendChild(st);
function specs(l){
const items=[],chips=[];
if(l.details&&typeof l.details==='object'){
Object.keys(l.details).forEach(k=>{
let v=l.details[k];
if(v===null||v===undefined||v===''||v===false)return;
if(Array.isArray(v))v=v.filter(Boolean).join(', ');
else if(v===true)v='Yes';
else if(typeof v==='object')return;
v=String(v);
const label=k.replace(/_/g,' ').replace(/^./,c=>c.toUpperCase());
const nl=['brand','storage','make','model'].includes(k)?'':(k.charAt(0).toUpperCase()+k.slice(1)+': ');
items.push([v,label]);
chips.push(nl+String(l.details[k]));
});
}
if(l.condition){const c=l.condition==='new'?'New':'Used';items.push([c,'Condition']);chips.push(c);}
return {items,chips};
}
function build(l){
const root=document.getElementById('detailContent');
if(!root||!l||root.querySelector('.bq-specs'))return;
const sp=specs(l);
if(!sp.items.length)return;
const tags=Array.from(root.querySelectorAll('.detail-tag'));
sp.chips.forEach(t=>{
for(let i=tags.length-1;i>=0;i--){
if(tags[i].textContent.trim()===String(t).trim()){tags[i].remove();tags.splice(i,1);break;}
}
});
const LIMIT=8;
const box=document.createElement('div');box.className='bq-specs';
box.innerHTML='<div class="bq-spec-grid">'+sp.items.map((it,i)=>'<div class="'+(i>=LIMIT?'bq-spec-hide':'')+'"><div class="bq-spec-v">'+esc(it[0])+'</div><div class="bq-spec-l">'+esc(it[1])+'</div></div>').join('')+'</div>'
+(sp.items.length>LIMIT?'<a class="bq-spec-more">Show more \u25BE</a>':'');
const more=box.querySelector('.bq-spec-more');
if(more)more.onclick=()=>{
const open=more.dataset.open==='1';
box.querySelectorAll('.bq-spec-grid>div').forEach((d,i)=>{if(i>=LIMIT)d.classList.toggle('bq-spec-hide',open);});
more.dataset.open=open?'0':'1';
more.textContent=open?'Show more \u25BE':'Show less \u25B4';
};
const desc=root.querySelector('.detail-desc');
if(desc)desc.insertAdjacentElement('beforebegin',box);
else root.appendChild(box);
}
window.openDetail=async function(l){
const r=await prev.apply(this,arguments);
try{build(l);}catch(e){}
return r;
};
window.__bqSpecs=specs;
})();


/* ===== Market price (like Jiji): row on the ad page, info sheet, "Show ads" opens the matching ads ===== */
(function(){
const prev=window.openDetail;
if(typeof prev!=='function')return;
const MIN_ADS=4; /* other active ads needed before a market price is shown */
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const g=id=>document.getElementById(id);
function pct(a,p){const i=(a.length-1)*p,lo=Math.floor(i),hi=Math.ceil(i);return a[lo]+(a[hi]-a[lo])*(i-lo);}
function step(n){return n>=1e6?10000:n>=1e5?5000:n>=1e4?1000:100;}
function stats(prices){
const a=prices.map(Number).filter(n=>n>0).sort((x,y)=>x-y);
if(a.length<MIN_ADS)return null;
let lo=pct(a,.25),hi=pct(a,.75);
lo=Math.floor(lo/step(lo))*step(lo);hi=Math.ceil(hi/step(hi))*step(hi);
return {low:lo,high:hi,n:a.length};
}
function num(n){return n>=1e6?String(Math.round(n/1e4)/100)+' M':Number(n).toLocaleString();}
function rangeText(s){return s.low===s.high?'\u20A6'+num(s.low):'\u20A6'+num(s.low)+' - '+num(s.high);}
function verdict(price,s){
const p=Number(price);
if(p>s.high)return 'The advert\u2019s price is above average!';
if(p<s.low)return 'The advert\u2019s price is below average!';
return 'The advert\u2019s price is within the market range!';
}
function closeSheet(){const o=g('bqMarketSheet');if(o)o.remove();}
function showAds(l,s){
closeSheet();
try{if(typeof closeDetail==='function')closeDetail();}catch(e){}
if(g('bqMin'))g('bqMin').value=String(s.low);
if(g('bqMax'))g('bqMax').value=String(s.high);
if(g('bqCity'))g('bqCity').value='';
if(window.bqSetView)window.bqSetView({cat:l.category_id||'all',sub:l.subcategory||'all',st:'all',cond:l.condition||'all',sort:'new',q:''});
const h=document.querySelector('#products h2');if(h)h.scrollIntoView({behavior:'smooth'});
}
function openSheet(l,s){
closeSheet();
const OUT='font-weight:700;font-size:16px;border-radius:12px;padding:12px 16px;background:#fff;color:#0b6b3a;border:2px solid #0b6b3a;cursor:pointer';
const o=document.createElement('div');o.id='bqMarketSheet';
o.style.cssText='position:fixed;inset:0;z-index:100005;background:rgba(0,0,0,.5);display:flex;align-items:flex-end';
const fav=g('detailFavBtn');const saved=fav&&fav.textContent.indexOf('\u2665')>-1;
o.innerHTML='<div style="background:#fff;color:#1b2a22;width:100%;border-radius:18px 18px 0 0;padding:14px 16px 22px;max-height:90%;overflow-y:auto">'
+'<div style="text-align:right"><button id="bqMkX" type="button" style="font-size:28px;background:none;border:0;color:#1b2a22;line-height:1;padding:4px 8px">\u2715</button></div>'
+'<div style="font-size:20px;font-weight:700;line-height:1.3;margin:6px 0 8px">We\u2019ve analyzed prices for '+esc(l.title)+' from all sellers on BuyQora</div>'
+'<div style="font-size:16px;margin-bottom:14px">'+esc(verdict(l.price,s))+'</div>'
+'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 0;border-top:1px solid #e6ebe8;border-bottom:1px solid #e6ebe8;margin-bottom:16px"><div style="font-size:17px;min-width:0">Price range <b>'+esc(rangeText(s))+'</b></div><button id="bqMkShow" type="button" style="'+OUT+';flex:none">Show ads</button></div>'
+'<button id="bqMkOffer" type="button" style="width:100%;display:block;font-weight:700;font-size:17px;border-radius:12px;padding:14px;background:#0b6b3a;color:#fff;border:0;margin-bottom:12px;cursor:pointer">\uD83D\uDCAC Make an offer</button>'
+'<button id="bqMkSave" type="button" style="width:100%;display:block;'+OUT+'">'+(saved?'\u2713 Saved':'\uD83D\uDD16 Save this ad')+'</button></div>';
o.onclick=e=>{if(e.target===o)closeSheet();};
document.body.appendChild(o);
g('bqMkX').onclick=closeSheet;
g('bqMkShow').onclick=()=>showAds(l,s);
g('bqMkOffer').onclick=()=>{
closeSheet();
const chip=document.querySelector('#detailContent .bq-qchips button');
if(chip)chip.click();
const cb=document.querySelector('#detailContent .bq-chatbox');
if(cb)cb.scrollIntoView({behavior:'smooth',block:'center'});
};
g('bqMkSave').onclick=()=>{closeSheet();if(!saved&&fav)fav.click();};
}
async function market(l){
const root=g('detailContent');
if(!root||!l||!(Number(l.price)>0))return;
const chat=root.querySelector('.bq-chatbox');
if(!chat||root.querySelector('#bqMarket'))return;
let rows=null;
try{
let q=supabaseClient.from('listings').select('id,price').eq('status','active').eq('category_id',l.category_id).gt('price',0).limit(300);
if(l.subcategory)q=q.eq('subcategory',l.subcategory);
if(l.condition)q=q.eq('condition',l.condition);
const r=await q;
if(r&&!r.error&&Array.isArray(r.data))rows=r.data;
}catch(e){}
if(!rows&&typeof currentListings!=='undefined'&&Array.isArray(currentListings)){
rows=currentListings.filter(x=>x.category_id===l.category_id&&(!l.subcategory||x.subcategory===l.subcategory)&&(!l.condition||x.condition===l.condition)&&Number(x.price)>0);
}
if(!rows)return;
rows=rows.filter(x=>String(x.id)!==String(l.id));
const s=stats(rows.map(x=>x.price));
if(!s)return;
/* the person may have opened another ad meanwhile */
if(window.currentDetailListing&&String(window.currentDetailListing.id)!==String(l.id))return;
const root2=g('detailContent');const chat2=root2&&root2.querySelector('.bq-chatbox');
if(!chat2||root2.querySelector('#bqMarket'))return;
const row=document.createElement('div');row.id='bqMarket';
row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid rgba(128,128,128,.35);border-radius:12px;padding:14px;margin:10px 0;font-size:16px;cursor:pointer';
row.innerHTML='<span>Market price: <b>'+esc(rangeText(s))+'</b></span><span aria-label="About market price" style="flex:none;width:28px;height:28px;border:2px solid currentColor;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;opacity:.75">i</span>';
row.onclick=()=>openSheet(l,s);
chat2.insertAdjacentElement('beforebegin',row);
}
window.openDetail=async function(l){
const r=await prev.apply(this,arguments);
try{market(l).catch(()=>{});}catch(e){}
return r;
};
window.__bqMarket={stats,rangeText,verdict};
})();

/* ===== Tap-for-info hint: small (i) on badges that open an explanation when tapped ===== */
(function(){
const st=document.createElement('style');
st.textContent='.bqBdg[data-pk]::after,.bqMedalChip::after,.bqStarChip::after,.bqMedal::after{content:"ⓘ";font-size:11px;margin-left:4px;opacity:.7;font-weight:700}.bqMedal{width:auto !important;min-width:36px;padding:0 7px !important;box-sizing:border-box}';
document.head.appendChild(st);
})();

/* ---- Locations: city dropdown under the City box (new, additive). Does not change how city is stored or filtered. ---- */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
if(!window.bqCitiesFor)return;
let panel=null,owner=null;
function ensure(){if(!panel){panel=document.createElement('div');panel.id='bqCityPanel';
 panel.setAttribute('style','position:fixed;display:none;z-index:2147483000;overflow-y:auto;-webkit-overflow-scrolling:touch;border-radius:12px;box-sizing:border-box;box-shadow:0 10px 28px rgba(0,0,0,.5);');
 document.body.appendChild(panel);}return panel;}
function hide(){if(panel){panel.style.display='none';panel.innerHTML='';}owner=null;}
function place(){if(!panel||!owner||panel.style.display==='none')return;
 const r=owner.getBoundingClientRect(),vh=window.visualViewport?window.visualViewport.height:window.innerHeight,vw=window.innerWidth;
 if(r.bottom<0||r.top>vh){hide();return;}
 const w=Math.min(Math.max(r.width,270),vw-16),left=Math.min(Math.max(8,r.left),vw-w-8);
 const below=vh-r.bottom-8,above=r.top-8,want=Math.min(264,panel.scrollHeight);
 let top,max;
 if(below>=Math.min(want,170)||below>=above){max=Math.max(80,Math.min(264,below));top=r.bottom+4;}
 else{max=Math.max(80,Math.min(264,above));top=Math.max(8,r.top-4-Math.min(want,max));}
 panel.style.left=left+'px';panel.style.width=w+'px';panel.style.top=top+'px';panel.style.maxHeight=max+'px';}
function names(state,live){const seen={},out=[];
 (state&&state!=='all'?window.bqCitiesFor(state):[]).concat(live||[]).forEach(c=>{c=String(c||'').trim();const k=c.toLowerCase();if(c&&!seen[k]){seen[k]=1;out.push(c);}});return out;}
function live(stateSel){const a=[];try{(currentListings||[]).forEach(l=>{if(l.city&&(stateSel==='all'||l.state===stateSel))a.push(l.city);});}catch(e){}return a;}
function open(input,list){
 const q=input.value.trim().toLowerCase();
 const f=list.filter(c=>!q||c.toLowerCase().includes(q)).filter(c=>c.toLowerCase()!==q);
 if(!f.length){hide();return;}
 const p=ensure(),cs=getComputedStyle(input);
 let bg=cs.backgroundColor;if(!bg||bg==='transparent'||/rgba\(0, 0, 0, 0\)/.test(bg))bg=getComputedStyle(document.body).backgroundColor;
 if(!bg||/rgba\(0, 0, 0, 0\)/.test(bg))bg='#ffffff';
 p.style.background=bg;p.style.color=cs.color;p.style.border='1px solid rgba(127,127,127,.55)';
 p.innerHTML=f.map((c,i)=>'<div data-c="'+esc(c)+'" style="padding:13px 14px;font-size:15px;line-height:1.25;cursor:pointer;'+(i<f.length-1?'border-bottom:1px solid rgba(127,127,127,.28);':'')+'">'+esc(c)+'</div>').join('');
 owner=input;p.style.display='block';place();
}
function homeOpen(){const c=$('bqCity'),s=$('bqState');if(!c||!s)return;c.removeAttribute('list');c.setAttribute('autocomplete','off');open(c,names(s.value,live(s.value)));}
function sellSync(){const c=$('sellCity'),s=$('sellState');if(!c||!s)return;
 const fct=s.value==='Abuja',lab=c.previousElementSibling;
 if(lab&&lab.tagName==='LABEL')lab.textContent=fct?'Area Council (FCT)':'City / area';
 c.placeholder=fct?'e.g. Bwari, Kuje, Municipal Area Council (AMAC)':'e.g. Owerri, Ikeja, Onitsha';}
function sellOpen(){const c=$('sellCity'),s=$('sellState');if(!c||!s)return;c.removeAttribute('list');c.setAttribute('autocomplete','off');sellSync();open(c,names(s.value,[]));}
document.addEventListener('focusin',e=>{const t=e.target;if(!t)return;
 if(t.id==='bqCity')homeOpen();else if(t.id==='sellCity')sellOpen();else{if(t.id==='sellState')sellSync();if(panel&&panel.style.display!=='none'&&t!==owner)hide();}});
document.addEventListener('input',e=>{const t=e.target;if(!t||document.activeElement!==t)return;
 if(t.id==='bqCity')homeOpen();if(t.id==='sellCity')sellOpen();});
document.addEventListener('change',e=>{const t=e.target;if(!t)return;
 if(t.id==='sellState'){sellSync();if(document.activeElement===$('sellCity'))sellOpen();}
 if(t.id==='bqState'&&document.activeElement===$('bqCity'))homeOpen();
 if(t.id==='sellCity'){const s=$('sellState');t.value=window.bqCanonCity?window.bqCanonCity(s?s.value:'',t.value):t.value;}});
document.addEventListener('focusout',e=>{const t=e.target;if(t&&(t.id==='bqCity'||t.id==='sellCity'))setTimeout(()=>{if(document.activeElement!==owner)hide();},250);});
document.addEventListener('mousedown',e=>{if(e.target&&e.target.closest&&e.target.closest('#bqCityPanel'))e.preventDefault();});
document.addEventListener('click',e=>{const it=e.target&&e.target.closest?e.target.closest('#bqCityPanel [data-c]'):null;if(!it||!owner)return;
 const inp=owner;inp.value=it.dataset.c;
 inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));
 hide();try{inp.blur();}catch(x){}});
window.addEventListener('scroll',place,true);window.addEventListener('resize',place);
if(window.visualViewport)window.visualViewport.addEventListener('resize',place);
})();

/* ==== Business Advertising Network: public "Advertise Your Business" page (app piece 1) ==== */
(function(){
try{
const $=id=>document.getElementById(id);
if($('bizAdvOverlay'))return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString('en-NG');
const EMAIL='support.buyqora@gmail.com';
const LOADING='<p style="font-size:14px;color:#777">Loading…</p>';
const priceCard=p=>'<div style="flex:1 1 200px;border:1px solid #cfe5d8;border-radius:12px;padding:14px;background:#f4faf6;text-align:center"><div style="font-weight:bold;color:#0b6b3a">'+esc(p.name)+'</div><div style="font-size:13px;color:#555;margin:2px 0 6px">'+esc(p.days)+' days</div><div style="font-size:22px;font-weight:bold;color:#222">'+naira(p.price_ngn)+'</div></div>';
const pricesHtml=rows=>rows.length?'<div style="display:flex;flex-wrap:wrap;gap:10px">'+rows.map(priceCard).join('')+'</div>':'<p style="font-size:14px;color:#777">No packages are available right now.</p>';
const catsHtml=rows=>rows.map(c=>'<span style="display:inline-block;margin:0 6px 6px 0;padding:5px 10px;border-radius:14px;background:#eef6f1;color:#0b6b3a;font-size:13px">'+esc(c.name)+'</span>').join('');
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="bizAdvOverlay"><div class="modal" id="bizAdvModal" style="color:#222;max-width:600px"><span class="close" id="bizAdvClose">✕</span>'+
'<div style="font-size:12px;letter-spacing:1px;color:#ff6b00;font-weight:bold;margin-bottom:4px">ADVERTISE YOUR BUSINESS</div>'+
'<h3 style="color:#0b6b3a;line-height:1.25;margin-top:0">GROW YOUR BUSINESS WITH BUYQORA.</h3>'+
'<p style="font-size:14.5px;line-height:1.6">Promote your business, company, brand, website or app to a wider audience on BuyQora. Hotels, schools, real estate companies, fintech businesses, retail brands and international organisations are all welcome.</p>'+
'<h4 style="margin:16px 0 8px">Packages and prices</h4><div id="bizAdvPrices">'+LOADING+'</div>'+
'<p style="font-size:13px;color:#555;line-height:1.5;margin-top:8px">These are the full prices, with no hidden charges. Every advertisement is checked by BuyQora before it goes live, and payment alone does not publish an advertisement.</p>'+
'<h4 style="margin:16px 0 8px">Who can advertise</h4><div id="bizAdvCats">'+LOADING+'</div>'+
'<button class="button" id="bizAdvContact" style="margin-top:14px">CONTACT BUYQORA</button>'+
'</div></div>');
let loaded=false,busy=false;
async function load(){
 if(loaded||busy)return;
 busy=true;
 const pb=$('bizAdvPrices'),cb=$('bizAdvCats');
 try{
  const[a,b]=await Promise.all([
   supabaseClient.from('biz_packages').select('code,name,days,price_ngn,sort_order').order('sort_order'),
   supabaseClient.from('biz_categories').select('code,name,sort_order').order('sort_order')]);
  if(a.error||b.error)throw(a.error||b.error);
  pb.innerHTML=pricesHtml(a.data||[]);
  cb.innerHTML=catsHtml(b.data||[]);
  loaded=true;
 }catch(e){
  pb.innerHTML='<p style="font-size:14px;color:#b00020">The prices could not be loaded. Check your connection and try again.</p><button class="button" id="bizAdvRetry" style="margin-top:8px">Try again</button>';
  cb.innerHTML='';
 }
 busy=false;
}
const open=()=>{$('bizAdvOverlay').classList.add('show');const m=$('bizAdvModal');if(m)m.scrollTop=0;load();};
const close=()=>$('bizAdvOverlay').classList.remove('show');
$('bizAdvClose').onclick=close;
$('bizAdvPrices').onclick=e=>{if(e.target&&e.target.id==='bizAdvRetry'){$('bizAdvPrices').innerHTML=LOADING;$('bizAdvCats').innerHTML=LOADING;load();}};
$('bizAdvContact').onclick=()=>{close();const a=document.querySelector('#legalLinks [data-l="contact"]');if(a)a.click();else window.location.href='mailto:'+EMAIL;};
const links=$('legalLinks');
if(links&&!$('bizAdvLink')){
 links.insertAdjacentHTML('beforeend',' &nbsp;·&nbsp; <a id="bizAdvLink" style="color:#ff6b00;cursor:pointer">Advertise Your Business</a>');
 $('bizAdvLink').onclick=open;
}
/* Home: the dashed "Advertise your business here" box and the "Advertise here" link now open this page.
   Caught before the old handler runs; the old banner form is still reachable from Profile. */
document.addEventListener('click',e=>{
 const t=e.target&&e.target.closest?e.target.closest('#bqAdsEmpty,#bqAdsHere'):null;
 if(!t)return;
 e.preventDefault();e.stopPropagation();open();
},true);
}catch(e){try{console.error('Business advertising page',e);}catch(x){}}
})();

/* ==== Business Advertising Network: START ADVERTISING application form (app piece 2) ==== */
(function(){
try{
const $=id=>document.getElementById(id);
if($('bizApplyOverlay')||!$('bizAdvContact')||!$('bizAdvOverlay'))return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString('en-NG');
const H4='<h4 style="margin:18px 0 8px">';
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="bizApplyOverlay"><div class="modal" id="bizApplyModal" style="max-width:600px"><span class="close" id="bizApplyClose">✕</span>'+
'<div id="bzfBody">'+
'<h3>Advertise Your Business</h3>'+
'<p style="font-size:13.5px;line-height:1.5;margin-bottom:10px">Tell us about your business and your advertisement. You will get a reference number and the payment details. Your advertisement goes live only after BuyQora has received your payment and checked it.</p>'+
H4+'1. About your business</h4>'+
'<label>Business or company name *</label><input id="bzfBiz" maxlength="150" autocomplete="organization">'+
'<label>Your full name *</label><input id="bzfName" maxlength="120" autocomplete="name">'+
'<label>Email address *</label><input id="bzfEmail" type="email" maxlength="254" autocomplete="email">'+
'<label>Phone number (optional)</label><input id="bzfPhone" type="tel" maxlength="30" autocomplete="tel">'+
'<label>WhatsApp number (optional)</label><input id="bzfWa" type="tel" maxlength="30">'+
'<label>Country</label><input id="bzfCountry" maxlength="80" value="Nigeria">'+
'<label>Business address (optional)</label><input id="bzfAddr" maxlength="300">'+
'<label>Business website (optional)</label><input id="bzfSite" maxlength="500" placeholder="https://">'+
'<label>Type of business *</label><select id="bzfCat"><option value="">Loading…</option></select>'+
'<div id="bzfCatOtherWrap" style="display:none"><label>Describe your business *</label><input id="bzfCatOther" maxlength="200"></div>'+
H4+'2. Your advertisement</h4>'+
'<label>Advertisement title *</label><input id="bzfTitle" maxlength="120" placeholder="e.g. Grand Hotel - book your stay">'+
'<label>Short description (optional)</label><textarea id="bzfDesc" maxlength="1000"></textarea>'+
'<label>Button on your advertisement *</label><select id="bzfCta"><option value="">Loading…</option></select>'+
'<p style="font-size:13px;line-height:1.5;margin:0 0 8px">Where should the button lead? Add at least one link or number.</p>'+
'<label>Website link</label><input id="bzfDest" maxlength="500" placeholder="https://">'+
'<label>App download link</label><input id="bzfApp" maxlength="500" placeholder="https://">'+
'<label>WhatsApp number or link</label><input id="bzfWaDest" maxlength="500" placeholder="e.g. 08012345678">'+
'<label>Image (JPG, PNG or WebP, up to 5 MB)</label><input type="file" id="bzfImg" accept="image/jpeg,image/png,image/webp">'+
'<img id="bzfImgPrev" alt="" style="display:none;width:100%;max-height:200px;object-fit:cover;border-radius:10px;margin-bottom:12px">'+
'<label>Video (MP4, up to 20 MB)</label><input type="file" id="bzfVid" accept="video/mp4">'+
'<p style="font-size:13px;margin:0 0 10px">Add an image, a video, or both.</p>'+
'<label>Anything else we should know? (optional)</label><textarea id="bzfExtra" maxlength="1500"></textarea>'+
H4+'3. Package</h4>'+
'<select id="bzfPkg"><option value="">Loading…</option></select>'+
'<p style="font-size:15px;font-weight:bold;margin:0 0 12px" id="bzfTotal"></p>'+
'<p class="error" id="bzfError" style="font-weight:bold;margin:8px 0"></p>'+
'<button class="button" id="bzfSubmit">SUBMIT APPLICATION</button>'+
'<p style="font-size:13px;margin-top:8px;text-align:center" id="bzfStatus"></p>'+
'</div>'+
'<div id="bzfDone" style="display:none"></div>'+
'</div></div>');

let lists=null,listsBusy=false,busy=false,pkgs=[],lastRef='',lastEmail='';
const cache={};
const sig=(k,f)=>k+'|'+f.name+'|'+f.size+'|'+f.lastModified;
const opts=(rows,ph,label)=>'<option value="">'+esc(ph)+'</option>'+rows.map(r=>'<option value="'+esc(r.code)+'">'+esc(label(r))+'</option>').join('');
function showError(m,fieldId){
 const e=$('bzfError');
 e.textContent=m||'';
 if(!m)return;
 try{
  const f=fieldId?$(fieldId):null;
  if(f&&f.parentNode&&f.parentNode.insertBefore){
   const lab=f.previousElementSibling;
   f.parentNode.insertBefore(e,(lab&&lab.tagName==='LABEL')?lab:f);
  }else{
   const b=$('bzfSubmit');
   if(b&&b.parentNode&&b.parentNode.insertBefore)b.parentNode.insertBefore(e,b);
  }
  if(e.scrollIntoView)e.scrollIntoView({block:'center',behavior:'smooth'});
 }catch(x){}
}
const updateTotal=()=>{const p=pkgs.find(x=>x.code===$('bzfPkg').value);$('bzfTotal').textContent=p?('You will pay: '+naira(p.price_ngn)+' for '+p.days+' days'):'';};

async function loadLists(){
 if(lists||listsBusy)return;
 listsBusy=true;
 try{
  const[a,b,c]=await Promise.all([
   supabaseClient.from('biz_categories').select('code,name,sort_order').order('sort_order'),
   supabaseClient.from('biz_cta_options').select('code,label,sort_order').order('sort_order'),
   supabaseClient.from('biz_packages').select('code,name,days,price_ngn,sort_order').order('sort_order')]);
  if(a.error||b.error||c.error)throw(a.error||b.error||c.error);
  pkgs=c.data||[];
  $('bzfCat').innerHTML=opts(a.data||[],'Choose…',r=>r.name);
  $('bzfCta').innerHTML=opts(b.data||[],'Choose…',r=>r.label);
  $('bzfPkg').innerHTML=opts(pkgs,'Choose a package…',r=>r.name+' - '+r.days+' days - '+naira(r.price_ngn));
  if(pkgs.length)$('bzfPkg').value=pkgs[0].code;
  updateTotal();
  lists=true;
 }catch(e){
  showError('The form could not load. Check your connection, close this page and open it again.');
 }
 listsBusy=false;
}

const openForm=()=>{
 $('bizAdvOverlay').classList.remove('show');
 $('bizApplyOverlay').classList.add('show');
 const md=$('bizApplyModal');if(md)md.scrollTop=0;
 showError('');
 loadLists();
};
const closeForm=()=>{
 $('bizApplyOverlay').classList.remove('show');
 $('bizAdvOverlay').classList.add('show');
};
const closeAll=()=>{
 $('bizApplyOverlay').classList.remove('show');
 $('bizAdvOverlay').classList.remove('show');
};

function resetForm(){
 ['bzfBiz','bzfName','bzfEmail','bzfPhone','bzfWa','bzfAddr','bzfSite','bzfCatOther','bzfTitle','bzfDesc','bzfDest','bzfApp','bzfWaDest','bzfExtra'].forEach(id=>{$(id).value='';});
 $('bzfCountry').value='Nigeria';
 $('bzfCat').value='';$('bzfCta').value='';
 $('bzfCatOtherWrap').style.display='none';
 $('bzfImg').value='';$('bzfVid').value='';
 $('bzfImgPrev').style.display='none';$('bzfImgPrev').removeAttribute('src');
 if(pkgs.length)$('bzfPkg').value=pkgs[0].code;
 updateTotal();
 showError('');$('bzfStatus').textContent='';
 $('bzfBody').style.display='';$('bzfDone').style.display='none';$('bzfDone').innerHTML='';
}

function validate(){
 const v=id=>($(id).value||'').trim();
 const no=(m,id)=>[m,id];
 if(v('bzfBiz').length<2)return no('Enter the business or company name','bzfBiz');
 if(v('bzfName').length<2)return no('Enter your full name','bzfName');
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('bzfEmail')))return no('Enter a valid email address','bzfEmail');
 if(!v('bzfCat'))return no('Choose the type of business','bzfCat');
 if(v('bzfCat')==='other'&&v('bzfCatOther').length<3)return no('Describe your business','bzfCatOther');
 if(v('bzfTitle').length<3)return no('Enter the advertisement title (at least 3 characters)','bzfTitle');
 if(!v('bzfCta'))return no('Choose a button for your advertisement','bzfCta');
 if(!v('bzfDest')&&!v('bzfApp')&&!v('bzfWaDest'))return no('Add at least one link or number for the button: website, app or WhatsApp','bzfDest');
 if(v('bzfCta')==='download_app'&&!v('bzfApp'))return no('Add the app download link','bzfApp');
 if(v('bzfCta')==='whatsapp_us'&&!v('bzfWaDest'))return no('Add the WhatsApp number for your button','bzfWaDest');
 const img=$('bzfImg').files&&$('bzfImg').files[0],vid=$('bzfVid').files&&$('bzfVid').files[0];
 if(!img&&!vid)return no('Add an image, a video, or both','bzfImg');
 if(img){if(!/^image\/(jpeg|png|webp)$/.test(img.type))return no('Images must be JPG, PNG or WebP','bzfImg');if(img.size>5*1024*1024)return no('Images must be 5 MB or smaller','bzfImg');}
 if(vid){if(vid.type!=='video/mp4')return no('Videos must be MP4','bzfVid');if(vid.size>20*1024*1024)return no('Videos must be 20 MB or smaller','bzfVid');}
 if(!v('bzfPkg'))return no('Choose a package','bzfPkg');
 return null;
}

async function upload(file,kind){
 const key=sig(kind,file);
 if(cache[key])return cache[key];
 const fd=new FormData();fd.append('file',file);fd.append('kind',kind);
 let r,j=null;
 try{
  r=await fetch(SUPABASE_URL+'/functions/v1/biz-upload',{method:'POST',headers:{apikey:SUPABASE_ANON_KEY},body:fd});
 }catch(e){throw new Error('Could not connect. Check your internet and try again.');}
 try{j=await r.json();}catch(e){}
 if(!r.ok||!j||!j.ok)throw new Error((j&&j.error)||'The file could not be uploaded. Please try again.');
 const out={kind:j.kind,path:j.path,mime:j.mime,size:j.size};
 cache[key]=out;
 return out;
}

function showDone(d,email){
 lastRef=String(d.ref||'');lastEmail=String(email||'');
 const instr=String(d.payment_instructions||'').trim();
 $('bzfDone').innerHTML='<h3>Application received</h3>'+
 '<p style="font-size:13.5px;margin-bottom:4px">Your reference number</p>'+
 '<div id="bzfRef" style="font-size:26px;font-weight:bold;letter-spacing:1px;margin-bottom:10px">'+esc(d.ref)+'</div>'+
 '<button class="button" id="bzfCopy">COPY REFERENCE</button>'+
 '<p style="margin:14px 0 4px"><b>Package:</b> '+esc(d.package)+' ('+esc(d.days)+' days)</p>'+
 '<p style="margin:0 0 10px"><b>Amount to pay:</b> '+naira(d.amount)+'</p>'+
 H4+'How to pay</h4>'+
 (instr?'<div style="white-space:pre-wrap;font-size:14px;line-height:1.5;margin-bottom:10px">'+esc(instr)+'</div>'
       :'<p style="font-size:14px;line-height:1.5">The payment details are not shown here yet. Contact BuyQora with your reference number to get them.</p><button class="button" id="bzfContact" style="margin-bottom:10px">CONTACT BUYQORA</button>')+
 (typeof window.bizOpenPay==='function'?'<button class="button" id="bzfPaid" style="margin-bottom:10px">I HAVE PAID</button>':'')+
 '<p style="font-size:13.5px;line-height:1.5">Your advertisement is not live yet. It goes live only after BuyQora has received your payment and checked your advertisement. Please keep your reference number.</p>'+
 '<button class="button" id="bzfDoneBtn" style="margin-top:10px">DONE</button>';
 $('bzfBody').style.display='none';
 $('bzfDone').style.display='';
 const md=$('bizApplyModal');if(md)md.scrollTop=0;
}

async function submit(){
 if(busy)return;
 showError('');
 const bad=validate();
 if(bad){showError(bad[0],bad[1]);return;}
 busy=true;
 $('bzfSubmit').disabled=true;$('bzfSubmit').textContent='Please wait…';
 try{
  const creatives=[];
  const img=$('bzfImg').files[0],vid=$('bzfVid').files[0];
  if(img){$('bzfStatus').textContent='Uploading your image…';creatives.push(await upload(img,'image'));}
  if(vid){$('bzfStatus').textContent='Uploading your video… this can take a minute';creatives.push(await upload(vid,'video'));}
  $('bzfStatus').textContent='Sending your application…';
  const v=id=>($(id).value||'').trim();
  const{data,error}=await supabaseClient.rpc('biz_submit_application',{
   p_business_name:v('bzfBiz'),p_contact_name:v('bzfName'),p_email:v('bzfEmail'),p_phone:v('bzfPhone'),p_whatsapp:v('bzfWa'),
   p_country:v('bzfCountry'),p_address:v('bzfAddr'),p_website:v('bzfSite'),
   p_category:v('bzfCat'),p_category_other:v('bzfCatOther'),
   p_title:v('bzfTitle'),p_description:v('bzfDesc'),p_cta:v('bzfCta'),
   p_destination_url:v('bzfDest'),p_app_url:v('bzfApp'),p_whatsapp_dest:v('bzfWaDest'),
   p_package:v('bzfPkg'),p_extra:v('bzfExtra'),p_creatives:creatives});
  if(error)throw error;
  if(!data||!data.ref)throw new Error('Your application could not be saved. Please try again.');
  showDone(data,v('bzfEmail'));
 }catch(e){
  showError((e&&e.message)||'Something went wrong. Please try again.');
 }
 $('bzfStatus').textContent='';
 $('bzfSubmit').disabled=false;$('bzfSubmit').textContent='SUBMIT APPLICATION';
 busy=false;
}

$('bizApplyClose').onclick=closeForm;
$('bzfCat').onchange=()=>{$('bzfCatOtherWrap').style.display=$('bzfCat').value==='other'?'':'none';};
$('bzfPkg').onchange=updateTotal;
$('bzfImg').onchange=()=>{
 const f=$('bzfImg').files&&$('bzfImg').files[0],p=$('bzfImgPrev');
 if(f&&/^image\//.test(f.type)){try{p.src=URL.createObjectURL(f);p.style.display='block';}catch(e){p.style.display='none';}}
 else{p.style.display='none';}
};
$('bzfSubmit').onclick=submit;
$('bzfDone').onclick=e=>{
 const t=e.target;if(!t||!t.id)return;
 if(t.id==='bzfCopy'){try{navigator.clipboard.writeText($('bzfRef').textContent);t.textContent='COPIED';}catch(x){}}
 else if(t.id==='bzfContact'){closeAll();resetForm();const a=document.querySelector('#legalLinks [data-l="contact"]');if(a)a.click();}
 else if(t.id==='bzfPaid'){if(typeof window.bizOpenPay==='function')window.bizOpenPay(lastRef,lastEmail);}
 else if(t.id==='bzfDoneBtn'){closeAll();resetForm();}
};

$('bizAdvContact').insertAdjacentHTML('beforebegin','<p style="font-size:13.5px;margin:14px 0 0">You do not need a BuyQora account to advertise.</p><button class="button" id="bizAdvStart" style="margin-top:8px;margin-bottom:10px">START ADVERTISING</button>');
$('bizAdvStart').onclick=openForm;
}catch(e){try{console.error('Business advertising form',e);}catch(x){}}
})();

/* ==== Business Advertising Network: Admin "Business ads" list (admin piece 1, read only) ==== */
(function(){
try{
const $=id=>document.getElementById(id);
if($('bizAdmOverlay'))return;
const anc=$('bqAdsAdmin')||$('bqLpAdmin')||$('bqPromoAdmin')||document.querySelector('#adminOverlay .modal h3');
if(!anc)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString('en-NG');
const when=d=>{try{return d?new Date(d).toLocaleString('en-NG',{dateStyle:'medium',timeStyle:'short'}):'';}catch(e){return '';}};
const ST={awaiting_payment:'Waiting for payment',payment_confirmed:'Payment confirmed',pending_review:'Ready to review',corrections_requested:'Corrections requested',approved:'Approved',scheduled:'Scheduled',active:'Live',paused:'Paused',suspended:'Suspended',rejected:'Rejected',expired:'Expired',draft:'Draft',submitted:'Submitted'};
const TABS=[['new','New',['draft','submitted','awaiting_payment']],['review','To review',['payment_confirmed','pending_review','corrections_requested']],['live','Live',['approved','scheduled','active','paused']],['closed','Closed',['rejected','suspended','expired']]];
const sty=document.createElement('style');
sty.textContent='.modal-overlay#bizAdmOverlay>.modal{position:fixed !important;inset:0 !important;width:100% !important;height:100% !important;max-width:none !important;max-height:none !important;margin:0 !important;border-radius:0 !important;box-sizing:border-box !important;overflow-y:auto !important;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px calc(env(safe-area-inset-bottom,0px) + 12px) !important}';
document.head.appendChild(sty);
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="bizAdmOverlay" style="z-index:10000"><div class="modal"><span class="close" id="bizAdmClose">✕</span><h3>Business ads</h3>'+
'<details id="bizAdmSet" style="margin-bottom:12px"><summary style="cursor:pointer;font-weight:bold;padding:6px 0">⚙️ Payment details (shown to advertisers)</summary>'+
'<p style="font-size:13px;line-height:1.5;margin:6px 0">Write your bank name, account number and account name. Advertisers see this right after they apply.</p>'+
'<textarea id="bizAdmInstr" maxlength="1000" style="min-height:110px"></textarea>'+
'<button class="button" id="bizAdmInstrSave" style="margin-top:8px">Save payment details</button>'+
'<p id="bizAdmInstrMsg" style="font-size:13.5px;font-weight:bold;margin:8px 0 0"></p></details>'+
'<div class="filter-row" id="bizAdmTabs" style="justify-content:flex-start"></div>'+
'<button class="button" id="bizAdmRefresh" style="margin:8px 0 12px">Refresh</button>'+
'<div id="bizAdmList"></div></div></div>');
let tab='new',rows=[],cats={},ctas={},loaded=false,busy=false,savingInstr=false;
const url=p=>SUPABASE_URL+'/storage/v1/object/public/biz-ad-creatives/'+encodeURI(p);
const link=v=>{const t=String(v||'').trim();if(!t)return '';return /^https?:\/\//i.test(t)?'<a href="'+esc(t)+'" target="_blank" rel="noopener noreferrer" style="word-break:break-all">'+esc(t)+'</a>':esc(t);};
const line=(k,v)=>v?'<div style="margin:3px 0;font-size:14px;line-height:1.45"><b>'+k+':</b> '+v+'</div>':'';
function card(c){
 const a=c.advertiser||{};
 const files=(c.creatives||[]).filter(f=>f.is_current!==false).map(f=>f.kind==='video'
  ?'<video controls preload="metadata" src="'+esc(url(f.storage_path))+'" style="width:100%;max-height:260px;border-radius:10px;margin-top:6px"></video>'
  :'<img loading="lazy" src="'+esc(url(f.storage_path))+'" alt="" style="width:100%;max-height:260px;object-fit:cover;border-radius:10px;margin-top:6px">').join('');
 const pays=(c.payments||[]).slice().sort((x,y)=>String(y.created_at).localeCompare(String(x.created_at))).map(p=>
  '<div style="font-size:13.5px;margin:3px 0">'+naira(p.amount)+' · '+esc(String(p.method).replace('_',' '))+' · <b>'+esc(p.status)+'</b>'+(p.payer_reference?' · from: '+esc(p.payer_reference):'')+(p.failure_reason?' · '+esc(p.failure_reason):'')+'</div>').join('');
 return '<div style="border:1px solid #3a4452;border-radius:12px;padding:12px;margin-bottom:14px">'+
 '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b style="font-size:16px">'+esc(c.ref)+'</b><span style="font-size:12.5px;font-weight:bold;padding:3px 9px;border-radius:12px;background:#2c3a4a">'+esc(ST[c.status]||c.status)+'</span></div>'+
 line('Business',esc(a.business_name))+line('Contact',esc(a.contact_name))+
 line('Email',esc(a.email))+line('Phone',esc(a.phone))+line('WhatsApp',esc(a.whatsapp))+line('Country',esc(a.country))+line('Address',esc(a.address))+line('Website',link(a.website))+
 line('Type',esc(c.category_code==='other'?(c.category_other||'Other'):(cats[c.category_code]||c.category_code)))+
 line('Package',esc(c.package_code)+' · '+esc(c.days)+' days · '+naira(c.amount))+
 line('Submitted',esc(when(c.submitted_at)))+line('Paid',esc(when(c.paid_at)))+line('Live from',esc(when(c.start_at)))+line('Ends',esc(when(c.end_at)))+
 '<div style="margin:8px 0 3px;font-size:15px"><b>'+esc(c.title)+'</b></div>'+
 (c.description?'<div style="font-size:14px;line-height:1.45;white-space:pre-wrap">'+esc(c.description)+'</div>':'')+
 line('Button',esc(ctas[c.cta_code]||c.cta_code))+line('Website link',link(c.destination_url))+line('App link',link(c.app_url))+line('WhatsApp link',link(c.whatsapp_dest))+
 (c.extra_instructions?line('Notes',esc(c.extra_instructions)):'')+
 (c.status_reason?line('Reason',esc(c.status_reason)):'')+
 files+
 '<div style="margin-top:8px"><b style="font-size:14px">Payments</b>'+(pays||'<div style="font-size:13.5px;margin:3px 0">No payment reported yet.</div>')+'</div></div>';
}
function render(){
 const counts={};TABS.forEach(t=>{counts[t[0]]=rows.filter(r=>t[2].includes(r.status)).length;});
 $('bizAdmTabs').innerHTML=TABS.map(t=>'<div class="filter-chip'+(t[0]===tab?' active':'')+'" data-t="'+t[0]+'">'+t[1]+' ('+counts[t[0]]+')</div>').join('');
 const cur=TABS.find(t=>t[0]===tab);
 const list=rows.filter(r=>cur[2].includes(r.status));
 $('bizAdmList').innerHTML=list.length?list.map(card).join(''):'<p style="font-size:14px;color:#888">Nothing here.</p>';
}
async function loadInstr(){
 try{
  const r=await supabaseClient.from('biz_settings').select('value').eq('key','payment_instructions').maybeSingle();
  if(r&&!r.error&&r.data)$('bizAdmInstr').value=r.data.value||'';
 }catch(e){}
}
async function saveInstr(){
 if(savingInstr)return;
 const msg=$('bizAdmInstrMsg'),v=($('bizAdmInstr').value||'').trim();
 savingInstr=true;$('bizAdmInstrSave').disabled=true;msg.textContent='Saving…';
 try{
  let r=await supabaseClient.from('biz_settings').update({value:v}).eq('key','payment_instructions').select();
  if(!r.error&&(!r.data||!r.data.length))r=await supabaseClient.from('biz_settings').insert({key:'payment_instructions',value:v}).select();
  if(r.error)throw r.error;
  msg.textContent='Saved. New applicants will see this.';
 }catch(e){msg.textContent='Could not save: '+((e&&e.message)||'try again');}
 $('bizAdmInstrSave').disabled=false;savingInstr=false;
}
async function load(){
 if(busy)return;busy=true;
 loadInstr();
 $('bizAdmList').innerHTML='<p style="font-size:14px;color:#888">Loading…</p>';
 try{
  const[a,b,c]=await Promise.all([
   supabaseClient.from('biz_campaigns').select('*, advertiser:biz_advertisers(*), creatives:biz_creatives(*), payments:biz_payments(*)').order('submitted_at',{ascending:false}).limit(200),
   supabaseClient.from('biz_categories').select('code,name'),
   supabaseClient.from('biz_cta_options').select('code,label')]);
  if(a.error)throw a.error;
  rows=a.data||[];cats={};ctas={};
  (b.data||[]).forEach(x=>{cats[x.code]=x.name;});(c.data||[]).forEach(x=>{ctas[x.code]=x.label;});
  loaded=true;render();
 }catch(e){
  $('bizAdmList').innerHTML='<p style="font-size:14px;color:#ff6b6b">Could not load the applications: '+esc((e&&e.message)||'try again')+'</p>';
 }
 busy=false;
}
$('bizAdmClose').onclick=()=>$('bizAdmOverlay').classList.remove('show');
$('bizAdmRefresh').onclick=load;
$('bizAdmInstrSave').onclick=saveInstr;
$('bizAdmTabs').onclick=e=>{const t=e.target&&e.target.closest?e.target.closest('[data-t]'):null;if(!t)return;tab=t.getAttribute('data-t');render();};
anc.insertAdjacentHTML('afterend','<button class="button" id="bizAdmBtn" style="margin-bottom:12px;background:#00897b">📣 Business ads</button>');
$('bizAdmBtn').onclick=()=>{$('bizAdmOverlay').classList.add('show');load();};
}catch(e){try{console.error('Business ads admin',e);}catch(x){}}
})();

/* ==== Business Advertising Network: advertiser "I have paid" (report a bank transfer) (app piece 3) ==== */
(function(){
try{
const $=id=>document.getElementById(id);
if($('bizPayOverlay')||!$('bizAdvContact'))return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="bizPayOverlay"><div class="modal" id="bizPayModal" style="max-width:600px"><span class="close" id="bizPayClose">✕</span>'+
'<div id="bzpBody"><h3>Report your payment</h3>'+
'<p style="font-size:13.5px;line-height:1.5;margin-bottom:10px">Paid by bank transfer? Tell us here, so BuyQora can confirm your payment and then check your advertisement.</p>'+
'<div id="bzpInstr"></div>'+
'<label>Reference number *</label><input id="bzpRef" maxlength="40" autocapitalize="characters" placeholder="BQA-2611-XXXXXX">'+
'<label>Email address you applied with *</label><input id="bzpEmail" type="email" maxlength="254" autocomplete="email">'+
'<label>Name on the account you paid from, or the transaction ID *</label><input id="bzpPayer" maxlength="100">'+
'<p class="error" id="bzpError" style="font-weight:bold;margin:8px 0"></p>'+
'<button class="button" id="bzpSubmit">I HAVE PAID</button>'+
'</div><div id="bzpDone" style="display:none"></div></div></div>');
let busy=false,instrLoaded=false,back=null;
const showError=(m,fid)=>{
 const e=$('bzpError');e.textContent=m||'';if(!m)return;
 try{
  const f=fid?$(fid):null;
  if(f&&f.parentNode&&f.parentNode.insertBefore){const lab=f.previousElementSibling;f.parentNode.insertBefore(e,(lab&&lab.tagName==='LABEL')?lab:f);}
  else{const b=$('bzpSubmit');if(b&&b.parentNode&&b.parentNode.insertBefore)b.parentNode.insertBefore(e,b);}
  if(e.scrollIntoView)e.scrollIntoView({block:'center',behavior:'smooth'});
 }catch(x){}
};
async function loadInstr(){
 if(instrLoaded)return;
 try{
  const r=await supabaseClient.rpc('biz_payment_instructions');
  const t=r&&!r.error&&typeof r.data==='string'?r.data.trim():'';
  if(t){$('bzpInstr').innerHTML='<p style="margin:0 0 4px"><b>Pay by bank transfer to:</b></p><div style="white-space:pre-wrap;font-size:14px;line-height:1.5;margin-bottom:12px">'+esc(t)+'</div>';instrLoaded=true;}
 }catch(e){}
}
function open(ref,email,fromInfo){
 back=fromInfo?'info':null;
 $('bzpBody').style.display='';$('bzpDone').style.display='none';$('bzpDone').innerHTML='';
 $('bzpRef').value=ref||'';$('bzpEmail').value=email||'';$('bzpPayer').value='';
 showError('');
 $('bizPayOverlay').classList.add('show');
 const m=$('bizPayModal');if(m)m.scrollTop=0;
 loadInstr();
}
const close=()=>{$('bizPayOverlay').classList.remove('show');if(back==='info')$('bizAdvOverlay').classList.add('show');back=null;};
function done(msg){
 $('bzpDone').innerHTML='<h3>Payment reported</h3><p style="font-size:14.5px;line-height:1.55">'+esc(msg||'Payment reported. We will confirm it and then review your advertisement.')+'</p><button class="button" id="bzpDoneBtn" style="margin-top:10px">DONE</button>';
 $('bzpBody').style.display='none';$('bzpDone').style.display='';
 const b=$('bzfPaid');if(b)b.style.display='none';
}
async function submit(){
 if(busy)return;
 showError('');
 const v=id=>($(id).value||'').trim();
 if(v('bzpRef').length<5)return showError('Enter your reference number','bzpRef');
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('bzpEmail')))return showError('Enter the email address you applied with','bzpEmail');
 if(v('bzpPayer').length<3)return showError('Enter the name on the account you paid from, or the transaction ID (at least 3 characters)','bzpPayer');
 busy=true;$('bzpSubmit').disabled=true;$('bzpSubmit').textContent='Please wait…';
 try{
  const{data,error}=await supabaseClient.rpc('biz_report_payment',{p_ref:v('bzpRef').toUpperCase(),p_email:v('bzpEmail'),p_payer_reference:v('bzpPayer')});
  if(error)throw error;
  if(!data||data.ok!==true)showError((data&&data.message)||'We could not record your payment. Please try again.');
  else done(data.message);
 }catch(e){showError((e&&e.message)||'Something went wrong. Please try again.');}
 $('bzpSubmit').disabled=false;$('bzpSubmit').textContent='I HAVE PAID';busy=false;
}
$('bizPayClose').onclick=close;
$('bzpSubmit').onclick=submit;
$('bzpDone').onclick=e=>{if(e.target&&e.target.id==='bzpDoneBtn')close();};
window.bizOpenPay=open;
$('bizAdvContact').insertAdjacentHTML('beforebegin','<p style="font-size:13.5px;margin:12px 0 0"><a id="bizAdvPaidLink" style="cursor:pointer;text-decoration:underline">Already applied? Report your payment</a></p>');
$('bizAdvPaidLink').onclick=()=>{$('bizAdvOverlay').classList.remove('show');open('','',true);};
}catch(e){try{console.error('Business advertising payment report',e);}catch(x){}}
})();

/* ==== Business Advertising Network: "Business payments waiting" box in Admin — Reports + count on the Business ads button (app piece 4) ==== */
(function(){
try{
const $=id=>document.getElementById(id);
if($('bizPayWaitBox'))return;
const list=$('adminReportsList');
if(!list||!list.parentNode||typeof window.loadAdminReports!=='function')return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString('en-NG');
list.insertAdjacentHTML('beforebegin','<div id="bizPayWaitBox" style="display:none;border:1px solid #ff9800;background:rgba(255,152,0,.12);border-radius:12px;padding:12px;margin:0 0 14px;cursor:pointer"></div>');
const box=$('bizPayWaitBox');
let busy=false;
function setBadge(n){
 const b=$('bizAdmBtn');if(!b)return;
 b.innerHTML='📣 Business ads'+(n>0?' <span style="display:inline-block;min-width:22px;padding:1px 7px;border-radius:12px;background:#ff9800;color:#fff;font-size:13px;font-weight:bold">'+n+'</span>':'');
}
async function loadBox(){
 if(busy)return;busy=true;
 try{
  let r=await supabaseClient.from('biz_payments').select('id,amount,payer_reference,created_at,campaign:biz_campaigns(ref)').eq('status','submitted').order('created_at',{ascending:false}).limit(50);
  if(r.error)r=await supabaseClient.from('biz_payments').select('id,amount,payer_reference,created_at').eq('status','submitted').order('created_at',{ascending:false}).limit(50);
  if(r.error)throw r.error;
  const rows=r.data||[];
  setBadge(rows.length);
  if(!rows.length){box.style.display='none';box.innerHTML='';}
  else{
   box.innerHTML='<div style="font-weight:bold;font-size:15px">💼 Business payments waiting ('+rows.length+')</div>'+
    rows.slice(0,5).map(p=>'<div style="font-size:13.5px;margin-top:5px">'+esc((p.campaign&&p.campaign.ref)||'Business ad')+' · '+naira(p.amount)+(p.payer_reference?' · from: '+esc(p.payer_reference):'')+'</div>').join('')+
    (rows.length>5?'<div style="font-size:13.5px;margin-top:5px">and '+(rows.length-5)+' more</div>':'')+
    '<div style="font-size:13px;margin-top:8px;text-decoration:underline">Tap here to open Business ads</div>';
   box.style.display='';
  }
 }catch(e){box.style.display='none';}
 busy=false;
}
box.onclick=()=>{const b=$('bizAdmBtn');if(b)b.click();};
const orig=window.loadAdminReports;
window.loadAdminReports=function(){
 const p=orig.apply(this,arguments);
 try{loadBox();}catch(e){}
 return p;
};
}catch(e){try{console.error('Business payments waiting box',e);}catch(x){}}
})();

/* ==== Business Advertising Network: admin "Confirm payment / Reject payment" (admin piece 2) ==== */
(function(){
try{
const $=id=>document.getElementById(id);
if($('bizPayActBox'))return;
const list=$('bizAdmList');
if(!list||!list.parentNode)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const naira=n=>'₦'+Number(n||0).toLocaleString('en-NG');
list.insertAdjacentHTML('beforebegin','<div id="bizPayActBox" style="display:none;border:1px solid #ff9800;background:rgba(255,152,0,.12);border-radius:12px;padding:12px;margin:0 0 14px"></div>');
const box=$('bizPayActBox');
let rows=[],busy=false,acting=false,msg='';
function draw(){
 if(!rows.length&&!msg){box.style.display='none';box.innerHTML='';return;}
 box.style.display='';
 box.innerHTML='<div style="font-weight:bold;font-size:15px">💼 Payments waiting for you ('+rows.length+')</div>'+
  (msg?'<div style="font-size:13.5px;font-weight:bold;margin-top:6px">'+esc(msg)+'</div>':'')+
  rows.map(p=>'<div style="margin-top:10px;padding-top:8px;border-top:1px solid #3a4452">'+
   '<div style="font-size:14px"><b>'+esc((p.campaign&&p.campaign.ref)||'Business ad')+'</b> · '+naira(p.amount)+(p.payer_reference?' · from: '+esc(p.payer_reference):'')+'</div>'+
   '<div style="display:flex;gap:8px;margin-top:6px">'+
   '<button class="button" data-act="ok" data-id="'+esc(p.id)+'" style="width:auto;margin:0;background:#2e7d32">Confirm payment</button>'+
   '<button class="button" data-act="no" data-id="'+esc(p.id)+'" style="width:auto;margin:0;background:#c0392b">Reject payment</button></div></div>').join('');
}
async function refresh(){
 if(busy)return;busy=true;
 try{
  let r=await supabaseClient.from('biz_payments').select('id,amount,payer_reference,created_at,campaign:biz_campaigns(ref)').eq('status','submitted').order('created_at',{ascending:false}).limit(50);
  if(r.error)r=await supabaseClient.from('biz_payments').select('id,amount,payer_reference,created_at').eq('status','submitted').order('created_at',{ascending:false}).limit(50);
  if(r.error)throw r.error;
  rows=r.data||[];
 }catch(e){rows=[];}
 busy=false;draw();
}
async function act(kind,id){
 if(acting)return;
 const p=rows.find(x=>String(x.id)===String(id));if(!p)return;
 const ref=(p.campaign&&p.campaign.ref)||'this payment';
 let reason='';
 if(kind==='ok'){if(!confirm('Confirm that BuyQora received '+naira(p.amount)+' for '+ref+'?'))return;}
 else{
  const t=prompt('Why is this payment rejected? The reason is saved.');
  if(t===null)return;reason=String(t).trim();
  if(reason.length<3){alert('Please write a short reason.');return;}
 }
 acting=true;msg='Please wait…';draw();
 try{
  const r=kind==='ok'
   ?await supabaseClient.rpc('biz_admin_verify_payment',{p_payment:id})
   :await supabaseClient.rpc('biz_admin_reject_payment',{p_payment:id,p_reason:reason});
  if(r.error)throw r.error;
  const d=r.data;
  if(d&&d.ok===false)msg=d.message||'This could not be done.';
  else msg=(d&&d.message)||(kind==='ok'?'Payment confirmed.':'Payment rejected.');
 }catch(e){msg='Could not do it: '+((e&&e.message)||'try again');}
 acting=false;
 await refresh();
 try{const b=$('bizAdmRefresh');if(b)b.click();}catch(e){}
 try{if(typeof window.loadAdminReports==='function')window.loadAdminReports();}catch(e){}
}
box.onclick=e=>{
 const b=e.target&&e.target.closest?e.target.closest('[data-act]'):null;
 if(!b)return;
 act(b.getAttribute('data-act'),b.getAttribute('data-id'));
};
let timer=null;
try{
 new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(refresh,250);}).observe(list,{childList:true});
}catch(e){}
const ob=$('bizAdmBtn');
if(ob)ob.addEventListener('click',()=>{msg='';});
}catch(e){try{console.error('Business payment confirm',e);}catch(x){}}
})();

/* ==== Business Advertising Network: admin review + running ads controls (admin piece 3) ==== */
(function(){
try{
const $=id=>document.getElementById(id);
if($('bizReviewBox'))return;
const list=$('bizAdmList');
if(!list||!list.parentNode)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
list.insertAdjacentHTML('beforebegin','<div id="bizReviewBox" style="display:none;border:1px solid #3a4452;background:rgba(255,255,255,.04);border-radius:12px;padding:12px;margin:0 0 14px"></div>');
const box=$('bizReviewBox');
let items=[],busy=false,acting=false,msg='';
const nm=c=>String(c.ref||'Business ad')+(c.business_name||c.business||c.company_name||c.name?' · '+(c.business_name||c.business||c.company_name||c.name):'');
const btn=(act,id,label,bg)=>'<button class="button" data-act="'+act+'" data-id="'+esc(id)+'" style="width:auto;margin:0;background:'+bg+'">'+label+'</button>';
function draw(){
 const rev=items.filter(c=>c.status==='pending_review');
 const run=items.filter(c=>c.status==='active'||c.status==='paused');
 if(!rev.length&&!run.length&&!msg){box.style.display='none';box.innerHTML='';return;}
 let h='';
 if(msg)h+='<div style="font-size:13.5px;font-weight:bold;margin-bottom:8px">'+esc(msg)+'</div>';
 if(rev.length){
  h+='<div style="font-weight:bold;font-size:15px">📝 Ads waiting for your review ('+rev.length+')</div>'+
   rev.map(c=>'<div style="margin-top:10px;padding-top:8px;border-top:1px solid #3a4452"><div style="font-size:14px"><b>'+esc(nm(c))+'</b></div>'+
    '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">'+btn('approve',c.id,'Approve','#2e7d32')+btn('corrections',c.id,'Ask for corrections','#ef6c00')+btn('reject',c.id,'Reject','#c0392b')+'</div></div>').join('');
 }
 if(run.length){
  h+='<div style="font-weight:bold;font-size:15px;margin-top:'+(rev.length?'14':'0')+'px">📺 Running ads ('+run.length+')</div>'+
   run.map(c=>'<div style="margin-top:10px;padding-top:8px;border-top:1px solid #3a4452"><div style="font-size:14px"><b>'+esc(nm(c))+'</b> · '+(c.status==='paused'?'paused':'live')+'</div>'+
    '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">'+(c.status==='paused'?btn('resume',c.id,'Resume','#2e7d32'):btn('pause',c.id,'Pause','#ef6c00'))+btn('extend',c.id,'Extend days','#1565c0')+btn('where',c.id,'Where it shows','#455a64')+btn('expire',c.id,'End now','#c0392b')+'</div></div>').join('');
 }
 box.style.display='';box.innerHTML=h;
}
async function refresh(){
 if(busy)return;busy=true;
 try{
  const r=await supabaseClient.from('biz_campaigns').select('*').in('status',['pending_review','active','paused']).limit(60);
  if(r.error)throw r.error;
  items=r.data||[];
 }catch(e){items=[];}
 busy=false;draw();
}
async function act(kind,id){
 if(acting)return;
 const c=items.find(x=>String(x.id)===String(id));if(!c)return;
 const label=nm(c);
 if(kind==='where'){try{if(window.bqPickPlacements)window.bqPickPlacements(id,label);}catch(e){}return;}
 let fn,args;
 if(kind==='approve'){
  if(!confirm('Approve '+label+' and start it now?'))return;
  fn='biz_admin_review';args={p_campaign:id,p_decision:'approve',p_reason:null,p_start:null};
 }else if(kind==='corrections'||kind==='reject'){
  const t=prompt(kind==='reject'?'Why is this ad rejected? The advertiser will see this.':'What must the advertiser correct? The advertiser will see this.');
  if(t===null)return;const reason=String(t).trim();
  if(reason.length<3){alert('Please write a short reason.');return;}
  fn='biz_admin_review';args={p_campaign:id,p_decision:kind,p_reason:reason,p_start:null};
 }else if(kind==='extend'){
  const t=prompt('Add how many days to '+label+'?');
  if(t===null)return;const n=parseInt(String(t).trim(),10);
  if(!(n>0&&n<=365)){alert('Please type a number of days from 1 to 365.');return;}
  fn='biz_admin_set_status';args={p_campaign:id,p_action:'extend',p_reason:null,p_days:n};
 }else if(kind==='pause'||kind==='resume'){
  if(!confirm((kind==='pause'?'Pause ':'Resume ')+label+'?'))return;
  fn='biz_admin_set_status';args={p_campaign:id,p_action:kind,p_reason:null,p_days:null};
 }else if(kind==='expire'){
  if(!confirm('End '+label+' now? It will stop showing.'))return;
  fn='biz_admin_set_status';args={p_campaign:id,p_action:'expire',p_reason:null,p_days:null};
 }else return;
 acting=true;msg='Please wait…';draw();
 try{
  const r=await supabaseClient.rpc(fn,args);
  if(r.error)throw r.error;
  const d=r.data;
  if(d&&d.ok===false)msg=d.message||d.error||'This could not be done.';
  else msg=(d&&d.message)||'Done.';
 }catch(e){msg='Could not do it: '+((e&&e.message)||'try again');}
 acting=false;
 await refresh();
 try{const b=$('bizAdmRefresh');if(b)b.click();}catch(e){}
}
box.onclick=e=>{
 const b=e.target&&e.target.closest?e.target.closest('[data-act]'):null;
 if(!b)return;
 act(b.getAttribute('data-act'),b.getAttribute('data-id'));
};
let timer=null;
try{new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(refresh,300);}).observe(list,{childList:true});}catch(e){}
const ob=$('bizAdmBtn');
if(ob)ob.addEventListener('click',()=>{msg='';});
}catch(e){try{console.error('Business review controls',e);}catch(x){}}
})();

/* ==== Business Advertising Network: public display of live business ads on Home (public piece 3) ==== */
(function(){
try{
if(document.getElementById('bizHomeAds'))return;
const anchor=document.getElementById('bqAds')||document.querySelector('.bq-chips');
if(!anchor||typeof supabaseClient==='undefined')return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const PLACE='home_feature';
const fileUrl=p=>SUPABASE_URL+'/storage/v1/object/public/biz-ad-creatives/'+encodeURI(p);
const safe=u=>/^https?:\/\//i.test(String(u||''))?String(u):'';
anchor.insertAdjacentHTML('afterend','<div id="bizHomeAds" style="display:none;margin:0 12px 12px"></div>');
const box=document.getElementById('bizHomeAds');
let ads=[],cur=0,timer=null;
function vid(){
 try{let v=localStorage.getItem('bq_vid');if(!v){v='v'+Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('bq_vid',v);}return v;}catch(e){return null;}
}
function track(fn,a){
 try{
  supabaseClient.rpc(fn,{p_campaign:a.id,p_placement:PLACE,p_visitor:vid()}).then(()=>{},()=>{});
 }catch(e){}
}
function draw(){
 clearInterval(timer);
 if(!ads.length){box.style.display='none';box.innerHTML='';return;}
 cur=((cur%ads.length)+ads.length)%ads.length;
 const a=ads[cur];
 const media=a.video_path
  ?'<video data-open="1" src="'+esc(fileUrl(a.video_path))+'" '+(a.image_path?'poster="'+esc(fileUrl(a.image_path))+'" ':'')+'muted autoplay loop playsinline style="width:100%;max-height:260px;object-fit:cover;display:block;background:#222"></video>'
  :(a.image_path?'<img data-open="1" src="'+esc(fileUrl(a.image_path))+'" alt="'+esc(a.title||'')+'" style="width:100%;max-height:260px;object-fit:cover;display:block;background:#222">':'');
 box.innerHTML='<div style="border:1px solid #3a4452;border-radius:12px;overflow:hidden;position:relative;background:rgba(255,255,255,.04)">'+
  '<span style="position:absolute;top:6px;left:6px;background:rgba(0,0,0,.6);color:#fff;font-size:10px;padding:2px 7px;border-radius:999px;z-index:1">Sponsored</span>'+
  media+
  '<div style="padding:10px 12px">'+
  (a.title?'<div style="font-weight:bold;font-size:15px">'+esc(a.title)+'</div>':'')+
  (a.business?'<div style="font-size:12.5px;opacity:.75;margin-top:1px">'+esc(a.business)+'</div>':'')+
  (a.description?'<div style="font-size:13.5px;margin-top:6px">'+esc(a.description)+'</div>':'')+
  (safe(a.destination)?'<button class="button" data-open="1" style="width:auto;margin:8px 0 0">'+esc(a.cta||'Learn more')+'</button>':'')+
  '</div></div>';
 box.style.display='';
 try{const k='bqbiz'+a.id;if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,'1');track('biz_track_impression',a);}}catch(e){track('biz_track_impression',a);}
 try{box.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{});});}catch(e){}
 if(ads.length>1)timer=setInterval(()=>{cur++;draw();},7000);
}
box.onclick=e=>{
 const t=e.target&&e.target.closest?e.target.closest('[data-open]'):null;
 if(!t)return;
 const a=ads[cur];if(!a)return;
 const u=safe(a.destination);if(!u)return;
 track('biz_track_click',a);
 window.open(u,'_blank','noopener');
};
async function load(){
 try{
  const r=await supabaseClient.rpc('biz_get_ads',{p_placement:PLACE,p_limit:3,p_visitor:vid(),p_exclude:[]});
  if(r.error)throw r.error;
  ads=Array.isArray(r.data)?r.data.filter(a=>a&&a.id&&(a.image_path||a.video_path||a.title)):[];
 }catch(e){ads=[];}
 cur=0;draw();
}
load();
}catch(e){try{console.error('Business ads on Home',e);}catch(x){}}
})();

/* ==== Business Advertising Network: ads above the marketplace listings and in the desktop side column (public piece 4) ==== */
(function(){
try{
if(document.getElementById('bizTopAds'))return;
const prod=document.getElementById('products');
if(!prod||!prod.parentNode||typeof supabaseClient==='undefined')return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const fileUrl=p=>SUPABASE_URL+'/storage/v1/object/public/biz-ad-creatives/'+encodeURI(p);
const safe=u=>/^https?:\/\//i.test(String(u||''))?String(u):'';
function vid(){try{let v=localStorage.getItem('bq_vid');if(!v){v='v'+Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('bq_vid',v);}return v;}catch(e){return null;}}
const st=document.createElement('style');
st.textContent='#bizSideAds{display:none}@media(min-width:1100px){#bizSideAds.on{display:block;position:fixed;right:16px;top:120px;width:260px;z-index:20}}';
document.head.appendChild(st);
prod.insertAdjacentHTML('beforebegin','<div id="bizTopAds" style="display:none;margin:0 12px 12px"></div>');
document.body.insertAdjacentHTML('beforeend','<div id="bizSideAds"></div>');
function mount(el,place,maxH,isSide){
 let ads=[],cur=0,timer=null;
 function track(fn,a){try{supabaseClient.rpc(fn,{p_campaign:a.id,p_placement:place,p_visitor:vid()}).then(()=>{},()=>{});}catch(e){}}
 function show(on){if(isSide){el.classList.toggle('on',on);}else{el.style.display=on?'':'none';}}
 function draw(){
  clearInterval(timer);
  if(!ads.length){show(false);el.innerHTML='';return;}
  cur=((cur%ads.length)+ads.length)%ads.length;
  const a=ads[cur];
  const media=a.video_path
   ?'<video data-open="1" src="'+esc(fileUrl(a.video_path))+'" '+(a.image_path?'poster="'+esc(fileUrl(a.image_path))+'" ':'')+'muted autoplay loop playsinline style="width:100%;max-height:'+maxH+'px;object-fit:cover;display:block;background:#222"></video>'
   :(a.image_path?'<img data-open="1" src="'+esc(fileUrl(a.image_path))+'" alt="'+esc(a.title||'')+'" style="width:100%;max-height:'+maxH+'px;object-fit:cover;display:block;background:#222">':'');
  el.innerHTML='<div style="border:1px solid #3a4452;border-radius:12px;overflow:hidden;position:relative;background:#1b2028">'+
   '<span style="position:absolute;top:6px;left:6px;background:rgba(0,0,0,.6);color:#fff;font-size:10px;padding:2px 7px;border-radius:999px;z-index:1">Sponsored</span>'+media+
   '<div style="padding:10px 12px">'+(a.title?'<div style="font-weight:bold;font-size:15px">'+esc(a.title)+'</div>':'')+
   (a.business?'<div style="font-size:12.5px;opacity:.75;margin-top:1px">'+esc(a.business)+'</div>':'')+
   (safe(a.destination)?'<button class="button" data-open="1" style="width:auto;margin:8px 0 0">'+esc(a.cta||'Learn more')+'</button>':'')+
   '</div></div>';
  show(true);
  try{const k='bqbiz'+place+a.id;if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,'1');track('biz_track_impression',a);}}catch(e){track('biz_track_impression',a);}
  try{el.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{});});}catch(e){}
  if(ads.length>1)timer=setInterval(()=>{cur++;draw();},7000);
 }
 el.onclick=e=>{
  const t=e.target&&e.target.closest?e.target.closest('[data-open]'):null;
  if(!t)return;const a=ads[cur];if(!a)return;const u=safe(a.destination);if(!u)return;
  track('biz_track_click',a);window.open(u,'_blank','noopener');
 };
 (async()=>{
  try{
   const r=await supabaseClient.rpc('biz_get_ads',{p_placement:place,p_limit:3,p_visitor:vid(),p_exclude:[]});
   if(r.error)throw r.error;
   ads=Array.isArray(r.data)?r.data.filter(a=>a&&a.id&&(a.image_path||a.video_path||a.title)):[];
  }catch(e){ads=[];}
  cur=0;draw();
 })();
}
mount(document.getElementById('bizTopAds'),'above_listings',200,false);
mount(document.getElementById('bizSideAds'),'sidebar_desktop',180,true);
}catch(e){try{console.error('Business ads above listings',e);}catch(x){}}
})();

/* ==== Business Advertising Network: ads on the listing page and between listing cards (public piece 5) ==== */
(function(){
try{
if(window.__bizInlineAds)return;window.__bizInlineAds=1;
if(typeof supabaseClient==='undefined')return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const fileUrl=p=>SUPABASE_URL+'/storage/v1/object/public/biz-ad-creatives/'+encodeURI(p);
const safe=u=>/^https?:\/\//i.test(String(u||''))?String(u):'';
function vid(){try{let v=localStorage.getItem('bq_vid');if(!v){v='v'+Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('bq_vid',v);}return v;}catch(e){return null;}}
function track(fn,a,place){try{supabaseClient.rpc(fn,{p_campaign:a.id,p_placement:place,p_visitor:vid()}).then(()=>{},()=>{});}catch(e){}}
function card(a,maxH){
 const media=a.video_path
  ?'<video data-open="1" src="'+esc(fileUrl(a.video_path))+'" '+(a.image_path?'poster="'+esc(fileUrl(a.image_path))+'" ':'')+'muted autoplay loop playsinline style="width:100%;max-height:'+maxH+'px;object-fit:cover;display:block;background:#222"></video>'
  :(a.image_path?'<img data-open="1" src="'+esc(fileUrl(a.image_path))+'" alt="'+esc(a.title||'')+'" style="width:100%;max-height:'+maxH+'px;object-fit:cover;display:block;background:#222">':'');
 return '<div style="border:1px solid #3a4452;border-radius:12px;overflow:hidden;position:relative;background:#1b2028;color:#eee">'+
  '<span style="position:absolute;top:6px;left:6px;background:rgba(0,0,0,.6);color:#fff;font-size:10px;padding:2px 7px;border-radius:999px;z-index:1">Sponsored</span>'+media+
  '<div style="padding:10px 12px">'+(a.title?'<div style="font-weight:bold;font-size:15px">'+esc(a.title)+'</div>':'')+
  (a.business?'<div style="font-size:12.5px;opacity:.75;margin-top:1px">'+esc(a.business)+'</div>':'')+
  (safe(a.destination)?'<button class="button" data-open="1" style="width:auto;margin:8px 0 0">'+esc(a.cta||'Learn more')+'</button>':'')+
  '</div></div>';
}
function fill(el,a,place,maxH){
 el.innerHTML=card(a,maxH);el.style.display='';
 try{el.querySelectorAll('video').forEach(v=>{v.muted=true;v.play().catch(()=>{});});}catch(e){}
 el.onclick=e=>{
  const t=e.target&&e.target.closest?e.target.closest('[data-open]'):null;
  if(!t)return;const u=safe(a.destination);if(!u)return;
  e.stopPropagation();
  track('biz_track_click',a,place);window.open(u,'_blank','noopener');
 };
}
async function getAds(place,limit){
 try{
  const r=await supabaseClient.rpc('biz_get_ads',{p_placement:place,p_limit:limit,p_visitor:vid(),p_exclude:[]});
  if(r.error)throw r.error;
  return Array.isArray(r.data)?r.data.filter(a=>a&&a.id&&(a.image_path||a.video_path||a.title)):[];
 }catch(e){return [];}
}
/* 1) listing page: one ad inside the opened listing, above the Contact seller button */
const dc=$('detailContent');
if(dc){
 new MutationObserver(()=>{
  if(dc.querySelector('#bizDetailAd'))return;
  const holder=document.createElement('div');
  holder.id='bizDetailAd';holder.style.cssText='display:none;margin:0 0 12px';
  dc.insertBefore(holder,dc.firstChild);
  getAds('listing_page',1).then(ads=>{
   if(!ads.length||!holder.isConnected)return;
   fill(holder,ads[0],'listing_page',220);
   track('biz_track_impression',ads[0],'listing_page');
  });
 }).observe(dc,{childList:true});
}
/* 2) between listing cards: one full-width ad after the 4th card */
let inl=[],used=0,loaded=false;
getAds('mobile_inline',3).then(a=>{inl=a;loaded=true;try{place();}catch(e){}
 if(inl.length>1)setInterval(()=>{if(document.hidden)return;used++;try{place();}catch(e){}},7000);});
function place(){
 const grid=$('productGrid');if(!grid||!inl.length)return;
 grid.querySelectorAll('.bizInline').forEach(x=>x.remove());
 const cards=grid.querySelectorAll('.product');
 if(cards.length<2)return;
 const at=cards[Math.min(2,cards.length-1)];
 const a=inl[used%inl.length];
 const el=document.createElement('div');
 el.className='bizInline';el.style.cssText='grid-column:auto;min-width:0;box-sizing:border-box;display:flex';
 fill(el,a,'mobile_inline',200);
 at.after(el);
 try{const k='bqbizmobile_inline'+a.id;if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,'1');track('biz_track_impression',a,'mobile_inline');}}catch(e){track('biz_track_impression',a,'mobile_inline');}
}
const prevR=window.renderListings;
if(typeof prevR==='function'){
 window.renderListings=function(){
  const r=prevR.apply(this,arguments);
  try{if(loaded)place();}catch(e){}
  return r;
 };
}
}catch(e){try{console.error('Business ads inline',e);}catch(x){}}
})();

/* ==== BuyQora homepage redesign, STAGE A: premium header, logo and search bar (look only) ==== */
/* To switch this look off, change true to false on the next line. Nothing else depends on this block. */
(function(){
try{
const PREMIUM_HEADER_ON=true;
if(!PREMIUM_HEADER_ON||document.getElementById('bqPremiumA'))return;
if(!document.getElementById('bq'))return;
const css=document.createElement('style');css.id='bqPremiumA';
const P='html body #bq ';
css.textContent=[
 P+'.bq-top{background:linear-gradient(165deg,#064d29 0%,#0b6b3a 55%,#12894c 100%)!important;border-radius:0 0 26px 26px!important;box-shadow:0 10px 24px rgba(4,36,20,.38),inset 0 -2px 0 rgba(217,184,106,.7)!important;position:relative;overflow:hidden}',
 P+'.bq-top::before{content:"";position:absolute;right:-70px;top:-80px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,rgba(217,184,106,.24) 0%,rgba(217,184,106,0) 70%);pointer-events:none}',
 P+'.bq-top>*{position:relative;z-index:1}',
 P+'.bq-mark{background:linear-gradient(145deg,#ff8a2a,#ff6b00)!important;border-radius:13px!important;box-shadow:0 0 0 2px rgba(217,184,106,.75),0 4px 10px rgba(0,0,0,.3)!important}',
 P+'.bq-word{letter-spacing:.5px!important;text-shadow:0 1px 2px rgba(0,0,0,.28)}',
 P+'.bq-word small{color:#efe0b0!important;letter-spacing:.35px!important}',
 P+'#bqBell{position:relative!important;display:inline-flex!important;align-items:center;justify-content:center;width:44px!important;height:44px!important;padding:0!important;border-radius:50%!important;background:rgba(255,255,255,.14)!important;border:1px solid rgba(217,184,106,.6)!important;box-shadow:0 2px 8px rgba(0,0,0,.22)!important}',
 P+'.bq-top h2{color:#f8f1dc!important;font-size:22px!important;font-weight:800!important;letter-spacing:.2px!important;text-shadow:0 1px 2px rgba(0,0,0,.25)}',
 P+'.bq-search select{background:rgba(3,32,18,.66)!important;color:#fff!important;border:1px solid rgba(217,184,106,.6)!important;border-radius:16px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 3px 10px rgba(0,0,0,.2)!important}',
 P+'.bq-search .bq-input{background:rgba(3,32,18,.66)!important;border:1px solid rgba(217,184,106,.6)!important;border-radius:16px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 3px 10px rgba(0,0,0,.2)!important}',
 P+'.bq-search .bq-input input{background:transparent!important;border:0!important;box-shadow:none!important;outline:none!important;color:#fff!important}',
 P+'.bq-search .bq-input input::placeholder{color:rgba(255,255,255,.72)!important}',
 P+'.bq-search select:focus,'+P+'.bq-search .bq-input:focus-within{border-color:#d9b86a!important;box-shadow:0 0 0 3px rgba(217,184,106,.3)!important}'
].join('\n');
document.head.appendChild(css);
}catch(e){try{console.error('Premium header',e);}catch(x){}}
})();

/* ==== BuyQora homepage redesign, STAGE E: compact, premium Sponsored ad cards (look only) ==== */
/* To switch this look off, change true to false on the next line. The ads themselves (what they show, count and open) are not changed. */
(function(){
try{
const COMPACT_ADS_ON=true;
if(!COMPACT_ADS_ON||document.getElementById('bqPremiumE'))return;
const css=document.createElement('style');css.id='bqPremiumE';
const T=['html body #bizHomeAds','html body #bizTopAds','html body #bizDetailAd'];
const j=(tail)=>T.map(t=>t+tail).join(',');
css.textContent=[
 j(' > div')+'{display:block!important;position:relative;height:150px;border-radius:16px!important;overflow:hidden;background:#161d1a!important;border:1px solid rgba(217,184,106,.45)!important;box-shadow:0 4px 14px rgba(0,0,0,.3)!important}',
 j(' > div > img')+','+j(' > div > video')+'{position:absolute!important;left:0;top:0;width:100%!important;height:100%!important;min-height:0!important;max-height:none!important;object-fit:cover!important}',
 j(' > div > div')+'{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:1fr auto;align-items:end;column-gap:10px;padding:26px 12px 10px!important;background:linear-gradient(to top,rgba(0,0,0,.86) 0%,rgba(0,0,0,.55) 55%,rgba(0,0,0,0) 100%)}',
 j(' > div > div > div')+'{grid-column:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff!important;text-shadow:0 1px 3px rgba(0,0,0,.7)}',
 j(' > div > div > div[style*="margin-top:6px"]')+'{display:none!important}',
 j(' > div > div > .button')+'{grid-column:2;grid-row:1 / span 2;align-self:end;padding:8px 16px!important;min-height:0!important;font-size:14px!important;border-radius:10px!important;margin:0!important;white-space:nowrap}',
 j(' > div > span')+'{top:8px!important;left:8px!important;font-size:10px!important;padding:2px 8px!important}',
 'html body #bizHomeAds,html body #bizTopAds{margin-bottom:10px!important}',
 'html body .bizInline{grid-column:auto!important;width:auto!important;margin:0!important;display:flex!important}',
 'html body .bizInline > div{position:relative;display:block!important;width:100%;height:100%;min-height:200px;border-radius:16px!important;overflow:hidden;background:#161d1a!important;border:1px solid rgba(217,184,106,.45)!important;box-shadow:0 4px 14px rgba(0,0,0,.3)!important}',
 'html body .bizInline > div > img,html body .bizInline > div > video{position:absolute!important;left:0;top:0;width:100%!important;height:100%!important;min-height:0!important;max-height:none!important;object-fit:cover!important}',
 'html body .bizInline > div > div{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;padding:36px 10px 10px!important;background:linear-gradient(to top,rgba(0,0,0,.88) 0%,rgba(0,0,0,.55) 58%,rgba(0,0,0,0) 100%)}',
 'html body .bizInline > div > div > div{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff!important;text-shadow:0 1px 3px rgba(0,0,0,.7)}',
 'html body .bizInline > div > div > .button{width:100%!important;padding:8px 10px!important;min-height:0!important;font-size:14px!important;border-radius:10px!important;margin:8px 0 0!important}',
 'html body .bizInline > div > span{top:6px!important;left:6px!important;font-size:9px!important;padding:1px 6px!important}'
].join('\n');
document.head.appendChild(css);
}catch(e){try{console.error('Compact ads',e);}catch(x){}}
})();

/* ===== Admin: category prices for Promoted and Boost Premium ===== */
(function(){
try{
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const kindName=k=>String(k)==='standard'?'Promoted':'Boost Premium';
async function load(){
 const body=$('bqCpBody');if(!body)return;
 body.innerHTML='<p style="color:#666">Loading...</p>';
 const[g,r]=await Promise.all([
  supabaseClient.from('promo_price_groups').select('group_key,label,sort_order').order('sort_order'),
  supabaseClient.from('promo_price_rules').select('group_key,kind,days,price,active').order('group_key').order('kind').order('days')
 ]);
 if(g.error||r.error){body.innerHTML='<p style="color:#c0392b">Could not load category prices.</p>';return;}
 const groups=g.data||[],rules=r.data||[];
 if(!groups.length){body.innerHTML='<p style="color:#666">No category price groups found.</p>';return;}
 body.innerHTML=groups.map(gr=>{
  const rs=rules.filter(x=>x.group_key===gr.group_key);
  return '<div style="font-weight:700;margin:14px 0 4px;color:#0b6b3a">'+esc(gr.label||gr.group_key)+'</div>'+
  (rs.length?rs.map(x=>'<div class="bqCpRow" style="border-bottom:1px solid #eee;padding:8px 0"><label>'+esc(kindName(x.kind))+' · '+esc(x.days)+' days (₦)</label><input type="number" inputmode="numeric" data-g="'+esc(x.group_key)+'" data-k="'+esc(x.kind)+'" data-d="'+esc(x.days)+'" data-op="'+esc(x.price)+'" value="'+esc(x.price)+'"><label style="display:inline-flex;align-items:center;gap:6px;font-weight:400;margin-left:10px"><input type="checkbox" data-oa="'+(x.active?1:0)+'"'+(x.active?' checked':'')+'> On</label></div>').join(''):'<div style="color:#888;font-size:13px">No prices set.</div>');
 }).join('');
}
async function save(){
 const b=$('bqCpSave'),msg=$('bqCpMsg');b.disabled=true;msg.style.color='#666';msg.textContent='Saving...';
 const rows=[...document.querySelectorAll('#bqCpBody .bqCpRow')];
 const note=($('bqCpNote')?$('bqCpNote').value:'').trim().slice(0,300);
 let n=0;
 for(const rw of rows){
  const inp=rw.querySelector('input[data-g]'),cb=rw.querySelector('input[data-oa]');
  const v=parseFloat(inp.value);
  if(isNaN(v)||v<0){msg.style.color='#c0392b';msg.textContent='Enter valid prices.';b.disabled=false;return;}
  const act=cb.checked;
  if(String(v)===String(Number(inp.dataset.op))&&(act?1:0)===Number(cb.dataset.oa))continue;
  const{data,error}=await supabaseClient.rpc('admin_set_promo_price_note',{p_group:inp.dataset.g,p_kind:inp.dataset.k,p_days:parseInt(inp.dataset.d,10),p_price:v,p_active:act,p_note:note});
  if(error||(data&&data.ok===false)){msg.style.color='#c0392b';msg.textContent='Could not save: '+(error?error.message:(data.message||data.error||'refused'));b.disabled=false;return;}
  n++;
 }
 b.disabled=false;if(n&&$('bqCpNote'))$('bqCpNote').value='';msg.style.color='#2e7d32';msg.textContent=n?('Saved '+n+' price'+(n>1?'s':'')+'. New requests use them.'):'Nothing changed.';
 load();
}
function setup(){
 const pk=$('aprPk');
 if(!pk||$('bqCatPrices'))return;
 const det=pk.closest('details');if(!det)return;
 det.insertAdjacentHTML('afterend','<details id="bqCatPrices" style="margin:8px 0"><summary style="cursor:pointer;font-weight:bold;color:#0277bd;padding:6px 0">💰 Category prices (Promoted and Boost Premium)</summary><p style="font-size:12.5px;color:#666;margin:6px 0">Price depends on the listing category and the days. Untick "On" to stop selling a price.</p><div id="bqCpBody"></div><label style="font-size:13px;display:block;margin-top:10px">Reason for this change (optional)</label><input id="bqCpNote" maxlength="300" placeholder="e.g. Christmas price review" style="width:100%;margin:4px 0 10px;padding:10px;border-radius:10px;border:1px solid #ccc;font-size:15px"><button class="button" id="bqCpSave">Save category prices</button><p id="bqCpMsg" style="font-size:13px;margin-top:6px"></p></details>');
 $('bqCatPrices').addEventListener('toggle',()=>{if($('bqCatPrices').open)load();});
 $('bqCpSave').onclick=save;
 /* the old per-7-days rows for the two category-priced packages do not apply: hide them */
 const hide=()=>{pk.querySelectorAll('.bqPkRow').forEach(rw=>{const i=rw.querySelector('input[data-pk]');if(i&&(i.dataset.pk==='bq_std'||i.dataset.pk==='bq_prem'))rw.remove();});};
 new MutationObserver(hide).observe(pk,{childList:true});hide();
}
const t=setInterval(()=>{setup();if($('bqCatPrices'))clearInterval(t);},1000);
}catch(e){try{console.error('Category prices',e);}catch(x){}}
})();

/* ===== Tidy rows of small listing cards (More from this seller, Similar listings): same title height ===== */
(function(){
try{
 const st=document.createElement('style');st.id='bqRowTidy';
 st.textContent='.bq-sim>div>span{display:-webkit-box !important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.25 !important;min-height:2.5em;max-height:2.5em;white-space:normal;word-break:break-word}';
 document.head.appendChild(st);
}catch(e){try{console.error('Row tidy',e);}catch(x){}}
})();

/* ===== Lock page zoom (pinch and double-tap) so the app screen cannot be zoomed by accident ===== */
(function(){
try{
 var m=document.querySelector('meta[name="viewport"]');
 if(!m){m=document.createElement('meta');m.setAttribute('name','viewport');document.head.appendChild(m);}
 var v=(m.getAttribute('content')||'width=device-width, initial-scale=1');
 v=v.replace(/,?\s*(maximum-scale|user-scalable)\s*=\s*[^,]*/gi,'');
 m.setAttribute('content',v+', maximum-scale=1, user-scalable=no');
 var st=document.createElement('style');st.id='bqNoZoom';
 st.textContent='html,body{touch-action:pan-x pan-y}';
 document.head.appendChild(st);
 ['gesturestart','gesturechange','gestureend'].forEach(function(n){document.addEventListener(n,function(e){e.preventDefault();},{passive:false});});
}catch(e){try{console.error('No zoom',e);}catch(x){}}
})();

/* ===== Stronger zoom lock: two-finger spread on the app screen is blocked (the photo viewer keeps its own zoom) ===== */
(function(){
try{
 document.addEventListener('touchmove',function(e){
  try{
   if(e.touches&&e.touches.length>1){
    var t=e.target;
    if(t&&t.closest&&t.closest('#bqViewer'))return;
    if(e.cancelable)e.preventDefault();
   }
  }catch(x){}
 },{passive:false});
}catch(e){try{console.error('No zoom 2',e);}catch(x){}}
})();

/* ===== Business ads admin: choose where a running ad shows (placements picker) ===== */
(function(){
try{
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const CODES=[['home_feature','Home page banner'],['above_listings','Above the listings'],['listing_page','Top of an opened listing'],['mobile_inline','Between the listings (tile)'],['sidebar_desktop','Side of the screen (computers only)']];
window.bqPickPlacements=async function(id,label){
 try{
  const old=$('bqPlOv');if(old)old.remove();
  document.body.insertAdjacentHTML('beforeend','<div id="bqPlOv" style="position:fixed;left:0;top:0;right:0;bottom:0;z-index:100000;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px"><div style="background:#1c2229;color:#fff;border:1px solid #3a4452;border-radius:14px;padding:16px;width:100%;max-width:420px;max-height:90vh;overflow:auto"><div style="font-weight:700;font-size:16px;margin-bottom:4px">Where this ad shows</div><div id="bqPlName" style="font-size:13px;color:#aab;margin-bottom:10px"></div><div id="bqPlBody" style="font-size:14px">Loading...</div><div id="bqPlMsg" style="font-size:13px;margin:8px 0;min-height:18px"></div><div style="display:flex;gap:8px"><button class="button" id="bqPlSave" style="width:auto;margin:0;background:#2e7d32">Save</button><button class="button" id="bqPlClose" style="width:auto;margin:0;background:#555">Close</button></div></div></div>');
  $('bqPlName').textContent=String(label||'');
  $('bqPlClose').onclick=function(){const o=$('bqPlOv');if(o)o.remove();};
  let cur=null;
  try{
   const r=await supabaseClient.from('biz_campaign_placements').select('placement_code').eq('campaign_id',id);
   if(r.error)throw r.error;
   cur=(r.data||[]).map(x=>x.placement_code);
  }catch(e){$('bqPlBody').textContent='Could not load the current places. Close and try again.';$('bqPlSave').style.display='none';return;}
  $('bqPlBody').innerHTML=CODES.map(function(c){return '<label style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #2c3540"><input type="checkbox" value="'+c[0]+'"'+(cur.indexOf(c[0])>-1?' checked':'')+'> <span>'+esc(c[1])+'</span></label>';}).join('');
  $('bqPlSave').onclick=async function(){
   const msg=$('bqPlMsg'),b=$('bqPlSave');
   const codes=[].slice.call(document.querySelectorAll('#bqPlBody input[type=checkbox]')).filter(function(x){return x.checked;}).map(function(x){return x.value;});
   if(!codes.length){msg.style.color='#ef9a9a';msg.textContent='Tick at least one place.';return;}
   b.disabled=true;msg.style.color='#aab';msg.textContent='Saving...';
   try{
    const r=await supabaseClient.rpc('biz_admin_set_placements',{p_campaign:id,p_codes:codes});
    if(r.error)throw r.error;
    const d=r.data;
    if(d&&d.ok===false){msg.style.color='#ef9a9a';msg.textContent=d.message||d.error||'This could not be saved.';}
    else{msg.style.color='#81c784';msg.textContent=(d&&d.message)||'Saved. The ad shows only in the places you ticked.';}
   }catch(e){msg.style.color='#ef9a9a';msg.textContent='Could not save: '+((e&&e.message)||'try again');}
   b.disabled=false;
  };
 }catch(e){try{console.error('Placements picker',e);}catch(x){}}
};
}catch(e){try{console.error('Placements picker setup',e);}catch(x){}}
})();

/* ==== Business advertising: advertiser area (login by emailed link, own ads, views and clicks) ==== */
(function(){
try{
/* Switch: the link "Advertiser login" on the Advertise page stays hidden until emails can really be sent. */
const ADV_LOGIN_ON=false;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const SKEY='bq_biz_sess';
function getSess(){try{const s=JSON.parse(sessionStorage.getItem(SKEY)||'null');if(s&&s.session&&(!s.expires_at||new Date(s.expires_at)>new Date()))return s;}catch(e){}return null;}
function setSess(o){try{sessionStorage.setItem(SKEY,JSON.stringify(o));}catch(e){}}
function clearSess(){try{sessionStorage.removeItem(SKEY);}catch(e){}}
const STATUS={awaiting_payment:'Waiting for payment',pending_review:'Being reviewed by BuyQora',active:'Live',paused:'Paused',scheduled:'Scheduled',expired:'Ended',rejected:'Not approved',suspended:'Suspended',corrections:'Changes needed',needs_corrections:'Changes needed'};
const PAY={verified:'Payment confirmed',submitted:'Payment reported, waiting for confirmation',failed:'Payment not accepted',pending:'Waiting for payment'};
const pretty=s=>{s=String(s==null?'':s).replace(/_/g,' ');return s?s.charAt(0).toUpperCase()+s.slice(1):'';};
const fmtDate=v=>{if(!v)return '-';try{return new Date(v).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}catch(e){return '-';}};
const naira=n=>'₦'+Number(n||0).toLocaleString('en-NG');
document.body.insertAdjacentHTML('beforeend','<div class="modal-overlay" id="bizAcctOverlay"><div class="modal" id="bizAcctModal" style="max-width:600px"><span class="close" id="bizAcctClose">✕</span>'+
'<div id="bzaLogin"><h3>Advertiser login</h3>'+
'<p style="font-size:13.5px;line-height:1.5;margin-bottom:10px">Enter the email address you used when you applied. We will send you a secure link to open your advertising page.</p>'+
'<label>Email address *</label><input id="bzaEmail" type="email" maxlength="254" autocomplete="email">'+
'<p id="bzaMsg" style="font-weight:bold;margin:8px 0;font-size:14px"></p>'+
'<button class="button" id="bzaSend">SEND ME A LOGIN LINK</button></div>'+
'<div id="bzaDash" style="display:none"></div></div></div>');
let busy=false;
const show=name=>{$('bzaLogin').style.display=name==='login'?'':'none';$('bzaDash').style.display=name==='dash'?'':'none';const m=$('bizAcctModal');if(m)m.scrollTop=0;};
const msg=(t,ok)=>{const e=$('bzaMsg');e.style.color=ok?'#81c784':'#ef9a9a';e.textContent=t||'';};
function showLogin(note){show('login');msg(note||'',false);}
function open(){$('bizAcctOverlay').classList.add('show');if(getSess())loadDash();else showLogin('');}
function close(){$('bizAcctOverlay').classList.remove('show');}
async function requestLink(){
 if(busy)return;
 const em=($('bzaEmail').value||'').trim();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return msg('Enter the email address you applied with.',false);
 busy=true;$('bzaSend').disabled=true;msg('Please wait…',true);
 try{
  const r=await supabaseClient.rpc('biz_request_login',{p_email:em});
  if(r.error)throw r.error;
  msg((r.data&&r.data.message)||'If that email address belongs to an advertiser, a login link has been sent. Please check your inbox.',true);
 }catch(e){msg((e&&e.message)||'Something went wrong. Please try again.',false);}
 busy=false;$('bzaSend').disabled=false;
}
function card(c){
 const st=STATUS[c.status]||pretty(c.status);
 const pay=PAY[c.payment_status]||(c.payment_status?pretty(c.payment_status):'');
 const live=c.status==='active';
 return '<div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:12px;margin:10px 0">'+
 '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><b style="font-size:15px">'+esc(c.title||'Advertisement')+'</b>'+
 '<span style="font-size:12px;padding:3px 9px;border-radius:999px;white-space:nowrap;background:'+(live?'#1b5e20':'#37474f')+';color:#fff">'+esc(st)+'</span></div>'+
 '<div style="font-size:12.5px;opacity:.8;margin:3px 0 8px">Reference '+esc(c.ref||'')+'</div>'+
 '<div style="font-size:13.5px;line-height:1.55">'+
 (c.package?esc(pretty(c.package))+' · ':'')+esc(c.days||'')+' days · '+naira(c.amount)+'<br>'+
 (pay?esc(pay)+'<br>':'')+
 'Starts '+esc(fmtDate(c.start_at))+' · Ends '+esc(fmtDate(c.end_at))+
 (c.status_reason?'<br><i>'+esc(c.status_reason)+'</i>':'')+'</div>'+
 '<div style="display:flex;gap:8px;margin-top:10px;text-align:center">'+
 '<div style="flex:1;background:rgba(255,255,255,.06);border-radius:8px;padding:6px 2px"><div style="font-size:17px;font-weight:700">'+esc(c.impressions||0)+'</div><div style="font-size:11.5px;opacity:.8">Views</div></div>'+
 '<div style="flex:1;background:rgba(255,255,255,.06);border-radius:8px;padding:6px 2px"><div style="font-size:17px;font-weight:700">'+esc(c.clicks||0)+'</div><div style="font-size:11.5px;opacity:.8">Clicks</div></div>'+
 '<div style="flex:1;background:rgba(255,255,255,.06);border-radius:8px;padding:6px 2px"><div style="font-size:17px;font-weight:700">'+esc(c.ctr==null?'0':c.ctr)+'%</div><div style="font-size:11.5px;opacity:.8">Click rate</div></div>'+
 '</div></div>';
}
async function loadDash(){
 const s=getSess();
 if(!s){showLogin('');return;}
 show('dash');$('bzaDash').innerHTML='<p style="padding:10px 0">Loading…</p>';
 try{
  const r=await supabaseClient.rpc('biz_my_dashboard',{p_session:s.session});
  if(r.error||!r.data||!r.data.advertiser)throw (r.error||new Error('session'));
  const d=r.data,list=Array.isArray(d.campaigns)?d.campaigns:[];
  $('bzaDash').innerHTML='<h3>'+esc(d.advertiser.business_name||s.business_name||'Your advertising')+'</h3>'+
   '<p style="font-size:13px;opacity:.8;margin:0 0 6px">'+esc(d.advertiser.email||'')+'</p>'+
   (list.length?list.map(card).join(''):'<p style="margin:12px 0">You have no advertisements yet.</p>')+
   '<p style="font-size:12.5px;opacity:.8;margin:12px 0">Need help or want to renew? Use "Contact BuyQora" on the Advertise page.</p>'+
   '<button class="button" id="bzaOut" style="background:#555">LOG OUT</button>';
  $('bzaOut').onclick=logout;
 }catch(e){clearSess();showLogin('Your session has ended. Please request a new login link.');}
}
async function logout(){
 const s=getSess();clearSess();
 try{if(s)await supabaseClient.rpc('biz_logout',{p_session:s.session});}catch(e){}
 showLogin('You are logged out.');
 $('bzaMsg').style.color='#81c784';
}
async function consume(tok){
 $('bizAcctOverlay').classList.add('show');show('login');msg('Signing you in…',true);
 try{
  const r=await supabaseClient.rpc('biz_login',{p_token:tok});
  if(r.error)throw r.error;
  const d=r.data;
  if(!d||!d.session)throw new Error('This login link could not be used. Please request a new one.');
  setSess({session:d.session,expires_at:d.expires_at,business_name:d.business_name});
  loadDash();
 }catch(e){showLogin((e&&e.message)||'This login link could not be used. Please request a new one.');}
}
$('bizAcctClose').onclick=close;
$('bzaSend').onclick=requestLink;
window.bizOpenAccount=open;
if(ADV_LOGIN_ON&&$('bizAdvContact')){
 $('bizAdvContact').insertAdjacentHTML('beforebegin','<p style="font-size:13.5px;margin:12px 0 0"><a id="bizAdvLoginLink" style="cursor:pointer;text-decoration:underline">Advertiser login: see your ads</a></p>');
 $('bizAdvLoginLink').onclick=function(){$('bizAdvOverlay').classList.remove('show');open();};
}
/* A login link from an email looks like  ...?biz_login=THE-CODE ; the code is taken and removed from the address bar at once */
setTimeout(function(){
 try{
  const p=new URLSearchParams(location.search);
  const tok=p.get('biz_login'),acct=p.get('biz_account');
  if(tok||acct){
   p.delete('biz_login');p.delete('biz_account');
   const rest=p.toString();
   try{history.replaceState(null,'',location.pathname+(rest?'?'+rest:'')+location.hash);}catch(e){}
   if(tok)consume(String(tok).trim());else open();
  }
 }catch(e){}
},400);
}catch(e){try{console.error('Advertiser area',e);}catch(x){}}
})();

/* ===== My Badges & Membership (read-only page, opened from Settings) id: bqMyBadges ===== */
(function(){
try{
const $=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function addMonths(d,n){const x=new Date(d.getTime());const day=x.getDate();x.setMonth(x.getMonth()+n);if(x.getDate()!==day)x.setDate(0);return x;}
function fmt(d){try{return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}catch(e){return String(d);}}
const REWARD=[[3,1],[6,2],[9,3],[12,3],[18,4],[24,4],[36,5],[48,6],[60,7]];
const PKG={vip:'VIP Crown (yearly)',diamond:'Diamond (yearly)',bq_std:'Promoted',bq_prem:'Boost Premium'};
const card=(h,b)=>'<div style="background:#fff;border-radius:14px;padding:14px 14px 12px;margin:10px 12px;box-shadow:0 1px 3px rgba(0,0,0,.08)"><div style="font-weight:bold;font-size:16px;margin-bottom:8px">'+h+'</div>'+b+'</div>';
const note=t=>'<p style="margin:8px 0 0;font-size:13px;line-height:1.5;color:#666">'+t+'</p>';
function close(){const o=$('bqMyBadgesScr');if(o)o.remove();}
async function open(){
 close();
 const o=document.createElement('div');o.id='bqMyBadgesScr';
 o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:var(--bqnavh,72px);z-index:100003;background:#f2f4f3;overflow-y:auto;color:#222;font-family:inherit';
 o.innerHTML='<div style="position:sticky;top:0;z-index:3;background:#0b6b3a;color:#fff;display:flex;align-items:center;gap:12px;padding:10px 12px"><button id="bqMbBack" style="flex:none;width:52px;height:52px;font-size:40px;line-height:1;font-weight:bold;background:rgba(255,255,255,.18);border:0;border-radius:14px;color:#fff;display:flex;align-items:center;justify-content:center;padding:0 0 4px">←</button><div style="font-size:19px;font-weight:bold">My badges &amp; membership</div></div><div id="bqMbBody"><p style="padding:20px;color:#666">Loading…</p></div>';
 document.body.appendChild(o);
 $('bqMbBack').onclick=close;
 let html='';
 try{
  const s=await supabaseClient.auth.getSession();const session=s&&s.data&&s.data.session;
  if(!session){$('bqMbBody').innerHTML='<p style="padding:20px">Please log in to see your badges.</p>';return;}
  const uid=session.user.id;
  let prof={};
  try{const r=await supabaseClient.from('profiles').select('created_at,verification_status').eq('id',uid).maybeSingle();if(r.data)prof=r.data;}catch(e){}
  const created=prof.created_at?new Date(prof.created_at):null;
  const now=new Date();
  /* 1. Star */
  let star='';
  if(created&&!isNaN(created)){
   const L=window.bqStarLevel?window.bqStarLevel(prof.created_at):null;
   const lv=(window.bqStarLevels||[]).slice().reverse();
   let nxt=null;for(const x of lv){const dt=addMonths(created,x.m);if(now<dt){nxt=[x,dt];break;}}
   star='<div style="display:flex;align-items:center;gap:10px">'+(L&&window.bqStarIconHTML?window.bqStarIconHTML(L,34):'')+'<div><b>'+(L?esc(L.name)+' — '+esc(L.title):'No Star badge yet')+'</b><div style="font-size:13px;color:#666">Member since '+esc(fmt(created))+'</div></div></div>'+
    (nxt?note('Next: <b>'+esc(nxt[0].name)+'</b> ('+esc(nxt[0].txt)+') on '+esc(fmt(nxt[1]))+'.'):note('You have reached the highest Star level.'))+
    note('The Star is free and automatic. It only shows how long your account has existed.');
  }else star='<p style="margin:0">We could not read your join date right now.</p>';
  html+=card('⭐ Star — membership time',star);
  /* 2. Extra free listings */
  let bonus=null;
  try{const q=await supabaseClient.rpc('listing_bonus',{uid:uid});if(!q.error&&typeof q.data==='number')bonus=q.data;}catch(e){}
  let rw='<div><b>'+(bonus===null?'Not available right now':bonus+' extra free listing'+(bonus===1?'':'s'))+'</b></div>';
  if(created&&!isNaN(created)){
   let nr=null;for(const r of REWARD){const dt=addMonths(created,r[0]);if(now<dt){nr=[r,dt];break;}}
   rw+=nr?note('Next reward: <b>'+nr[0][1]+' extra free listing'+(nr[0][1]===1?'':'s')+' in total</b> at '+nr[0][0]+' months, on '+esc(fmt(nr[1]))+'.'):note('You have reached the highest reward.');
  }
  rw+=note('This is added to your 1 free listing. It is not a paid package and not verification.');
  html+=card('🎁 Extra free listings',rw);
  /* 3. Medal */
  const vs=prof.verification_status||'none';
  let md=vs==='verified'?'<b style="color:#0b6b3a">Verified ID</b> — your identity verification is approved.':vs==='pending'?'<b>Pending</b> — your verification is being reviewed.':'<b>Not verified</b>';
  md+=note('The Medal is paid identity verification. It does not guarantee a seller is honest or safe.');
  html+=card('🏅 Medal — Verified ID',md);
  /* 3b. Trust badge */
  let tb='';
  try{
   const r=await supabaseClient.from('seller_ratings').select('avg_rating,review_count').eq('seller_id',uid).maybeSingle();
   if(r.error)throw r.error;
   const d=r.data;const n=d?Number(d.review_count)||0:0,a=d?Number(d.avg_rating)||0:0;
   const T=window.bqTrustLevel?window.bqTrustLevel(a,n):null;
   const N=window.bqTrustNext?window.bqTrustNext(a,n):null;
   tb='<div style="display:flex;align-items:center;gap:10px">'+(T&&window.bqTrustIconHTML?window.bqTrustIconHTML(T,30):'')+'<div><b>'+(T?esc(T.name):'No trust badge yet')+'</b><div style="font-size:13px;color:#666">'+(n?n+' review'+(n===1?'':'s')+' · average '+a.toFixed(1):'No buyer reviews yet')+'</div></div></div>'+
    (N?note('Next: <b>'+esc(N.name)+'</b> needs at least '+N.n+' reviews and an average of '+N.a.toFixed(1)+' or more.'):note('You have reached the highest trust level.'));
  }catch(e){tb='<p style="margin:0">We could not load your ratings right now.</p>';}
  tb+=note('Trust badges come from buyer ratings. They are free, automatic and cannot be bought.');
  html+=card('🛡️ Trust badge — buyer ratings',tb);
  /* 4. Active promotions */
  let pr='';
  try{
   const r=await supabaseClient.from('promotions').select('package_id,status,expires_at,listings(title)').eq('seller_id',uid).eq('status','active').order('expires_at',{ascending:true});
   const rows=(r.data||[]).filter(x=>x.expires_at&&new Date(x.expires_at)>now);
   if(r.error)throw r.error;
   pr=rows.length?rows.map(x=>'<div style="padding:8px 0;border-top:1px solid #eef1ef"><b>'+esc(PKG[x.package_id]||x.package_id)+'</b><div style="font-size:13px;color:#666">'+esc((x.listings&&x.listings.title)||'Your listing')+' · until '+esc(fmt(new Date(x.expires_at)))+'</div></div>').join(''):'<p style="margin:0">You have no active promotions.</p>';
  }catch(e){pr='<p style="margin:0">We could not load your promotions right now.</p>';}
  pr+=note('A paid badge shows only while its promotion is active.');
  html+=card('👑 Active promotions',pr);
  html+='<div style="height:30px"></div>';
 }catch(e){html='<p style="padding:20px">Something went wrong. Please try again.</p>';}
 const b=$('bqMbBody');if(b)b.innerHTML=html;
}
window.bqOpenMyBadges=open;
function addRow(){
 const set=$('bqSetScr');if(!set||$('bqMyBadgesRow'))return;
 const src=set.querySelector('[data-a="badges"]');if(!src)return;
 const c=src.cloneNode(true);c.id='bqMyBadgesRow';c.setAttribute('data-a','mybadges');
 c.innerHTML=c.innerHTML.replace('Understand our badges','My badges &amp; membership').replace('🏆','🎖️');
 c.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();open();});
 src.parentNode.insertBefore(c,src);
}
new MutationObserver(addRow).observe(document.body,{childList:true,subtree:false});
addRow();
}catch(e){try{console.error('My badges page',e);}catch(x){}}
})();

/* ===== Trust badges from buyer ratings (free, automatic) id: bqTrust ===== */
(function(){
try{
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const LV=[
 {k:'trusted',name:'Trusted',n:3,a:4.0,c:'#1f9d6b',s:'#126b47'},
 {k:'excellent',name:'Excellent',n:10,a:4.5,c:'#2f8cff',s:'#1459b3'},
 {k:'toprated',name:'Top Rated',n:25,a:4.8,c:'#f2b01e',s:'#a56a00'}
];
window.bqTrustLevels=LV;
window.bqTrustLevel=function(avg,count){
 avg=Number(avg);count=Number(count);
 if(!isFinite(avg)||!isFinite(count))return null;
 let out=null;for(const L of LV){if(count>=L.n&&avg>=L.a)out=L;}
 return out;
};
window.bqTrustNext=function(avg,count){
 const cur=window.bqTrustLevel(avg,count);
 for(const L of LV){if(!cur||LV.indexOf(L)>LV.indexOf(cur))return L;}
 return null;
};
function icon(L,sz){
 return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" aria-hidden="true" style="flex:none"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" fill="'+L.c+'" stroke="'+L.s+'" stroke-width="1.5" stroke-linejoin="round"/><path d="M8.2 12.2l2.6 2.6 5-5.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
window.bqTrustIconHTML=icon;
function chip(L,avg,count){
 return '<span class="bqTrustChip" role="button" tabindex="0" aria-label="'+esc(L.name)+' — tap for details" data-k="'+L.k+'" data-a="'+esc(avg)+'" data-n="'+esc(count)+'" style="display:inline-flex;align-items:center;gap:6px;background:rgba(128,128,128,.2);border-radius:10px;padding:5px 11px;font-size:14px;font-weight:600;white-space:nowrap;cursor:pointer">'+icon(L,16)+esc(L.name)+'</span>';
}
function close(){const o=document.getElementById('bqTrustOv');if(o)o.remove();}
function open(k,avg,count){
 const L=LV.find(x=>x.k===k);if(!L)return;
 close();
 const o=document.createElement('div');o.id='bqTrustOv';
 o.style.cssText='position:fixed;inset:0;z-index:100004;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:20px';
 const a=Number(avg),n=Number(count);
 o.innerHTML='<div style="background:#fff;color:#222;border-radius:18px;max-width:420px;width:100%;padding:22px 20px;text-align:center"><div style="display:flex;justify-content:center">'+icon(L,56)+'</div><div style="font-weight:bold;font-size:20px;margin-top:8px">'+esc(L.name)+'</div><div style="color:#0b6b3a;font-weight:bold;margin-top:2px">Trust badge from buyer ratings</div><p style="margin:12px 0 8px;line-height:1.5">This seller has received good ratings from buyers on BuyQora.</p><p style="margin:0 0 10px;line-height:1.55;font-size:14px;text-align:left"><b>Why this seller has it:</b> '+(isFinite(n)?n:'')+' buyer reviews with an average of '+(isFinite(a)?a.toFixed(1):'')+' stars (needs at least '+L.n+' reviews and '+L.a.toFixed(1)+' or more).<br><b>Paid or earned:</b> earned automatically from reviews. It cannot be bought.<br><b>Active now:</b> it shows while the ratings meet the level and can change when new reviews arrive.<br><b>What it does not mean:</b> it does not confirm identity, and it does not guarantee honesty or a safe transaction.</p><p style="margin:0 0 14px;line-height:1.45;font-size:13px;color:#555">Ratings are opinions of other buyers. Always check listing details and take normal care before paying.</p><button id="bqTrustX" style="width:100%;padding:12px;border:0;border-radius:12px;background:#0b6b3a;color:#fff;font-size:16px;font-weight:bold">Close</button></div>';
 o.onclick=e=>{if(e.target===o||e.target.id==='bqTrustX')close();};
 document.body.appendChild(o);
}
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.bqTrustChip');if(c){e.preventDefault();e.stopPropagation();open(c.dataset.k,c.dataset.a,c.dataset.n);}},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('bqTrustChip')){e.preventDefault();open(e.target.dataset.k,e.target.dataset.a,e.target.dataset.n);}});
/* seller card on an opened listing: add the chip after the other chips */
let busy=false;
async function run(){
 if(busy)return;
 const card=document.querySelector('#detailContent .bq-seller');
 if(!card)return;
 const l=window.currentDetailListing;if(!l||!l.seller_id)return;
 const sig=String(l.seller_id);
 if(card.getAttribute('data-bqtrust')===sig)return;
 const holder=card.querySelector('.bq-sinfo > div');if(!holder)return;
 card.setAttribute('data-bqtrust',sig);
 busy=true;
 try{
  const r=await supabaseClient.from('seller_ratings').select('avg_rating,review_count').eq('seller_id',l.seller_id).maybeSingle();
  const d=r&&r.data;
  const L=d?window.bqTrustLevel(d.avg_rating,d.review_count):null;
  if(L&&card.isConnected&&String(window.currentDetailListing&&window.currentDetailListing.seller_id)===sig&&!card.querySelector('.bqTrustChip'))holder.insertAdjacentHTML('beforeend',chip(L,d.avg_rating,d.review_count));
 }catch(e){}
 busy=false;
}
setInterval(run,800);
/* text in "Understand our badges" */
if(window.bqBadgesHTML){
 let h=window.bqBadgesHTML;
 const mark='<h4 style="margin:14px 0 4px">🔒 Our Commitment to Transparency</h4>';
 const rows=LV.map(x=>'<li style="list-style:none;margin:0 0 8px -18px;display:flex;align-items:center;gap:10px">'+icon(x,24)+'<span><b>'+x.name+'</b> — at least '+x.n+' reviews and an average of '+x.a.toFixed(1)+' or more</span></li>').join('');
 const sec='<h4 style="margin:14px 0 4px">🛡️ 6. Trust Badges — Buyer Ratings</h4><p>Trust badges show how buyers have rated a seller. They are free and automatic, and sellers cannot buy or edit them. Only the highest level the seller qualifies for is shown.</p><p><b>Levels:</b></p><ul style="margin:0 0 6px 18px;padding:0">'+rows+'</ul><p><b>Important:</b> A trust badge reflects buyer reviews only. It is not proof of identity, and it does not guarantee honesty or a risk-free transaction. The badge can change when new reviews arrive.</p>';
 if(h.indexOf(mark)>-1)h=h.replace(mark,sec+mark);
 const rewLi='<li>🎁 Membership reward: Extra free listings for long-term members. Free and automatic.</li>';
 if(h.indexOf(rewLi)>-1)h=h.replace(rewLi,rewLi+'<li>🛡️ Trust badges: Free recognition from buyer ratings (Trusted, Excellent, Top Rated).</li>');
 window.bqBadgesHTML=h;
}
}catch(e){try{console.error('Trust badges',e);}catch(x){}}
})();

/* ===== Admin: Price history (read only, under Category prices) id: bqPriceHist ===== */
(function(){
try{
const $=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const money=v=>(v==null||v==='')?'—':'₦'+Number(v).toLocaleString('en-NG');
function when(s){try{return new Date(s).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});}catch(e){return String(s||'');}}
function kindName(k){k=String(k||'');return k==='standard'?'Promoted':/prem/i.test(k)?'Boost Premium':k;}
const LIMIT=50;
async function load(){
 const body=$('bqPhBody');if(!body)return;
 body.innerHTML='<p style="color:#666;font-size:13px">Loading…</p>';
 try{
  const r=await supabaseClient.from('promo_price_history').select('id,group_key,kind,days,old_price,new_price,old_active,new_active,changed_by,changed_at,note').order('changed_at',{ascending:false}).order('id',{ascending:false}).limit(LIMIT+1);
  if(r.error)throw r.error;
  let rows=r.data||[];const more=rows.length>LIMIT;if(more)rows=rows.slice(0,LIMIT);
  if(!rows.length){body.innerHTML='<p style="font-size:13px;color:#666">No price changes recorded yet.</p>';return;}
  const labels={};
  try{const g=await supabaseClient.from('promo_price_groups').select('group_key,label');(g.data||[]).forEach(x=>{labels[x.group_key]=x.label;});}catch(e){}
  const names={};
  const ids=[...new Set(rows.map(x=>x.changed_by).filter(Boolean))];
  if(ids.length){try{const p=await supabaseClient.from('profiles').select('id,business_name,full_name').in('id',ids);(p.data||[]).forEach(x=>{names[x.id]=x.business_name||x.full_name||'';});}catch(e){}}
  body.innerHTML=rows.map(x=>{
   const parts=[];
   if(x.old_price==null)parts.push('price set to <b>'+money(x.new_price)+'</b>');
   else if(Number(x.old_price)!==Number(x.new_price))parts.push('price <b>'+money(x.old_price)+' → '+money(x.new_price)+'</b>');
   if(x.old_active!=null&&x.old_active!==x.new_active)parts.push('sale <b>'+(x.old_active?'On':'Off')+' → '+(x.new_active?'On':'Off')+'</b>');
   if(!parts.length)parts.push('saved with no change');
   const who=x.changed_by?(names[x.changed_by]||'Admin'):'System';
   return '<div style="padding:8px 0;border-top:1px solid #eef1ef;font-size:13.5px;line-height:1.45"><b>'+esc(labels[x.group_key]||x.group_key)+'</b> · '+esc(kindName(x.kind))+' · '+esc(x.days)+' days<div>'+parts.join(' · ')+'</div><div style="color:#666;font-size:12.5px">'+esc(when(x.changed_at))+' · by '+esc(who)+'</div>'+(x.note?'<div style="font-size:12.5px;margin-top:2px">📝 '+esc(x.note)+'</div>':'')+'</div>';
  }).join('')+(more?'<p style="font-size:12.5px;color:#666;margin:8px 0 0">Showing the latest '+LIMIT+' changes.</p>':'');
 }catch(e){body.innerHTML='<p style="font-size:13px;color:#c0392b">Could not load the price history.</p>';}
}
function setup(){
 const cp=$('bqCatPrices');
 if(!cp||$('bqPriceHist'))return;
 cp.insertAdjacentHTML('afterend','<details id="bqPriceHist" style="margin:8px 0"><summary style="cursor:pointer;font-weight:bold;color:#0277bd;padding:6px 0">📜 Price history (who changed what)</summary><p style="font-size:12.5px;color:#666;margin:6px 0">Every change to a category price is recorded here. This list is read only.</p><div id="bqPhBody"></div></details>');
 $('bqPriceHist').addEventListener('toggle',()=>{if($('bqPriceHist').open)load();});
}
const t=setInterval(()=>{setup();if($('bqPriceHist'))clearInterval(t);},1000);
}catch(e){try{console.error('Price history',e);}catch(x){}}
})();
