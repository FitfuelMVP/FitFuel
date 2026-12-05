
const $=s=>document.querySelector(s);
const readCart=()=>JSON.parse(localStorage.getItem('fitfuelCartV2')||'[]');
const writeCart=x=>{localStorage.setItem('fitfuelCartV2',JSON.stringify(x));updateCount();};
function updateCount(){const el=$('#cartCount');if(el)el.textContent=readCart().length;}
function addToCart(id){let c=readCart();if(!c.includes(id)){c.push(id);writeCart(c);alert('Gericht wurde zur Einkaufsliste hinzugefügt.');}else alert('Das Gericht ist bereits auf deiner Liste.');}
function removeCart(id){writeCart(readCart().filter(x=>x!==id));renderCart();}
function fmtAmount(n){return Number.isInteger(n)?String(n):String(n).replace('.',',');}
function recipeCard(r){return `<article class="recipe-card"><div class="recipe-top"><span>${r.emoji}</span><span class="pill">${r.mins} Min.</span></div><div class="recipe-content"><span class="eyebrow">${r.meal} · ${r.diet.join(' / ')}</span><h3>${r.name}</h3><div class="macro-grid"><div class="macro"><b>${r.kcal}</b><small>kcal</small></div><div class="macro"><b>${r.protein} g</b><small>Protein</small></div><div class="macro"><b>${r.carbs} g</b><small>Kohlenhydrate</small></div><div class="macro"><b>${r.fat} g</b><small>Fett</small></div></div><p class="disclaimer">Pro Portion · geschätzte Werte</p><div class="detail" id="detail-${r.id}"><b>Weitere Nährwerte</b><p>Ballaststoffe: ${r.fiber} g · Salz: ${r.salt} g</p><b>Zutaten für 1 Portion</b><ul>${r.items.map(x=>`<li>${fmtAmount(x.amount)} ${x.unit} ${x.name}</li>`).join('')}</ul></div><div class="recipe-buttons"><button class="mini-btn" onclick="toggleDetail(${r.id})">Nährwerte & Zutaten</button><button class="mini-btn primary" onclick="addToCart(${r.id})">＋ Einkauf</button></div></div></article>`;}
function toggleDetail(id){$('#detail-'+id)?.classList.toggle('open');}
function renderRecipes(){let grid=$('#recipeGrid');if(!grid)return;let q=$('#search').value.toLowerCase(),d=$('#dietFilter').value,g=$('#goalFilter').value,m=$('#mealFilter').value;let list=RECIPES.filter(r=>(r.name.toLowerCase().includes(q)||r.items.some(x=>x.name.toLowerCase().includes(q)))&&(!d||r.diet.includes(d))&&(!g||r.goals.includes(g))&&(!m||r.meal===m));$('#recipeCount').textContent=`${list.length} von ${RECIPES.length} Gerichten`;grid.innerHTML=list.length?list.map(recipeCard).join(''):'<div class="card">Keine passenden Gerichte gefunden. Bitte passe deine Filter an.</div>';}
function renderCart(){
 let ing=$('#shoppingIngredients'),summary=$('#shoppingSummary');
 if(!ing)return;
 let chosen=RECIPES.filter(r=>readCart().includes(r.id));
 if(summary)summary.innerHTML=chosen.length?`<div class="summary-chip"><strong>${chosen.length}</strong><span>${chosen.length===1?'Gericht ausgewählt':'Gerichte ausgewählt'}</span></div><div class="summary-chip"><strong>${chosen.reduce((n,r)=>n+r.items.length,0)}</strong><span>Zutatenpositionen</span></div>`:'';
 if(!chosen.length){ing.innerHTML='<div class="shopping-empty"><div class="empty-icon">🛒</div><h3>Deine Einkaufsliste wartet</h3><p>Füge in der Rezeptübersicht ein Gericht hinzu. Alle Zutaten erscheinen hier automatisch.</p><a class="btn" href="rezepte.html">Gerichte entdecken ↗</a></div>';return;}
 const checked=JSON.parse(localStorage.getItem('fitfuelCheckedIngredients')||'{}');
 ing.innerHTML=chosen.map(r=>`<article class="shopping-recipe"><div class="shopping-recipe-head"><div class="shopping-dish-icon">${r.emoji}</div><div class="shopping-dish-title"><span class="eyebrow">${r.meal} · ${r.mins} Min.</span><h3>${r.name}</h3><small>${r.items.length} Zutaten · 1 Portion</small></div><button class="remove-dish" onclick="removeCart(${r.id})" aria-label="${r.name} entfernen">Entfernen ×</button></div><ul class="ingredient-checklist">${r.items.map((x,i)=>{let key=`${r.id}-${i}`;return `<li class="ingredient-row ${checked[key]?'is-checked':''}"><label><input type="checkbox" ${checked[key]?'checked':''} onchange="toggleIngredient('${key}',this.checked)"><span class="ingredient-name">${x.name}</span></label><span class="ingredient-amount">${fmtAmount(x.amount)} ${x.unit}</span></li>`;}).join('')}</ul></article>`).join('');
}
function toggleIngredient(key,isChecked){let checked=JSON.parse(localStorage.getItem('fitfuelCheckedIngredients')||'{}');checked[key]=isChecked;localStorage.setItem('fitfuelCheckedIngredients',JSON.stringify(checked));renderCart();}
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=$('#menuToggle'),links=$('#navlinks');toggle?.addEventListener('click',()=>links.classList.toggle('open'));
 updateCount();
 ['search','dietFilter','goalFilter','mealFilter'].forEach(id=>$('#'+id)?.addEventListener('input',renderRecipes));
 if($('#recipeGrid'))renderRecipes();
 if($('#homeRecipes'))$('#homeRecipes').innerHTML=RECIPES.slice(3,6).map(r=>`<article class="recipe-tile"><div class="recipe-art">${r.emoji}</div><div class="recipe-info"><h3>${r.name}</h3><div class="nutrition-mini">${r.kcal} kcal · ${r.protein} g Protein</div></div></article>`).join('');
 $('#clearCart')?.addEventListener('click',()=>{writeCart([]);renderCart();});
 $('#printList')?.addEventListener('click',()=>window.print());
 renderCart();
 $('#profileForm')?.addEventListener('submit',e=>{e.preventDefault();let diet=$('#diet').value,goal=$('#goal').value,sport=$('#sport').value,time=$('#time').value;let recs=RECIPES.filter(r=>r.diet.includes(diet)&&(r.goals.includes(goal)||['Gewicht halten','Regeneration','Schnelligkeit','Kraft steigern','Wettkampfvorbereitung','Beweglichkeit','Energie im Alltag'].includes(goal))).slice(0,3);$('#profileResult').innerHTML=`<b>${sport} · ${goal}</b><p>Deine Ernährungsweise: ${diet}. Für dein Training ist eine ausreichende und ausgewogene Energiezufuhr wichtig. Plane deine Mahlzeiten so, dass du dich vor der Einheit wohlfühlst und danach gut regenerieren kannst.</p><b>Diese Gerichte könnten passen:</b>${recs.length?recs.map(r=>`<p>• ${r.name} – ${r.kcal} kcal, ${r.protein} g Protein <button class="mini-btn" onclick="addToCart(${r.id})">＋ Einkauf</button></p>`).join(''):'<p>Aktuell keine direkte Übereinstimmung. Sieh dir alle Gerichte an.</p>'}<p class="disclaimer">Trainingszeit: ${time}. Dies ist eine grobe Inspiration, keine individuell berechnete Ernährungsberatung.</p>`;});
});
