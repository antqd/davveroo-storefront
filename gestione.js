'use strict';
(() => {
  const view = document.querySelector('[data-section]');
  if (!view) return;
  const section = view.dataset.section, list = document.querySelector('#records');
  const feedback = document.querySelector('#feedback');
  const storageKey = 'davveroo.AdminDemo.v1';
  const base = {products:[
    {sku:'DEMO-01',name:'Cuffie wireless',price:79.90,qty:12},
    {sku:'DEMO-02',name:'Monitor 24 pollici',price:139,qty:3},
    {sku:'DEMO-03',name:'Tastiera compatta',price:49.90,qty:0}
  ],orders:[
    {id:'DEMO-1001',total:79.90,status:'Da preparare'},
    {id:'DEMO-1002',total:139,status:'Spedito'}
  ]};
  let model = base;
  try { const saved = JSON.parse(sessionStorage.getItem(storageKey)); if (Array.isArray(saved?.products) && Array.isArray(saved?.orders)) model = saved; } catch {}
  const say = message => feedback.textContent = message;
  const euro = new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'});
  const save = () => { try { sessionStorage.setItem(storageKey,JSON.stringify(model)); say('Modifica di prova salvata in questa scheda.'); } catch { say('Modifica di prova applicata. Il browser non può conservarla dopo il cambio pagina.'); } };
  const cell = (row,value) => {const node=row.insertCell(); if(value instanceof Node) node.append(value); else node.textContent=value; return node;};
  const button = (label,fn) => { const el=document.createElement('button'); el.type='button'; el.className='secondary'; el.textContent=label; el.addEventListener('click',fn); return el; };
  const form=document.querySelector('#product-form');
  let editing=null;
  function edit(product) {
    editing=product ?? null; form.reset(); form.hidden=false;
    for (const name of ['sku','name','price','qty']) form.elements[name].value=product?.[name] ?? '';
    form.elements.sku.readOnly=!!product;
    form.elements[product?'name':'sku'].focus();
  }
  if(form){
    document.querySelector('#add').addEventListener('click',()=>edit());
    document.querySelector('#cancel-edit').addEventListener('click',()=>{form.hidden=true; editing=null;document.querySelector('#add').focus();});
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!form.reportValidity()) return;
      const data=new FormData(form);
      const sku=String(data.get('sku')).trim(), name=String(data.get('name')).trim();
      if(!sku||!name){say('Inserisci uno SKU e un nome.');return;}
      if(!editing && model.products.some(p=>p.sku.toUpperCase()===sku.toUpperCase())){say('Questo SKU esiste già.');return;}
      const product={sku,name,price:Number(data.get('price')),qty:Number(data.get('qty'))};
      if(editing) Object.assign(editing,product); else model.products.push(product);
      form.hidden=true;editing=null;save();render();document.querySelector('#add').focus();
    });
  }
  function render(){
    list.replaceChildren();
    if(section==='ordini'){
      for(const order of model.orders){
        const row=list.insertRow();cell(row,order.id);cell(row,euro.format(order.total));
        const select=document.createElement('select');select.setAttribute('aria-label','Stato '+order.id);
        for(const status of ['Da preparare','In preparazione','Spedito','Annullato']){
          const option=document.createElement('option');option.value=status;option.textContent=status;select.append(option);
        }
        select.value=order.status;select.addEventListener('change',()=>{order.status=select.value;save();});cell(row,select);
      }
    } else for(const product of model.products){
      const row=list.insertRow();cell(row,product.sku);cell(row,product.name);
      if(section==='catalogo'){cell(row,euro.format(product.price));cell(row,product.qty);cell(row,button('Modifica',()=>edit(product)));}
      else{
        const input=document.createElement('input'); Object.assign(input,{type:'number',min:0,max:999999,step:1,required:true,value:product.qty});
        input.setAttribute('aria-label','Disponibilità '+product.sku);
        const box=document.createElement('div');box.className='stock';
        box.append(input,button('Aggiorna',()=>{if(!input.reportValidity()) return;product.qty=input.valueAsNumber;save();}));cell(row,box);
      }
    }
  }
  render();
})();
