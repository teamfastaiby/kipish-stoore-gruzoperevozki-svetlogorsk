(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.createElement("div");bar.className="pbar";document.body.appendChild(bar);
  var bands=$$(".band img");
  function onScroll(){
    var h=document.documentElement,y=h.scrollTop;
    bar.style.width=(y/(h.scrollHeight-h.clientHeight)*100)+"%";
    if(!reduce) bands.forEach(function(im){
      var r=im.parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight) return;
      var p=(r.top+r.height/2-innerHeight/2)/innerHeight;
      im.style.transform="translate3d(0,"+(p*26).toFixed(1)+"px,0)";
    });
  }
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  if("IntersectionObserver" in window&&!reduce){
    var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ob.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:.05});
    $$(".r").forEach(function(el){ob.observe(el)});
  } else $$(".r").forEach(function(el){el.classList.add("in")});

  // конструктор заявки: чипсы -> текст в WhatsApp
  var chips=$$(".chip"), sum=$("#sumText"), go=$("#sumGo");
  if(chips.length){
    var picked=[];
    var upd=function(){
      picked=chips.filter(function(c){return c.classList.contains("on")}).map(function(c){return c.getAttribute("data-v")||c.textContent.trim()});
      if(sum) sum.innerHTML = picked.length ? "Выбрано: <b>"+picked.join(", ")+"</b>" : "Отметьте, что нужно перевезти — заявка соберётся сама.";
      if(go) go.setAttribute("data-items",picked.join(", "));
    };
    chips.forEach(function(c){c.addEventListener("click",function(){c.classList.toggle("on");upd();});});
    upd();
    if(go) go.addEventListener("click",function(e){
      e.preventDefault();
      var items=go.getAttribute("data-items")||"—";
      var txt="Заявка с сайта Kipish Stoore:\nЧто перевозим: "+items+"\nАдрес откуда: \nАдрес куда: \nКогда: ";
      window.open(go.getAttribute("data-wa")+"?text="+encodeURIComponent(txt),"_blank","noopener");
    });
  }
  var bg=$(".burger"),nv=$(".nav");
  if(bg&&nv) bg.addEventListener("click",function(){nv.classList.toggle("open")});
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.elements[n];return el&&el.value?el.value.trim():""};
      var txt=["Заявка с сайта Kipish Stoore:","Имя: "+(g("name")||"—"),"Телефон: "+(g("phone")||"—"),
        "Что нужно: "+(g("what")||"—"),"Что перевозим: "+(g("cargo")||"—"),"Откуда: "+(g("from")||"—"),
        "Куда: "+(g("to")||"—"),"Этаж: "+(g("floor")||"—"),"Когда: "+(g("date")||"—"),
        "Комментарий: "+(g("note")||"—")].join("\n");
      window.open(f.getAttribute("data-wa")+"?text="+encodeURIComponent(txt),"_blank","noopener");
    });
  });
})();
