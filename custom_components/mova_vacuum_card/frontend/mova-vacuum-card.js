function e(e,t,n,i){var a,s=arguments.length,o=s<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,n):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,t,n,i);else for(var r=e.length-1;r>=0;r--)(a=e[r])&&(o=(s<3?a(o):s>3?a(t,n,o):a(t,n))||o);return s>3&&o&&Object.defineProperty(t,n,o),o}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,n=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let s=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(n&&void 0===e){const n=void 0!==t&&1===t.length;n&&(e=a.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&a.set(t,e))}return e}toString(){return this.cssText}};const o=(e,...t)=>{const n=1===e.length?e[0]:t.reduce((t,n,i)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[i+1],e[0]);return new s(n,e,i)},r=n?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const n of e.cssRules)t+=n.cssText;return(e=>new s("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:u,getPrototypeOf:p}=Object,_=globalThis,m=_.trustedTypes,g=m?m.emptyScript:"",f=_.reactiveElementPolyfillSupport,v=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=null!==e;break;case Number:n=null===e?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch(e){n=null}}return n}},$=(e,t)=>!c(e,t),y={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),_.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=y){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(e,n,t);void 0!==i&&l(this.prototype,e,i)}}static getPropertyDescriptor(e,t,n){const{get:i,set:a}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:i,set(t){const s=i?.call(this);a?.call(this,t),this.requestUpdate(e,s,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??y}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=p(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...h(e),...u(e)];for(const n of t)this.createProperty(n,e[n])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const n=this._$Eu(e,t);void 0!==n&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const n=new Set(e.flat(1/0).reverse());for(const e of n)t.unshift(r(e))}else void 0!==e&&t.push(r(e));return t}static _$Eu(e,t){const n=t.attribute;return!1===n?void 0:"string"==typeof n?n:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,i)=>{if(n)e.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const n of i){const i=document.createElement("style"),a=t.litNonce;void 0!==a&&i.setAttribute("nonce",a),i.textContent=n.cssText,e.appendChild(i)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){const n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(void 0!==i&&!0===n.reflect){const a=(void 0!==n.converter?.toAttribute?n.converter:b).toAttribute(t,n.type);this._$Em=e,null==a?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(e,t){const n=this.constructor,i=n._$Eh.get(e);if(void 0!==i&&this._$Em!==i){const e=n.getPropertyOptions(i),a="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=i;const s=a.fromAttribute(t,e.type);this[i]=s??this._$Ej?.get(i)??s,this._$Em=null}}requestUpdate(e,t,n,i=!1,a){if(void 0!==e){const s=this.constructor;if(!1===i&&(a=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??$)(a,t)||n.useDefault&&n.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:i,wrapped:a},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),!0!==a||void 0!==s)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===i&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,n]of e){const{wrapped:e}=n,i=this[t];!0!==e||this._$AL.has(t)||void 0===i||this.C(t,void 0,n,i)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[v("elementProperties")]=new Map,x[v("finalized")]=new Map,f?.({ReactiveElement:x}),(_.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,k=e=>e,z=w.trustedTypes,S=z?z.createPolicy("lit-html",{createHTML:e=>e}):void 0,A="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+M,R=`<${E}>`,C=document,P=()=>C.createComment(""),D=e=>null===e||"object"!=typeof e&&"function"!=typeof e,j=Array.isArray,T="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,W=/>/g,L=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),U=/'/g,F=/"/g,I=/^(?:script|style|textarea|title)$/i,H=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),V=H(1),B=H(2),q=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),G=new WeakMap,Z=C.createTreeWalker(C,129);function J(e,t){if(!j(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(t):t}const Y=(e,t)=>{const n=e.length-1,i=[];let a,s=2===t?"<svg>":3===t?"<math>":"",o=O;for(let t=0;t<n;t++){const n=e[t];let r,c,l=-1,d=0;for(;d<n.length&&(o.lastIndex=d,c=o.exec(n),null!==c);)d=o.lastIndex,o===O?"!--"===c[1]?o=N:void 0!==c[1]?o=W:void 0!==c[2]?(I.test(c[2])&&(a=RegExp("</"+c[2],"g")),o=L):void 0!==c[3]&&(o=L):o===L?">"===c[0]?(o=a??O,l=-1):void 0===c[1]?l=-2:(l=o.lastIndex-c[2].length,r=c[1],o=void 0===c[3]?L:'"'===c[3]?F:U):o===F||o===U?o=L:o===N||o===W?o=O:(o=L,a=void 0);const h=o===L&&e[t+1].startsWith("/>")?" ":"";s+=o===O?n+R:l>=0?(i.push(r),n.slice(0,l)+A+n.slice(l)+M+h):n+M+(-2===l?t:h)}return[J(e,s+(e[n]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),i]};class Q{constructor({strings:e,_$litType$:t},n){let i;this.parts=[];let a=0,s=0;const o=e.length-1,r=this.parts,[c,l]=Y(e,t);if(this.el=Q.createElement(c,n),Z.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(i=Z.nextNode())&&r.length<o;){if(1===i.nodeType){if(i.hasAttributes())for(const e of i.getAttributeNames())if(e.endsWith(A)){const t=l[s++],n=i.getAttribute(e).split(M),o=/([.?@])?(.*)/.exec(t);r.push({type:1,index:a,name:o[2],strings:n,ctor:"."===o[1]?ie:"?"===o[1]?ae:"@"===o[1]?se:ne}),i.removeAttribute(e)}else e.startsWith(M)&&(r.push({type:6,index:a}),i.removeAttribute(e));if(I.test(i.tagName)){const e=i.textContent.split(M),t=e.length-1;if(t>0){i.textContent=z?z.emptyScript:"";for(let n=0;n<t;n++)i.append(e[n],P()),Z.nextNode(),r.push({type:2,index:++a});i.append(e[t],P())}}}else if(8===i.nodeType)if(i.data===E)r.push({type:2,index:a});else{let e=-1;for(;-1!==(e=i.data.indexOf(M,e+1));)r.push({type:7,index:a}),e+=M.length-1}a++}}static createElement(e,t){const n=C.createElement("template");return n.innerHTML=e,n}}function X(e,t,n=e,i){if(t===q)return t;let a=void 0!==i?n._$Co?.[i]:n._$Cl;const s=D(t)?void 0:t._$litDirective$;return a?.constructor!==s&&(a?._$AO?.(!1),void 0===s?a=void 0:(a=new s(e),a._$AT(e,n,i)),void 0!==i?(n._$Co??=[])[i]=a:n._$Cl=a),void 0!==a&&(t=X(e,a._$AS(e,t.values),a,i)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:n}=this._$AD,i=(e?.creationScope??C).importNode(t,!0);Z.currentNode=i;let a=Z.nextNode(),s=0,o=0,r=n[0];for(;void 0!==r;){if(s===r.index){let t;2===r.type?t=new te(a,a.nextSibling,this,e):1===r.type?t=new r.ctor(a,r.name,r.strings,this,e):6===r.type&&(t=new oe(a,this,e)),this._$AV.push(t),r=n[++o]}s!==r?.index&&(a=Z.nextNode(),s++)}return Z.currentNode=C,i}p(e){let t=0;for(const n of this._$AV)void 0!==n&&(void 0!==n.strings?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,i){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=X(this,e,t),D(e)?e===K||null==e||""===e?(this._$AH!==K&&this._$AR(),this._$AH=K):e!==this._$AH&&e!==q&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>j(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==K&&D(this._$AH)?this._$AA.nextSibling.data=e:this.T(C.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:n}=e,i="number"==typeof n?this._$AC(e):(void 0===n.el&&(n.el=Q.createElement(J(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(t);else{const e=new ee(i,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return void 0===t&&G.set(e.strings,t=new Q(e)),t}k(e){j(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let n,i=0;for(const a of e)i===t.length?t.push(n=new te(this.O(P()),this.O(P()),this,this.options)):n=t[i],n._$AI(a),i++;i<t.length&&(this._$AR(n&&n._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ne{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,i,a){this.type=1,this._$AH=K,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=a,n.length>2||""!==n[0]||""!==n[1]?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=K}_$AI(e,t=this,n,i){const a=this.strings;let s=!1;if(void 0===a)e=X(this,e,t,0),s=!D(e)||e!==this._$AH&&e!==q,s&&(this._$AH=e);else{const i=e;let o,r;for(e=a[0],o=0;o<a.length-1;o++)r=X(this,i[n+o],t,o),r===q&&(r=this._$AH[o]),s||=!D(r)||r!==this._$AH[o],r===K?e=K:e!==K&&(e+=(r??"")+a[o+1]),this._$AH[o]=r}s&&!i&&this.j(e)}j(e){e===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ie extends ne{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===K?void 0:e}}class ae extends ne{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==K)}}class se extends ne{constructor(e,t,n,i,a){super(e,t,n,i,a),this.type=5}_$AI(e,t=this){if((e=X(this,e,t,0)??K)===q)return;const n=this._$AH,i=e===K&&n!==K||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,a=e!==K&&(n===K||i);i&&this.element.removeEventListener(this.name,this,n),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class oe{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){X(this,e)}}const re=w.litHtmlPolyfillSupport;re?.(Q,te),(w.litHtmlVersions??=[]).push("3.3.3");const ce=globalThis;class le extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,n)=>{const i=n?.renderBefore??t;let a=i._$litPart$;if(void 0===a){const e=n?.renderBefore??null;i._$litPart$=a=new te(t.insertBefore(P(),e),e,void 0,n??{})}return a._$AI(e),a})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}le._$litElement$=!0,le.finalized=!0,ce.litElementHydrateSupport?.({LitElement:le});const de=ce.litElementPolyfillSupport;de?.({LitElement:le}),(ce.litElementVersions??=[]).push("4.2.2");const he={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:$},ue=(e=he,t,n)=>{const{kind:i,metadata:a}=n;let s=globalThis.litPropertyMetadata.get(a);if(void 0===s&&globalThis.litPropertyMetadata.set(a,s=new Map),"setter"===i&&((e=Object.create(e)).wrapped=!0),s.set(n.name,e),"accessor"===i){const{name:i}=n;return{set(n){const a=t.get.call(this);t.set.call(this,n),this.requestUpdate(i,a,e,!0,n)},init(t){return void 0!==t&&this.C(i,void 0,e,t),t}}}if("setter"===i){const{name:i}=n;return function(n){const a=this[i];t.call(this,n),this.requestUpdate(i,a,e,!0,n)}}throw Error("Unsupported decorator location: "+i)};function pe(e){return(t,n)=>"object"==typeof n?ue(e,t,n):((e,t,n)=>{const i=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),i?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function _e(e){return pe({...e,state:!0,attribute:!1})}function me(e,t){return(t,n,i)=>((e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&"object"!=typeof t&&Object.defineProperty(e,t,n),n))(t,n,{get(){return(t=>t.renderRoot?.querySelector(e)??null)(this)}})}const ge=new Set(["cleaning"]);function fe(e){return Math.min(3,Math.max(1,Math.round(e)||1))}const ve=e=>Math.max(-32767,Math.min(32767,Math.round(e)));function be(e){return{x:ve(e.x),y:ve(e.y)}}function $e(e){let[t,n]=e[0]<=e[2]?[e[0],e[2]]:[e[2],e[0]],[i,a]=e[1]<=e[3]?[e[1],e[3]]:[e[3],e[1]];const s=(e,t)=>{if(t-e>100)return[e,t];const n=(e+t)/2;return[n-100,n+100]};return[t,n]=s(t,n),[i,a]=s(i,a),[ve(t),ve(i),ve(n),ve(a)]}const ye=(e,t,n)=>({domain:"vacuum",service:"send_command",data:{entity_id:e,command:t,params:n}});function xe(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function we(e){return Array.isArray(e)?e.filter(e=>"number"==typeof e):[]}const ke=new Set(["unavailable","unknown"]);function ze(e,t){if(!t)return;const n=e.states[t]?.state;return void 0===n||ke.has(n)?void 0:n}function Se(e,t){const n=ze(e,t);if(void 0===n)return;const i=Number(n);return Number.isFinite(i)?i:void 0}const Ae={de:{entity_missing:"Entität {entity} nicht gefunden.",no_entity:"Bitte in der Konfiguration einen Sauger angeben (entity: vacuum.…).",entities_found:"{found} von {total} Entitäten gefunden",entities_missing:"Fehlt",required_missing:"Wichtige Entitäten fehlen. Läuft das Add-on mit discovery_set: all?",no_map:"Noch keine Karte. Sie erscheint, sobald der Roboter seine gespeicherte Karte hochgeladen hat.",battery:"Akku",scope_all:"Ganze Wohnung",scope_rooms:"Räume",rooms_hint:"Räume auf der Karte oder hier antippen",mode:"Modus",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius wählt Saugkraft und Wasser selbst.",customized_active:"Raumweise Einstellungen sind an: Jeder Raum reinigt mit eigenem Modus, eigener Saugkraft und eigenem Wasser.",suction:"Saugkraft",water:"Wasser",repeats:"Durchgänge",max:"Max",clean_all:"Alles reinigen",clean_rooms:"{count} Räume reinigen",clean_room:"1 Raum reinigen",pause:"Pause",resume:"Fortsetzen",stop:"Stopp",dock:"Zur Station",locate:"Finden",skip:"Bereich überspringen",clear_warning:"Bestätigen",progress:"Fortschritt",now_in:"Gerade in {room}",locked:"Während der Reinigung gesperrt",failed:"Befehl fehlgeschlagen: {error}",problem:"Problem",statistics:"Statistik",stat_count:"Reinigungen",stat_area:"Fläche gesamt",stat_time:"Zeit gesamt",stat_since:"Erste Reinigung",avg_area:"Ø Fläche",avg_time:"Ø Dauer",avg_note:"Mittel aus {count} vollständigen Reinigungen",chart_title:"Gereinigte Fläche der letzten {count} Reinigungen (m²)",chart_hint:"Balken antippen für Details",aborted_legend:"Schraffiert: abgebrochen",recent:"Letzte Reinigungen",aborted:"Abgebrochen",finished:"Fertig",blocked_one:"1 Raum nicht erreicht",blocked_many:"{count} Räume nicht erreicht",no_history:"Noch keine Reinigungen gespeichert.",target_rooms:"Räume",target_zones:"Zone",target_point:"Punkt",zone_hint:"Rechteck auf der Karte aufziehen oder antippen",zones_clear:"Zonen löschen",point_hint:"Punkt auf der Karte antippen",clean_zones:"{count} Zonen reinigen",clean_zone:"1 Zone reinigen",clean_spot:"Hier reinigen",goto:"Hinfahren",need_zone:"Erst eine Zone aufziehen",need_point:"Erst einen Punkt wählen",maintenance:"Wartung",station:"Station",close:"Schließen",reset:"Zurücksetzen",reset_confirm:"Wirklich?",hours_left:"noch {hours} h",due:"Fällig",soon:"Bald fällig",resets_disabled:"Einige Knöpfe zum Zurücksetzen sind in Home Assistant deaktiviert. Am Gerät unter „Entitäten“ aktivieren.",open_device:"Gerät öffnen",more_in_panel:"Mehr in der Seitenleiste „MOVA“",wash:"Mopps waschen",dry:"Mopps trocknen",empty:"Absaugen",drying_now:"Trocknet, noch {minutes} min",auto_empty_mode:"Automatisch absaugen",drying_time:"Trockenzeit",washing_mode:"Mopp-Wäsche",water_temperature:"Wassertemperatur",detergent_a:"Reinigungsmittel zugeben",clean_water_tank_status:"Frischwasser",dirty_water_tank_status:"Schmutzwasser",dust_bag_status:"Staubbeutel",detergent_status:"Reinigungsmittel",mop_pad:"Mopps",self_wash_base_status:"Station",auto_empty_status:"Absaugstation",editor_entity:"Sauger (vom Add-on MOVA Local)",editor_name:"Name (optional)",credit:"Daten und Steuerung kommen vom Add-on",group_basis:"Grundfunktionen",group_reinigung:"Reinigung",group_karte:"Karte",group_station:"Station",group_wartung:"Wartung",group_statistik:"Statistik",group_komfort:"Komfort",favorites:"Favoriten",favorite_add:"Als Favorit",favorite_save_title:"Favorit speichern",favorite_name:"Name",favorite_save:"Speichern",favorite_same_name:"Ein Favorit mit diesem Namen wird ersetzt.",favorite_start:"Starten",favorite_plan:"Planen …",favorite_delete:"Löschen",favorite_delete_confirm:"Wirklich löschen?",plan:"Planen",plan_title:"Lauf planen",plan_at:"Start am",plan_plus:"+{hours} Std.",plan_tomorrow:"Morgen {time}",plan_button:"Planen",plan_past:"Der Zeitpunkt liegt in der Vergangenheit.",plan_settings:"Beim Start werden die Einstellungen von jetzt gesetzt.",planned:"Geplant",plan_delete:"Geplanten Lauf löschen",plan_delete_confirm:"Löschen?",today:"Heute",tomorrow:"Morgen",job_rooms:"{count} Räume",job_room:"1 Raum",job_zones:"{count} Zonen",job_zone:"1 Zone",job_spot:"Punkt",no_integration:"Favoriten und Planen brauchen die Integration MOVA Vacuum Card für diesen Sauger."},en:{entity_missing:"Entity {entity} not found.",no_entity:"Please set a vacuum in the configuration (entity: vacuum.…).",entities_found:"{found} of {total} entities found",entities_missing:"Missing",required_missing:"Important entities are missing. Does the add-on run with discovery_set: all?",no_map:"No map yet. It appears once the robot has uploaded its saved map.",battery:"Battery",scope_all:"Whole home",scope_rooms:"Rooms",rooms_hint:"Tap rooms on the map or here",mode:"Mode",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius picks suction and water itself.",customized_active:"Customized cleaning is on: each room uses its own mode, suction and water.",suction:"Suction",water:"Water",repeats:"Passes",max:"Max",clean_all:"Clean everything",clean_rooms:"Clean {count} rooms",clean_room:"Clean 1 room",pause:"Pause",resume:"Resume",stop:"Stop",dock:"Dock",locate:"Locate",skip:"Skip area",clear_warning:"Dismiss",progress:"Progress",now_in:"Now in {room}",locked:"Locked while cleaning",failed:"Command failed: {error}",problem:"Problem",statistics:"Statistics",stat_count:"Cleanings",stat_area:"Total area",stat_time:"Total time",stat_since:"First cleaning",avg_area:"Avg. area",avg_time:"Avg. duration",avg_note:"Average of {count} complete cleanings",chart_title:"Area cleaned in the last {count} cleanings (m²)",chart_hint:"Tap a bar for details",aborted_legend:"Hatched: aborted",recent:"Recent cleanings",aborted:"Aborted",finished:"Done",blocked_one:"1 room not reached",blocked_many:"{count} rooms not reached",no_history:"No cleanings stored yet.",target_rooms:"Rooms",target_zones:"Zone",target_point:"Point",zone_hint:"Drag a rectangle on the map or tap it",zones_clear:"Clear zones",point_hint:"Tap a point on the map",clean_zones:"Clean {count} zones",clean_zone:"Clean 1 zone",clean_spot:"Clean here",goto:"Go there",need_zone:"Draw a zone first",need_point:"Pick a point first",maintenance:"Maintenance",station:"Station",close:"Close",reset:"Reset",reset_confirm:"Sure?",hours_left:"{hours} h left",due:"Due",soon:"Due soon",resets_disabled:"Some reset buttons are disabled in Home Assistant. Enable them on the device under “Entities”.",open_device:"Open device",more_in_panel:"More in the “MOVA” sidebar",wash:"Wash mops",dry:"Dry mops",empty:"Empty bin",drying_now:"Drying, {minutes} min left",auto_empty_mode:"Auto empty",drying_time:"Drying time",washing_mode:"Mop washing",water_temperature:"Water temperature",detergent_a:"Add detergent",clean_water_tank_status:"Clean water",dirty_water_tank_status:"Dirty water",dust_bag_status:"Dust bag",detergent_status:"Detergent",mop_pad:"Mops",self_wash_base_status:"Station",auto_empty_status:"Auto empty",editor_entity:"Vacuum (from the MOVA Local add-on)",editor_name:"Name (optional)",credit:"Data and control come from the add-on",group_basis:"Basics",group_reinigung:"Cleaning",group_karte:"Map",group_station:"Station",group_wartung:"Maintenance",group_statistik:"Statistics",group_komfort:"Comfort",favorites:"Favourites",favorite_add:"Add favourite",favorite_save_title:"Save favourite",favorite_name:"Name",favorite_save:"Save",favorite_same_name:"A favourite with this name will be replaced.",favorite_start:"Start",favorite_plan:"Schedule …",favorite_delete:"Delete",favorite_delete_confirm:"Really delete?",plan:"Schedule",plan_title:"Schedule run",plan_at:"Start at",plan_plus:"+{hours} h",plan_tomorrow:"Tomorrow {time}",plan_button:"Schedule",plan_past:"This time is in the past.",plan_settings:"The current settings are applied at the start.",planned:"Scheduled",plan_delete:"Delete scheduled run",plan_delete_confirm:"Delete?",today:"Today",tomorrow:"Tomorrow",job_rooms:"{count} rooms",job_room:"1 room",job_zones:"{count} zones",job_zone:"1 zone",job_spot:"Spot",no_integration:"Favourites and scheduling need the MOVA Vacuum Card integration for this vacuum."}},Me={de:{unknown:"Unbekannt",idle:"Bereit",paused:"Pausiert",error:"Fehler",sweeping:"Saugt",mopping:"Wischt",sweeping_and_mopping:"Saugt und wischt",returning:"Fährt zur Station",returning_to_wash:"Fährt zum Mopp-Waschen",returning_install_mop:"Holt die Mopps",returning_remove_mop:"Legt die Mopps ab",returning_auto_empty:"Fährt zum Absaugen",returning_to_drain:"Fährt zum Entleeren",charging:"Lädt",charging_completed:"Geladen",smart_charging:"Lädt (intelligent)",intelligent_recharging:"Lädt nach",drying:"Trocknet die Mopps",washing:"Wäscht die Mopps",washing_paused:"Mopp-Waschen pausiert",auto_emptying:"Saugt den Staubbehälter ab",emptying:"Leert",building:"Erstellt die Karte",upgrading:"Aktualisiert",station_reset:"Station wird zurückgesetzt",water_check:"Prüft das Wasser",clean_add_water:"Füllt Wasser nach",clean_summon:"Saugt (gerufen)",remote_control:"Fernsteuerung",second_cleaning:"Nachwischen",spot_cleaning:"Spot-Reinigung",waiting_for_task:"Wartet auf Auftrag",station_cleaning:"Reinigt die Station",draining:"Entleert",auto_water_draining:"Entleert Wasser",dust_bag_drying:"Trocknet den Staubbeutel",dust_bag_drying_paused:"Staubbeutel-Trocknung pausiert",heading_to_extra_cleaning:"Fährt zur Zusatzreinigung",extra_cleaning:"Zusatzreinigung",shortcut:"Kurzbefehl",initial_deep_cleaning:"Erste Tiefenreinigung",initial_deep_cleaning_paused:"Tiefenreinigung pausiert",sanitizing:"Desinfiziert",sanitizing_with_dry:"Desinfiziert und trocknet",changing_mop:"Wechselt die Mopps",changing_mop_paused:"Mopp-Wechsel pausiert",installing_mop:"Setzt die Mopps ein",uninstalling_mop:"Legt die Mopps ab",entering_dock:"Fährt in die Station",leaving_dock:"Verlässt die Station",clean_water_tank_not_installed:"Frischwassertank fehlt",clean_water_tank_low_water:"Frischwasser fast leer",dirty_water_tank_not_installed_or_full:"Schmutzwassertank voll oder nicht eingesetzt",detergent_low_detergent:"Reinigungsmittel fast leer",dust_bag_not_installed:"Staubbeutel fehlt",dust_bag_check:"Staubbeutel prüfen",low_water:"Wenig Wasser"},en:{idle:"Ready",returning:"Returning to dock",charging_completed:"Charged",auto_emptying:"Emptying dust bin",washing:"Washing mops",drying:"Drying mops"}},Ee={de:{sweeping:"Saugen",mopping:"Wischen",sweeping_and_mopping:"Saugen & Wischen",mopping_after_sweeping:"Erst saugen, dann wischen",quiet:"Leise",standard:"Standard",strong:"Stark",turbo:"Turbo",slightly_dry:"Leicht feucht",moist:"Feucht",wet:"Nass",off:"Aus",routine_cleaning:"Routine",deep_cleaning:"Gründlich",intelligent:"Intelligent",low_frequency:"Seltener",high_frequency:"Häufiger",light:"Leicht",deep:"Gründlich",ultra_washing:"Intensiv",normal:"Normal",mild:"Lauwarm",warm:"Warm",hot:"Heiß"},en:{sweeping:"Vacuum",mopping:"Mop",sweeping_and_mopping:"Vacuum & mop",mopping_after_sweeping:"Vacuum, then mop",quiet:"Quiet",standard:"Standard",strong:"Strong",turbo:"Turbo",slightly_dry:"Slightly damp",moist:"Damp",wet:"Wet",off:"Off",routine_cleaning:"Routine",deep_cleaning:"Deep",intelligent:"Smart",low_frequency:"Less often",high_frequency:"More often",light:"Light",deep:"Deep",ultra_washing:"Intense",normal:"Normal",mild:"Mild",warm:"Warm",hot:"Hot"}};function Re(e,t){return Ee[je(e)][t]??Oe(t)}const Ce={de:{main_brush:"Hauptbürste",side_brush:"Seitenbürste",filter:"Filter",sensor:"Sensoren",wheel:"Räder",mop_pad:"Mopp-Pads",silver_ion:"Silberionen",tank_filter:"Tankfilter",squeegee:"Abzieher",detergent:"Reinigungsmittel",dirty_water_channel:"Schmutzwasserkanal",deodorizer:"Geruchsfilter",water_outlet_filter:"Wasserauslassfilter",onboard_dirty_water_tank:"Schmutzwassertank im Roboter",fluffing_roller:"Flusenwalze",roller_mop_filter:"Rollenmopp-Filter",track_cleaning:"Schienen reinigen",washboard_cleaning:"Waschbrett reinigen",filter_cleaning:"Filter reinigen",antiscalant:"Entkalker"},en:{main_brush:"Main brush",side_brush:"Side brush",filter:"Filter",sensor:"Sensors",wheel:"Wheels",mop_pad:"Mop pads",silver_ion:"Silver ion",tank_filter:"Tank filter",squeegee:"Squeegee",detergent:"Detergent",dirty_water_channel:"Dirty water channel",deodorizer:"Deodorizer",water_outlet_filter:"Water outlet filter",onboard_dirty_water_tank:"Onboard dirty water tank",fluffing_roller:"Fluffing roller",roller_mop_filter:"Roller mop filter",track_cleaning:"Track cleaning",washboard_cleaning:"Washboard cleaning",filter_cleaning:"Filter cleaning",antiscalant:"Antiscalant"}};const Pe={de:{cleaning:"Ganze Wohnung",room_cleaning:"Räume",zone_cleaning:"Zone",spot_cleaning:"Punkt",fast_mapping:"Kartierung",default_mode:"Standard",customized_cleaning:"Raumweise",cleangenius:"CleanGenius",water_stain_cleaning:"Wasserflecken",other:"Sonstiges"},en:{cleaning:"Whole home",room_cleaning:"Rooms",zone_cleaning:"Zone",spot_cleaning:"Spot",default_mode:"Standard",customized_cleaning:"Per room"}};const De={de:{installed:"Eingesetzt",not_installed:"Nicht eingesetzt",low_water:"Wenig Wasser",not_installed_or_full:"Voll oder nicht eingesetzt",check:"Prüfen",disabled:"Aus",low_detergent:"Fast leer",mop_installed:"Eingesetzt",in_station:"In der Station",idle:"Bereit",washing:"Wäscht",drying:"Trocknet",returning:"Fährt zurück",paused:"Pausiert",clean_add_water:"Füllt Wasser nach",returning_to_drain:"Fährt zum Entleeren",returning_for_dry_mop:"Fährt zum Trocknen",active:"Läuft",not_performed:"Nicht ausgeführt"},en:{installed:"Installed",not_installed:"Not installed",not_installed_or_full:"Full or not installed",low_detergent:"Almost empty",in_station:"In the station",idle:"Ready",active:"Running"}};function je(e){return(e?.locale?.language??e?.language??"de").startsWith("de")?"de":"en"}function Te(e,t,n={}){let i=Ae[je(e)][t]??Ae.de[t];for(const[e,t]of Object.entries(n))i=i.replace(`{${e}}`,String(t));return i}function Oe(e){const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}function Ne(e,t){return Me[je(e)][t]??Oe(t)}const We={basis:{state:["sensor","state"],task_status:["sensor","task_status"],battery_level:["sensor","battery_level"],charging_status:["sensor","charging_status"],error:["sensor","error"],problem:["binary_sensor","problem"],clear_warning:["button","clear_warning"]},reinigung:{cleaning_mode:["select","cleaning_mode"],suction_level:["select","suction_level"],max_suction_power:["switch","max_suction_power"],mop_pad_humidity:["select","mop_pad_humidity"],wetness_level:["number","wetness_level"],cleangenius:["select","cleangenius"],cleangenius_mode:["select","cleangenius_mode"],cleaning_route:["select","cleaning_route"],mop_temperature:["select","mop_temperature"],cleaning_progress:["sensor","cleaning_progress"],cleaning_time:["sensor","cleaning_time"],cleaned_area:["sensor","cleaned_area"],current_room:["sensor","current_room"],skip_current_area:["button","skip_current_area"],mop_again_dirty_areas:["button","mop_again_dirty_areas"],customized_cleaning:["switch","customized_cleaning"],shortcuts:["sensor","shortcuts"]},karte:{map:["camera","map"]},station:{self_wash_base_status:["sensor","self_wash_base_status"],clean_water_tank_status:["sensor","clean_water_tank_status"],dirty_water_tank_status:["sensor","dirty_water_tank_status"],dust_bag_status:["sensor","dust_bag_status"],detergent_status:["sensor","detergent_status"],auto_empty_status:["sensor","auto_empty_status"],drying_progress:["sensor","drying_progress"],drying_left:["sensor","drying_left"],mop_pad:["sensor","mop_pad"],self_clean:["button","self_clean"],manual_drying:["button","manual_drying"],start_auto_empty:["button","start_auto_empty"],auto_empty_mode:["select","auto_empty_mode"],drying_time:["select","drying_time"],washing_mode:["select","washing_mode"],water_temperature:["select","water_temperature"],detergent_a:["switch","detergent_a"]},wartung:{main_brush_left:["sensor","main_brush_left"],main_brush_time_left:["sensor","main_brush_time_left"],side_brush_left:["sensor","side_brush_left"],side_brush_time_left:["sensor","side_brush_time_left"],filter_left:["sensor","filter_left"],filter_time_left:["sensor","filter_time_left"],sensor_dirty_left:["sensor","sensor_dirty_left"],sensor_dirty_time_left:["sensor","sensor_dirty_time_left"],wheel_dirty_left:["sensor","wheel_dirty_left"],wheel_dirty_time_left:["sensor","wheel_dirty_time_left"],antiscalant:["sensor","antiscalant"],maintenance:["binary_sensor","maintenance"],reset_main_brush:["button","reset_main_brush"],reset_side_brush:["button","reset_side_brush"],reset_filter:["button","reset_filter"],reset_sensor:["button","reset_sensor"],reset_wheel:["button","reset_wheel"],reset_antiscalant:["button","reset_antiscalant"]},statistik:{cleaning_count:["sensor","cleaning_count"],total_cleaned_area:["sensor","total_cleaned_area"],total_cleaning_time:["sensor","total_cleaning_time"],first_cleaning_date:["sensor","first_cleaning_date"],cleaning_history:["sensor","cleaning_history"]},komfort:{dnd:["switch","dnd"],volume:["number","volume"],child_lock:["switch","child_lock"],schedules:["sensor","schedules"]}},Le=["state","battery_level","cleaning_mode","map"];function Ue(e){return e.slice(e.indexOf(".")+1)}function Fe(e,t,n,i){const a=`${n}.${t.prefix}_${i}`;return a in e.states?a:function(e,t){const n=e.entities?.[t]?.device_id;return n?Object.values(e.entities??{}).filter(e=>e.device_id===n).map(e=>e.entity_id):[]}(e,t.vacuum).find(t=>t.startsWith(`${n}.`)&&t.endsWith(`_${i}`)&&t in e.states)}function Ie(e){return Object.keys(e.states).filter(e=>e.startsWith("vacuum.")).sort((t,n)=>Number(`camera.${Ue(n)}_map`in e.states)-Number(`camera.${Ue(t)}_map`in e.states))}const He=[["main_brush","main_brush_left","main_brush_time_left","reset_main_brush"],["side_brush","side_brush_left","side_brush_time_left","reset_side_brush"],["filter","filter_left","filter_time_left","reset_filter"],["sensor","sensor_dirty_left","sensor_dirty_time_left","reset_sensor"],["wheel","wheel_dirty_left","wheel_dirty_time_left","reset_wheel"],["mop_pad","mop_pad_left","mop_pad_time_left","reset_mop_pad"],["silver_ion","silver_ion_left","silver_ion_time_left","reset_silver_ion"],["tank_filter","tank_filter_left","tank_filter_time_left","reset_tank_filter"],["squeegee","squeegee_left","squeegee_time_left","reset_squeegee"],["detergent","detergent_left","detergent_time_left","reset_detergent"],["dirty_water_channel","dirty_water_channel_dirty_left","dirty_water_channel_dirty_time_left","reset_dirty_water_channel"],["deodorizer","deodorizer_left","deodorizer_time_left","reset_deodorizer"],["water_outlet_filter","water_outlet_filter_dirty_left","water_outlet_filter_dirty_time_left","reset_water_outlet_filter"],["onboard_dirty_water_tank","onboard_dirty_water_tank_left","onboard_dirty_water_tank_time_left","reset_onboard_dirty_water_tank"],["fluffing_roller","fluffing_roller_dirty_left","fluffing_roller_dirty_time_left","reset_fluffing_roller"],["roller_mop_filter","roller_mop_filter_dirty_left","roller_mop_filter_dirty_time_left","reset_roller_mop_filter"],["track_cleaning","track_cleaning_left","track_cleaning_time_left","reset_track_cleaning"],["washboard_cleaning","washboard_cleaning_left","washboard_cleaning_time_left","reset_washboard_cleaning"],["filter_cleaning","filter_cleaning_left","filter_cleaning_time_left","reset_filter_cleaning"],["antiscalant","antiscalant","","reset_antiscalant"]];function Ve(e){return void 0===e?"ok":e<=5?"due":e<=20?"soon":"ok"}function Be(e,t){const n=[];for(const[i,a,s,o]of He){const r=Fe(e,t,"sensor",a);if(!r)continue;const c=Se(e,r);n.push({part:i,percent:c,hours:s?Se(e,Fe(e,t,"sensor",s)):void 0,level:Ve(c),reset:Fe(e,t,"button",o)})}return n}const qe=new Set(["not_installed","low_water","not_installed_or_full","check","low_detergent","no_water_left","no_water_left_after_clean","no_water_for_clean","tank_not_installed"]),Ke=["clean_water_tank_status","dirty_water_tank_status","dust_bag_status","detergent_status","mop_pad","self_wash_base_status","auto_empty_status"];function Ge(e){return void 0!==e&&qe.has(e)}function Ze(e){return"string"==typeof e&&e?e.trim().toLowerCase().replace(/\s+/g,"_"):void 0}function Je(e){if("number"==typeof e)return Number.isFinite(e)?e:0;const t=parseFloat(String(e??""));return Number.isFinite(t)?t:0}function Ye(e){const t=Math.max(0,Math.round(e));if(t<60)return`${t} min`;return`${Math.floor(t/60).toLocaleString("de-DE")} h ${String(t%60).padStart(2,"0")} min`}function Qe(e,t,n){return V`<div class="dlg-head">
    <ha-icon icon=${t}></ha-icon>
    <h2>${Te(e.hass,n)}</h2>
    <button class="icon small" aria-label=${Te(e.hass,"close")} title=${Te(e.hass,"close")} @click=${e.close}>
      <ha-icon icon="mdi:close"></ha-icon>
    </button>
  </div>`}function Xe(e,t){return V`<button class="panel-link" @click=${()=>e.openPanel(t)}>
    <ha-icon icon="mdi:open-in-app"></ha-icon><span>${Te(e.hass,"more_in_panel")}</span>
    <ha-icon icon="mdi:chevron-right"></ha-icon>
  </button>`}function et(e,t){const{hass:n}=e,i=e.confirm===t.part,a=t.percent??0;return V`<div class="part ${t.level}" data-part=${t.part}>
    <div class="part-line">
      <span class="part-name">${function(e,t){return Ce[je(e)][t]??Oe(t)}(n,t.part)}</span>
      ${"ok"!==t.level?V`<span class="tag ${t.level}">${Te(n,t.level)}</span>`:K}
      <span class="part-value">${void 0===t.percent?"–":`${t.percent} %`}</span>
    </div>
    <div class="meter"><div style="width: ${Math.min(100,Math.max(0,a))}%"></div></div>
    <div class="part-line small">
      <span>${void 0!==t.hours?Te(n,"hours_left",{hours:t.hours}):""}</span>
      ${t.reset?V`<button
            class="text ${i?"danger":""}"
            @click=${()=>{i?(e.press(t.reset),e.setConfirm(void 0)):e.setConfirm(t.part)}}
          >
            <ha-icon icon="mdi:restore"></ha-icon>${Te(n,i?"reset_confirm":"reset")}
          </button>`:K}
    </div>
  </div>`}function tt(e,t,n){const i=e.robot.ids[t],a=i?e.hass.states[i]:void 0;if(!a)return K;const s=a.attributes.options??[],o=ke.has(a.state);return V`<div class="row">
    <div class="row-title">${Te(e.hass,n)}</div>
    <div class="segmented ${s.length>4?"wrap":""} ${o?"locked":""}" data-key=${t}>
      ${s.map(t=>V`<button
          class=${a.state===t?"on":""}
          aria-pressed=${a.state===t}
          ?disabled=${o}
          @click=${()=>e.select(i,t)}
        >
          ${Re(e.hass,t)}
        </button>`)}
    </div>
  </div>`}function nt(e,t,n,i){const a=e.robot.ids[t];if(!a)return K;const s=void 0!==ze(e.hass,a)||"unknown"===e.hass.states[a]?.state;return V`<button class="pill" ?disabled=${!s} @click=${()=>e.press(a)}>
    <ha-icon icon=${n}></ha-icon><span>${Te(e.hass,i)}</span>
  </button>`}function it(e){const{hass:t,robot:n}=e,i=ze(t,n.ids.self_wash_base_status),a=Se(t,n.ids.drying_left),s=Se(t,n.ids.drying_progress),o=n.ids.detergent_a,r=o?t.states[o]:void 0;return V`${Qe(e,"mdi:washing-machine","station")}
    <div class="dlg-body">
      <div class="status-grid">
        ${Ke.map(e=>{const i=ze(t,n.ids[e]);return void 0===i?K:V`<div class="status-item ${Ge(i)?"warn":""}" data-status=${e}>
            <span class="status-name">${Te(t,e)}</span>
            <span class="status-value">${function(e,t){return De[je(e)][t]??Oe(t)}(t,i)}</span>
          </div>`})}
      </div>
      ${"drying"===i&&void 0!==a?V`<div class="drying">
            <span>${Te(t,"drying_now",{minutes:a})}</span>
            <div class="meter"><div style="width: ${Math.min(100,s??0)}%"></div></div>
          </div>`:K}
      <div class="pills">
        ${nt(e,"self_clean","mdi:water-sync","wash")}
        ${nt(e,"manual_drying","mdi:weather-windy","dry")}
        ${nt(e,"start_auto_empty","mdi:delete-restore","empty")}
      </div>
      ${tt(e,"auto_empty_mode","auto_empty_mode")} ${tt(e,"washing_mode","washing_mode")}
      ${tt(e,"water_temperature","water_temperature")} ${tt(e,"drying_time","drying_time")}
      ${r?V`<div class="row">
            <div class="row-title">${Te(t,"detergent_a")}</div>
            <div class="segmented" data-key="detergent_a">
              ${["off","on"].map(n=>V`<button
                  class=${r.state===n?"on":""}
                  aria-pressed=${r.state===n}
                  ?disabled=${ke.has(r.state)}
                  @click=${()=>e.toggle(o,"on"===n)}
                >
                  ${Re(t,n)}
                </button>`)}
            </div>
          </div>`:K}
    </div>`}function at(e,t,n=!0){const i=new Date(1e3*t),a="de"===je(e)?"de-DE":"en-GB",s=i.toLocaleDateString(a,{weekday:"short",day:"2-digit",month:"2-digit"});return n?`${s}, ${i.toLocaleTimeString(a,{hour:"2-digit",minute:"2-digit"})}`:s}function st(e,t,n){return V`<div class="tile" data-stat=${n}>
    <span class="tile-value">${t}</span>
    <span class="tile-label">${e}</span>
  </div>`}function ot(e,t){const n=[t.status,t.method&&"default_mode"!==t.method?t.method:void 0].filter(e=>Boolean(e)).map(t=>function(e,t){return Pe[je(e)][t]??Oe(t)}(e,t));return[`${t.area} m²`,Ye(t.minutes),...n].join(" · ")}function rt(e,t){const{hass:n}=e,i=320,a=150,s=30,o=12,r=116,c=function(e){if(e<=0)return 10;const t=Math.pow(10,Math.floor(Math.log10(e)));for(const n of[1,2,2.5,5,10])if(e<=n*t)return n*t;return 10*t}(Math.max(...t.map(e=>e.area))),l=286/t.length,d=Math.min(18,Math.max(4,l-2)),h=e=>128-e/c*r,u=e.selectedRun;return V`<figure class="chart">
    <figcaption>${Te(n,"chart_title",{count:t.length})}</figcaption>
    <svg viewBox="0 0 ${i} ${a}" role="img" aria-label=${Te(n,"chart_title",{count:t.length})}>
      <defs>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" class="hatch-bg"></rect>
          <line x1="0" y1="0" x2="0" y2="5" class="hatch-line"></line>
        </pattern>
      </defs>
      ${[0,c/2,c].map(e=>B`<line class="grid" x1=${s} x2=${316} y1=${h(e)} y2=${h(e)}></line>
          <text class="axis" x=${24} y=${h(e)}>${e.toLocaleString("de-DE")}</text>`)}
      ${t.map((t,i)=>{const a=s+i*l+(l-d)/2,h=Math.max(1,t.area/c*r),p=128-h,_=Math.min(4,d/2,h),m=`M ${a} 128 V ${p+_} Q ${a} ${p} ${a+_} ${p} H ${a+d-_} Q ${a+d} ${p} ${a+d} ${p+_} V 128 Z`,g=void 0!==u&&u!==i;return B`<g class="bar ${!1===t.completed?"aborted":""} ${g?"dim":""}" data-run=${i}>
      <path d=${m}></path>
      ${u===i?B`<text class="value" x=${a+d/2} y=${p-4}>${t.area}</text>`:K}
      <rect class="hit" x=${s+i*l} y=${o} width=${l} height=${138}
        @click=${()=>e.selectRun(u===i?void 0:i)}>
        <title>${at(n,t.start)}: ${ot(n,t)}</title>
      </rect>
    </g>`})}
      <text class="axis date" x=${s} y=${144}>${at(n,t[0].start,!1)}</text>
      <text class="axis date end" x=${316} y=${144}>${at(n,t[t.length-1].start,!1)}</text>
    </svg>
    <div class="chart-foot">
      ${void 0!==u&&t[u]?V`<span class="chart-detail"><b>${at(n,t[u].start)}</b> · ${ot(n,t[u])}</span>`:V`<span>${Te(n,"chart_hint")}</span>`}
      ${t.some(e=>!1===e.completed)?V`<span class="legend"><i class="swatch aborted"></i>${Te(n,"aborted_legend")}</span>`:K}
    </div>
  </figure>`}function ct(e){const{hass:t,robot:n}=e,i=n.ids.cleaning_history,a=function(e){const t=[];for(const n of Object.values(e??{})){if(!n||"object"!=typeof n||Array.isArray(n))continue;const e=n,i=Je(e.timestamp);i<=0||t.push({start:i,minutes:Je(e.cleaning_time),area:Je(e.cleaned_area),status:Ze(e.status),method:Ze(e.cleanup_method),completed:"boolean"==typeof e.completed?e.completed:void 0,blocked:e.blocked_rooms&&"object"==typeof e.blocked_rooms?Object.keys(e.blocked_rooms).length:0})}return t.sort((e,t)=>e.start-t.start)}(i?t.states[i]?.attributes:void 0),s=function(e){const t=e.filter(e=>!1!==e.completed);if(!t.length)return{count:0};const n=e=>t.reduce((t,n)=>t+e(n),0);return{area:Math.round(n(e=>e.area)/t.length),minutes:Math.round(n(e=>e.minutes)/t.length),count:t.length}}(a),o=Se(t,n.ids.cleaning_count),r=Se(t,n.ids.total_cleaned_area),c=Se(t,n.ids.total_cleaning_time),l=ze(t,n.ids.first_cleaning_date),d=l&&!Number.isNaN(Date.parse(l))?Date.parse(l)/1e3:void 0,h="de"===je(t)?"de-DE":"en-GB";return V`${Qe(e,"mdi:chart-bar","statistics")}
    <div class="dlg-body">
      <div class="tiles">
        ${void 0!==o?st(Te(t,"stat_count"),o.toLocaleString(h),"count"):K}
        ${void 0!==r?st(Te(t,"stat_area"),`${r.toLocaleString(h)} m²`,"area"):K}
        ${void 0!==c?st(Te(t,"stat_time"),Ye(c),"time"):K}
        ${void 0!==d?st(Te(t,"stat_since"),new Date(1e3*d).toLocaleDateString(h),"since"):K}
        ${void 0!==s.area?st(Te(t,"avg_area"),`${s.area} m²`,"avg_area"):K}
        ${void 0!==s.minutes?st(Te(t,"avg_time"),Ye(s.minutes),"avg_time"):K}
      </div>
      ${s.count?V`<div class="small-note">${Te(t,"avg_note",{count:s.count})}</div>`:K}
      ${a.length?rt(e,a):V`<div class="small-note">${Te(t,"no_history")}</div>`}
      ${a.length?V`<h3>${Te(t,"recent")}</h3>
            <div class="runs">
              ${[...a].reverse().map(n=>{const i=a.indexOf(n);return V`<button
                  class="run ${e.selectedRun===i?"on":""}"
                  @click=${()=>e.selectRun(e.selectedRun===i?void 0:i)}
                >
                  <ha-icon
                    class=${!1===n.completed?"warn":"ok"}
                    icon=${!1===n.completed?"mdi:alert-circle-outline":"mdi:check-circle-outline"}
                    title=${Te(t,!1===n.completed?"aborted":"finished")}
                  ></ha-icon>
                  <span class="run-main">
                    <span class="run-when">${at(t,n.start)}</span>
                    <span class="run-what">
                      ${ot(t,n)}${!1===n.completed?` · ${Te(t,"aborted")}`:""}
                      ${n.blocked?V` · ${1===n.blocked?Te(t,"blocked_one"):Te(t,"blocked_many",{count:n.blocked})}`:K}
                    </span>
                  </span>
                </button>`})}
            </div>`:K}
      ${Xe(e,"statistik")}
    </div>`}const lt=o`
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
  .panel-link {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 12px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    color: var(--mvc-accent);
    font-weight: 500;
    text-align: left;
  }
  .panel-link span {
    flex: 1;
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
`,dt=[{name:"entity",required:!0,selector:{entity:{domain:"vacuum"}}},{name:"name",selector:{text:{}}}],ht={entity:"editor_entity",name:"editor_name"};class ut extends le{setConfig(e){this._config=e}render(){return this.hass&&this._config?V`<ha-form
      .hass=${this.hass}
      .data=${this._config}
      .schema=${dt}
      .computeLabel=${e=>Te(this.hass,ht[e.name])}
      @value-changed=${this._changed}
    ></ha-form>
    <p class="credit">
      ${Te(this.hass,"credit")}
      <a href="https://github.com/JustAnotherPU/mova-local-ha" target="_blank" rel="noreferrer">MOVA Local</a>
      (JustAnotherPU)
    </p>`:V``}_changed(e){const t={...e.detail.value};t.name||delete t.name,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}}ut.styles=o`
    .credit {
      margin: 16px 0 0;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .credit a {
      color: var(--primary-color);
    }
  `,e([pe({attribute:!1})],ut.prototype,"hass",void 0),e([_e()],ut.prototype,"_config",void 0);const pt="mova_vacuum_card";function _t(e,t){switch(t.ziel){case"raeume":{if(t.raumnamen?.length)return t.raumnamen.join(", ");const n=t.raeume?.length??0;return 1===n?Te(e,"job_room"):Te(e,"job_rooms",{count:n})}case"zonen":{const n=t.zonen?.length??0;return 1===n?Te(e,"job_zone"):Te(e,"job_zones",{count:n})}case"punkt":return Te(e,"job_spot");default:return Te(e,"scope_all")}}const mt=e=>String(e).padStart(2,"0");function gt(e){return`${e.getFullYear()}-${mt(e.getMonth()+1)}-${mt(e.getDate())}T${mt(e.getHours())}:${mt(e.getMinutes())}`}function ft(e){const t=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(e);if(!t)return;const n=new Date(+t[1],+t[2]-1,+t[3],+t[4],+t[5]);return Number.isNaN(n.getTime())?void 0:n}function vt(e,t,n=0){return new Date(e.getFullYear(),e.getMonth(),e.getDate()+1,t,n)}function bt(e,t,n,i){return V`<div class="dlg-head">
    <ha-icon icon=${t}></ha-icon>
    <h2>${n}</h2>
    <button class="icon small" aria-label=${Te(e,"close")} title=${Te(e,"close")} @click=${i}>
      <ha-icon icon="mdi:close"></ha-icon>
    </button>
  </div>`}function $t(e,t){const n=function(e,t){const n=t.einstellungen??{},i=[];return n.cleaning_mode&&i.push(Re(e,n.cleaning_mode)),n.cleangenius&&"off"!==n.cleangenius?i.push(Te(e,"cleangenius")):("on"===n.max_suction_power?i.push(Te(e,"max")):n.suction_level&&i.push(Re(e,n.suction_level)),n.mop_pad_humidity&&"sweeping"!==n.cleaning_mode&&i.push(Re(e,n.mop_pad_humidity))),t.wiederholungen>1&&i.push(`×${t.wiederholungen}`),i.join(" · ")}(e,t);return V`<div class="job-box">
    <div class="job-target">${_t(e,t)}</div>
    ${n?V`<div class="job-settings">${n}</div>`:K}
  </div>`}const yt=o`
  .job-box {
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--mvc-surface);
  }
  .job-target {
    font-weight: 600;
  }
  .job-settings {
    margin-top: 2px;
    font-size: 0.875rem;
    color: var(--secondary-text-color);
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }
  .field input {
    font: inherit;
    font-size: 1rem;
    color: var(--primary-text-color);
    padding: 10px 12px;
    border-radius: 12px;
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    background: var(--card-background-color, #fff);
    color-scheme: light dark;
  }
  .field input:focus {
    outline: 2px solid var(--mvc-accent);
    outline-offset: -1px;
  }
  .quick {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .field-error {
    font-size: 0.85rem;
    color: var(--error-color, #db4437);
  }
  .dlg-hint {
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }
  .dlg-actions {
    display: flex;
    gap: 8px;
  }
  .dlg-body button.primary:disabled {
    opacity: 0.45;
    cursor: default;
  }
  button.text.delete {
    align-self: center;
    color: var(--secondary-text-color);
  }
  button.text.delete.danger {
    color: var(--error-color, #db4437);
  }
`;function xt(e,t){const n=e=>e[0][0]*(e[1][1]*e[2][2]-e[1][2]*e[2][1])-e[0][1]*(e[1][0]*e[2][2]-e[1][2]*e[2][0])+e[0][2]*(e[1][0]*e[2][1]-e[1][1]*e[2][0]),i=n(e);if(Math.abs(i)<1e-12)return;const a=n=>e.map((e,i)=>e.map((e,a)=>a===n?t[i]:e));return[n(a(0))/i,n(a(1))/i,n(a(2))/i]}function wt(e,t=!1){if(!e||e.length<3)return;const[n,i,a]=e.map(e=>t?{from:e.map,to:e.vacuum}:{from:e.vacuum,to:e.map}),s=[n,i,a].map(e=>[e.from.x,e.from.y,1]),o=xt(s,[n.to.x,i.to.x,a.to.x]),r=xt(s,[n.to.y,i.to.y,a.to.y]);return o&&r?{a:o[0],b:o[1],c:o[2],d:r[0],e:r[1],f:r[2]}:void 0}function kt(e,t){return{x:e.a*t.x+e.b*t.y+e.c,y:e.d*t.x+e.e*t.y+e.f}}const zt=(e,t)=>e[t]<<16|e[t+1]<<8|e[t+2],St=(e,t)=>Math.max(e[t],e[t+1],e[t+2])-Math.min(e[t],e[t+1],e[t+2])<25;function At(e,t,n,i,a){const s=new Int16Array(t*n).fill(-1),o=i.map(i=>{const s=kt(a,{x:i.x,y:i.y}),o=kt(a,{x:i.x0,y:i.y0}),r=kt(a,{x:i.x1,y:i.y1});return{colour:Mt(e,t,n,s),box:{x0:Math.min(o.x,r.x),y0:Math.min(o.y,r.y),x1:Math.max(o.x,r.x),y1:Math.max(o.y,r.y)},label:s}}),r=new Map;o.forEach((e,t)=>{e.colour<0||r.set(e.colour,[...r.get(e.colour)??[],t])});for(let i=0;i<n;i++)for(let n=0;n<t;n++){const a=i*t+n,c=4*a;if(e[c+3]<200)continue;if(St(e,c)){s[a]=e[c]<160?-2:-3;continue}const l=r.get(zt(e,c));if(!l){s[a]=-3;continue}if(1===l.length){s[a]=l[0];continue}const d=l.filter(e=>{const t=o[e].box;return n>=t.x0-1&&n<=t.x1+1&&i>=t.y0-1&&i<=t.y1+1}),h=d.length?d:l;let u=h[0],p=1/0;for(const e of h){const t=(o[e].label.x-n)**2+(o[e].label.y-i)**2;t<p&&([u,p]=[e,t])}s[a]=u}return s}function Mt(e,t,n,i){const a=Math.round(i.x),s=Math.round(i.y);for(let i=0;i<=12;i++)for(let o=-i;o<=i;o++)for(let r=-i;r<=i;r++){if(Math.max(Math.abs(r),Math.abs(o))!==i)continue;const c=a+r,l=s+o;if(c<0||l<0||c>=t||l>=n)continue;const d=4*(l*t+c);if(e[d+3]>=200&&!St(e,d))return zt(e,d)}return-1}function Et(e,t){const n=e.trim(),i=/^#([0-9a-f]{6})$/i.exec(n);if(i){const e=parseInt(i[1],16);return[e>>16&255,e>>8&255,255&e]}const a=/^#([0-9a-f]{3})$/i.exec(n);if(a)return[...a[1]].map(e=>parseInt(e+e,16));const s=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(n);return s?[Number(s[1]),Number(s[2]),Number(s[3])]:t}function Rt(e,t,n){return[0,1,2].map(i=>Math.round(e[i]*(1-n)+t[i]*n))}class Ct{constructor(){this.width=0,this.height=0,this._key=""}load(e,t,n,i,a){if(t===this._key)return;this._key=t;const s=new Image;s.onload=()=>{if(t===this._key){this.width=s.naturalWidth,this.height=s.naturalHeight,this.image=s,this.classes=void 0;try{const e=document.createElement("canvas");e.width=this.width,e.height=this.height;const t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(s,0,0);const a=t.getImageData(0,0,this.width,this.height).data;this.classes=At(a,this.width,this.height,n,i)}catch{}a()}},s.onerror=()=>{t===this._key&&(this._key="")},s.src=e}get ready(){return this.width>0}draw(e,t){if(!this.ready)return;e.width!==this.width&&(e.width=this.width),e.height!==this.height&&(e.height=this.height);const n=e.getContext("2d");if(!n)return;if(!this.classes)return n.clearRect(0,0,this.width,this.height),void(this.image&&n.drawImage(this.image,0,0));const i=n.createImageData(this.width,this.height);!function(e,t,n){const i=new Map;for(let a=0;a<e.length;a++){const s=e[a],o=4*a;if(-1===s){t[o+3]=0;continue}let r;-2===s?r=n.wall:-3===s?r=n.floor:(r=i.get(s)??n.room(s),i.set(s,r)),t[o]=r[0],t[o+1]=r[1],t[o+2]=r[2],t[o+3]=255}}(this.classes,i.data,t),n.putImageData(i,0,0)}roomAt(e,t){if(!this.classes)return-1;const n=Math.round(e),i=Math.round(t);if(n<0||i<0||n>=this.width||i>=this.height)return-1;for(let e=0;e<=3;e++)for(let t=-e;t<=e;t++)for(let a=-e;a<=e;a++){const e=n+a,s=i+t;if(e<0||s<0||e>=this.width||s>=this.height)continue;const o=this.classes[s*this.width+e];if(o>=0)return o}return-1}}const Pt="0.6.0b1",Dt={rooms:["#dfe7f2","#e3eedf","#f0e6da","#e8e0f0"],wall:"#9aa3ad",floor:"#eceff2"},jt={rooms:["#3a4555","#3a4a3e","#4c4236","#463e50"],wall:"#6b737d",floor:"#2d3238"},Tt=[67,160,71],Ot={sweeping:"mdi:robot-vacuum",mopping:"mdi:water",sweeping_and_mopping:"mdi:robot-vacuum-variant",mopping_after_sweeping:"mdi:debug-step-over"},Nt={rooms:"mdi:floor-plan",zones:"mdi:selection-drag",point:"mdi:map-marker-radius-outline"};class Wt extends le{constructor(){super(...arguments),this._selected=[],this._repeats=1,this._mapVersion=0,this._target="rooms",this._zones=[],this._planValue="",this._favName="",this._confirmDelete=!1,this._robotKey="",this._painter=new Ct,this._paintedKey=""}static getConfigElement(){return document.createElement("mova-vacuum-card-editor")}static getStubConfig(e){return{entity:Ie(e)[0]??""}}setConfig(e){if(!e||"string"!=typeof e.entity||!e.entity.startsWith("vacuum."))throw new Error("entity: vacuum.… fehlt / missing");e.entity!==this._config?.entity&&(this._selected=[],this._zones=[],this._point=void 0),this._config=e,this._robotKey=""}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_resolved(e){const t=`${this._config.entity}|${Object.keys(e.states).length}|${Object.keys(e.entities??{}).length}`;return this._robot&&t===this._robotKey||(this._robot=function(e,t){const n={vacuum:t,prefix:Ue(t)},i={},a=[];for(const t of Object.values(We))for(const[s,[o,r]]of Object.entries(t)){const t=Fe(e,n,o,r);t?i[s]=t:a.push(s)}return{...n,ids:i,missing:a}}(e,this._config.entity),this._robotKey=t),this._robot}_id(e){return this._robot?.ids[e]}_state(e){return this.hass?ze(this.hass,this._id(e)):void 0}async _call(e,t,n){try{return await this.hass.callService(e,t,n),!0}catch(e){const t=e?.message??String(e);return this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:Te(this.hass,"failed",{error:t})},bubbles:!0,composed:!0})),!1}}_select(e,t){const n=this._id(e);n&&this._call("select","select_option",{entity_id:n,option:t})}_press(e){const t=this._id(e);t&&this._call("button","press",{entity_id:t})}_pressId(e){this._call("button","press",{entity_id:e})}_vacuum(e){this._call("vacuum",e,{entity_id:this._config.entity})}_primary(e){const t=function(e,t){switch(t.kind){case"pause":return{domain:"vacuum",service:"pause",data:{entity_id:e}};case"resume":case"clean_all":return{domain:"vacuum",service:"start",data:{entity_id:e}};case"clean_rooms":return ye(e,"clean_segment",{segments:t.segments,repeats:t.repeats});case"clean_zones":return ye(e,"clean_zone",{zones:t.zones,repeats:t.repeats});case"clean_spot":return ye(e,"clean_spot",{points:[[t.x,t.y]],repeats:t.repeats});case"goto":return ye(e,"goto",{x:t.x,y:t.y});case"none":return}}(this._config.entity,e);t&&this._call(t.domain,t.service,t.data)}_suction(e){const t=this._id("max_suction_power");"max"!==e?(t&&"on"===this._state("max_suction_power")&&this._call("switch","turn_off",{entity_id:t}),this._select("suction_level",e)):t&&this._call("switch","turn_on",{entity_id:t})}render(){const e=this.hass,t=this._config;if(!e||!t)return K;const n=e.states[t.entity];if(!n)return V`<ha-card><div class="warning">${Te(e,"entity_missing",{entity:t.entity})}</div></ha-card>`;const i=this._resolved(e),a=this._mapInfo(e,i),s=function(e,t){let n,i;for(const[a,s]of Object.entries(e.states))a.startsWith("sensor.")&&s.attributes?.sauger===t&&(Array.isArray(s.attributes.favoriten)&&(n=s.attributes.favoriten),Array.isArray(s.attributes.plaene)&&(i=s.attributes.plaene));if(n||i)return{favorites:n??[],plans:i??[]}}(e,t.entity),o=s?this._currentJob(a):void 0;return V`<ha-card>
      ${this._header(e,i)} ${this._problem(e)} ${this._map(e,a)} ${this._rooms(e,a)}
      ${this._favorites(e,s,o)} ${this._progress(e,n.state)} ${this._controls(e)}
      ${this._actions(e,n.state,s,o)} ${this._plans(e,s)}
      ${this._coverage(e,i)} ${this._dialogs(e,i,s)}
    </ha-card>`}_header(e,t){const n=e.states[t.vacuum],i=this._config.name??n.attributes.friendly_name??t.prefix,a=ze(e,t.ids.state),s=Se(e,t.ids.battery_level),o="charging"===a||"smart_charging"===a,r=function(e){switch(e){case"cleaning":case"returning":return"active";case"docked":return"ok";case"paused":return"warn";case"error":return"error";default:return"idle"}}(n.state),c=void 0===s?"mdi:battery-unknown":`mdi:battery${o?"-charging":""}${s>=95?"":`-${Math.max(10,10*Math.round(s/10))}`}`;return V`<div class="header">
      <div class="title">
        <div class="name">${i}</div>
        <div class="status">
          <span class="dot ${r}"></span>
          <span class="state-text">${Ne(e,a??n.state)}</span>
          ${void 0===s?K:V`<span class="battery" title=${Te(e,"battery")}>
                <ha-icon .icon=${c}></ha-icon>${s} %
              </span>`}
        </div>
      </div>
      ${this._headerTools(e,t)}
    </div>`}_headerTools(e,t){const n=Be(e,t),i=function(e){return e.some(e=>"due"===e.level)?"due":e.some(e=>"soon"===e.level)?"soon":"ok"}(n),a=t.ids.self_wash_base_status||t.ids.dust_bag_status||t.ids.clean_water_tank_status,s=!!a&&function(e,t){return Ke.some(n=>Ge(ze(e,t.ids[n])))}(e,t);return V`<div class="tools">
      ${n.length?V`<button
            class="tool"
            data-dialog="maintenance"
            title=${Te(e,"maintenance")}
            aria-label=${Te(e,"maintenance")}
            @click=${()=>this._open("maintenance")}
          >
            <ha-icon icon="mdi:wrench-outline"></ha-icon>
            ${"ok"!==i?V`<span class="badge ${i}"></span>`:K}
          </button>`:K}
      ${a?V`<button
            class="tool"
            data-dialog="station"
            title=${Te(e,"station")}
            aria-label=${Te(e,"station")}
            @click=${()=>this._open("station")}
          >
            <ha-icon icon="mdi:washing-machine"></ha-icon>
            ${s?V`<span class="badge soon"></span>`:K}
          </button>`:K}
      ${t.ids.cleaning_count||t.ids.cleaning_history?V`<button
            class="tool"
            data-dialog="statistics"
            title=${Te(e,"statistics")}
            aria-label=${Te(e,"statistics")}
            @click=${()=>this._open("statistics")}
          >
            <ha-icon icon="mdi:chart-bar"></ha-icon>
          </button>`:K}
    </div>`}_open(e){this._confirmReset=void 0,this._selectedRun=void 0,this._dialog=e}_dialogs(e,t,n){const i={hass:e,robot:t,close:()=>this._dialog=void 0,press:e=>this._pressId(e),select:(e,t)=>{this._call("select","select_option",{entity_id:e,option:t})},toggle:(e,t)=>{this._call("switch",t?"turn_on":"turn_off",{entity_id:e})},confirm:this._confirmReset,setConfirm:e=>this._confirmReset=e,openDevice:()=>this._openDevice(),openPanel:e=>this._navigate(`/mova-vacuum?sauger=${encodeURIComponent(this._config.entity)}&tab=${e}`),selectedRun:this._selectedRun,selectRun:e=>this._selectedRun=e};return V`<dialog @close=${()=>this._dialog=void 0} @click=${this._backdrop}>
      ${"maintenance"===this._dialog?function(e){const t=Be(e.hass,e.robot),n={due:0,soon:1,ok:2},i=[...t].sort((e,t)=>n[e.level]-n[t.level]||(e.percent??100)-(t.percent??100)),a=t.some(e=>!e.reset);return V`${Qe(e,"mdi:wrench-outline","maintenance")}
    <div class="dlg-body">
      ${i.map(t=>et(e,t))}
      ${a?V`<div class="dlg-note">
            <ha-icon icon="mdi:information-outline"></ha-icon>
            <span>${Te(e.hass,"resets_disabled")}</span>
            <button class="text" @click=${e.openDevice}>${Te(e.hass,"open_device")}</button>
          </div>`:K}
      ${Xe(e,"teile")}
    </div>`}(i):K}
      ${"station"===this._dialog?it(i):K}
      ${"statistics"===this._dialog?ct(i):K}
      ${this._jobDialog(e,n)}
    </dialog>`}_currentJob(e){const t=new Map((e?.rooms??[]).map(e=>[e.room_id,e.custom_name||e.name])),n="rooms"!==this._target||this._selected.length?this._repeats:1;return function(e,t,n,i){const a={wiederholungen:Math.min(3,Math.max(1,Math.round(t)||1)),einstellungen:i};switch(e.kind){case"rooms":return e.rooms.length?{ziel:"raeume",raeume:[...e.rooms],raumnamen:e.rooms.map(e=>n(e)??`#${e}`),...a}:{ziel:"alles",...a};case"zones":return e.zones.length?{ziel:"zonen",zonen:e.zones.map($e),...a}:void 0;case"point":return e.point?{ziel:"punkt",punkt:[Math.round(e.point.x),Math.round(e.point.y)],...a}:void 0}}(this._currentTarget(),n,e=>t.get(e),function(e){const t={},n=n=>{const i=e(n);void 0===i||ke.has(i)||(t[n]=i)};n("cleangenius"),n("cleaning_mode");const i=void 0!==t.cleangenius&&"off"!==t.cleangenius;return n("max_suction_power"),i||("on"!==t.max_suction_power&&n("suction_level"),"sweeping"!==t.cleaning_mode&&n("mop_pad_humidity")),t}(e=>this._state(e)))}_favorites(e,t,n){return!t||this._taskRunning()?K:t.favorites.length||n?V`<div class="rooms favorites" aria-label=${Te(e,"favorites")}>
      ${t.favorites.map(t=>V`<button class="chip fav-chip" data-favorite=${t.id} title=${_t(e,t)} @click=${()=>this._openFavorite(t)}>
          <ha-icon icon="mdi:star"></ha-icon>${t.name}
        </button>`)}
      ${n?V`<button class="chip add-fav" data-action="add-favorite" @click=${()=>this._openSave(n)}>
            <ha-icon icon="mdi:star-plus-outline"></ha-icon>${Te(e,"favorite_add")}
          </button>`:K}
    </div>`:K}_plans(e,t){if(!t?.plans.length)return K;const n=new Date;return V`<div class="plans">
      ${t.plans.map(t=>{const i=this._confirmPlan===t.id;return V`<div class="plan" data-plan=${t.id}>
          <ha-icon icon="mdi:calendar-clock"></ha-icon>
          <span class="plan-when">${function(e,t,n){const i=e?.locale?.language??e?.language??"de",a=`${mt(t.getHours())}:${mt(t.getMinutes())}`,s=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime(),o=Math.round((s(t)-s(n))/864e5);return 0===o?`${Te(e,"today")} ${a}`:1===o?`${Te(e,"tomorrow")} ${a}`:`${new Intl.DateTimeFormat(i,{weekday:"short",day:"2-digit",month:"2-digit"}).format(t)} ${a}`}(e,new Date(t.zeit),n)}</span>
          <span class="plan-what">${t.name??_t(e,t)}</span>
          <button
            class=${i?"text danger":"icon small"}
            title=${Te(e,"plan_delete")}
            aria-label=${Te(e,"plan_delete")}
            @click=${()=>this._deletePlan(t.id)}
          >
            ${i?Te(e,"plan_delete_confirm"):V`<ha-icon icon="mdi:close"></ha-icon>`}
          </button>
        </div>`})}
    </div>`}_deletePlan(e){this._confirmPlan===e?(this._confirmPlan=void 0,this._call(pt,"plan_loeschen",{sauger:this._config.entity,plan:e})):this._confirmPlan=e}_openPlan(e,t){this._job=e,this._favorite=t,this._planValue=gt(function(e){const t=new Date(e.getTime()+36e5);return t.setSeconds(0,0),t.setMinutes(15*Math.ceil(t.getMinutes()/15)),t}(new Date)),this._dialog="plan"}_openFavorite(e){this._favorite=e,this._confirmDelete=!1,this._dialog="favorite"}_openSave(e){this._job=e,this._favName=function(e,t){const n=t.einstellungen?.cleaning_mode,i=_t(e,t),a=n?`${i} – ${Re(e,n)}`:i;return(t.wiederholungen>1?`${a} ×${t.wiederholungen}`:a).slice(0,40)}(this.hass,e),this._dialog="save_favorite"}async _service(e,t){await this._call(pt,e,{sauger:this._config.entity,...t})&&(this._dialog=void 0)}_jobDialog(e,t){const n=()=>this._dialog=void 0;if("plan"===this._dialog&&this._job)return function(e){const{hass:t,now:n}=e,i=ft(e.value),a=!i||i.getTime()<=n.getTime(),s=[["plan_plus",{hours:1},new Date(n.getTime()+36e5)],["plan_plus",{hours:3},new Date(n.getTime()+108e5)],["plan_tomorrow",{time:"09:00"},vt(n,9)]];return V`${bt(t,"mdi:calendar-clock",e.favorite?e.favorite.name:Te(t,"plan_title"),e.close)}
    <div class="dlg-body">
      ${$t(t,e.job)}
      <label class="field">
        <span>${Te(t,"plan_at")}</span>
        <input
          type="datetime-local"
          .value=${e.value}
          min=${gt(n)}
          @input=${t=>e.setValue(t.target.value)}
        />
      </label>
      <div class="quick">
        ${s.map(([n,i,a])=>V`<button class="chip" @click=${()=>e.setValue(gt(a))}>
            ${Te(t,n,i)}
          </button>`)}
      </div>
      ${i&&a?V`<div class="field-error">${Te(t,"plan_past")}</div>`:K}
      ${e.favorite?K:V`<div class="dlg-hint">${Te(t,"plan_settings")}</div>`}
      <button class="primary" data-action="plan" ?disabled=${a} @click=${e.submit}>
        <ha-icon icon="mdi:calendar-check"></ha-icon><span>${Te(t,"plan_button")}</span>
      </button>
    </div>`}({hass:e,now:new Date,job:this._job,favorite:this._favorite,value:this._planValue,setValue:e=>this._planValue=e,submit:()=>{const e=ft(this._planValue);if(!e)return;const t=this._favorite?{favorit:this._favorite.id}:{...this._job};this._service("planen",{zeitpunkt:e.toISOString(),...t})},close:n});if("favorite"===this._dialog&&this._favorite){const t=this._favorite;return function(e){const{hass:t}=e;return V`${bt(t,"mdi:star",e.favorite.name,e.close)}
    <div class="dlg-body">
      ${$t(t,e.favorite)}
      <div class="dlg-actions">
        <button class="primary" data-action="start" ?disabled=${e.busy} @click=${e.start}>
          <ha-icon icon="mdi:play"></ha-icon><span>${Te(t,"favorite_start")}</span>
        </button>
        <button class="secondary" data-action="plan" @click=${e.plan}>
          <ha-icon icon="mdi:calendar-clock"></ha-icon><span>${Te(t,"favorite_plan")}</span>
        </button>
      </div>
      <button class="text ${e.confirmDelete?"danger":""} delete" data-action="delete" @click=${e.remove}>
        <ha-icon icon="mdi:delete-outline"></ha-icon>${Te(t,e.confirmDelete?"favorite_delete_confirm":"favorite_delete")}
      </button>
    </div>`}({hass:e,favorite:t,busy:this._taskRunning(),confirmDelete:this._confirmDelete,start:()=>{this._service("starten",{favorit:t.id})},plan:()=>this._openPlan(t,t),remove:()=>{this._confirmDelete?this._service("favorit_loeschen",{favorit:t.id}):this._confirmDelete=!0},close:n})}if("save_favorite"===this._dialog&&this._job){const i=this._job;return function(e){const{hass:t}=e,n=e.name.trim(),i=e.existing.some(e=>e.toLocaleLowerCase()===n.toLocaleLowerCase());return V`${bt(t,"mdi:star-plus-outline",Te(t,"favorite_save_title"),e.close)}
    <div class="dlg-body">
      ${$t(t,e.job)}
      <label class="field">
        <span>${Te(t,"favorite_name")}</span>
        <input
          type="text"
          maxlength="40"
          .value=${e.name}
          @input=${t=>e.setName(t.target.value)}
          @keydown=${t=>{"Enter"===t.key&&n&&e.save()}}
        />
      </label>
      ${i?V`<div class="dlg-hint">${Te(t,"favorite_same_name")}</div>`:K}
      <button class="primary" data-action="save" ?disabled=${!n} @click=${e.save}>
        <ha-icon icon="mdi:star-check-outline"></ha-icon><span>${Te(t,"favorite_save")}</span>
      </button>
    </div>`}({hass:e,job:i,name:this._favName,existing:(t?.favorites??[]).map(e=>e.name),setName:e=>this._favName=e,save:()=>{this._service("favorit_speichern",{name:this._favName.trim(),...i})},close:n})}return K}_backdrop(e){const t=e.currentTarget,n=t.getBoundingClientRect();e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom||e.target!==t||(this._dialog=void 0)}_openDevice(){const e=this.hass?.entities?.[this._config.entity]?.device_id;e&&this._navigate(`/config/devices/device/${e}`)}_navigate(e){this._dialog=void 0,history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_problem(e){const t=this._state("error"),n=this._id("problem"),i=n?e.states[n]:void 0,a=void 0!==t&&"no_error"!==t&&"none"!==t;if(!a&&"on"!==i?.state)return K;const s=i?.attributes.code??i?.attributes.type,o=a?Ne(e,t):s?Ne(e,s):Te(e,"problem"),r=this._id("clear_warning");return V`<div class="problem" role="alert">
      <ha-icon icon="mdi:alert-circle"></ha-icon>
      <span>${o}</span>
      ${r&&void 0!==ze(e,r)?V`<button class="text" @click=${()=>this._press("clear_warning")}>${Te(e,"clear_warning")}</button>`:K}
    </div>`}_mapInfo(e,t){const n=t.ids.map?e.states[t.ids.map]:void 0,i=n?.attributes.entity_picture;if(!n||!i||ke.has(n.state))return;const a=n.attributes,s=wt(a.calibration_points),o=wt(a.calibration_points,!0);if(!s||!o)return;const r=Object.values(a.rooms??{}),c=`${a.map_id??""}|${a.updated_at??""}`,l=`${i}${i.includes("?")?"&":"?"}v=${encodeURIComponent(c)}`,d=`${t.ids.map}|${c}|${JSON.stringify(r.map(e=>[e.room_id,e.x,e.y]))}`;return{rooms:r,toImage:s,toMm:o,src:l,key:d,attrs:a}}_map(e,t){if(!t)return V`<div class="map empty">${Te(e,"no_map")}</div>`;this._followMap(t),this._painter.load(t.src,t.key,t.rooms,t.toImage,()=>{this._paintedKey="",this._mapVersion++});const n=this._painter,i=n.ready?`${n.width} / ${n.height}`:"4 / 3";return V`<div class="map" style="aspect-ratio: ${i}">
      <canvas></canvas>
      ${n.ready?this._overlay(t):K}
    </div>
    ${this._taskRunning()?K:this._mapTools(e)}`}_followMap(e){const t=String(e.attrs.map_id??"");void 0!==this._mapId&&t!==this._mapId&&(this._selected=[],this._zones=[],this._point=void 0),this._mapId=t}_mapTools(e){return V`<div class="segmented targets" role="radiogroup">
      ${["rooms","zones","point"].map(t=>V`<button
          role="radio"
          data-target=${t}
          aria-checked=${this._target===t}
          class=${this._target===t?"on":""}
          title=${Te(e,`target_${t}`)}
          aria-label=${Te(e,`target_${t}`)}
          @click=${()=>this._target=t}
        >
          <ha-icon icon=${Nt[t]}></ha-icon><span>${Te(e,`target_${t}`)}</span>
        </button>`)}
    </div>`}_currentTarget(){return"zones"===this._target?{kind:"zones",zones:this._zones}:"point"===this._target?{kind:"point",point:this._point}:{kind:"rooms",rooms:this._selected}}_highlighted(e){return this._taskRunning()&&e?{selected:we(e.attrs.pending_segments),done:we(e.attrs.completed_segments)}:{selected:"rooms"===this._target?this._selected:[],done:[]}}_taskRunning(){const e=this.hass?.states[this._config.entity]?.state??"";return ge.has(e)||"paused"===e||"returning"===e}_overlay(e){const{width:t,height:n}=this._painter,i=Math.max(t,n)/360,{selected:a}=this._highlighted(e),s=e.attrs.vacuum_position,o=e.attrs.charger_position,r=!this._taskRunning()&&"zones"===this._target;return V`<svg
      class="overlay ${r?"drawing":""}"
      viewBox="0 0 ${t} ${n}"
      preserveAspectRatio="xMidYMid meet"
      @click=${t=>this._mapClick(t,e)}
      @pointerdown=${t=>this._pointerDown(t,e)}
      @pointermove=${t=>this._pointerMove(t,e)}
      @pointerup=${e=>this._pointerUp(e)}
      @pointercancel=${e=>this._pointerUp(e)}
    >
      ${e.rooms.map(t=>{const n=kt(e.toImage,{x:t.x,y:t.y}),s=a.indexOf(t.room_id),o=t.custom_name||t.name;return B`<g class="label ${s>=0?"chosen":""}">
          <text x=${n.x} y=${n.y} font-size=${10*i}>${o}</text>
          ${s>=0&&!this._taskRunning()&&a.length>1?B`<circle cx=${n.x} cy=${n.y-13*i} r=${7*i}></circle>
                  <text class="badge" x=${n.x} y=${n.y-13*i} font-size=${9*i}>${s+1}</text>`:K}
        </g>`})}
      ${o?this._charger(e.toImage,o,i):K}
      ${"zones"!==this._target||this._taskRunning()?K:this._zoneShapes(e,i)}
      ${"point"===this._target&&this._point&&!this._taskRunning()?this._pointMarker(e,i):K}
      ${s?this._robotMarker(e.toImage,s,i):K}
    </svg>`}_zoneRect(e,t){const n=kt(e.toImage,{x:t[0],y:t[1]}),i=kt(e.toImage,{x:t[2],y:t[3]});return{x:Math.min(n.x,i.x),y:Math.min(n.y,i.y),w:Math.abs(i.x-n.x),h:Math.abs(i.y-n.y)}}_zoneShapes(e,t){const n=7*t;return this._zones.map((i,a)=>{const s=this._zoneRect(e,i);return B`<g class="zone">
        <rect x=${s.x} y=${s.y} width=${s.w} height=${s.h} data-zone=${a}></rect>
        <circle class="handle" cx=${s.x+s.w} cy=${s.y+s.h} r=${n} data-resize=${a}></circle>
        <g class="delete" data-delete=${a}>
          <circle cx=${s.x+s.w} cy=${s.y} r=${n} data-delete=${a}></circle>
          <path d="M ${s.x+s.w-.4*n} ${s.y-.4*n} L ${s.x+s.w+.4*n} ${s.y+.4*n} M ${s.x+s.w+.4*n} ${s.y-.4*n} L ${s.x+s.w-.4*n} ${s.y+.4*n}"></path>
        </g>
        <text class="zone-label" x=${s.x+4*t} y=${s.y+8*t} font-size=${9*t}>${a+1}</text>
      </g>`})}_pointMarker(e,t){const n=kt(e.toImage,this._point),i=t;return B`<g class="target">
      <circle class="ring" cx=${n.x} cy=${n.y} r=${14*i}></circle>
      <path d="M ${n.x} ${n.y} l ${-6*i} ${-14*i} a ${6.5*i} ${6.5*i} 0 1 1 ${12*i} 0 z"></path>
      <circle class="dot" cx=${n.x} cy=${n.y-15*i} r=${2.4*i}></circle>
    </g>`}_eventPoint(e,t){const n=e.currentTarget.getScreenCTM();if(!n)return;const i=new DOMPoint(e.clientX,e.clientY).matrixTransform(n.inverse());return{px:{x:i.x,y:i.y},mm:kt(t.toMm,{x:i.x,y:i.y})}}_pointerDown(e,t){if(this._taskRunning()||"zones"!==this._target||e.button>0)return;const n=this._eventPoint(e,t);if(!n)return;const i=e.target,a=i.closest("[data-delete]")?.getAttribute("data-delete");if(null!=a)return this._zones=this._zones.filter((e,t)=>t!==Number(a)),void e.preventDefault();const s=i.getAttribute("data-resize"),o=i.getAttribute("data-zone");let r;if(null!=s){const e=Number(s);r={mode:"resize",index:e,start:n.mm,orig:this._zones[e],moved:!1}}else if(null!=o){const e=Number(o);r={mode:"move",index:e,start:n.mm,orig:this._zones[e],moved:!1}}else{if(this._zones.length>=10)return;const e=[n.mm.x,n.mm.y,n.mm.x,n.mm.y];this._zones=[...this._zones,e],r={mode:"new",index:this._zones.length-1,start:n.mm,orig:e,moved:!1}}this._drag=r,e.currentTarget.setPointerCapture(e.pointerId),e.preventDefault()}_pointerMove(e,t){const n=this._drag;if(!n)return;const i=this._eventPoint(e,t);if(!i)return;const a=i.mm.x-n.start.x,s=i.mm.y-n.start.y;Math.hypot(a,s)>150&&(n.moved=!0);const o=n.orig;let r;if("move"===n.mode)r=[o[0]+a,o[1]+s,o[2]+a,o[3]+s];else if("new"===n.mode)r=[o[0],o[1],i.mm.x,i.mm.y];else{const e=this._zoneRect(t,o),n=kt(t.toMm,{x:e.x,y:e.y});r=[n.x,n.y,i.mm.x,i.mm.y]}this._zones=this._zones.map((e,t)=>t===n.index?r:e)}_pointerUp(e){const t=this._drag;if(!t)return;this._drag=void 0,e.currentTarget.releasePointerCapture?.(e.pointerId);let n=this._zones[t.index];if(n){if("new"===t.mode&&!t.moved){const e=750;n=[t.start.x-e,t.start.y-e,t.start.x+e,t.start.y+e]}this._zones=this._zones.map((e,i)=>i===t.index?$e(n):e)}}_charger(e,t,n){const i=kt(e,t),a=7*n;return B`<g class="charger">
      <rect x=${i.x-a} y=${i.y-a} width=${2*a} height=${2*a} rx=${2.5*n}></rect>
      <path d="M ${i.x+1.2*n} ${i.y-4.5*n} L ${i.x-2.5*n} ${i.y+.8*n} L ${i.x} ${i.y+.8*n} L ${i.x-1.2*n} ${i.y+4.5*n} L ${i.x+2.5*n} ${i.y-.8*n} L ${i.x} ${i.y-.8*n} Z"></path>
    </g>`}_robotMarker(e,t,n){const i=kt(e,t),a=8*n;let s=K;if("number"==typeof t.a){const n=t.a*Math.PI/180,o=e.a*Math.cos(n)+e.b*Math.sin(n),r=e.d*Math.cos(n)+e.e*Math.sin(n),c=Math.hypot(o,r)||1,l=o/c,d=r/c;s=B`<circle class="eye" cx=${i.x+l*a*.45} cy=${i.y+d*a*.45} r=${.3*a}></circle>`}return B`<g class="robot">
      <circle class="halo" cx=${i.x} cy=${i.y} r=${1.9*a}></circle>
      <circle cx=${i.x} cy=${i.y} r=${a}></circle>
      ${s}
    </g>`}_mapClick(e,t){if(this._taskRunning()||"zones"===this._target)return;const n=this._eventPoint(e,t);if(!n)return;if("point"===this._target)return void(this._painter.roomAt(n.px.x,n.px.y)>=0&&(this._point=n.mm));const i=this._painter.roomAt(n.px.x,n.px.y);i<0||!t.rooms[i]||(this._selected=xe(this._selected,t.rooms[i].room_id))}updated(e){super.updated(e),this._paint();const t=this._dialogEl;t&&this._dialog&&!t.open?t.showModal():t&&!this._dialog&&t.open&&t.close()}_palette(e){const t=Boolean(this.hass?.themes?.darkMode),n=t?jt:Dt,i=getComputedStyle(this).getPropertyValue("--primary-color"),a=Et(i,[3,169,244]),{selected:s,done:o}=this._highlighted(e),r=e.rooms.map((e,t)=>Et(n.rooms[(e.color_index??t)%4],[200,200,200])),c=e.rooms.map((e,n)=>{if(o.includes(e.room_id))return Rt(r[n],Tt,t?.45:.4);const i=this._taskRunning()?.3:.45;return s.includes(e.room_id)?Rt(r[n],a,t?i+.1:i):r[n]}),l={wall:Et(n.wall,[150,150,150]),floor:Et(n.floor,[230,230,230]),room:e=>c[e]??r[0]};return{palette:l,key:`${t}|${i}|${c.flat().join(",")}`}}_paint(){const e=this._canvas,t=this._robot;if(!(e&&this.hass&&t&&this._painter.ready))return;const n=this._mapInfo(this.hass,t);if(!n)return;const{palette:i,key:a}=this._palette(n),s=`${this._mapVersion}|${a}`;s===this._paintedKey&&e.width===this._painter.width||(this._paintedKey=s,this._painter.draw(e,i))}_rooms(e,t){if(!t||!t.rooms.length)return K;const n=this._taskRunning();if(!n&&"zones"===this._target)return V`<div class="rooms">
        <span class="hint-line"><ha-icon icon="mdi:gesture-tap"></ha-icon>${Te(e,"zone_hint")}</span>
        ${this._zones.length?V`<button class="chip clear-zones" @click=${()=>this._zones=[]}>
              <ha-icon icon="mdi:delete-outline"></ha-icon>${Te(e,"zones_clear")}
            </button>`:K}
      </div>`;if(!n&&"point"===this._target)return V`<div class="rooms">
        <span class="hint-line"><ha-icon icon="mdi:gesture-tap"></ha-icon>${Te(e,"point_hint")}</span>
      </div>`;const{selected:i,done:a}=this._highlighted(t);return V`<div class="rooms">
      <button
        class="chip ${n||i.length?"":"on"}"
        ?disabled=${n}
        @click=${()=>this._selected=[]}
      >
        <ha-icon icon="mdi:home-outline"></ha-icon>${Te(e,"scope_all")}
      </button>
      ${t.rooms.map(e=>{const t=i.includes(e.room_id),s=a.includes(e.room_id);return V`<button
          class="chip room-chip ${t?"on":""} ${s?"done":""}"
          data-room=${e.room_id}
          ?disabled=${n}
          @click=${()=>this._selected=xe(this._selected,e.room_id)}
        >
          ${s?V`<ha-icon icon="mdi:check"></ha-icon>`:K}${e.custom_name||e.name}
        </button>`})}
    </div>`}_progress(e,t){if(!this._taskRunning())return K;const n=Se(e,this._id("cleaning_progress")),i=Se(e,this._id("cleaned_area")),a=Se(e,this._id("cleaning_time")),s=this._state("current_room"),o=this._id("skip_current_area");return V`<div class="progress">
      <div class="progress-line">
        <span class="value">${n??0} %</span>
        <span class="facts">
          ${void 0!==i?V`<span><ha-icon icon="mdi:texture-box"></ha-icon>${i} m²</span>`:K}
          ${void 0!==a?V`<span><ha-icon icon="mdi:timer-outline"></ha-icon>${a} min</span>`:K}
        </span>
      </div>
      <div class="bar"><div style="width: ${Math.min(100,Math.max(0,n??0))}%"></div></div>
      ${s||o&&void 0!==ze(e,o)&&"cleaning"===t?V`<div class="progress-line small">
            <span>${s?Te(e,"now_in",{room:s}):""}</span>
            ${o&&void 0!==ze(e,o)&&"cleaning"===t?V`<button class="text" @click=${()=>this._press("skip_current_area")}>
                  <ha-icon icon="mdi:skip-next"></ha-icon>${Te(e,"skip")}
                </button>`:K}
          </div>`:K}
    </div>`}_segmented(e,t,n,i={}){const a=this._id(n),s=a?e.states[a]:void 0;if(!s)return K;const o=s.attributes.options??[],r=ke.has(s.state),c=i.extra?.on??!1,l=i.onPick??(e=>this._select(n,e));return V`<div class="row">
      <div class="row-title">
        ${Te(e,t)}
        ${r&&this._taskRunning()?V`<span class="hint">${Te(e,"locked")}</span>`:K}
      </div>
      <div class="segmented ${r?"locked":""}" role="radiogroup" data-key=${n}>
        ${o.map(t=>V`<button
              role="radio"
              aria-checked=${!c&&s.state===t}
              class=${c||s.state!==t?"":"on"}
              ?disabled=${r}
              @click=${()=>l(t)}
            >
              ${Re(e,t)}
            </button>`)}
        ${i.extra?V`<button
              role="radio"
              aria-checked=${c}
              class=${c?"on":""}
              ?disabled=${r}
              @click=${()=>l(i.extra.value)}
            >
              ${i.extra.label}
            </button>`:K}
      </div>
    </div>`}_controls(e){const t=this._id("cleaning_mode"),n=t?e.states[t]:void 0,i=this._state("cleangenius"),a=void 0!==i&&"off"!==i,s="on"===this._state("customized_cleaning"),o=!n||ke.has(n.state),r="sweeping"===n?.state,c=this._id("max_suction_power"),l="on"===this._state("max_suction_power");return V`<div class="controls">
      ${n?V`<div class="modes" role="radiogroup" data-key="cleaning_mode">
            ${(n.attributes.options??[]).map(t=>V`<button
                role="radio"
                aria-checked=${n.state===t}
                class="mode ${n.state===t?"on":""}"
                ?disabled=${o}
                @click=${()=>this._select("cleaning_mode",t)}
              >
                <ha-icon icon=${Ot[t]??"mdi:broom"}></ha-icon>
                <span>${Re(e,t)}</span>
              </button>`)}
          </div>`:K}
      ${s?K:this._segmented(e,"cleangenius","cleangenius")}
      ${s?V`<div class="note"><ha-icon icon="mdi:floor-plan"></ha-icon>${Te(e,"customized_active")}</div>`:a?V`<div class="note"><ha-icon icon="mdi:creation"></ha-icon>${Te(e,"cleangenius_active")}</div>`:V`${this._segmented(e,"suction","suction_level",{extra:c?{value:"max",label:Te(e,"max"),on:l}:void 0,onPick:e=>this._suction(e)})}
          ${r?K:this._segmented(e,"water","mop_pad_humidity")}`}
      ${this._showRepeats()?V`<div class="row">
            <div class="row-title">${Te(e,"repeats")}</div>
            <div class="segmented" role="radiogroup" data-key="repeats">
              ${[1,2,3].map(e=>V`<button
                  role="radio"
                  aria-checked=${this._repeats===e}
                  class=${this._repeats===e?"on":""}
                  @click=${()=>this._repeats=fe(e)}
                >
                  ×${e}
                </button>`)}
            </div>
          </div>`:K}
    </div>`}_showRepeats(){return!this._taskRunning()&&("rooms"!==this._target||this._selected.length>0)}_label(e,t){switch(t.kind){case"pause":return Te(e,"pause");case"resume":return Te(e,"resume");case"clean_all":return Te(e,"clean_all");case"clean_rooms":return 1===t.segments.length?Te(e,"clean_room"):Te(e,"clean_rooms",{count:t.segments.length});case"clean_zones":return 1===t.zones.length?Te(e,"clean_zone"):Te(e,"clean_zones",{count:t.zones.length});case"clean_spot":return Te(e,"clean_spot");case"goto":return Te(e,"goto");case"none":return Te(e,"zone"===t.need?"need_zone":"need_point")}}_actions(e,t,n,i){const a=function(e,t,n){if(ge.has(e))return{kind:"pause"};if("paused"===e)return{kind:"resume"};const i=fe(n);switch(t.kind){case"rooms":return t.rooms.length?{kind:"clean_rooms",segments:[...t.rooms],repeats:i}:{kind:"clean_all"};case"zones":return t.zones.length?{kind:"clean_zones",zones:t.zones.map($e),repeats:i}:{kind:"none",need:"zone"};case"point":return t.point?{kind:"clean_spot",...be(t.point),repeats:i}:{kind:"none",need:"point"}}}(t,this._currentTarget(),this._repeats),s="pause"===a.kind?"mdi:pause":"mdi:play",o=this._taskRunning(),r="docked"===t,c=!o&&"point"===this._target&&this._point?{kind:"goto",...be(this._point)}:void 0;return V`<div class="actions">
      <button class="primary" ?disabled=${"none"===a.kind} @click=${()=>this._primary(a)}>
        <ha-icon icon=${s}></ha-icon><span>${this._label(e,a)}</span>
      </button>
      ${n&&i&&a.kind.startsWith("clean_")?V`<button
            class="icon plan-button"
            data-action="plan"
            title=${Te(e,"plan")}
            aria-label=${Te(e,"plan")}
            @click=${()=>this._openPlan(i)}
          >
            <ha-icon icon="mdi:calendar-clock"></ha-icon>
          </button>`:K}
      ${c?V`<button class="secondary" @click=${()=>this._primary(c)}>
            <ha-icon icon="mdi:map-marker-path"></ha-icon><span>${Te(e,"goto")}</span>
          </button>`:K}
      ${o?V`<button class="icon" title=${Te(e,"stop")} aria-label=${Te(e,"stop")} @click=${()=>this._vacuum("stop")}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:K}
      <button
        class="icon"
        title=${Te(e,"dock")}
        aria-label=${Te(e,"dock")}
        ?disabled=${r}
        @click=${()=>this._vacuum("return_to_base")}
      >
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      ${c?K:V`<button class="icon" title=${Te(e,"locate")} aria-label=${Te(e,"locate")} @click=${()=>this._vacuum("locate")}>
            <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
          </button>`}
    </div>`}_coverage(e,t){const n=Le.filter(e=>t.missing.includes(e));if(!n.length)return K;const i=Object.values(We).reduce((e,t)=>e+Object.keys(t).length,0),a=i-t.missing.length;return V`<details class="coverage">
      <summary>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${Te(e,"entities_found",{found:a,total:i})}
      </summary>
      <div class="warning">${Te(e,"required_missing")}</div>
      ${Object.keys(We).map(n=>{const i=Object.keys(We[n]),a=i.filter(e=>t.missing.includes(e));return V`<div class="group">
          <span class="group-name">${Te(e,`group_${n}`)}</span>
          <span class="group-count ${a.length?"partial":""}">${i.length-a.length}/${i.length}</span>
          ${a.length?V`<div class="missing">${Te(e,"entities_missing")}: ${a.join(", ")}</div>`:K}
        </div>`})}
      <div class="version">MOVA Vacuum Card ${Pt}</div>
    </details>`}}Wt.styles=[lt,yt,o`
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
    .favorites {
      padding-top: 6px;
    }
    .fav-chip ha-icon {
      --mdc-icon-size: 18px;
      color: var(--warning-color, #ffa000);
    }
    .chip.add-fav {
      border-style: dashed;
      color: var(--secondary-text-color);
    }
    .chip.add-fav ha-icon {
      --mdc-icon-size: 18px;
    }
    .plans {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 10px 16px 0;
    }
    .plan {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 40px;
      padding: 0 4px 0 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--mvc-accent) 10%, transparent);
      font-size: 0.9rem;
    }
    .plan > ha-icon {
      --mdc-icon-size: 20px;
      color: var(--mvc-accent);
    }
    .plan-when {
      font-weight: 600;
      white-space: nowrap;
    }
    .plan-what {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--secondary-text-color);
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
  `],e([pe({attribute:!1})],Wt.prototype,"hass",void 0),e([_e()],Wt.prototype,"_config",void 0),e([_e()],Wt.prototype,"_selected",void 0),e([_e()],Wt.prototype,"_repeats",void 0),e([_e()],Wt.prototype,"_mapVersion",void 0),e([_e()],Wt.prototype,"_target",void 0),e([_e()],Wt.prototype,"_zones",void 0),e([_e()],Wt.prototype,"_point",void 0),e([_e()],Wt.prototype,"_dialog",void 0),e([_e()],Wt.prototype,"_selectedRun",void 0),e([_e()],Wt.prototype,"_confirmReset",void 0),e([_e()],Wt.prototype,"_job",void 0),e([_e()],Wt.prototype,"_favorite",void 0),e([_e()],Wt.prototype,"_planValue",void 0),e([_e()],Wt.prototype,"_favName",void 0),e([_e()],Wt.prototype,"_confirmDelete",void 0),e([_e()],Wt.prototype,"_confirmPlan",void 0),e([me("canvas")],Wt.prototype,"_canvas",void 0),e([me("dialog")],Wt.prototype,"_dialogEl",void 0);const Lt=window;Lt.__movaVacuumCard||(Lt.__movaVacuumCard=!0,function e(t,n=0){window.customElements.get("home-assistant")||n>=3e4?t():setTimeout(()=>e(t,n+100),100)}(function(){const e=window.customElements;e.get("mova-vacuum-card")||e.define("mova-vacuum-card",class extends Wt{}),e.get("mova-vacuum-card-editor")||e.define("mova-vacuum-card-editor",class extends ut{})}),Lt.customCards=Lt.customCards??[],Lt.customCards.push({type:"mova-vacuum-card",name:"MOVA Vacuum Card",description:"Steuerung, Karte, Wartung und Station für MOVA-Roboter – auf Basis des Add-ons MOVA Local von JustAnotherPU",preview:!1,documentationURL:"https://github.com/hubelbubel/ha-mova-vacuum-card"}),console.info(`%c MOVA Vacuum Card ${Pt} `,"background:#2a78d6;color:#fff;border-radius:4px"));export{Wt as MovaVacuumCard};
