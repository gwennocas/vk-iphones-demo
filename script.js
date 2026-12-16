const wa = 'https://wa.me/5571988848812?text=';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navlinks');
menu.addEventListener('click', () => {
 const open = nav.classList.toggle('open');
 menu.setAttribute('aria-expanded', String(open));
 menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')}));
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
 document.querySelectorAll('.filter').forEach(b => {const active = b === button;b.classList.toggle('active', active);b.setAttribute('aria-pressed',String(active));});
 document.querySelectorAll('.product').forEach(p => {p.hidden = button.dataset.filter !== 'all' && p.dataset.model !== button.dataset.filter});
}));
const dialog = document.querySelector('#inquiry');
const title = document.querySelector('#dialog-title');
const detail = document.querySelector('#detail');
const send = document.querySelector('#send');
let subject = '', service = false;
function updateLink(){
 const message = service ? 'Olá! Gostaria de consultar assistência técnica: '+subject+'. '+detail.value : 'Olá! Gostaria de saber sobre o '+subject+'. '+detail.value;
 send.href=wa+encodeURIComponent(message);
}
function openInquiry(name, isService){
 subject=name;service=isService;title.textContent = name;
 detail.replaceChildren(...(isService ? ['Gostaria de saber se realizam esse serviço.','Gostaria de solicitar um orçamento.','Gostaria de saber como funciona o atendimento.'] : ['Gostaria de consultar valor e disponibilidade.','Gostaria de saber as opções de armazenamento.','Gostaria de consultar as condições do aparelho.']).map(text => {const option=document.createElement('option');option.textContent=text;return option}));
 updateLink();dialog.showModal();
}
detail.addEventListener('change',updateLink);
document.querySelectorAll('[data-inquiry]').forEach(b=>b.addEventListener('click',()=>openInquiry(b.dataset.inquiry,false)));
document.querySelectorAll('[data-service]').forEach(b=>b.addEventListener('click',()=>openInquiry(b.dataset.service,true)));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click', e => {if(e.target===dialog)dialog.close()});
