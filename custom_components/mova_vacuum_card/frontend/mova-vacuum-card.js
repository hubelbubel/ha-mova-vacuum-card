function t(t,e,n,i){var s,r=arguments.length,a=r<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,n):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,n,i);else for(var o=t.length-1;o>=0;o--)(s=t[o])&&(a=(r<3?s(a):r>3?s(e,n,a):s(e,n))||a);return r>3&&a&&Object.defineProperty(e,n,a),a}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,n=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let r=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(n&&void 0===t){const n=void 0!==e&&1===e.length;n&&(t=s.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&s.set(e,t))}return t}toString(){return this.cssText}};const a=(t,...e)=>{const n=1===t.length?t[0]:e.reduce((e,n,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+t[i+1],t[0]);return new r(n,t,i)},o=n?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const n of t.cssRules)e+=n.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:u,getPrototypeOf:p}=Object,_=globalThis,m=_.trustedTypes,g=m?m.emptyScript:"",f=_.reactiveElementPolyfillSupport,v=(t,e)=>t,b={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let n=t;switch(e){case Boolean:n=null!==t;break;case Number:n=null===t?null:Number(t);break;case Object:case Array:try{n=JSON.parse(t)}catch(t){n=null}}return n}},y=(t,e)=>!c(t,e),$={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),_.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(t,n,e);void 0!==i&&l(this.prototype,t,i)}}static getPropertyDescriptor(t,e,n){const{get:i,set:s}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const r=i?.call(this);s?.call(this,e),this.requestUpdate(t,r,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...h(t),...u(t)];for(const n of e)this.createProperty(n,t[n])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const n=this._$Eu(t,e);void 0!==n&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const n=new Set(t.flat(1/0).reverse());for(const t of n)e.unshift(o(t))}else void 0!==t&&e.push(o(t));return e}static _$Eu(t,e){const n=e.attribute;return!1===n?void 0:"string"==typeof n?n:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(n)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const n of i){const i=document.createElement("style"),s=e.litNonce;void 0!==s&&i.setAttribute("nonce",s),i.textContent=n.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){const n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(void 0!==i&&!0===n.reflect){const s=(void 0!==n.converter?.toAttribute?n.converter:b).toAttribute(e,n.type);this._$Em=t,null==s?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(t,e){const n=this.constructor,i=n._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=n.getPropertyOptions(i),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=i;const r=s.fromAttribute(e,t.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(t,e,n,i=!1,s){if(void 0!==t){const r=this.constructor;if(!1===i&&(s=this[t]),n??=r.getPropertyOptions(t),!((n.hasChanged??y)(s,e)||n.useDefault&&n.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,n))))return;this.C(t,e,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:i,wrapped:s},r){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==s||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,n]of t){const{wrapped:t}=n,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,n,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[v("elementProperties")]=new Map,x[v("finalized")]=new Map,f?.({ReactiveElement:x}),(_.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,k=t=>t,z=w.trustedTypes,A=z?z.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+M,R=`<${E}>`,C=document,P=()=>C.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,T=Array.isArray,D="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,W=/-->/g,U=/>/g,L=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,I=/"/g,H=/^(?:script|style|textarea|title)$/i,F=t=>(e,...n)=>({_$litType$:t,strings:e,values:n}),V=F(1),B=F(2),q=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),G=new WeakMap,Z=C.createTreeWalker(C,129);function J(t,e){if(!T(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const Y=(t,e)=>{const n=t.length-1,i=[];let s,r=2===e?"<svg>":3===e?"<math>":"",a=N;for(let e=0;e<n;e++){const n=t[e];let o,c,l=-1,d=0;for(;d<n.length&&(a.lastIndex=d,c=a.exec(n),null!==c);)d=a.lastIndex,a===N?"!--"===c[1]?a=W:void 0!==c[1]?a=U:void 0!==c[2]?(H.test(c[2])&&(s=RegExp("</"+c[2],"g")),a=L):void 0!==c[3]&&(a=L):a===L?">"===c[0]?(a=s??N,l=-1):void 0===c[1]?l=-2:(l=a.lastIndex-c[2].length,o=c[1],a=void 0===c[3]?L:'"'===c[3]?I:j):a===I||a===j?a=L:a===W||a===U?a=N:(a=L,s=void 0);const h=a===L&&t[e+1].startsWith("/>")?" ":"";r+=a===N?n+R:l>=0?(i.push(o),n.slice(0,l)+S+n.slice(l)+M+h):n+M+(-2===l?e:h)}return[J(t,r+(t[n]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class Q{constructor({strings:t,_$litType$:e},n){let i;this.parts=[];let s=0,r=0;const a=t.length-1,o=this.parts,[c,l]=Y(t,e);if(this.el=Q.createElement(c,n),Z.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=Z.nextNode())&&o.length<a;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(S)){const e=l[r++],n=i.getAttribute(t).split(M),a=/([.?@])?(.*)/.exec(e);o.push({type:1,index:s,name:a[2],strings:n,ctor:"."===a[1]?it:"?"===a[1]?st:"@"===a[1]?rt:nt}),i.removeAttribute(t)}else t.startsWith(M)&&(o.push({type:6,index:s}),i.removeAttribute(t));if(H.test(i.tagName)){const t=i.textContent.split(M),e=t.length-1;if(e>0){i.textContent=z?z.emptyScript:"";for(let n=0;n<e;n++)i.append(t[n],P()),Z.nextNode(),o.push({type:2,index:++s});i.append(t[e],P())}}}else if(8===i.nodeType)if(i.data===E)o.push({type:2,index:s});else{let t=-1;for(;-1!==(t=i.data.indexOf(M,t+1));)o.push({type:7,index:s}),t+=M.length-1}s++}}static createElement(t,e){const n=C.createElement("template");return n.innerHTML=t,n}}function X(t,e,n=t,i){if(e===q)return e;let s=void 0!==i?n._$Co?.[i]:n._$Cl;const r=O(e)?void 0:e._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),void 0===r?s=void 0:(s=new r(t),s._$AT(t,n,i)),void 0!==i?(n._$Co??=[])[i]=s:n._$Cl=s),void 0!==s&&(e=X(t,s._$AS(t,e.values),s,i)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:n}=this._$AD,i=(t?.creationScope??C).importNode(e,!0);Z.currentNode=i;let s=Z.nextNode(),r=0,a=0,o=n[0];for(;void 0!==o;){if(r===o.index){let e;2===o.type?e=new et(s,s.nextSibling,this,t):1===o.type?e=new o.ctor(s,o.name,o.strings,this,t):6===o.type&&(e=new at(s,this,t)),this._$AV.push(e),o=n[++a]}r!==o?.index&&(s=Z.nextNode(),r++)}return Z.currentNode=C,i}p(t){let e=0;for(const n of this._$AV)void 0!==n&&(void 0!==n.strings?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,i){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=X(this,t,e),O(t)?t===K||null==t||""===t?(this._$AH!==K&&this._$AR(),this._$AH=K):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>T(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==K&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(C.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:n}=t,i="number"==typeof n?this._$AC(t):(void 0===n.el&&(n.el=Q.createElement(J(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new tt(i,this),n=t.u(this.options);t.p(e),this.T(n),this._$AH=t}}_$AC(t){let e=G.get(t.strings);return void 0===e&&G.set(t.strings,e=new Q(t)),e}k(t){T(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let n,i=0;for(const s of t)i===e.length?e.push(n=new et(this.O(P()),this.O(P()),this,this.options)):n=e[i],n._$AI(s),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class nt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,i,s){this.type=1,this._$AH=K,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=s,n.length>2||""!==n[0]||""!==n[1]?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=K}_$AI(t,e=this,n,i){const s=this.strings;let r=!1;if(void 0===s)t=X(this,t,e,0),r=!O(t)||t!==this._$AH&&t!==q,r&&(this._$AH=t);else{const i=t;let a,o;for(t=s[0],a=0;a<s.length-1;a++)o=X(this,i[n+a],e,a),o===q&&(o=this._$AH[a]),r||=!O(o)||o!==this._$AH[a],o===K?t=K:t!==K&&(t+=(o??"")+s[a+1]),this._$AH[a]=o}r&&!i&&this.j(t)}j(t){t===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends nt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===K?void 0:t}}class st extends nt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==K)}}class rt extends nt{constructor(t,e,n,i,s){super(t,e,n,i,s),this.type=5}_$AI(t,e=this){if((t=X(this,t,e,0)??K)===q)return;const n=this._$AH,i=t===K&&n!==K||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,s=t!==K&&(n===K||i);i&&this.element.removeEventListener(this.name,this,n),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){X(this,t)}}const ot=w.litHtmlPolyfillSupport;ot?.(Q,et),(w.litHtmlVersions??=[]).push("3.3.3");const ct=globalThis;class lt extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,n)=>{const i=n?.renderBefore??e;let s=i._$litPart$;if(void 0===s){const t=n?.renderBefore??null;i._$litPart$=s=new et(e.insertBefore(P(),t),t,void 0,n??{})}return s._$AI(t),s})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}lt._$litElement$=!0,lt.finalized=!0,ct.litElementHydrateSupport?.({LitElement:lt});const dt=ct.litElementPolyfillSupport;dt?.({LitElement:lt}),(ct.litElementVersions??=[]).push("4.2.2");const ht={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:y},ut=(t=ht,e,n)=>{const{kind:i,metadata:s}=n;let r=globalThis.litPropertyMetadata.get(s);if(void 0===r&&globalThis.litPropertyMetadata.set(s,r=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),r.set(n.name,t),"accessor"===i){const{name:i}=n;return{set(n){const s=e.get.call(this);e.set.call(this,n),this.requestUpdate(i,s,t,!0,n)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=n;return function(n){const s=this[i];e.call(this,n),this.requestUpdate(i,s,t,!0,n)}}throw Error("Unsupported decorator location: "+i)};function pt(t){return(e,n)=>"object"==typeof n?ut(t,e,n):((t,e,n)=>{const i=e.hasOwnProperty(n);return e.constructor.createProperty(n,t),i?Object.getOwnPropertyDescriptor(e,n):void 0})(t,e,n)}function _t(t){return pt({...t,state:!0,attribute:!1})}function mt(t,e){return(e,n,i)=>((t,e,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,n),n))(e,n,{get(){return(e=>e.renderRoot?.querySelector(t)??null)(this)}})}const gt=new Set(["cleaning"]);function ft(t){return Math.min(3,Math.max(1,Math.round(t)||1))}const vt=t=>Math.max(-32767,Math.min(32767,Math.round(t)));function bt(t){return{x:vt(t.x),y:vt(t.y)}}function yt(t){let[e,n]=t[0]<=t[2]?[t[0],t[2]]:[t[2],t[0]],[i,s]=t[1]<=t[3]?[t[1],t[3]]:[t[3],t[1]];const r=(t,e)=>{if(e-t>100)return[t,e];const n=(t+e)/2;return[n-100,n+100]};return[e,n]=r(e,n),[i,s]=r(i,s),[vt(e),vt(i),vt(n),vt(s)]}const $t=(t,e,n)=>({domain:"vacuum",service:"send_command",data:{entity_id:t,command:e,params:n}});function xt(t,e){return t.includes(e)?t.filter(t=>t!==e):[...t,e]}function wt(t){return Array.isArray(t)?t.filter(t=>"number"==typeof t):[]}const kt=new Set(["unavailable","unknown"]);function zt(t,e){if(!e)return;const n=t.states[e]?.state;return void 0===n||kt.has(n)?void 0:n}function At(t,e){const n=zt(t,e);if(void 0===n)return;const i=Number(n);return Number.isFinite(i)?i:void 0}const St={de:{entity_missing:"Entität {entity} nicht gefunden.",no_entity:"Bitte in der Konfiguration einen Sauger angeben (entity: vacuum.…).",entities_found:"{found} von {total} Entitäten gefunden",entities_missing:"Fehlt",required_missing:"Wichtige Entitäten fehlen. Läuft das Add-on mit discovery_set: all?",no_map:"Noch keine Karte. Sie erscheint, sobald der Roboter seine gespeicherte Karte hochgeladen hat.",battery:"Akku",scope_all:"Ganze Wohnung",scope_rooms:"Räume",rooms_hint:"Räume auf der Karte oder hier antippen",mode:"Modus",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius wählt Saugkraft und Wasser selbst.",customized_active:"Raumweise Einstellungen sind an: Jeder Raum reinigt mit eigenem Modus, eigener Saugkraft und eigenem Wasser.",suction:"Saugkraft",water:"Wasser",repeats:"Durchgänge",max:"Max",clean_all:"Alles reinigen",clean_rooms:"{count} Räume reinigen",clean_room:"1 Raum reinigen",pause:"Pause",resume:"Fortsetzen",stop:"Stopp",dock:"Zur Station",locate:"Finden",skip:"Bereich überspringen",clear_warning:"Bestätigen",progress:"Fortschritt",now_in:"Gerade in {room}",locked:"Während der Reinigung gesperrt",failed:"Befehl fehlgeschlagen: {error}",problem:"Problem",statistics:"Statistik",stat_count:"Reinigungen",stat_area:"Fläche gesamt",stat_time:"Zeit gesamt",stat_since:"Erste Reinigung",avg_area:"Ø Fläche",avg_time:"Ø Dauer",avg_note:"Mittel aus {count} vollständigen Reinigungen",chart_title:"Gereinigte Fläche der letzten {count} Reinigungen (m²)",chart_hint:"Balken antippen für Details",aborted_legend:"Schraffiert: abgebrochen",recent:"Letzte Reinigungen",aborted:"Abgebrochen",finished:"Fertig",blocked_one:"1 Raum nicht erreicht",blocked_many:"{count} Räume nicht erreicht",no_history:"Noch keine Reinigungen gespeichert.",target_rooms:"Räume",target_zones:"Zone",target_point:"Punkt",zone_hint:"Rechteck auf der Karte aufziehen oder antippen",zones_clear:"Zonen löschen",point_hint:"Punkt auf der Karte antippen",clean_zones:"{count} Zonen reinigen",clean_zone:"1 Zone reinigen",clean_spot:"Hier reinigen",goto:"Hinfahren",need_zone:"Erst eine Zone aufziehen",need_point:"Erst einen Punkt wählen",maintenance:"Wartung",station:"Station",close:"Schließen",reset:"Zurücksetzen",reset_confirm:"Wirklich?",hours_left:"noch {hours} h",due:"Fällig",soon:"Bald fällig",resets_disabled:"Einige Knöpfe zum Zurücksetzen sind in Home Assistant deaktiviert. Am Gerät unter „Entitäten“ aktivieren.",open_device:"Gerät öffnen",wash:"Mopps waschen",dry:"Mopps trocknen",empty:"Absaugen",drying_now:"Trocknet, noch {minutes} min",auto_empty_mode:"Automatisch absaugen",drying_time:"Trockenzeit",washing_mode:"Mopp-Wäsche",water_temperature:"Wassertemperatur",detergent_a:"Reinigungsmittel zugeben",clean_water_tank_status:"Frischwasser",dirty_water_tank_status:"Schmutzwasser",dust_bag_status:"Staubbeutel",detergent_status:"Reinigungsmittel",mop_pad:"Mopps",self_wash_base_status:"Station",auto_empty_status:"Absaugstation",editor_entity:"Sauger (vom Add-on MOVA Local)",editor_name:"Name (optional)",credit:"Daten und Steuerung kommen vom Add-on",group_basis:"Grundfunktionen",group_reinigung:"Reinigung",group_karte:"Karte",group_station:"Station",group_wartung:"Wartung",group_statistik:"Statistik",group_komfort:"Komfort"},en:{entity_missing:"Entity {entity} not found.",no_entity:"Please set a vacuum in the configuration (entity: vacuum.…).",entities_found:"{found} of {total} entities found",entities_missing:"Missing",required_missing:"Important entities are missing. Does the add-on run with discovery_set: all?",no_map:"No map yet. It appears once the robot has uploaded its saved map.",battery:"Battery",scope_all:"Whole home",scope_rooms:"Rooms",rooms_hint:"Tap rooms on the map or here",mode:"Mode",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius picks suction and water itself.",customized_active:"Customized cleaning is on: each room uses its own mode, suction and water.",suction:"Suction",water:"Water",repeats:"Passes",max:"Max",clean_all:"Clean everything",clean_rooms:"Clean {count} rooms",clean_room:"Clean 1 room",pause:"Pause",resume:"Resume",stop:"Stop",dock:"Dock",locate:"Locate",skip:"Skip area",clear_warning:"Dismiss",progress:"Progress",now_in:"Now in {room}",locked:"Locked while cleaning",failed:"Command failed: {error}",problem:"Problem",statistics:"Statistics",stat_count:"Cleanings",stat_area:"Total area",stat_time:"Total time",stat_since:"First cleaning",avg_area:"Avg. area",avg_time:"Avg. duration",avg_note:"Average of {count} complete cleanings",chart_title:"Area cleaned in the last {count} cleanings (m²)",chart_hint:"Tap a bar for details",aborted_legend:"Hatched: aborted",recent:"Recent cleanings",aborted:"Aborted",finished:"Done",blocked_one:"1 room not reached",blocked_many:"{count} rooms not reached",no_history:"No cleanings stored yet.",target_rooms:"Rooms",target_zones:"Zone",target_point:"Point",zone_hint:"Drag a rectangle on the map or tap it",zones_clear:"Clear zones",point_hint:"Tap a point on the map",clean_zones:"Clean {count} zones",clean_zone:"Clean 1 zone",clean_spot:"Clean here",goto:"Go there",need_zone:"Draw a zone first",need_point:"Pick a point first",maintenance:"Maintenance",station:"Station",close:"Close",reset:"Reset",reset_confirm:"Sure?",hours_left:"{hours} h left",due:"Due",soon:"Due soon",resets_disabled:"Some reset buttons are disabled in Home Assistant. Enable them on the device under “Entities”.",open_device:"Open device",wash:"Wash mops",dry:"Dry mops",empty:"Empty bin",drying_now:"Drying, {minutes} min left",auto_empty_mode:"Auto empty",drying_time:"Drying time",washing_mode:"Mop washing",water_temperature:"Water temperature",detergent_a:"Add detergent",clean_water_tank_status:"Clean water",dirty_water_tank_status:"Dirty water",dust_bag_status:"Dust bag",detergent_status:"Detergent",mop_pad:"Mops",self_wash_base_status:"Station",auto_empty_status:"Auto empty",editor_entity:"Vacuum (from the MOVA Local add-on)",editor_name:"Name (optional)",credit:"Data and control come from the add-on",group_basis:"Basics",group_reinigung:"Cleaning",group_karte:"Map",group_station:"Station",group_wartung:"Maintenance",group_statistik:"Statistics",group_komfort:"Comfort"}},Mt={de:{unknown:"Unbekannt",idle:"Bereit",paused:"Pausiert",error:"Fehler",sweeping:"Saugt",mopping:"Wischt",sweeping_and_mopping:"Saugt und wischt",returning:"Fährt zur Station",returning_to_wash:"Fährt zum Mopp-Waschen",returning_install_mop:"Holt die Mopps",returning_remove_mop:"Legt die Mopps ab",returning_auto_empty:"Fährt zum Absaugen",returning_to_drain:"Fährt zum Entleeren",charging:"Lädt",charging_completed:"Geladen",smart_charging:"Lädt (intelligent)",intelligent_recharging:"Lädt nach",drying:"Trocknet die Mopps",washing:"Wäscht die Mopps",washing_paused:"Mopp-Waschen pausiert",auto_emptying:"Saugt den Staubbehälter ab",emptying:"Leert",building:"Erstellt die Karte",upgrading:"Aktualisiert",station_reset:"Station wird zurückgesetzt",water_check:"Prüft das Wasser",clean_add_water:"Füllt Wasser nach",clean_summon:"Saugt (gerufen)",remote_control:"Fernsteuerung",second_cleaning:"Nachwischen",spot_cleaning:"Spot-Reinigung",waiting_for_task:"Wartet auf Auftrag",station_cleaning:"Reinigt die Station",draining:"Entleert",auto_water_draining:"Entleert Wasser",dust_bag_drying:"Trocknet den Staubbeutel",dust_bag_drying_paused:"Staubbeutel-Trocknung pausiert",heading_to_extra_cleaning:"Fährt zur Zusatzreinigung",extra_cleaning:"Zusatzreinigung",shortcut:"Kurzbefehl",initial_deep_cleaning:"Erste Tiefenreinigung",initial_deep_cleaning_paused:"Tiefenreinigung pausiert",sanitizing:"Desinfiziert",sanitizing_with_dry:"Desinfiziert und trocknet",changing_mop:"Wechselt die Mopps",changing_mop_paused:"Mopp-Wechsel pausiert",installing_mop:"Setzt die Mopps ein",uninstalling_mop:"Legt die Mopps ab",entering_dock:"Fährt in die Station",leaving_dock:"Verlässt die Station",clean_water_tank_not_installed:"Frischwassertank fehlt",clean_water_tank_low_water:"Frischwasser fast leer",dirty_water_tank_not_installed_or_full:"Schmutzwassertank voll oder nicht eingesetzt",detergent_low_detergent:"Reinigungsmittel fast leer",dust_bag_not_installed:"Staubbeutel fehlt",dust_bag_check:"Staubbeutel prüfen",low_water:"Wenig Wasser"},en:{idle:"Ready",returning:"Returning to dock",charging_completed:"Charged",auto_emptying:"Emptying dust bin",washing:"Washing mops",drying:"Drying mops"}},Et={de:{sweeping:"Saugen",mopping:"Wischen",sweeping_and_mopping:"Saugen & Wischen",mopping_after_sweeping:"Erst saugen, dann wischen",quiet:"Leise",standard:"Standard",strong:"Stark",turbo:"Turbo",slightly_dry:"Leicht feucht",moist:"Feucht",wet:"Nass",off:"Aus",routine_cleaning:"Routine",deep_cleaning:"Gründlich",intelligent:"Intelligent",low_frequency:"Seltener",high_frequency:"Häufiger",light:"Leicht",deep:"Gründlich",ultra_washing:"Intensiv",normal:"Normal",mild:"Lauwarm",warm:"Warm",hot:"Heiß"},en:{sweeping:"Vacuum",mopping:"Mop",sweeping_and_mopping:"Vacuum & mop",mopping_after_sweeping:"Vacuum, then mop",quiet:"Quiet",standard:"Standard",strong:"Strong",turbo:"Turbo",slightly_dry:"Slightly damp",moist:"Damp",wet:"Wet",off:"Off",routine_cleaning:"Routine",deep_cleaning:"Deep",intelligent:"Smart",low_frequency:"Less often",high_frequency:"More often",light:"Light",deep:"Deep",ultra_washing:"Intense",normal:"Normal",mild:"Mild",warm:"Warm",hot:"Hot"}};function Rt(t,e){return Et[Tt(t)][e]??Nt(e)}const Ct={de:{main_brush:"Hauptbürste",side_brush:"Seitenbürste",filter:"Filter",sensor:"Sensoren",wheel:"Räder",mop_pad:"Mopp-Pads",silver_ion:"Silberionen",tank_filter:"Tankfilter",squeegee:"Abzieher",detergent:"Reinigungsmittel",dirty_water_channel:"Schmutzwasserkanal",deodorizer:"Geruchsfilter",water_outlet_filter:"Wasserauslassfilter",onboard_dirty_water_tank:"Schmutzwassertank im Roboter",fluffing_roller:"Flusenwalze",roller_mop_filter:"Rollenmopp-Filter",track_cleaning:"Schienen reinigen",washboard_cleaning:"Waschbrett reinigen",filter_cleaning:"Filter reinigen",antiscalant:"Entkalker"},en:{main_brush:"Main brush",side_brush:"Side brush",filter:"Filter",sensor:"Sensors",wheel:"Wheels",mop_pad:"Mop pads",silver_ion:"Silver ion",tank_filter:"Tank filter",squeegee:"Squeegee",detergent:"Detergent",dirty_water_channel:"Dirty water channel",deodorizer:"Deodorizer",water_outlet_filter:"Water outlet filter",onboard_dirty_water_tank:"Onboard dirty water tank",fluffing_roller:"Fluffing roller",roller_mop_filter:"Roller mop filter",track_cleaning:"Track cleaning",washboard_cleaning:"Washboard cleaning",filter_cleaning:"Filter cleaning",antiscalant:"Antiscalant"}};const Pt={de:{cleaning:"Ganze Wohnung",room_cleaning:"Räume",zone_cleaning:"Zone",spot_cleaning:"Punkt",fast_mapping:"Kartierung",default_mode:"Standard",customized_cleaning:"Raumweise",cleangenius:"CleanGenius",water_stain_cleaning:"Wasserflecken",other:"Sonstiges"},en:{cleaning:"Whole home",room_cleaning:"Rooms",zone_cleaning:"Zone",spot_cleaning:"Spot",default_mode:"Standard",customized_cleaning:"Per room"}};const Ot={de:{installed:"Eingesetzt",not_installed:"Nicht eingesetzt",low_water:"Wenig Wasser",not_installed_or_full:"Voll oder nicht eingesetzt",check:"Prüfen",disabled:"Aus",low_detergent:"Fast leer",mop_installed:"Eingesetzt",in_station:"In der Station",idle:"Bereit",washing:"Wäscht",drying:"Trocknet",returning:"Fährt zurück",paused:"Pausiert",clean_add_water:"Füllt Wasser nach",returning_to_drain:"Fährt zum Entleeren",returning_for_dry_mop:"Fährt zum Trocknen",active:"Läuft",not_performed:"Nicht ausgeführt"},en:{installed:"Installed",not_installed:"Not installed",not_installed_or_full:"Full or not installed",low_detergent:"Almost empty",in_station:"In the station",idle:"Ready",active:"Running"}};function Tt(t){return(t?.locale?.language??t?.language??"de").startsWith("de")?"de":"en"}function Dt(t,e,n={}){let i=St[Tt(t)][e]??St.de[e];for(const[t,e]of Object.entries(n))i=i.replace(`{${t}}`,String(e));return i}function Nt(t){const e=t.replace(/_/g," ");return e.charAt(0).toUpperCase()+e.slice(1)}function Wt(t,e){return Mt[Tt(t)][e]??Nt(e)}const Ut={basis:{state:["sensor","state"],task_status:["sensor","task_status"],battery_level:["sensor","battery_level"],charging_status:["sensor","charging_status"],error:["sensor","error"],problem:["binary_sensor","problem"],clear_warning:["button","clear_warning"]},reinigung:{cleaning_mode:["select","cleaning_mode"],suction_level:["select","suction_level"],max_suction_power:["switch","max_suction_power"],mop_pad_humidity:["select","mop_pad_humidity"],wetness_level:["number","wetness_level"],cleangenius:["select","cleangenius"],cleangenius_mode:["select","cleangenius_mode"],cleaning_route:["select","cleaning_route"],mop_temperature:["select","mop_temperature"],cleaning_progress:["sensor","cleaning_progress"],cleaning_time:["sensor","cleaning_time"],cleaned_area:["sensor","cleaned_area"],current_room:["sensor","current_room"],skip_current_area:["button","skip_current_area"],mop_again_dirty_areas:["button","mop_again_dirty_areas"],customized_cleaning:["switch","customized_cleaning"],shortcuts:["sensor","shortcuts"]},karte:{map:["camera","map"]},station:{self_wash_base_status:["sensor","self_wash_base_status"],clean_water_tank_status:["sensor","clean_water_tank_status"],dirty_water_tank_status:["sensor","dirty_water_tank_status"],dust_bag_status:["sensor","dust_bag_status"],detergent_status:["sensor","detergent_status"],auto_empty_status:["sensor","auto_empty_status"],drying_progress:["sensor","drying_progress"],drying_left:["sensor","drying_left"],mop_pad:["sensor","mop_pad"],self_clean:["button","self_clean"],manual_drying:["button","manual_drying"],start_auto_empty:["button","start_auto_empty"],auto_empty_mode:["select","auto_empty_mode"],drying_time:["select","drying_time"],washing_mode:["select","washing_mode"],water_temperature:["select","water_temperature"],detergent_a:["switch","detergent_a"]},wartung:{main_brush_left:["sensor","main_brush_left"],main_brush_time_left:["sensor","main_brush_time_left"],side_brush_left:["sensor","side_brush_left"],side_brush_time_left:["sensor","side_brush_time_left"],filter_left:["sensor","filter_left"],filter_time_left:["sensor","filter_time_left"],sensor_dirty_left:["sensor","sensor_dirty_left"],sensor_dirty_time_left:["sensor","sensor_dirty_time_left"],wheel_dirty_left:["sensor","wheel_dirty_left"],wheel_dirty_time_left:["sensor","wheel_dirty_time_left"],antiscalant:["sensor","antiscalant"],maintenance:["binary_sensor","maintenance"],reset_main_brush:["button","reset_main_brush"],reset_side_brush:["button","reset_side_brush"],reset_filter:["button","reset_filter"],reset_sensor:["button","reset_sensor"],reset_wheel:["button","reset_wheel"],reset_antiscalant:["button","reset_antiscalant"]},statistik:{cleaning_count:["sensor","cleaning_count"],total_cleaned_area:["sensor","total_cleaned_area"],total_cleaning_time:["sensor","total_cleaning_time"],first_cleaning_date:["sensor","first_cleaning_date"],cleaning_history:["sensor","cleaning_history"]},komfort:{dnd:["switch","dnd"],volume:["number","volume"],child_lock:["switch","child_lock"],schedules:["sensor","schedules"]}},Lt=["state","battery_level","cleaning_mode","map"];function jt(t){return t.slice(t.indexOf(".")+1)}function It(t,e,n,i){const s=`${n}.${e.prefix}_${i}`;return s in t.states?s:function(t,e){const n=t.entities?.[e]?.device_id;return n?Object.values(t.entities??{}).filter(t=>t.device_id===n).map(t=>t.entity_id):[]}(t,e.vacuum).find(e=>e.startsWith(`${n}.`)&&e.endsWith(`_${i}`)&&e in t.states)}function Ht(t){return Object.keys(t.states).filter(t=>t.startsWith("vacuum.")).sort((e,n)=>Number(`camera.${jt(n)}_map`in t.states)-Number(`camera.${jt(e)}_map`in t.states))}const Ft=[["main_brush","main_brush_left","main_brush_time_left","reset_main_brush"],["side_brush","side_brush_left","side_brush_time_left","reset_side_brush"],["filter","filter_left","filter_time_left","reset_filter"],["sensor","sensor_dirty_left","sensor_dirty_time_left","reset_sensor"],["wheel","wheel_dirty_left","wheel_dirty_time_left","reset_wheel"],["mop_pad","mop_pad_left","mop_pad_time_left","reset_mop_pad"],["silver_ion","silver_ion_left","silver_ion_time_left","reset_silver_ion"],["tank_filter","tank_filter_left","tank_filter_time_left","reset_tank_filter"],["squeegee","squeegee_left","squeegee_time_left","reset_squeegee"],["detergent","detergent_left","detergent_time_left","reset_detergent"],["dirty_water_channel","dirty_water_channel_dirty_left","dirty_water_channel_dirty_time_left","reset_dirty_water_channel"],["deodorizer","deodorizer_left","deodorizer_time_left","reset_deodorizer"],["water_outlet_filter","water_outlet_filter_dirty_left","water_outlet_filter_dirty_time_left","reset_water_outlet_filter"],["onboard_dirty_water_tank","onboard_dirty_water_tank_left","onboard_dirty_water_tank_time_left","reset_onboard_dirty_water_tank"],["fluffing_roller","fluffing_roller_dirty_left","fluffing_roller_dirty_time_left","reset_fluffing_roller"],["roller_mop_filter","roller_mop_filter_dirty_left","roller_mop_filter_dirty_time_left","reset_roller_mop_filter"],["track_cleaning","track_cleaning_left","track_cleaning_time_left","reset_track_cleaning"],["washboard_cleaning","washboard_cleaning_left","washboard_cleaning_time_left","reset_washboard_cleaning"],["filter_cleaning","filter_cleaning_left","filter_cleaning_time_left","reset_filter_cleaning"],["antiscalant","antiscalant","","reset_antiscalant"]];function Vt(t){return void 0===t?"ok":t<=5?"due":t<=20?"soon":"ok"}function Bt(t,e){const n=[];for(const[i,s,r,a]of Ft){const o=It(t,e,"sensor",s);if(!o)continue;const c=At(t,o);n.push({part:i,percent:c,hours:r?At(t,It(t,e,"sensor",r)):void 0,level:Vt(c),reset:It(t,e,"button",a)})}return n}const qt=new Set(["not_installed","low_water","not_installed_or_full","check","low_detergent","no_water_left","no_water_left_after_clean","no_water_for_clean","tank_not_installed"]),Kt=["clean_water_tank_status","dirty_water_tank_status","dust_bag_status","detergent_status","mop_pad","self_wash_base_status","auto_empty_status"];function Gt(t){return void 0!==t&&qt.has(t)}function Zt(t){return"string"==typeof t&&t?t.trim().toLowerCase().replace(/\s+/g,"_"):void 0}function Jt(t){if("number"==typeof t)return Number.isFinite(t)?t:0;const e=parseFloat(String(t??""));return Number.isFinite(e)?e:0}function Yt(t){const e=Math.max(0,Math.round(t));if(e<60)return`${e} min`;return`${Math.floor(e/60).toLocaleString("de-DE")} h ${String(e%60).padStart(2,"0")} min`}function Qt(t,e,n){return V`<div class="dlg-head">
    <ha-icon icon=${e}></ha-icon>
    <h2>${Dt(t.hass,n)}</h2>
    <button class="icon small" aria-label=${Dt(t.hass,"close")} title=${Dt(t.hass,"close")} @click=${t.close}>
      <ha-icon icon="mdi:close"></ha-icon>
    </button>
  </div>`}function Xt(t,e){const{hass:n}=t,i=t.confirm===e.part,s=e.percent??0;return V`<div class="part ${e.level}" data-part=${e.part}>
    <div class="part-line">
      <span class="part-name">${function(t,e){return Ct[Tt(t)][e]??Nt(e)}(n,e.part)}</span>
      ${"ok"!==e.level?V`<span class="tag ${e.level}">${Dt(n,e.level)}</span>`:K}
      <span class="part-value">${void 0===e.percent?"–":`${e.percent} %`}</span>
    </div>
    <div class="meter"><div style="width: ${Math.min(100,Math.max(0,s))}%"></div></div>
    <div class="part-line small">
      <span>${void 0!==e.hours?Dt(n,"hours_left",{hours:e.hours}):""}</span>
      ${e.reset?V`<button
            class="text ${i?"danger":""}"
            @click=${()=>{i?(t.press(e.reset),t.setConfirm(void 0)):t.setConfirm(e.part)}}
          >
            <ha-icon icon="mdi:restore"></ha-icon>${Dt(n,i?"reset_confirm":"reset")}
          </button>`:K}
    </div>
  </div>`}function te(t,e,n){const i=t.robot.ids[e],s=i?t.hass.states[i]:void 0;if(!s)return K;const r=s.attributes.options??[],a=kt.has(s.state);return V`<div class="row">
    <div class="row-title">${Dt(t.hass,n)}</div>
    <div class="segmented ${r.length>4?"wrap":""} ${a?"locked":""}" data-key=${e}>
      ${r.map(e=>V`<button
          class=${s.state===e?"on":""}
          aria-pressed=${s.state===e}
          ?disabled=${a}
          @click=${()=>t.select(i,e)}
        >
          ${Rt(t.hass,e)}
        </button>`)}
    </div>
  </div>`}function ee(t,e,n,i){const s=t.robot.ids[e];if(!s)return K;const r=void 0!==zt(t.hass,s)||"unknown"===t.hass.states[s]?.state;return V`<button class="pill" ?disabled=${!r} @click=${()=>t.press(s)}>
    <ha-icon icon=${n}></ha-icon><span>${Dt(t.hass,i)}</span>
  </button>`}function ne(t){const{hass:e,robot:n}=t,i=zt(e,n.ids.self_wash_base_status),s=At(e,n.ids.drying_left),r=At(e,n.ids.drying_progress),a=n.ids.detergent_a,o=a?e.states[a]:void 0;return V`${Qt(t,"mdi:washing-machine","station")}
    <div class="dlg-body">
      <div class="status-grid">
        ${Kt.map(t=>{const i=zt(e,n.ids[t]);return void 0===i?K:V`<div class="status-item ${Gt(i)?"warn":""}" data-status=${t}>
            <span class="status-name">${Dt(e,t)}</span>
            <span class="status-value">${function(t,e){return Ot[Tt(t)][e]??Nt(e)}(e,i)}</span>
          </div>`})}
      </div>
      ${"drying"===i&&void 0!==s?V`<div class="drying">
            <span>${Dt(e,"drying_now",{minutes:s})}</span>
            <div class="meter"><div style="width: ${Math.min(100,r??0)}%"></div></div>
          </div>`:K}
      <div class="pills">
        ${ee(t,"self_clean","mdi:water-sync","wash")}
        ${ee(t,"manual_drying","mdi:weather-windy","dry")}
        ${ee(t,"start_auto_empty","mdi:delete-restore","empty")}
      </div>
      ${te(t,"auto_empty_mode","auto_empty_mode")} ${te(t,"washing_mode","washing_mode")}
      ${te(t,"water_temperature","water_temperature")} ${te(t,"drying_time","drying_time")}
      ${o?V`<div class="row">
            <div class="row-title">${Dt(e,"detergent_a")}</div>
            <div class="segmented" data-key="detergent_a">
              ${["off","on"].map(n=>V`<button
                  class=${o.state===n?"on":""}
                  aria-pressed=${o.state===n}
                  ?disabled=${kt.has(o.state)}
                  @click=${()=>t.toggle(a,"on"===n)}
                >
                  ${Rt(e,n)}
                </button>`)}
            </div>
          </div>`:K}
    </div>`}function ie(t,e,n=!0){const i=new Date(1e3*e),s="de"===Tt(t)?"de-DE":"en-GB",r=i.toLocaleDateString(s,{weekday:"short",day:"2-digit",month:"2-digit"});return n?`${r}, ${i.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"})}`:r}function se(t,e,n){return V`<div class="tile" data-stat=${n}>
    <span class="tile-value">${e}</span>
    <span class="tile-label">${t}</span>
  </div>`}function re(t,e){const n=[e.status,e.method&&"default_mode"!==e.method?e.method:void 0].filter(t=>Boolean(t)).map(e=>function(t,e){return Pt[Tt(t)][e]??Nt(e)}(t,e));return[`${e.area} m²`,Yt(e.minutes),...n].join(" · ")}function ae(t,e){const{hass:n}=t,i=320,s=150,r=30,a=12,o=116,c=function(t){if(t<=0)return 10;const e=Math.pow(10,Math.floor(Math.log10(t)));for(const n of[1,2,2.5,5,10])if(t<=n*e)return n*e;return 10*e}(Math.max(...e.map(t=>t.area))),l=286/e.length,d=Math.min(18,Math.max(4,l-2)),h=t=>128-t/c*o,u=t.selectedRun;return V`<figure class="chart">
    <figcaption>${Dt(n,"chart_title",{count:e.length})}</figcaption>
    <svg viewBox="0 0 ${i} ${s}" role="img" aria-label=${Dt(n,"chart_title",{count:e.length})}>
      <defs>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" class="hatch-bg"></rect>
          <line x1="0" y1="0" x2="0" y2="5" class="hatch-line"></line>
        </pattern>
      </defs>
      ${[0,c/2,c].map(t=>B`<line class="grid" x1=${r} x2=${316} y1=${h(t)} y2=${h(t)}></line>
          <text class="axis" x=${24} y=${h(t)}>${t.toLocaleString("de-DE")}</text>`)}
      ${e.map((e,i)=>{const s=r+i*l+(l-d)/2,h=Math.max(1,e.area/c*o),p=128-h,_=Math.min(4,d/2,h),m=`M ${s} 128 V ${p+_} Q ${s} ${p} ${s+_} ${p} H ${s+d-_} Q ${s+d} ${p} ${s+d} ${p+_} V 128 Z`,g=void 0!==u&&u!==i;return B`<g class="bar ${!1===e.completed?"aborted":""} ${g?"dim":""}" data-run=${i}>
      <path d=${m}></path>
      ${u===i?B`<text class="value" x=${s+d/2} y=${p-4}>${e.area}</text>`:K}
      <rect class="hit" x=${r+i*l} y=${a} width=${l} height=${138}
        @click=${()=>t.selectRun(u===i?void 0:i)}>
        <title>${ie(n,e.start)}: ${re(n,e)}</title>
      </rect>
    </g>`})}
      <text class="axis date" x=${r} y=${144}>${ie(n,e[0].start,!1)}</text>
      <text class="axis date end" x=${316} y=${144}>${ie(n,e[e.length-1].start,!1)}</text>
    </svg>
    <div class="chart-foot">
      ${void 0!==u&&e[u]?V`<span class="chart-detail"><b>${ie(n,e[u].start)}</b> · ${re(n,e[u])}</span>`:V`<span>${Dt(n,"chart_hint")}</span>`}
      ${e.some(t=>!1===t.completed)?V`<span class="legend"><i class="swatch aborted"></i>${Dt(n,"aborted_legend")}</span>`:K}
    </div>
  </figure>`}function oe(t){const{hass:e,robot:n}=t,i=n.ids.cleaning_history,s=function(t){const e=[];for(const n of Object.values(t??{})){if(!n||"object"!=typeof n||Array.isArray(n))continue;const t=n,i=Jt(t.timestamp);i<=0||e.push({start:i,minutes:Jt(t.cleaning_time),area:Jt(t.cleaned_area),status:Zt(t.status),method:Zt(t.cleanup_method),completed:"boolean"==typeof t.completed?t.completed:void 0,blocked:t.blocked_rooms&&"object"==typeof t.blocked_rooms?Object.keys(t.blocked_rooms).length:0})}return e.sort((t,e)=>t.start-e.start)}(i?e.states[i]?.attributes:void 0),r=function(t){const e=t.filter(t=>!1!==t.completed);if(!e.length)return{count:0};const n=t=>e.reduce((e,n)=>e+t(n),0);return{area:Math.round(n(t=>t.area)/e.length),minutes:Math.round(n(t=>t.minutes)/e.length),count:e.length}}(s),a=At(e,n.ids.cleaning_count),o=At(e,n.ids.total_cleaned_area),c=At(e,n.ids.total_cleaning_time),l=zt(e,n.ids.first_cleaning_date),d=l&&!Number.isNaN(Date.parse(l))?Date.parse(l)/1e3:void 0,h="de"===Tt(e)?"de-DE":"en-GB";return V`${Qt(t,"mdi:chart-bar","statistics")}
    <div class="dlg-body">
      <div class="tiles">
        ${void 0!==a?se(Dt(e,"stat_count"),a.toLocaleString(h),"count"):K}
        ${void 0!==o?se(Dt(e,"stat_area"),`${o.toLocaleString(h)} m²`,"area"):K}
        ${void 0!==c?se(Dt(e,"stat_time"),Yt(c),"time"):K}
        ${void 0!==d?se(Dt(e,"stat_since"),new Date(1e3*d).toLocaleDateString(h),"since"):K}
        ${void 0!==r.area?se(Dt(e,"avg_area"),`${r.area} m²`,"avg_area"):K}
        ${void 0!==r.minutes?se(Dt(e,"avg_time"),Yt(r.minutes),"avg_time"):K}
      </div>
      ${r.count?V`<div class="small-note">${Dt(e,"avg_note",{count:r.count})}</div>`:K}
      ${s.length?ae(t,s):V`<div class="small-note">${Dt(e,"no_history")}</div>`}
      ${s.length?V`<h3>${Dt(e,"recent")}</h3>
            <div class="runs">
              ${[...s].reverse().map(n=>{const i=s.indexOf(n);return V`<button
                  class="run ${t.selectedRun===i?"on":""}"
                  @click=${()=>t.selectRun(t.selectedRun===i?void 0:i)}
                >
                  <ha-icon
                    class=${!1===n.completed?"warn":"ok"}
                    icon=${!1===n.completed?"mdi:alert-circle-outline":"mdi:check-circle-outline"}
                    title=${Dt(e,!1===n.completed?"aborted":"finished")}
                  ></ha-icon>
                  <span class="run-main">
                    <span class="run-when">${ie(e,n.start)}</span>
                    <span class="run-what">
                      ${re(e,n)}${!1===n.completed?` · ${Dt(e,"aborted")}`:""}
                      ${n.blocked?V` · ${1===n.blocked?Dt(e,"blocked_one"):Dt(e,"blocked_many",{count:n.blocked})}`:K}
                    </span>
                  </span>
                </button>`})}
            </div>`:K}
    </div>`}const ce=a`
  dialog {
    width: min(440px, calc(100vw - 24px));
    max-height: calc(100vh - 48px);
    padding: 0;
    border: none;
    border-radius: var(--ha-dialog-border-radius, 24px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
    overflow: auto;
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.45);
  }
  .dlg-head {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 16px 12px 8px 20px;
    background: var(--card-background-color, #fff);
  }
  .dlg-head h2 {
    flex: 1;
    margin: 0;
    font-size: 1.2rem;
    font-weight: 600;
  }
  .dlg-head > ha-icon {
    --mdc-icon-size: 22px;
    color: var(--mvc-accent);
  }
  button.icon.small {
    width: 36px;
    height: 36px;
    background: none;
  }
  .dlg-body {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 4px 20px 20px;
  }
  .part {
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--mvc-surface);
    --mvc-level: var(--success-color, #43a047);
  }
  .part.soon {
    --mvc-level: var(--warning-color, #ffa000);
  }
  .part.due {
    --mvc-level: var(--error-color, #db4437);
  }
  .part-line {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .part-line.small {
    justify-content: space-between;
    min-height: 28px;
    margin-top: 4px;
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }
  .part-name {
    flex: 1;
    font-weight: 500;
  }
  .part-value {
    font-weight: 600;
  }
  .tag {
    padding: 1px 8px;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--mvc-level);
    background: color-mix(in srgb, var(--mvc-level) 15%, transparent);
  }
  .meter {
    height: 6px;
    margin-top: 6px;
    border-radius: 3px;
    background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    overflow: hidden;
  }
  .meter div {
    height: 100%;
    border-radius: 3px;
    background: var(--mvc-level, var(--mvc-accent));
  }
  button.text.danger {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
  }
  .dlg-note {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 10px 12px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--mvc-accent) 10%, transparent);
    font-size: 0.85rem;
  }
  .dlg-note span {
    flex: 1 1 200px;
  }
  .dlg-note ha-icon {
    color: var(--mvc-accent);
  }
  .status-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 8px;
  }
  .status-item {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 8px 12px;
    border-radius: 12px;
    background: var(--mvc-surface);
  }
  .status-item.warn {
    background: color-mix(in srgb, var(--warning-color, #ffa000) 16%, transparent);
  }
  .status-name {
    font-size: 0.78rem;
    color: var(--secondary-text-color);
  }
  .status-value {
    font-weight: 600;
  }
  .status-item.warn .status-value {
    color: var(--warning-color, #ffa000);
  }
  .drying {
    font-size: 0.9rem;
  }
  .pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  button.pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--mvc-accent) 14%, transparent);
    color: var(--mvc-accent);
    font-weight: 600;
    font-size: 0.875rem;
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
  }
  .tile {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--mvc-surface);
  }
  .tile-value {
    font-size: 1.25rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .tile-label,
  .small-note {
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  .small-note {
    margin-top: -4px;
  }
  .chart {
    margin: 0;
  }
  .chart figcaption {
    font-size: 0.85rem;
    font-weight: 500;
    margin-bottom: 6px;
  }
  .chart svg {
    width: 100%;
    height: auto;
    display: block;
  }
  .chart .grid {
    stroke: var(--divider-color, rgba(127, 127, 127, 0.25));
    stroke-width: 1;
  }
  .chart text {
    font-size: 9px;
    fill: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .chart text.axis {
    text-anchor: end;
    dominant-baseline: central;
  }
  .chart text.date {
    text-anchor: start;
    dominant-baseline: auto;
  }
  .chart text.date.end {
    text-anchor: end;
  }
  .chart .bar path {
    fill: var(--mvc-accent);
  }
  .chart .bar.aborted path {
    fill: url(#hatch);
    stroke: var(--mvc-accent);
    stroke-width: 1;
  }
  .chart .hatch-bg {
    fill: color-mix(in srgb, var(--mvc-accent) 15%, transparent);
  }
  .chart .hatch-line {
    stroke: var(--mvc-accent);
    stroke-width: 2;
  }
  .chart .bar.dim path {
    opacity: 0.35;
  }
  .chart .bar text.value {
    text-anchor: middle;
    font-weight: 600;
    fill: var(--primary-text-color);
  }
  .chart .hit {
    fill: transparent;
    cursor: pointer;
  }
  .chart-foot {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 4px 12px;
    margin-top: 6px;
    min-height: 1.3em;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  .chart-detail {
    color: var(--primary-text-color);
  }
  .legend {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .swatch.aborted {
    width: 12px;
    height: 12px;
    border-radius: 3px;
    border: 1px solid var(--mvc-accent);
    background: repeating-linear-gradient(
      45deg,
      var(--mvc-accent) 0 2px,
      color-mix(in srgb, var(--mvc-accent) 15%, transparent) 2px 5px
    );
  }
  .dlg-body h3 {
    margin: 4px 0 -4px;
    font-size: 0.95rem;
    font-weight: 600;
  }
  .runs {
    display: flex;
    flex-direction: column;
  }
  button.run {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 4px;
    text-align: left;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
  }
  button.run.on {
    background: color-mix(in srgb, var(--mvc-accent) 10%, transparent);
  }
  button.run ha-icon {
    --mdc-icon-size: 20px;
    margin-top: 1px;
  }
  button.run ha-icon.ok {
    color: var(--success-color, #43a047);
  }
  button.run ha-icon.warn {
    color: var(--warning-color, #ffa000);
  }
  .run-main {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .run-when {
    font-weight: 500;
  }
  .run-what {
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }
  .segmented.wrap {
    flex-wrap: wrap;
  }
  .segmented.wrap button {
    flex: 1 1 30%;
  }
`,le=[{name:"entity",required:!0,selector:{entity:{domain:"vacuum"}}},{name:"name",selector:{text:{}}}],de={entity:"editor_entity",name:"editor_name"};class he extends lt{setConfig(t){this._config=t}render(){return this.hass&&this._config?V`<ha-form
      .hass=${this.hass}
      .data=${this._config}
      .schema=${le}
      .computeLabel=${t=>Dt(this.hass,de[t.name])}
      @value-changed=${this._changed}
    ></ha-form>
    <p class="credit">
      ${Dt(this.hass,"credit")}
      <a href="https://github.com/JustAnotherPU/mova-local-ha" target="_blank" rel="noreferrer">MOVA Local</a>
      (JustAnotherPU)
    </p>`:V``}_changed(t){const e={...t.detail.value};e.name||delete e.name,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}}function ue(t,e){const n=t=>t[0][0]*(t[1][1]*t[2][2]-t[1][2]*t[2][1])-t[0][1]*(t[1][0]*t[2][2]-t[1][2]*t[2][0])+t[0][2]*(t[1][0]*t[2][1]-t[1][1]*t[2][0]),i=n(t);if(Math.abs(i)<1e-12)return;const s=n=>t.map((t,i)=>t.map((t,s)=>s===n?e[i]:t));return[n(s(0))/i,n(s(1))/i,n(s(2))/i]}function pe(t,e=!1){if(!t||t.length<3)return;const[n,i,s]=t.map(t=>e?{from:t.map,to:t.vacuum}:{from:t.vacuum,to:t.map}),r=[n,i,s].map(t=>[t.from.x,t.from.y,1]),a=ue(r,[n.to.x,i.to.x,s.to.x]),o=ue(r,[n.to.y,i.to.y,s.to.y]);return a&&o?{a:a[0],b:a[1],c:a[2],d:o[0],e:o[1],f:o[2]}:void 0}function _e(t,e){return{x:t.a*e.x+t.b*e.y+t.c,y:t.d*e.x+t.e*e.y+t.f}}he.styles=a`
    .credit {
      margin: 16px 0 0;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .credit a {
      color: var(--primary-color);
    }
  `,t([pt({attribute:!1})],he.prototype,"hass",void 0),t([_t()],he.prototype,"_config",void 0);const me=(t,e)=>t[e]<<16|t[e+1]<<8|t[e+2],ge=(t,e)=>Math.max(t[e],t[e+1],t[e+2])-Math.min(t[e],t[e+1],t[e+2])<25;function fe(t,e,n,i,s){const r=new Int16Array(e*n).fill(-1),a=i.map(i=>{const r=_e(s,{x:i.x,y:i.y}),a=_e(s,{x:i.x0,y:i.y0}),o=_e(s,{x:i.x1,y:i.y1});return{colour:ve(t,e,n,r),box:{x0:Math.min(a.x,o.x),y0:Math.min(a.y,o.y),x1:Math.max(a.x,o.x),y1:Math.max(a.y,o.y)},label:r}}),o=new Map;a.forEach((t,e)=>{t.colour<0||o.set(t.colour,[...o.get(t.colour)??[],e])});for(let i=0;i<n;i++)for(let n=0;n<e;n++){const s=i*e+n,c=4*s;if(t[c+3]<200)continue;if(ge(t,c)){r[s]=t[c]<160?-2:-3;continue}const l=o.get(me(t,c));if(!l){r[s]=-3;continue}if(1===l.length){r[s]=l[0];continue}const d=l.filter(t=>{const e=a[t].box;return n>=e.x0-1&&n<=e.x1+1&&i>=e.y0-1&&i<=e.y1+1}),h=d.length?d:l;let u=h[0],p=1/0;for(const t of h){const e=(a[t].label.x-n)**2+(a[t].label.y-i)**2;e<p&&([u,p]=[t,e])}r[s]=u}return r}function ve(t,e,n,i){const s=Math.round(i.x),r=Math.round(i.y);for(let i=0;i<=12;i++)for(let a=-i;a<=i;a++)for(let o=-i;o<=i;o++){if(Math.max(Math.abs(o),Math.abs(a))!==i)continue;const c=s+o,l=r+a;if(c<0||l<0||c>=e||l>=n)continue;const d=4*(l*e+c);if(t[d+3]>=200&&!ge(t,d))return me(t,d)}return-1}function be(t,e){const n=t.trim(),i=/^#([0-9a-f]{6})$/i.exec(n);if(i){const t=parseInt(i[1],16);return[t>>16&255,t>>8&255,255&t]}const s=/^#([0-9a-f]{3})$/i.exec(n);if(s)return[...s[1]].map(t=>parseInt(t+t,16));const r=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(n);return r?[Number(r[1]),Number(r[2]),Number(r[3])]:e}function ye(t,e,n){return[0,1,2].map(i=>Math.round(t[i]*(1-n)+e[i]*n))}class $e{constructor(){this.width=0,this.height=0,this._key=""}load(t,e,n,i,s){if(e===this._key)return;this._key=e;const r=new Image;r.onload=()=>{if(e===this._key){this.width=r.naturalWidth,this.height=r.naturalHeight,this.image=r,this.classes=void 0;try{const t=document.createElement("canvas");t.width=this.width,t.height=this.height;const e=t.getContext("2d",{willReadFrequently:!0});e.drawImage(r,0,0);const s=e.getImageData(0,0,this.width,this.height).data;this.classes=fe(s,this.width,this.height,n,i)}catch{}s()}},r.onerror=()=>{e===this._key&&(this._key="")},r.src=t}get ready(){return this.width>0}draw(t,e){if(!this.ready)return;t.width!==this.width&&(t.width=this.width),t.height!==this.height&&(t.height=this.height);const n=t.getContext("2d");if(!n)return;if(!this.classes)return n.clearRect(0,0,this.width,this.height),void(this.image&&n.drawImage(this.image,0,0));const i=n.createImageData(this.width,this.height);!function(t,e,n){const i=new Map;for(let s=0;s<t.length;s++){const r=t[s],a=4*s;if(-1===r){e[a+3]=0;continue}let o;-2===r?o=n.wall:-3===r?o=n.floor:(o=i.get(r)??n.room(r),i.set(r,o)),e[a]=o[0],e[a+1]=o[1],e[a+2]=o[2],e[a+3]=255}}(this.classes,i.data,e),n.putImageData(i,0,0)}roomAt(t,e){if(!this.classes)return-1;const n=Math.round(t),i=Math.round(e);if(n<0||i<0||n>=this.width||i>=this.height)return-1;for(let t=0;t<=3;t++)for(let e=-t;e<=t;e++)for(let s=-t;s<=t;s++){const t=n+s,r=i+e;if(t<0||r<0||t>=this.width||r>=this.height)continue;const a=this.classes[r*this.width+t];if(a>=0)return a}return-1}}const xe="0.4.0b1",we={rooms:["#dfe7f2","#e3eedf","#f0e6da","#e8e0f0"],wall:"#9aa3ad",floor:"#eceff2"},ke={rooms:["#3a4555","#3a4a3e","#4c4236","#463e50"],wall:"#6b737d",floor:"#2d3238"},ze=[67,160,71],Ae={sweeping:"mdi:robot-vacuum",mopping:"mdi:water",sweeping_and_mopping:"mdi:robot-vacuum-variant",mopping_after_sweeping:"mdi:debug-step-over"},Se={rooms:"mdi:floor-plan",zones:"mdi:selection-drag",point:"mdi:map-marker-radius-outline"};class Me extends lt{constructor(){super(...arguments),this._selected=[],this._repeats=1,this._mapVersion=0,this._target="rooms",this._zones=[],this._robotKey="",this._painter=new $e,this._paintedKey=""}static getConfigElement(){return document.createElement("mova-vacuum-card-editor")}static getStubConfig(t){return{entity:Ht(t)[0]??""}}setConfig(t){if(!t||"string"!=typeof t.entity||!t.entity.startsWith("vacuum."))throw new Error("entity: vacuum.… fehlt / missing");t.entity!==this._config?.entity&&(this._selected=[],this._zones=[],this._point=void 0),this._config=t,this._robotKey=""}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_resolved(t){const e=`${this._config.entity}|${Object.keys(t.states).length}|${Object.keys(t.entities??{}).length}`;return this._robot&&e===this._robotKey||(this._robot=function(t,e){const n={vacuum:e,prefix:jt(e)},i={},s=[];for(const e of Object.values(Ut))for(const[r,[a,o]]of Object.entries(e)){const e=It(t,n,a,o);e?i[r]=e:s.push(r)}return{...n,ids:i,missing:s}}(t,this._config.entity),this._robotKey=e),this._robot}_id(t){return this._robot?.ids[t]}_state(t){return this.hass?zt(this.hass,this._id(t)):void 0}async _call(t,e,n){try{await this.hass.callService(t,e,n)}catch(t){const e=t?.message??String(t);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:Dt(this.hass,"failed",{error:e})},bubbles:!0,composed:!0}))}}_select(t,e){const n=this._id(t);n&&this._call("select","select_option",{entity_id:n,option:e})}_press(t){const e=this._id(t);e&&this._call("button","press",{entity_id:e})}_pressId(t){this._call("button","press",{entity_id:t})}_vacuum(t){this._call("vacuum",t,{entity_id:this._config.entity})}_primary(t){const e=function(t,e){switch(e.kind){case"pause":return{domain:"vacuum",service:"pause",data:{entity_id:t}};case"resume":case"clean_all":return{domain:"vacuum",service:"start",data:{entity_id:t}};case"clean_rooms":return $t(t,"clean_segment",{segments:e.segments,repeats:e.repeats});case"clean_zones":return $t(t,"clean_zone",{zones:e.zones,repeats:e.repeats});case"clean_spot":return $t(t,"clean_spot",{points:[[e.x,e.y]],repeats:e.repeats});case"goto":return $t(t,"goto",{x:e.x,y:e.y});case"none":return}}(this._config.entity,t);e&&this._call(e.domain,e.service,e.data)}_suction(t){const e=this._id("max_suction_power");"max"!==t?(e&&"on"===this._state("max_suction_power")&&this._call("switch","turn_off",{entity_id:e}),this._select("suction_level",t)):e&&this._call("switch","turn_on",{entity_id:e})}render(){const t=this.hass,e=this._config;if(!t||!e)return K;const n=t.states[e.entity];if(!n)return V`<ha-card><div class="warning">${Dt(t,"entity_missing",{entity:e.entity})}</div></ha-card>`;const i=this._resolved(t),s=this._mapInfo(t,i);return V`<ha-card>
      ${this._header(t,i)} ${this._problem(t)} ${this._map(t,s)} ${this._rooms(t,s)}
      ${this._progress(t,n.state)} ${this._controls(t)} ${this._actions(t,n.state)}
      ${this._coverage(t,i)} ${this._dialogs(t,i)}
    </ha-card>`}_header(t,e){const n=t.states[e.vacuum],i=this._config.name??n.attributes.friendly_name??e.prefix,s=zt(t,e.ids.state),r=At(t,e.ids.battery_level),a="charging"===s||"smart_charging"===s,o=function(t){switch(t){case"cleaning":case"returning":return"active";case"docked":return"ok";case"paused":return"warn";case"error":return"error";default:return"idle"}}(n.state),c=void 0===r?"mdi:battery-unknown":`mdi:battery${a?"-charging":""}${r>=95?"":`-${Math.max(10,10*Math.round(r/10))}`}`;return V`<div class="header">
      <div class="title">
        <div class="name">${i}</div>
        <div class="status">
          <span class="dot ${o}"></span>
          <span class="state-text">${Wt(t,s??n.state)}</span>
          ${void 0===r?K:V`<span class="battery" title=${Dt(t,"battery")}>
                <ha-icon .icon=${c}></ha-icon>${r} %
              </span>`}
        </div>
      </div>
      ${this._headerTools(t,e)}
    </div>`}_headerTools(t,e){const n=Bt(t,e),i=function(t){return t.some(t=>"due"===t.level)?"due":t.some(t=>"soon"===t.level)?"soon":"ok"}(n),s=e.ids.self_wash_base_status||e.ids.dust_bag_status||e.ids.clean_water_tank_status,r=!!s&&function(t,e){return Kt.some(n=>Gt(zt(t,e.ids[n])))}(t,e);return V`<div class="tools">
      ${n.length?V`<button
            class="tool"
            data-dialog="maintenance"
            title=${Dt(t,"maintenance")}
            aria-label=${Dt(t,"maintenance")}
            @click=${()=>this._open("maintenance")}
          >
            <ha-icon icon="mdi:wrench-outline"></ha-icon>
            ${"ok"!==i?V`<span class="badge ${i}"></span>`:K}
          </button>`:K}
      ${s?V`<button
            class="tool"
            data-dialog="station"
            title=${Dt(t,"station")}
            aria-label=${Dt(t,"station")}
            @click=${()=>this._open("station")}
          >
            <ha-icon icon="mdi:washing-machine"></ha-icon>
            ${r?V`<span class="badge soon"></span>`:K}
          </button>`:K}
      ${e.ids.cleaning_count||e.ids.cleaning_history?V`<button
            class="tool"
            data-dialog="statistics"
            title=${Dt(t,"statistics")}
            aria-label=${Dt(t,"statistics")}
            @click=${()=>this._open("statistics")}
          >
            <ha-icon icon="mdi:chart-bar"></ha-icon>
          </button>`:K}
    </div>`}_open(t){this._confirmReset=void 0,this._selectedRun=void 0,this._dialog=t}_dialogs(t,e){const n={hass:t,robot:e,close:()=>this._dialog=void 0,press:t=>this._pressId(t),select:(t,e)=>{this._call("select","select_option",{entity_id:t,option:e})},toggle:(t,e)=>{this._call("switch",e?"turn_on":"turn_off",{entity_id:t})},confirm:this._confirmReset,setConfirm:t=>this._confirmReset=t,openDevice:()=>this._openDevice(),selectedRun:this._selectedRun,selectRun:t=>this._selectedRun=t};return V`<dialog @close=${()=>this._dialog=void 0} @click=${this._backdrop}>
      ${"maintenance"===this._dialog?function(t){const e=Bt(t.hass,t.robot),n={due:0,soon:1,ok:2},i=[...e].sort((t,e)=>n[t.level]-n[e.level]||(t.percent??100)-(e.percent??100)),s=e.some(t=>!t.reset);return V`${Qt(t,"mdi:wrench-outline","maintenance")}
    <div class="dlg-body">
      ${i.map(e=>Xt(t,e))}
      ${s?V`<div class="dlg-note">
            <ha-icon icon="mdi:information-outline"></ha-icon>
            <span>${Dt(t.hass,"resets_disabled")}</span>
            <button class="text" @click=${t.openDevice}>${Dt(t.hass,"open_device")}</button>
          </div>`:K}
    </div>`}(n):K}
      ${"station"===this._dialog?ne(n):K}
      ${"statistics"===this._dialog?oe(n):K}
    </dialog>`}_backdrop(t){const e=t.currentTarget,n=e.getBoundingClientRect();t.clientX>=n.left&&t.clientX<=n.right&&t.clientY>=n.top&&t.clientY<=n.bottom||t.target!==e||(this._dialog=void 0)}_openDevice(){const t=this.hass?.entities?.[this._config.entity]?.device_id;t&&(this._dialog=void 0,history.pushState(null,"",`/config/devices/device/${t}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}_problem(t){const e=this._state("error"),n=this._id("problem"),i=n?t.states[n]:void 0,s=void 0!==e&&"no_error"!==e&&"none"!==e;if(!s&&"on"!==i?.state)return K;const r=i?.attributes.code??i?.attributes.type,a=s?Wt(t,e):r?Wt(t,r):Dt(t,"problem"),o=this._id("clear_warning");return V`<div class="problem" role="alert">
      <ha-icon icon="mdi:alert-circle"></ha-icon>
      <span>${a}</span>
      ${o&&void 0!==zt(t,o)?V`<button class="text" @click=${()=>this._press("clear_warning")}>${Dt(t,"clear_warning")}</button>`:K}
    </div>`}_mapInfo(t,e){const n=e.ids.map?t.states[e.ids.map]:void 0,i=n?.attributes.entity_picture;if(!n||!i||kt.has(n.state))return;const s=n.attributes,r=pe(s.calibration_points),a=pe(s.calibration_points,!0);if(!r||!a)return;const o=Object.values(s.rooms??{}),c=`${s.map_id??""}|${s.updated_at??""}`,l=`${i}${i.includes("?")?"&":"?"}v=${encodeURIComponent(c)}`,d=`${e.ids.map}|${c}|${JSON.stringify(o.map(t=>[t.room_id,t.x,t.y]))}`;return{rooms:o,toImage:r,toMm:a,src:l,key:d,attrs:s}}_map(t,e){if(!e)return V`<div class="map empty">${Dt(t,"no_map")}</div>`;this._followMap(e),this._painter.load(e.src,e.key,e.rooms,e.toImage,()=>{this._paintedKey="",this._mapVersion++});const n=this._painter,i=n.ready?`${n.width} / ${n.height}`:"4 / 3";return V`<div class="map" style="aspect-ratio: ${i}">
      <canvas></canvas>
      ${n.ready?this._overlay(e):K}
    </div>
    ${this._taskRunning()?K:this._mapTools(t)}`}_followMap(t){const e=String(t.attrs.map_id??"");void 0!==this._mapId&&e!==this._mapId&&(this._selected=[],this._zones=[],this._point=void 0),this._mapId=e}_mapTools(t){return V`<div class="segmented targets" role="radiogroup">
      ${["rooms","zones","point"].map(e=>V`<button
          role="radio"
          data-target=${e}
          aria-checked=${this._target===e}
          class=${this._target===e?"on":""}
          title=${Dt(t,`target_${e}`)}
          aria-label=${Dt(t,`target_${e}`)}
          @click=${()=>this._target=e}
        >
          <ha-icon icon=${Se[e]}></ha-icon><span>${Dt(t,`target_${e}`)}</span>
        </button>`)}
    </div>`}_currentTarget(){return"zones"===this._target?{kind:"zones",zones:this._zones}:"point"===this._target?{kind:"point",point:this._point}:{kind:"rooms",rooms:this._selected}}_highlighted(t){return this._taskRunning()&&t?{selected:wt(t.attrs.pending_segments),done:wt(t.attrs.completed_segments)}:{selected:"rooms"===this._target?this._selected:[],done:[]}}_taskRunning(){const t=this.hass?.states[this._config.entity]?.state??"";return gt.has(t)||"paused"===t||"returning"===t}_overlay(t){const{width:e,height:n}=this._painter,i=Math.max(e,n)/360,{selected:s}=this._highlighted(t),r=t.attrs.vacuum_position,a=t.attrs.charger_position,o=!this._taskRunning()&&"zones"===this._target;return V`<svg
      class="overlay ${o?"drawing":""}"
      viewBox="0 0 ${e} ${n}"
      preserveAspectRatio="xMidYMid meet"
      @click=${e=>this._mapClick(e,t)}
      @pointerdown=${e=>this._pointerDown(e,t)}
      @pointermove=${e=>this._pointerMove(e,t)}
      @pointerup=${t=>this._pointerUp(t)}
      @pointercancel=${t=>this._pointerUp(t)}
    >
      ${t.rooms.map(e=>{const n=_e(t.toImage,{x:e.x,y:e.y}),r=s.indexOf(e.room_id),a=e.custom_name||e.name;return B`<g class="label ${r>=0?"chosen":""}">
          <text x=${n.x} y=${n.y} font-size=${10*i}>${a}</text>
          ${r>=0&&!this._taskRunning()&&s.length>1?B`<circle cx=${n.x} cy=${n.y-13*i} r=${7*i}></circle>
                  <text class="badge" x=${n.x} y=${n.y-13*i} font-size=${9*i}>${r+1}</text>`:K}
        </g>`})}
      ${a?this._charger(t.toImage,a,i):K}
      ${"zones"!==this._target||this._taskRunning()?K:this._zoneShapes(t,i)}
      ${"point"===this._target&&this._point&&!this._taskRunning()?this._pointMarker(t,i):K}
      ${r?this._robotMarker(t.toImage,r,i):K}
    </svg>`}_zoneRect(t,e){const n=_e(t.toImage,{x:e[0],y:e[1]}),i=_e(t.toImage,{x:e[2],y:e[3]});return{x:Math.min(n.x,i.x),y:Math.min(n.y,i.y),w:Math.abs(i.x-n.x),h:Math.abs(i.y-n.y)}}_zoneShapes(t,e){const n=7*e;return this._zones.map((i,s)=>{const r=this._zoneRect(t,i);return B`<g class="zone">
        <rect x=${r.x} y=${r.y} width=${r.w} height=${r.h} data-zone=${s}></rect>
        <circle class="handle" cx=${r.x+r.w} cy=${r.y+r.h} r=${n} data-resize=${s}></circle>
        <g class="delete" data-delete=${s}>
          <circle cx=${r.x+r.w} cy=${r.y} r=${n} data-delete=${s}></circle>
          <path d="M ${r.x+r.w-.4*n} ${r.y-.4*n} L ${r.x+r.w+.4*n} ${r.y+.4*n} M ${r.x+r.w+.4*n} ${r.y-.4*n} L ${r.x+r.w-.4*n} ${r.y+.4*n}"></path>
        </g>
        <text class="zone-label" x=${r.x+4*e} y=${r.y+8*e} font-size=${9*e}>${s+1}</text>
      </g>`})}_pointMarker(t,e){const n=_e(t.toImage,this._point),i=e;return B`<g class="target">
      <circle class="ring" cx=${n.x} cy=${n.y} r=${14*i}></circle>
      <path d="M ${n.x} ${n.y} l ${-6*i} ${-14*i} a ${6.5*i} ${6.5*i} 0 1 1 ${12*i} 0 z"></path>
      <circle class="dot" cx=${n.x} cy=${n.y-15*i} r=${2.4*i}></circle>
    </g>`}_eventPoint(t,e){const n=t.currentTarget.getScreenCTM();if(!n)return;const i=new DOMPoint(t.clientX,t.clientY).matrixTransform(n.inverse());return{px:{x:i.x,y:i.y},mm:_e(e.toMm,{x:i.x,y:i.y})}}_pointerDown(t,e){if(this._taskRunning()||"zones"!==this._target||t.button>0)return;const n=this._eventPoint(t,e);if(!n)return;const i=t.target,s=i.closest("[data-delete]")?.getAttribute("data-delete");if(null!=s)return this._zones=this._zones.filter((t,e)=>e!==Number(s)),void t.preventDefault();const r=i.getAttribute("data-resize"),a=i.getAttribute("data-zone");let o;if(null!=r){const t=Number(r);o={mode:"resize",index:t,start:n.mm,orig:this._zones[t],moved:!1}}else if(null!=a){const t=Number(a);o={mode:"move",index:t,start:n.mm,orig:this._zones[t],moved:!1}}else{if(this._zones.length>=10)return;const t=[n.mm.x,n.mm.y,n.mm.x,n.mm.y];this._zones=[...this._zones,t],o={mode:"new",index:this._zones.length-1,start:n.mm,orig:t,moved:!1}}this._drag=o,t.currentTarget.setPointerCapture(t.pointerId),t.preventDefault()}_pointerMove(t,e){const n=this._drag;if(!n)return;const i=this._eventPoint(t,e);if(!i)return;const s=i.mm.x-n.start.x,r=i.mm.y-n.start.y;Math.hypot(s,r)>150&&(n.moved=!0);const a=n.orig;let o;if("move"===n.mode)o=[a[0]+s,a[1]+r,a[2]+s,a[3]+r];else if("new"===n.mode)o=[a[0],a[1],i.mm.x,i.mm.y];else{const t=this._zoneRect(e,a),n=_e(e.toMm,{x:t.x,y:t.y});o=[n.x,n.y,i.mm.x,i.mm.y]}this._zones=this._zones.map((t,e)=>e===n.index?o:t)}_pointerUp(t){const e=this._drag;if(!e)return;this._drag=void 0,t.currentTarget.releasePointerCapture?.(t.pointerId);let n=this._zones[e.index];if(n){if("new"===e.mode&&!e.moved){const t=750;n=[e.start.x-t,e.start.y-t,e.start.x+t,e.start.y+t]}this._zones=this._zones.map((t,i)=>i===e.index?yt(n):t)}}_charger(t,e,n){const i=_e(t,e),s=7*n;return B`<g class="charger">
      <rect x=${i.x-s} y=${i.y-s} width=${2*s} height=${2*s} rx=${2.5*n}></rect>
      <path d="M ${i.x+1.2*n} ${i.y-4.5*n} L ${i.x-2.5*n} ${i.y+.8*n} L ${i.x} ${i.y+.8*n} L ${i.x-1.2*n} ${i.y+4.5*n} L ${i.x+2.5*n} ${i.y-.8*n} L ${i.x} ${i.y-.8*n} Z"></path>
    </g>`}_robotMarker(t,e,n){const i=_e(t,e),s=8*n;let r=K;if("number"==typeof e.a){const n=e.a*Math.PI/180,a=t.a*Math.cos(n)+t.b*Math.sin(n),o=t.d*Math.cos(n)+t.e*Math.sin(n),c=Math.hypot(a,o)||1,l=a/c,d=o/c;r=B`<circle class="eye" cx=${i.x+l*s*.45} cy=${i.y+d*s*.45} r=${.3*s}></circle>`}return B`<g class="robot">
      <circle class="halo" cx=${i.x} cy=${i.y} r=${1.9*s}></circle>
      <circle cx=${i.x} cy=${i.y} r=${s}></circle>
      ${r}
    </g>`}_mapClick(t,e){if(this._taskRunning()||"zones"===this._target)return;const n=this._eventPoint(t,e);if(!n)return;if("point"===this._target)return void(this._painter.roomAt(n.px.x,n.px.y)>=0&&(this._point=n.mm));const i=this._painter.roomAt(n.px.x,n.px.y);i<0||!e.rooms[i]||(this._selected=xt(this._selected,e.rooms[i].room_id))}updated(t){super.updated(t),this._paint();const e=this._dialogEl;e&&this._dialog&&!e.open?e.showModal():e&&!this._dialog&&e.open&&e.close()}_palette(t){const e=Boolean(this.hass?.themes?.darkMode),n=e?ke:we,i=getComputedStyle(this).getPropertyValue("--primary-color"),s=be(i,[3,169,244]),{selected:r,done:a}=this._highlighted(t),o=t.rooms.map((t,e)=>be(n.rooms[(t.color_index??e)%4],[200,200,200])),c=t.rooms.map((t,n)=>{if(a.includes(t.room_id))return ye(o[n],ze,e?.45:.4);const i=this._taskRunning()?.3:.45;return r.includes(t.room_id)?ye(o[n],s,e?i+.1:i):o[n]}),l={wall:be(n.wall,[150,150,150]),floor:be(n.floor,[230,230,230]),room:t=>c[t]??o[0]};return{palette:l,key:`${e}|${i}|${c.flat().join(",")}`}}_paint(){const t=this._canvas,e=this._robot;if(!(t&&this.hass&&e&&this._painter.ready))return;const n=this._mapInfo(this.hass,e);if(!n)return;const{palette:i,key:s}=this._palette(n),r=`${this._mapVersion}|${s}`;r===this._paintedKey&&t.width===this._painter.width||(this._paintedKey=r,this._painter.draw(t,i))}_rooms(t,e){if(!e||!e.rooms.length)return K;const n=this._taskRunning();if(!n&&"zones"===this._target)return V`<div class="rooms">
        <span class="hint-line"><ha-icon icon="mdi:gesture-tap"></ha-icon>${Dt(t,"zone_hint")}</span>
        ${this._zones.length?V`<button class="chip clear-zones" @click=${()=>this._zones=[]}>
              <ha-icon icon="mdi:delete-outline"></ha-icon>${Dt(t,"zones_clear")}
            </button>`:K}
      </div>`;if(!n&&"point"===this._target)return V`<div class="rooms">
        <span class="hint-line"><ha-icon icon="mdi:gesture-tap"></ha-icon>${Dt(t,"point_hint")}</span>
      </div>`;const{selected:i,done:s}=this._highlighted(e);return V`<div class="rooms">
      <button
        class="chip ${n||i.length?"":"on"}"
        ?disabled=${n}
        @click=${()=>this._selected=[]}
      >
        <ha-icon icon="mdi:home-outline"></ha-icon>${Dt(t,"scope_all")}
      </button>
      ${e.rooms.map(t=>{const e=i.includes(t.room_id),r=s.includes(t.room_id);return V`<button
          class="chip room-chip ${e?"on":""} ${r?"done":""}"
          data-room=${t.room_id}
          ?disabled=${n}
          @click=${()=>this._selected=xt(this._selected,t.room_id)}
        >
          ${r?V`<ha-icon icon="mdi:check"></ha-icon>`:K}${t.custom_name||t.name}
        </button>`})}
    </div>`}_progress(t,e){if(!this._taskRunning())return K;const n=At(t,this._id("cleaning_progress")),i=At(t,this._id("cleaned_area")),s=At(t,this._id("cleaning_time")),r=this._state("current_room"),a=this._id("skip_current_area");return V`<div class="progress">
      <div class="progress-line">
        <span class="value">${n??0} %</span>
        <span class="facts">
          ${void 0!==i?V`<span><ha-icon icon="mdi:texture-box"></ha-icon>${i} m²</span>`:K}
          ${void 0!==s?V`<span><ha-icon icon="mdi:timer-outline"></ha-icon>${s} min</span>`:K}
        </span>
      </div>
      <div class="bar"><div style="width: ${Math.min(100,Math.max(0,n??0))}%"></div></div>
      ${r||a&&void 0!==zt(t,a)&&"cleaning"===e?V`<div class="progress-line small">
            <span>${r?Dt(t,"now_in",{room:r}):""}</span>
            ${a&&void 0!==zt(t,a)&&"cleaning"===e?V`<button class="text" @click=${()=>this._press("skip_current_area")}>
                  <ha-icon icon="mdi:skip-next"></ha-icon>${Dt(t,"skip")}
                </button>`:K}
          </div>`:K}
    </div>`}_segmented(t,e,n,i={}){const s=this._id(n),r=s?t.states[s]:void 0;if(!r)return K;const a=r.attributes.options??[],o=kt.has(r.state),c=i.extra?.on??!1,l=i.onPick??(t=>this._select(n,t));return V`<div class="row">
      <div class="row-title">
        ${Dt(t,e)}
        ${o&&this._taskRunning()?V`<span class="hint">${Dt(t,"locked")}</span>`:K}
      </div>
      <div class="segmented ${o?"locked":""}" role="radiogroup" data-key=${n}>
        ${a.map(e=>V`<button
              role="radio"
              aria-checked=${!c&&r.state===e}
              class=${c||r.state!==e?"":"on"}
              ?disabled=${o}
              @click=${()=>l(e)}
            >
              ${Rt(t,e)}
            </button>`)}
        ${i.extra?V`<button
              role="radio"
              aria-checked=${c}
              class=${c?"on":""}
              ?disabled=${o}
              @click=${()=>l(i.extra.value)}
            >
              ${i.extra.label}
            </button>`:K}
      </div>
    </div>`}_controls(t){const e=this._id("cleaning_mode"),n=e?t.states[e]:void 0,i=this._state("cleangenius"),s=void 0!==i&&"off"!==i,r="on"===this._state("customized_cleaning"),a=!n||kt.has(n.state),o="sweeping"===n?.state,c=this._id("max_suction_power"),l="on"===this._state("max_suction_power");return V`<div class="controls">
      ${n?V`<div class="modes" role="radiogroup" data-key="cleaning_mode">
            ${(n.attributes.options??[]).map(e=>V`<button
                role="radio"
                aria-checked=${n.state===e}
                class="mode ${n.state===e?"on":""}"
                ?disabled=${a}
                @click=${()=>this._select("cleaning_mode",e)}
              >
                <ha-icon icon=${Ae[e]??"mdi:broom"}></ha-icon>
                <span>${Rt(t,e)}</span>
              </button>`)}
          </div>`:K}
      ${r?K:this._segmented(t,"cleangenius","cleangenius")}
      ${r?V`<div class="note"><ha-icon icon="mdi:floor-plan"></ha-icon>${Dt(t,"customized_active")}</div>`:s?V`<div class="note"><ha-icon icon="mdi:creation"></ha-icon>${Dt(t,"cleangenius_active")}</div>`:V`${this._segmented(t,"suction","suction_level",{extra:c?{value:"max",label:Dt(t,"max"),on:l}:void 0,onPick:t=>this._suction(t)})}
          ${o?K:this._segmented(t,"water","mop_pad_humidity")}`}
      ${this._showRepeats()?V`<div class="row">
            <div class="row-title">${Dt(t,"repeats")}</div>
            <div class="segmented" role="radiogroup" data-key="repeats">
              ${[1,2,3].map(t=>V`<button
                  role="radio"
                  aria-checked=${this._repeats===t}
                  class=${this._repeats===t?"on":""}
                  @click=${()=>this._repeats=ft(t)}
                >
                  ×${t}
                </button>`)}
            </div>
          </div>`:K}
    </div>`}_showRepeats(){return!this._taskRunning()&&("rooms"!==this._target||this._selected.length>0)}_label(t,e){switch(e.kind){case"pause":return Dt(t,"pause");case"resume":return Dt(t,"resume");case"clean_all":return Dt(t,"clean_all");case"clean_rooms":return 1===e.segments.length?Dt(t,"clean_room"):Dt(t,"clean_rooms",{count:e.segments.length});case"clean_zones":return 1===e.zones.length?Dt(t,"clean_zone"):Dt(t,"clean_zones",{count:e.zones.length});case"clean_spot":return Dt(t,"clean_spot");case"goto":return Dt(t,"goto");case"none":return Dt(t,"zone"===e.need?"need_zone":"need_point")}}_actions(t,e){const n=function(t,e,n){if(gt.has(t))return{kind:"pause"};if("paused"===t)return{kind:"resume"};const i=ft(n);switch(e.kind){case"rooms":return e.rooms.length?{kind:"clean_rooms",segments:[...e.rooms],repeats:i}:{kind:"clean_all"};case"zones":return e.zones.length?{kind:"clean_zones",zones:e.zones.map(yt),repeats:i}:{kind:"none",need:"zone"};case"point":return e.point?{kind:"clean_spot",...bt(e.point),repeats:i}:{kind:"none",need:"point"}}}(e,this._currentTarget(),this._repeats),i="pause"===n.kind?"mdi:pause":"mdi:play",s=this._taskRunning(),r="docked"===e,a=!s&&"point"===this._target&&this._point?{kind:"goto",...bt(this._point)}:void 0;return V`<div class="actions">
      <button class="primary" ?disabled=${"none"===n.kind} @click=${()=>this._primary(n)}>
        <ha-icon icon=${i}></ha-icon><span>${this._label(t,n)}</span>
      </button>
      ${a?V`<button class="secondary" @click=${()=>this._primary(a)}>
            <ha-icon icon="mdi:map-marker-path"></ha-icon><span>${Dt(t,"goto")}</span>
          </button>`:K}
      ${s?V`<button class="icon" title=${Dt(t,"stop")} aria-label=${Dt(t,"stop")} @click=${()=>this._vacuum("stop")}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:K}
      <button
        class="icon"
        title=${Dt(t,"dock")}
        aria-label=${Dt(t,"dock")}
        ?disabled=${r}
        @click=${()=>this._vacuum("return_to_base")}
      >
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      ${a?K:V`<button class="icon" title=${Dt(t,"locate")} aria-label=${Dt(t,"locate")} @click=${()=>this._vacuum("locate")}>
            <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
          </button>`}
    </div>`}_coverage(t,e){const n=Lt.filter(t=>e.missing.includes(t));if(!n.length)return K;const i=Object.values(Ut).reduce((t,e)=>t+Object.keys(e).length,0),s=i-e.missing.length;return V`<details class="coverage">
      <summary>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${Dt(t,"entities_found",{found:s,total:i})}
      </summary>
      <div class="warning">${Dt(t,"required_missing")}</div>
      ${Object.keys(Ut).map(n=>{const i=Object.keys(Ut[n]),s=i.filter(t=>e.missing.includes(t));return V`<div class="group">
          <span class="group-name">${Dt(t,`group_${n}`)}</span>
          <span class="group-count ${s.length?"partial":""}">${i.length-s.length}/${i.length}</span>
          ${s.length?V`<div class="missing">${Dt(t,"entities_missing")}: ${s.join(", ")}</div>`:K}
        </div>`})}
      <div class="version">MOVA Vacuum Card ${xe}</div>
    </details>`}}Me.styles=[ce,a`
    :host {
      --mvc-accent: var(--primary-color, #03a9f4);
      --mvc-radius: var(--ha-card-border-radius, 16px);
      --mvc-surface: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
      --mvc-on-accent: var(--text-primary-color, #fff);
    }
    ha-card {
      overflow: hidden;
      padding-bottom: 16px;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      border: none;
      background: none;
      -webkit-tap-highlight-color: transparent;
    }
    button:disabled {
      cursor: default;
      opacity: 0.45;
    }
    button:focus-visible {
      outline: 2px solid var(--mvc-accent);
      outline-offset: 2px;
    }
    ha-icon {
      --mdc-icon-size: 18px;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 16px 8px;
    }
    .title {
      flex: 1;
      min-width: 0;
    }
    .name {
      font-size: 1.15rem;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .status {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
      margin-top: 2px;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--disabled-text-color, #9e9e9e);
      flex: none;
    }
    .dot.active {
      background: var(--mvc-accent);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--mvc-accent) 25%, transparent);
    }
    .dot.ok {
      background: var(--success-color, #43a047);
    }
    .dot.warn {
      background: var(--warning-color, #ffa000);
    }
    .dot.error {
      background: var(--error-color, #db4437);
    }
    .state-text {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .battery {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      margin-left: 4px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .battery ha-icon {
      --mdc-icon-size: 18px;
      color: var(--success-color, #43a047);
    }
    .problem {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 4px 16px 8px;
      padding: 8px 8px 8px 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
      color: var(--error-color, #db4437);
      font-weight: 500;
    }
    .problem span {
      flex: 1;
    }
    .problem ha-icon {
      --mdc-icon-size: 20px;
    }
    button.text {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 10px;
      border-radius: 999px;
      font-weight: 600;
      color: var(--mvc-accent);
    }
    .problem button.text {
      color: inherit;
      background: color-mix(in srgb, currentColor 12%, transparent);
    }
    .map {
      position: relative;
      margin: 4px 16px 8px;
      max-height: 440px;
      border-radius: calc(var(--mvc-radius) - 4px);
      background: var(--mvc-surface);
      overflow: hidden;
    }
    .map.empty {
      display: flex;
      align-items: center;
      justify-content: center;
      aspect-ratio: 4 / 3;
      padding: 24px;
      text-align: center;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .map canvas,
    .overlay {
      position: absolute;
      inset: 8px;
      width: calc(100% - 16px);
      height: calc(100% - 16px);
      object-fit: contain;
    }
    .overlay {
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .overlay text {
      fill: var(--primary-text-color);
      text-anchor: middle;
      dominant-baseline: central;
      font-weight: 600;
      paint-order: stroke;
      stroke: color-mix(in srgb, var(--card-background-color, #fff) 75%, transparent);
      stroke-width: 3px;
      stroke-linejoin: round;
      pointer-events: none;
    }
    .overlay .chosen text {
      font-weight: 700;
    }
    .overlay circle {
      pointer-events: none;
    }
    .overlay .label circle {
      fill: var(--mvc-accent);
    }
    .overlay text.badge {
      fill: var(--mvc-on-accent);
      stroke: none;
    }
    .overlay .robot circle {
      fill: var(--mvc-accent);
      stroke: #fff;
      stroke-width: 2.5px;
    }
    .overlay .robot circle.halo {
      fill: color-mix(in srgb, var(--mvc-accent) 22%, transparent);
      stroke: none;
    }
    .overlay .robot circle.eye {
      fill: #fff;
      stroke: none;
    }
    .overlay .charger rect {
      fill: var(--success-color, #43a047);
      stroke: #fff;
      stroke-width: 2px;
    }
    .overlay .charger path {
      fill: #fff;
    }
    .rooms {
      display: flex;
      gap: 6px;
      padding: 0 16px 4px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .rooms::-webkit-scrollbar {
      display: none;
    }
    .chip {
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      font-size: 0.875rem;
      white-space: nowrap;
    }
    .chip.on {
      background: var(--mvc-accent);
      border-color: var(--mvc-accent);
      color: var(--mvc-on-accent);
      opacity: 1;
    }
    .chip.done {
      border-color: var(--success-color, #43a047);
      color: var(--success-color, #43a047);
      opacity: 1;
    }
    .progress {
      margin: 8px 16px 0;
      padding: 10px 12px;
      border-radius: 12px;
      background: var(--mvc-surface);
    }
    .progress-line {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .progress-line.small {
      margin-top: 6px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .progress .value {
      font-size: 1.2rem;
      font-weight: 600;
    }
    .facts {
      display: flex;
      gap: 12px;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .facts span {
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }
    .bar {
      height: 6px;
      margin-top: 6px;
      border-radius: 3px;
      background: color-mix(in srgb, var(--mvc-accent) 18%, transparent);
      overflow: hidden;
    }
    .bar div {
      height: 100%;
      border-radius: 3px;
      background: var(--mvc-accent);
      transition: width 0.6s ease;
    }
    .controls {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 12px 16px 4px;
    }
    .modes {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
      gap: 6px;
    }
    .mode {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 10px 4px 8px;
      border-radius: 12px;
      background: var(--mvc-surface);
      font-size: 0.78rem;
      line-height: 1.15;
      text-align: center;
    }
    .mode ha-icon {
      --mdc-icon-size: 22px;
    }
    .mode.on {
      background: var(--mvc-accent);
      color: var(--mvc-on-accent);
      opacity: 1;
    }
    .row-title {
      display: flex;
      align-items: baseline;
      gap: 8px;
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--secondary-text-color);
      margin-bottom: 4px;
    }
    .hint {
      font-weight: 400;
      font-size: 0.75rem;
    }
    .segmented {
      display: flex;
      padding: 3px;
      gap: 2px;
      border-radius: 10px;
      background: var(--mvc-surface);
    }
    .segmented button {
      flex: 1;
      min-width: 0;
      padding: 7px 4px;
      border-radius: 8px;
      font-size: 0.85rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .segmented button.on {
      background: var(--card-background-color, #fff);
      color: var(--mvc-accent);
      font-weight: 600;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
      opacity: 1;
    }
    .segmented.locked button.on {
      color: inherit;
    }
    .note {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--mvc-accent) 12%, transparent);
      font-size: 0.85rem;
    }
    .note ha-icon {
      color: var(--mvc-accent);
    }
    .actions {
      display: flex;
      gap: 8px;
      padding: 12px 16px 0;
    }
    button.primary {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 44px;
      padding: 0 16px;
      border-radius: 999px;
      background: var(--mvc-accent);
      color: var(--mvc-on-accent);
      font-weight: 600;
      font-size: 0.95rem;
    }
    button.primary ha-icon {
      --mdc-icon-size: 20px;
    }
    button.icon {
      flex: none;
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: var(--mvc-surface);
    }
    button.icon ha-icon {
      --mdc-icon-size: 22px;
    }
    .coverage {
      margin: 12px 16px 0;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .coverage summary {
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      list-style: none;
    }
    .group {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      padding: 6px 0;
      border-bottom: 1px solid var(--divider-color);
    }
    .group-count {
      color: var(--success-color, #43a047);
      font-weight: 600;
    }
    .group-count.partial {
      color: var(--warning-color, #ffa000);
    }
    .missing {
      flex-basis: 100%;
      font-size: 0.8rem;
      margin-top: 2px;
      word-break: break-word;
    }
    .version {
      margin-top: 8px;
      font-size: 0.75rem;
      opacity: 0.7;
    }
    .tools {
      display: flex;
      gap: 4px;
    }
    button.tool {
      position: relative;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: var(--mvc-surface);
    }
    button.tool ha-icon {
      --mdc-icon-size: 20px;
    }
    button.tool .badge {
      position: absolute;
      top: 4px;
      right: 4px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: 2px solid var(--card-background-color, #fff);
      background: var(--warning-color, #ffa000);
    }
    button.tool .badge.due {
      background: var(--error-color, #db4437);
    }
    .segmented.targets {
      margin: 0 16px 8px;
    }
    .segmented.targets button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    .segmented.targets ha-icon {
      --mdc-icon-size: 18px;
    }
    .overlay.drawing {
      touch-action: none;
      cursor: crosshair;
    }
    .overlay .zone rect {
      fill: color-mix(in srgb, var(--mvc-accent) 22%, transparent);
      stroke: var(--mvc-accent);
      stroke-width: 2px;
      stroke-dasharray: 6 4;
      cursor: move;
    }
    .overlay .zone circle {
      pointer-events: all;
      fill: var(--mvc-accent);
      stroke: #fff;
      stroke-width: 2px;
      cursor: nwse-resize;
    }
    .overlay .zone .delete circle {
      fill: var(--error-color, #db4437);
      cursor: pointer;
    }
    .overlay .zone .delete path {
      stroke: #fff;
      stroke-width: 2px;
      stroke-linecap: round;
      pointer-events: none;
    }
    .overlay text.zone-label {
      text-anchor: start;
      fill: var(--mvc-accent);
    }
    .overlay .target path {
      fill: var(--error-color, #db4437);
      stroke: #fff;
      stroke-width: 1.5px;
    }
    .overlay .target circle.dot {
      fill: #fff;
    }
    .overlay .target circle.ring {
      fill: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
      stroke: var(--error-color, #db4437);
      stroke-width: 1.5px;
      stroke-dasharray: 4 3;
    }
    .hint-line {
      flex: 1;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 34px;
      font-size: 0.875rem;
      color: var(--secondary-text-color);
      white-space: normal;
    }
    button.secondary {
      flex: none;
      display: flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      padding: 0 14px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--mvc-accent) 14%, transparent);
      color: var(--mvc-accent);
      font-weight: 600;
    }
    .warning {
      padding: 12px 16px;
      color: var(--error-color, #db4437);
    }
  `],t([pt({attribute:!1})],Me.prototype,"hass",void 0),t([_t()],Me.prototype,"_config",void 0),t([_t()],Me.prototype,"_selected",void 0),t([_t()],Me.prototype,"_repeats",void 0),t([_t()],Me.prototype,"_mapVersion",void 0),t([_t()],Me.prototype,"_target",void 0),t([_t()],Me.prototype,"_zones",void 0),t([_t()],Me.prototype,"_point",void 0),t([_t()],Me.prototype,"_dialog",void 0),t([_t()],Me.prototype,"_selectedRun",void 0),t([_t()],Me.prototype,"_confirmReset",void 0),t([mt("canvas")],Me.prototype,"_canvas",void 0),t([mt("dialog")],Me.prototype,"_dialogEl",void 0);const Ee=window;Ee.__movaVacuumCard||(Ee.__movaVacuumCard=!0,function t(e,n=0){window.customElements.get("home-assistant")||n>=3e4?e():setTimeout(()=>t(e,n+100),100)}(function(){const t=window.customElements;t.get("mova-vacuum-card")||t.define("mova-vacuum-card",class extends Me{}),t.get("mova-vacuum-card-editor")||t.define("mova-vacuum-card-editor",class extends he{})}),Ee.customCards=Ee.customCards??[],Ee.customCards.push({type:"mova-vacuum-card",name:"MOVA Vacuum Card",description:"Steuerung, Karte, Wartung und Station für MOVA-Roboter – auf Basis des Add-ons MOVA Local von JustAnotherPU",preview:!1,documentationURL:"https://github.com/hubelbubel/ha-mova-vacuum-card"}),console.info(`%c MOVA Vacuum Card ${xe} `,"background:#2a78d6;color:#fff;border-radius:4px"));export{Me as MovaVacuumCard};
