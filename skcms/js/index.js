
/*
* by 主厨 20180712
* */
//百度js埋码
window._agl = window._agl || [];
(function () {
_agl.push(
['production', '_f7L2XwGXjyszb4d1e2oxPybgD']
);
(function () {
var agl = document.createElement('script');
agl.type = 'text/javascript';
agl.async = true;
agl.src = 'https://fxgate.baidu.com/angelia/fcagl.js?production=_f7L2XwGXjyszb4d1e2oxPybgD';
var s = document.getElementsByTagName('script')[0];
s.parentNode.insertBefore(agl, s);
})();
})();
//倒计时插件
(function($){
var intervalDate;
var day,hour,min,sec;

$.fn.extend({
countDown: function(options){
var opts = $.extend({},defaults,options);
this.each(function(){
var $this = $(this);
var nowTime = new Date().getTime();
var startTime = new Date(opts.startTimeStr).getTime(); 
var endTime = new Date(opts.endTimeStr).getTime();  
endTime = endTime > startTime ? endTime : startTime;
startTime = endTime > startTime ? startTime : endTime;
intervalDate = setInterval(function(){
nowTime = new Date().getTime();
if(startTime >= nowTime){
$this.beforeAction(opts);
clearInterval(intervalDate);
}else if(endTime >= nowTime){
var t = endTime - nowTime;
day = Math.floor(t/1000/60/60/24);
hour = Math.floor(t/1000/60/60%24);
min = Math.floor(t/1000/60%60);
sec = Math.floor(t/1000%60);
$(opts.daySelector).html($this.doubleNum(day)+"");
$(opts.hourSelector).html($this.doubleNum(hour)+":");
$(opts.minSelector).html($this.doubleNum(min)+":");
$(opts.secSelector).html($this.doubleNum(sec));
}else{
$this.afterAction(opts);
clearInterval(intervalDate);
}
},1000);
});
},
doubleNum:function(num){ 
if(num<10){
return "0"+num;
}else{
return num+"";
}
},
beforeAction:function(options){
$(options.daySelector).parent().html("敬请期待");
},
afterAction:function(options){
$(options.daySelector).parent().html("活动结束");
}
});

var defaults = {
startTimeStr: "2017/01/10 00:00:00",
endTimeStr: "2017/01/17 23:59:59",
daySelector:".day",
hourSelector:".hour",
minSelector:".min",
secSelector:".sec"
}
})(jQuery);

$(".count_down").countDown({
startTimeStr:'2017/11/28 00:00:00',
endTimeStr:'2099/12/31 23:59:59',
//daySelector:".day_num",
hourSelector:".hour_num",
minSelector:".min_num",
secSelector:".sec_num"
});
//jquery 自定义扩展
(function ($) {
//导航栏效果
$.fn.extend({
'oBJClass': function () {
return this.each(function () { //这里的this 指jquery 对象
var $this = $(this);
$this.mouseenter(function () {
$(this).addClass("active").siblings().removeClass("active")
});
$this.mouseleave(function () {
$(this).removeClass("active").siblings()
});
})
},
'divShow':function () {
return this.each(function () {
var $this = $(this),
$index = $this.index();
$this.mouseenter(function () {
$(this).addClass('active').siblings().removeClass('active');
$(this).parent().siblings('.num-list').children().eq($index).show().siblings().hide();
})
})
},
'getNavIndex':function (ele) {
var NavIndex = '';
NavIndex = this.attr('data-index');
$('.nav a').eq(NavIndex).children('.bg-block').stop().animate({
'top': 0
},'fast');
},
'crossNav': function (options) {
var opts = $.extend( {},defaluts, options);
return this.each(function () { //这里的this 指jquery 对象
var $this = $(this),
$this_index = $this.index();
NavIndex = $('body').attr('data-index');
$this.on('mouseenter',function () {
if( NavIndex ==  $this_index ){
return false;
};
$(this).children('.bg-block').stop().animate({
'top': 0
},'fast');
$('.nav a').eq(NavIndex).children('.bg-block').stop().animate({
'top': 64 + 'px'
},'fast');
});
$this.on('mouseleave',function () {
$(this).children('.bg-block').stop().animate({
'top': 64 + 'px'
},'fast');
$('.nav a').eq(NavIndex).children('.bg-block').stop().animate({
'top': 0
},'fast');
})
})
}
});
//默认参数
var defaluts = {};
})(jQuery);


$(function () {
	//给百度埋点添加自定义属性
	$('.kf').attr("data-agl-cvt","1");
	$('.banner-kf').attr("data-agl-cvt","1");
	$('.side-box .btn-vo-sub').attr("data-agl-cvt","5");
//导航栏效果
$('.nav a').crossNav();
$('.how-tems .tem').oBJClass("active");
$('.Promotion .tag').divShow();
$('body').getNavIndex();
//常见问题切换
$('.question-list .list-item p.a').click(function(event) {
/* Act on the event */
$value = $(this).hasClass('active');
if ($value) {
$(this).removeClass('active');
$(".arrow-tips .a-w").show();
$(".arrow-tips .a-r").hide();
$(this).siblings('.content').slideUp();
} else{
$(this).addClass('active');
$(".arrow-tips .a-w").hide();
$(".arrow-tips .a-r").show();
$(this).siblings('.content').slideDown();
}
});
//返回顶部
$(window).scroll(function() {
/* 判断滚动条 距离页面顶部的距离 100可以自定义*/
var $wHight = $(window).height();
if($(window).scrollTop() > $wHight) {
$(".goTo").fadeIn(100); /* 这里用.show()也可以 只是效果太丑 */
} else {
$(".goTo").fadeOut(100);
}
});
});
/* 给图片元素绑定 回到顶部的事件 */
$(function() {
(function(){
if( $(".side-bar").length > 0 ){

$(window).scroll(function(){
if($(window).scrollTop() > $(window).height() ){
$(".side-bar").addClass("active");
}else{
$(".side-bar").removeClass("active");
}

var $toTopPx = $(window).scrollTop();
var $tianti_1 = $("#tianti-1").offset().top,
$tianti_2 = $("#tianti-2").offset().top,
$tianti_3 = $("#tianti-3").offset().top,
$tianti_4 = $("#tianti-4").offset().top,
$tianti_5 = $("#tianti-5").offset().top,
$tianti_6 = $("#tianti-6").offset().top,
$tianti_7 = $("#tianti-7").offset().top,
$tianti_8 = $("#tianti-8").offset().top,
$tianti_9 = $("#conectUs").offset().top;
if( $toTopPx >= $tianti_1 && $toTopPx < $tianti_2) {
$(".side-bar .item1").addClass("on").siblings().removeClass("on");
}else if($toTopPx >= $tianti_2 &&  $toTopPx < $tianti_3){
$(".side-bar .item2").addClass("on").siblings().removeClass("on");
}else if($toTopPx >= $tianti_3 &&  $toTopPx < $tianti_4){
$(".side-bar .item3").addClass("on").siblings().removeClass("on");
}else if($toTopPx >= $tianti_4 &&  $toTopPx < $tianti_5){
$(".side-bar .item4").addClass("on").siblings().removeClass("on");
}else if($toTopPx >= $tianti_5 &&  $toTopPx < $tianti_6){
$(".side-bar .item5").addClass("on").siblings().removeClass("on");
}else if($toTopPx >= $tianti_6 &&  $toTopPx < $tianti_7){
$(".side-bar .item6").addClass("on").siblings().removeClass("on");
}else if($toTopPx >= $tianti_7 &&  $toTopPx < $tianti_8){
$(".side-bar .item7").addClass("on").siblings().removeClass("on");
}else if($toTopPx >= $tianti_8 &&  $toTopPx < $tianti_9){
$(".side-bar .item8").addClass("on").siblings().removeClass("on");
}else if($toTopPx >= $tianti_9){
$(".side-bar .item9").addClass("on").siblings().removeClass("on");
}

});
}
})();
// 点击跳转
$(".side-bar .item").click(function(){
var $this = $(this);
var $getId = $this.attr("data-tt");
console.log($getId);
function _scrollTop(){
var $el = $("#"+$getId);
$("html,body").animate({scrollTop:$el.offset().top},200);
}
_scrollTop();
});

$(".goTo,.side-bar .sub").on("click", function() {
$('body,html').animate({
scrollTop: 0
}, 500);
return false;
});
//侧边表单
(function () {
var thisTxt,thatTxt;
$('.side-box .form-box input').on('focus',function () {
thisTxt = $(this).val();
if(thisTxt === "您的称呼"){
$(this).val("") ;
}else if(thisTxt === "手机号"){
$(this).val("") ;
}else if(thisTxt === "验证码"){
$(this).val("") ;
}
}).on('blur',function () {
thatTxt = $(this).val();
if(thatTxt === ""){
$(this).val(thisTxt) ;
}else if(thatTxt === ""){
$(this).val(thisTxt) ;
}else if(thisTxt === thatTxt){
$(this).val(thisTxt) ;
}
});
$("#code-vo-sub").on("click",function () {
createCode($(this));
});
function createCode(id) {
var code = "";
var codeLength = 4; //验证码的长度
var checkCode = $(id);
var codeChars = new Array(0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z','A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'); //所有候选组成验证码的字符，当然也可以用中文的
for (var i = 0; i < codeLength; i++) {
var charNum = Math.floor(Math.random() * 52);
code += codeChars[charNum];
}
if (checkCode) {
checkCode.html(code)
}
}
createCode('.code-vo-sub');
// 原第三方提交接口已停用，改为热线引导
// test url 'http://192.168.1.117:8012/codeApi/commonapply400'
function validateCode(inputCode,code,phone,name,num,title) {
$(".btn-vo-sub").attr("disabled", "disabled");
if (name == "") {
alert('请输入姓名');
$(".btn-vo-sub").attr("disabled", false);
return false;
} else if (phone == "") {
alert("请输入手机号码");
$(".btn-vo-sub").attr("disabled", false);
return false;
} else if (!(/^1[3456789]\d{9}$/.test(phone))) {
//验证手机号码格式)
alert("手机号码有误，请重填");
$(".btn-vo-sub").attr("disabled", false);
return false;
} else if (inputCode.length <= 0) {
alert("请输入验证码！");
$(".btn-vo-sub").attr("disabled", false);
return false;
} else if (inputCode.toUpperCase() != code.toUpperCase()) {
alert("验证码输入有误！");
$(".btn-vo-sub").attr("disabled", false);
createCode('code');
return false;
} else {
$('.btn-vo-sub').attr("disabled","disabled");
title = encodeURIComponent(title);
alert('暂不支持下单支付，请拨打全国统一热线 400-999-0004 由顾问为您预留号码。');
window.location.href = 'tel:4009990004';
$(".btn-vo-sub").val("立即提交");
$(".btn-vo-sub, .btn-vo-sub2").attr("disabled", false);
}
}
$('.btn-vo-sub').click(function () {
var $thisForm = $(this).parents('.form-box');
var title = $thisForm.attr("data-title");
var inputCode =  $thisForm.find('.inputcode-vo-sub').val();  //$('.inputcode-vo-sub').val();
var code = $thisForm.find('.code-vo-sub').html();//$("#code-vo-sub").html();
var phone =  $thisForm.find('.phone-vo-sub').val();//$('.phone-vo-sub').val();
var name = $thisForm.find('.name-vo-sub').val();//$('.name-vo-sub').val();
var num = "";
validateCode(inputCode,code,phone,name,num,title);
});
})();
//申请免单2 free2
(function () {
var thisTxt,thatTxt;
$('.free2 .form-box input').on('focus',function () {
thisTxt = $(this).val();
if(thisTxt === "您的姓名"){
$(this).val("") ;
}else if(thisTxt === "手机号码"){
$(this).val("") ;
}else if(thisTxt === "验证码"){
$(this).val("") ;
}
}).on('blur',function () {
thatTxt = $(this).val();
if(thatTxt === ""){
$(this).val(thisTxt) ;
}else if(thatTxt === ""){
$(this).val(thisTxt) ;
}else if(thisTxt === thatTxt){
$(this).val(thisTxt) ;
}
});
$("#code-vo-sub2").on("click",function () {
createCode($(this));
});
function createCode(id) {
var code = "";
var codeLength = 4; //验证码的长度
var checkCode = $(id);
var codeChars = new Array(0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z','A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'); //所有候选组成验证码的字符，当然也可以用中文的
for (var i = 0; i < codeLength; i++) {
var charNum = Math.floor(Math.random() * 52);
code += codeChars[charNum];
}
if (checkCode) {
checkCode.html(code)
}
}
createCode('.code-vo-sub2');
// test url 'http://192.168.1.117:8012/codeApi/commonapply400'
function validateCode(inputCode,code,phone,name,num,title) {
$(".btn-vo-sub2").attr("disabled", "disabled");
if (name == "") {
alert('请输入姓名');
$(".btn-vo-sub2").attr("disabled", false);
return false;
} else if (phone == "") {
alert("请输入手机号码");
$(".btn-vo-sub2").attr("disabled", false);
return false;
} else if (!(/^1[3456789]\d{9}$/.test(phone))) {
//验证手机号码格式)
alert("手机号码有误，请重填");
$(".btn-vo-sub2").attr("disabled", false);
return false;
} else if (inputCode.length <= 0) {
alert("请输入验证码！");
$(".btn-vo-sub2").attr("disabled", false);
return false;
} else if (inputCode.toUpperCase() != code.toUpperCase()) {
alert("验证码输入有误！");
$(".btn-vo-sub2").attr("disabled", false);
createCode('.code-vo-sub2');
return false;
} else {
$('.btn-vo-sub2').attr("disabled","disabled");
title = encodeURIComponent(title);
alert('暂不支持下单支付，请拨打全国统一热线 400-999-0004 由顾问为您预留号码。');
window.location.href = 'tel:4009990004';
$(".btn-vo-sub").val("立即提交");
$(".btn-vo-sub, .btn-vo-sub2").attr("disabled", false);
}
}
$('.btn-vo-sub2').click(function () {
var $thisForm = $(this).parents('.form-box');
var title = $thisForm.attr("data-title");
var inputCode =  $thisForm.find('.inputcode-vo-sub2').val();  //$('.inputcode-vo-sub').val();
var code = $thisForm.find('.code-vo-sub2').html();//$("#code-vo-sub").html();
var phone =  $thisForm.find('.phone-vo-sub2').val();//$('.phone-vo-sub').val();
var name = $thisForm.find('.name-vo-sub2').val();//$('.name-vo-sub').val();
var num = "";
validateCode(inputCode,code,phone,name,num,title);
});
})();
});
/*号码轮播*/
if($(".zjia").length > 0 ){
$(".zjia").slide({
mainCell:".table-wrap",
easing:"swing",
delayTime:1000
// effect:"leftLoop"
});
};

/* mobile nav */
/* 手机端三横下拉导航（venilla，无依赖） */
(function () {
  if (window.__mnavInit) return;
  window.__mnavInit = true;
  try {
    var lp = location.pathname;
    if (/^\/(anli|news)\/(index\.html)?$/i.test(lp) || /^\/news\/(cjwt|gsxw|hydt)\/(index\.html)?$/i.test(lp)) document.body.classList.add('m-case-list');
  } catch (e) {}

  var MQ = '(max-width: 760px)';

  function isActive(href) {
    var p;
    try { p = new URL(href, location.href).pathname; } catch (e) { return false; }
    var here = location.pathname;
    if (p === '/') return here === '/' || here === '/index.html';
    if (p === '/anli/') return here.indexOf('/anli') === 0 || here.indexOf('/news') === 0;
    return here.indexOf(p) === 0;
  }

  function build() {
    var nav = document.querySelector('.nav');
    if (!nav || document.querySelector('.m-navbar')) return;
    var links = [].slice.call(nav.querySelectorAll('.wrap a'));
    if (!links.length) return;

    var box = document.createElement('div');
    box.className = 'm-navbar';

    var inner = document.createElement('div');
    inner.className = 'm-nav-inner';

    var cur = document.createElement('span');
    cur.className = 'm-nav-cur';

    var btn = document.createElement('button');
    btn.className = 'm-nav-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', '打开导航菜单');
    btn.innerHTML = '<i></i><i></i><i></i>';

    var panel = document.createElement('div');
    panel.className = 'm-nav-panel';

    var activeText = '';
    links.forEach(function (a) {
      var span = a.querySelector('span');
      var text = (span ? span.textContent : a.textContent).trim();
      var href = a.getAttribute('href') || '#';
      var item = document.createElement('a');
      item.href = href;
      item.textContent = text;
      if (isActive(href)) { item.className = 'cur'; activeText = text; }
      item.addEventListener('click', function () { box.classList.remove('open'); });
      panel.appendChild(item);
    });

    var extra = document.createElement('a');
    extra.href = '/changjianwenti.html';
    extra.textContent = '常见问题';
    if (/changjianwenti\.html$/i.test(location.pathname)) extra.className = 'cur';
    extra.addEventListener('click', function () { box.classList.remove('open'); });
    panel.appendChild(extra);

    cur.textContent = activeText || '导航';

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      box.classList.toggle('open');
    });

    inner.appendChild(cur);
    inner.appendChild(btn);
    box.appendChild(inner);
    box.appendChild(panel);
    var host = document.querySelector('.head .wrap') || document.querySelector('.head') || nav.parentNode || nav;
    host.appendChild(box);

    document.addEventListener('click', function (e) {
      if (!box.contains(e.target)) box.classList.remove('open');
    });
  }

  function destroy() {
    var box = document.querySelector('.m-navbar');
    if (box) box.parentNode.removeChild(box);
  }

  function sync() {
    if (window.matchMedia(MQ).matches) build(); else destroy();
  }

  sync();
  if (window.matchMedia) {
    var mq = window.matchMedia(MQ);
    if (mq.addEventListener) mq.addEventListener('change', sync);
    else if (mq.addListener) mq.addListener(sync);
  }
})();
/* 手机端页头：向上滑动显示、向下滑动隐藏 */
(function () {
  if (window.__mScrollInit) return;
  window.__mScrollInit = true;
  var mq = window.matchMedia('(max-width: 760px)');
  var last = window.pageYOffset || 0, acc = 0, hidden = false;
  function setHidden(v) {
    if (v === hidden) return;
    hidden = v;
    document.body.classList.toggle('m-head-hide', v);
    if (v) {
      var box = document.querySelector('.m-navbar');
      if (box) box.classList.remove('open');
    }
  }
  function onScroll() {
    if (!mq.matches) { setHidden(false); return; }
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var d = y - last; last = y;
    if (y <= 60) { acc = 0; setHidden(false); return; }
    acc += d;
    if (acc > 8) { acc = 0; setHidden(true); }
    else if (acc < -8) { acc = 0; setHidden(false); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();
/* 手机端底部新闻中心：三栏改 TAB 切换 */
(function () {
  if (window.__mTabInit) return;
  window.__mTabInit = true;
  var MQ = '(max-width: 760px)';
  function build() {
    var bt2 = document.querySelector('.bottom .bt2');
    if (!bt2 || bt2.querySelector('.m-tabs')) return;
    var boxes = [].slice.call(bt2.querySelectorAll('.box1, .box2, .box3'));
    if (boxes.length < 2) return;
    var bar = document.createElement('div');
    bar.className = 'm-tabs';
    boxes.forEach(function (b, i) {
      var t = b.querySelector('.top');
      var name = t ? t.textContent.trim() : ('栏目' + (i + 1));
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = name;
      btn.className = i === 0 ? 'on' : '';
      if (i === 0) b.classList.add('on');
      btn.addEventListener('click', function () {
        boxes.forEach(function (x, j) { x.classList.toggle('on', j === i); });
        var bs = bar.querySelectorAll('button');
        for (var k = 0; k < bs.length; k++) bs[k].className = k === i ? 'on' : '';
      });
      bar.appendChild(btn);
    });
    bt2.classList.add('m-tabbed');
    bt2.insertBefore(bar, bt2.firstChild);
  }
  function destroy() {
    var bt2 = document.querySelector('.bottom .bt2');
    if (!bt2) return;
    var bar = bt2.querySelector('.m-tabs');
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    var boxes = bt2.querySelectorAll('.box1, .box2, .box3');
    for (var i = 0; i < boxes.length; i++) boxes[i].classList.remove('on');
    bt2.classList.remove('m-tabbed');
  }
  function sync() { if (window.matchMedia(MQ).matches) build(); else destroy(); }
  sync();
  var mq = window.matchMedia(MQ);
  if (mq.addEventListener) mq.addEventListener('change', sync);
  else if (mq.addListener) mq.addListener(sync);
})();