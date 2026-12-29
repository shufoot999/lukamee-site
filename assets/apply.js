// AI指名調査の申し込み。入力を確かめてから、これまでと同じGoogleフォームの回答先へ送り、その場で完了の案内を出す。
(function(){
  var f=document.getElementById('ap-form');if(!f)return;
  var u=document.getElementById('ap-url'),m=document.getElementById('ap-mail'),b=f.querySelector('button');
  var sink=document.querySelector('iframe[name="ap-sink"]'),done=document.getElementById('ap-done');
  var sent=false,timer;
  f.noValidate=true;
  var okUrl=function(){return /^(https?:\/\/)?[^\s\/.@]+(\.[^\s\/.@]+)+([\/?#]\S*)?$/i.test(u.value.trim());};
  var okMail=function(){return /^[^\s@]+@[^\s@]+\.[^\s@.]+$/.test(m.value.trim());};
  var mark=function(el,ok){
    document.getElementById(el.id+'-e').hidden=ok;
    if(ok)el.removeAttribute('aria-invalid');else el.setAttribute('aria-invalid','true');
    return ok;
  };
  u.addEventListener('input',function(){if(u.hasAttribute('aria-invalid'))mark(u,okUrl());});
  m.addEventListener('input',function(){if(m.hasAttribute('aria-invalid'))mark(m,okMail());});
  f.addEventListener('submit',function(e){
    if(sent){e.preventDefault();return;}
    var a=mark(u,okUrl()),c=mark(m,okMail());
    if(!a||!c){e.preventDefault();(a?m:u).focus();return;}
    u.value=u.value.trim();m.value=m.value.trim();
    sent=true;b.disabled=true;b.textContent='送信しています';
    // 通信が途切れたときは、もう一度押せるように戻す
    timer=setTimeout(function(){sent=false;b.disabled=false;b.textContent='もう一度送る';},15000);
  });
  // 送信先から返事が届いたら完了の案内に切り替える（返事の中身はGoogleの制限で読めない）
  sink.addEventListener('load',function(){
    if(!sent)return;
    clearTimeout(timer);
    document.getElementById('ap-to').textContent=m.value;
    document.querySelector('.ap-say h2').innerHTML='受け付けました。<br>さっそく調べます。';
    f.hidden=true;done.hidden=false;done.focus({preventScroll:true});
    if(window.gtag)gtag('event','generate_lead',{form:'ai_shimei'});
  });
})();
