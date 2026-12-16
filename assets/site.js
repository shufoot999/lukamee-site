// スマホでは、ヒーローの絵を見出しの背景に薄く敷く。説明文に重ならないよう、説明文の位置を測って、その手前で絵を消す。
(function(){
  var ow=document.querySelector('.hero.solo .orb-wrap'),ld=document.querySelector('.hero.solo .lead');
  if(!ow||!ld)return;
  var cut=function(){ow.style.setProperty('--cut',Math.round(ld.getBoundingClientRect().top-ow.getBoundingClientRect().top)+'px');};
  cut();addEventListener('resize',cut);addEventListener('load',cut);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(cut);
})();
// スクロールに合わせて、各欄の中身をふわっと表示する。動きを減らす設定の端末では、表示の動きも絵の動きも止める。
(function(){
  var d=document.documentElement;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still){
    // 動きを減らす設定では、絵の中の動きも止める
    Array.prototype.forEach.call(document.querySelectorAll('svg.orb'),function(s){if(s.pauseAnimations)s.pauseAnimations();});
    return;
  }
  if(!('IntersectionObserver' in window))return;
  var els=document.querySelectorAll('main .sec .sec-head,main .sec .grid3>*,.pkg-row,.rep>div,.steps .step,.stairs,.worry,.shift,.found-top,.inds,.found-ex,.check-img,.smp-list>a,.feat-head,.feat-box,.facts>div,.tbl,.stack .layer,.cycle>div,.faq>div,.book,.two>div,.fit>div');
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
