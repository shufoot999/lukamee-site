// AI指名調査の申し込み。入力を確かめてから、これまでと同じGoogleフォームの回答先へ送り、その場で完了の案内を出す。
(function(){
  var f=document.getElementById('ap-form');if(!f)return;
  var n=document.getElementById('ap-name'),u=document.getElementById('ap-url'),m=document.getElementById('ap-mail'),b=f.querySelector('button');
  var sink=document.querySelector('iframe[name="ap-sink"]'),done=document.getElementById('ap-done');
  var sent=false,timer;
  f.noValidate=true;
  var okName=function(){return n.value.trim()!=='';};
  var okMail=function(){return /^[^\s@]+@[^\s@]+\.[^\s@.]+$/.test(m.value.trim());};
  var mark=function(el,ok){
    document.getElementById(el.id+'-e').hidden=ok;
    if(ok)el.removeAttribute('aria-invalid');else el.setAttribute('aria-invalid','true');
    return ok;
  };
  n.addEventListener('input',function(){if(n.hasAttribute('aria-invalid'))mark(n,okName());});
  m.addEventListener('input',function(){if(m.hasAttribute('aria-invalid'))mark(m,okMail());});
  f.addEventListener('submit',function(e){
    if(sent){e.preventDefault();return;}
    var a=mark(n,okName()),c=mark(m,okMail());
    if(!a||!c){e.preventDefault();(a?m:n).focus();return;}
    n.value=n.value.trim();m.value=m.value.trim();
    // 回答先のフォームではURLが必須なので、空欄のときは「なし」と送る
    u.value=u.value.trim()||'なし';
    sent=true;b.disabled=true;b.textContent='送信しています';
    // 通信が途切れたときは、もう一度押せるように戻す
    timer=setTimeout(function(){sent=false;b.disabled=false;b.textContent='もう一度送る';if(u.value==='なし')u.value='';},15000);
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
