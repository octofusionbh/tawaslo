/* AUTO-GENERATED - the pricing page.
 *
 * The homepage markup with the sections that now have pages of their own
 * removed, leaving the header, pricing, the closing block and footer, the
 * cookie banner and the waitlist dialog. It reuses the homepage's value
 * function and effects, so the plan cards, the calculator and the billing
 * toggle need no logic of their own.
 *
 * Regenerate with tools/make_pricing.py after changing the homepage.
 */
import * as home from './home';

export const template =
  '\n<div class="r1 {{dirCls}}" dir="{{dir}}" lang="{{lang}}" id="top28">\n  <section class="hero" data-bare="1">\n    <header class="nav">\n      <a class="logo" href="index.html" ar'
  + 'ia-label="{{t.brand}}"><img src="/mk-assets/logo-grad.svg" alt=""><span class="lw"><b>{{t.brand}}</b><small>{{t.tagline}}</small></span></a>\n      <nav class="links" aria-label="{'
  + '{t.navL}}"><span class="ind" aria-hidden="true"></span><sc-for list="{{nav}}" as="n" hint-placeholder-count="5"><a class="{{n.c}}" href="{{n.h}}">{{n.t}}</a></sc-for></nav>\n      '
  + '<div class="nr"><div class="lgw" role="group" aria-label="{{t.langL}}"><button type="button" class="lg {{lEn}}" aria-pressed="{{pEn}}" onclick="{{setEn}}">EN</button><button type="'
  + 'button" class="lg ar {{lAr}}" aria-pressed="{{pAr}}" onclick="{{setAr}}">ع</button></div>\n        <a class="sin" href="sign-in.html"><span class="sl">{{t.signin}}</span><span clas'
  + 's="ss">{{t.signinS}}</span></a>\n        <a class="wbtn" href="sign-up.html" onclick="{{openW}}">{{t.join}}</a>\n        <button class="mb" type="button" aria-label="{{t.menu}}" ar'
  + 'ia-expanded="{{menuOpen}}" onclick="{{toggleMenu}}"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7h14M3 13h14"></pat'
  + 'h></svg></button></div>\n    </header>\n    <sc-if value="{{menuOpen}}" hint-placeholder-val="{{ false }}">\n      <div class="mob"><sc-for list="{{nav}}" as="n" hint-placeholder-c'
  + 'ount="5"><a href="{{n.h}}" onclick="{{closeMenu}}">{{n.t}}</a></sc-for><a href="sign-in.html" onclick="{{closeMenu}}">{{t.signin}}</a><a href="sign-up.html" onclick="{{openWm}}">{{'
  + 't.join}}</a></div>\n    </sc-if>\n\n    \n  </section>\n  \n  \n  \n  <section class="pr" id="price28">\n    <div class="pr-h rp">\n      <div><h2>{{t.prT1}} <span class="kw ksq pr'
  + 'k">{{t.prT2}}<svg viewBox="0 0 128 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 13c9-8 17-8 25 0s16 8 24 0 16-8 24 0 16 8 24 0 16-8 25-1"></path></s'
  + 'vg></span></h2><p>{{t.prP}}</p></div>\n      <div class="bill" role="group" aria-label="{{t.prBill}}"><span class="pra" aria-hidden="true"><svg viewBox="0 0 54 40" fill="none" stro'
  + 'ke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M2 8c14 2 30 10 40 26M42 34l-9-2M42 34l1-9"></path></svg></span><button type="button" class="bm on" aria-presse'
  + 'd="true" onclick="{{billM}}">{{t.prMo}}</button><button type="button" class="by" aria-pressed="false" onclick="{{billY}}">{{t.prYr}}<em>{{t.prSave}}<span class="svc" aria-hidden="t'
  + 'rue"><svg viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M8 34C6 14 40 5 66 6c30 1 50 10 48 26-2 18-38 24-62 22C26 52 4 46 9 28 12 18 30'
  + ' 10 52 8"></path></svg></span></em></button></div>\n    </div>\n    <div class="pf plans rp" data-y="0" data-p="1" style="--rd:.15s">\n      <span class="pfs1" aria-hidden="true"><'
  + 'svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"></path></svg></sp'
  + 'an><span class="pfb" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M32 4l5 17 15-9-8 15 17 5-17 '
  + '5 8 15-15-9-5 17-5-17-15 9 8-15-17-5 17-5-8-15 15 9z"></path></svg></span>\n      <div class="pf-l">\n        <b class="pf-t">{{t.pfT}}</b><small class="pf-s">{{t.pfS}}</small>\n  '
  + '      <label class="rg"><span class="rg-h"><span>{{t.pfAcc}}</span><b class="v-acc">8</b></span>\n          <span class="pd-bub" aria-hidden="true"><sc-for list="{{pdCh}}" as="c" h'
  + 'int-placeholder-count="12"><i style="background:{{c.bg}};--bi:{{c.i}}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-l'
  + 'inejoin="round"><path d="{{c.ic}}"></path></svg></i></sc-for><em class="pd-more"></em></span>\n          <input type="range" min="1" max="40" value="8" class="in-acc"><span class="'
  + 'tip" aria-hidden="true"></span>\n          <span class="pd-ticks" aria-hidden="true"><s style="--x:5.1%"></s><s style="--x:23.1%"></s><u style="--x:5.1%">{{t.pd3}}</u><u style="--x'
  + ':23.1%">{{t.pd10}}</u></span></label>\n        <label class="rg"><span class="rg-h"><span>{{t.pfTeam}}</span><b class="v-team">3</b></span>\n          <span class="pd-av" aria-hidd'
  + 'en="true"><sc-for list="{{pdAv}}" as="a" hint-placeholder-count="8"><i style="{{a.st}}">{{a.tx}}</i></sc-for><em class="pd-more"></em></span>\n          <input type="range" min="1"'
  + ' max="25" value="3" class="in-team"><span class="tip" aria-hidden="true"></span>\n          <span class="pd-ticks" aria-hidden="true"><s style="--x:16.7%"></s><s style="--x:79.2%">'
  + '</s><u style="--x:16.7%">{{t.pdFive}}</u><u style="--x:79.2%">{{t.pdTw}}</u></span></label>\n        <label class="sw"><input type="checkbox" class="in-wl"><i aria-hidden="true"></'
  + 'i><span><b>{{t.pfWl}}</b><small>{{t.pfWlS}}</small></span></label>\n        <div class="rail" aria-hidden="true"><i class="rail-k"></i><sc-for list="{{plans}}" as="p" hint-placehol'
  + 'der-count="4"><span class="rail-s">{{p.n}}</span></sc-for></div>\n        <span class="pfa" aria-hidden="true"><svg viewBox="0 0 70 52" fill="none" stroke="currentColor" stroke-wid'
  + 'th="2.2" stroke-linecap="round"><path d="M4 40C18 10 44 6 62 22M62 22l-10-2M62 22l-3-9"></path></svg></span>\n      </div>\n      <div class="pf-r" aria-live="polite">\n        <sp'
  + 'an class="pf-burst" aria-hidden="true"><i style="--dx:-46px;--dy:-30px;--c:#FFB42B;--s:12px"></i><i style="--dx:-18px;--dy:-48px;--c:#FF7065;--s:9px"></i><i style="--dx:22px;--dy:-'
  + '44px;--c:#48DFBA;--s:11px"></i><i style="--dx:52px;--dy:-18px;--c:#6755D9;--s:9px"></i><i style="--dx:56px;--dy:20px;--c:#FFB42B;--s:8px"></i><i style="--dx:-56px;--dy:8px;--c:#48D'
  + 'FBA;--s:8px"></i><i style="--dx:-30px;--dy:34px;--c:#6755D9;--s:10px"></i><i style="--dx:30px;--dy:36px;--c:#FF7065;--s:8px"></i></span><span class="pf-tag"><b><svg viewBox="0 0 24'
  + ' 24" fill="currentColor"><path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"></path></svg></b>{{t.pfBest}}</span>'
  + '\n        <span class="dk3" aria-hidden="true"><i></i><i></i><i></i></span><sc-for list="{{plans}}" as="p" hint-placeholder-count="4"><div class="pfc {{p.c}}">\n          <small cl'
  + 'ass="pl-n">{{p.n}}</small>\n          <div class="pl-p"><b class="vm">{{p.m}}</b><b class="vy">{{p.y}}</b><b class="od" aria-hidden="true"></b><span>{{t.prPer}}</span></div>\n     '
  + '     <small class="pl-by">{{t.prBy}}</small><small class="pd-save">{{p.sv}}</small>\n          <p class="pl-d">{{p.d}}</p>\n          <div class="pl-a"><sc-for list="{{p.ch}}" as="'
  + 'c" hint-placeholder-count="2"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="{{c.ic}}"></'
  + 'path></svg>{{c.t}}</span></sc-for></div>\n          <ul><sc-for list="{{p.f}}" as="f" hint-placeholder-count="4"><li><i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" s'
  + 'troke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"></path></svg></i>{{f.t}}</li></sc-for></ul>\n          <a class="pl-b" href="sign-up.htm'
  + 'l" onclick="{{openW}}">{{p.b}}<i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 11 11 5M6 5h5v5"></path></svg></i></a>\n        </div></s'
  + 'c-for>\n      </div>\n    </div>\n    <details class="cmpd rp" style="--rd:.2s"><summary><span>{{t.cmpBtn}}</span><i aria-hidden="true"></i></summary>\n      <div class="cmpw"><div'
  + ' class="pt"><div class="pt-g">\n        <div class="ph0"><b>{{t.cmpT}}</b><small>{{t.cmpS}}</small></div>\n        <sc-for list="{{plans}}" as="p" hint-placeholder-count="4"><div c'
  + 'lass="phx {{p.c}}"><small>{{p.n}}</small></div></sc-for>\n        <sc-for list="{{crow}}" as="r" hint-placeholder-count="11"><div class="pr0">{{r.l}}</div><div class="pc2 c1 {{r.k1'
  + '}}"><span>{{r.v1}}</span><i class="y"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5'
  + 'l3 3 6-7"></path></svg></i><i class="n"></i></div><div class="pc2 c2 {{r.k2}}"><span>{{r.v2}}</span><i class="y"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-w'
  + 'idth="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"></path></svg></i><i class="n"></i></div><div class="pc2 c3 {{r.k3}}"><span>{{r.v3}}</span><i cl'
  + 'ass="y"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"></path></svg></i><i '
  + 'class="n"></i></div><div class="pc2 c4 {{r.k4}}"><span>{{r.v4}}</span><i class="y"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="rou'
  + 'nd" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"></path></svg></i><i class="n"></i></div></sc-for>\n      </div></div></div>\n    </details>\n    <div class="trial rp" style='
  + '"--rd:.25s">\n      <div class="tr-n"><span class="tr-r" aria-hidden="true"></span><b>{{t.d30}}</b><span>{{t.trDays}}</span></div><span class="trb" aria-hidden="true"><svg viewBox='
  + '"0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M32 4l5 17 15-9-8 15 17 5-17 5 8 15-15-9-5 17-5-17-15 9 8-15-17-5 17-5-8-15 15 9z"'
  + '></path></svg></span><span class="trs" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7'
  + '.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"></path></svg></span>\n      <div class="tr-t"><b>{{t.trT}}</b><p>{{t.trP}}</p></div>\n      <ul><li><i><svg viewBox="0 0 16 16" fill="none'
  + '" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"></path></svg></i>{{t.tr1}}</li><li><i><svg viewBox="0 0 16 16" '
  + 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"></path></svg></i>{{t.tr2}}</li></ul>\n    </div>\n  <'
  + '/section>\n  \n  \n  <section class="end" id="end28">\n    <div class="ep">\n      <span class="ebs" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" s'
  + 'troke-width="1.6" stroke-linejoin="round"><path d="M32 4l5 17 15-9-8 15 17 5-17 5 8 15-15-9-5 17-5-17-15 9 8-15-17-5 17-5-8-15 15 9z"></path></svg></span><span class="ebs ebs2" ari'
  + 'a-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M32 4l5 17 15-9-8 15 17 5-17 5 8 15-15-9-5 17-5-17-15'
  + ' 9 8-15-17-5 17-5-8-15 15 9z"></path></svg></span>\n      <span class="esp e1" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5c.6 5.6 4.9 9.9 10.5 '
  + '10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"></path></svg></span><span class="esp e2" aria-hidden="true"><svg viewBox="0 0 24 24" fill="current'
  + 'Color"><path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"></path></svg></span><span class="esp e3" aria-hidden="'
  + 'true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"></path></s'
  + 'vg></span>\n      <div class="et">\n        <div class="ru">\n        <h2>{{t.eT1}} <span class="eq">{{t.eT2}}<svg viewBox="0 0 128 20" preserveAspectRatio="none" aria-hidden="true'
  + '"><path pathLength="1" d="M3 13c9-8 17-8 25 0s16 8 24 0 16-8 24 0 16 8 24 0 16-8 25-1"></path></svg></span> {{t.eT3}}</h2>\n        <p>{{t.eP}}</p></div>\n        <div class="ru" s'
  + 'tyle="--rd:.15s">\n          <sc-if value="{{notJoined}}" hint-placeholder-val="{{ true }}">\n            <div class="ef"><input type="email" name="email" autocomplete="email" aria'
  + '-label="{{t.eEm}}" placeholder="{{t.eEm}}"><button type="button" onclick="{{joinW}}">{{t.join}}<i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><pat'
  + 'h d="M5 11 11 5M6 5h5v5"></path></svg></i></button></div>\n            <p class="enote {{eErrC}}" role="status"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-wi'
  + 'dth="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5h11v7h-11zM2.5 4.5 8 9l5.5-4.5"></path></svg>{{eNote}}</p>\n          </sc-if>\n          <sc-if value="{{'
  + 'joined}}" hint-placeholder-val="{{ false }}">\n            <div class="eok" role="status"><b><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-li'
  + 'necap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"></path></svg></b><span><strong>{{t.eOk}}</strong><small>{{t.eOk2}}</small></span></div>\n          </sc-if>\n      '
  + '  </div>\n      </div>\n      <div class="ev ru" style="--rd:.3s" aria-hidden="true">\n        <div class="ac">\n          <div class="ac-h"><span><b>{{t.acT}}</b><small>{{t.acS}}<'
  + '/small></span><em>{{t.d24}}</em></div>\n          <div class="ag"><sc-for list="{{accs}}" as="a" hint-placeholder-count="12"><span class="{{a.c}}" style="--i:{{a.i}};{{a.st}}">{{a.'
  + 'tx}}<sc-if value="{{a.ch}}" hint-placeholder-val="{{ true }}"><i style="background:{{a.bg}}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-li'
  + 'necap="round" stroke-linejoin="round"><path d="{{a.ic}}"></path></svg></i></sc-if></span></sc-for></div>\n          <div class="ad"><small>{{t.acD}}</small><div><sc-for list="{{dev'
  + 's}}" as="d" hint-placeholder-count="3"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="{{d'
  + '.ic}}"></path></svg>{{d.n}}<u></u></span></sc-for></div></div>\n        </div>\n        <span class="dph"><span class="pg"></span><span class="pa"><i class="nt"></i><span class="pa'
  + '-h"><b></b><u></u></span><span class="pa-g"><sc-for list="{{mini}}" as="m" hint-placeholder-count="9"><i style="{{m.st}}"></i></sc-for></span><span class="pa-b"></span></span></spa'
  + 'n>\n        <span class="sk sk3"><b><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3'
  + ' 3 6-7"></path></svg></b>{{t.caught}}</span>\n        <span class="cur4"><svg viewBox="0 0 24 24"><path d="M4 3l15 8.5-6.4 1.7L9.8 20z" fill="#FFB42B" stroke="#fff" stroke-width="1'
  + '.6" stroke-linejoin="round"></path></svg><span>{{t.you}}</span></span>\n      </div>\n    </div>\n    <footer class="ftr">\n      <div class="ftr-top"><a class="logo" href="index.h'
  + 'tml" aria-label="{{t.brand}}"><img src="/mk-assets/logo-grad.svg" alt=""><span class="lw"><b>{{t.brand}}</b><small>{{t.tagline}}</small></span></a><nav class="ftr-nav" aria-label="'
  + '{{t.ftNav}}"><sc-for list="{{fc1}}" as="l" hint-placeholder-count="4"><a href="{{l.h}}">{{l.t}}</a></sc-for><sc-for list="{{fc2}}" as="l" hint-placeholder-count="3"><a href="{{l.h}'
  + '}">{{l.t}}</a></sc-for></nav><div class="lgw" role="group" aria-label="{{t.langL}}"><button type="button" class="lg {{lEn}}" aria-pressed="{{pEn}}" onclick="{{setEn}}">EN</button><'
  + 'button type="button" class="lg ar {{lAr}}" aria-pressed="{{pAr}}" onclick="{{setAr}}">ع</button></div></div>\n      <div class="ftr-bt"><small>{{t.copy}}</small><div class="ftr-r">'
  + '<a class="ftr-ml" href="mailto:support@tawaslo.com"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><pa'
  + 'th d="M2.5 4.5h11v7h-11zM2.5 4.5 8 9l5.5-4.5"></path></svg><span>support@tawaslo.com</span></a><a class="ftr-ig" href="https://www.instagram.com/tawaslo" target="_blank" rel="noope'
  + 'ner" aria-label="{{t.igL}}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3.5h8A4.5 4.5 0'
  + ' 0 1 20.5 8v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5zM12 8.6a3.4 3.4 0 1 1 0 6.8 3.4 3.4 0 0 1 0-6.8zM16.9 7.1v.01"></path></svg></a><nav class="ftr-lg"'
  + ' aria-label="{{t.fh3}}"><sc-for list="{{fc3}}" as="l" hint-placeholder-count="2"><a href="{{l.h}}">{{l.t}}</a></sc-for><button type="button" class="ftr-ck" onclick="{{openCk}}">{{t'
  + '.ckL}}</button></nav></div></div>\n    </footer>\n  </section>\n  <div class="ck" role="region" aria-labelledby="ck-t"><span class="ck-ic"><svg viewBox="0 0 24 24" fill="none" stro'
  + 'ke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 12.5A8.5 8.5 0 1 1 11.5 3.5a3 3 0 0 0 3.5 3.5 3 3 0 0 0 3.5 3.5 2.5 2.5 0 0 0 2 2'
  + 'zM8.5 10.5v.01M9.5 15.5v.01M14.5 14.5v.01M12 12v.01"></path></svg></span><div class="ck-b"><b id="ck-t">{{t.ckT}}</b><p>{{t.ckP}} <a href="privacy.html">{{t.ckMore}}</a></p><div cl'
  + 'ass="ck-a"><button type="button" class="ck-1" onclick="{{ckEss}}">{{t.ckE}}</button><button type="button" class="ck-2" onclick="{{ckAll}}">{{t.ckA}}</button></div></div></div>\n  <'
  + 'div class="wl" role="dialog" aria-modal="true" aria-labelledby="wl-t">\n    <div class="wl-bg" onclick="{{closeW}}"></div>\n    <div class="wl-c">\n      <span class="wl-x1" aria-h'
  + 'idden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"></p'
  + 'ath></svg></span><span class="wl-x2" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M32 4l5 17 15'
  + '-9-8 15 17 5-17 5 8 15-15-9-5 17-5-17-15 9 8-15-17-5 17-5-8-15 15 9z"></path></svg></span><span class="wl-x3" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path '
  + 'd="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"></path></svg></span>\n      <button class="wl-cl" type="button" ari'
  + 'a-label="{{t.wlClose}}" onclick="{{closeW}}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"></pat'
  + 'h></svg></button>\n      <div class="wl-a">\n        <h2 id="wl-t" class="wl-h">{{t.wlT1}} <span class="kw ksc">{{t.wlT2}}<svg viewBox="0 0 120 60" preserveAspectRatio="none" aria-'
  + 'hidden="true"><path pathLength="1" d="M8 34C6 14 40 5 66 6c30 1 50 10 48 26-2 18-38 24-62 22C26 52 4 46 9 28 12 18 30 10 52 8"></path></svg></span><i class="pd">.</i></h2>\n       '
  + ' <p class="wl-p0">{{t.wlP}}</p>\n        <div class="wl-ps" role="radiogroup" aria-label="{{t.wlKind}}"><label class="wl-p"><input type="radio" name="wlkind" value="agency"><span><'
  + 'i></i>{{t.wlK1}}</span></label><label class="wl-p"><input type="radio" name="wlkind" value="brand"><span><i></i>{{t.wlK2}}</span></label><label class="wl-p"><input type="radio" nam'
  + 'e="wlkind" value="freelancer"><span><i></i>{{t.wlK3}}</span></label></div>\n        <div class="wl-ef"><span class="wl-lead"><svg viewBox="0 0 16 16" fill="none" stroke="currentCol'
  + 'or" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5h11v7h-11zM2.5 4.5 8 9l5.5-4.5"></path></svg></span><input type="email" name="wlemail" autoco'
  + 'mplete="email" aria-label="{{t.eEm}}" placeholder="{{t.eEm}}"><button type="button" onclick="{{sendW}}"><span class="wl-bt"><span>{{t.join}}</span><span>{{t.wlSaving}}</span></span'
  + '><i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"></path></svg><em></em'
  + '></i></button></div>\n        <p class="wl-n"><span class="wl-n0"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejo'
  + 'in="round"><path d="M2.5 4.5h11v7h-11zM2.5 4.5 8 9l5.5-4.5"></path></svg>{{t.wlNote}}</span><span class="wl-n1"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-wi'
  + 'dth="1.9" stroke-linecap="round"><path d="M8 1.8a6.2 6.2 0 1 1 0 12.4A6.2 6.2 0 0 1 8 1.8zM8 4.8v3.8M8 11.1v.01"></path></svg>{{t.wlErr}}</span></p>\n        <p class="wl-more">{{t'
  + '.wlMore}} <a href="sign-up.html">{{t.wlFull}}<i><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d'
  + '="M4.5 11.5l7-7M5.5 4.5h6v6"></path></svg></i></a></p>\n      </div>\n      <div class="wl-ok" role="status" aria-live="polite">\n        <span class="wl-okb"><svg viewBox="0 0 16 '
  + '16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"></path></svg></span>\n        <h2 class="wl-h">{{'
  + 't.wlOkT}}<i class="pd">.</i></h2>\n        <p class="wl-p0">{{t.wlOk1}} <b class="wl-em"></b> {{t.wlOk2}}</p>\n        <button class="wl-done" type="button" onclick="{{closeW}}">{{'
  + 't.wlDone}}</button>\n      </div>\n    </div>\n  </div>\n</div>\n';

export const css = home.css
  + '.r1 .hero[data-bare]{min-height:0;padding-bottom:0}'
  + '.r1 .hero[data-bare]{margin-bottom:clamp(18px,4vh,40px)}';
export const state = home.state;
export const title = 'Pricing | Tawaslo';
export const description = 'Clear Tawaslo plans for independent businesses, growing teams, agencies and white-label studios. Every plan starts with a 30-day trial.';

export function makeVals(...args) {
  const vals = home.makeVals(...args);
  const nav = (vals.nav || []).map(
    (n) => Object.assign({}, n, { c: n.h === 'pricing.html' ? 'on' : '' }),
  );
  return Object.assign({}, vals, { nav });
}
export const effects = home.effects;
