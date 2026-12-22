const header=document.getElementById('topo');let ultimoY=scrollY;
addEventListener('scroll',()=>{const y=scrollY;header.classList.toggle('oculto',y>140&&y>ultimoY);ultimoY=y},{passive:true});
const btn=document.getElementById('btn-menu'),menu=document.getElementById('menu');
btn.addEventListener('click',()=>{const aberto=menu.classList.toggle('aberto');btn.setAttribute('aria-expanded',aberto)});
menu.addEventListener('click',()=>menu.classList.remove('aberto'));
document.querySelectorAll('[data-tipo]').forEach(card=>card.addEventListener('click',()=>{
  document.getElementById('campo-tipo').value=card.dataset.tipo;
  document.getElementById('orcamento').scrollIntoView({behavior:'smooth'});
}));
document.getElementById('form-orcamento').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const data=f.get('data')?new Date(f.get('data')+'T12:00').toLocaleDateString('pt-BR'):'a definir';
  const linhas=[`Olá! Meu nome é ${f.get('nome')} e vi o site da La Magie.`,
    `Quero um orçamento para: ${f.get('tipo')}`,
    `Data pretendida: ${data}`,
    f.get('convidados')?`Convidados (aprox.): ${f.get('convidados')}`:'',
    f.get('detalhes')?`Detalhes: ${f.get('detalhes')}`:''].filter(Boolean);
  open('https://wa.me/5521983529759?text='+encodeURIComponent(linhas.join('\n')),'_blank');
});
