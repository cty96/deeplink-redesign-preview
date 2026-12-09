(() => {
  'use strict';
  if (customElements.get('deeplink-header')) return;
  const currentHref=path=>{
    if(!path.startsWith('/'))return path;
    const url=new URL(path,location.origin);if(!/\/products\/[^/]+\.html$/.test(url.pathname))return path;
    url.searchParams.set('nav','20261118-nav-stable');return url.pathname+url.search+url.hash;
  };
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const github = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.5v-2c-3.2.7-3.8-1.4-3.8-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.5 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.1 1.2a10.6 10.6 0 0 1 5.7 0c2.2-1.5 3.1-1.2 3.1-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3 0 4.3-2.7 5.2-5.3 5.5.4.4.8 1.1.8 2.1v3.1c0 .3.2.6.8.5A11.1 11.1 0 0 0 12 .9Z"/></svg>';
  const css = `
    :host{display:block;position:sticky;top:0;z-index:999;width:100%;height:64px;font-family:var(--dl-font-sans,"PingFang SC","Microsoft YaHei",Arial,sans-serif);font-size:14px;--dl-menu-text:var(--dl-home-text-heading,#263951);--dl-menu-muted:var(--dl-home-text-body,#61738e);color:var(--dl-menu-text);background:rgba(255,255,255,.94);backdrop-filter:blur(16px);border-bottom:1px solid #eaf0f7;box-sizing:border-box}
    *{box-sizing:border-box}a{color:inherit;text-decoration:none}button,summary{font:inherit}button{cursor:pointer}.bar{height:64px;width:calc(100% - 96px);max-width:none;margin:auto;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:32px}.brand{display:flex;align-items:center;width:164px}.brand img{display:block;width:164px;height:36px;object-fit:contain}.navigation{display:flex;gap:36px;height:64px;align-items:center}.group{position:relative;height:64px}.group summary{list-style:none;display:flex;align-items:center;gap:7px;height:64px;cursor:pointer;white-space:nowrap;font-weight:500;color:var(--dl-home-text-body,#536174)}.group summary::-webkit-details-marker{display:none}.chevron{width:12px;height:12px;margin-left:1px;transition:transform .2s}.group[open] .chevron{transform:rotate(180deg)}.new{font:10px/16px Arial,sans-serif;color:var(--dl-home-text-brand,#315edc);background:#edf2ff;border-radius:4px;padding:0 4px}.dropdown{position:absolute;top:56px;left:50%;transform:translateX(-50%);min-width:256px;background:white;border:1px solid #e5ebf4;border-radius:14px;box-shadow:0 12px 36px #18345c14;padding:8px;z-index:20}.dropdown a{display:block;padding:12px 14px;font-size:14px;line-height:22px;white-space:nowrap;border-radius:8px}.dropdown a:hover,.dropdown a:focus-visible{background:#f1f5fc;color:var(--dl-home-text-brand,#315edc)}.actions{display:flex;align-items:center;justify-content:flex-end;gap:18px}.github{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:500}.signin{height:34px;padding:0 20px;border:0;border-radius:18px;background:var(--dl-text-brand,#0d53de);color:var(--dl-home-text-inverse,white);font-size:13px}.toggle{display:none;align-items:center;justify-content:center;width:36px;height:36px;background:none;border:0;color:var(--dl-home-text-heading,#263951)}.toggle svg{width:24px;height:24px}.group summary:focus-visible,a:focus-visible,button:focus-visible{outline:2px solid #8baaf0;outline-offset:4px}
    @media(max-width:1100px){.navigation{gap:22px}.bar{gap:20px;width:calc(100% - 40px)}.brand,.brand img{width:145px}}
    @media(max-width:900px){.bar{width:calc(100% - 40px);display:flex;justify-content:space-between;gap:12px}.brand,.brand img{width:126px;height:30px}.actions{gap:10px}.toggle{display:flex}.github span{display:none}.signin{padding:0 15px}.navigation{display:none;position:absolute;top:64px;left:0;right:0;height:auto;max-height:calc(100dvh - 64px);overflow:auto;background:white;padding:12px 20px 24px;border-bottom:1px solid #e5ebf4}.navigation.open{display:block}.group{height:auto}.group summary{height:52px;font-size:15px}.group summary .chevron{margin-left:auto}.dropdown{position:static;transform:none;min-width:0;border:0;border-radius:0;box-shadow:none;padding:0 0 8px 12px;background:#f8faff}.dropdown a{white-space:normal;padding:12px 14px}.new{font-size:10px}}

    .summary-link{display:inline-flex;align-items:center;gap:7px;color:inherit}.solutions-group summary{gap:7px}
    .product-mega{position:fixed;top:63px;left:50%;transform:translateX(-50%);width:min(1280px,calc(100vw - 48px));max-height:calc(100dvh - 88px);overflow:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;padding:16px;border-radius:0 0 18px 18px}
    .product-mega a{display:flex;flex-direction:column;white-space:normal;padding:18px 20px;background:#f8fafd;border:1px solid transparent;border-radius:12px;line-height:1.9}
    .product-mega a:hover{border-color:#c9daf5;background:#f0f5ff}.product-mega h3{font-size:14px;line-height:1.6;color:inherit;margin:0 0 12px;min-height:0;font-weight:600}
    .product-mega p{font-size:14px;line-height:1.85;color:var(--dl-menu-muted);margin:0;min-height:0}.product-mega ul{border-top:1px solid #e3eaf5;padding:20px 0 0 14px;margin:0 0 24px;color:var(--dl-home-text-muted,#7c8da4);font-size:12px;flex:1}.product-mega li{margin-bottom:10px}.menu-action{display:flex;align-items:center;justify-content:space-between;font-size:13px;color:var(--dl-home-text-brand,#285eac);margin-top:auto}.menu-action i{font-size:18px;font-style:normal}
    @media(max-width:1000px){.product-mega{grid-template-columns:repeat(2,minmax(0,1fr))}.product-mega h3,.product-mega p{min-height:0}}
    @media(max-width:900px){.product-mega{position:static;transform:none;width:100%;max-height:none;grid-template-columns:1fr;padding:0 0 12px;border:0;border-radius:0;overflow:visible}.product-mega a{padding:18px 20px;border-color:#e2eaf6}.product-mega h3{min-height:0;font-size:14px}.product-mega p{min-height:0;font-size:14px}.product-mega ul{margin-bottom:18px}}
  `;
  // User reference: larger desktop navigation, with mobile sizing retained.
  const referenceType = `<style>.group summary{font-size:18px}.new{font-size:11px;line-height:18px}.github{font-size:16px}.signin{font-size:14px}@media(max-width:900px){.group summary{font-size:16px}}</style>`;
  let navigationPromise;
  class DeepLinkHeader extends HTMLElement {
    constructor(){super();this.attachShadow({mode:'open'});this.handleOutside=e=>{if(!e.composedPath().includes(this))this.closeMenus();};this.handleScroll=()=>{if(this.shadowRoot.querySelector('details[open]'))this.closeMenus();};}
    connectedCallback(){
      const lang=this.getAttribute('language')==='EN'?'EN':'CN';
      this.shadowRoot.innerHTML=`<style>${css}</style>${referenceType}<div class="bar"><a class="brand" href="/deeplink-redesign-preview/home" aria-label="DeepLink 首页"><img src="/deeplink-redesign-preview/shared/deeplink-logo.svg" alt="DeepLink"></a><nav class="navigation" aria-label="主导航"></nav><div class="actions"><slot name="account"><a class="github" href="https://github.com/DeepLink-org" target="_blank" rel="noopener noreferrer">${github}<span>GitHub</span></a><button class="signin" type="button">${lang==='CN'?'登录':'Sign in'}</button></slot><button class="toggle" type="button" aria-label="打开导航菜单" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button></div></div>`;
      const root=this.shadowRoot;
      root.querySelector('.toggle').addEventListener('click',()=>{const open=root.querySelector('.navigation').classList.toggle('open');root.querySelector('.toggle').setAttribute('aria-expanded',String(open));});
      const signin=root.querySelector('.signin');if(signin)signin.addEventListener('click',()=>{window.location.href='/deeplink-redesign-preview/home?signin=1';});
      root.addEventListener('keydown',e=>{if(e.key==='Escape'){this.closeMenus();root.querySelector('.toggle').focus();}});
      document.addEventListener('click',this.handleOutside);document.addEventListener('scroll',this.handleScroll,true);
      navigationPromise=navigationPromise||fetch('/deeplink-redesign-preview/shared/site-navigation.json?v=20261118-whitepaper',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('Navigation unavailable');return r.json();}).then(groups=>{
        // Apply the same product order on every entry page, including older data exports.
        const order=['tools2','tools0','tools1','tools3'];
        return groups.map(group=>group.key==='tools'?{...group,children:[...group.children].sort((a,b)=>{
          const rank=item=>{const index=order.indexOf(item.key);return index<0?order.length:index;};
          return rank(a)-rank(b);
        })}:group);
      });
      navigationPromise.then(groups=>{
        if(!this.isConnected)return;
        root.querySelector('.navigation').innerHTML=groups.map(group=>`<details class="group ${group.key==='tools'?'products-group':group.key==='solutions'?'solutions-group':''}"><summary>${group.key==='solutions'?`<a class="summary-link" href="${escape(currentHref(group.path))}">${escape(group.name[lang])}${group.isNew?'<small class="new">New</small>':''}</a>`:`${escape(group.name[lang])}${group.isNew?'<small class="new">New</small>':''}`} <svg class="chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="m2 4 4 4 4-4"/></svg></summary><div class="dropdown ${group.key==='tools'?'product-mega':''}">${(group.key==='home'?[{name:{CN:'首页概览',EN:'Home'},path:'/deeplink-redesign-preview/home'}]:[]).concat(group.children).map(item=>`<a href="${escape(currentHref(item.path))}" ${item.path.startsWith('https://')?'target="_blank" rel="noopener noreferrer"':''}>${item.summary?`<h3>${escape(lang==='CN'?item.menuName:item.name[lang])}</h3><p class="product-menu-description">${escape(item.summary)}</p>`:escape(item.name[lang])}</a>`).join('')}</div></details>`).join('');
        root.querySelectorAll('details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)root.querySelectorAll('details').forEach(other=>{if(other!==detail)other.open=false;});}));
        root.querySelectorAll('.dropdown a').forEach(link=>link.addEventListener('click',()=>this.closeMenus()));
        const solutionsGroup=root.querySelector('.solutions-group');
        if(solutionsGroup){
          solutionsGroup.querySelector('.summary-link').addEventListener('click',event=>event.stopPropagation());
          solutionsGroup.addEventListener('pointerenter',()=>{
            if(matchMedia('(hover:hover) and (width > 900px)').matches){
              root.querySelectorAll('details').forEach(other=>{if(other!==solutionsGroup)other.open=false;});
              solutionsGroup.open=true;
            }
          });
          solutionsGroup.addEventListener('pointerleave',()=>{
            if(matchMedia('(hover:hover) and (width > 900px)').matches)solutionsGroup.open=false;
          });
        }

      }).catch(()=>{navigationPromise=null;root.querySelector('.navigation').innerHTML='<a href="/deeplink-redesign-preview/home">首页</a>';});
    }
    closeMenus(){this.shadowRoot.querySelectorAll('details').forEach(d=>{d.open=false;});const nav=this.shadowRoot.querySelector('.navigation');if(nav)nav.classList.remove('open');const toggle=this.shadowRoot.querySelector('.toggle');if(toggle)toggle.setAttribute('aria-expanded','false');}
    disconnectedCallback(){document.removeEventListener('click',this.handleOutside);document.removeEventListener('scroll',this.handleScroll,true);}
  }
  customElements.define('deeplink-header',DeepLinkHeader);
})();
