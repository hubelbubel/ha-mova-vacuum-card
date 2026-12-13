function e(e,t,n,i){var r,a=arguments.length,s=a<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,n):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,i);else for(var o=e.length-1;o>=0;o--)(r=e[o])&&(s=(a<3?r(s):a>3?r(t,n,s):r(t,n))||s);return a>3&&s&&Object.defineProperty(t,n,s),s}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,n=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let a=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(n&&void 0===e){const n=void 0!==t&&1===t.length;n&&(e=r.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&r.set(t,e))}return e}toString(){return this.cssText}};const s=n?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const n of e.cssRules)t+=n.cssText;return(e=>new a("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:o,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,p=globalThis,g=p.trustedTypes,_=g?g.emptyScript:"",m=p.reactiveElementPolyfillSupport,f=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?_:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=null!==e;break;case Number:n=null===e?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch(e){n=null}}return n}},b=(e,t)=>!o(e,t),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(e,n,t);void 0!==i&&l(this.prototype,e,i)}}static getPropertyDescriptor(e,t,n){const{get:i,set:r}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:i,set(t){const a=i?.call(this);r?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const e=this.properties,t=[...d(e),...h(e)];for(const n of t)this.createProperty(n,e[n])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const n=this._$Eu(e,t);void 0!==n&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const n=new Set(e.flat(1/0).reverse());for(const e of n)t.unshift(s(e))}else void 0!==e&&t.push(s(e));return t}static _$Eu(e,t){const n=t.attribute;return!1===n?void 0:"string"==typeof n?n:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,i)=>{if(n)e.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const n of i){const i=document.createElement("style"),r=t.litNonce;void 0!==r&&i.setAttribute("nonce",r),i.textContent=n.cssText,e.appendChild(i)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){const n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(void 0!==i&&!0===n.reflect){const r=(void 0!==n.converter?.toAttribute?n.converter:v).toAttribute(t,n.type);this._$Em=e,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){const n=this.constructor,i=n._$Eh.get(e);if(void 0!==i&&this._$Em!==i){const e=n.getPropertyOptions(i),r="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=i;const a=r.fromAttribute(t,e.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,t,n,i=!1,r){if(void 0!==e){const a=this.constructor;if(!1===i&&(r=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??b)(r,t)||n.useDefault&&n.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:i,wrapped:r},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==r||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===i&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,n]of e){const{wrapped:e}=n,i=this[t];!0!==e||this._$AL.has(t)||void 0===i||this.C(t,void 0,n,i)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[f("elementProperties")]=new Map,y[f("finalized")]=new Map,m?.({ReactiveElement:y}),(p.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,$=e=>e,k=x.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:e=>e}):void 0,A="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,z="?"+M,E=`<${z}>`,R=document,C=()=>R.createComment(""),T=e=>null===e||"object"!=typeof e&&"function"!=typeof e,W=Array.isArray,D="[ \t\n\f\r]",F=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,P=/-->/g,L=/>/g,H=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),O=/'/g,N=/"/g,U=/^(?:script|style|textarea|title)$/i,q=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),B=q(1),V=q(2),j=Symbol.for("lit-noChange"),I=Symbol.for("lit-nothing"),K=new WeakMap,G=R.createTreeWalker(R,129);function Z(e,t){if(!W(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(t):t}const J=(e,t)=>{const n=e.length-1,i=[];let r,a=2===t?"<svg>":3===t?"<math>":"",s=F;for(let t=0;t<n;t++){const n=e[t];let o,l,c=-1,d=0;for(;d<n.length&&(s.lastIndex=d,l=s.exec(n),null!==l);)d=s.lastIndex,s===F?"!--"===l[1]?s=P:void 0!==l[1]?s=L:void 0!==l[2]?(U.test(l[2])&&(r=RegExp("</"+l[2],"g")),s=H):void 0!==l[3]&&(s=H):s===H?">"===l[0]?(s=r??F,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,o=l[1],s=void 0===l[3]?H:'"'===l[3]?N:O):s===N||s===O?s=H:s===P||s===L?s=F:(s=H,r=void 0);const h=s===H&&e[t+1].startsWith("/>")?" ":"";a+=s===F?n+E:c>=0?(i.push(o),n.slice(0,c)+A+n.slice(c)+M+h):n+M+(-2===c?t:h)}return[Z(e,a+(e[n]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),i]};class Q{constructor({strings:e,_$litType$:t},n){let i;this.parts=[];let r=0,a=0;const s=e.length-1,o=this.parts,[l,c]=J(e,t);if(this.el=Q.createElement(l,n),G.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(i=G.nextNode())&&o.length<s;){if(1===i.nodeType){if(i.hasAttributes())for(const e of i.getAttributeNames())if(e.endsWith(A)){const t=c[a++],n=i.getAttribute(e).split(M),s=/([.?@])?(.*)/.exec(t);o.push({type:1,index:r,name:s[2],strings:n,ctor:"."===s[1]?ne:"?"===s[1]?ie:"@"===s[1]?re:te}),i.removeAttribute(e)}else e.startsWith(M)&&(o.push({type:6,index:r}),i.removeAttribute(e));if(U.test(i.tagName)){const e=i.textContent.split(M),t=e.length-1;if(t>0){i.textContent=k?k.emptyScript:"";for(let n=0;n<t;n++)i.append(e[n],C()),G.nextNode(),o.push({type:2,index:++r});i.append(e[t],C())}}}else if(8===i.nodeType)if(i.data===z)o.push({type:2,index:r});else{let e=-1;for(;-1!==(e=i.data.indexOf(M,e+1));)o.push({type:7,index:r}),e+=M.length-1}r++}}static createElement(e,t){const n=R.createElement("template");return n.innerHTML=e,n}}function Y(e,t,n=e,i){if(t===j)return t;let r=void 0!==i?n._$Co?.[i]:n._$Cl;const a=T(t)?void 0:t._$litDirective$;return r?.constructor!==a&&(r?._$AO?.(!1),void 0===a?r=void 0:(r=new a(e),r._$AT(e,n,i)),void 0!==i?(n._$Co??=[])[i]=r:n._$Cl=r),void 0!==r&&(t=Y(e,r._$AS(e,t.values),r,i)),t}class X{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:n}=this._$AD,i=(e?.creationScope??R).importNode(t,!0);G.currentNode=i;let r=G.nextNode(),a=0,s=0,o=n[0];for(;void 0!==o;){if(a===o.index){let t;2===o.type?t=new ee(r,r.nextSibling,this,e):1===o.type?t=new o.ctor(r,o.name,o.strings,this,e):6===o.type&&(t=new ae(r,this,e)),this._$AV.push(t),o=n[++s]}a!==o?.index&&(r=G.nextNode(),a++)}return G.currentNode=R,i}p(e){let t=0;for(const n of this._$AV)void 0!==n&&(void 0!==n.strings?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}}class ee{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,i){this.type=2,this._$AH=I,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Y(this,e,t),T(e)?e===I||null==e||""===e?(this._$AH!==I&&this._$AR(),this._$AH=I):e!==this._$AH&&e!==j&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>W(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==I&&T(this._$AH)?this._$AA.nextSibling.data=e:this.T(R.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:n}=e,i="number"==typeof n?this._$AC(e):(void 0===n.el&&(n.el=Q.createElement(Z(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(t);else{const e=new X(i,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=K.get(e.strings);return void 0===t&&K.set(e.strings,t=new Q(e)),t}k(e){W(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let n,i=0;for(const r of e)i===t.length?t.push(n=new ee(this.O(C()),this.O(C()),this,this.options)):n=t[i],n._$AI(r),i++;i<t.length&&(this._$AR(n&&n._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=$(e).nextSibling;$(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class te{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,i,r){this.type=1,this._$AH=I,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,n.length>2||""!==n[0]||""!==n[1]?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=I}_$AI(e,t=this,n,i){const r=this.strings;let a=!1;if(void 0===r)e=Y(this,e,t,0),a=!T(e)||e!==this._$AH&&e!==j,a&&(this._$AH=e);else{const i=e;let s,o;for(e=r[0],s=0;s<r.length-1;s++)o=Y(this,i[n+s],t,s),o===j&&(o=this._$AH[s]),a||=!T(o)||o!==this._$AH[s],o===I?e=I:e!==I&&(e+=(o??"")+r[s+1]),this._$AH[s]=o}a&&!i&&this.j(e)}j(e){e===I?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ne extends te{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===I?void 0:e}}class ie extends te{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==I)}}class re extends te{constructor(e,t,n,i,r){super(e,t,n,i,r),this.type=5}_$AI(e,t=this){if((e=Y(this,e,t,0)??I)===j)return;const n=this._$AH,i=e===I&&n!==I||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,r=e!==I&&(n===I||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ae{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Y(this,e)}}const se=x.litHtmlPolyfillSupport;se?.(Q,ee),(x.litHtmlVersions??=[]).push("3.3.3");const oe=globalThis;let le=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,n)=>{const i=n?.renderBefore??t;let r=i._$litPart$;if(void 0===r){const e=n?.renderBefore??null;i._$litPart$=r=new ee(t.insertBefore(C(),e),e,void 0,n??{})}return r._$AI(e),r})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};le._$litElement$=!0,le.finalized=!0,oe.litElementHydrateSupport?.({LitElement:le});const ce=oe.litElementPolyfillSupport;ce?.({LitElement:le}),(oe.litElementVersions??=[]).push("4.2.2");const de={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:b},he=(e=de,t,n)=>{const{kind:i,metadata:r}=n;let a=globalThis.litPropertyMetadata.get(r);if(void 0===a&&globalThis.litPropertyMetadata.set(r,a=new Map),"setter"===i&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),"accessor"===i){const{name:i}=n;return{set(n){const r=t.get.call(this);t.set.call(this,n),this.requestUpdate(i,r,e,!0,n)},init(t){return void 0!==t&&this.C(i,void 0,e,t),t}}}if("setter"===i){const{name:i}=n;return function(n){const r=this[i];t.call(this,n),this.requestUpdate(i,r,e,!0,n)}}throw Error("Unsupported decorator location: "+i)};function ue(e){return(t,n)=>"object"==typeof n?he(e,t,n):((e,t,n)=>{const i=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),i?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function pe(e){return ue({...e,state:!0,attribute:!1})}const ge=1,_e=3,me=4;class fe{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}const ve={},be=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends fe{constructor(e){if(super(e),e.type!==_e&&e.type!==ge&&e.type!==me)throw Error("The `live` directive is not allowed on child or event bindings");if(!(e=>void 0===e.strings)(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===j||t===I)return t;const n=e.element,i=e.name;if(e.type===_e){if(t===n[i])return j}else if(e.type===me){if(!!t===n.hasAttribute(i))return j}else if(e.type===ge&&n.getAttribute(i)===t+"")return j;return((e,t=ve)=>{e._$AH=t})(e),t}});function we(e){return e.slice(e.indexOf(".")+1)}function ye(e,t,n,i){const r=`${n}.${t.prefix}_${i}`;return r in e.states?r:function(e,t){const n=e.entities?.[t]?.device_id;return n?Object.values(e.entities??{}).filter(e=>e.device_id===n).map(e=>e.entity_id):[]}(e,t.vacuum).find(t=>t.startsWith(`${n}.`)&&t.endsWith(`_${i}`)&&t in e.states)}function xe(e){const t=new Set;for(const n of Object.values(e.states)){const i=n.attributes?.sauger;n.entity_id.startsWith("sensor.")&&"string"==typeof i&&"favoriten"in n.attributes&&i in e.states&&t.add(i)}const n=function(e){return Object.keys(e.states).filter(e=>e.startsWith("vacuum.")).sort((t,n)=>Number(`camera.${we(n)}_map`in e.states)-Number(`camera.${we(t)}_map`in e.states))}(e).filter(n=>!t.has(n)&&`camera.${we(n)}_map`in e.states),i=t=>String(e.states[t]?.attributes?.friendly_name??we(t)),r=(e,t)=>i(e).localeCompare(i(t));return[...[...t].sort(r).map(e=>({vacuum:e,name:i(e),configured:!0})),...n.sort(r).map(e=>({vacuum:e,name:i(e),configured:!1}))]}const $e=new Set(["unavailable","unknown"]);function ke(e,t){if(!t)return;const n=e.states[t]?.state;return void 0===n||$e.has(n)?void 0:n}function Se(e,t){const n=ke(e,t);if(void 0===n)return;const i=Number(n);return Number.isFinite(i)?i:void 0}const Ae=[["main_brush","main_brush_left","main_brush_time_left","reset_main_brush"],["side_brush","side_brush_left","side_brush_time_left","reset_side_brush"],["filter","filter_left","filter_time_left","reset_filter"],["sensor","sensor_dirty_left","sensor_dirty_time_left","reset_sensor"],["wheel","wheel_dirty_left","wheel_dirty_time_left","reset_wheel"],["mop_pad","mop_pad_left","mop_pad_time_left","reset_mop_pad"],["silver_ion","silver_ion_left","silver_ion_time_left","reset_silver_ion"],["tank_filter","tank_filter_left","tank_filter_time_left","reset_tank_filter"],["squeegee","squeegee_left","squeegee_time_left","reset_squeegee"],["detergent","detergent_left","detergent_time_left","reset_detergent"],["dirty_water_channel","dirty_water_channel_dirty_left","dirty_water_channel_dirty_time_left","reset_dirty_water_channel"],["deodorizer","deodorizer_left","deodorizer_time_left","reset_deodorizer"],["water_outlet_filter","water_outlet_filter_dirty_left","water_outlet_filter_dirty_time_left","reset_water_outlet_filter"],["onboard_dirty_water_tank","onboard_dirty_water_tank_left","onboard_dirty_water_tank_time_left","reset_onboard_dirty_water_tank"],["fluffing_roller","fluffing_roller_dirty_left","fluffing_roller_dirty_time_left","reset_fluffing_roller"],["roller_mop_filter","roller_mop_filter_dirty_left","roller_mop_filter_dirty_time_left","reset_roller_mop_filter"],["track_cleaning","track_cleaning_left","track_cleaning_time_left","reset_track_cleaning"],["washboard_cleaning","washboard_cleaning_left","washboard_cleaning_time_left","reset_washboard_cleaning"],["filter_cleaning","filter_cleaning_left","filter_cleaning_time_left","reset_filter_cleaning"],["antiscalant","antiscalant","","reset_antiscalant"]];function Me(e){return void 0===e?"ok":e<=5?"due":e<=20?"soon":"ok"}const ze=new Set(["not_installed","low_water","not_installed_or_full","check","low_detergent","no_water_left","no_water_left_after_clean","no_water_for_clean","tank_not_installed"]);const Ee={main_brush:{care:"replace",view:"unten"},side_brush:{care:"replace",view:"unten"},filter:{care:"replace",view:"oben"},sensor:{care:"clean",view:"unten"},wheel:{care:"clean",view:"unten"},mop_pad:{care:"replace",view:"unten"},fluffing_roller:{care:"clean",view:"unten"},roller_mop_filter:{care:"clean",view:"unten"},filter_cleaning:{care:"clean",view:"oben"},onboard_dirty_water_tank:{care:"clean",view:"oben"},silver_ion:{care:"replace",view:"station"},tank_filter:{care:"replace",view:"station"},squeegee:{care:"replace",view:"station"},detergent:{care:"refill",view:"station"},dirty_water_channel:{care:"clean",view:"station"},deodorizer:{care:"replace",view:"station"},water_outlet_filter:{care:"clean",view:"station"},track_cleaning:{care:"clean",view:"station"},washboard_cleaning:{care:"clean",view:"station"},antiscalant:{care:"refill",view:"station"}},Re=[["clean_water_tank_status","clean_tank"],["dirty_water_tank_status","dirty_tank"],["dust_bag_status","dust_bag"],["detergent_status","detergent"]],Ce=86400;function Te(e,t,n){if(void 0!==e&&t&&!(t<=0))return new Date(1e3*(n+60*e/t*Ce))}const We={de:{entity_missing:"Entität {entity} nicht gefunden.",no_entity:"Bitte in der Konfiguration einen Sauger angeben (entity: vacuum.…).",entities_found:"{found} von {total} Entitäten gefunden",entities_missing:"Fehlt",required_missing:"Wichtige Entitäten fehlen. Läuft das Add-on mit discovery_set: all?",no_map:"Noch keine Karte. Sie erscheint, sobald der Roboter seine gespeicherte Karte hochgeladen hat.",battery:"Akku",scope_all:"Ganze Wohnung",scope_rooms:"Räume",rooms_hint:"Räume auf der Karte oder hier antippen",mode:"Modus",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius wählt Saugkraft und Wasser selbst.",customized_active:"Raumweise Einstellungen sind an: Jeder Raum reinigt mit eigenem Modus, eigener Saugkraft und eigenem Wasser.",suction:"Saugkraft",water:"Wasser",repeats:"Durchgänge",max:"Max",clean_all:"Alles reinigen",clean_rooms:"{count} Räume reinigen",clean_room:"1 Raum reinigen",pause:"Pause",resume:"Fortsetzen",stop:"Stopp",dock:"Zur Station",locate:"Finden",skip:"Bereich überspringen",clear_warning:"Bestätigen",progress:"Fortschritt",now_in:"Gerade in {room}",locked:"Während der Reinigung gesperrt",failed:"Befehl fehlgeschlagen: {error}",problem:"Problem",statistics:"Statistik",stat_count:"Reinigungen",stat_area:"Fläche gesamt",stat_time:"Zeit gesamt",stat_since:"Erste Reinigung",avg_area:"Ø Fläche",avg_time:"Ø Dauer",avg_note:"Mittel aus {count} vollständigen Reinigungen",chart_title:"Gereinigte Fläche der letzten {count} Reinigungen (m²)",chart_hint:"Balken antippen für Details",aborted_legend:"Schraffiert: abgebrochen",recent:"Letzte Reinigungen",aborted:"Abgebrochen",finished:"Fertig",blocked_one:"1 Raum nicht erreicht",blocked_many:"{count} Räume nicht erreicht",no_history:"Noch keine Reinigungen gespeichert.",target_rooms:"Räume",target_zones:"Zone",target_point:"Punkt",zone_hint:"Rechteck auf der Karte aufziehen oder antippen",zones_clear:"Zonen löschen",point_hint:"Punkt auf der Karte antippen",clean_zones:"{count} Zonen reinigen",clean_zone:"1 Zone reinigen",clean_spot:"Hier reinigen",goto:"Hinfahren",need_zone:"Erst eine Zone aufziehen",need_point:"Erst einen Punkt wählen",maintenance:"Wartung",station:"Station",close:"Schließen",reset:"Zurücksetzen",reset_confirm:"Wirklich?",hours_left:"noch {hours} h",due:"Fällig",soon:"Bald fällig",resets_disabled:"Einige Knöpfe zum Zurücksetzen sind in Home Assistant deaktiviert. Am Gerät unter „Entitäten“ aktivieren.",open_device:"Gerät öffnen",more_in_panel:"Mehr in der Seitenleiste „MOVA“",wash:"Mopps waschen",dry:"Mopps trocknen",empty:"Absaugen",drying_now:"Trocknet, noch {minutes} min",auto_empty_mode:"Automatisch absaugen",drying_time:"Trockenzeit",washing_mode:"Mopp-Wäsche",water_temperature:"Wassertemperatur",detergent_a:"Reinigungsmittel zugeben",clean_water_tank_status:"Frischwasser",dirty_water_tank_status:"Schmutzwasser",dust_bag_status:"Staubbeutel",detergent_status:"Reinigungsmittel",mop_pad:"Mopps",self_wash_base_status:"Station",auto_empty_status:"Absaugstation",editor_entity:"Sauger (vom Add-on MOVA Local)",editor_name:"Name (optional)",credit:"Daten und Steuerung kommen vom Add-on",group_basis:"Grundfunktionen",group_reinigung:"Reinigung",group_karte:"Karte",group_station:"Station",group_wartung:"Wartung",group_statistik:"Statistik",group_komfort:"Komfort",favorites:"Favoriten",favorite_add:"Als Favorit",favorite_save_title:"Favorit speichern",favorite_name:"Name",favorite_save:"Speichern",favorite_same_name:"Ein Favorit mit diesem Namen wird ersetzt.",favorite_start:"Starten",favorite_plan:"Planen …",favorite_delete:"Löschen",favorite_delete_confirm:"Wirklich löschen?",plan:"Planen",plan_title:"Lauf planen",plan_at:"Start am",plan_plus:"+{hours} Std.",plan_tomorrow:"Morgen {time}",plan_button:"Planen",plan_past:"Der Zeitpunkt liegt in der Vergangenheit.",plan_settings:"Beim Start werden die Einstellungen von jetzt gesetzt.",planned:"Geplant",plan_delete:"Geplanten Lauf löschen",plan_delete_confirm:"Löschen?",today:"Heute",tomorrow:"Morgen",job_rooms:"{count} Räume",job_room:"1 Raum",job_zones:"{count} Zonen",job_zone:"1 Zone",job_spot:"Punkt",no_integration:"Favoriten und Planen brauchen die Integration MOVA Vacuum Card für diesen Sauger."},en:{entity_missing:"Entity {entity} not found.",no_entity:"Please set a vacuum in the configuration (entity: vacuum.…).",entities_found:"{found} of {total} entities found",entities_missing:"Missing",required_missing:"Important entities are missing. Does the add-on run with discovery_set: all?",no_map:"No map yet. It appears once the robot has uploaded its saved map.",battery:"Battery",scope_all:"Whole home",scope_rooms:"Rooms",rooms_hint:"Tap rooms on the map or here",mode:"Mode",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius picks suction and water itself.",customized_active:"Customized cleaning is on: each room uses its own mode, suction and water.",suction:"Suction",water:"Water",repeats:"Passes",max:"Max",clean_all:"Clean everything",clean_rooms:"Clean {count} rooms",clean_room:"Clean 1 room",pause:"Pause",resume:"Resume",stop:"Stop",dock:"Dock",locate:"Locate",skip:"Skip area",clear_warning:"Dismiss",progress:"Progress",now_in:"Now in {room}",locked:"Locked while cleaning",failed:"Command failed: {error}",problem:"Problem",statistics:"Statistics",stat_count:"Cleanings",stat_area:"Total area",stat_time:"Total time",stat_since:"First cleaning",avg_area:"Avg. area",avg_time:"Avg. duration",avg_note:"Average of {count} complete cleanings",chart_title:"Area cleaned in the last {count} cleanings (m²)",chart_hint:"Tap a bar for details",aborted_legend:"Hatched: aborted",recent:"Recent cleanings",aborted:"Aborted",finished:"Done",blocked_one:"1 room not reached",blocked_many:"{count} rooms not reached",no_history:"No cleanings stored yet.",target_rooms:"Rooms",target_zones:"Zone",target_point:"Point",zone_hint:"Drag a rectangle on the map or tap it",zones_clear:"Clear zones",point_hint:"Tap a point on the map",clean_zones:"Clean {count} zones",clean_zone:"Clean 1 zone",clean_spot:"Clean here",goto:"Go there",need_zone:"Draw a zone first",need_point:"Pick a point first",maintenance:"Maintenance",station:"Station",close:"Close",reset:"Reset",reset_confirm:"Sure?",hours_left:"{hours} h left",due:"Due",soon:"Due soon",resets_disabled:"Some reset buttons are disabled in Home Assistant. Enable them on the device under “Entities”.",open_device:"Open device",more_in_panel:"More in the “MOVA” sidebar",wash:"Wash mops",dry:"Dry mops",empty:"Empty bin",drying_now:"Drying, {minutes} min left",auto_empty_mode:"Auto empty",drying_time:"Drying time",washing_mode:"Mop washing",water_temperature:"Water temperature",detergent_a:"Add detergent",clean_water_tank_status:"Clean water",dirty_water_tank_status:"Dirty water",dust_bag_status:"Dust bag",detergent_status:"Detergent",mop_pad:"Mops",self_wash_base_status:"Station",auto_empty_status:"Auto empty",editor_entity:"Vacuum (from the MOVA Local add-on)",editor_name:"Name (optional)",credit:"Data and control come from the add-on",group_basis:"Basics",group_reinigung:"Cleaning",group_karte:"Map",group_station:"Station",group_wartung:"Maintenance",group_statistik:"Statistics",group_komfort:"Comfort",favorites:"Favourites",favorite_add:"Add favourite",favorite_save_title:"Save favourite",favorite_name:"Name",favorite_save:"Save",favorite_same_name:"A favourite with this name will be replaced.",favorite_start:"Start",favorite_plan:"Schedule …",favorite_delete:"Delete",favorite_delete_confirm:"Really delete?",plan:"Schedule",plan_title:"Schedule run",plan_at:"Start at",plan_plus:"+{hours} h",plan_tomorrow:"Tomorrow {time}",plan_button:"Schedule",plan_past:"This time is in the past.",plan_settings:"The current settings are applied at the start.",planned:"Scheduled",plan_delete:"Delete scheduled run",plan_delete_confirm:"Delete?",today:"Today",tomorrow:"Tomorrow",job_rooms:"{count} rooms",job_room:"1 room",job_zones:"{count} zones",job_zone:"1 zone",job_spot:"Spot",no_integration:"Favourites and scheduling need the MOVA Vacuum Card integration for this vacuum."}},De={de:{sweeping:"Saugen",mopping:"Wischen",sweeping_and_mopping:"Saugen & Wischen",mopping_after_sweeping:"Erst saugen, dann wischen",quiet:"Leise",standard:"Standard",strong:"Stark",turbo:"Turbo",slightly_dry:"Leicht feucht",moist:"Feucht",wet:"Nass",off:"Aus",routine_cleaning:"Routine",deep_cleaning:"Gründlich",intelligent:"Intelligent",low_frequency:"Seltener",high_frequency:"Häufiger",light:"Leicht",deep:"Gründlich",ultra_washing:"Intensiv",normal:"Normal",mild:"Lauwarm",warm:"Warm",hot:"Heiß"},en:{sweeping:"Vacuum",mopping:"Mop",sweeping_and_mopping:"Vacuum & mop",mopping_after_sweeping:"Vacuum, then mop",quiet:"Quiet",standard:"Standard",strong:"Strong",turbo:"Turbo",slightly_dry:"Slightly damp",moist:"Damp",wet:"Wet",off:"Off",routine_cleaning:"Routine",deep_cleaning:"Deep",intelligent:"Smart",low_frequency:"Less often",high_frequency:"More often",light:"Light",deep:"Deep",ultra_washing:"Intense",normal:"Normal",mild:"Mild",warm:"Warm",hot:"Hot"}};const Fe={de:{main_brush:"Hauptbürste",side_brush:"Seitenbürste",filter:"Filter",sensor:"Sensoren",wheel:"Räder",mop_pad:"Mopp-Pads",silver_ion:"Silberionen",tank_filter:"Tankfilter",squeegee:"Abzieher",detergent:"Reinigungsmittel",dirty_water_channel:"Schmutzwasserkanal",deodorizer:"Geruchsfilter",water_outlet_filter:"Wasserauslassfilter",onboard_dirty_water_tank:"Schmutzwassertank im Roboter",fluffing_roller:"Flusenwalze",roller_mop_filter:"Rollenmopp-Filter",track_cleaning:"Schienen reinigen",washboard_cleaning:"Waschbrett reinigen",filter_cleaning:"Filter reinigen",antiscalant:"Entkalker"},en:{main_brush:"Main brush",side_brush:"Side brush",filter:"Filter",sensor:"Sensors",wheel:"Wheels",mop_pad:"Mop pads",silver_ion:"Silver ion",tank_filter:"Tank filter",squeegee:"Squeegee",detergent:"Detergent",dirty_water_channel:"Dirty water channel",deodorizer:"Deodorizer",water_outlet_filter:"Water outlet filter",onboard_dirty_water_tank:"Onboard dirty water tank",fluffing_roller:"Fluffing roller",roller_mop_filter:"Roller mop filter",track_cleaning:"Track cleaning",washboard_cleaning:"Washboard cleaning",filter_cleaning:"Filter cleaning",antiscalant:"Antiscalant"}};const Pe={de:{installed:"Eingesetzt",not_installed:"Nicht eingesetzt",low_water:"Wenig Wasser",not_installed_or_full:"Voll oder nicht eingesetzt",check:"Prüfen",disabled:"Aus",low_detergent:"Fast leer",mop_installed:"Eingesetzt",in_station:"In der Station",idle:"Bereit",washing:"Wäscht",drying:"Trocknet",returning:"Fährt zurück",paused:"Pausiert",clean_add_water:"Füllt Wasser nach",returning_to_drain:"Fährt zum Entleeren",returning_for_dry_mop:"Fährt zum Trocknen",active:"Läuft",not_performed:"Nicht ausgeführt"},en:{installed:"Installed",not_installed:"Not installed",not_installed_or_full:"Full or not installed",low_detergent:"Almost empty",in_station:"In the station",idle:"Ready",active:"Running"}};function Le(e){return(e?.locale?.language??e?.language??"de").startsWith("de")?"de":"en"}function He(e){const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}const Oe={main_brush:["unten","main_brush"],side_brush:["unten","side_brush"],sensor:["unten","sensor"],wheel:["unten","wheel"],mop_pad:["unten","mop_pad"],fluffing_roller:["unten","roller"],roller_mop_filter:["unten","roller"],filter:["oben","filter"],filter_cleaning:["oben","filter"],onboard_dirty_water_tank:["oben","onboard_tank"],silver_ion:["station","silver_ion"],tank_filter:["station","tank_filter"],squeegee:["station","squeegee"],detergent:["station","detergent"],dirty_water_channel:["station","channel"],deodorizer:["station","deodorizer"],water_outlet_filter:["station","outlet_filter"],track_cleaning:["station","track"],washboard_cleaning:["station","washboard"],antiscalant:["station","antiscalant"],clean_tank:["station","clean_tank"],dirty_tank:["station","dirty_tank"],dust_bag:["station","dust_bag"]},Ne={main_brush:[80,80,40],side_brush:[36,44,24],sensor:[80,30,62],wheel:[80,92,70],mop_pad:[80,116,44],roller:[80,141,34],filter:[80,87,28],onboard_tank:[80,120,34],silver_ion:[52,41,16],tank_filter:[57,64,18],squeegee:[80,146,36],detergent:[111,95,16],channel:[116,137,16],deodorizer:[103,26,16],outlet_filter:[44,130,12],track:[80,138,58],washboard:[80,132,34],antiscalant:[49,95,16],clean_tank:[57,44,30],dirty_tank:[103,44,30],dust_bag:[80,95,22]},Ue=(e,t)=>e===t?"piece hi":"piece";const qe={unten:function(e){return V`
    <circle class="body" cx="80" cy="80" r="70"></circle>
    <path class="front" d="M80 14 l-6 8 h12 z"></path>
    <g class=${Ue("sensor",e)}>
      <rect x="34" y="24" width="12" height="6" rx="2"></rect>
      <rect x="114" y="24" width="12" height="6" rx="2"></rect>
      <rect x="15" y="58" width="6" height="12" rx="2"></rect>
      <rect x="139" y="58" width="6" height="12" rx="2"></rect>
    </g>
    <g class=${Ue("wheel",e)}>
      <rect x="16" y="76" width="12" height="32" rx="5"></rect>
      <rect x="132" y="76" width="12" height="32" rx="5"></rect>
      <circle cx="80" cy="32" r="6"></circle>
    </g>
    <g class=${Ue("side_brush",e)}>
      <path d="M36 44 L36 22 M36 44 L17 55 M36 44 L55 55" stroke-width="3" stroke-linecap="round"></path>
      <circle cx="36" cy="44" r="5"></circle>
    </g>
    <g class=${Ue("main_brush",e)}>
      <rect x="46" y="72" width="68" height="16" rx="8"></rect>
      <path d="M52 84 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l4 6" fill="none"></path>
    </g>
    <g class=${Ue("mop_pad",e)}>
      <circle cx="56" cy="116" r="16"></circle>
      <circle cx="104" cy="116" r="16"></circle>
      <circle class="inner" cx="56" cy="116" r="8"></circle>
      <circle class="inner" cx="104" cy="116" r="8"></circle>
    </g>
    <g class=${Ue("roller",e)}>
      <rect x="52" y="136" width="56" height="10" rx="5"></rect>
      <path d="M60 136 v10 M70 136 v10 M80 136 v10 M90 136 v10 M100 136 v10" fill="none"></path>
    </g>`},oben:function(e){return V`
    <circle class="body" cx="80" cy="80" r="70"></circle>
    <path class="front" d="M80 14 l-6 8 h12 z"></path>
    <circle class="body" cx="80" cy="38" r="13"></circle>
    <circle class="body" cx="80" cy="38" r="6"></circle>
    <rect class="body" x="44" y="62" width="72" height="74" rx="10"></rect>
    <rect class="body" x="50" y="68" width="60" height="40" rx="6"></rect>
    <g class=${Ue("filter",e)}>
      <rect x="58" y="74" width="44" height="26" rx="3"></rect>
      <path d="M64 74 v26 M70 74 v26 M76 74 v26 M82 74 v26 M88 74 v26 M94 74 v26" fill="none"></path>
    </g>
    <g class=${Ue("onboard_tank",e)}>
      <rect x="50" y="112" width="60" height="18" rx="5"></rect>
      <path d="M56 123 q6 -5 12 0 t12 0 t12 0 t12 0" fill="none"></path>
    </g>`},station:function(e){return V`
    <rect class="body" x="28" y="8" width="104" height="154" rx="12"></rect>
    <g class=${Ue("clean_tank",e)}>
      <rect x="36" y="16" width="42" height="56" rx="6"></rect>
      <path d="M40 30 q5 -4 10 0 t10 0 t10 0 t6 0" fill="none"></path>
    </g>
    <g class=${Ue("silver_ion",e)}><rect x="47" y="33" width="10" height="18" rx="5"></rect></g>
    <g class=${Ue("tank_filter",e)}>
      <rect x="44" y="60" width="26" height="8" rx="2"></rect>
      <path d="M50 60 v8 M56 60 v8 M62 60 v8" fill="none"></path>
    </g>
    <g class=${Ue("dirty_tank",e)}>
      <rect x="82" y="16" width="42" height="56" rx="6"></rect>
      <path d="M86 50 q5 -4 10 0 t10 0 t10 0 t6 0" fill="none"></path>
    </g>
    <g class=${Ue("deodorizer",e)}><rect x="92" y="22" width="22" height="8" rx="3"></rect></g>
    <rect class="body" x="36" y="78" width="88" height="34" rx="6"></rect>
    <g class=${Ue("antiscalant",e)}>
      <rect x="42" y="86" width="14" height="22" rx="4"></rect><rect x="46" y="81" width="6" height="5" rx="1"></rect>
    </g>
    <g class=${Ue("dust_bag",e)}>
      <path d="M64 84 h32 l-3 24 h-26 z"></path><path d="M72 84 v-3 h16 v3" fill="none"></path>
    </g>
    <g class=${Ue("detergent",e)}>
      <rect x="104" y="86" width="14" height="22" rx="4"></rect><rect x="108" y="81" width="6" height="5" rx="1"></rect>
    </g>
    <rect class="body" x="36" y="120" width="88" height="36" rx="6"></rect>
    <g class=${Ue("track",e)}>
      <rect x="31" y="118" width="4" height="40" rx="2"></rect>
      <rect x="125" y="118" width="4" height="40" rx="2"></rect>
    </g>
    <g class=${Ue("outlet_filter",e)}>
      <rect x="39" y="124" width="10" height="12" rx="2"></rect><path d="M39 130 h10 M44 124 v12" fill="none"></path>
    </g>
    <g class=${Ue("washboard",e)}>
      <rect x="52" y="124" width="56" height="16" rx="3"></rect>
      <path d="M58 124 v16 M64 124 v16 M70 124 v16 M76 124 v16 M82 124 v16 M88 124 v16 M94 124 v16 M100 124 v16" fill="none"></path>
    </g>
    <g class=${Ue("squeegee",e)}><rect x="48" y="144" width="64" height="5" rx="2"></rect></g>
    <g class=${Ue("channel",e)}><rect x="112" y="124" width="8" height="26" rx="3"></rect></g>`}};function Be(e,t){const n=Oe[e];if(!n)return;const[i,r]=n,a=Ne[r];return V`<svg class="illustration" viewBox="0 0 160 ${"station"===i?170:160}" role="img" aria-label=${t}>
    ${qe[i](r)}
    ${a?V`<circle class="ring" cx=${a[0]} cy=${a[1]} r=${a[2]}></circle>`:""}
  </svg>`}const Ve={de:{menu:"Menü",tab_parts:"Verbrauchsteile",tab_settings:"Einstellungen",tab_stats:"Statistik",no_robot:"Kein Roboter gefunden. Die Seitenleiste zeigt Roboter, die mit der Integration MOVA Vacuum Card eingerichtet sind.",not_configured:"Dieser Roboter ist nicht in der Integration eingerichtet: kein Archiv, keine Schätzung.",station:"Station",parts:"Teile",summary_due:"{count} fällig",summary_soon:"{count} bald fällig",summary_ok:"Alles in Ordnung",care_replace:"Wechseln",care_clean:"Reinigen",care_refill:"Nachfüllen",done_replace:"Gewechselt",done_clean:"Gereinigt",done_refill:"Nachgefüllt",last_replace:"Zuletzt gewechselt am {date}",last_clean:"Zuletzt gereinigt am {date}",last_refill:"Zuletzt nachgefüllt am {date}",confirm:"Zähler zurücksetzen?",hours_left:"noch {hours} h",due_at:"Fällig etwa am {date}",due:"Fällig",soon:"Bald fällig",estimate:"Schätzung aus {count} Reinigungen der letzten {days} Tage, im Mittel {minutes} min am Tag.",estimate_missing:"Für eine Schätzung des Termins braucht es Reinigungen aus mindestens drei Tagen.",reset_missing:"Einige Knöpfe zum Zurücksetzen sind in Home Assistant deaktiviert. Am Gerät unter „Entitäten“ aktivieren.",tips_note:"Hinweise sind allgemein gehalten; genaue Schritte stehen in der Anleitung des Roboters.",unavailable:"Gerade nicht verfügbar",period:"Zeitraum",from:"von",to:"bis",dnd_note:"Hier steht der erste Zeitraum von „Nicht stören“. Weitere Zeiträume aus der MOVA-App bleiben, wie sie sind.",settings_note:"Änderungen gehen sofort an den Roboter.",no_settings:"Keine Einstellungen gefunden. Läuft das Add-on mit discovery_set: all?",failed:"Befehl fehlgeschlagen: {error}",stat_count:"Reinigungen",stat_area:"Fläche gesamt",stat_time:"Zeit gesamt",stat_since:"Erste Reinigung",archive:"Archiv",archive_count:"{count} Reinigungen gesammelt, die älteste vom {date}.",archive_empty:"Das Archiv ist noch leer. Es sammelt ab jetzt jede Reinigung, auch über die 20 des Add-ons hinaus.",archive_next:"Auswertungen nach Wochen, Räumen und Uhrzeit folgen in einer der nächsten Versionen."},en:{menu:"Menu",tab_parts:"Consumables",tab_settings:"Settings",tab_stats:"Statistics",no_robot:"No robot found. The sidebar shows robots set up with the MOVA Vacuum Card integration.",not_configured:"This robot is not set up in the integration: no archive, no estimate.",station:"Station",parts:"Parts",summary_due:"{count} due",summary_soon:"{count} due soon",summary_ok:"All fine",care_replace:"Replace",care_clean:"Clean",care_refill:"Refill",done_replace:"Replaced",done_clean:"Cleaned",done_refill:"Refilled",last_replace:"Last replaced on {date}",last_clean:"Last cleaned on {date}",last_refill:"Last refilled on {date}",confirm:"Reset counter?",hours_left:"{hours} h left",due_at:"Due around {date}",due:"Due",soon:"Due soon",estimate:"Estimate from {count} cleanings in the last {days} days, on average {minutes} min a day.",estimate_missing:"An estimated date needs cleanings from at least three days.",reset_missing:"Some reset buttons are disabled in Home Assistant. Enable them on the device under “Entities”.",tips_note:"Tips are general; see the robot's manual for exact steps.",unavailable:"Currently unavailable",period:"Period",from:"from",to:"to",dnd_note:"This is the first do-not-disturb period. Further periods from the MOVA app stay as they are.",settings_note:"Changes go to the robot right away.",no_settings:"No settings found. Does the add-on run with discovery_set: all?",failed:"Command failed: {error}",stat_count:"Cleanings",stat_area:"Total area",stat_time:"Total time",stat_since:"First cleaning",archive:"Archive",archive_count:"{count} cleanings collected, the oldest from {date}.",archive_empty:"The archive is still empty. From now on it collects every cleaning, beyond the add-on's 20.",archive_next:"Charts by week, room and time of day follow in one of the next versions."}};function je(e,t,n={}){let i=Ve[Le(e)][t]??Ve.de[t];for(const[e,t]of Object.entries(n))i=i.replace(`{${e}}`,String(t));return i}const Ie={de:{main_brush:"Bürste unten herausnehmen, Haare an den Enden entfernen; sind die Borsten abgenutzt, eine neue einsetzen.",side_brush:"Seitenbürste abziehen oder abschrauben und eine neue aufsetzen.",filter:"Sitzt im Staubbehälter unter dem Deckel. Ausklopfen; nur waschen, wenn er als waschbar gekennzeichnet ist.",filter_cleaning:"Filter aus dem Staubbehälter nehmen und ausklopfen, vor dem Einsetzen ganz trocknen lassen.",sensor:"Kanten- und Absturzsensoren unten am Roboter mit einem weichen, trockenen Tuch abwischen.",wheel:"Haare und Schmutz von den Antriebsrädern und dem Vorderrad entfernen.",mop_pad:"Mopp-Pads abziehen und neue aufsetzen.",fluffing_roller:"Walze herausnehmen, Haare entfernen und abspülen.",roller_mop_filter:"Filter der Wischrolle herausnehmen und abspülen.",onboard_dirty_water_tank:"Schmutzwassertank im Roboter entleeren und ausspülen.",silver_ion:"Silberionen-Modul im Frischwassertank tauschen.",tank_filter:"Filter unten im Frischwassertank tauschen.",squeegee:"Abzieher in der Waschwanne der Station tauschen.",detergent:"Reinigungsmittel in der Station nachfüllen; nur vom Hersteller freigegebenes Mittel.",dirty_water_channel:"Schmutzwasserkanal an der Waschwanne herausnehmen und ausspülen.",deodorizer:"Geruchsfilter am Schmutzwassertank tauschen.",water_outlet_filter:"Filter am Ablauf der Waschwanne herausnehmen und ausspülen.",track_cleaning:"Fahrschienen der Station abwischen.",washboard_cleaning:"Waschbrett aus der Wanne nehmen und abspülen.",antiscalant:"Entkalker in der Station nachfüllen."},en:{main_brush:"Take out the brush and remove hair from the ends; fit a new one when the bristles are worn.",side_brush:"Pull or unscrew the side brush and fit a new one.",filter:"Sits in the dust bin under the lid. Tap it out; only wash it if it is marked washable.",filter_cleaning:"Take the filter out of the dust bin, tap it out and let it dry completely.",sensor:"Wipe the edge and cliff sensors under the robot with a soft, dry cloth.",wheel:"Remove hair and dirt from the drive wheels and the front wheel.",mop_pad:"Pull off the mop pads and fit new ones.",fluffing_roller:"Take out the roller, remove hair and rinse it.",roller_mop_filter:"Take out the roller mop filter and rinse it.",onboard_dirty_water_tank:"Empty and rinse the dirty water tank in the robot.",silver_ion:"Replace the silver ion module in the clean water tank.",tank_filter:"Replace the filter at the bottom of the clean water tank.",squeegee:"Replace the squeegee in the station's washing tray.",detergent:"Refill the detergent in the station; only use approved detergent.",dirty_water_channel:"Take out and rinse the dirty water channel of the washing tray.",deodorizer:"Replace the deodorizer on the dirty water tank.",water_outlet_filter:"Take out and rinse the filter at the washing tray's outlet.",track_cleaning:"Wipe the station's tracks.",washboard_cleaning:"Take the washboard out of the tray and rinse it.",antiscalant:"Refill the antiscalant in the station."}};const Ke=["reinigung","teppich","hindernisse","station","nicht_stoeren","akku","roboter","weitere"],Ge={reinigung:"mdi:broom",teppich:"mdi:rug",hindernisse:"mdi:eye-outline",station:"mdi:home-import-outline",nicht_stoeren:"mdi:sleep",akku:"mdi:battery-charging-outline",roboter:"mdi:robot-vacuum",weitere:"mdi:dots-horizontal-circle-outline"},Ze={de:{reinigung:"Reinigung",teppich:"Teppich",hindernisse:"Hindernisse und KI",station:"Station",nicht_stoeren:"Nicht stören",akku:"Akku und Laden",roboter:"Roboter",weitere:"Weitere"},en:{reinigung:"Cleaning",teppich:"Carpet",hindernisse:"Obstacles and AI",station:"Station",nicht_stoeren:"Do not disturb",akku:"Battery and charging",roboter:"Robot",weitere:"More"}};const Je={cleaning_route:["reinigung","Route","Schnell fährt weitere Bahnen, Standard gründlicher.","Route","Quick uses wider lanes, standard is more thorough."],wetness_level:["reinigung","Wassermenge (fein)","Feinstufe des Wassers beim Wischen, 1 bis 32.","Water level (fine)","Fine water level for mopping, 1 to 32."],mop_temperature:["reinigung","Mopp-Temperatur","Mit warmen Mopps wischen.","Mop temperature","Mop with warm pads."],cleangenius_mode:["reinigung","CleanGenius-Art","Was CleanGenius macht: saugen und wischen oder erst saugen, dann wischen.","CleanGenius mode","What CleanGenius does: vacuum and mop, or mop after vacuuming."],customized_cleaning:["reinigung","Raumweise Einstellungen","Jeder Raum reinigt mit seinen eigenen Einstellungen aus der App.","Per-room settings","Each room cleans with its own settings from the app."],resume_cleaning:["reinigung","Nach dem Laden fortsetzen","Bei leerem Akku laden und danach weiterreinigen.","Resume after charging","Charge when the battery is low, then continue."],tight_mopping:["reinigung","Enges Wischen","Wischt mit engeren Bahnen.","Tight mopping","Mops in tighter lanes."],side_reach:["reinigung","Seitenbürste ausfahren","Die Seitenbürste fährt an Kanten und in Ecken aus.","Side brush reach","The side brush extends at edges and corners."],mop_extend:["reinigung","Mopp ausfahren","Der Mopp fährt an Kanten aus.","Mop extend","The mop extends at edges."],mop_extend_frequency:["reinigung","Mopp ausfahren: wie oft","Wie oft der Mopp an Kanten ausfährt.","Mop extend frequency","How often the mop extends at edges."],gap_cleaning_extension:["reinigung","Spalten wischen","Wischt in schmale Spalten, etwa an Möbelfüßen.","Gap mopping","Mops into narrow gaps, e.g. around furniture legs."],mopping_under_furnitures:["reinigung","Unter Möbeln wischen","Fährt den Mopp unter niedrige Möbel aus.","Mop under furniture","Extends the mop under low furniture."],floor_direction_cleaning:["reinigung","Entlang der Dielen","Reinigt in Richtung der Bodendielen.","Along floorboards","Cleans along the direction of the floorboards."],intelligent_stain_cleaning:["reinigung","Flecken gezielt reinigen","Erkannte Flecken werden gründlicher gewischt.","Stain cleaning","Detected stains are mopped more thoroughly."],stain_avoidance:["reinigung","Flecken umfahren","Fährt um nasse oder klebrige Flecken herum.","Stain avoidance","Drives around wet or sticky stains."],pressurized_cleaning:["reinigung","Mit Druck wischen","Drückt den Mopp stärker auf den Boden.","Pressurized mopping","Presses the mop harder onto the floor."],large_particles_boost:["reinigung","Grobe Partikel","Mehr Saugkraft bei groben Partikeln.","Large particles boost","More suction for large particles."],hair_compression:["reinigung","Haare verdichten","Verdichtet Haare im Staubbehälter.","Hair compression","Compresses hair in the dust bin."],side_brush_carpet_rotate:["reinigung","Seitenbürste auf Teppich","Seitenbürste dreht auch auf Teppich.","Side brush on carpet","Side brush also spins on carpet."],auto_lds_coverage:["reinigung","Lasersensor absenken","Senkt den Lasersensor, um unter niedrige Möbel zu fahren.","Lower laser sensor","Lowers the laser sensor to get under low furniture."],low_lying_area_frequency:["reinigung","Niedrige Bereiche","Wie oft unter niedrigen Möbeln gereinigt wird.","Low-lying areas","How often areas under low furniture are cleaned."],lds_state:["reinigung","Lasersensor angehoben","Lasersensor oben (aus) oder abgesenkt.","Laser sensor raised","Laser sensor up or lowered."],uv_sterilization:["reinigung","UV-Licht","Entkeimt mit UV-Licht während der Reinigung.","UV sterilization","Sterilizes with UV light while cleaning."],water_electrolysis:["reinigung","Elektrolysewasser","Wischt mit elektrolysiertem Wasser.","Electrolysed water","Mops with electrolysed water."],pet_focused_cleaning:["reinigung","Haustierbereiche","Reinigt Futter- und Schlafplätze von Haustieren gründlicher.","Pet areas","Cleans pet feeding and sleeping spots more thoroughly."],carpet_cleaning:["teppich","Teppich mit Mopp","Was der Roboter beim Wischen mit Teppich macht.","Carpet while mopping","What the robot does with carpet while mopping."],carpet_boost:["teppich","Teppich-Turbo","Mehr Saugkraft auf Teppich.","Carpet boost","More suction on carpet."],intensive_carpet_cleaning:["teppich","Teppich gründlich","Teppich in engeren Bahnen saugen.","Deep carpet cleaning","Vacuum carpet in tighter lanes."],clean_carpets_first:["teppich","Teppiche zuerst","Erst Teppiche saugen, dann wischen.","Carpets first","Vacuum carpets first, then mop."],lift_chassis_on_carpet:["teppich","Auf Teppich anheben","Hebt das Gehäuse auf Teppich an.","Lift on carpet","Lifts the chassis on carpet."],close_roller_cover_on_carpet:["teppich","Rollenabdeckung schließen","Schließt die Abdeckung der Wischrolle auf Teppich.","Close roller cover","Closes the mop roller cover on carpet."],obstacle_avoidance:["hindernisse","Hindernisse umfahren","Weicht erkannten Hindernissen aus.","Obstacle avoidance","Avoids detected obstacles."],ai_obstacle_detection:["hindernisse","KI-Hinderniserkennung","Erkennt Kabel, Socken und Ähnliches mit der Kamera.","AI obstacle detection","Detects cables, socks and the like with the camera."],ai_furniture_detection:["hindernisse","Möbel erkennen","Erkennt Möbel und trägt sie in die Karte ein.","Furniture detection","Detects furniture and adds it to the map."],ai_fluid_detection:["hindernisse","Flüssigkeiten erkennen","Erkennt verschüttete Flüssigkeiten.","Fluid detection","Detects spilled liquids."],ai_pet_detection:["hindernisse","Haustiere erkennen","Erkennt Haustiere und ihren Kot.","Pet detection","Detects pets and pet waste."],pet_focused_detection:["hindernisse","Haustier-Fokus","Achtet besonders auf Haustiere.","Pet focus","Pays special attention to pets."],fuzzy_obstacle_detection:["hindernisse","Unklare Hindernisse","Umfährt auch Hindernisse, die nicht sicher erkannt sind.","Uncertain obstacles","Also avoids obstacles it is not sure about."],ai_obstacle_picture:["hindernisse","Fotos von Hindernissen","Speichert Fotos erkannter Hindernisse.","Obstacle photos","Saves photos of detected obstacles."],ai_obstacle_image_upload:["hindernisse","Hindernisfotos hochladen","Lädt Hindernisfotos hoch.","Upload obstacle photos","Uploads obstacle photos."],pet_picture:["hindernisse","Fotos von Haustieren","Speichert Fotos von Haustieren.","Pet photos","Saves photos of pets."],dynamic_obstacle_cleaning:["hindernisse","Nah an Hindernisse","Reinigt nach dem Ausweichen nah am Hindernis.","Close to obstacles","Cleans close to an obstacle after avoiding it."],collision_avoidance:["hindernisse","Sanft anfahren","Weniger Stöße an Möbeln.","Gentle collisions","Fewer bumps into furniture."],intelligent_recognition:["hindernisse","Intelligente Erkennung","Erkennt Bodenarten und Bereiche.","Smart recognition","Recognises floor types and areas."],obstacle_crossing_mode:["hindernisse","Schwellen überwinden","Wie der Roboter über Schwellen klettert.","Threshold crossing","How the robot climbs thresholds."],active_suspension_crossing:["hindernisse","Federung beim Überfahren","Hebt sich beim Überfahren von Schwellen an.","Suspension crossing","Raises itself when crossing thresholds."],human_follow:["hindernisse","Person folgen","Folgt einer Person (Kamera).","Follow person","Follows a person (camera)."],auto_empty_mode:["station","Automatisch absaugen","Wann die Station den Staubbehälter absaugt.","Auto empty","When the station empties the dust bin."],auto_empty_area:["station","Absaugen nach Fläche","Bei „Häufiger“: alle so viele m² absaugen.","Empty after area","With “more often”: empty every this many m²."],washing_mode:["station","Mopp-Wäsche","Wie gründlich die Station die Mopps wäscht.","Mop washing","How thoroughly the station washes the mops."],water_temperature:["station","Wassertemperatur","Temperatur des Waschwassers.","Water temperature","Temperature of the washing water."],drying_time:["station","Trockenzeit","Wie lange die Mopps nach der Reinigung trocknen.","Drying time","How long the mops dry after cleaning."],auto_drying:["station","Automatisch trocknen","Mopps nach der Reinigung trocknen.","Auto drying","Dry the mops after cleaning."],smart_drying:["station","Intelligent trocknen","Trockenzeit nach Feuchte wählen.","Smart drying","Choose drying time by humidity."],silent_drying:["station","Leise trocknen","Trocknet leiser, dafür länger.","Silent drying","Dries more quietly but longer."],hot_washing:["station","Heiß waschen","Mopps mit heißem Wasser waschen.","Hot washing","Wash mops with hot water."],self_clean_enabled:["station","Mopps zwischendurch waschen","Die Station wäscht die Mopps während der Reinigung.","Wash mops during cleaning","The station washes the mops during cleaning."],self_clean_frequency:["station","Waschen: wann","Nach Fläche, Zeit, Raum oder intelligent.","Washing: when","By area, time, room or smart."],self_clean_area:["station","Waschen nach Fläche","Mopps alle so viele m² waschen.","Wash after area","Wash mops every this many m²."],self_clean_time:["station","Waschen nach Zeit","Mopps alle so viele Minuten waschen.","Wash after time","Wash mops every this many minutes."],smart_mop_washing:["station","Intelligent waschen","Wäscht nach Verschmutzung.","Smart mop washing","Washes by how dirty the mops are."],auto_mount_mop:["station","Mopps automatisch anbringen","Mopps in der Station ab- und anlegen.","Auto mop mounting","Detach and attach mops in the station."],auto_change_mop:["station","Mopps wechseln","Wechselt die Mopps automatisch.","Auto mop change","Changes the mops automatically."],auto_water_refilling:["station","Wasser nachfüllen","Füllt Wasser automatisch nach (Festwasseranschluss).","Auto water refill","Refills water automatically (plumbed)."],auto_add_detergent:["station","Reinigungsmittel zugeben","Gibt Reinigungsmittel automatisch zu.","Auto add detergent","Adds detergent automatically."],mopping_with_detergent:["station","Mit Reinigungsmittel wischen","Reinigungsmittel ins Wischwasser.","Mop with detergent","Detergent in the mopping water."],detergent_a:["station","Reinigungsmittel (Fach A)","Reinigungsmittel aus Fach A zugeben.","Detergent (tank A)","Add detergent from tank A."],detergent_b:["station","Reinigungsmittel (Fach B)","Menge aus Fach B.","Detergent (tank B)","Amount from tank B."],detergent_c:["station","Reinigungsmittel (Fach C)","Menge aus Fach C.","Detergent (tank C)","Amount from tank C."],dust_bag_drying:["station","Staubbeutel trocknen","Trocknet den Staubbeutel gegen Gerüche.","Dust bag drying","Dries the dust bag against odours."],dnd:["nicht_stoeren","Nicht stören","In dieser Zeit startet der Roboter nicht von selbst.","Do not disturb","The robot does not start on its own in this time."],dnd_start:["nicht_stoeren","Beginn","","Start",""],dnd_end:["nicht_stoeren","Ende","","End",""],dnd_reduce_volume:["nicht_stoeren","Leiser","Ansagen leiser.","Lower volume","Quieter voice prompts."],dnd_disable_resume_cleaning:["nicht_stoeren","Nicht fortsetzen","Nach dem Laden nicht weiterreinigen.","Do not resume","Do not continue after charging."],dnd_disable_auto_empty:["nicht_stoeren","Nicht absaugen","Die Station saugt nicht ab.","No auto empty","The station does not empty."],battery_charge_level:["akku","Laden bis","Schont den Akku, wenn nicht ganz voll geladen wird.","Charge up to","Saves the battery when not charged fully."],auto_charging:["akku","Intelligent laden","Lädt nur so weit, wie für die nächste Reinigung nötig.","Smart charging","Charges only as far as needed for the next clean."],off_peak_charging:["akku","Laden außerhalb der Spitzenzeit","Lädt bevorzugt im gewählten Zeitraum.","Off-peak charging","Prefers charging in the chosen period."],off_peak_charging_start:["akku","Beginn","","Start",""],off_peak_charging_end:["akku","Ende","","End",""],volume:["roboter","Lautstärke","Lautstärke der Ansagen.","Volume","Volume of voice prompts."],voice_assistant:["roboter","Sprachassistent","Reagiert auf Sprachbefehle.","Voice assistant","Responds to voice commands."],voice_assistant_language:["roboter","Sprache des Assistenten","","Assistant language",""],child_lock:["roboter","Kindersicherung","Sperrt die Tasten am Roboter.","Child lock","Locks the buttons on the robot."],ring_light_always_on:["roboter","Ringlicht immer an","","Ring light always on",""],fill_light:["roboter","Zusatzlicht","Licht für die Kamera im Dunkeln.","Fill light","Light for the camera in the dark."],map_saving:["roboter","Karte speichern","Speichert die Karte dauerhaft.","Save map","Keeps the map."],video_prompt_level:["roboter","Hinweis bei Video","Wie der Roboter anzeigt, dass jemand zuschaut.","Video prompt","How the robot shows that someone is watching."]},Qe={de:{"cleaning_route.quick":"Schnell","carpet_cleaning.avoidance":"Umfahren","carpet_cleaning.adaptation":"Anpassen","carpet_cleaning.remove_mop":"Mopps ablegen","carpet_cleaning.cross":"Überfahren","carpet_cleaning.ignore":"Ignorieren","cleangenius_mode.vacuum_and_mop":"Saugen & Wischen","cleangenius_mode.mop_after_vacuum":"Erst saugen, dann wischen","auto_lds_coverage.security":"Vorsichtig","auto_lds_coverage.extreme":"Maximal","low_lying_area_frequency.weekly":"Wöchentlich","low_lying_area_frequency.daily":"Täglich","obstacle_crossing_mode.hurdle":"Klettern","obstacle_crossing_mode.synchronized_dual_leg":"Mit beiden Beinen","detergent_b.high":"Viel","detergent_c.high":"Viel","mop_extend_frequency.high":"Häufig","video_prompt_level.weak":"Beim Start und Ende","video_prompt_level.strong":"Alle 15 Sekunden","video_prompt_level.quiet":"Nur Licht","self_clean_frequency.by_area":"Nach Fläche","self_clean_frequency.by_time":"Nach Zeit","self_clean_frequency.by_room":"Nach Raum","voice_assistant_language.default":"Standard","voice_assistant_language.german":"Deutsch","voice_assistant_language.english":"Englisch","voice_assistant_language.french":"Französisch","voice_assistant_language.italian":"Italienisch","voice_assistant_language.russian":"Russisch","voice_assistant_language.korean":"Koreanisch","voice_assistant_language.chinese":"Chinesisch"},en:{"cleaning_route.quick":"Quick","carpet_cleaning.avoidance":"Avoid","carpet_cleaning.adaptation":"Adapt","carpet_cleaning.remove_mop":"Remove mops","carpet_cleaning.cross":"Cross","carpet_cleaning.ignore":"Ignore","cleangenius_mode.vacuum_and_mop":"Vacuum & mop","cleangenius_mode.mop_after_vacuum":"Vacuum, then mop","auto_lds_coverage.security":"Careful","auto_lds_coverage.extreme":"Maximum","low_lying_area_frequency.weekly":"Weekly","low_lying_area_frequency.daily":"Daily","obstacle_crossing_mode.hurdle":"Climb","obstacle_crossing_mode.synchronized_dual_leg":"Both legs","detergent_b.high":"High","detergent_c.high":"High","mop_extend_frequency.high":"Often","video_prompt_level.weak":"At start and end","video_prompt_level.strong":"Every 15 seconds","video_prompt_level.quiet":"Light only","self_clean_frequency.by_area":"By area","self_clean_frequency.by_time":"By time","self_clean_frequency.by_room":"By room"}};function Ye(e,t,n){const i=Le(e);return Qe[i][`${t}.${n}`]??Qe.de[`${t}.${n}`]??function(e,t){return De[Le(e)][t]??He(t)}(e,n)}const Xe=new Set(["cleaning_mode","suction_level","mop_pad_humidity","cleangenius","max_suction_power"]),et=new Set(["switch","select","number","text","time"]);function tt(e){return"string"==typeof e&&e?e.trim().toLowerCase().replace(/\s+/g,"_"):void 0}function nt(e){if("number"==typeof e)return Number.isFinite(e)?e:0;const t=parseFloat(String(e??""));return Number.isFinite(t)?t:0}const it=[["teile","mdi:wrench-outline","tab_parts"],["einstellungen","mdi:tune-variant","tab_settings"],["statistik","mdi:chart-bar","tab_stats"]],rt="mova-vacuum-panel",at=/^\d{1,2}:\d{2}(:\d{2})?$/;function st(e){return"de"===Le(e)?"de-DE":"en-GB"}class ot extends le{constructor(){super(...arguments),this.narrow=!1,this._tab="teile",this._draft={},this._archiveKey="",this._onLocation=()=>this._readLocation()}connectedCallback(){super.connectedCallback(),this._readLocation(),window.addEventListener("location-changed",this._onLocation),window.addEventListener("popstate",this._onLocation)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("location-changed",this._onLocation),window.removeEventListener("popstate",this._onLocation),clearTimeout(this._archiveTimer),clearTimeout(this._confirmTimer)}_readLocation(){if(!location.pathname.startsWith("/mova-vacuum"))return;const e=new URLSearchParams(location.search);let t={};try{t=JSON.parse(localStorage.getItem(rt)??"{}")}catch{t={}}const n=e.get("tab")??t.tab;n&&it.some(([e])=>e===n)&&(this._tab=n);const i=e.get("sauger")??t.sauger;i&&(this._vacuum=i)}_choose(e,t){this._vacuum=e,this._tab=t,this._confirm=void 0;try{localStorage.setItem(rt,JSON.stringify({sauger:e,tab:t}))}catch{}const n=new URLSearchParams;e&&n.set("sauger",e),n.set("tab",t),history.replaceState(history.state,"",`${location.pathname}?${n}`)}_current(e){const t=xe(e);return{robots:t,robot:t.find(e=>e.vacuum===this._vacuum)??t[0]}}willUpdate(e){if(!this.hass||!e.has("hass")&&!e.has("_vacuum"))return;const{robot:t}=this._current(this.hass);if(!t?.configured)return;const n=this.hass,i={vacuum:t.vacuum,prefix:we(t.vacuum)},r=ye(n,i,"sensor","cleaning_history"),a=[t.vacuum,r?n.states[r]?.last_updated:"",...Ae.map(([,e])=>ke(n,ye(n,i,"sensor",e))??"")].join("|");if(a===this._archiveKey)return;const s=this._archiveFor!==t.vacuum;this._archiveKey=a,clearTimeout(this._archiveTimer),this._archiveTimer=window.setTimeout(()=>{this._loadArchive(t.vacuum)},s?0:3e3)}async _loadArchive(e){if(this.hass?.callWS)try{const t=await this.hass.callWS({type:"mova_vacuum_card/archiv",sauger:e});if(this._current(this.hass).robot?.vacuum!==e)return;this._archive=t,this._archiveFor=e}catch{this._archiveFor===e&&(this._archive=void 0)}}_archiveOf(e){return this._archiveFor===e?this._archive:void 0}async _call(e,t,n){try{await this.hass.callService(e,t,n)}catch(e){const t=e?.message??String(e);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:je(this.hass,"failed",{error:t})},bubbles:!0,composed:!0}))}}_toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){const e=this.hass;if(!e)return I;const{robots:t,robot:n}=this._current(e),i=this.narrow||"always_hidden"===e.dockedSidebar;return B`
      <div class="toolbar">
        ${i?B`<button class="icon" aria-label=${je(e,"menu")} title=${je(e,"menu")} @click=${this._toggleMenu}>
              <ha-icon icon="mdi:menu"></ha-icon>
            </button>`:I}
        <div class="main-title">MOVA</div>
      </div>
      <div class="content">
        ${n?B`${t.length>1?this._robotChips(e,t,n):I}
              <div class="tabs" role="tablist">
                ${it.map(([t,i,r])=>B`<button
                    role="tab"
                    data-tab=${t}
                    aria-selected=${this._tab===t}
                    class=${this._tab===t?"on":""}
                    @click=${()=>this._choose(n.vacuum,t)}
                  >
                    <ha-icon icon=${i}></ha-icon><span>${je(e,r)}</span>
                  </button>`)}
              </div>
              ${n.configured?I:B`<div class="note"><ha-icon icon="mdi:information-outline"></ha-icon>${je(e,"not_configured")}</div>`}
              ${"teile"===this._tab?this._partsTab(e,n):I}
              ${"einstellungen"===this._tab?this._settingsTab(e,n):I}
              ${"statistik"===this._tab?this._statsTab(e,n):I}`:B`<div class="empty"><ha-icon icon="mdi:robot-vacuum-off"></ha-icon><p>${je(e,"no_robot")}</p></div>`}
        <div class="version">MOVA Vacuum Card ${"0.6.0b1"}</div>
      </div>
    `}_robotChips(e,t,n){return B`<div class="robots">
      ${t.map(t=>{const i=ke(e,t.vacuum);return B`<button
          class="robot ${t.vacuum===n.vacuum?"on":""}"
          data-vacuum=${t.vacuum}
          aria-pressed=${t.vacuum===n.vacuum}
          @click=${()=>this._choose(t.vacuum,this._tab)}
        >
          <ha-icon icon="mdi:robot-vacuum"></ha-icon>
          <span class="robot-name">${t.name}</span>
          ${"cleaning"===i||"returning"===i?B`<span class="dot active"></span>`:I}
        </button>`})}
    </div>`}_partsTab(e,t){const n={vacuum:t.vacuum,prefix:we(t.vacuum)},i=this._archiveOf(t.vacuum),r=ye(e,n,"sensor","cleaning_history"),a=function(e){const t=[];for(const n of Object.values(e??{})){if(!n||"object"!=typeof n||Array.isArray(n))continue;const e=n,i=nt(e.timestamp);i<=0||t.push({start:i,minutes:nt(e.cleaning_time),area:nt(e.cleaned_area),status:tt(e.status),method:tt(e.cleanup_method),completed:"boolean"==typeof e.completed?e.completed:void 0,blocked:e.blocked_rooms&&"object"==typeof e.blocked_rooms?Object.keys(e.blocked_rooms).length:0})}return t.sort((e,t)=>e.start-t.start)}(r?e.states[r]?.attributes:void 0),s=Date.now()/1e3,o=function(e,t,n=30){if(!e.length)return;const i=Math.min(...e.map(e=>e.start)),r=Math.max(t-n*Ce,i),a=(t-r)/Ce,s=e.filter(e=>e.start>=r&&e.start<=t);return a<3||s.length<2?void 0:{perDay:s.reduce((e,t)=>e+t.minutes,0)/a,count:s.length,days:Math.round(a)}}(function(e,t){const n=new Map;for(const e of t)n.set(Math.round(e.start),e.minutes);for(const t of e)n.set(Math.round(t.start),t.minuten??0);return[...n.entries()].map(([e,t])=>({start:e,minutes:t})).sort((e,t)=>e.start-t.start)}(i?.laeufe??[],a),s),l=function(e,t,n,i,r){const a=[];for(const[s,o,l,c]of Ae){const d=ye(e,t,"sensor",o);if(!d)continue;const h=Se(e,d),u=l?Se(e,ye(e,t,"sensor",l)):void 0,p=Ee[s]??{care:"replace",view:"unten"},g=i[s]??[];a.push({part:s,...p,percent:h,hours:u,level:Me(h),reset:ye(e,t,"button",c),due:void 0!==h&&h<=0?void 0:Te(u,n,r),last:g.length?new Date(g[g.length-1]):void 0})}const s={due:0,soon:1,ok:2};return a.sort((e,t)=>s[e.level]-s[t.level]||(e.percent??100)-(t.percent??100))}(e,n,o?.perDay,i?.wechsel??{},s),c=l.filter(e=>"due"===e.level).length,d=l.filter(e=>"soon"===e.level).length,h=Re.filter(([t])=>ye(e,n,"sensor",t));return B`
      <div class="summary">
        ${c?B`<span class="badge due">${je(e,"summary_due",{count:c})}</span>`:I}
        ${d?B`<span class="badge soon">${je(e,"summary_soon",{count:d})}</span>`:I}
        ${c||d||!l.length?I:B`<span class="badge ok">${je(e,"summary_ok")}</span>`}
        <span class="basis">
          ${o?je(e,"estimate",{count:o.count,days:o.days,minutes:Math.round(o.perDay)}):je(e,"estimate_missing")}
        </span>
      </div>
      ${h.length?B`<h2 class="section">${je(e,"station")}</h2>
            <div class="station-grid">
              ${h.map(([t,i])=>{const r=function(e,t,n){return ke(e,ye(e,t,"sensor",n))}(e,n,t),a=function(e,t,n={}){let i=We[Le(e)][t]??We.de[t];for(const[e,t]of Object.entries(n))i=i.replace(`{${e}}`,String(t));return i}(e,t);return B`<div class="station-item ${function(e){return void 0!==e&&ze.has(e)}(r)?"warn":""}" data-sensor=${t}>
                  <div class="pic small">${Be(i,a)}</div>
                  <div>
                    <div class="station-name">${a}</div>
                    <div class="station-value">${void 0===r?"–":function(e,t){return Pe[Le(e)][t]??He(t)}(e,r)}</div>
                  </div>
                </div>`})}
            </div>`:I}
      <h2 class="section">${je(e,"parts")}</h2>
      <div class="parts-grid">${l.map(t=>this._partCard(e,t))}</div>
      <div class="foot">
        ${l.some(e=>!e.reset)?B`<p>${je(e,"reset_missing")}</p>`:I}
        <p>${je(e,"tips_note")}</p>
      </div>
    `}_partCard(e,t){const n=function(e,t){return Fe[Le(e)][t]??He(t)}(e,t.part),i=st(e),r=Math.min(100,Math.max(0,t.percent??0)),a=this._confirm===t.part,s=e=>e.toLocaleDateString(i,{day:"numeric",month:"short",year:e.getFullYear()!==(new Date).getFullYear()?"numeric":void 0});return B`<article class="part ${t.level}" data-part=${t.part}>
      <div class="pic-col">
        <div class="pic">${Be(t.part,n)}</div>
        <span class="care ${t.care}">${function(e,t){return je(e,`care_${t}`)}(e,t.care)}</span>
      </div>
      <div class="part-info">
        <h3>${n}</h3>
        <div class="part-value">
          <span class="percent">${void 0===t.percent?"–":`${t.percent} %`}</span>
          ${"ok"!==t.level?B`<span class="tag">${je(e,t.level)}</span>`:I}
          ${void 0!==t.hours?B`<span class="hours">${je(e,"hours_left",{hours:t.hours})}</span>`:I}
        </div>
        <div class="meter"><div style="width: ${r}%"></div></div>
        ${"due"!==t.level&&t.due?B`<div class="meta"><ha-icon icon="mdi:calendar-clock"></ha-icon>${je(e,"due_at",{date:s(t.due)})}</div>`:I}
        ${t.last?B`<div class="meta"><ha-icon icon="mdi:history"></ha-icon>${function(e,t,n){return je(e,`last_${t}`,{date:n})}(e,t.care,s(t.last))}</div>`:I}
        <p class="tip">${function(e,t){return Ie[Le(e)][t]??""}(e,t.part)}</p>
        ${t.reset?B`<button
              class="reset ${a?"confirm":""}"
              @click=${()=>{clearTimeout(this._confirmTimer),a?(this._confirm=void 0,this._call("button","press",{entity_id:t.reset})):(this._confirm=t.part,this._confirmTimer=window.setTimeout(()=>this._confirm=void 0,5e3))}}
            >
              <ha-icon icon=${a?"mdi:check":"mdi:restore"}></ha-icon>
              ${a?je(e,"confirm"):function(e,t){return je(e,`done_${t}`)}(e,t.care)}
            </button>`:I}
      </div>
    </article>`}_settingsTab(e,t){const n=function(e,t){const n=t.split(".")[1]+"_",i=e.entities?.[t]?.device_id,r=new Set;if(i&&e.entities)for(const t of Object.values(e.entities))t.device_id===i&&r.add(t.entity_id);if(!r.size)for(const t of Object.keys(e.states))t.split(".")[1]?.startsWith(n)&&r.add(t);const a=Object.keys(Je),s=[];for(const t of r){const[i,r]=t.split(".");if(!et.has(i))continue;const o=r.startsWith(n)?r.slice(n.length):a.find(e=>r.endsWith(`_${e}`))??r;if(Xe.has(o))continue;const l=Je[o],c="config"===e.entities?.[t]?.entity_category;(l||c)&&s.push({entityId:t,domain:i,suffix:o,group:l?l[0]:"weitere"})}const o=e=>{const t=a.indexOf(e.suffix);return t<0?a.length:t};return s.sort((e,t)=>Ke.indexOf(e.group)-Ke.indexOf(t.group)||o(e)-o(t)||e.entityId.localeCompare(t.entityId))}(e,t.vacuum);if(!n.length)return B`<div class="note">${je(e,"no_settings")}</div>`;const i=Ke.map(e=>[e,n.filter(t=>t.group===e)]).filter(([,e])=>e.length);return B`<p class="lead">${je(e,"settings_note")}</p>
      <div class="settings-grid">
        ${i.map(([t,n])=>B`<section class="group" data-group=${t}>
            <h2><ha-icon icon=${Ge[t]}></ha-icon>${function(e,t){return Ze[Le(e)][t]}(e,t)}</h2>
            ${this._rows(e,t,n)}
          </section>`)}
      </div>`}_rows(e,t,n){const i=new Map(n.map(e=>[e.suffix,e])),r=new Set,a=[];for(const t of n){if(r.has(t.suffix))continue;const n=/^(.*)_start$/.exec(t.suffix)?.[1],s=n?i.get(`${n}_end`):void 0;s?(r.add(s.suffix),a.push(this._periodRow(e,t,s))):a.push(this._row(e,t))}return"nicht_stoeren"===t&&a.push(B`<p class="group-note">${je(e,"dnd_note")}</p>`),a}_row(e,t){const n=e.states[t.entityId],i=e.entities?.[t.entityId]?.name??He(t.suffix),{name:r,help:a}=function(e,t,n){const i=Je[t];return i?"de"===Le(e)?{name:i[1],help:i[2]}:{name:i[3],help:i[4]}:{name:n,help:""}}(e,t.suffix,i),s=!n||$e.has(n.state),o="number"===t.domain;return B`<div class="row ${o?"wide":""} ${s?"off":""}" data-entity=${t.entityId}>
      <div class="label">
        <div class="name">${r}</div>
        ${a?B`<div class="help">${a}</div>`:I}
        ${s?B`<div class="help warn">${je(e,"unavailable")}</div>`:I}
      </div>
      <div class="control">${n?this._control(e,t,n,s,r):I}</div>
    </div>`}_periodRow(e,t,n){const i=e.states[t.entityId],r=e.states[n.entityId],a=!i||!r||$e.has(i.state)||$e.has(r.state);return B`<div class="row period ${a?"off":""}" data-entity=${t.entityId}>
      <div class="label">
        <div class="name">${je(e,"period")}</div>
        ${a?B`<div class="help warn">${je(e,"unavailable")}</div>`:I}
      </div>
      <div class="control times">
        ${i?this._time(t,i,a,je(e,"from")):I}
        <span class="dash">–</span>
        ${r?this._time(n,r,a,je(e,"to")):I}
      </div>
    </div>`}_control(e,t,n,i,r){const a=t.entityId;switch(t.domain){case"switch":{const e="on"===n.state;return B`<button
          class="switch ${e?"on":""}"
          role="switch"
          aria-checked=${e}
          aria-label=${r}
          ?disabled=${i}
          @click=${()=>this._call("switch",e?"turn_off":"turn_on",{entity_id:a})}
        >
          <span></span>
        </button>`}case"select":{const s=n.attributes.options??[],o=s.map(n=>Ye(e,t.suffix,n));return s.length<=3&&o.join("").length<=16?B`<div class="segmented">
            ${s.map((e,t)=>B`<button
                class=${n.state===e?"on":""}
                aria-pressed=${n.state===e}
                ?disabled=${i}
                @click=${()=>this._call("select","select_option",{entity_id:a,option:e})}
              >
                ${o[t]}
              </button>`)}
          </div>`:B`<select
          aria-label=${r}
          ?disabled=${i}
          .value=${be(n.state)}
          @change=${e=>this._call("select","select_option",{entity_id:a,option:e.target.value})}
        >
          ${s.map((e,t)=>B`<option value=${e} ?selected=${n.state===e}>${o[t]}</option>`)}
        </select>`}case"number":{const t=n.attributes,s=Number(t.min??0),o=Number(t.max??100),l=Number(t.step??1),c=this._draft[a]??Se(e,a)??s,d=t.unit_of_measurement?` ${t.unit_of_measurement}`:"";return B`<div class="slider">
          <input
            type="range"
            aria-label=${r}
            min=${s}
            max=${o}
            step=${l}
            .value=${be(String(c))}
            ?disabled=${i}
            @input=${e=>this._draft={...this._draft,[a]:Number(e.target.value)}}
            @change=${async e=>{await this._call("number","set_value",{entity_id:a,value:Number(e.target.value)});const{[a]:t,...n}=this._draft;this._draft=n}}
          />
          <span class="slider-value">${c.toLocaleString(st(e))}${d}</span>
        </div>`}case"text":case"time":return"time"===t.domain||at.test(n.state)||/_(start|end)$/.test(t.suffix)?this._time(t,n,i,r):B`<input
          type="text"
          aria-label=${r}
          .value=${be(n.state)}
          ?disabled=${i}
          @change=${e=>this._call("text","set_value",{entity_id:a,value:e.target.value})}
        />`;default:return B`<span>${n.state}</span>`}}_time(e,t,n,i){const r=at.test(t.state)?t.state.padStart(5,"0").slice(0,5):"";return B`<input
      type="time"
      aria-label=${i}
      .value=${be(r)}
      ?disabled=${n}
      @change=${t=>{const n=t.target.value;at.test(n)&&("time"===e.domain?this._call("time","set_value",{entity_id:e.entityId,time:`${n.slice(0,5)}:00`}):this._call("text","set_value",{entity_id:e.entityId,value:n.slice(0,5)}))}}
    />`}_statsTab(e,t){const n={vacuum:t.vacuum,prefix:we(t.vacuum)},i=st(e),r=Se(e,ye(e,n,"sensor","cleaning_count")),a=Se(e,ye(e,n,"sensor","total_cleaned_area")),s=Se(e,ye(e,n,"sensor","total_cleaning_time")),o=ke(e,ye(e,n,"sensor","first_cleaning_date")),l=o&&!Number.isNaN(Date.parse(o))?new Date(Date.parse(o)):void 0,c=this._archiveOf(t.vacuum),d=c?.laeufe.length?new Date(1e3*c.laeufe[0].start):void 0,h=(e,t)=>B`<div class="tile"><div class="tile-value">${t}</div><div class="tile-label">${e}</div></div>`;return B`<div class="tiles">
        ${void 0!==r?h(je(e,"stat_count"),r.toLocaleString(i)):I}
        ${void 0!==a?h(je(e,"stat_area"),`${a.toLocaleString(i)} m²`):I}
        ${void 0!==s?h(je(e,"stat_time"),function(e){const t=Math.max(0,Math.round(e));return t<60?`${t} min`:`${Math.floor(t/60).toLocaleString("de-DE")} h ${String(t%60).padStart(2,"0")} min`}(s)):I}
        ${l?h(je(e,"stat_since"),l.toLocaleDateString(i)):I}
      </div>
      ${t.configured?B`<section class="group archive">
            <h2><ha-icon icon="mdi:archive-outline"></ha-icon>${je(e,"archive")}</h2>
            <p>
              ${c&&d?je(e,"archive_count",{count:c.laeufe.length.toLocaleString(i),date:d.toLocaleDateString(i)}):je(e,"archive_empty")}
            </p>
            <p class="help">${je(e,"archive_next")}</p>
          </section>`:I}`}}ot.styles=((e,...t)=>{const n=1===e.length?e[0]:t.reduce((t,n,i)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[i+1],e[0]);return new a(n,e,i)})`
    /* Gescrollt wird das Dokument (das Frontend gibt Panels keine feste Höhe); die Kopfzeile klebt oben. */
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
      --mvp-accent: var(--primary-color, #03a9f4);
      --mvp-card: var(--ha-card-background, var(--card-background-color, #fff));
      --mvp-radius: var(--ha-card-border-radius, 12px);
      --mvp-border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      --mvp-line: color-mix(in srgb, var(--primary-text-color) 45%, transparent);
      --mvp-fill: color-mix(in srgb, var(--primary-text-color) 7%, var(--mvp-card));
      --mvp-due: var(--error-color, #db4437);
      --mvp-soon: var(--warning-color, #ffa000);
      --mvp-ok: var(--success-color, #43a047);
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
    button:focus-visible,
    select:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--mvp-accent);
      outline-offset: 2px;
    }
    ha-icon {
      --mdc-icon-size: 20px;
      flex: none;
    }
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 8px;
      height: var(--header-height, 56px);
      padding: 0 12px;
      box-sizing: border-box;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, #fff);
      border-bottom: var(--app-header-border-bottom, none);
    }
    .toolbar .icon {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
    }
    .toolbar ha-icon {
      --mdc-icon-size: 24px;
    }
    .main-title {
      font-size: 20px;
      font-weight: 400;
      margin-left: 12px;
    }
    :host([narrow]) .main-title {
      margin-left: 4px;
    }
    .content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 16px 16px 32px;
      box-sizing: border-box;
    }
    :host([narrow]) .content {
      padding: 12px 12px 32px;
    }
    .robots {
      display: flex;
      gap: 8px;
      margin-bottom: 12px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .robot {
      display: inline-flex;
      align-items: center;
      flex: 0 1 auto;
      min-width: 0;
      gap: 8px;
      min-height: 40px;
      padding: 0 16px 0 12px;
      border-radius: 20px;
      border: var(--mvp-border);
      background: var(--mvp-card);
    }
    .robot.on {
      background: var(--mvp-accent);
      border-color: var(--mvp-accent);
      color: var(--text-primary-color, #fff);
    }
    .robot-name {
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    :host([narrow]) .robot {
      gap: 6px;
      padding: 0 12px 0 10px;
      font-size: 0.95rem;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: currentColor;
    }
    .tabs {
      display: flex;
      gap: 4px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      margin-bottom: 16px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .tabs button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 14px;
      color: var(--secondary-text-color);
      font-weight: 500;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
      white-space: nowrap;
    }
    .tabs button.on {
      color: var(--mvp-accent);
      border-bottom-color: var(--mvp-accent);
    }
    :host([narrow]) .tabs button {
      flex: 1;
      flex-direction: column;
      justify-content: center;
      padding: 8px 4px;
      font-size: 0.8rem;
      gap: 2px;
    }
    .note {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      padding: 12px 14px;
      margin-bottom: 16px;
      border-radius: var(--mvp-radius);
      background: color-mix(in srgb, var(--mvp-accent) 10%, var(--mvp-card));
      line-height: 1.4;
    }
    .note ha-icon {
      color: var(--mvp-accent);
    }
    .empty {
      text-align: center;
      padding: 48px 16px;
      color: var(--secondary-text-color);
    }
    .empty ha-icon {
      --mdc-icon-size: 48px;
    }
    .summary {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 10px;
      margin-bottom: 8px;
    }
    .badge {
      padding: 4px 12px;
      border-radius: 14px;
      font-weight: 600;
      font-size: 0.9rem;
    }
    .badge.due {
      background: color-mix(in srgb, var(--mvp-due) 16%, var(--mvp-card));
      color: var(--mvp-due);
    }
    .badge.soon {
      background: color-mix(in srgb, var(--mvp-soon) 18%, var(--mvp-card));
      color: color-mix(in srgb, var(--mvp-soon) 75%, var(--primary-text-color));
    }
    .badge.ok {
      background: color-mix(in srgb, var(--mvp-ok) 16%, var(--mvp-card));
      color: var(--mvp-ok);
    }
    .basis {
      color: var(--secondary-text-color);
      font-size: 0.9rem;
      flex: 1 1 260px;
    }
    h2.section {
      font-size: 1rem;
      font-weight: 600;
      margin: 20px 0 10px;
      color: var(--secondary-text-color);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .station-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 10px;
    }
    .station-item {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      padding: 10px;
      border-radius: var(--mvp-radius);
      border: var(--mvp-border);
      background: var(--mvp-card);
      --hi: var(--mvp-accent);
    }
    .station-item.warn {
      --hi: var(--mvp-soon);
      border-color: var(--mvp-soon);
    }
    .station-name {
      font-weight: 500;
    }
    .station-value {
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .station-item.warn .station-value {
      color: color-mix(in srgb, var(--mvp-soon) 75%, var(--primary-text-color));
      font-weight: 600;
    }
    .parts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
      gap: 12px;
    }
    .part {
      display: flex;
      gap: 14px;
      padding: 14px;
      border-radius: var(--mvp-radius);
      border: var(--mvp-border);
      background: var(--mvp-card);
      box-shadow: var(--ha-card-box-shadow, none);
      --hi: var(--mvp-accent);
    }
    .part.soon {
      --hi: var(--mvp-soon);
    }
    .part.due {
      --hi: var(--mvp-due);
      border-color: color-mix(in srgb, var(--mvp-due) 60%, transparent);
    }
    .pic {
      flex: none;
      width: 96px;
      height: 96px;
      padding: 6px;
      box-sizing: border-box;
      border-radius: 12px;
      background: color-mix(in srgb, var(--primary-text-color) 4%, var(--mvp-card));
    }
    .pic.small {
      width: 64px;
      height: 64px;
      padding: 4px;
    }
    .pic-col {
      flex: none;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .illustration {
      width: 100%;
      height: 100%;
      display: block;
    }
    .illustration .body {
      fill: var(--mvp-fill);
      stroke: var(--mvp-line);
      stroke-width: 1.5;
    }
    .illustration .front {
      fill: var(--mvp-line);
    }
    .illustration .piece {
      fill: color-mix(in srgb, var(--primary-text-color) 14%, var(--mvp-card));
      stroke: var(--mvp-line);
      stroke-width: 1.2;
      opacity: 0.75;
    }
    .illustration .piece .inner {
      fill: var(--mvp-fill);
    }
    .illustration .piece.hi {
      fill: color-mix(in srgb, var(--hi) 55%, var(--mvp-card));
      stroke: var(--hi);
      stroke-width: 2;
      opacity: 1;
    }
    .illustration .ring {
      fill: none;
      stroke: var(--hi);
      stroke-width: 2;
      stroke-dasharray: 5 4;
      opacity: 0.7;
    }
    .part-info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .part-info h3 {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 600;
      line-height: 1.3;
      overflow-wrap: anywhere;
      hyphens: auto;
    }
    .care {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 10px;
      background: var(--mvp-fill);
      color: var(--secondary-text-color);
    }
    .part-value {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 4px 10px;
    }
    .percent {
      font-size: 1.4rem;
      font-weight: 600;
      color: var(--hi);
    }
    .part.ok .percent {
      color: var(--primary-text-color);
    }
    .tag {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--hi);
    }
    .hours {
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .meter {
      height: 6px;
      border-radius: 3px;
      background: var(--mvp-fill);
      overflow: hidden;
    }
    .meter > div {
      height: 100%;
      border-radius: 3px;
      background: var(--hi);
    }
    .meta {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.9rem;
      color: var(--secondary-text-color);
    }
    .meta ha-icon {
      --mdc-icon-size: 16px;
    }
    .tip {
      margin: 2px 0 0;
      font-size: 0.85rem;
      line-height: 1.4;
      color: var(--secondary-text-color);
    }
    .reset {
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 2px;
      padding: 6px 12px 6px 10px;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #e0e0e0);
      font-weight: 500;
      font-size: 0.9rem;
    }
    .reset ha-icon {
      --mdc-icon-size: 18px;
    }
    .reset.confirm {
      background: var(--mvp-accent);
      border-color: var(--mvp-accent);
      color: var(--text-primary-color, #fff);
    }
    .foot {
      margin-top: 16px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .foot p {
      margin: 4px 0;
    }
    .lead {
      margin: 0 0 12px;
      color: var(--secondary-text-color);
    }
    .settings-grid {
      columns: 2 340px;
      column-gap: 12px;
    }
    .group {
      break-inside: avoid;
      display: block;
      margin-bottom: 12px;
      padding: 4px 16px 8px;
      border-radius: var(--mvp-radius);
      border: var(--mvp-border);
      background: var(--mvp-card);
      box-shadow: var(--ha-card-box-shadow, none);
    }
    .group h2 {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.05rem;
      font-weight: 600;
      margin: 12px 0 4px;
    }
    .group h2 ha-icon {
      color: var(--mvp-accent);
    }
    .row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 0;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }
    .group h2 + .row {
      border-top: none;
    }
    .row.wide {
      flex-wrap: wrap;
    }
    .row.wide .control {
      flex: 1 1 100%;
      max-width: none;
    }
    .row.period {
      flex-wrap: wrap;
    }
    .row.period .label {
      flex: 1 0 auto;
    }
    .row.period .control {
      max-width: none;
      margin-left: auto;
    }
    .label {
      flex: 1;
      min-width: 0;
    }
    .name {
      font-weight: 500;
    }
    .help {
      font-size: 0.85rem;
      color: var(--secondary-text-color);
      line-height: 1.35;
      margin-top: 2px;
    }
    .help.warn {
      color: var(--mvp-soon);
    }
    .control {
      flex: none;
      max-width: 60%;
    }
    .group-note {
      margin: 4px 0 8px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
      line-height: 1.4;
    }
    .switch {
      position: relative;
      width: 44px;
      height: 26px;
      border-radius: 13px;
      background: color-mix(in srgb, var(--primary-text-color) 25%, var(--mvp-card));
      transition: background 0.15s;
    }
    .switch span {
      position: absolute;
      top: 3px;
      left: 3px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      transition: transform 0.15s;
    }
    .switch.on {
      background: var(--mvp-accent);
    }
    .switch.on span {
      transform: translateX(18px);
    }
    .segmented {
      display: inline-flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 2px;
      padding: 2px;
      border-radius: 18px;
      background: var(--mvp-fill);
    }
    .segmented button {
      padding: 6px 12px;
      border-radius: 16px;
      font-size: 0.9rem;
    }
    .segmented button.on {
      background: var(--mvp-accent);
      color: var(--text-primary-color, #fff);
      font-weight: 500;
    }
    select,
    input[type="time"],
    input[type="text"] {
      font: inherit;
      color: inherit;
      padding: 6px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--mvp-card);
      max-width: 100%;
    }
    select {
      min-width: 140px;
    }
    .times {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .slider {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .slider input {
      flex: 1;
      accent-color: var(--mvp-accent);
    }
    .slider-value {
      min-width: 64px;
      text-align: right;
      font-variant-numeric: tabular-nums;
      font-weight: 500;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: 10px;
      margin-bottom: 12px;
    }
    .tile {
      padding: 14px;
      border-radius: var(--mvp-radius);
      border: var(--mvp-border);
      background: var(--mvp-card);
    }
    .tile-value {
      font-size: 1.4rem;
      font-weight: 600;
    }
    .tile-label {
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .archive p {
      margin: 8px 0;
    }
    .version {
      margin-top: 24px;
      text-align: center;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
      opacity: 0.7;
    }
  `,e([ue({attribute:!1})],ot.prototype,"hass",void 0),e([ue({type:Boolean,reflect:!0})],ot.prototype,"narrow",void 0),e([ue({attribute:!1})],ot.prototype,"route",void 0),e([ue({attribute:!1})],ot.prototype,"panel",void 0),e([pe()],ot.prototype,"_vacuum",void 0),e([pe()],ot.prototype,"_tab",void 0),e([pe()],ot.prototype,"_archive",void 0),e([pe()],ot.prototype,"_archiveFor",void 0),e([pe()],ot.prototype,"_confirm",void 0),e([pe()],ot.prototype,"_draft",void 0),function e(t,n=0){window.customElements.get("home-assistant")||n>=3e4?t():setTimeout(()=>e(t,n+100),100)}(function(){const e=window.customElements;e.get("mova-vacuum-panel")||e.define("mova-vacuum-panel",class extends ot{})});export{ot as MovaVacuumPanel};
