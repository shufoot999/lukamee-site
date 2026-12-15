// スクロールに合わせて、各欄の中身をふわっと表示する。動きを減らす設定の端末では何もしない。
(function(){
  var d=document.documentElement;
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var els=document.querySelectorAll('main .sec .sec-head,main .sec .grid3>*,.pkg-row,.rep>div,.steps .step,.stairs,.chain,.chain-base,.facts>div,.tbl,.stack .layer,.cycle>div,.faq>div,.book,.two>div,.fit>div');
  if(!els.length)return;
  d.classList.add('js');
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{rootMargin:'0px 0px -6% 0px',threshold:0.05});
  els.forEach(function(el){
    var i=Array.prototype.indexOf.call(el.parentNode.children,el);
    el.style.transitionDelay=(Math.min(i,5)*70)+'ms';
    el.classList.add('rv');io.observe(el);
  });
})();
