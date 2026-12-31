const spec = {"slug": "bite", "company": "Bite by AekBharat", "brand": "Local Table", "kind": "commerce", "dark": "#56321D", "accent": "#FFD9A2", "source": "https://bite.aekbharat.com/about", "purpose": "Transparent restaurant ordering with a clear local-first basket.", "hero": "Order local, eat well", "value": "₹0", "caption": "Your sample basket", "section": "Nearby menu", "done": "In basket", "action": "Add item", "unit": "₹", "items": [{"title": "Gujarati thali", "meta": "Local kitchen · 25 min", "amount": 149.0, "detail": "A vegetarian thali with dal, rice, seasonal sabzi and rotli. Add a portion to the demo basket.", "display": "₹149"}, {"title": "Paneer wrap", "meta": "Street kitchen · 20 min", "amount": 119.0, "detail": "Fresh paneer wrap with mint chutney. No real order or payment.", "display": "₹119"}, {"title": "Masala chaas", "meta": "Local dairy · 15 min", "amount": 39.0, "detail": "A chilled spiced buttermilk. Add to your basket and inspect the total.", "display": "₹39"}]};
function initial(){return {items:spec.items.map((i,id)=>({...i,id,done:false,note:'',quantity:0})),history:[]}}
function reduce(state,action){
 if(action.type==='reset')return initial();
 if(!['complete','undo'].includes(action.type)||!state.items.some(i=>i.id===action.id))return state;
 const quantity=Math.min(20,Math.max(1,Math.floor(Number(action.quantity)||1)));
 const items=state.items.map(i=>i.id===action.id?(action.type==='undo'?{...i,done:false,quantity:0,note:''}:{...i,done:true,quantity:spec.kind==='commerce'?quantity:1,note:String(action.note||'').slice(0,280)}):i);
 return {items,history:[...state.history,{id:action.id,type:action.type}]};
}
function summary(state){
 const done=state.items.filter(i=>i.done);return {done:done.length,pending:state.items.length-done.length,quantity:done.reduce((n,i)=>n+i.quantity,0),total:Math.round(done.reduce((n,i)=>n+i.amount*i.quantity,0)*100)/100}
}
function filterItems(state,query='',filter='All'){
 const q=String(query).trim().toLowerCase();return state.items.filter(i=>(filter==='All'||(filter==='Done'?i.done:!i.done))&&[i.title,i.meta,i.detail,i.note].some(s=>s.toLowerCase().includes(q)));
}
module.exports={spec,initial,reduce,summary,filterItems};
