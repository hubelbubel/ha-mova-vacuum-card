function e(e,t,i,n){var s,a=arguments.length,r=a<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,n);else for(var o=e.length-1;o>=0;o--)(s=e[o])&&(r=(a<3?s(r):a>3?s(t,i,r):s(t,i))||r);return a>3&&r&&Object.defineProperty(t,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),s=new WeakMap;let a=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=s.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&s.set(t,e))}return e}toString(){return this.cssText}};const r=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,n)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[n+1],e[0]);return new a(i,e,n)},o=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new a("string"==typeof e?e:e+"",void 0,n))(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:u,getPrototypeOf:p}=Object,m=globalThis,_=m.trustedTypes,g=_?_.emptyScript:"",f=m.reactiveElementPolyfillSupport,v=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},y=(e,t)=>!l(e,t),$={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(e,i,t);void 0!==n&&c(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){const{get:n,set:s}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:n,set(t){const a=n?.call(this);s?.call(this,t),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=p(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...h(e),...u(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(o(e))}else void 0!==e&&t.push(o(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,n)=>{if(i)e.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of n){const n=document.createElement("style"),s=t.litNonce;void 0!==s&&n.setAttribute("nonce",s),n.textContent=i.cssText,e.appendChild(n)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(void 0!==n&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(t,i.type);this._$Em=e,null==s?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(e,t){const i=this.constructor,n=i._$Eh.get(e);if(void 0!==n&&this._$Em!==n){const e=i.getPropertyOptions(n),s="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=n;const a=s.fromAttribute(t,e.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(e,t,i,n=!1,s){if(void 0!==e){const a=this.constructor;if(!1===n&&(s=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??y)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:s},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==s||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===n&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,n=this[t];!0!==e||this._$AL.has(t)||void 0===n||this.C(t,void 0,i,n)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[v("elementProperties")]=new Map,w[v("finalized")]=new Map,f?.({ReactiveElement:w}),(m.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,k=e=>e,z=x.trustedTypes,S=z?z.createPolicy("lit-html",{createHTML:e=>e}):void 0,M="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,R="?"+A,D=`<${R}>`,T=document,E=()=>T.createComment(""),C=e=>null===e||"object"!=typeof e&&"function"!=typeof e,W=Array.isArray,O="[ \t\n\f\r]",F=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L=/-->/g,P=/>/g,N=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,H=/"/g,V=/^(?:script|style|textarea|title)$/i,K=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),B=K(1),U=K(2),I=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),G=new WeakMap,Z=T.createTreeWalker(T,129);function Y(e,t){if(!W(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(t):t}const J=(e,t)=>{const i=e.length-1,n=[];let s,a=2===t?"<svg>":3===t?"<math>":"",r=F;for(let t=0;t<i;t++){const i=e[t];let o,l,c=-1,d=0;for(;d<i.length&&(r.lastIndex=d,l=r.exec(i),null!==l);)d=r.lastIndex,r===F?"!--"===l[1]?r=L:void 0!==l[1]?r=P:void 0!==l[2]?(V.test(l[2])&&(s=RegExp("</"+l[2],"g")),r=N):void 0!==l[3]&&(r=N):r===N?">"===l[0]?(r=s??F,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,o=l[1],r=void 0===l[3]?N:'"'===l[3]?H:j):r===H||r===j?r=N:r===L||r===P?r=F:(r=N,s=void 0);const h=r===N&&e[t+1].startsWith("/>")?" ":"";a+=r===F?i+D:c>=0?(n.push(o),i.slice(0,c)+M+i.slice(c)+A+h):i+A+(-2===c?t:h)}return[Y(e,a+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),n]};class Q{constructor({strings:e,_$litType$:t},i){let n;this.parts=[];let s=0,a=0;const r=e.length-1,o=this.parts,[l,c]=J(e,t);if(this.el=Q.createElement(l,i),Z.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(n=Z.nextNode())&&o.length<r;){if(1===n.nodeType){if(n.hasAttributes())for(const e of n.getAttributeNames())if(e.endsWith(M)){const t=c[a++],i=n.getAttribute(e).split(A),r=/([.?@])?(.*)/.exec(t);o.push({type:1,index:s,name:r[2],strings:i,ctor:"."===r[1]?ne:"?"===r[1]?se:"@"===r[1]?ae:ie}),n.removeAttribute(e)}else e.startsWith(A)&&(o.push({type:6,index:s}),n.removeAttribute(e));if(V.test(n.tagName)){const e=n.textContent.split(A),t=e.length-1;if(t>0){n.textContent=z?z.emptyScript:"";for(let i=0;i<t;i++)n.append(e[i],E()),Z.nextNode(),o.push({type:2,index:++s});n.append(e[t],E())}}}else if(8===n.nodeType)if(n.data===R)o.push({type:2,index:s});else{let e=-1;for(;-1!==(e=n.data.indexOf(A,e+1));)o.push({type:7,index:s}),e+=A.length-1}s++}}static createElement(e,t){const i=T.createElement("template");return i.innerHTML=e,i}}function X(e,t,i=e,n){if(t===I)return t;let s=void 0!==n?i._$Co?.[n]:i._$Cl;const a=C(t)?void 0:t._$litDirective$;return s?.constructor!==a&&(s?._$AO?.(!1),void 0===a?s=void 0:(s=new a(e),s._$AT(e,i,n)),void 0!==n?(i._$Co??=[])[n]=s:i._$Cl=s),void 0!==s&&(t=X(e,s._$AS(e,t.values),s,n)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??T).importNode(t,!0);Z.currentNode=n;let s=Z.nextNode(),a=0,r=0,o=i[0];for(;void 0!==o;){if(a===o.index){let t;2===o.type?t=new te(s,s.nextSibling,this,e):1===o.type?t=new o.ctor(s,o.name,o.strings,this,e):6===o.type&&(t=new re(s,this,e)),this._$AV.push(t),o=i[++r]}a!==o?.index&&(s=Z.nextNode(),a++)}return Z.currentNode=T,n}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,n){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=X(this,e,t),C(e)?e===q||null==e||""===e?(this._$AH!==q&&this._$AR(),this._$AH=q):e!==this._$AH&&e!==I&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>W(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==q&&C(this._$AH)?this._$AA.nextSibling.data=e:this.T(T.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,n="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Q.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{const e=new ee(n,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return void 0===t&&G.set(e.strings,t=new Q(e)),t}k(e){W(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,n=0;for(const s of e)n===t.length?t.push(i=new te(this.O(E()),this.O(E()),this,this.options)):i=t[n],i._$AI(s),n++;n<t.length&&(this._$AR(i&&i._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ie{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,s){this.type=1,this._$AH=q,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(e,t=this,i,n){const s=this.strings;let a=!1;if(void 0===s)e=X(this,e,t,0),a=!C(e)||e!==this._$AH&&e!==I,a&&(this._$AH=e);else{const n=e;let r,o;for(e=s[0],r=0;r<s.length-1;r++)o=X(this,n[i+r],t,r),o===I&&(o=this._$AH[r]),a||=!C(o)||o!==this._$AH[r],o===q?e=q:e!==q&&(e+=(o??"")+s[r+1]),this._$AH[r]=o}a&&!n&&this.j(e)}j(e){e===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ne extends ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===q?void 0:e}}class se extends ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==q)}}class ae extends ie{constructor(e,t,i,n,s){super(e,t,i,n,s),this.type=5}_$AI(e,t=this){if((e=X(this,e,t,0)??q)===I)return;const i=this._$AH,n=e===q&&i!==q||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==q&&(i===q||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class re{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){X(this,e)}}const oe=x.litHtmlPolyfillSupport;oe?.(Q,te),(x.litHtmlVersions??=[]).push("3.3.3");const le=globalThis;let ce=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const n=i?.renderBefore??t;let s=n._$litPart$;if(void 0===s){const e=i?.renderBefore??null;n._$litPart$=s=new te(t.insertBefore(E(),e),e,void 0,i??{})}return s._$AI(e),s})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};ce._$litElement$=!0,ce.finalized=!0,le.litElementHydrateSupport?.({LitElement:ce});const de=le.litElementPolyfillSupport;de?.({LitElement:ce}),(le.litElementVersions??=[]).push("4.2.2");const he={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:y},ue=(e=he,t,i)=>{const{kind:n,metadata:s}=i;let a=globalThis.litPropertyMetadata.get(s);if(void 0===a&&globalThis.litPropertyMetadata.set(s,a=new Map),"setter"===n&&((e=Object.create(e)).wrapped=!0),a.set(i.name,e),"accessor"===n){const{name:n}=i;return{set(i){const s=t.get.call(this);t.set.call(this,i),this.requestUpdate(n,s,e,!0,i)},init(t){return void 0!==t&&this.C(n,void 0,e,t),t}}}if("setter"===n){const{name:n}=i;return function(i){const s=this[n];t.call(this,i),this.requestUpdate(n,s,e,!0,i)}}throw Error("Unsupported decorator location: "+n)};function pe(e){return(t,i)=>"object"==typeof i?ue(e,t,i):((e,t,i)=>{const n=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),n?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function me(e){return pe({...e,state:!0,attribute:!1})}function _e(e,t){return(t,i,n)=>((e,t,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof t&&Object.defineProperty(e,t,i),i))(t,i,{get(){return(t=>t.renderRoot?.querySelector(e)??null)(this)}})}const ge={de:{entity_missing:"Entität {entity} nicht gefunden.",no_entity:"Bitte in der Konfiguration einen Sauger angeben (entity: vacuum.…).",entities_found:"{found} von {total} Entitäten gefunden",entities_missing:"Fehlt",required_missing:"Wichtige Entitäten fehlen. Läuft das Add-on mit discovery_set: all?",no_map:"Noch keine Karte. Sie erscheint, sobald der Roboter seine gespeicherte Karte hochgeladen hat.",battery:"Akku",scope_all:"Ganze Wohnung",scope_rooms:"Räume",rooms_hint:"Räume auf der Karte oder hier antippen",mode:"Modus",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius wählt Saugkraft und Wasser selbst.",cleangenius_mode:"Ablauf",more:"Mehr",help:"Was ist das?",cleangenius_help:"CleanGenius ist die Automatik des Roboters: Er plant die Reinigung selbst und stimmt sie auf die Räume ab. Saugkraft, Wasser und Route stellst du dann nicht mehr von Hand ein. „Routine“ ist für die tägliche Reinigung, „Gründlich“ für stärkeren Schmutz. „Aus“: Es gelten deine Einstellungen.",mop_wash:"Mopps waschen",mop_wash_help:"So oft fährt der Roboter beim Wischen zur Station zurück und wäscht die Mopps.",mop_wash_when:"Wann",mop_wash_every:"Alle {value}",mop_wash_off:"Aus",mop_wash_off_help:"„Mopps zwischendurch waschen“ ist aus (Einstellungen, Station).",route:"Route",mopping_type:"Wischart",track_live:"Fahrweg",track_last:"Letzte Reinigung",done_saugen:"Gesaugt",done_wischen:"Gewischt",done_beides:"Gesaugt und gewischt",way_saugen:"Saugen",way_wischen:"Wischen",way_beides:"Saugen und Wischen",track_title:"Fahrweg",track_none:"Für diese Reinigung gibt es keinen Fahrweg.",track_loading:"Fahrweg wird geladen …",track_other_map:"Der Fahrweg gehört zu einer anderen Karte (Etage).",track_exact:"Genaue Spur, wie der Roboter sie gemeldet hat.",track_note:"Aus der Position des Roboters, etwa alle 2 Sekunden: Ecken sind abgerundet.",customized_active:"Raumweise Einstellungen sind an: Jeder Raum reinigt mit eigenem Modus, eigener Saugkraft und eigenem Wasser.",room_settings:"Räume einstellen",suction:"Saugkraft",water:"Wasser",repeats:"Durchgänge",max:"Max",clean_all:"Alles reinigen",clean_rooms:"{count} Räume reinigen",clean_room:"1 Raum reinigen",pause:"Pause",resume:"Fortsetzen",stop:"Stopp",dock:"Zur Station",locate:"Finden",skip:"Bereich überspringen",clear_warning:"Bestätigen",progress:"Fortschritt",now_in:"Gerade in {room}",locked:"Während der Reinigung gesperrt",failed:"Befehl fehlgeschlagen: {error}",problem:"Problem",statistics:"Statistik",stat_count:"Reinigungen",stat_area:"Fläche gesamt",stat_time:"Zeit gesamt",stat_since:"Erste Reinigung",avg_area:"Ø Fläche",avg_time:"Ø Dauer",avg_note:"Mittel aus {count} vollständigen Reinigungen",chart_title:"Gereinigte Fläche der letzten {count} Reinigungen (m²)",chart_hint:"Balken antippen für Details",aborted_legend:"Schraffiert: abgebrochen",recent:"Letzte Reinigungen",aborted:"Abgebrochen",finished:"Fertig",blocked_one:"1 Raum nicht erreicht",blocked_many:"{count} Räume nicht erreicht",no_history:"Noch keine Reinigungen gespeichert.",map_tidy:"Aufgeräumte Karte",target_rooms:"Räume",target_zones:"Zone",target_point:"Punkt",zone_hint:"Rechteck auf der Karte aufziehen oder antippen",zones_clear:"Zonen löschen",point_hint:"Punkt auf der Karte antippen",clean_zones:"{count} Zonen reinigen",clean_zone:"1 Zone reinigen",clean_spot:"Hier reinigen",goto:"Hinfahren",need_zone:"Erst eine Zone aufziehen",need_point:"Erst einen Punkt wählen",maintenance:"Wartung",station:"Station",close:"Schließen",reset:"Zurücksetzen",reset_confirm:"Wirklich?",hours_left:"noch {hours} h",due:"Fällig",soon:"Bald fällig",resets_disabled:"Einige Knöpfe zum Zurücksetzen sind in Home Assistant deaktiviert. Am Gerät unter „Entitäten“ aktivieren.",open_device:"Gerät öffnen",care:"Pflege: Station und Verbrauchsteile",open_panel:"In der Seitenleiste öffnen",wash:"Mopps waschen",dry:"Mopps trocknen",empty:"Absaugen",clean_washboard:"Waschbrett reinigen",drying_now:"Trocknet, noch {minutes} min",auto_empty_mode:"Automatisch absaugen",drying_time:"Trockenzeit",washing_mode:"Mopp-Wäsche",water_temperature:"Wassertemperatur",detergent_a:"Reinigungsmittel zugeben",clean_water_tank_status:"Frischwasser",dirty_water_tank_status:"Schmutzwasser",dust_bag_status:"Staubbeutel",detergent_status:"Reinigungsmittel",mop_pad:"Mopps",self_wash_base_status:"Station",auto_empty_status:"Absaugstation",editor_entity:"Sauger (vom Add-on MOVA Hub)",editor_name:"Name (optional)",editor_view:"Ansicht",view_voll:"Voll: Karte der Wohnung und alle Einstellungen",view_kompakt:"Kompakt: Status, Start, Favoriten",credit:"Daten und Steuerung kommen vom Add-on",group_basis:"Grundfunktionen",group_reinigung:"Reinigung",group_karte:"Karte",group_station:"Station",group_wartung:"Wartung",group_statistik:"Statistik",group_komfort:"Komfort",favorites:"Favoriten",favorite_add:"Als Favorit",favorite_save_title:"Favorit speichern",favorite_name:"Name",favorite_save:"Speichern",favorite_same_name:"Ein Favorit mit diesem Namen wird ersetzt.",favorite_start:"Starten",favorite_plan:"Planen …",favorite_delete:"Löschen",favorite_delete_confirm:"Wirklich löschen?",plan:"Planen",plan_title:"Lauf planen",plan_at:"Start am",plan_plus:"+{hours} Std.",plan_tomorrow:"Morgen {time}",plan_button:"Planen",plan_past:"Der Zeitpunkt liegt in der Vergangenheit.",plan_settings:"Beim Start werden die Einstellungen von jetzt gesetzt.",planned:"Geplant",plan_delete:"Geplanten Lauf löschen",plan_delete_confirm:"Löschen?",today:"Heute",tomorrow:"Morgen",job_rooms:"{count} Räume",job_room:"1 Raum",job_zones:"{count} Zonen",job_zone:"1 Zone",job_spot:"Punkt",no_integration:"Favoriten und Planen brauchen die Integration MOVA Cockpit für diesen Sauger."},en:{entity_missing:"Entity {entity} not found.",no_entity:"Please set a vacuum in the configuration (entity: vacuum.…).",entities_found:"{found} of {total} entities found",entities_missing:"Missing",required_missing:"Important entities are missing. Does the add-on run with discovery_set: all?",no_map:"No map yet. It appears once the robot has uploaded its saved map.",battery:"Battery",scope_all:"Whole home",scope_rooms:"Rooms",rooms_hint:"Tap rooms on the map or here",mode:"Mode",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius picks suction and water itself.",cleangenius_mode:"Sequence",more:"More",help:"What is this?",cleangenius_help:"CleanGenius is the robot's automatic mode: it plans the cleaning itself and adapts it to the rooms. You no longer set suction, water and route yourself. “Routine” is for everyday cleaning, “Deep” for heavier dirt. “Off”: your settings apply.",mop_wash:"Mop washing",mop_wash_help:"How often the robot returns to the station while mopping to wash the mops.",mop_wash_when:"When",mop_wash_every:"Every {value}",mop_wash_off:"Off",mop_wash_off_help:"“Wash mops during cleaning” is off (Settings, Station).",route:"Route",mopping_type:"Mopping type",track_live:"Path",track_last:"Last cleaning",done_saugen:"Vacuumed",done_wischen:"Mopped",done_beides:"Vacuumed and mopped",way_saugen:"Vacuuming",way_wischen:"Mopping",way_beides:"Vacuuming and mopping",track_title:"Path",track_none:"There is no path for this cleaning.",track_loading:"Loading path …",track_other_map:"The path belongs to another map (floor).",track_exact:"Exact path as reported by the robot.",track_note:"From the robot's position about every 2 seconds: corners are rounded.",customized_active:"Customized cleaning is on: each room uses its own mode, suction and water.",room_settings:"Room settings",suction:"Suction",water:"Water",repeats:"Passes",max:"Max",clean_all:"Clean everything",clean_rooms:"Clean {count} rooms",clean_room:"Clean 1 room",pause:"Pause",resume:"Resume",stop:"Stop",dock:"Dock",locate:"Locate",skip:"Skip area",clear_warning:"Dismiss",progress:"Progress",now_in:"Now in {room}",locked:"Locked while cleaning",failed:"Command failed: {error}",problem:"Problem",statistics:"Statistics",stat_count:"Cleanings",stat_area:"Total area",stat_time:"Total time",stat_since:"First cleaning",avg_area:"Avg. area",avg_time:"Avg. duration",avg_note:"Average of {count} complete cleanings",chart_title:"Area cleaned in the last {count} cleanings (m²)",chart_hint:"Tap a bar for details",aborted_legend:"Hatched: aborted",recent:"Recent cleanings",aborted:"Aborted",finished:"Done",blocked_one:"1 room not reached",blocked_many:"{count} rooms not reached",no_history:"No cleanings stored yet.",map_tidy:"Tidied map",target_rooms:"Rooms",target_zones:"Zone",target_point:"Point",zone_hint:"Drag a rectangle on the map or tap it",zones_clear:"Clear zones",point_hint:"Tap a point on the map",clean_zones:"Clean {count} zones",clean_zone:"Clean 1 zone",clean_spot:"Clean here",goto:"Go there",need_zone:"Draw a zone first",need_point:"Pick a point first",maintenance:"Maintenance",station:"Station",close:"Close",reset:"Reset",reset_confirm:"Sure?",hours_left:"{hours} h left",due:"Due",soon:"Due soon",resets_disabled:"Some reset buttons are disabled in Home Assistant. Enable them on the device under “Entities”.",open_device:"Open device",care:"Care: station and consumables",open_panel:"Open in the sidebar",wash:"Wash mops",dry:"Dry mops",empty:"Empty bin",clean_washboard:"Clean washboard",drying_now:"Drying, {minutes} min left",auto_empty_mode:"Auto empty",drying_time:"Drying time",washing_mode:"Mop washing",water_temperature:"Water temperature",detergent_a:"Add detergent",clean_water_tank_status:"Clean water",dirty_water_tank_status:"Dirty water",dust_bag_status:"Dust bag",detergent_status:"Detergent",mop_pad:"Mops",self_wash_base_status:"Station",auto_empty_status:"Auto empty",editor_entity:"Vacuum (from the MOVA Hub add-on)",editor_name:"Name (optional)",editor_view:"View",view_voll:"Full: map of the home and all settings",view_kompakt:"Compact: status, start, favourites",credit:"Data and control come from the add-on",group_basis:"Basics",group_reinigung:"Cleaning",group_karte:"Map",group_station:"Station",group_wartung:"Maintenance",group_statistik:"Statistics",group_komfort:"Comfort",favorites:"Favourites",favorite_add:"Add favourite",favorite_save_title:"Save favourite",favorite_name:"Name",favorite_save:"Save",favorite_same_name:"A favourite with this name will be replaced.",favorite_start:"Start",favorite_plan:"Schedule …",favorite_delete:"Delete",favorite_delete_confirm:"Really delete?",plan:"Schedule",plan_title:"Schedule run",plan_at:"Start at",plan_plus:"+{hours} h",plan_tomorrow:"Tomorrow {time}",plan_button:"Schedule",plan_past:"This time is in the past.",plan_settings:"The current settings are applied at the start.",planned:"Scheduled",plan_delete:"Delete scheduled run",plan_delete_confirm:"Delete?",today:"Today",tomorrow:"Tomorrow",job_rooms:"{count} rooms",job_room:"1 room",job_zones:"{count} zones",job_zone:"1 zone",job_spot:"Spot",no_integration:"Favourites and scheduling need the MOVA Cockpit integration for this vacuum."}},fe={de:{unknown:"Unbekannt",idle:"Bereit",paused:"Pausiert",error:"Fehler",sweeping:"Saugt",mopping:"Wischt",sweeping_and_mopping:"Saugt und wischt",returning:"Fährt zur Station",returning_to_wash:"Fährt zum Mopp-Waschen",returning_install_mop:"Holt die Mopps",returning_remove_mop:"Legt die Mopps ab",returning_auto_empty:"Fährt zum Absaugen",returning_to_drain:"Fährt zum Entleeren",charging:"Lädt",charging_completed:"Geladen",smart_charging:"Lädt (intelligent)",intelligent_recharging:"Lädt nach",drying:"Trocknet die Mopps",washing:"Wäscht die Mopps",washing_paused:"Mopp-Waschen pausiert",auto_emptying:"Saugt den Staubbehälter ab",emptying:"Leert",building:"Erstellt die Karte",upgrading:"Aktualisiert",station_reset:"Station wird zurückgesetzt",water_check:"Prüft das Wasser",clean_add_water:"Füllt Wasser nach",clean_summon:"Saugt (gerufen)",remote_control:"Fernsteuerung",second_cleaning:"Nachwischen",spot_cleaning:"Spot-Reinigung",waiting_for_task:"Wartet auf Auftrag",station_cleaning:"Reinigt die Station",draining:"Entleert",auto_water_draining:"Entleert Wasser",dust_bag_drying:"Trocknet den Staubbeutel",dust_bag_drying_paused:"Staubbeutel-Trocknung pausiert",heading_to_extra_cleaning:"Fährt zur Zusatzreinigung",extra_cleaning:"Zusatzreinigung",shortcut:"Kurzbefehl",initial_deep_cleaning:"Erste Tiefenreinigung",initial_deep_cleaning_paused:"Tiefenreinigung pausiert",sanitizing:"Desinfiziert",sanitizing_with_dry:"Desinfiziert und trocknet",changing_mop:"Wechselt die Mopps",changing_mop_paused:"Mopp-Wechsel pausiert",installing_mop:"Setzt die Mopps ein",uninstalling_mop:"Legt die Mopps ab",entering_dock:"Fährt in die Station",leaving_dock:"Verlässt die Station",clean_water_tank_not_installed:"Frischwassertank fehlt",clean_water_tank_low_water:"Frischwasser fast leer",dirty_water_tank_not_installed_or_full:"Schmutzwassertank voll oder nicht eingesetzt",detergent_low_detergent:"Reinigungsmittel fast leer",dust_bag_not_installed:"Staubbeutel fehlt",dust_bag_check:"Staubbeutel prüfen",low_water:"Wenig Wasser"},en:{idle:"Ready",returning:"Returning to dock",charging_completed:"Charged",auto_emptying:"Emptying dust bin",washing:"Washing mops",drying:"Drying mops"}},ve={de:{sweeping:"Saugen",mopping:"Wischen",sweeping_and_mopping:"Saugen & Wischen",mopping_after_sweeping:"Erst saugen, dann wischen",quiet:"Leise",standard:"Standard",strong:"Stark",turbo:"Turbo",slightly_dry:"Leicht feucht",moist:"Feucht",wet:"Nass",off:"Aus",routine_cleaning:"Routine",deep_cleaning:"Gründlich",quick:"Schnell",intensive:"Intensiv",vacuum_and_mop:"Saugen & Wischen",mop_after_vacuum:"Erst saugen, dann wischen",daily:"Täglich",accurate:"Genau",intelligent:"Intelligent",low_frequency:"Seltener",high_frequency:"Häufiger",light:"Leicht",deep:"Gründlich",ultra_washing:"Intensiv",normal:"Normal",mild:"Lauwarm",warm:"Warm",hot:"Heiß"},en:{sweeping:"Vacuum",mopping:"Mop",sweeping_and_mopping:"Vacuum & mop",mopping_after_sweeping:"Vacuum, then mop",quiet:"Quiet",standard:"Standard",strong:"Strong",turbo:"Turbo",slightly_dry:"Slightly damp",moist:"Damp",wet:"Wet",off:"Off",routine_cleaning:"Routine",deep_cleaning:"Deep",quick:"Quick",intensive:"Intensive",vacuum_and_mop:"Vacuum & mop",mop_after_vacuum:"Vacuum, then mop",daily:"Daily",accurate:"Accurate",intelligent:"Smart",low_frequency:"Less often",high_frequency:"More often",light:"Light",deep:"Deep",ultra_washing:"Intense",normal:"Normal",mild:"Mild",warm:"Warm",hot:"Hot"}};function be(e,t){return ve[ke(e)][t]??Ae(t)}const ye={de:{main_brush:"Hauptbürste",side_brush:"Seitenbürste",filter:"Filter",sensor:"Sensoren",wheel:"Räder",mop_pad:"Mopp-Pads",silver_ion:"Silberionen",tank_filter:"Tankfilter",squeegee:"Abzieher",detergent:"Reinigungsmittel",dirty_water_channel:"Schmutzwasserkanal",deodorizer:"Geruchsfilter",water_outlet_filter:"Wasserauslassfilter",onboard_dirty_water_tank:"Schmutzwassertank im Roboter",fluffing_roller:"Flusenwalze",roller_mop_filter:"Rollenmopp-Filter",track_cleaning:"Schienen reinigen",washboard_cleaning:"Waschbrett reinigen",filter_cleaning:"Filter reinigen",antiscalant:"Entkalker"},en:{main_brush:"Main brush",side_brush:"Side brush",filter:"Filter",sensor:"Sensors",wheel:"Wheels",mop_pad:"Mop pads",silver_ion:"Silver ion",tank_filter:"Tank filter",squeegee:"Squeegee",detergent:"Detergent",dirty_water_channel:"Dirty water channel",deodorizer:"Deodorizer",water_outlet_filter:"Water outlet filter",onboard_dirty_water_tank:"Onboard dirty water tank",fluffing_roller:"Fluffing roller",roller_mop_filter:"Roller mop filter",track_cleaning:"Track cleaning",washboard_cleaning:"Washboard cleaning",filter_cleaning:"Filter cleaning",antiscalant:"Antiscalant"}};const $e={de:{cleaning:"Ganze Wohnung",room_cleaning:"Räume",zone_cleaning:"Zone",spot_cleaning:"Punkt",fast_mapping:"Kartierung",default_mode:"Standard",cleangenius:"CleanGenius",water_stain_cleaning:"Wasserflecken",other:"Sonstiges"},en:{cleaning:"Whole home",room_cleaning:"Rooms",zone_cleaning:"Zone",spot_cleaning:"Spot",default_mode:"Standard"}};const we={de:{installed:"Eingesetzt",not_installed:"Nicht eingesetzt",low_water:"Wenig Wasser",not_installed_or_full:"Voll oder nicht eingesetzt",check:"Prüfen",disabled:"Aus",low_detergent:"Fast leer",mop_installed:"Eingesetzt",in_station:"In der Station",idle:"Bereit",washing:"Wäscht",drying:"Trocknet",returning:"Fährt zurück",paused:"Pausiert",clean_add_water:"Füllt Wasser nach",returning_to_drain:"Fährt zum Entleeren",returning_for_dry_mop:"Fährt zum Trocknen",active:"Läuft",not_performed:"Nicht ausgeführt"},en:{installed:"Installed",not_installed:"Not installed",not_installed_or_full:"Full or not installed",low_detergent:"Almost empty",in_station:"In the station",idle:"Ready",active:"Running"}};function xe(e,t){return we[ke(e)][t]??Ae(t)}function ke(e){return(e?.locale?.language??e?.language??"de").startsWith("de")?"de":"en"}const ze={Room:"Raum","Living Room":"Wohnzimmer","Primary Bedroom":"Hauptschlafzimmer",Study:"Arbeitszimmer",Kitchen:"Küche","Dining Hall":"Esszimmer",Bathroom:"Bad",Balcony:"Balkon",Corridor:"Flur","Utility Room":"Hauswirtschaftsraum",Closet:"Abstellraum","Meeting Room":"Besprechungsraum",Office:"Büro","Fitness Area":"Fitnessraum","Recreation Area":"Freizeitraum","Secondary Bedroom":"Schlafzimmer"};function Se(e,t){const[,i,n]=/^(.*?)( \d+)?$/.exec(t)??[],s=void 0!==i&&Object.prototype.hasOwnProperty.call(ze,i)?ze[i]:void 0;return"de"===ke(e)&&s?s+(n??""):t}function Me(e,t,i={}){let n=ge[ke(e)][t]??ge.de[t];for(const[e,t]of Object.entries(i))n=n.replace(`{${e}}`,String(t));return n}function Ae(e){const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}function Re(e,t){return fe[ke(e)][t]??Ae(t)}function De(e){switch(e){case"cleaning":case"returning":return"active";case"docked":return"ok";case"paused":return"warn";case"error":return"error";default:return"idle"}}const Te={entity:"editor_entity",name:"editor_name",ansicht:"editor_view"};class Ee extends ce{setConfig(e){this._config=e}render(){return this.hass&&this._config?B`<ha-form
      .hass=${this.hass}
      .data=${{ansicht:"voll",...this._config}}
      .schema=${e=this.hass,[{name:"entity",required:!0,selector:{entity:{domain:"vacuum"}}},{name:"name",selector:{text:{}}},{name:"ansicht",selector:{select:{mode:"list",options:["voll","kompakt"].map(t=>({value:t,label:Me(e,`view_${t}`)}))}}}]}
      .computeLabel=${e=>Me(this.hass,Te[e.name])}
      @value-changed=${this._changed}
    ></ha-form>
    <p class="credit">
      ${Me(this.hass,"credit")}
      <a href="https://github.com/JustAnotherPU/mova-local-ha" target="_blank" rel="noreferrer">MOVA Local</a>
      (JustAnotherPU)
    </p>`:B``;var e}_changed(e){const t={...e.detail.value};t.name||delete t.name,"kompakt"!==t.ansicht&&delete t.ansicht,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}}Ee.styles=r`
    .credit {
      margin: 16px 0 0;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .credit a {
      color: var(--primary-color);
    }
  `,e([pe({attribute:!1})],Ee.prototype,"hass",void 0),e([me()],Ee.prototype,"_config",void 0);const Ce=r`
  :host {
    /* Flächen: warmes Anthrazit, von hinten nach vorn heller */
    --ds-bg: #151412;
    --ds-surface: #1f1e1b;
    --ds-surface-2: #2a2925;
    --ds-surface-3: #353430;
    --ds-line: rgba(255, 248, 235, 0.08);
    --ds-glass: rgba(42, 41, 37, 0.72);
    /* Text: heller als im Vorbild, damit Grau auf Dunkel lesbar bleibt (≥ 4,5:1) */
    --ds-text: #f5f2eb;
    --ds-text-2: #bdb7ab;
    --ds-text-3: #8d887e;
    /* Signal */
    --ds-gold: #edc96e;
    --ds-gold-soft: rgba(237, 201, 110, 0.16);
    /* Gold als Schrift auf Flächen */
    --ds-gold-text: #edc96e;
    --ds-on-gold: #1d1b16;
    --ds-ok: #7cc59a;
    --ds-warn: #e9a95a;
    --ds-error: #e8735f;
    --ds-info: #8bb8dc;
    /* Form */
    --ds-radius-l: 24px;
    --ds-radius-m: 16px;
    --ds-radius-s: 12px;
    --ds-pill: 999px;
    --ds-gap: 12px;
    --ds-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    --ds-blur: blur(18px) saturate(140%);
    --ds-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
    /* Bilder: Licht von oben links, weiche Schatten */
    --ds-img-shadow: rgba(0, 0, 0, 0.55);
    --ds-img-floor: rgba(237, 201, 110, 0.1);
  }
  :host([hell]) {
    --ds-bg: #f3efe6;
    --ds-surface: #fffdf8;
    --ds-surface-2: #ece6da;
    --ds-surface-3: #e0d9cb;
    --ds-line: rgba(40, 34, 20, 0.1);
    --ds-glass: rgba(255, 253, 248, 0.78);
    --ds-text: #1f1d19;
    --ds-text-2: #5c574d;
    --ds-text-3: #7a7468;
    --ds-gold: #e2b54d;
    --ds-gold-soft: rgba(201, 150, 40, 0.16);
    --ds-gold-text: #8a6410;
    --ds-on-gold: #1f1d19;
    --ds-ok: #2f8a57;
    --ds-warn: #b86a12;
    --ds-error: #c2412d;
    --ds-info: #2f6f9f;
    --ds-shadow: 0 6px 20px rgba(60, 45, 15, 0.12);
    --ds-img-shadow: rgba(60, 45, 15, 0.28);
    --ds-img-floor: rgba(201, 150, 40, 0.12);
  }
`,We=r`
  :host {
    --primary-color: var(--ds-gold);
    --text-primary-color: var(--ds-on-gold);
    --primary-background-color: var(--ds-bg);
    --secondary-background-color: var(--ds-surface-2);
    --card-background-color: var(--ds-surface);
    --ha-card-background: var(--ds-surface);
    --ha-card-border-radius: var(--ds-radius-l);
    --ha-card-border-width: 0;
    --ha-card-border-color: transparent;
    --ha-card-box-shadow: none;
    --primary-text-color: var(--ds-text);
    --secondary-text-color: var(--ds-text-2);
    --disabled-text-color: var(--ds-text-3);
    --divider-color: var(--ds-line);
    --error-color: var(--ds-error);
    --warning-color: var(--ds-warn);
    --success-color: var(--ds-ok);
    --info-color: var(--ds-info);
    --mdc-theme-primary: var(--ds-gold);
    --mvc-accent: var(--ds-gold);
    --mvc-on-accent: var(--ds-on-gold);
    --mvc-surface: var(--ds-surface-2);
    --mvc-radius: var(--ds-radius-m);
    color: var(--ds-text);
    -webkit-font-smoothing: antialiased;
  }
`,Oe={basis:{state:["sensor","state"],task_status:["sensor","task_status"],battery_level:["sensor","battery_level"],charging_status:["sensor","charging_status"],error:["sensor","error"],problem:["binary_sensor","problem"],clear_warning:["button","clear_warning"]},reinigung:{cleaning_mode:["select","cleaning_mode"],suction_level:["select","suction_level"],max_suction_power:["switch","max_suction_power"],mop_pad_humidity:["select","mop_pad_humidity"],wetness_level:["number","wetness_level"],cleangenius:["select","cleangenius"],cleangenius_mode:["select","cleangenius_mode"],cleaning_route:["select","cleaning_route"],mopping_type:["select","mopping_type"],mop_temperature:["select","mop_temperature"],cleaning_progress:["sensor","cleaning_progress"],cleaning_time:["sensor","cleaning_time"],cleaned_area:["sensor","cleaned_area"],current_room:["sensor","current_room"],skip_current_area:["button","skip_current_area"],mop_again_dirty_areas:["button","mop_again_dirty_areas"],customized_cleaning:["switch","customized_cleaning"],shortcuts:["sensor","shortcuts"]},karte:{map:["camera","map"],map_clean:["camera","map_clean"]},station:{self_wash_base_status:["sensor","self_wash_base_status"],clean_water_tank_status:["sensor","clean_water_tank_status"],dirty_water_tank_status:["sensor","dirty_water_tank_status"],dust_bag_status:["sensor","dust_bag_status"],detergent_status:["sensor","detergent_status"],auto_empty_status:["sensor","auto_empty_status"],drying_progress:["sensor","drying_progress"],drying_left:["sensor","drying_left"],mop_pad:["sensor","mop_pad"],self_clean:["button","self_clean"],manual_drying:["button","manual_drying"],start_auto_empty:["button","start_auto_empty"],auto_empty_mode:["select","auto_empty_mode"],drying_time:["select","drying_time"],self_clean_enabled:["switch","self_clean_enabled"],self_clean_frequency:["select","self_clean_frequency"],self_clean_area:["number","self_clean_area"],self_clean_time:["number","self_clean_time"],washing_mode:["select","washing_mode"],water_temperature:["select","water_temperature"],detergent_a:["switch","detergent_a"]},wartung:{main_brush_left:["sensor","main_brush_left"],main_brush_time_left:["sensor","main_brush_time_left"],side_brush_left:["sensor","side_brush_left"],side_brush_time_left:["sensor","side_brush_time_left"],filter_left:["sensor","filter_left"],filter_time_left:["sensor","filter_time_left"],sensor_dirty_left:["sensor","sensor_dirty_left"],sensor_dirty_time_left:["sensor","sensor_dirty_time_left"],wheel_dirty_left:["sensor","wheel_dirty_left"],wheel_dirty_time_left:["sensor","wheel_dirty_time_left"],antiscalant:["sensor","antiscalant"],maintenance:["binary_sensor","maintenance"],reset_main_brush:["button","reset_main_brush"],reset_side_brush:["button","reset_side_brush"],reset_filter:["button","reset_filter"],reset_sensor:["button","reset_sensor"],reset_wheel:["button","reset_wheel"],reset_antiscalant:["button","reset_antiscalant"]},statistik:{cleaning_count:["sensor","cleaning_count"],total_cleaned_area:["sensor","total_cleaned_area"],total_cleaning_time:["sensor","total_cleaning_time"],first_cleaning_date:["sensor","first_cleaning_date"],cleaning_history:["sensor","cleaning_history"]},komfort:{dnd:["switch","dnd"],volume:["number","volume"],child_lock:["switch","child_lock"],schedules:["sensor","schedules"]}},Fe=["state","battery_level","cleaning_mode","map"];function Le(e){return e.slice(e.indexOf(".")+1)}function Pe(e,t,i,n){const s=`${i}.${t.prefix}_${n}`;return s in e.states?s:function(e,t){const i=e.entities?.[t]?.device_id;return i?Object.values(e.entities??{}).filter(e=>e.device_id===i).map(e=>e.entity_id):[]}(e,t.vacuum).find(t=>t.startsWith(`${i}.`)&&t.endsWith(`_${n}`)&&t in e.states)}function Ne(e,t){const i={vacuum:t,prefix:Le(t)},n={},s=[];for(const t of Object.values(Oe))for(const[a,[r,o]]of Object.entries(t)){const t=Pe(e,i,r,o);t?n[a]=t:s.push(a)}return{...i,ids:n,missing:s}}function je(e){return Object.keys(e.states).filter(e=>e.startsWith("vacuum.")).sort((t,i)=>Number(`camera.${Le(i)}_map`in e.states)-Number(`camera.${Le(t)}_map`in e.states))}function He(e){const t=new Set;for(const i of Object.values(e.states)){const n=i.attributes?.sauger;i.entity_id.startsWith("sensor.")&&"string"==typeof n&&"favoriten"in i.attributes&&n in e.states&&t.add(n)}const i=je(e).filter(i=>!t.has(i)&&`camera.${Le(i)}_map`in e.states),n=t=>String(e.states[t]?.attributes?.friendly_name??Le(t)),s=(e,t)=>n(e).localeCompare(n(t));return[...[...t].sort(s).map(e=>({vacuum:e,name:n(e),configured:!0})),...i.sort(s).map(e=>({vacuum:e,name:n(e),configured:!1}))]}const Ve=new Set(["intensive","deep"]),Ke=new Set(["mopping","mopping_after_sweeping"]);function Be(e,t,i,n){const s=e.states[i],a=s?.attributes.options??[],r=e.entities?.[t]?.device_id,o=r&&e.devices?.[r]?.model||"";return/r2582|v50/i.test(`${o} ${t}`)||n&&Ke.has(n)?a:a.filter(e=>!Ve.has(e)||e===s?.state)}const Ue="ds-mova",Ie=U`<defs>
  <radialGradient id="${Ue}-top" cx="0.3" cy="0.15" r="0.95">
    <stop offset="0" stop-color="#ffffff"></stop>
    <stop offset="0.6" stop-color="#f3f2ef"></stop>
    <stop offset="1" stop-color="#dcd9d3"></stop>
  </radialGradient>
  <linearGradient id="${Ue}-side" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#d3d0ca"></stop>
    <stop offset="0.3" stop-color="#f6f5f2"></stop>
    <stop offset="0.7" stop-color="#eceae5"></stop>
    <stop offset="1" stop-color="#b9b5ae"></stop>
  </linearGradient>
  <linearGradient id="${Ue}-blende" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3b3c40"></stop>
    <stop offset="1" stop-color="#141517"></stop>
  </linearGradient>
  <linearGradient id="${Ue}-modul" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#55565b"></stop>
    <stop offset="1" stop-color="#26272a"></stop>
  </linearGradient>
  <linearGradient id="${Ue}-front" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#eeece8"></stop>
    <stop offset="0.3" stop-color="#fdfcfa"></stop>
    <stop offset="1" stop-color="#ebe9e4"></stop>
  </linearGradient>
  <linearGradient id="${Ue}-flanke" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#dedbd5"></stop>
    <stop offset="1" stop-color="#c3bfb8"></stop>
  </linearGradient>
  <linearGradient id="${Ue}-nische" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#c9c6c0"></stop>
    <stop offset="0.35" stop-color="#e4e2dd"></stop>
    <stop offset="1" stop-color="#d6d3cd"></stop>
  </linearGradient>
  <linearGradient id="${Ue}-rampe" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e2dfd9"></stop>
    <stop offset="1" stop-color="#c8c4bd"></stop>
  </linearGradient>
  <radialGradient id="${Ue}-schatten" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" style="stop-color: var(--ds-img-shadow, rgba(0,0,0,.5))"></stop>
    <stop offset="1" style="stop-color: var(--ds-img-shadow, rgba(0,0,0,.5))" stop-opacity="0"></stop>
  </radialGradient>
  <radialGradient id="${Ue}-boden" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" style="stop-color: var(--ds-img-floor, rgba(237,201,110,.1))"></stop>
    <stop offset="1" style="stop-color: var(--ds-img-floor, rgba(237,201,110,.1))" stop-opacity="0"></stop>
  </radialGradient>
</defs>`;function qe(e,t,i,n,s,a,r){const o=n*Math.sqrt(1-(s/i)**2);return`M${e-s} ${t+o+a} A${i} ${n} 0 0 0 ${e+s} ${t+o+a} L${e+s} ${t+o+r} A${i} ${n} 0 0 1 ${e-s} ${t+o+r} Z`}function Ge(e,t,i,n){const s=.3*i,a=.31*i,r=.27*i,o=t-.18*s,l=.11*i,c=.3*r;return U`
    <ellipse cx=${e} cy=${t+a+.55*s} rx=${1.1*i} ry=${.75*s} fill="url(#${Ue}-schatten)"></ellipse>
    <path d="M${e-.94*i} ${t+a} a${.94*i} ${s} 0 0 0 ${1.88*i} 0 v${.22*a} a${.94*i} ${s} 0 0 1 ${1.88*-i} 0 z"
      fill="#2a2a2c"></path>
    <path d="M${e-i} ${t} v${a} a${i} ${s} 0 0 0 ${2*i} 0 v${-a} z" fill="url(#${Ue}-side)"></path>
    <path d=${qe(e,t,i,s,.5*i,.2*a,.86*a)} fill="url(#${Ue}-blende)"></path>
    <path d=${qe(e,t,i,s,.5*i,.2*a,.86*a)} fill="none" stroke="#000" stroke-width=${.012*i}></path>
    <path d=${qe(e,t,i,s,.36*i,.26*a,.8*a)} fill="#0e0e10"></path>
    <path d=${qe(e,t,i,s,.2*i,.3*a,.76*a)} fill="url(#${Ue}-modul)" stroke="#6a6b70"
      stroke-width=${.008*i}></path>
    <circle cx=${e} cy=${t+s+.58*a} r=${.11*a} fill="#0c0c0d" stroke="#77787d" stroke-width=${.008*i}></circle>
    <path d=${qe(e,t,i,s,.17*i,.36*a,.4*a)} fill="#8a8b90" opacity="0.6"></path>
    <ellipse cx=${e} cy=${t} rx=${i} ry=${s} fill="url(#${Ue}-top)"></ellipse>
    <ellipse cx=${e} cy=${t+.04*s} rx=${.93*i} ry=${.9*s} fill="none" stroke="#000" stroke-opacity="0.06"
      stroke-width=${.012*i}></ellipse>
    <path d="M${e-r} ${o} v${l} a${r} ${c} 0 0 0 ${2*r} 0 v${-l} z" fill="url(#${Ue}-side)"></path>
    <path d=${qe(e,o,r,c,.72*r,.3*l,.72*l)} fill="#202123"></path>
    ${n?U`<path d="M${e-r} ${o+.95*l} a${r} ${c} 0 0 0 ${2*r} 0" fill="none" stroke=${n}
          stroke-width=${.025*i} stroke-linecap="round"></path>`:""}
    <ellipse cx=${e} cy=${o} rx=${r} ry=${c} fill="url(#${Ue}-top)"></ellipse>
    <ellipse cx=${e-.42*i} cy=${t-.4*s} rx=${.3*i} ry=${.2*s} fill="#fff" opacity="0.55"></ellipse>`}function Ze(e,t){const i=58,n=142,s=12,a=140;return U`
    <ellipse cx="100" cy="192" rx="94" ry="14" fill="url(#${Ue}-boden)"></ellipse>
    <ellipse cx="104" cy="188" rx="72" ry="8" fill="url(#${Ue}-schatten)"></ellipse>
    <path d="M${34} ${194} L${62} ${180} H${148} L${162} ${194} Z" fill="url(#${Ue}-rampe)"></path>
    <path d="M${46} ${189} H${156} M${54} ${185} H${152}" stroke="#b5b1aa" stroke-width="0.8"
      stroke-dasharray="2 2.5"></path>
    <path d="M${141} ${18} L${156} ${12} V${176} L${141} ${182} Z" fill="url(#${Ue}-flanke)"></path>
    <path d="M${64} ${s} H${137} Q${n} ${s} ${n} ${18} L${156} ${12} Q${156} ${6} ${150} ${6}
      H${78} Z" fill="#f7f6f3"></path>
    <rect x=${134} y=${a} width=${16.4} height=${42} rx="3" fill="url(#${Ue}-flanke)"></rect>
    <path d="M${66} ${a} H${136} V${180} H${66} Z" fill="url(#${Ue}-nische)"></path>
    <path d="M${66} ${a} H${136} V${145} H${66} Z" fill="#000" opacity="0.12"></path>
    <rect x=${134} y=${a} width="5" height=${42} rx="2" fill="#f4f3ef"></rect>
    <path d="M${i} ${20} Q${i} ${s} ${66} ${s} H${134} Q${n} ${s} ${n} ${20} V${a} H${i} Z" fill="url(#${Ue}-front)"></path>
    <path d="M${60} ${19} H${140}" stroke="#000" stroke-opacity="0.08" stroke-width="0.8"></path>
    <rect x=${90} y=${11.5} width="20" height="2" rx="1" fill="#d7d4ce"></rect>
    <rect x=${93} y=${32} width="14" height="2.4" rx="1.2" fill="#b9b6b0"></rect>
    <path d="M${i} ${100} H${136} Q${143} ${100} ${143} ${107} V${133} Q${143} ${a} ${136} ${a} H${i} Z"
      fill="url(#${Ue}-front)" stroke="#000" stroke-opacity="0.09" stroke-width="0.8"></path>
    <path d="M${i} ${a} H${138}" stroke="#000" stroke-opacity="0.18" stroke-width="1.4"></path>
    <path d="M${i} ${141.2} H${138}" stroke="#fff" stroke-opacity="0.8" stroke-width="0.8"></path>
    <rect x=${i} y=${20} width="6" height=${120} fill="#fff" opacity="0.5"></rect>
    ${t?U`<circle cx=${100} cy=${26} r="1.8" fill=${t}></circle>`:""}
    ${e?Ge(94,164,52,t):""}`}function Ye(e,t,i){return U`<svg class="bild roboter-bild" viewBox="0 0 200 120" role="img" aria-label=${t}>
    ${Ie} ${Ge(100,44,88,i)}
  </svg>`}const Je=new Set(["unavailable","unknown"]);function Qe(e,t){if(!t)return;const i=e.states[t]?.state;return void 0===i||Je.has(i)?void 0:i}function Xe(e,t){const i=Qe(e,t);if(void 0===i)return;const n=Number(i);return Number.isFinite(n)?n:void 0}const et=[["main_brush","main_brush_left","main_brush_time_left","reset_main_brush"],["side_brush","side_brush_left","side_brush_time_left","reset_side_brush"],["filter","filter_left","filter_time_left","reset_filter"],["sensor","sensor_dirty_left","sensor_dirty_time_left","reset_sensor"],["wheel","wheel_dirty_left","wheel_dirty_time_left","reset_wheel"],["mop_pad","mop_pad_left","mop_pad_time_left","reset_mop_pad"],["silver_ion","silver_ion_left","silver_ion_time_left","reset_silver_ion"],["tank_filter","tank_filter_left","tank_filter_time_left","reset_tank_filter"],["squeegee","squeegee_left","squeegee_time_left","reset_squeegee"],["detergent","detergent_left","detergent_time_left","reset_detergent"],["dirty_water_channel","dirty_water_channel_dirty_left","dirty_water_channel_dirty_time_left","reset_dirty_water_channel"],["deodorizer","deodorizer_left","deodorizer_time_left","reset_deodorizer"],["water_outlet_filter","water_outlet_filter_dirty_left","water_outlet_filter_dirty_time_left","reset_water_outlet_filter"],["onboard_dirty_water_tank","onboard_dirty_water_tank_left","onboard_dirty_water_tank_time_left","reset_onboard_dirty_water_tank"],["fluffing_roller","fluffing_roller_dirty_left","fluffing_roller_dirty_time_left","reset_fluffing_roller"],["roller_mop_filter","roller_mop_filter_dirty_left","roller_mop_filter_dirty_time_left","reset_roller_mop_filter"],["track_cleaning","track_cleaning_left","track_cleaning_time_left","reset_track_cleaning"],["washboard_cleaning","washboard_cleaning_left","washboard_cleaning_time_left","reset_washboard_cleaning"],["filter_cleaning","filter_cleaning_left","filter_cleaning_time_left","reset_filter_cleaning"],["antiscalant","antiscalant","scale_inhibitor_time_left","reset_antiscalant"]];function tt(e){return void 0===e?"ok":e<=5?"due":e<=20?"soon":"ok"}const it=new Set(["not_installed","low_water","not_installed_or_full","check","low_detergent","no_water_left","no_water_left_after_clean","no_water_for_clean","tank_not_installed"]),nt=["clean_water_tank_status","dirty_water_tank_status","dust_bag_status","detergent_status","mop_pad","self_wash_base_status","auto_empty_status"];function st(e){return void 0!==e&&it.has(e)}function at(e,t){const i=e.entities?.[t]?.device_id;return function(e){const t=(e??"").toLowerCase();return t.includes("e40")?"e40":t.includes("e30")?"e30":"allgemein"}((i?e.devices?.[i]?.model:void 0)??String(e.states[t]?.attributes.friendly_name??t))}function rt(e){return"cleaning"===e||"returning"===e?"var(--ds-gold, #edc96e)":void 0}function ot(e,t){return void 0===e?"mdi:battery-unknown":`mdi:battery${t?"-charging":""}${e>=95?"":`-${Math.max(10,10*Math.round(e/10))}`}`}function lt(e,t,i){const n=e.states[t.vacuum],s=Qe(e,t.ids.state),a=Xe(e,t.ids.battery_level),r="charging"===s||"smart_charging"===s,o="docked"===n?.state||r||"idle"===s,l=Qe(e,t.ids.self_wash_base_status);return B`<div class="hero">
    <div class="hero-text">
      <div class="hero-name">${i}</div>
      <div class="status">
        <span class="dot ${De(n?.state)}"></span>
        <span class="state-text">${Re(e,s??n?.state??"unavailable")}</span>
      </div>
      ${void 0===a?q:B`<div class="hero-figure" title=${Me(e,"battery")}>
            <span class="hero-number">${a}</span><span class="hero-unit">%</span>
            <ha-icon .icon=${ot(a,r)}></ha-icon>
          </div>
          <div class="hero-meter ${a<=20?"low":""}"><div style="width: ${Math.max(0,Math.min(100,a))}%"></div></div>`}
      ${l&&"idle"!==l?B`<div class="hero-note">${Me(e,"self_wash_base_status")}: ${xe(e,l)}</div>`:q}
    </div>
    <div class="hero-pic">${function(e,t,i,n){return U`<svg class="bild station-bild" viewBox="0 0 200 206" role="img" aria-label=${t}>
    ${Ie}
    ${i?Ze(!0,n):U`<g transform="translate(30 -2) scale(0.88)">${Ze(!1,n)}</g>`}
    ${i?"":Ge(56,170,46,n)}
  </svg>`}(at(e,t.vacuum),i,o,rt(n?.state))}</div>
  </div>`}function ct(e,t){const i=(n=function(e,t){const i=[];for(const[n,s,a,r]of et){const o=Pe(e,t,"sensor",s);if(!o)continue;const l=Xe(e,o);i.push({part:n,percent:l,hours:a?Xe(e,Pe(e,t,"sensor",a)):void 0,level:tt(l),reset:Pe(e,t,"button",r)})}return i}(e,t),n.some(e=>"due"===e.level)?"due":n.some(e=>"soon"===e.level)?"soon":"ok");var n;return"ok"!==i?i:function(e,t){return nt.some(i=>st(Qe(e,t.ids[i])))}(e,t)?"soon":"ok"}const dt="/mova-cockpit",ht=["steuerung","karte","pflege","einstellungen","statistik"];function ut(e,t){const i=new URLSearchParams;return e&&i.set("sauger",e),i.set("tab",t),`${dt}?${i}`}const pt=r`
    :host {
      --mvc-accent: var(--primary-color, #03a9f4);
      --mvc-radius: var(--ha-card-border-radius, 16px);
      --mvc-surface: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
      --mvc-on-accent: var(--text-primary-color, #fff);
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
`,mt=r`
    .header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 16px 8px;
    }
    .avatar {
      flex: none;
      width: 56px;
      height: 40px;
      display: grid;
      place-items: center;
    }
    .avatar svg {
      width: 100%;
      height: auto;
      display: block;
    }
    /* Großer Kopf der Seitenleiste mit Station und Akku */
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(130px, min(44%, 240px));
      align-items: center;
      gap: 8px;
      margin: 12px 12px 8px;
      padding: 18px 8px 0 20px;
      border-radius: var(--ds-radius-l, 24px);
      background:
        radial-gradient(120% 90% at 85% 95%, var(--ds-gold-soft, rgba(237, 201, 110, 0.16)), transparent 60%),
        var(--ds-surface-2, var(--mvc-surface));
      overflow: hidden;
    }
    .hero-text {
      min-width: 0;
      padding-bottom: 18px;
    }
    .hero-name {
      font-size: 1.35rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .hero-figure {
      display: flex;
      align-items: baseline;
      gap: 4px;
      margin-top: 14px;
      font-variant-numeric: tabular-nums;
    }
    .hero-number {
      font-size: 3rem;
      line-height: 1;
      font-weight: 600;
      letter-spacing: -0.03em;
    }
    .hero-unit {
      font-size: 1.1rem;
      color: var(--secondary-text-color);
    }
    .hero-figure ha-icon {
      --mdc-icon-size: 20px;
      color: var(--ds-gold, var(--mvc-accent));
      align-self: center;
      margin-left: 4px;
    }
    .hero-meter {
      height: 6px;
      margin-top: 10px;
      max-width: 180px;
      border-radius: 3px;
      background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
      overflow: hidden;
    }
    .hero-meter div {
      height: 100%;
      border-radius: inherit;
      background: var(--ds-gold, var(--mvc-accent));
      transition: width 0.6s var(--ds-ease, ease);
    }
    .hero-meter.low div {
      background: var(--error-color);
    }
    .hero-note {
      margin-top: 10px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .hero-pic svg {
      width: 100%;
      max-height: 220px;
      display: block;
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
      transition: background 0.2s;
    }
    button.tool:hover {
      background: var(--ds-surface-3, var(--mvc-surface));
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
      border: 2px solid var(--ds-surface-2, var(--card-background-color, #fff));
      background: var(--warning-color, #ffa000);
    }
    button.tool .badge.due {
      background: var(--error-color, #db4437);
    }
`;class _t extends ce{constructor(){super(...arguments),this._robotKey=""}static getConfigElement(){return document.createElement("mova-card-editor")}static getStubConfig(e){return{entity:je(e)[0]??""}}setConfig(e){if(!e||"string"!=typeof e.entity||!e.entity.startsWith("vacuum."))throw new Error("entity: vacuum.… fehlt / missing");this._config=e,this._robotKey=""}get _compact(){return"kompakt"===this._config?.ansicht}getCardSize(){return this._compact?4:12}getGridOptions(){return this._compact?{columns:6,min_columns:6,rows:"auto"}:{columns:12,min_columns:6,rows:"auto"}}_resolved(e){const t=`${this._config.entity}|${Object.keys(e.states).length}|${Object.keys(e.entities??{}).length}`;return this._robot&&t===this._robotKey||(this._robot=Ne(e,this._config.entity),this._robotKey=t),this._robot}_open(e){history.pushState(null,"",ut(this._config.entity,e)),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}willUpdate(){this.hass&&this.toggleAttribute("hell",!1===this.hass.themes?.darkMode)}render(){const e=this.hass,t=this._config;if(!e||!t)return q;const i=e.states[t.entity];if(!i)return B`<ha-card><div class="warning">${Me(e,"entity_missing",{entity:t.entity})}</div></ha-card>`;const n=this._resolved(e),s=t.name??i.attributes.friendly_name??n.prefix;return B`<ha-card class=${this._compact?"compact":""}>
      ${function(e,t,i,n=q){const s=e.states[t.vacuum],a=Qe(e,t.ids.state),r=Xe(e,t.ids.battery_level),o=ot(r,"charging"===a||"smart_charging"===a);return B`<div class="header">
    <div class="avatar">${Ye(at(e,t.vacuum),i,rt(s?.state))}</div>
    <div class="title">
      <div class="name">${i}</div>
      <div class="status">
        <span class="dot ${De(s?.state)}"></span>
        <span class="state-text">${Re(e,a??s?.state??"unavailable")}</span>
        ${void 0===r?q:B`<span class="battery" title=${Me(e,"battery")}>
              <ha-icon .icon=${o}></ha-icon>${r} %
            </span>`}
      </div>
    </div>
    ${n}
  </div>`}(e,n,s,this._tools(e,n))}
      <mova-control .hass=${e} .vacuum=${t.entity} .mode=${this._compact?"kompakt":"voll"}></mova-control>
    </ha-card>`}_tools(e,t){const i=ct(e,t),n=(e,t,i,n="")=>B`<button class="tool" data-tab=${e} title=${i} aria-label=${i} @click=${()=>this._open(e)}>
        <ha-icon icon=${t}></ha-icon>${n?B`<span class="badge ${n}"></span>`:q}
      </button>`;return B`<div class="tools">
      ${n("pflege","mdi:wrench-outline",Me(e,"care"),"ok"===i?"":i)}
      ${this._compact?n("steuerung","mdi:arrow-expand",Me(e,"open_panel")):t.ids.cleaning_count||t.ids.cleaning_history?n("statistik","mdi:chart-bar",Me(e,"statistics")):q}
    </div>`}}_t.styles=[Ce,We,pt,mt,r`
      ha-card {
        overflow: hidden;
        background:
          radial-gradient(90% 60% at 100% 0%, var(--ds-gold-soft), transparent 55%),
          var(--ds-surface);
        color: var(--ds-text);
        padding-bottom: 16px;
      }
      ha-card.compact {
        padding-bottom: 12px;
      }
      .warning {
        padding: 12px 16px;
        color: var(--error-color, #db4437);
      }
    `],e([pe({attribute:!1})],_t.prototype,"hass",void 0),e([me()],_t.prototype,"_config",void 0);const gt=["reinigung","teppich","hindernisse","station","nicht_stoeren","akku","roboter","weitere"],ft={reinigung:"mdi:broom",teppich:"mdi:rug",hindernisse:"mdi:eye-outline",station:"mdi:home-import-outline",nicht_stoeren:"mdi:sleep",akku:"mdi:battery-charging-outline",roboter:"mdi:robot-vacuum",weitere:"mdi:dots-horizontal-circle-outline"},vt={de:{reinigung:"Reinigung",teppich:"Teppich",hindernisse:"Hindernisse und KI",station:"Station",nicht_stoeren:"Nicht stören",akku:"Akku und Laden",roboter:"Roboter",weitere:"Weitere"},en:{reinigung:"Cleaning",teppich:"Carpet",hindernisse:"Obstacles and AI",station:"Station",nicht_stoeren:"Do not disturb",akku:"Battery and charging",roboter:"Robot",weitere:"More"}};const bt={cleaning_route:["reinigung","Route","Schnell fährt weitere Bahnen, Standard gründlicher.","Route","Quick uses wider lanes, standard is more thorough."],mopping_type:["reinigung","Wischart","Wie gründlich gewischt wird, bei Robotern ohne Route.","Mopping type","How thoroughly to mop, on robots without a route."],wetness_level:["reinigung","Wassermenge (fein)","Feinstufe des Wassers beim Wischen, 1 bis 32.","Water level (fine)","Fine water level for mopping, 1 to 32."],mop_temperature:["reinigung","Mopp-Temperatur","Mit warmen Mopps wischen.","Mop temperature","Mop with warm pads."],cleangenius_mode:["reinigung","CleanGenius-Art","Was CleanGenius macht: saugen und wischen oder erst saugen, dann wischen.","CleanGenius mode","What CleanGenius does: vacuum and mop, or mop after vacuuming."],customized_cleaning:["reinigung","Raumweise Einstellungen","Jeder Raum reinigt mit seinen eigenen Einstellungen aus der App.","Per-room settings","Each room cleans with its own settings from the app."],resume_cleaning:["reinigung","Nach dem Laden fortsetzen","Bei leerem Akku laden und danach weiterreinigen.","Resume after charging","Charge when the battery is low, then continue."],tight_mopping:["reinigung","Enges Wischen","Wischt mit engeren Bahnen.","Tight mopping","Mops in tighter lanes."],side_reach:["reinigung","Seitenbürste ausfahren","Die Seitenbürste fährt an Kanten und in Ecken aus.","Side brush reach","The side brush extends at edges and corners."],mop_extend:["reinigung","Mopp ausfahren","Der Mopp fährt an Kanten aus.","Mop extend","The mop extends at edges."],mop_extend_frequency:["reinigung","Mopp ausfahren: wie oft","Wie oft der Mopp an Kanten ausfährt.","Mop extend frequency","How often the mop extends at edges."],gap_cleaning_extension:["reinigung","Spalten wischen","Wischt in schmale Spalten, etwa an Möbelfüßen.","Gap mopping","Mops into narrow gaps, e.g. around furniture legs."],mopping_under_furnitures:["reinigung","Unter Möbeln wischen","Fährt den Mopp unter niedrige Möbel aus.","Mop under furniture","Extends the mop under low furniture."],floor_direction_cleaning:["reinigung","Entlang der Dielen","Reinigt in Richtung der Bodendielen.","Along floorboards","Cleans along the direction of the floorboards."],intelligent_stain_cleaning:["reinigung","Flecken gezielt reinigen","Erkannte Flecken werden gründlicher gewischt.","Stain cleaning","Detected stains are mopped more thoroughly."],stain_avoidance:["reinigung","Flecken umfahren","Fährt um nasse oder klebrige Flecken herum.","Stain avoidance","Drives around wet or sticky stains."],pressurized_cleaning:["reinigung","Mit Druck wischen","Drückt den Mopp stärker auf den Boden.","Pressurized mopping","Presses the mop harder onto the floor."],large_particles_boost:["reinigung","Grobe Partikel","Mehr Saugkraft bei groben Partikeln.","Large particles boost","More suction for large particles."],hair_compression:["reinigung","Haare verdichten","Verdichtet Haare im Staubbehälter.","Hair compression","Compresses hair in the dust bin."],side_brush_carpet_rotate:["reinigung","Seitenbürste auf Teppich","Seitenbürste dreht auch auf Teppich.","Side brush on carpet","Side brush also spins on carpet."],auto_lds_coverage:["reinigung","Lasersensor absenken","Senkt den Lasersensor, um unter niedrige Möbel zu fahren.","Lower laser sensor","Lowers the laser sensor to get under low furniture."],low_lying_area_frequency:["reinigung","Niedrige Bereiche","Wie oft unter niedrigen Möbeln gereinigt wird.","Low-lying areas","How often areas under low furniture are cleaned."],lds_state:["reinigung","Lasersensor angehoben","Lasersensor oben (aus) oder abgesenkt.","Laser sensor raised","Laser sensor up or lowered."],uv_sterilization:["reinigung","UV-Licht","Entkeimt mit UV-Licht während der Reinigung.","UV sterilization","Sterilizes with UV light while cleaning."],water_electrolysis:["reinigung","Elektrolysewasser","Wischt mit elektrolysiertem Wasser.","Electrolysed water","Mops with electrolysed water."],pet_focused_cleaning:["reinigung","Haustierbereiche","Reinigt Futter- und Schlafplätze von Haustieren gründlicher.","Pet areas","Cleans pet feeding and sleeping spots more thoroughly."],carpet_cleaning:["teppich","Teppich mit Mopp","Was der Roboter beim Wischen mit Teppich macht.","Carpet while mopping","What the robot does with carpet while mopping."],carpet_boost:["teppich","Teppich-Turbo","Mehr Saugkraft auf Teppich.","Carpet boost","More suction on carpet."],intensive_carpet_cleaning:["teppich","Teppich gründlich","Teppich in engeren Bahnen saugen.","Deep carpet cleaning","Vacuum carpet in tighter lanes."],clean_carpets_first:["teppich","Teppiche zuerst","Erst Teppiche saugen, dann wischen.","Carpets first","Vacuum carpets first, then mop."],lift_chassis_on_carpet:["teppich","Auf Teppich anheben","Hebt das Gehäuse auf Teppich an.","Lift on carpet","Lifts the chassis on carpet."],close_roller_cover_on_carpet:["teppich","Rollenabdeckung schließen","Schließt die Abdeckung der Wischrolle auf Teppich.","Close roller cover","Closes the mop roller cover on carpet."],obstacle_avoidance:["hindernisse","Hindernisse umfahren","Weicht erkannten Hindernissen aus.","Obstacle avoidance","Avoids detected obstacles."],ai_obstacle_detection:["hindernisse","KI-Hinderniserkennung","Erkennt Kabel, Socken und Ähnliches mit der Kamera.","AI obstacle detection","Detects cables, socks and the like with the camera."],ai_furniture_detection:["hindernisse","Möbel erkennen","Erkennt Möbel und trägt sie in die Karte ein.","Furniture detection","Detects furniture and adds it to the map."],ai_fluid_detection:["hindernisse","Flüssigkeiten erkennen","Erkennt verschüttete Flüssigkeiten.","Fluid detection","Detects spilled liquids."],ai_pet_detection:["hindernisse","Haustiere erkennen","Erkennt Haustiere und ihren Kot.","Pet detection","Detects pets and pet waste."],pet_focused_detection:["hindernisse","Haustier-Fokus","Achtet besonders auf Haustiere.","Pet focus","Pays special attention to pets."],fuzzy_obstacle_detection:["hindernisse","Unklare Hindernisse","Umfährt auch Hindernisse, die nicht sicher erkannt sind.","Uncertain obstacles","Also avoids obstacles it is not sure about."],ai_obstacle_picture:["hindernisse","Fotos von Hindernissen","Speichert Fotos erkannter Hindernisse.","Obstacle photos","Saves photos of detected obstacles."],ai_obstacle_image_upload:["hindernisse","Hindernisfotos hochladen","Lädt Hindernisfotos hoch.","Upload obstacle photos","Uploads obstacle photos."],pet_picture:["hindernisse","Fotos von Haustieren","Speichert Fotos von Haustieren.","Pet photos","Saves photos of pets."],dynamic_obstacle_cleaning:["hindernisse","Nah an Hindernisse","Reinigt nach dem Ausweichen nah am Hindernis.","Close to obstacles","Cleans close to an obstacle after avoiding it."],collision_avoidance:["hindernisse","Sanft anfahren","Weniger Stöße an Möbeln.","Gentle collisions","Fewer bumps into furniture."],intelligent_recognition:["hindernisse","Intelligente Erkennung","Erkennt Bodenarten und Bereiche.","Smart recognition","Recognises floor types and areas."],obstacle_crossing_mode:["hindernisse","Schwellen überwinden","Wie der Roboter über Schwellen klettert.","Threshold crossing","How the robot climbs thresholds."],active_suspension_crossing:["hindernisse","Federung beim Überfahren","Hebt sich beim Überfahren von Schwellen an.","Suspension crossing","Raises itself when crossing thresholds."],human_follow:["hindernisse","Person folgen","Folgt einer Person (Kamera).","Follow person","Follows a person (camera)."],auto_empty_mode:["station","Automatisch absaugen","Wann die Station den Staubbehälter absaugt.","Auto empty","When the station empties the dust bin."],auto_empty_area:["station","Absaugen nach Fläche","Bei „Häufiger“: alle so viele m² absaugen.","Empty after area","With “more often”: empty every this many m²."],washing_mode:["station","Mopp-Wäsche","Wie gründlich die Station die Mopps wäscht.","Mop washing","How thoroughly the station washes the mops."],water_temperature:["station","Wassertemperatur","Temperatur des Waschwassers.","Water temperature","Temperature of the washing water."],drying_time:["station","Trockenzeit","Wie lange die Mopps nach der Reinigung trocknen.","Drying time","How long the mops dry after cleaning."],auto_drying:["station","Automatisch trocknen","Mopps nach der Reinigung trocknen.","Auto drying","Dry the mops after cleaning."],smart_drying:["station","Intelligent trocknen","Trockenzeit nach Feuchte wählen.","Smart drying","Choose drying time by humidity."],silent_drying:["station","Leise trocknen","Trocknet leiser, dafür länger.","Silent drying","Dries more quietly but longer."],hot_washing:["station","Heiß waschen","Mopps mit heißem Wasser waschen.","Hot washing","Wash mops with hot water."],self_clean_enabled:["station","Mopps zwischendurch waschen","Die Station wäscht die Mopps während der Reinigung.","Wash mops during cleaning","The station washes the mops during cleaning."],self_clean_frequency:["station","Waschen: wann","Nach Fläche, Zeit, Raum oder intelligent.","Washing: when","By area, time, room or smart."],self_clean_area:["station","Waschen nach Fläche","Mopps alle so viele m² waschen.","Wash after area","Wash mops every this many m²."],self_clean_time:["station","Waschen nach Zeit","Mopps alle so viele Minuten waschen.","Wash after time","Wash mops every this many minutes."],smart_mop_washing:["station","Intelligent waschen","Wäscht nach Verschmutzung.","Smart mop washing","Washes by how dirty the mops are."],auto_mount_mop:["station","Mopps automatisch anbringen","Mopps in der Station ab- und anlegen.","Auto mop mounting","Detach and attach mops in the station."],auto_change_mop:["station","Mopps wechseln","Wechselt die Mopps automatisch.","Auto mop change","Changes the mops automatically."],auto_water_refilling:["station","Wasser nachfüllen","Füllt Wasser automatisch nach (Festwasseranschluss).","Auto water refill","Refills water automatically (plumbed)."],auto_add_detergent:["station","Reinigungsmittel zugeben","Gibt Reinigungsmittel automatisch zu.","Auto add detergent","Adds detergent automatically."],mopping_with_detergent:["station","Mit Reinigungsmittel wischen","Reinigungsmittel ins Wischwasser.","Mop with detergent","Detergent in the mopping water."],detergent_a:["station","Reinigungsmittel (Fach A)","Reinigungsmittel aus Fach A zugeben.","Detergent (tank A)","Add detergent from tank A."],detergent_b:["station","Reinigungsmittel (Fach B)","Menge aus Fach B.","Detergent (tank B)","Amount from tank B."],detergent_c:["station","Reinigungsmittel (Fach C)","Menge aus Fach C.","Detergent (tank C)","Amount from tank C."],dust_bag_drying:["station","Staubbeutel trocknen","Trocknet den Staubbeutel gegen Gerüche.","Dust bag drying","Dries the dust bag against odours."],dnd:["nicht_stoeren","Nicht stören","In dieser Zeit startet der Roboter nicht von selbst.","Do not disturb","The robot does not start on its own in this time."],dnd_start:["nicht_stoeren","Beginn","","Start",""],dnd_end:["nicht_stoeren","Ende","","End",""],dnd_reduce_volume:["nicht_stoeren","Leiser","Ansagen leiser.","Lower volume","Quieter voice prompts."],dnd_disable_resume_cleaning:["nicht_stoeren","Nicht fortsetzen","Nach dem Laden nicht weiterreinigen.","Do not resume","Do not continue after charging."],dnd_disable_auto_empty:["nicht_stoeren","Nicht absaugen","Die Station saugt nicht ab.","No auto empty","The station does not empty."],battery_charge_level:["akku","Laden bis","Schont den Akku, wenn nicht ganz voll geladen wird.","Charge up to","Saves the battery when not charged fully."],auto_charging:["akku","Intelligent laden","Lädt nur so weit, wie für die nächste Reinigung nötig.","Smart charging","Charges only as far as needed for the next clean."],off_peak_charging:["akku","Laden außerhalb der Spitzenzeit","Lädt bevorzugt im gewählten Zeitraum.","Off-peak charging","Prefers charging in the chosen period."],off_peak_charging_start:["akku","Beginn","","Start",""],off_peak_charging_end:["akku","Ende","","End",""],volume:["roboter","Lautstärke","Lautstärke der Ansagen.","Volume","Volume of voice prompts."],voice_assistant:["roboter","Sprachassistent","Reagiert auf Sprachbefehle.","Voice assistant","Responds to voice commands."],voice_assistant_language:["roboter","Sprache des Assistenten","","Assistant language",""],child_lock:["roboter","Kindersicherung","Sperrt die Tasten am Roboter.","Child lock","Locks the buttons on the robot."],ring_light_always_on:["roboter","Ringlicht immer an","","Ring light always on",""],fill_light:["roboter","Zusatzlicht","Licht für die Kamera im Dunkeln.","Fill light","Light for the camera in the dark."],map_saving:["roboter","Karte speichern","Speichert die Karte dauerhaft.","Save map","Keeps the map."],video_prompt_level:["roboter","Hinweis bei Video","Wie der Roboter anzeigt, dass jemand zuschaut.","Video prompt","How the robot shows that someone is watching."]},yt={de:{"cleaning_route.quick":"Schnell","cleaning_route.intensive":"Intensiv","cleaning_route.deep":"Tiefenreinigung","mopping_type.daily":"Täglich","mopping_type.accurate":"Genau","mopping_type.deep":"Tief","carpet_cleaning.avoidance":"Umfahren","carpet_cleaning.adaptation":"Anpassen","carpet_cleaning.remove_mop":"Mopps ablegen","carpet_cleaning.cross":"Überfahren","carpet_cleaning.ignore":"Ignorieren","cleangenius_mode.vacuum_and_mop":"Saugen & Wischen","cleangenius_mode.mop_after_vacuum":"Erst saugen, dann wischen","auto_lds_coverage.security":"Vorsichtig","auto_lds_coverage.extreme":"Maximal","low_lying_area_frequency.weekly":"Wöchentlich","low_lying_area_frequency.daily":"Täglich","obstacle_crossing_mode.hurdle":"Klettern","obstacle_crossing_mode.synchronized_dual_leg":"Mit beiden Beinen","detergent_b.high":"Viel","detergent_c.high":"Viel","mop_extend_frequency.high":"Häufig","video_prompt_level.weak":"Beim Start und Ende","video_prompt_level.strong":"Alle 15 Sekunden","video_prompt_level.quiet":"Nur Licht","self_clean_frequency.by_area":"Nach Fläche","self_clean_frequency.by_time":"Nach Zeit","self_clean_frequency.by_room":"Nach Raum","voice_assistant_language.default":"Standard","voice_assistant_language.german":"Deutsch","voice_assistant_language.english":"Englisch","voice_assistant_language.french":"Französisch","voice_assistant_language.italian":"Italienisch","voice_assistant_language.russian":"Russisch","voice_assistant_language.korean":"Koreanisch","voice_assistant_language.chinese":"Chinesisch"},en:{"cleaning_route.quick":"Quick","cleaning_route.intensive":"Intensive","cleaning_route.deep":"Deep cleaning","mopping_type.daily":"Daily","mopping_type.accurate":"Accurate","mopping_type.deep":"Deep","carpet_cleaning.avoidance":"Avoid","carpet_cleaning.adaptation":"Adapt","carpet_cleaning.remove_mop":"Remove mops","carpet_cleaning.cross":"Cross","carpet_cleaning.ignore":"Ignore","cleangenius_mode.vacuum_and_mop":"Vacuum & mop","cleangenius_mode.mop_after_vacuum":"Vacuum, then mop","auto_lds_coverage.security":"Careful","auto_lds_coverage.extreme":"Maximum","low_lying_area_frequency.weekly":"Weekly","low_lying_area_frequency.daily":"Daily","obstacle_crossing_mode.hurdle":"Climb","obstacle_crossing_mode.synchronized_dual_leg":"Both legs","detergent_b.high":"High","detergent_c.high":"High","mop_extend_frequency.high":"Often","video_prompt_level.weak":"At start and end","video_prompt_level.strong":"Every 15 seconds","video_prompt_level.quiet":"Light only","self_clean_frequency.by_area":"By area","self_clean_frequency.by_time":"By time","self_clean_frequency.by_room":"By room"}};function $t(e,t,i){const n=ke(e);return yt[n][`${t}.${i}`]??yt.de[`${t}.${i}`]??be(e,i)}const wt=new Set(["cleaning_mode","suction_level","mop_pad_humidity","wetness_level","cleangenius","cleangenius_mode","cleaning_route","mopping_type","max_suction_power"]),xt=new Set(["switch","select","number","text","time"]);const kt=[["slightly_dry",5],["moist",16],["wet",27]];function zt(e){return e<6?"slightly_dry":e>26?"wet":"moist"}const St=new Set(["cleaning"]);function Mt(e){return Math.min(3,Math.max(1,Math.round(e)||1))}const At=e=>Math.max(-32767,Math.min(32767,Math.round(e)));function Rt(e){return{x:At(e.x),y:At(e.y)}}function Dt(e){let[t,i]=e[0]<=e[2]?[e[0],e[2]]:[e[2],e[0]],[n,s]=e[1]<=e[3]?[e[1],e[3]]:[e[3],e[1]];const a=(e,t)=>{if(t-e>100)return[e,t];const i=(e+t)/2;return[i-100,i+100]};return[t,i]=a(t,i),[n,s]=a(n,s),[At(t),At(n),At(i),At(s)]}const Tt=(e,t,i)=>({domain:"vacuum",service:"send_command",data:{entity_id:e,command:t,params:i}});function Et(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function Ct(e){return Array.isArray(e)?e.filter(e=>"number"==typeof e):[]}const Wt="mova_cockpit";function Ot(e,t){switch(t.ziel){case"raeume":{if(t.raumnamen?.length)return t.raumnamen.map(t=>Se(e,t)).join(", ");const i=t.raeume?.length??0;return 1===i?Me(e,"job_room"):Me(e,"job_rooms",{count:i})}case"zonen":{const i=t.zonen?.length??0;return 1===i?Me(e,"job_zone"):Me(e,"job_zones",{count:i})}case"punkt":return Me(e,"job_spot");default:return Me(e,"scope_all")}}const Ft=e=>String(e).padStart(2,"0");function Lt(e){return`${e.getFullYear()}-${Ft(e.getMonth()+1)}-${Ft(e.getDate())}T${Ft(e.getHours())}:${Ft(e.getMinutes())}`}function Pt(e){const t=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(e);if(!t)return;const i=new Date(+t[1],+t[2]-1,+t[3],+t[4],+t[5]);return Number.isNaN(i.getTime())?void 0:i}function Nt(e,t,i=0){return new Date(e.getFullYear(),e.getMonth(),e.getDate()+1,t,i)}function jt(e,t,i){const n=i[0]-t[0],s=i[1]-t[1],a=Math.hypot(n,s);return a?Math.abs((e[0]-t[0])*s-(e[1]-t[1])*n)/a:Math.hypot(e[0]-t[0],e[1]-t[1])}function Ht(e,t){if(e.length<3)return e.slice();const i=new Uint8Array(e.length),n=[[0,e.length-1]];for(i[0]=i[e.length-1]=1;n.length;){const[s,a]=n.pop();let r=0,o=-1;for(let t=s+1;t<a;t++){const i=jt(e[t],e[s],e[a]);i>r&&(r=i,o=t)}r>t&&(i[o]=1,n.push([s,o],[o,a]))}return e.filter((e,t)=>i[t])}function Vt(e,t){return e.map(e=>"M"+e.map(([e,i])=>t.left+e*t.grid+" "+-(t.top+i*t.grid)).join("L")+"Z").join("")}function Kt(e,t){const i=[...new Set(t)].filter(e=>e>=1&&e<=63),n={},s=(i,n,s)=>function(e,t,i,n){const s=(s,a)=>s>=0&&a>=0&&s<t&&a<i&&n(e[a*t+s]),a=new Map,r=t+1,o=(e,t,i,n)=>{const s=t*r+e,o=n*r+i,l=a.get(s);l?l.push(o):a.set(s,[o])};for(let e=0;e<i;e++)for(let i=0;i<t;i++)s(i,e)&&(s(i,e-1)||o(i,e,i+1,e),s(i+1,e)||o(i+1,e,i+1,e+1),s(i,e+1)||o(i+1,e+1,i,e+1),s(i-1,e)||o(i,e+1,i,e));const l=[];for(const[e,t]of a)for(;t.length;){const t=[];let i=e;do{t.push([i%r,Math.floor(i/r)]),i=a.get(i).pop()}while(i!==e);l.push(t)}return l}(t,e.width,e.height,i).filter(e=>e.length>=s).map(e=>function(e,t){let i=0,n=0;return e.forEach((t,s)=>{const a=Math.hypot(t[0]-e[0][0],t[1]-e[0][1]);a>i&&(i=a,n=s)}),[...Ht(e.slice(0,n+1),t),...Ht([...e.slice(n),e[0]],t).slice(1,-1)]}(e,n)).filter(e=>e.length>2);for(const t of i)n[t]=Vt(s(e=>e===t,.95,8),e);const a=s(e=>0!==e,.95,8),r=a.flat(),o=r.length?[e.left+Math.min(...r.map(e=>e[0]))*e.grid,e.top+Math.min(...r.map(e=>e[1]))*e.grid,e.left+Math.max(...r.map(e=>e[0]))*e.grid,e.top+Math.max(...r.map(e=>e[1]))*e.grid]:null;return{rooms:n,base:Vt(a,e),box:o}}const Bt={0:[1,0],90:[0,1],180:[-1,0],270:[0,-1]};function Ut(e,[t,i]){const[n,s]=Bt[e.turn],a=t*e.k,r=-i*e.k;return[n*a-s*r+e.x,s*a+n*r+e.y]}function It(e,[t,i]){const[n,s]=Bt[e.turn],a=t-e.x,r=i-e.y;return[(n*a+s*r)/e.k,-(-s*a+n*r)/e.k]}function qt(e,t,[i,n],s,a){const r=Math.min(a,Math.max(s,e.k*t)),o=r/e.k;return{...e,k:r,x:i-(i-e.x)*o,y:n-(n-e.y)*o}}const Gt={no_go:{name:["Sperrzone","No-go zone"],hint:["Hier fährt der Roboter nie","The robot never goes here"],icon:"mdi:cancel",shape:"rect",route:"zones",key:"no_go",max:50,size:[1e3,1e3]},no_mop:{name:["Wischverbot","No-mop zone"],hint:["Hier wird nur gesaugt","Vacuum only"],icon:"mdi:water-off-outline",shape:"rect",route:"zones",key:"no_mop",max:50,size:[1200,1e3]},walls:{name:["Virtuelle Wand","Virtual wall"],hint:["Linie, die er nicht überquert","A line it does not cross"],icon:"mdi:wall",shape:"line",route:"zones",key:"walls",max:50,size:[1200,0]},passable:{name:["Schwelle","Threshold"],hint:["Darf überfahren werden","May be crossed"],icon:"mdi:check-underline",shape:"line",route:"thresholds",key:"passable",max:20,size:[900,0]},impassable:{name:["Hohe Schwelle","High threshold"],hint:["Nicht überfahren","Do not cross"],icon:"mdi:close-outline",shape:"line",route:"thresholds",key:"impassable",max:20,size:[900,0]},ramps:{name:["Rampe","Ramp"],hint:["Schräge zwischen Räumen","Slope between rooms"],icon:"mdi:slope-uphill",shape:"rect",route:"thresholds",key:"ramps",max:20,size:[800,500]},curtains:{name:["Vorhang","Curtain"],hint:["Darf durchfahren werden","May be driven through"],icon:"mdi:curtains",shape:"line",route:"curtains",key:"lines",max:10,size:[1200,0]},low_lying:{name:["Niedrige Stelle","Low area"],hint:["Unter Sofa oder Bett","Under a sofa or bed"],icon:"mdi:arrow-collapse-down",shape:"rect",route:"low_lying",key:"areas",max:20,size:[1500,900]},carpet:{name:["Teppich","Carpet"],hint:["Den er nicht selbst erkennt","One it does not detect"],icon:"mdi:rug",shape:"rect",route:"carpets",key:null,max:20,size:[1600,1200]},furniture:{name:["Möbel","Furniture"],hint:["Sofa, Tisch, Bett und mehr","Sofa, table, bed and more"],icon:"mdi:sofa-outline",shape:"rect",route:"furniture",key:null,max:30,size:[1e3,1e3]}},Zt=Object.keys(Gt),Yt=["no_go","no_mop","walls","passable","impassable","ramps","curtains","low_lying"],Jt=100,Qt={1:[["Einzelbett","Single bed"],1e3,2e3],2:[["Doppelbett","Double bed"],1500,2e3],3:[["Sessel","Armchair"],800,700],4:[["Sofa, 2 Sitze","Sofa, 2 seats"],1400,600],5:[["Sofa, 3 Sitze","Sofa, 3 seats"],2300,700],24:[["Ecksofa","Corner sofa"],2800,1700],6:[["Esstisch","Dining table"],1200,800],8:[["Couchtisch, rund","Coffee table, round"],1e3,1e3],25:[["Couchtisch, eckig","Coffee table, square"],800,800],7:[["Nachttisch","Nightstand"],500,400],18:[["TV-Schrank","TV cabinet"],1600,300],19:[["Bücherregal","Bookshelf"],800,300],21:[["Kleiderschrank","Wardrobe"],2e3,600],20:[["Schuhschrank","Shoe cabinet"],800,400],23:[["Standspiegel","Standing mirror"],800,400],14:[["Kühlschrank","Fridge"],600,600],15:[["Waschmaschine","Washing machine"],600,600],17:[["Klimagerät","Air conditioner"],400,400],9:[["Toilette","Toilet"],400,600],22:[["Pflanzen","Plants"],300,300],11:[["Tierbett","Pet bed"],500,400],12:[["Futternapf","Pet bowl"],400,200],10:[["Katzenklo, offen","Litter box, open"],300,500],16:[["Katzenklo, zu","Litter box, closed"],300,500],13:[["Tierunterlage","Pet mat"],400,600]},Xt=(e,t)=>Array.isArray(e)&&e.length>=t&&e.slice(0,t).every(e=>"number"==typeof e);function ei(e,t,i){const n="low_lying"===e,s=Xt(t.box,4)&&Xt(t.raw,n?8:4),a=!n&&"rect"===Gt[e].shape&&s&&t.raw.length>4&&"number"==typeof t.raw[4]?t.raw[4]:0;return{uid:e+i,kind:e,box:s?t.box.slice():null,raw:t.raw,from:s?t.box.slice():null,angle:a,id:null,type:null,round:!1,fixed:!s,sized:s&&a%360==0}}function ti(e){const t=[],i=e.lists||{};for(const e of Yt)(i[e]||[]).forEach((i,n)=>t.push(ei(e,i,n)));return(e.carpets||[]).forEach((e,i)=>{const n=Xt(e.box,4)&&"number"==typeof e.id&&[5,6,7].includes(e.type);t.push({uid:"carpet"+i,kind:"carpet",box:Xt(e.box,4)?e.box.map(Math.round):null,raw:e.raw,from:null,angle:0,id:e.id,type:e.type,round:"ellipse"===e.shape||1===e.shape,fixed:!n,sized:n})}),(e.furniture||[]).forEach((e,i)=>{if(3===e.edit_type)return;const n=[e.x0,e.y0,e.x1,e.y1],s=Xt(n,4)&&e.type in Qt;t.push({uid:"furniture"+i,kind:"furniture",box:Xt(n,4)?n:null,raw:e.raw,from:null,angle:e.angle||0,id:e.id,type:e.type,round:!1,fixed:!s,sized:!1})}),t}function ii(e,t=!0){const i=e=>(Math.abs(e)/1e3).toFixed(2).replace(".",t?",":"."),n=e.box;return n?"line"===Gt[e.kind].shape?`${i(Math.hypot(n[2]-n[0],n[3]-n[1]))} m`:`${i(n[2]-n[0])} × ${i(n[3]-n[1])} m`:""}function ni(e,t,i){const n=e.box;return t=Math.round(t),i=Math.round(i),{...e,box:[n[0]+t,n[1]+i,n[2]+t,n[3]+i]}}function si(e){const t=e.box;return"line"===Gt[e.kind].shape?[[t[0],t[1]],[t[2],t[3]]]:[[t[0],t[1]],[t[2],t[1]],[t[2],t[3]],[t[0],t[3]]]}function ai(e,[t,i]){const n=e.box;if(!n)return 1/0;if("line"===Gt[e.kind].shape){const e=n[2]-n[0],s=n[3]-n[1],a=e*e+s*s,r=a?Math.max(0,Math.min(1,((t-n[0])*e+(i-n[1])*s)/a)):0;return Math.hypot(t-n[0]-r*e,i-n[1]-r*s)}return Math.hypot(Math.max(n[0]-t,0,t-n[2]),Math.max(n[1]-i,0,i-n[3]))}const ri=e=>e.map(Math.round),oi=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function li(e){if(null!==e.raw&&void 0!==e.raw&&(!e.from||oi(e.from,e.box)))return e.raw;const t=e.box,i=e.from,n="low_lying"===e.kind,s="rect"===Gt[e.kind].shape;if(i&&t[2]-t[0]===i[2]-i[0]&&t[3]-t[1]===i[3]-i[1]){const a=[t[0]-i[0],t[1]-i[1]],r=n?8:4,o=e.raw.slice(0,r).map((e,t)=>Math.round(e+a[t%2]));return s&&!n&&e.raw.length>4?[...o,Math.round(e.raw[4])]:o}const a=ri(t);return n?[a[0],a[1],a[2],a[1],a[2],a[3],a[0],a[3]]:a}function ci(e){const t=ri(e.box);return e.round?{shape:"ellipse",coords:[Math.round((t[0]+t[2])/2),Math.round((t[1]+t[3])/2),Math.max(1,Math.round((t[2]-t[0])/2)),Math.max(1,Math.round((t[3]-t[1])/2))],type:e.type}:{shape:"rect",coords:t,type:e.type}}const di=e=>[Math.round((e[0]+e[2])/2),Math.round((e[1]+e[3])/2)];function hi(e,t){const i=new Map(ti(e).map(e=>[e.uid,e])),n=e=>JSON.stringify([e.box,e.angle,e.type,e.round]);let s=0;for(const e of t)i.has(e.uid)&&n(i.get(e.uid))===n(e)||s++,i.delete(e.uid);return s+i.size}const ui={1:["Wohnzimmer","Living room"],2:["Hauptschlafzimmer","Primary bedroom"],3:["Arbeitszimmer","Study"],4:["Küche","Kitchen"],5:["Esszimmer","Dining room"],6:["Bad","Bathroom"],7:["Balkon","Balcony"],8:["Flur","Corridor"],9:["Hauswirtschaftsraum","Utility room"],10:["Abstellraum","Closet"],11:["Besprechungsraum","Meeting room"],12:["Büro","Office"],13:["Fitnessraum","Fitness area"],14:["Freizeitraum","Recreation area"],15:["Schlafzimmer","Secondary bedroom"]};function pi(e,t=!0){const i=/ (\d+)$/.exec(e.name),n=ui[e.type];return n?n[t?0:1]+(i?` ${i[1]}`:""):e.name===`Room ${e.id}`?`${t?"Raum":"Room"} ${e.id}`:e.name}const mi={zones:["Sperrzonen und Wände","Zones and walls"],thresholds:["Schwellen","Thresholds"],curtains:["Vorhänge","Curtains"],low_lying:["Niedrige Stellen","Low areas"],carpets:["Teppiche","Carpets"],carpet_masks:["Teppiche","Carpets"],carpet_cleanset:["Teppich-Reinigung","Carpet cleaning"],furniture:["Möbel","Furniture"],rename_room:["Raum umbenannt","Room renamed"],set_room_type:["Raumart","Room type"],hide_room:["Raum ausgeblendet","Room hidden"],show_room:["Raum eingeblendet","Room shown"],rename_map:["Karte umbenannt","Map renamed"],rotate_map:["Karte gedreht","Map rotated"],select_map:["Karte gewählt","Map selected"],move_wall:["Wand verschoben","Wall moved"],reset_walls:["Wände zurückgesetzt","Walls reset"],router:["Router","Router"]},_i=[[/robot offline/,"Der Roboter ist nicht verbunden."],[/no reply from the robot/,"Der Roboter hat nicht geantwortet."],[/robot error|non-zero code/,"Der Roboter hat die Änderung abgelehnt."],[/rate limit/,"Das ging zu schnell. Bitte kurz warten."],[/while a task is open|a task is open/,"Das geht nicht, solange der Roboter arbeitet."],[/must be on the dock/,"Der Roboter muss dafür in der Station stehen."],[/waiting for the robot to upload/,"Der Roboter übernimmt noch die letzte Änderung."],[/temporary map is open/,"Der Roboter hat gerade eine vorläufige Karte offen."],[/temporary map state unknown/,"Der Roboter hat noch keine aktuelle Karte geschickt. Bitte gleich noch einmal versuchen."],[/current value is unknown/,"Der Roboter meldet die bisherigen Werte nicht. Deshalb wird hier nichts überschrieben."],[/backup failed/,"Die Sicherung vorher ist nicht gelungen, deshalb wurde nichts geändert."],[/nothing to undo/,"Es gibt nichts zurückzunehmen."],[/furniture list (does not match|changed)|robot's furniture list/,"Die Möbel haben sich am Roboter geändert. Bitte die Karte neu laden."],[/customi[sz]ed cleaning/,"Eigene Einstellungen je Raum sind am Roboter ausgeschaltet."]];function gi(e,t=!0){const i="string"==typeof e.daten?.error?e.daten.error:"",n=t?_i.find(([e])=>e.test(i)):void 0;return n?n[1]:i||(e.status?`${t?"Fehler":"Error"} ${e.status}`:t?"Das Add-on antwortet nicht.":"The add-on does not answer.")}const fi=e=>200===e.status&&!!e.daten&&!1!==e.daten.ok,vi=e=>409===e.status&&/waiting for the robot to upload/.test(e.daten?.error??""),bi={de:{menu:"Menü",tab_control:"Steuerung",tab_map:"Karte",tab_care:"Pflege",tab_settings:"Einstellungen",tab_stats:"Statistik",no_robot:"Kein Roboter gefunden. Die Seitenleiste zeigt die Roboter des Add-ons MOVA Hub.",not_configured:"Die Integration MOVA Cockpit kennt diesen Roboter nicht: keine Favoriten, kein Archiv, keine Schätzung. Ist sie eingerichtet?",station:"Station",parts:"Teile",summary_due:"{count} fällig",summary_soon:"{count} bald fällig",summary_ok:"Alles in Ordnung",care_replace:"Wechseln",care_clean:"Reinigen",care_refill:"Nachfüllen",done_replace:"Gewechselt",done_clean:"Gereinigt",done_refill:"Nachgefüllt",last_replace:"Zuletzt gewechselt am {date}",last_clean:"Zuletzt gereinigt am {date}",last_refill:"Zuletzt nachgefüllt am {date}",confirm:"Zähler zurücksetzen?",hours_left:"noch {hours} h",due_at:"Fällig etwa am {date}",due:"Fällig",soon:"Bald fällig",estimate:"Schätzung aus {count} Reinigungen der letzten {days} Tage, im Mittel {minutes} min am Tag.",estimate_missing:"Für eine Schätzung des Termins braucht es Reinigungen aus mindestens drei Tagen.",reset_missing:"Einige Knöpfe zum Zurücksetzen sind in Home Assistant deaktiviert. Am Gerät unter „Entitäten“ aktivieren.",tips_note:"Hinweise sind allgemein gehalten; genaue Schritte stehen in der Anleitung des Roboters.",unavailable:"Gerade nicht verfügbar",period:"Zeitraum",from:"von",to:"bis",dnd_note:"Hier steht der erste Zeitraum von „Nicht stören“. Weitere Zeiträume aus der MOVA-App bleiben, wie sie sind.",settings_note:"Änderungen gehen sofort an den Roboter.",no_settings:"Keine Einstellungen gefunden. Läuft das Add-on mit discovery_set: all?",failed:"Befehl fehlgeschlagen: {error}",stat_count:"Reinigungen",stat_area:"Fläche gesamt",stat_time:"Zeit gesamt",stat_since:"Erste Reinigung",archive:"Archiv",archive_count:"{count} Reinigungen gesammelt, die älteste vom {date}.",archive_empty:"Das Archiv ist noch leer. Es sammelt ab jetzt jede Reinigung, auch über die 20 des Add-ons hinaus.",station_actions:"Station bedienen",rooms:"Räume",rooms_custom:"Raumweise Einstellungen",rooms_custom_help:"An: Jeder Raum reinigt mit seinen eigenen Werten von unten. Aus: Für alle Räume gelten die Einstellungen der Steuerung.",rooms_off_note:"Die Werte gelten erst, wenn „Raumweise Einstellungen“ an ist; ändern lassen sie sich auch nur dann.",rooms_order_note:"Die Reihenfolge gilt, wenn die ganze Wohnung oder mehrere Räume auf einmal gereinigt werden.",rooms_order_reset:"Reihenfolge zurücksetzen",rooms_pending:"Wird übernommen, sobald der Roboter seine Karte neu hochlädt …",rooms_loading:"Räume werden geladen …",rooms_other:"Raumeinstellungen gibt es hier nur für {robot}: MOVA Local liefert sie bei mehreren Robotern nur für den ersten. Für diesen Roboter bitte die MOVA-App nehmen.",rooms_no_addon:"Das Add-on MOVA Hub antwortet nicht. Adresse prüfen: Einstellungen → Geräte & Dienste → MOVA → Neu konfigurieren.",rooms_no_map:"Der Roboter hat noch keine Karte hochgeladen.",rooms_unclear:"Unklar, für welchen Roboter MOVA Local die Räume liefert: Die Räume passen zu keiner oder zu mehreren Karten.",rooms_unknown:"Die Integration MOVA Cockpit kennt diesen Roboter nicht.",rooms_err_off:"„Raumweise Einstellungen“ ist am Roboter aus.",rooms_err_refused:"Der Roboter hat die Änderung abgelehnt: {error}",rooms_err:"Änderung fehlgeschlagen: {error}",room_up:"Früher reinigen",room_down:"Später reinigen",room_edit:"Einstellungen von {room}",room_art:"Art",room_saugkraft:"Saugkraft",room_wasser:"Wasser",room_durchgaenge:"Durchgänge",room_art_0:"Saugen",room_art_1:"Wischen",room_art_2:"Saugen & Wischen",room_art_2_short:"Beides",room_saugkraft_0:"Leise",room_saugkraft_1:"Standard",room_saugkraft_2:"Stark",room_saugkraft_3:"Turbo",room_wasser_1:"Leicht feucht",room_wasser_2:"Feucht",room_wasser_3:"Nass",room_wasser_roh:"Wasser {value} von 32",ins_history:"Verlauf",ins_period:"Zeitraum",ins_weeks:"Wochen",ins_months:"Monate",ins_metric:"Kennzahl",ins_metric_area:"Fläche",ins_metric_minutes:"Zeit",ins_metric_count:"Anzahl",ins_chart_area_week:"Gereinigte Fläche je Woche (m²)",ins_chart_area_month:"Gereinigte Fläche je Monat (m²)",ins_chart_minutes_week:"Reinigungszeit je Woche (Stunden)",ins_chart_minutes_month:"Reinigungszeit je Monat (Stunden)",ins_chart_count_week:"Reinigungen je Woche",ins_chart_count_month:"Reinigungen je Monat",ins_avg:"Ø {value}",ins_week_of:"Woche {range}",ins_week:"Woche",ins_month:"Monat",ins_runs:"{count} Reinigungen",ins_runs_one:"{count} Reinigung",ins_hint:"Säule antippen für Details",ins_current_week:"Blass: laufende Woche",ins_current_month:"Blass: laufender Monat",ins_loading:"Langzeitstatistik wird geladen …",ins_empty:"In diesem Zeitraum gibt es noch keine Reinigungen.",ins_source_stats:"Aus der Langzeitstatistik von Home Assistant (Sensoren Fläche, Zeit und Anzahl des Add-ons).",ins_source_archive:"Aus dem Archiv der Integration: Die Langzeitstatistik von Home Assistant hat für diesen Roboter keine Werte (Recorder aus oder Sensoren ausgeschlossen).",ins_as_table:"Tabelle",ins_as_chart:"Diagramm",ins_compare_weeks:"Vergleich der Roboter, letzte {count} Wochen",ins_compare_months:"Vergleich der Roboter, letzte {count} Monate",ins_compare_none:"Keine Langzeitstatistik",ins_rooms:"Räume",ins_rooms_note:"Wie oft in den letzten 30 Tagen und wann zuletzt gereinigt, am längsten nicht gereinigte zuerst. Aus dem Archiv seit {date}.",ins_rooms_empty:"Noch keine Reinigung mit Räumen im Archiv. Die Integration merkt sich ab jetzt, welche Räume der Roboter während einer Reinigung fertig meldet.",ins_rooms_no_archive:"Ohne Archiv keine Auswertung je Raum: Die Integration MOVA Cockpit kennt diesen Roboter nicht.",ins_rooms_count_title:"Reinigungen in den letzten 30 Tagen",ins_rooms_loading:"Archiv wird geladen …",ins_times:"{count}×",ins_room_never:"Noch nicht im Archiv",ins_today:"Zuletzt heute",ins_yesterday:"Zuletzt gestern",ins_days_ago:"Zuletzt vor {count} Tagen",ins_when:"Wann gereinigt wird",ins_when_note:"Starts nach Wochentag und Uhrzeit, aus {runs} seit {date}.",ins_when_empty:"Noch keine Reinigungen bekannt.",ins_slot:"{from}–{to} Uhr",ins_starts:"{count} Starts",ins_starts_one:"{count} Start",ins_hint_cell:"Feld antippen für Details",ins_less:"weniger",ins_more:"mehr"},en:{menu:"Menu",tab_control:"Control",tab_map:"Map",tab_care:"Care",tab_settings:"Settings",tab_stats:"Statistics",no_robot:"No robot found. The sidebar shows the robots of the MOVA Hub add-on.",not_configured:"The MOVA Cockpit integration does not know this robot: no favourites, no archive, no estimate. Is it set up?",station:"Station",parts:"Parts",summary_due:"{count} due",summary_soon:"{count} due soon",summary_ok:"All fine",care_replace:"Replace",care_clean:"Clean",care_refill:"Refill",done_replace:"Replaced",done_clean:"Cleaned",done_refill:"Refilled",last_replace:"Last replaced on {date}",last_clean:"Last cleaned on {date}",last_refill:"Last refilled on {date}",confirm:"Reset counter?",hours_left:"{hours} h left",due_at:"Due around {date}",due:"Due",soon:"Due soon",estimate:"Estimate from {count} cleanings in the last {days} days, on average {minutes} min a day.",estimate_missing:"An estimated date needs cleanings from at least three days.",reset_missing:"Some reset buttons are disabled in Home Assistant. Enable them on the device under “Entities”.",tips_note:"Tips are general; see the robot's manual for exact steps.",unavailable:"Currently unavailable",period:"Period",from:"from",to:"to",dnd_note:"This is the first do-not-disturb period. Further periods from the MOVA app stay as they are.",settings_note:"Changes go to the robot right away.",no_settings:"No settings found. Does the add-on run with discovery_set: all?",failed:"Command failed: {error}",stat_count:"Cleanings",stat_area:"Total area",stat_time:"Total time",stat_since:"First cleaning",archive:"Archive",archive_count:"{count} cleanings collected, the oldest from {date}.",archive_empty:"The archive is still empty. From now on it collects every cleaning, beyond the add-on's 20.",station_actions:"Operate the station",rooms:"Rooms",rooms_custom:"Per-room settings",rooms_custom_help:"On: each room cleans with its own values below. Off: the settings from Control apply to all rooms.",rooms_off_note:"The values only apply, and can only be changed, while “Per-room settings” is on.",rooms_order_note:"The order applies when the whole home or several rooms are cleaned at once.",rooms_order_reset:"Reset order",rooms_pending:"Applied once the robot uploads its map again …",rooms_loading:"Loading rooms …",rooms_other:"Room settings are only available here for {robot}: with several robots, MOVA Local serves them for the first one only. Please use the MOVA app for this robot.",rooms_no_addon:"The MOVA Hub add-on does not answer. Check the address: Settings → Devices & services → MOVA → Reconfigure.",rooms_no_map:"The robot has not uploaded a map yet.",rooms_unclear:"It is unclear which robot MOVA Local serves the rooms for: the rooms match no map or several maps.",rooms_unknown:"The MOVA Cockpit integration does not know this robot.",rooms_err_off:"“Per-room settings” is off on the robot.",rooms_err_refused:"The robot refused the change: {error}",rooms_err:"Change failed: {error}",room_up:"Clean earlier",room_down:"Clean later",room_edit:"Settings of {room}",room_art:"Mode",room_saugkraft:"Suction",room_wasser:"Water",room_durchgaenge:"Passes",room_art_0:"Vacuum",room_art_1:"Mop",room_art_2:"Vacuum & mop",room_art_2_short:"Both",room_saugkraft_0:"Quiet",room_saugkraft_1:"Standard",room_saugkraft_2:"Strong",room_saugkraft_3:"Turbo",room_wasser_1:"Slightly damp",room_wasser_2:"Damp",room_wasser_3:"Wet",room_wasser_roh:"Water {value} of 32",ins_history:"History",ins_period:"Period",ins_weeks:"Weeks",ins_months:"Months",ins_metric:"Measure",ins_metric_area:"Area",ins_metric_minutes:"Time",ins_metric_count:"Count",ins_chart_area_week:"Area cleaned per week (m²)",ins_chart_area_month:"Area cleaned per month (m²)",ins_chart_minutes_week:"Cleaning time per week (hours)",ins_chart_minutes_month:"Cleaning time per month (hours)",ins_chart_count_week:"Cleanings per week",ins_chart_count_month:"Cleanings per month",ins_avg:"avg {value}",ins_week_of:"Week {range}",ins_week:"Week",ins_month:"Month",ins_runs:"{count} cleanings",ins_runs_one:"{count} cleaning",ins_hint:"Tap a bar for details",ins_current_week:"Faded: current week",ins_current_month:"Faded: current month",ins_loading:"Loading long-term statistics …",ins_empty:"No cleanings in this period yet.",ins_source_stats:"From Home Assistant's long-term statistics (the add-on's area, time and count sensors).",ins_source_archive:"From the integration's archive: Home Assistant's long-term statistics have no values for this robot (recorder off or sensors excluded).",ins_as_table:"Table",ins_as_chart:"Chart",ins_compare_weeks:"Robots compared, last {count} weeks",ins_compare_months:"Robots compared, last {count} months",ins_compare_none:"No long-term statistics",ins_rooms:"Rooms",ins_rooms_note:"How often in the last 30 days and when last cleaned, longest uncleaned first. From the archive since {date}.",ins_rooms_empty:"No cleaning with rooms in the archive yet. From now on the integration notes which rooms the robot reports as done during a cleaning.",ins_rooms_no_archive:"No per-room analysis without an archive: the MOVA Cockpit integration does not know this robot.",ins_rooms_count_title:"Cleanings in the last 30 days",ins_rooms_loading:"Loading the archive …",ins_times:"{count}×",ins_room_never:"Not in the archive yet",ins_today:"Last today",ins_yesterday:"Last yesterday",ins_days_ago:"Last {count} days ago",ins_when:"When cleaning happens",ins_when_note:"Starts by weekday and time of day, from {runs} since {date}.",ins_when_empty:"No cleanings known yet.",ins_slot:"{from}:00–{to}:00",ins_starts:"{count} starts",ins_starts_one:"{count} start",ins_hint_cell:"Tap a cell for details",ins_less:"less",ins_more:"more"}};function yi(e,t,i={}){let n=bi[ke(e)][t]??bi.de[t];for(const[e,t]of Object.entries(i))n=n.replace(`{${e}}`,String(t));return n}const $i={de:{main_brush:"Bürste unten herausnehmen, Haare an den Enden entfernen; sind die Borsten abgenutzt, eine neue einsetzen.",side_brush:"Seitenbürste abziehen oder abschrauben und eine neue aufsetzen.",filter:"Sitzt im Staubbehälter unter dem Deckel. Ausklopfen; nur waschen, wenn er als waschbar gekennzeichnet ist.",filter_cleaning:"Filter aus dem Staubbehälter nehmen und ausklopfen, vor dem Einsetzen ganz trocknen lassen.",sensor:"Kanten- und Absturzsensoren unten am Roboter mit einem weichen, trockenen Tuch abwischen.",wheel:"Haare und Schmutz von den Antriebsrädern und dem Vorderrad entfernen.",mop_pad:"Mopp-Pads abziehen und neue aufsetzen.",fluffing_roller:"Walze herausnehmen, Haare entfernen und abspülen.",roller_mop_filter:"Filter der Wischrolle herausnehmen und abspülen.",onboard_dirty_water_tank:"Schmutzwassertank im Roboter entleeren und ausspülen.",silver_ion:"Silberionen-Modul im Frischwassertank tauschen.",tank_filter:"Filter unten im Frischwassertank tauschen.",squeegee:"Abzieher in der Waschwanne der Station tauschen.",detergent:"Reinigungsmittel in der Station nachfüllen; nur vom Hersteller freigegebenes Mittel.",dirty_water_channel:"Schmutzwasserkanal an der Waschwanne herausnehmen und ausspülen.",deodorizer:"Geruchsfilter am Schmutzwassertank tauschen.",water_outlet_filter:"Filter am Ablauf der Waschwanne herausnehmen und ausspülen.",track_cleaning:"Fahrschienen der Station abwischen.",washboard_cleaning:"Waschbrett aus der Wanne nehmen und abspülen.",antiscalant:"Entkalker in der Station nachfüllen."},en:{main_brush:"Take out the brush and remove hair from the ends; fit a new one when the bristles are worn.",side_brush:"Pull or unscrew the side brush and fit a new one.",filter:"Sits in the dust bin under the lid. Tap it out; only wash it if it is marked washable.",filter_cleaning:"Take the filter out of the dust bin, tap it out and let it dry completely.",sensor:"Wipe the edge and cliff sensors under the robot with a soft, dry cloth.",wheel:"Remove hair and dirt from the drive wheels and the front wheel.",mop_pad:"Pull off the mop pads and fit new ones.",fluffing_roller:"Take out the roller, remove hair and rinse it.",roller_mop_filter:"Take out the roller mop filter and rinse it.",onboard_dirty_water_tank:"Empty and rinse the dirty water tank in the robot.",silver_ion:"Replace the silver ion module in the clean water tank.",tank_filter:"Replace the filter at the bottom of the clean water tank.",squeegee:"Replace the squeegee in the station's washing tray.",detergent:"Refill the detergent in the station; only use approved detergent.",dirty_water_channel:"Take out and rinse the dirty water channel of the washing tray.",deodorizer:"Replace the deodorizer on the dirty water tank.",water_outlet_filter:"Take out and rinse the filter at the washing tray's outlet.",track_cleaning:"Wipe the station's tracks.",washboard_cleaning:"Take the washboard out of the tray and rinse it.",antiscalant:"Refill the antiscalant in the station."}};const wi=[["art",[0,1,2]],["saugkraft",[0,1,2,3]],["wasser",[1,2,3]],["durchgaenge",[1,2,3]]];function xi(e){const t=e=>e.reihenfolge??Number.MAX_SAFE_INTEGER;return[...e].sort((e,i)=>t(e)-t(i)||e.id-i.id)}function ki(e){return 0!==e.art}function zi(e,t,i,n=!1){return"durchgaenge"===t?`${i}×`:yi(e,"art"===t&&n&&2===i?"room_art_2_short":`room_${t}_${i}`)}function Si(e,t,i){return"raumweise_aus"===t?yi(e,"rooms_err_off"):"abgelehnt"===t?yi(e,"rooms_err_refused",{error:i}):"keine_verbindung"===t?yi(e,"rooms_no_addon"):yi(e,"rooms_err",{error:i})}const Mi=12e4,Ai=[["0","Keine Angabe","Not set"],["1:0","Holz, quer","Wood, across"],["1:90","Holz, längs","Wood, along"],["2","Fliesen","Tiles"]],Ri=e=>new Promise(t=>setTimeout(t,e));let Di=0;class Ti extends ce{constructor(){super(...arguments),this.vacuum="",this.narrow=!1,this._mode="ansehen",this._items=[],this._past=[],this._future=[],this._from="live",this._least=0,this._touched=!1,this._touches=new Map,this._round=0,this._unload=e=>{this.dirty&&e.preventDefault()},this._resize=()=>{this._touched||this._fit(),this.requestUpdate()},this._wheel=e=>{this._view&&this._stage&&e.composedPath().includes(this._stage)&&(e.preventDefault(),this._zoomBy(Math.exp(-e.deltaY/400),this._local(e)))},this._down=e=>{if(this._view&&this._stage)if(this._stage.setPointerCapture(e.pointerId),this._touches.set(e.pointerId,this._local(e)),1===this._touches.size)this._drag=this._grab(this._local(e));else if(2===this._touches.size){this._drag&&"before"in this._drag&&(this._items=this._drag.before);const[e,t]=[...this._touches.values()];this._drag={type:"pinch",view:this._view,gap:Math.hypot(e[0]-t[0],e[1]-t[1])||1,mid:[(e[0]+t[0])/2,(e[1]+t[1])/2]},this.requestUpdate()}},this._move=e=>{const t=this._drag;if(!this._touches.has(e.pointerId)||!t||!this._view)return;const i=this._local(e);if(this._touches.set(e.pointerId,i),"pinch"===t.type){if(this._touches.size<2)return;const[e,i]=[...this._touches.values()],n=qt(t.view,Math.hypot(e[0]-i[0],e[1]-i[1])/t.gap,t.mid,this._least,1);return this._view={...n,x:n.x+(e[0]+i[0])/2-t.mid[0],y:n.y+(e[1]+i[1])/2-t.mid[1]},this._touched=!0,void this.requestUpdate()}const n=i[0]-t.start[0],s=i[1]-t.start[1];if(t.far||!(Math.hypot(n,s)<6)){if(t.far=!0,"pan"===t.type)this._view={...t.view,x:t.view.x+n,y:t.view.y+s},this._touched=!0;else if("cut"===t.type)this._split&&(this._split.line[t.n]=It(this._view,i).map(Math.round));else{const e=It(this._view,t.start),n=It(this._view,i),s="item"===t.type?ni(t.item,n[0]-e[0],n[1]-e[1]):function(e,t,[i,n]){const s=e.box.slice(),a=Math.round(i),r=Math.round(n);if("line"===Gt[e.kind].shape){const i=t?[s[0],s[1]]:[s[2],s[3]],n=60,o=[Math.abs(a-i[0])<n?i[0]:a,Math.abs(r-i[1])<n?i[1]:r];return Math.hypot(o[0]-i[0],o[1]-i[1])<Jt?e:{...e,box:t?[...i,...o]:[...o,...i]}}return 0===t||3===t?s[0]=Math.min(a,s[2]-Jt):s[2]=Math.max(a,s[0]+Jt),t<2?s[1]=Math.min(r,s[3]-Jt):s[3]=Math.max(r,s[1]+Jt),{...e,box:s}}(t.item,t.n,n);this._items=this._items.map(e=>e.uid===s.uid?s:e)}this.requestUpdate()}},this._up=e=>{const t=this._drag;if(this._touches.delete(e.pointerId)&&t)if("pinch"!==t.type)if(this._drag=void 0,"pointercancel"===e.type)"before"in t&&(this._items=t.before),this.requestUpdate();else if(t.far){if("before"in t){const e=this._items;this._items=t.before,this._commit(e)}}else this._tap(t.start);else this._touches.size||(this._drag=void 0)},this._keys=e=>{if("bearbeiten"!==this._mode||this._saving)return;const t=this._selected,i=e.shiftKey?100:10,n={ArrowLeft:[-i,0],ArrowRight:[i,0],ArrowUp:[0,i],ArrowDown:[0,-i]}[e.key];if("Delete"!==e.key&&"Backspace"!==e.key||!t||t.fixed)if(n&&t?.box&&!t.fixed)this._replace(ni(t,n[0],n[1]));else if("z"===e.key&&(e.ctrlKey||e.metaKey))this._step(e.shiftKey);else{if("Escape"!==e.key||!t)return;this._sel=void 0,this.requestUpdate()}else this._remove(t);e.preventDefault(),e.stopPropagation()},this._close=()=>{this._sheet=void 0,this.requestUpdate()},this._spin=()=>B`<div class="wait"><span class="spin"></span></div>`}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this._resize),window.addEventListener("beforeunload",this._unload),this.addEventListener("wheel",this._wheel,{passive:!1}),this._poll()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._resize),window.removeEventListener("beforeunload",this._unload),this.removeEventListener("wheel",this._wheel),clearTimeout(this._timer),this._round++,this._saving=void 0}willUpdate(e){e.has("hass")&&this.toggleAttribute("hell",!1===this.hass?.themes?.darkMode),e.has("vacuum")&&this._reset()}updated(){const e=this.getBoundingClientRect().top+window.scrollY,t=`${Math.max(440,Math.round(window.innerHeight-e-(this.narrow?92:28)))}px`;this.style.height!==t&&(this.style.height=t,this._touched||requestAnimationFrame(this._resize)),this._sheet&&this._dialog&&!this._dialog.open?this._dialog.showModal():!this._sheet&&this._dialog?.open&&this._dialog.close(),this._m&&!this._view&&(this._fit(),this.requestUpdate())}_reset(){this._round++,this._m=this._grid=this._draw=this._none=void 0,this._items=[],this._past=[],this._future=[],this._sel=this._room=this._roomData=this._merge=this._split=void 0,this._path=this._history=this._saving=this._view=this._sheet=this._drag=void 0,this._from="live",this._touched=!1,this._touches.clear(),this._refresh()}get dirty(){return!!this._saving||!!this._m&&hi(this._m,this._items)>0}leave(e){this._saving?this._toast(this._l("Bitte warten, bis gespeichert ist.","Please wait until it is saved.")):this.dirty?this._ask(this._l("Änderungen verwerfen?","Discard changes?"),this._l("Die Änderungen auf der Karte sind noch nicht gespeichert.","The changes on the map are not saved yet."),this._l("Verwerfen","Discard"),()=>{this._items=this._m?ti(this._m):[],this._past=[],this._future=[],this._sel=void 0,e()}):e()}_poll(){clearTimeout(this._timer),this._timer=window.setTimeout(async()=>{document.hidden||this._saving||this._drag||!this.hass||await this._refresh(),this.isConnected&&this._poll()},5e3)}get _de(){return"de"===ke(this.hass)}_l(e,t){return this._de?e:t}_p(e){return e[this._de?0:1]}_when(e){return new Date(1e3*e).toLocaleString(this._de?"de-DE":"en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}_toast(e){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:e},bubbles:!0,composed:!0}))}async _ws(e){try{return await this.hass.callWS({...e,sauger:this.vacuum})}catch(e){return{status:0,daten:{code:e?.code??"keine_verbindung"}}}}_get(e,t={}){return this._ws({type:`${Wt}/karte_lesen`,was:e,...t})}_post(e,t){return this._ws({type:`${Wt}/karte_aendern`,was:e,daten:t})}async _loadMap(e){const t=this._round,i=await this._get("karte");if(t!==this._round)return;if(!fi(i))return void(this._m||(this._none=i.daten?.code??gi(i,this._de)));const n=i.daten;if(!n.map)return this._m=this._draw=void 0,void(this._none="keine_karte");const s=this._m,a=!!s&&s.map_id===n.map_id;if(s&&a&&n.version===s.version&&!e)return void(this._m={...s,robot:n.robot,destructive_enabled:n.destructive_enabled});const r=await this._get("raster");if(t!==this._round||!fi(r)||r.daten.version!==n.version)return;const o=!e&&a&&hi(s,this._items)>0;o&&JSON.stringify(ti(n))!==JSON.stringify(ti(s))||(this._m=n,this._none=void 0,this._grid=function(e,t){const i=new Uint8Array(t);let n=0;for(let t=0;t+1<e.length;t+=2)i.fill(e[t],n,n+e[t+1]),n+=e[t+1];return i}(r.daten.cells,n.width*n.height),this._draw=Kt(n,this._grid),o||(this._items=ti(n),this._past=[],this._future=[],this._items.some(e=>e.uid===this._sel)||(this._sel=void 0)),this._view&&a&&this._touched||this._fit())}async _loadPath(){const e=this._round,t=this._from,i=await this._get("spur","live"===t?{}:{verlauf:t});if(e!==this._round||t!==this._from)return;const n=fi(i)&&i.daten.available?i.daten:void 0;this._path=n&&{map_id:n.map_id,length:n.length,segments:n.segments.map(e=>({...e,line:e.points.map(e=>`${e[0]},${-e[1]}`).join(" ")}))}}async _loadRooms(){const e=this._round,t=await this._get("raeume");e===this._round&&fi(t)&&(this._roomData=t.daten)}async _loadHistory(){const e=this._round,t=await this._get("verlauf");e===this._round&&(this._history=fi(t)?(t.daten.history_maps??[]).filter(e=>e.path):[])}async _refresh(e=!1){if(!this.hass?.callWS||!this.vacuum)return;const t=this._round;if(await this._loadMap(e),t===this._round){if(this._m){const t=["docked","idle"].includes(this.hass.states[this.vacuum]?.state??"");await Promise.all([this._path&&t&&!e?void 0:this._loadPath(),this._roomData&&!e?void 0:this._loadRooms(),this._history?void 0:this._loadHistory()])}t===this._round&&this.requestUpdate()}}_size(){const e=this._stage?.getBoundingClientRect();return[e?.width||390,e?.height||600]}get _beside(){const[e,t]=this._size();return e>=760&&e>=t}_fit(){if(!this._draw?.box||!this._stage)return void(this._view=void 0);const[e,t]=this._size(),i=this._m.rotation&&this._m.rotation in Bt?this._m.rotation:0;this._view=function(e,t,i,n,s){const a=Math.max(1,e[2]-e[0]),r=Math.max(1,e[3]-e[1]),o=s%180==0,l=Math.max(40,t-n[1]-n[3]),c=Math.max(40,i-n[0]-n[2]),d={k:Math.min(l/(o?a:r),c/(o?r:a)),x:0,y:0,turn:s},[h,u]=Ut(d,[(e[0]+e[2])/2,(e[1]+e[3])/2]);return{...d,x:n[3]+l/2-h,y:n[0]+c/2-u}}(this._draw.box,e,t,this._beside?[70,390,24,70]:[64,16,Math.min(230,.4*t),16],i),this._least=.5*this._view.k,this._touched=!1}_zoomBy(e,t){if(!this._view)return;const[i,n]=this._size();this._view=qt(this._view,e,t??[i/2,n/2],this._least,1),this._touched=!0,this.requestUpdate()}async _reveal(e){if(this.requestUpdate(),await this.updateComplete,!this._view)return;const t=Ut(this._view,e)[1],i=this._size()[1]-(this._beside?20:(this._panelEl?.offsetHeight??0)+40);t<=i||(this._view={...this._view,y:this._view.y+i-t},this._touched=!0,this.requestUpdate())}_local(e){const t=this._stage.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}get _selected(){return this._items.find(e=>e.uid===this._sel)}_grab(e){const t=this._view,i=t=>Math.hypot(t[0]-e[0],t[1]-e[1])<=26,n={start:e,far:!1};if(this._split){const e=this._split.line.map(e=>Ut(t,e)).findIndex(i);if(e>=0)return{type:"cut",n:e,...n}}const s="bearbeiten"!==this._mode||this._saving?void 0:this._selected;if(s?.box){if(s.sized){const e=si(s).map(e=>Ut(t,e)).findIndex(i);if(e>=0)return{type:"handle",n:e,item:s,before:this._items,...n}}if(!s.fixed&&ai(s,It(t,e))<=16/t.k)return{type:"item",item:s,before:this._items,...n}}return{type:"pan",view:t,...n}}_tap(e){if(!this._m||!this._view)return;const t=It(this._view,e);if("bearbeiten"!==this._mode||this._saving){if("raeume"===this._mode&&!this._split&&!this._saving){const e=function(e,t,[i,n]){const s=Math.floor((i-e.left)/e.grid),a=Math.floor((n-e.top)/e.grid);if(s<0||a<0||s>=e.width||a>=e.height)return null;const r=t[a*e.width+s];return r>=1&&r<=63?r:null}(this._m,this._grid,t);this._merge?null!==e&&(this._merge=this._merge.includes(e)?this._merge.filter(t=>t!==e):[...this._merge,e]):this._pickRoom(e??void 0)}}else{const e=function(e,t,i){const n=e=>"line"===Gt[e.kind].shape?0:(e.box[2]-e.box[0])*(e.box[3]-e.box[1]);return e.filter(e=>e.box&&ai(e,t)<=i).sort((e,i)=>n(e)-n(i)||ai(e,t)-ai(i,t))[0]||null}(this._items,t,16/this._view.k);this._sel=e?.uid,e?.box&&this._reveal([(e.box[0]+e.box[2])/2,e.box[1]])}this.requestUpdate()}_commit(e){this._past.push(this._items),this._future=[],this._items=e,this._selected||(this._sel=void 0),this.requestUpdate()}_replace(e){this._commit(this._items.map(t=>t.uid===e.uid?e:t))}_step(e){const[t,i]=e?[this._future,this._past]:[this._past,this._future];t.length&&(i.push(this._items),this._items=t.pop(),this._selected||(this._sel=void 0),this.requestUpdate())}_add(e,t){const i=Gt[e].max;if(this._items.filter(t=>t.kind===e).length>=i)return void this._toast(this._l(`Mehr als ${i} davon nimmt der Roboter nicht an.`,`The robot takes no more than ${i} of these.`));const[n,s]=this._size(),a=It(this._view,this._beside?[(n-380)/2,s/2]:[n/2,Math.max(120,(s-200)/2)]),r=Di%5*150,o=function(e,t,[i,n],s){const a="furniture"===e?Qt[s]:null,[r,o]=a?[a[1],a[2]]:Gt[e].size,l=10*Math.round(i/10),c=10*Math.round(n/10);return{uid:t,kind:e,box:[l-r/2,c-o/2,l+r/2,c+o/2],raw:null,from:null,angle:0,id:null,type:"carpet"===e?6:a?Number(s):null,round:!1,fixed:!1,sized:!a}}(e,"new"+ ++Di,[a[0]+r,a[1]-r],t);this._sheet=void 0,this._sel=o.uid,this._commit([...this._items,o])}_remove(e){this._commit(this._items.filter(t=>t!==e))}_copy(e){const t="furniture"===e.kind,i={...ni(e,300,-300),uid:"new"+ ++Di,raw:null,from:null,id:null,angle:t?e.angle:0,sized:!t};this._sel=i.uid,this._commit([...this._items,i])}_say(e){this._saving=e,this.requestUpdate()}async _send(e){const t=this._round;let i=null;for(let n=0;n<e.length;n++){const s=Date.now()+Mi,a=e.length>1?` ${n+1}/${e.length}`:"";for(;;){this._say(`${this._l("Speichert","Saving")}${a} …`);const r=await this._get("karte");if(t!==this._round)return!1;fi(r)&&(i=r.daten.version);const o=await this._post(e[n].was,e[n].daten);if(t!==this._round)return!1;if(fi(o))break;if(!(vi(o)&&Date.now()<s))return this._say(),this._toast(this._refused(o)),n&&await this._refresh(!0),!1;if(await Ri(2500),t!==this._round)return!1}}this._say(this._l("Der Roboter übernimmt die Änderung …","The robot is applying the change …"));const n=await this._newVersion(i,6e4);return t===this._round&&(this._say(),await this._refresh(!0),this._toast(n?this._l("Gespeichert.","Saved."):this._l("Gesendet. Der Roboter hat die Karte aber noch nicht neu geschickt.","Sent, but the robot has not sent its map again yet.")),!0)}async _newVersion(e,t){const i=this._round;for(const n=Date.now()+t;Date.now()<n&&i===this._round;){await Ri(1250);const t=await this._get("karte");if(fi(t)&&t.daten.version!==e)return!0}return!1}_refused(e){return"unauthorized"===e.daten?.code?this._l("Das dürfen nur Administratoren.","Only administrators may do this."):gi(e,this._de)}async _save(){this._sel=void 0,await this._send(function(e,t){const i=ti(e),n=[],s=(e,t)=>e.filter(e=>e.kind===t);for(const a of["zones","thresholds","curtains","low_lying"]){const r={map_id:e.map_id};for(const e of Yt.filter(e=>Gt[e].route===a)){const n=s(t,e).map(li);oi(n,s(i,e).map(li))||(r[Gt[e].key]=n)}Object.keys(r).length>1&&n.push({route:a,body:r})}const a=e=>new Map(s(i,e).map(e=>[e.id,e])),r=a("carpet"),o=s(t,"carpet"),l=e=>JSON.stringify([e.box,e.type,e.round]),c=o.filter(e=>!e.fixed&&(null===e.id||l(e)!==l(r.get(e.id)))),d=new Set(o.filter(e=>null!==e.id&&!c.includes(e)).map(e=>e.id)),h=[...r.values()].filter(e=>!e.fixed&&!d.has(e.id)).map(e=>e.id);(c.length||h.length)&&n.push({route:"carpets",body:{map_id:e.map_id,...c.length?{add:c.map(ci)}:{},...h.length?{remove:h}:{}}});const u=a("furniture"),p=s(t,"furniture").filter(e=>!e.fixed),m={map_id:e.map_id},_=e=>({x:di(e.box)[0],y:di(e.box)[1],angle:e.angle}),g=p.filter(e=>null===e.id).map(e=>({type:e.type,..._(e)})),f=p.filter(e=>null!==e.id&&!oi([e.box,e.angle],[u.get(e.id)?.box,u.get(e.id)?.angle])).map(e=>({id:e.id,..._(e)})),v=[...u.values()].filter(e=>!e.fixed&&!p.some(t=>t.id===e.id)).map(e=>e.id);return g.length&&(m.add=g),f.length&&(m.move=f),v.length&&(m.remove=v),(f.length||v.length)&&(m.read=(e.furniture||[]).map(e=>e.raw)),Object.keys(m).length>1&&n.push({route:"furniture",body:m}),n}(this._m,this._items).map(e=>({was:e.route,daten:e.body})))}_edit(e,t){return this._sheet=void 0,this._send([{was:e,daten:{map_id:this._m.map_id,...t}}])}async _rebuild(e,t){const i=this._round;this._sheet=void 0;const{live_frame_id:n,version:s,map_id:a}=this._m;if(this._say(this._l("Holt eine frische Karte vom Roboter …","Getting a fresh map from the robot …")),fi(await this._post("anfordern",{})))for(let e=0;e<10&&i===this._round;e++){const e=await this._get("karte");if(fi(e)&&null!=e.daten.live_frame_id&&e.daten.live_frame_id!==n)break;await Ri(1e3)}if(i!==this._round)return;this._say(this._l("Sichert die Karte und ändert sie …","Backing up the map and changing it …"));const r=await this._post(e,{map_id:a,...t});fi(r)&&await this._newVersion(s,4e4),i===this._round&&(this._merge=this._split=this._room=void 0,this._say(),await this._refresh(!0),this._toast(fi(r)?this._l("Fertig.","Done."):this._refused(r)))}_shape(e){const t=e.box,i=`item ${e.kind}${e.uid===this._sel?" sel":""}${e.fixed?" fixed":""}`;if("line"===Gt[e.kind].shape)return U`<line class=${i} x1=${t[0]} y1=${-t[1]} x2=${t[2]} y2=${-t[3]}></line>`;const[n,s,a,r]=[t[2]-t[0],t[3]-t[1],t[0],-t[3]];if(e.round)return U`<ellipse class=${i} cx=${a+n/2} cy=${r+s/2} rx=${n/2} ry=${s/2}></ellipse>`;const o="furniture"!==e.kind&&e.angle%180?`rotate(${-e.angle} ${a+n/2} ${r+s/2})`:"";return U`<rect class=${i} x=${a} y=${r} width=${n} height=${s} rx=${Math.min(60,n/5,s/5)} transform=${o}></rect>`}_world(){const e=this._m,t=this._draw,i=this._selected,n=e=>["carpet","furniture"].indexOf(e.kind),s=this._items.filter(e=>e.box&&e!==i).sort((e,t)=>n(t)-n(e)),a="ansehen"===this._mode&&this._path&&!this._otherMap?this._path.segments:[];return U`<path class="base" d=${t.base}></path>
      ${Object.entries(t.rooms).map(([t,i])=>{const n=Number(t),s=e.rooms.find(e=>e.id===n),a="raeume"===this._mode&&(this._merge?this._merge.includes(n):this._room===n);return U`<path class=${`room c${(s?.color??0)%4}${s?.hidden?" hidden-room":""}${a?" on":""}`} data-room=${n} d=${i}></path>`})}
      ${a.map(e=>U`${"sweep"!==e.type?U`<polyline class="wet" points=${e.line}></polyline>`:q}
        <polyline class=${`way ${e.type}`} points=${e.line}></polyline>`)}
      <g class=${"bearbeiten"===this._mode?"":"quiet"}>${s.map(e=>this._shape(e))}${i?.box?this._shape(i):q}</g>`}_over(){const e=this._m,t=this._view,i=e=>Ut(t,e),n=([e,t])=>U`<circle class="handle" cx=${e} cy=${t} r="9"></circle>`,s=e.charger&&i([e.charger.x,e.charger.y]),a=e.robot&&"ansehen"===this._mode?i([e.robot.x,e.robot.y]):void 0,r="bearbeiten"===this._mode?this._selected:void 0,o=this._split?.line.map(i);return U`${e.rooms.map(e=>{if(null===e.x||null===e.y||e.hidden)return q;if(null!==e.x0&&Math.min(e.x1-e.x0,e.y1-e.y0)*t.k<26)return q;const[n,s]=i([e.x,e.y]);return U`<text class=${"name"+("bearbeiten"===this._mode?" soft":"")} x=${n} y=${s+4}>${pi(e,this._de)}</text>`})}
      ${s?U`<g class="dock" transform=${`translate(${s[0]} ${s[1]})`}><rect x="-9" y="-9" width="18" height="18" rx="5"></rect>
            <path d="M1.5 -6 -4 1h3.5L-1.5 6 4 -1H.5z"></path></g>`:q}
      ${a?U`<g class="bot" transform=${`translate(${a[0]} ${a[1]}) rotate(${t.turn-(e.robot.a??0)})`}><circle r="11"></circle>
            <circle class="eye" r="4"></circle><path d="M7 -4 10 0 7 4"></path></g>`:q}
      ${r?.box&&r.sized?si(r).map(e=>n(i(e))):q}
      ${o?U`<line class="cut" x1=${o[0][0]} y1=${o[0][1]} x2=${o[1][0]} y2=${o[1][1]}></line>${o.map(n)}`:q}`}get _otherMap(){const e=this._path?.map_id;return"live"!==this._from&&e!==this._m.map_id&&!!this._m.maps?.some(t=>t.map_id===e)}_button(e,t,i,n="",s=!1){return B`<button class="btn ${n}" ?disabled=${s} @click=${i}><ha-icon icon=${t}></ha-icon>${e}</button>`}_round_(e,t,i,n=!1){return B`<button class="round" aria-label=${e} title=${e} ?disabled=${n} @click=${i}><ha-icon icon=${t}></ha-icon></button>`}_choice(e,t,i,n,s=""){return B`<div class="choice" role="group" aria-label=${e} data-key=${s}>
      ${t.map(([e,t])=>B`<button aria-pressed=${e===i} @click=${()=>e===i?void 0:n(e)}>${t}</button>`)}
    </div>`}_line(e,t,i,n){return B`<button class="line" @click=${n}>
      <ha-icon icon=${i}></ha-icon><span class="grow"><strong>${e}</strong><small>${t}</small></span><ha-icon icon="mdi:chevron-right"></ha-icon>
    </button>`}_open(e,t){this._sheet={title:e,body:t},this.requestUpdate()}_ask(e,t,i,n,s){let a=void 0===s;this._open(e,()=>B`<p class="sub">${t}</p>
        ${void 0===s?q:B`<label class="field"><span>${this._l("Zur Bestätigung eintippen:","Type to confirm:")} <b>${s}</b></span>
              <input data-confirm autocomplete="off" @input=${e=>{a=e.target.value.trim().toLowerCase()===s.toLowerCase(),this.requestUpdate()}} /></label>`}
        <div class="row end">
          ${this._button(this._l("Abbrechen","Cancel"),"mdi:close",this._close)}
          ${this._button(i,"mdi:check",()=>{this._close(),n()},"gold",!a)}
        </div>`)}render(){if(!this.hass)return q;const e=this._view,t=!1!==this.hass.user?.is_admin,i=[["ansehen",this._l("Ansehen","View")],["bearbeiten",this._l("Bearbeiten","Edit")],["raeume",this._l("Räume","Rooms")]],[n,s]=e?Bt[e.turn]:[1,0];return B`
      <svg class="stage" tabindex="0" aria-label=${this._l("Karte","Map")} @pointerdown=${this._down} @pointermove=${this._move}
        @pointerup=${this._up} @pointercancel=${this._up} @keydown=${this._keys}>
        ${this._m&&this._draw&&e?U`<g transform=${`matrix(${[n*e.k,s*e.k,-s*e.k,n*e.k,e.x,e.y].join(" ")})`}>${this._world()}</g><g>${this._over()}</g>`:q}
      </svg>
      ${this._m?B`<div class="top">
              ${t?this._choice(this._l("Was tun?","Mode"),i,this._mode,e=>this._setMode(e),"modus"):B`<span></span>`}
              ${t?this._round_(this._l("Karten und mehr","Maps and more"),"mdi:dots-horizontal",()=>this._menu()):q}
            </div>
            <div class="tools">
              ${this._round_(this._l("Ganze Karte","Whole map"),"mdi:fit-to-screen-outline",()=>{this._fit(),this.requestUpdate()})}
              <span class="mouse">
                ${this._round_(this._l("Größer","Zoom in"),"mdi:plus",()=>this._zoomBy(1.4))}
                ${this._round_(this._l("Kleiner","Zoom out"),"mdi:minus",()=>this._zoomBy(1/1.4))}
              </span>
            </div>
            <div class="panel">${this._saving?B`<div class="wait" role="status"><span class="spin"></span>${this._saving}</div>`:this._panel()}</div>`:this._empty()}
      <dialog @close=${this._close} @click=${e=>e.target===this._dialog?this._close():void 0}>
        ${this._sheet?B`<div class="sheet-head"><h2>${this._sheet.title}</h2>${this._round_(this._l("Schließen","Close"),"mdi:close",this._close)}</div>
              <div class="sheet-body">${this._sheet.body()}</div>`:q}
      </dialog>
    `}_empty(){const e=this._none;if(!e)return B`<div class="empty"><span class="spin"></span></div>`;const t={altes_addon:[this._l("Dafür braucht es das neue Add-on","This needs the new add-on"),this._l("Karte bearbeiten und die genaue Fahrspur gibt es mit „MOVA Hub“ ab Version 0.4.0. Alles andere im Cockpit läuft auch mit dem bisherigen Add-on.","Editing the map and the exact path need “MOVA Hub” 0.4.0 or later. Everything else works with the add-on you have.")],unklar:[this._l("Roboter nicht zugeordnet","Robot not matched"),this._l("Das Add-on kennt keinen Roboter mit diesem Namen. Gib ihm im Add-on unter „Roboter“ denselben Namen wie dem Gerät in Home Assistant.","The add-on has no robot of this name. Give it the same name there as the device has in Home Assistant.")],unbekannt:[this._l("Roboter nicht eingerichtet","Robot not set up"),this._l("Die Integration MOVA Cockpit kennt diesen Roboter noch nicht.","The MOVA Cockpit integration does not know this robot yet.")],keine_verbindung:[this._l("Keine Verbindung","No connection"),this._l("Das Add-on MOVA Hub antwortet nicht.","The MOVA Hub add-on does not answer.")],keine_karte:[this._l("Noch keine Karte","No map yet"),this._l("Der Roboter hat seine gespeicherte Karte noch nicht geschickt. Das macht er kurz nach dem Verbinden und nach jeder Reinigung.","The robot has not sent its saved map yet. It does so shortly after connecting and after every clean.")]},[i,n]=t[e]??[this._l("Karte nicht lesbar","Map not readable"),e];return B`<div class="empty" data-grund=${e}>
      <ha-icon icon="mdi:floor-plan"></ha-icon><h2>${i}</h2><p>${n}</p>
      ${"altes_addon"===e?B`<a class="btn gold" href=${"https://github.com/hubelbubel/ha-mova-local"} target="_blank" rel="noreferrer">${this._l("Zum Add-on","Open the add-on")}</a>`:q}
    </div>`}_setMode(e){this._mode=e,this._merge=this._split=this._sel=this._room=void 0,this.requestUpdate()}_panel(){return"bearbeiten"===this._mode?this._editPanel():"raeume"===this._mode?this._roomsPanel():this._viewPanel()}_viewPanel(){const e=this._history??[],t=e=>{this._from=e,this._path=void 0,this.requestUpdate(),this._loadPath().then(()=>this.requestUpdate())},i="live"===this._from,n=new Set(this._path?.segments.map(e=>e.type)),s=this._path?this._l(`${Math.round(this._path.length)} m gefahren`,`${Math.round(this._path.length)} m driven`):this._l("Keine Fahrspur","No path");return B`<div><h2>${this._m.name}</h2><p class="sub">${s}</p></div>
      ${e.length?B`${this._choice(this._l("Fahrspur","Path"),[[!0,this._l("Letzte Fahrt","Last run")],[!1,this._l("Frühere Fahrten","Earlier runs")]],i,i=>t(i?"live":e[0].n),"spur")}
            ${i?q:B`<select aria-label=${this._l("Frühere Fahrt","Earlier run")} @change=${e=>t(Number(e.target.value))}>
                  ${e.map(e=>B`<option value=${e.n} ?selected=${e.n===this._from}>${e.time?this._when(e.time):`${this._l("Fahrt","Run")} ${e.n+1}`}</option>`)}
                </select>`}`:q}
      ${this._otherMap?B`<p class="hint">${this._l("Diese Fahrt gehört zu einer anderen gespeicherten Karte.","This run belongs to another saved map.")}</p>`:q}
      ${n.size?B`<p class="legend">
            ${n.has("sweep")?B`<span class="key">${this._l("Saugen","Vacuuming")}</span>`:q}
            ${n.has("mop")?B`<span class="key mop">${this._l("Wischen","Mopping")}</span>`:q}
            ${n.has("sweep_and_mop")?B`<span class="key both">${this._l("Saugen und Wischen","Both")}</span>`:q}
          </p>`:q}`}_name(e){return"furniture"===e.kind&&null!==e.type&&Qt[e.type]?this._p(Qt[e.type][0]):this._p(Gt[e.kind].name)}_editPanel(){const e=this._selected,t=hi(this._m,this._items);return B`${e?B`<div class="head">
              <span class="badge ${e.kind}"><ha-icon icon=${Gt[e.kind].icon}></ha-icon></span>
              <div class="grow"><h2>${this._name(e)}</h2><p class="sub">${ii(e,this._de)}</p></div>
              ${this._round_(this._l("Auswahl aufheben","Deselect"),"mdi:close",()=>{this._sel=void 0,this.requestUpdate()})}
            </div>
            ${"carpet"!==e.kind||e.fixed?q:B`${this._choice(this._l("Flor","Pile"),[[5,this._l("Langflor","Long")],[6,this._l("Kurzflor","Short")],[7,this._l("Anderer","Other")]],e.type,t=>this._replace({...e,type:t}))}
                ${this._choice(this._l("Form","Shape"),[[!1,this._l("Eckig","Square")],[!0,this._l("Rund","Round")]],e.round,t=>this._replace({...e,round:t}))}`}
            ${e.fixed?B`<p class="hint">${this._l("Dieses Teil kann hier nur angezeigt werden.","This item can only be shown here.")}</p>`:B`<div class="row">
                  ${"furniture"===e.kind?this._button(this._l("Drehen","Turn"),"mdi:rotate-left",()=>this._replace(function(e){const t=e.box,i=(t[0]+t[2])/2,n=(t[1]+t[3])/2,s=t[3]-t[1],a=t[2]-t[0];return{...e,angle:(e.angle+270)%360,box:[i-s/2,n-a/2,i+s/2,n+a/2]}}(e))):q}
                  ${this._button(this._l("Kopieren","Copy"),"mdi:content-copy",()=>this._copy(e))}
                  ${this._button(this._l("Löschen","Delete"),"mdi:delete-outline",()=>this._remove(e),"danger")}
                </div>`}`:B`${this._button(this._l("Hinzufügen","Add"),"mdi:plus",()=>this._addSheet(),t?"wide":"gold wide")}
            ${t?q:B`<p class="hint">${this._l("Antippen zum Auswählen, dann ziehen, an den Ecken vergrößern oder löschen.","Tap to select, then drag, pull the corners or delete.")}</p>`}`}
      ${t||this._past.length||this._future.length?B`<div class="savebar">
            ${this._round_(this._l("Rückgängig","Undo"),"mdi:undo",()=>this._step(!1),!this._past.length)}
            ${this._round_(this._l("Wiederholen","Redo"),"mdi:redo",()=>this._step(!0),!this._future.length)}
            <span class="grow sub">${1===t?this._l("1 Änderung","1 change"):this._l(`${t} Änderungen`,`${t} changes`)}</span>
            ${this._button(this._l("Speichern","Save"),"mdi:check",()=>{this._save()},"gold",!t)}
          </div>`:q}`}_addSheet(){const e=Zt.filter(e=>function(e,t){return"carpet"===t?Array.isArray(e.carpets):"furniture"===t?Array.isArray(e.furniture):!(!e.lists||!Array.isArray(e.lists[t]))}(this._m,e)),t=Zt.filter(t=>!e.includes(t));this._open(this._l("Was soll dazu?","What to add?"),()=>B`<div class="tiles">
          ${e.map(e=>B`<button class="tile" data-kind=${e} @click=${()=>"furniture"===e?this._furnitureSheet():this._add(e)}>
              <span class="badge ${e}"><ha-icon icon=${Gt[e].icon}></ha-icon></span>
              <span><strong>${this._p(Gt[e].name)}</strong><small>${this._p(Gt[e].hint)}</small></span>
            </button>`)}
        </div>
        ${t.length?B`<p class="hint">${this._l("Von diesem Roboter nicht gemeldet:","Not reported by this robot:")} ${t.map(e=>this._p(Gt[e].name)).join(", ")}</p>`:q}`)}_furnitureSheet(){const e=Object.entries(Qt).sort((e,t)=>this._p(e[1][0]).localeCompare(this._p(t[1][0])));this._open(this._l("Welches Möbel?","Which furniture?"),()=>B`<div class="tiles">
        ${e.map(([e,[t,i,n]])=>B`<button class="tile" data-type=${e} @click=${()=>this._add("furniture",Number(e))}>
            <span><strong>${this._p(t)}</strong><small>${i/10} × ${n/10} cm</small></span>
          </button>`)}
      </div>`)}_pickRoom(e){this._room=e;const t=this._m.rooms.find(t=>t.id===e);t&&null!==t.x&&null!==t.y&&this._reveal([t.x,t.y]),this.requestUpdate()}_roomsPanel(){if(this._merge)return this._mergePanel();if(this._split)return this._splitPanel();const e=this._m.rooms.find(e=>e.id===this._room);if(e)return this._roomPanel(e);const t=(e,t,i)=>B`<button class="chip" data-room=${e.id} @click=${t}>${i?B`<ha-icon icon=${i}></ha-icon>`:q}${pi(e,this._de)}</button>`,i=[...this._m.rooms].sort((e,t)=>pi(e,this._de).localeCompare(pi(t,this._de))),n=i.filter(e=>e.hidden);return B`<div><h2>${this._l("Räume","Rooms")}</h2><p class="sub">${this._l("Tippe einen Raum auf der Karte an.","Tap a room on the map.")}</p></div>
      <div class="chips">${i.filter(e=>!e.hidden).map(e=>t(e,()=>this._pickRoom(e.id)))}</div>
      ${n.length?B`<div class="chips"><span class="hint">${this._l("Ausgeblendet:","Hidden:")}</span>
            ${n.map(e=>t(e,()=>{this._edit("raum_verstecken",{room:e.id,hidden:!1})},"mdi:eye-outline"))}</div>`:q}
      <div class="row">
        ${this._button(this._l("Räume verbinden","Merge rooms"),"mdi:set-merge",()=>{this._merge=[],this.requestUpdate()})}
        ${this._button(this._l("Reihenfolge","Order"),"mdi:sort-numeric-ascending",()=>this.dispatchEvent(new CustomEvent("raeume-einstellen",{bubbles:!0,composed:!0})))}
      </div>`}async _setValue(e,t,i){try{await this.hass.callWS({type:`${Wt}/raum_einstellen`,sauger:this.vacuum,raum:e,[t]:i})}catch(e){const t=e;this._toast(Si(this.hass,t?.code,t?.message??String(e)))}await this._loadRooms(),this.requestUpdate()}_roomPanel(e){const t=this._roomData?.rooms.find(t=>t.id===e.id),i=!1===this._roomData?.customized_cleaning,n={art:t?.mode??null,saugkraft:t?.suction??null,wasser:t?.water_level??null,durchgaenge:t?.times??null},s=wi.filter(([e])=>null!==n[e]||"wasser"===e).filter(([e])=>("wasser"!==e||ki(n))&&("saugkraft"!==e||1!==n.art)),a={art:this._l("Reinigung","Cleaning"),saugkraft:this._l("Saugkraft","Suction"),wasser:this._l("Wasser","Water"),durchgaenge:this._l("Durchgänge","Passes")},r=null===e.x0?this._l("Ohne Fläche","No area"):ii({kind:"no_go",box:[e.x0,e.y0,e.x1,e.y1]},this._de);return B`<div class="head">
        <div class="grow"><h2>${pi(e,this._de)}</h2><p class="sub">${r}</p></div>
        ${this._round_(this._l("Auswahl aufheben","Deselect"),"mdi:close",()=>this._pickRoom(void 0))}
      </div>
      ${t&&!i&&null!==n.saugkraft?B`<div class="settings">
            ${s.map(([t,i])=>B`<span>${a[t]}</span>${this._choice(a[t],i.map(e=>[e,zi(this.hass,t,e,!0)]),n[t],i=>{this._setValue(e.id,t,i)},t)}`)}
          </div>`:B`<p class="hint">${i?this._l("Eigene Werte je Raum sind ausgeschaltet. Du schaltest sie unter „Einstellungen“ bei den Räumen ein.","Settings per room are off. Turn them on under “Settings”, rooms."):this._l("Saugkraft und Wasser je Raum erscheinen, sobald der Roboter seine aktuelle Karte geschickt hat.","Suction and water per room appear once the robot has sent its current map.")}</p>`}
      <div class="row">
        ${this._button(this._l("Name und Art","Name and type"),"mdi:pencil-outline",()=>this._roomSheet(e))}
        ${this._button(this._l("Teilen","Split"),"mdi:content-cut",()=>this._startSplit(e))}
        ${this._button(this._l("Ausblenden","Hide"),"mdi:eye-off-outline",()=>this._ask(this._l(`„${pi(e)}“ ausblenden?`,`Hide “${pi(e,!1)}”?`),this._l("Der Raum wird dann nicht mehr angeboten und nicht gereinigt. Unter „Räume“ kannst du ihn wieder einblenden.","The room is then no longer offered or cleaned. You can show it again under “Rooms”."),this._l("Ausblenden","Hide"),()=>{this._room=void 0,this._edit("raum_verstecken",{room:e.id,hidden:!0})}))}
      </div>`}_roomSheet(e){const t=!ui[e.type],i=this._roomData?.rooms.find(t=>t.id===e.id),n=null==i?.material?"":1===i.material?`1:${i.direction??0}`:String(i.material);let s=t?"":String(e.type),a=t?pi(e,this._de):"",r=n;const o=async()=>{if(this._close(),r&&r!==n){const[t,i]=r.split(":").map(Number),n=await this._post("raum_boden",{room:e.id,material:t,...1===t?{direction:i}:{}});fi(n)||this._toast(this._refused(n)),await this._loadRooms(),this.requestUpdate()}const i=a.trim();""!==s||!i||t&&i===pi(e,this._de)?""!==s&&Number(s)!==e.type&&await this._edit("raum_art",{room:e.id,type:Number(s)}):await this._edit("raum_name",{room:e.id,name:i})};this._open(this._l("Raum bearbeiten","Edit room"),()=>B`<label class="field"><span>${this._l("Bezeichnung","Label")}</span>
          <select data-feld="art" @change=${e=>{s=e.target.value,this.requestUpdate()}}>
            <option value="" ?selected=${""===s}>${this._l("Eigener Name","Own name")}</option>
            ${Object.entries(ui).map(([e,t])=>B`<option value=${e} ?selected=${s===e}>${this._p(t)}</option>`)}
          </select></label>
        ${""===s?B`<label class="field"><span>Name</span><input data-feld="name" maxlength="40" .value=${a} @input=${e=>a=e.target.value} /></label>`:q}
        <label class="field"><span>${this._l("Boden","Floor")}</span>
          <select data-feld="boden" @change=${e=>r=e.target.value}>
            ${n?q:B`<option value="" selected>${this._l("Unbekannt","Unknown")}</option>`}
            ${Ai.map(([e,t,i])=>B`<option value=${e} ?selected=${r===e}>${this._l(t,i)}</option>`)}
          </select></label>
        <div class="row end">
          ${this._button(this._l("Abbrechen","Cancel"),"mdi:close",this._close)}
          ${this._button(this._l("Speichern","Save"),"mdi:check",()=>{o()},"gold")}
        </div>`)}_locked(){return this._m.destructive_enabled?q:B`<p class="hint warn">${this._l("Dafür muss in den Optionen des Add-ons „map_destructive“ eingeschaltet sein. Das schützt die Karte, denn dieser Schritt lässt sich nur über eine Sicherung zurücknehmen.","This needs “map_destructive” in the add-on's options. It protects the map: this step can only be taken back from a backup.")}</p>`}_mergePanel(){const e=this._merge.map(e=>this._m.rooms.find(t=>t.id===e)).filter(Boolean),t=e.map(e=>pi(e,this._de));return B`<div><h2>${this._l("Räume verbinden","Merge rooms")}</h2>
        <p class="sub">${t.length?t.join(" + "):this._l("Tippe benachbarte Räume an.","Tap rooms next to each other.")}</p></div>
      ${this._locked()}
      <div class="row">
        ${this._button(this._l("Abbrechen","Cancel"),"mdi:close",()=>{this._merge=void 0,this.requestUpdate()})}
        ${this._button(this._l("Verbinden","Merge"),"mdi:set-merge",()=>this._ask(this._l("Räume verbinden?","Merge rooms?"),this._l(`${t.join(" und ")} werden zu einem Raum. Vorher wird die Karte gesichert.`,`${t.join(" and ")} become one room. The map is backed up first.`),this._l("Verbinden","Merge"),()=>{this._rebuild("verbinden",{rooms:e.map(e=>e.id),confirm:e[0].name})},t[0]),"gold",e.length<2||!this._m.destructive_enabled)}
      </div>`}_startSplit(e){if(null===e.x0||null===e.y0||null===e.x1||null===e.y1)return;const[t,i]=[(e.x0+e.x1)/2,(e.y0+e.y1)/2].map(Math.round),n=e.x1-e.x0<e.y1-e.y0;this._split={room:e.id,line:n?[[e.x0-100,i],[e.x1+100,i]]:[[t,e.y0-100],[t,e.y1+100]]},this.requestUpdate()}_splitPanel(){const e=this._m.rooms.find(e=>e.id===this._split.room),t=pi(e,this._de);return B`<div><h2>${this._l(`„${t}“ teilen`,`Split “${t}”`)}</h2>
        <p class="sub">${this._l("Zieh die beiden Enden der Linie von Wand zu Wand.","Drag both ends of the line from wall to wall.")}</p></div>
      ${this._locked()}
      <div class="row">
        ${this._button(this._l("Abbrechen","Cancel"),"mdi:close",()=>{this._split=void 0,this.requestUpdate()})}
        ${this._button(this._l("Teilen","Split"),"mdi:content-cut",()=>this._ask(this._l(`„${t}“ teilen?`,`Split “${t}”?`),this._l("Der Raum wird an der Linie geteilt. Vorher wird die Karte gesichert.","The room is split along the line. The map is backed up first."),this._l("Teilen","Split"),()=>{this._rebuild("teilen",{room:e.id,line:this._split.line.flat(),confirm:e.name})},t),"gold",!this._m.destructive_enabled)}
      </div>`}_menu(){this._open(this._l("Karten und mehr","Maps and more"),()=>{const e=this._m;return B`${e.maps?.length>1?B`<div class="chips">${e.maps.map(e=>B`<button class="chip" aria-pressed=${e.selected} @click=${()=>e.selected?void 0:this.leave(()=>{this._select(e.map_id)})}>${e.name}</button>`)}</div>`:q}
        <div class="lines">
          ${this._line(this._l("Karte umbenennen","Rename map"),e.name,"mdi:pencil-outline",()=>this._renameSheet())}
          ${this._line(this._l("Karte drehen","Rotate map"),this._l("Um 90 Grad im Uhrzeigersinn","By 90 degrees clockwise"),"mdi:rotate-right",()=>this.leave(()=>{this._touched=!1,this._edit("karte_drehen",{rotation:((e.rotation??0)+90)%360})}))}
          ${this._line(this._l("Sicherungen","Backups"),this._l("Karte sichern und zurückholen","Back up and restore the map"),"mdi:content-save-outline",()=>{this._backups()})}
          ${this._line(this._l("Letzte Änderungen","Recent changes"),this._l("Gespeichertes zurücknehmen","Take back what was saved"),"mdi:history",()=>{this._edits()})}
        </div>`})}async _select(e){this._close();const t=await this._post("karte_waehlen",{map_id:e});this._toast(fi(t)?this._l("Karte gewählt. Der Roboter schickt sie gleich.","Map selected. The robot will send it shortly."):this._refused(t))}_renameSheet(){let e=this._m.name;this._open(this._l("Karte umbenennen","Rename map"),()=>B`<label class="field"><span>Name</span><input data-feld="name" maxlength="40" .value=${e} @input=${t=>e=t.target.value} /></label>
        <div class="row end">
          ${this._button(this._l("Abbrechen","Cancel"),"mdi:close",this._close)}
          ${this._button(this._l("Speichern","Save"),"mdi:check",()=>{e.trim()&&this.leave(()=>{this._edit("karte_name",{name:e.trim()})})},"gold")}
        </div>`)}_stamp(e){const t=Date.parse(e.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/,"$1-$2-$3T$4:$5:$6Z"));return Number.isNaN(t)?e:this._when(t/1e3)}async _backups(){const e=this._l("Sicherungen","Backups");this._open(e,this._spin);const t=await this._get("sicherungen");if(!this._sheet||!this._m)return;const i=fi(t)?t.daten.entries.filter(e=>"archive"===e.kind&&e.map_id===this._m.map_id):[];this._open(e,()=>B`<p class="hint">${this._l("Vor jedem Verbinden oder Teilen von Räumen sichert das Add-on die Karte von selbst.","The add-on backs up the map by itself before rooms are merged or split.")}</p>
        ${this._button(this._l("Jetzt sichern","Back up now"),"mdi:content-save-outline",()=>{this._backup()},"gold wide")}
        ${this._locked()}
        <div class="lines">
          ${i.map(e=>B`<div class="line"><span class="grow"><strong>${this._stamp(e.time)}</strong><small>${Math.round(e.size/1024)} KB</small></span>
              ${this._button(this._l("Zurückholen","Restore"),"mdi:backup-restore",()=>this._ask(this._l("Karte zurückholen?","Restore the map?"),this._l(`Die Karte wird auf den Stand vom ${this._stamp(e.time)} gesetzt. Alles, was danach geändert wurde, geht verloren.`,`The map goes back to ${this._stamp(e.time)}. Everything changed since is lost.`),this._l("Zurückholen","Restore"),()=>{this._rebuild("zurueckholen",{name:e.name,confirm:this._m.name})},this._m.name),"",!this._m.destructive_enabled)}</div>`)}
        </div>
        ${i.length?q:B`<p class="hint">${this._l("Noch keine Sicherung dieser Karte.","No backup of this map yet.")}</p>`}`)}async _backup(){this._close(),this._say(this._l("Der Roboter sichert die Karte …","The robot is backing up the map …"));const e=await this._post("sichern",{map_id:this._m.map_id});this._say(),this._toast(fi(e)?this._l("Karte gesichert.","Map backed up."):this._refused(e))}async _edits(){const e=this._l("Letzte Änderungen","Recent changes");this._open(e,this._spin);const t=await this._get("aenderungen");if(!this._sheet)return;const i=fi(t)?t.daten.edits:[],n=i.find(e=>!e.undone&&!e.sealed);this._open(e,()=>B`<div class="lines">
          ${i.slice(0,20).map(e=>B`<div class="line ${e.undone?"gone":""}">
              <span class="grow"><strong>${mi[e.kind]?this._p(mi[e.kind]):e.kind}</strong>
                <small>${this._when(e.t)}${e.undone?this._l(", zurückgenommen",", taken back"):e.sealed?this._l(", vor einem Umbau der Karte",", before the map was rebuilt"):""}</small></span>
              ${e===n?this._button(this._l("Zurücknehmen","Take back"),"mdi:undo",()=>this.leave(()=>{this._close(),this._send([{was:"zuruecknehmen",daten:{id:e.id}}])})):q}
            </div>`)}
        </div>
        ${i.length?q:B`<p class="hint">${this._l("Hier stehen gespeicherte Änderungen. Die neueste lässt sich zurücknehmen.","Saved changes appear here. The latest one can be taken back.")}</p>`}`)}}Ti.styles=r`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      border-radius: var(--ds-radius-l);
      background: var(--ds-surface);
      border: 1px solid var(--ds-line);
      box-sizing: border-box;
      container-type: size;
      --wall: #8f897c;
      --floor: #302e2a;
      --c0: #43525f;
      --c1: #5e5139;
      --c2: #435a4b;
      --c3: #594a60;
      --way: #fff;
      --glas: rgba(42, 41, 37, 0.9);
    }
    :host([hell]) {
      --wall: #8a8474;
      --floor: #ded8ca;
      --c0: #c3d3df;
      --c1: #e8d7ae;
      --c2: #c4dbc9;
      --c3: #dccbe0;
      --way: #57534a;
      --glas: rgba(255, 253, 248, 0.93);
    }
    h2, p { margin: 0; }
    h2 { font-size: 1.05rem; font-weight: 650; overflow-wrap: anywhere; }
    button, input, select { font: inherit; color: inherit; }
    button { cursor: pointer; border: 0; background: none; padding: 0; -webkit-tap-highlight-color: transparent; }
    button:disabled { opacity: 0.4; cursor: default; }
    :focus-visible { outline: 2px solid var(--ds-gold); outline-offset: 2px; }
    svg.stage:focus-visible { outline-offset: -3px; }
    ha-icon { --mdc-icon-size: 20px; flex: none; }
    .grow { flex: 1; min-width: 0; }
    .stage {
      position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: grab;
      user-select: none; -webkit-user-select: none;
    }
    .stage:active { cursor: grabbing; }
    .stage path, .stage rect, .stage line, .stage ellipse { vector-effect: non-scaling-stroke; }
    .base { fill: var(--floor); stroke: var(--wall); stroke-width: 5; stroke-linejoin: round; fill-rule: evenodd; }
    .room { stroke: var(--wall); stroke-width: 2; stroke-linejoin: round; fill-rule: evenodd; }
    .c0 { fill: var(--c0); }
    .c1 { fill: var(--c1); }
    .c2 { fill: var(--c2); }
    .c3 { fill: var(--c3); }
    .room.on { fill: var(--ds-gold); fill-opacity: 0.55; stroke: var(--ds-gold); stroke-width: 3; }
    .hidden-room { fill: var(--floor); fill-opacity: 0.5; }
    .name {
      fill: var(--ds-text); font-size: 13px; font-weight: 600; text-anchor: middle; paint-order: stroke; stroke: var(--ds-bg);
      stroke-width: 3px; stroke-opacity: 0.45; stroke-linejoin: round; pointer-events: none;
    }
    .name.soft { opacity: 0.5; }
    .wet { fill: none; stroke: var(--ds-info); stroke-opacity: 0.22; stroke-width: 220; stroke-linecap: round; stroke-linejoin: round; }
    .way {
      fill: none; stroke: var(--way); stroke-opacity: 0.85; stroke-width: 1.4; stroke-linejoin: round; stroke-linecap: round;
      vector-effect: non-scaling-stroke;
    }
    .way.mop { stroke: var(--ds-info); }
    .way.sweep_and_mop { stroke: var(--ds-gold); }
    .dock rect { fill: var(--ds-surface); stroke: var(--ds-gold); stroke-width: 1.5; }
    .dock path { fill: var(--ds-gold); }
    .bot circle { fill: #fdfaf2; stroke: #2a2925; stroke-width: 1.5; }
    .bot .eye { fill: #2a2925; }
    .bot path { fill: none; stroke: var(--ds-gold); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
    .item { stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
    .item.no_go { fill: var(--ds-error); fill-opacity: 0.3; stroke: var(--ds-error); }
    .item.no_mop { fill: var(--ds-info); fill-opacity: 0.26; stroke: var(--ds-info); stroke-dasharray: 7 5; }
    .item.walls { stroke: var(--ds-error); stroke-width: 4; }
    .item.passable { stroke: var(--ds-ok); stroke-width: 5; stroke-dasharray: 2 7; }
    .item.impassable { stroke: var(--ds-warn); stroke-width: 5; }
    .item.ramps { fill: var(--ds-ok); fill-opacity: 0.2; stroke: var(--ds-ok); stroke-dasharray: 3 5; }
    .item.curtains { stroke: #c59bd6; stroke-width: 5; stroke-dasharray: 8 6; }
    .item.low_lying { fill: var(--ds-warn); fill-opacity: 0.18; stroke: var(--ds-warn); stroke-dasharray: 9 4 2 4; }
    .item.carpet { fill: #b98a63; fill-opacity: 0.4; stroke: #b98a63; stroke-dasharray: 2 4; }
    .item.furniture { fill: var(--ds-surface-3); fill-opacity: 0.92; stroke: var(--ds-text-3); stroke-width: 1.5; }
    .item.sel { stroke: var(--ds-gold); stroke-width: 3; stroke-dasharray: none; }
    .quiet .item { opacity: 0.6; }
    .handle { fill: var(--ds-gold); stroke: var(--ds-bg); stroke-width: 3; }
    .cut { stroke: var(--ds-gold); stroke-width: 3; stroke-dasharray: 9 6; }

    .top { position: absolute; left: 10px; right: 10px; top: 10px; display: flex; justify-content: space-between; align-items: center; gap: 8px; pointer-events: none; }
    .top > * { pointer-events: auto; }
    .top .choice, .top .round, .tools .round { background: var(--glas); box-shadow: var(--ds-shadow); }
    .top .choice button { padding: 0 14px; }
    .tools { position: absolute; right: 10px; top: 64px; }
    .tools, .mouse { display: flex; flex-direction: column; gap: 8px; }
    .round { width: 42px; height: 42px; border-radius: 50%; background: var(--ds-surface-3); display: grid; place-items: center; flex: none; }
    .panel {
      position: absolute; left: 10px; right: 10px; bottom: 10px; max-height: 50%; overflow-y: auto; box-sizing: border-box; padding: 14px;
      border-radius: 20px; background: var(--glas); -webkit-backdrop-filter: var(--ds-blur); backdrop-filter: var(--ds-blur);
      box-shadow: var(--ds-shadow); display: flex; flex-direction: column; gap: 12px;
    }
    .head { display: flex; align-items: center; gap: 12px; }
    .sub { color: var(--ds-text-2); font-size: 0.9rem; }
    .hint { color: var(--ds-text-2); font-size: 0.85rem; line-height: 1.4; }
    .hint.warn { color: var(--ds-warn); }
    .row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .row.end { justify-content: flex-end; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 16px; box-sizing: border-box;
      border-radius: var(--ds-pill); background: var(--ds-surface-3); font-weight: 600; text-decoration: none; color: inherit;
    }
    .btn ha-icon { --mdc-icon-size: 18px; }
    .btn.gold { background: var(--ds-gold); color: var(--ds-on-gold); }
    .btn.danger { color: var(--ds-error); }
    .btn.wide { width: 100%; }
    .choice { display: flex; gap: 4px; padding: 4px; border-radius: var(--ds-pill); background: var(--ds-surface-3); min-width: 0; }
    .choice button { flex: 1 1 auto; min-height: 36px; padding: 0 8px; border-radius: var(--ds-pill); color: var(--ds-text-2); font-weight: 600; font-size: 0.85rem; }
    .choice button[aria-pressed="true"] { background: var(--ds-gold); color: var(--ds-on-gold); }
    .savebar { display: flex; align-items: center; gap: 8px; }
    .savebar .sub { white-space: nowrap; font-size: 0.85rem; }
    .savebar .btn { padding: 0 14px; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .chip { display: inline-flex; align-items: center; gap: 7px; min-height: 40px; padding: 0 15px; border-radius: var(--ds-pill); background: var(--ds-surface-3); font-weight: 550; }
    .chip[aria-pressed="true"] { background: var(--ds-gold-soft); color: var(--ds-gold-text); box-shadow: inset 0 0 0 1.5px var(--ds-gold); }
    .settings { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 8px 10px; font-size: 0.85rem; color: var(--ds-text-2); }
    .settings .choice button { padding: 0 4px; font-size: 0.8rem; }
    .legend { display: flex; flex-wrap: wrap; gap: 14px; font-size: 0.8rem; color: var(--ds-text-2); }
    .key::before { content: ""; display: inline-block; width: 18px; height: 3px; border-radius: 2px; background: var(--way); margin-right: 6px; vertical-align: middle; }
    .key.mop::before { background: var(--ds-info); }
    .key.both::before { background: var(--ds-gold); }
    .wait { display: flex; align-items: center; gap: 12px; min-height: 48px; }
    .spin { width: 24px; height: 24px; border-radius: 50%; border: 3px solid var(--ds-surface-3); border-top-color: var(--ds-gold); animation: spin 1s linear infinite; flex: none; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .spin { animation-duration: 4s; } }
    .badge { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; background: var(--ds-gold-soft); color: var(--ds-gold-text); flex: none; }
    .badge.no_go, .badge.walls { background: rgba(232, 115, 95, 0.18); color: var(--ds-error); }
    .badge.no_mop { background: rgba(139, 184, 220, 0.18); color: var(--ds-info); }
    .badge.passable, .badge.ramps { background: rgba(124, 197, 154, 0.18); color: var(--ds-ok); }
    .badge.impassable, .badge.low_lying { background: rgba(233, 169, 90, 0.18); color: var(--ds-warn); }
    .empty {
      position: absolute; inset: 0 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px;
      text-align: center; color: var(--ds-text-2);
    }
    .empty > ha-icon { --mdc-icon-size: 52px; color: var(--ds-gold); }
    .empty h2 { color: var(--ds-text); }
    .empty p { max-width: 38ch; line-height: 1.45; }

    dialog {
      border: 0; padding: 0; margin: auto auto 0; width: 100%; max-width: 100%; max-height: 86%; border-radius: 26px 26px 0 0;
      background: var(--ds-surface); color: var(--ds-text); box-shadow: var(--ds-shadow); overflow: hidden;
    }
    dialog[open] { display: flex; flex-direction: column; }
    dialog::backdrop { background: rgba(0, 0, 0, 0.55); }
    .sheet-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 16px 8px 20px; }
    .sheet-body { overflow-y: auto; padding: 6px 20px 24px; display: flex; flex-direction: column; gap: 14px; }
    .field { display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; color: var(--ds-text-2); }
    .field b { color: var(--ds-text); }
    input, select {
      width: 100%; min-height: 46px; padding: 0 14px; border-radius: 14px; border: 1px solid var(--ds-line); background: var(--ds-surface-2);
      color: var(--ds-text); font-size: 16px; box-sizing: border-box; color-scheme: dark;
    }
    :host([hell]) input, :host([hell]) select { color-scheme: light; }
    .tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .tile { display: flex; align-items: center; gap: 11px; padding: 12px; border-radius: 18px; background: var(--ds-surface-2); text-align: left; min-height: 60px; }
    strong { display: block; font-weight: 600; font-size: 0.92rem; overflow-wrap: anywhere; hyphens: auto; }
    small { display: block; color: var(--ds-text-2); font-size: 0.8rem; line-height: 1.3; }
    .lines { display: flex; flex-direction: column; }
    .line { display: flex; align-items: center; gap: 14px; min-height: 58px; padding: 8px 2px; text-align: left; border-top: 1px solid var(--ds-line); }
    .lines > .line:first-child { border-top: 0; }
    .line.gone { opacity: 0.55; }
    .line > ha-icon { color: var(--ds-text-2); }

    @media (hover: none) and (max-width: 759px) { .mouse { display: none; } } /* Dort geht es mit zwei Fingern. */
    @media (min-width: 760px) { dialog { margin: auto; max-width: 540px; border-radius: 26px; } }
    @container (min-width: 760px) { .panel { left: 50%; right: auto; transform: translateX(-50%); width: 520px; } }
    @container (min-width: 760px) and (min-aspect-ratio: 1/1) { .panel { left: auto; bottom: auto; right: 10px; top: 64px; transform: none; width: 350px; max-height: calc(100% - 80px); }
      .tools { right: auto; left: 10px; } }
  `,e([pe({attribute:!1})],Ti.prototype,"hass",void 0),e([pe()],Ti.prototype,"vacuum",void 0),e([pe({type:Boolean,reflect:!0})],Ti.prototype,"narrow",void 0),e([_e("svg.stage")],Ti.prototype,"_stage",void 0),e([_e("dialog")],Ti.prototype,"_dialog",void 0),e([_e(".panel")],Ti.prototype,"_panelEl",void 0);const Ei=1,Ci=3,Wi=4;class Oi{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}const Fi={},Li=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends Oi{constructor(e){if(super(e),e.type!==Ci&&e.type!==Ei&&e.type!==Wi)throw Error("The `live` directive is not allowed on child or event bindings");if(!(e=>void 0===e.strings)(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===I||t===q)return t;const i=e.element,n=e.name;if(e.type===Ci){if(t===i[n])return I}else if(e.type===Wi){if(!!t===i.hasAttribute(n))return I}else if(e.type===Ei&&i.getAttribute(n)===t+"")return I;return((e,t=Fi)=>{e._$AH=t})(e),t}}),Pi={main_brush:{care:"replace",view:"unten"},side_brush:{care:"replace",view:"unten"},filter:{care:"replace",view:"oben"},sensor:{care:"clean",view:"unten"},wheel:{care:"clean",view:"unten"},mop_pad:{care:"replace",view:"unten"},fluffing_roller:{care:"clean",view:"unten"},roller_mop_filter:{care:"clean",view:"unten"},filter_cleaning:{care:"clean",view:"oben"},onboard_dirty_water_tank:{care:"clean",view:"oben"},silver_ion:{care:"replace",view:"station"},tank_filter:{care:"replace",view:"station"},squeegee:{care:"replace",view:"station"},detergent:{care:"refill",view:"station"},dirty_water_channel:{care:"clean",view:"station"},deodorizer:{care:"replace",view:"station"},water_outlet_filter:{care:"clean",view:"station"},track_cleaning:{care:"clean",view:"station"},washboard_cleaning:{care:"clean",view:"station"},antiscalant:{care:"refill",view:"station"}},Ni=[["clean_water_tank_status","clean_tank"],["dirty_water_tank_status","dirty_tank"],["dust_bag_status","dust_bag"],["detergent_status","detergent"]],ji=86400;function Hi(e,t,i){if(void 0!==e&&t&&!(t<=0))return new Date(1e3*(i+60*e/t*ji))}const Vi={main_brush:["unten","main_brush"],side_brush:["unten","side_brush"],sensor:["unten","sensor"],wheel:["unten","wheel"],mop_pad:["unten","mop_pad"],fluffing_roller:["unten","roller"],roller_mop_filter:["unten","roller"],filter:["oben","filter"],filter_cleaning:["oben","filter"],onboard_dirty_water_tank:["oben","onboard_tank"],silver_ion:["station","silver_ion"],tank_filter:["station","tank_filter"],squeegee:["station","squeegee"],detergent:["station","detergent"],dirty_water_channel:["station","channel"],deodorizer:["station","deodorizer"],water_outlet_filter:["station","outlet_filter"],track_cleaning:["station","track"],washboard_cleaning:["station","washboard"],antiscalant:["station","antiscalant"],clean_tank:["station","clean_tank"],dirty_tank:["station","dirty_tank"],dust_bag:["station","dust_bag"]},Ki={main_brush:[80,80,40],side_brush:[36,44,24],sensor:[80,30,62],wheel:[80,92,70],mop_pad:[80,116,44],roller:[80,141,34],filter:[80,87,28],onboard_tank:[80,120,34],silver_ion:[52,41,16],tank_filter:[57,64,18],squeegee:[80,146,36],detergent:[111,95,16],channel:[116,137,16],deodorizer:[103,26,16],outlet_filter:[44,130,12],track:[80,138,58],washboard:[80,132,34],antiscalant:[49,95,16],clean_tank:[57,44,30],dirty_tank:[103,44,30],dust_bag:[80,95,22]},Bi=(e,t)=>e===t?"piece hi":"piece";const Ui={unten:function(e){return U`
    <circle class="body" cx="80" cy="80" r="70"></circle>
    <path class="front" d="M80 14 l-6 8 h12 z"></path>
    <g class=${Bi("sensor",e)}>
      <rect x="34" y="24" width="12" height="6" rx="2"></rect>
      <rect x="114" y="24" width="12" height="6" rx="2"></rect>
      <rect x="15" y="58" width="6" height="12" rx="2"></rect>
      <rect x="139" y="58" width="6" height="12" rx="2"></rect>
    </g>
    <g class=${Bi("wheel",e)}>
      <rect x="16" y="76" width="12" height="32" rx="5"></rect>
      <rect x="132" y="76" width="12" height="32" rx="5"></rect>
      <circle cx="80" cy="32" r="6"></circle>
    </g>
    <g class=${Bi("side_brush",e)}>
      <path d="M36 44 L36 22 M36 44 L17 55 M36 44 L55 55" stroke-width="3" stroke-linecap="round"></path>
      <circle cx="36" cy="44" r="5"></circle>
    </g>
    <g class=${Bi("main_brush",e)}>
      <rect x="46" y="72" width="68" height="16" rx="8"></rect>
      <path d="M52 84 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l4 6" fill="none"></path>
    </g>
    <g class=${Bi("mop_pad",e)}>
      <circle cx="56" cy="116" r="16"></circle>
      <circle cx="104" cy="116" r="16"></circle>
      <circle class="inner" cx="56" cy="116" r="8"></circle>
      <circle class="inner" cx="104" cy="116" r="8"></circle>
    </g>
    <g class=${Bi("roller",e)}>
      <rect x="52" y="136" width="56" height="10" rx="5"></rect>
      <path d="M60 136 v10 M70 136 v10 M80 136 v10 M90 136 v10 M100 136 v10" fill="none"></path>
    </g>`},oben:function(e){return U`
    <circle class="body" cx="80" cy="80" r="70"></circle>
    <path class="front" d="M80 14 l-6 8 h12 z"></path>
    <circle class="body" cx="80" cy="38" r="13"></circle>
    <circle class="body" cx="80" cy="38" r="6"></circle>
    <rect class="body" x="44" y="62" width="72" height="74" rx="10"></rect>
    <rect class="body" x="50" y="68" width="60" height="40" rx="6"></rect>
    <g class=${Bi("filter",e)}>
      <rect x="58" y="74" width="44" height="26" rx="3"></rect>
      <path d="M64 74 v26 M70 74 v26 M76 74 v26 M82 74 v26 M88 74 v26 M94 74 v26" fill="none"></path>
    </g>
    <g class=${Bi("onboard_tank",e)}>
      <rect x="50" y="112" width="60" height="18" rx="5"></rect>
      <path d="M56 123 q6 -5 12 0 t12 0 t12 0 t12 0" fill="none"></path>
    </g>`},station:function(e){return U`
    <rect class="body" x="28" y="8" width="104" height="154" rx="12"></rect>
    <g class=${Bi("clean_tank",e)}>
      <rect x="36" y="16" width="42" height="56" rx="6"></rect>
      <path d="M40 30 q5 -4 10 0 t10 0 t10 0 t6 0" fill="none"></path>
    </g>
    <g class=${Bi("silver_ion",e)}><rect x="47" y="33" width="10" height="18" rx="5"></rect></g>
    <g class=${Bi("tank_filter",e)}>
      <rect x="44" y="60" width="26" height="8" rx="2"></rect>
      <path d="M50 60 v8 M56 60 v8 M62 60 v8" fill="none"></path>
    </g>
    <g class=${Bi("dirty_tank",e)}>
      <rect x="82" y="16" width="42" height="56" rx="6"></rect>
      <path d="M86 50 q5 -4 10 0 t10 0 t10 0 t6 0" fill="none"></path>
    </g>
    <g class=${Bi("deodorizer",e)}><rect x="92" y="22" width="22" height="8" rx="3"></rect></g>
    <rect class="body" x="36" y="78" width="88" height="34" rx="6"></rect>
    <g class=${Bi("antiscalant",e)}>
      <rect x="42" y="86" width="14" height="22" rx="4"></rect><rect x="46" y="81" width="6" height="5" rx="1"></rect>
    </g>
    <g class=${Bi("dust_bag",e)}>
      <path d="M64 84 h32 l-3 24 h-26 z"></path><path d="M72 84 v-3 h16 v3" fill="none"></path>
    </g>
    <g class=${Bi("detergent",e)}>
      <rect x="104" y="86" width="14" height="22" rx="4"></rect><rect x="108" y="81" width="6" height="5" rx="1"></rect>
    </g>
    <rect class="body" x="36" y="120" width="88" height="36" rx="6"></rect>
    <g class=${Bi("track",e)}>
      <rect x="31" y="118" width="4" height="40" rx="2"></rect>
      <rect x="125" y="118" width="4" height="40" rx="2"></rect>
    </g>
    <g class=${Bi("outlet_filter",e)}>
      <rect x="39" y="124" width="10" height="12" rx="2"></rect><path d="M39 130 h10 M44 124 v12" fill="none"></path>
    </g>
    <g class=${Bi("washboard",e)}>
      <rect x="52" y="124" width="56" height="16" rx="3"></rect>
      <path d="M58 124 v16 M64 124 v16 M70 124 v16 M76 124 v16 M82 124 v16 M88 124 v16 M94 124 v16 M100 124 v16" fill="none"></path>
    </g>
    <g class=${Bi("squeegee",e)}><rect x="48" y="144" width="64" height="5" rx="2"></rect></g>
    <g class=${Bi("channel",e)}><rect x="112" y="124" width="8" height="26" rx="3"></rect></g>`}};function Ii(e,t){const i=Vi[e];if(!i)return;const[n,s]=i,a=Ki[s];return U`<svg class="illustration" viewBox="0 0 160 ${"station"===n?170:160}" role="img" aria-label=${t}>
    ${Ui[n](s)}
    ${a?U`<circle class="ring" cx=${a[0]} cy=${a[1]} r=${a[2]}></circle>`:""}
  </svg>`}const qi=["area","minutes","count"],Gi={area:"total_cleaned_area",minutes:"total_cleaning_time",count:"cleaning_count"};function Zi(e,t){if("month"===t)return new Date(e.getFullYear(),e.getMonth(),1);const i=new Date(e.getFullYear(),e.getMonth(),e.getDate());return i.setDate(i.getDate()-(i.getDay()+6)%7),i}function Yi(e,t,i){return"month"===t?new Date(e.getFullYear(),e.getMonth()+i,1):new Date(e.getFullYear(),e.getMonth(),e.getDate()+7*i)}function Ji(e,t,i=12){const n=Zi(e,t);return Array.from({length:i},(e,s)=>({start:Yi(n,t,s-(i-1)).getTime(),area:0,minutes:0,count:0,current:s===i-1}))}function Qi(e,t,i){const n=Zi(new Date(t),i).getTime();return e.find(e=>e.start===n)}function Xi(e,t,i,n,s=12){if(!e)return;const a=Ji(i,n,s);let r=!1;for(const i of qi){const s=t[i];for(const t of s&&e[s]||[]){if("number"!=typeof t.change||!Number.isFinite(t.start))continue;const e=Qi(a,t.start+432e5,n);e&&(e[i]+=Math.max(0,t.change),r=!0)}}return r?a:void 0}function en(e,t){const i=new Map;for(const e of t)i.set(Math.round(e.start),{start:e.start,minutes:e.minutes,area:e.area,completed:e.completed});for(const t of e)i.set(Math.round(t.start),{start:t.start,minutes:t.minuten??0,area:t.flaeche??0,completed:t.fertig,rooms:t.raeume});return[...i.values()].sort((e,t)=>e.start-t.start)}function tn(e,t,i,n=12){const s=Ji(t,i,n);for(const t of e){const e=Qi(s,1e3*t.start,i);e&&(e.area+=t.area,e.minutes+=t.minutes,e.count+=1)}return s}function nn(e,t){return"minutes"===t?e.minutes/60:e[t]}function sn(e){const t={area:0,minutes:0,count:0};for(const i of e)t.area+=i.area,t.minutes+=i.minutes,t.count+=i.count;return t}function an(e,t){const i=new Date(1e3*e),n=new Date(1e3*t),s=Date.UTC(i.getFullYear(),i.getMonth(),i.getDate()),a=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate());return Math.round((a-s)/864e5)}function rn(e){return"string"==typeof e&&e?e.trim().toLowerCase().replace(/\s+/g,"_"):void 0}function on(e){if("number"==typeof e)return Number.isFinite(e)?e:0;const t=parseFloat(String(e??""));return Number.isFinite(t)?t:0}function ln(e){const t=[];for(const i of Object.values(e??{})){if(!i||"object"!=typeof i||Array.isArray(i))continue;const e=i,n=on(e.timestamp);n<=0||t.push({start:n,minutes:on(e.cleaning_time),area:on(e.cleaned_area),status:rn(e.status),method:rn(e.cleanup_method),completed:"boolean"==typeof e.completed?e.completed:void 0,blocked:e.blocked_rooms&&"object"==typeof e.blocked_rooms?Object.keys(e.blocked_rooms).length:0})}return t.sort((e,t)=>e.start-t.start)}function cn(e){const t=Math.max(0,Math.round(e));if(t<60)return`${t} min`;return`${Math.floor(t/60).toLocaleString("de-DE")} h ${String(t%60).padStart(2,"0")} min`}function dn(e){if(e<=0)return 10;const t=Math.pow(10,Math.floor(Math.log10(e)));for(const i of[1,2,2.5,5,10])if(e<=i*t)return i*t;return 10*t}class hn{constructor(e){this.host=e,this.period="week",this.metric="area",this.table=!1,this.key="",e.addController(this)}hostConnected(){}hostDisconnected(){this.key=""}set(e){Object.assign(this,e),this.host.requestUpdate()}watch(e,t,i){const n=[...new Set(t.flatMap(e=>qi.map(t=>e.ids[t]).filter(e=>!!e)))],s=[...n,Math.floor(Date.now()/36e5),i].join("|");s!==this.key&&(this.key=s,n.length&&e.callWS?this.load(e,n,s):this.replies=null)}async load(e,t,i){const n=new Date;try{const[s,a]=await Promise.all(["week","month"].map(i=>e.callWS(function(e,t,i,n=12){const s=Ji(t,i,n)[0].start;return{type:"recorder/statistics_during_period",start_time:new Date(s-864e5).toISOString(),statistic_ids:e,period:i,types:["change"]}}(t,n,i))));if(i!==this.key)return;this.replies={week:s,month:a}}catch{if(i!==this.key)return;this.replies=null}this.host.requestUpdate()}}function un(e){return"de"===ke(e)?"de-DE":"en-GB"}function pn(e,t,i=0){return t.toLocaleString(un(e),{maximumFractionDigits:i})}function mn(e,t,i){return"area"===t?`${pn(e,i)} m²`:"minutes"===t?cn(i):pn(e,i)}function _n(e,t){return yi(e,1===t?"ins_runs_one":"ins_runs",{count:pn(e,t)})}function gn(e,t){return[mn(e,"area",t.area),mn(e,"minutes",t.minutes),_n(e,t.count)].join(" · ")}function fn(e,t){return t.toLocaleDateString(un(e),{day:"numeric",month:"numeric"})}function vn(e,t,i,n=!1){const s=new Date(t.start);if("month"===i)return s.toLocaleDateString(un(e),{month:n?"short":"long",year:"numeric"});const a=new Date(s.getFullYear(),s.getMonth(),s.getDate()+6),r=`${fn(e,s)}–${fn(e,a)}`;return n?r:yi(e,"ins_week_of",{range:r})}function bn(e,t,i,n,s){return B`<div class="segmented" role="group" aria-label=${e} data-filter=${s}>
    ${t.map(([e,t])=>B`<button class=${e===i?"on":""} aria-pressed=${e===i} data-value=${e} @click=${()=>n(e)}>
          ${t}
        </button>`)}
  </div>`}function yn(e){return t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),e())}}function $n(e,t){const{hass:i,state:n}=e,{metric:s,period:a}=n,r=320,o=30,l=16,c=132,d=t.map(e=>nn(e,s)),h=function(e,t){const i=e.filter(e=>!e.current),n=i.findIndex(e=>e[t]>0);if(n<0)return;const s=i.slice(n);return s.length<2?void 0:s.reduce((e,i)=>e+nn(i,t),0)/s.length}(t,s),u=dn(Math.max(...d,h??0)),p=286/t.length,m=Math.min(18,Math.max(4,p-6)),_=e=>148-e/u*c,g=n.selected,f="minutes"===s?1:0,v=yi(i,`ins_chart_${s}_${a}`);return B`<figure class="chart periods">
    <figcaption>${v}</figcaption>
    <svg viewBox="0 0 ${r} ${168}" role="img" aria-label=${v}>
      ${[0,u/2,u].map(e=>U`<line class="grid" x1=${o} x2=${316} y1=${_(e)} y2=${_(e)}></line>
          <text class="axis" x=${24} y=${_(e)}>${pn(i,e,1)}</text>`)}
      ${t.map((e,r)=>{const h=d[r],_=o+r*p+(p-m)/2,v=h>0?Math.max(2,h/u*c):0,b=148-v,y=Math.min(4,m/2,v),$=v?`M ${_} 148 V ${b+y} Q ${_} ${b} ${_+y} ${b} H ${_+m-y} Q ${_+m} ${b} ${_+m} ${b+y} V 148 Z`:"",w=()=>n.set({selected:g===r?void 0:r}),x="month"===a||(t.length-1-r)%3==0,k=[e.current?"current":"",void 0!==g&&g!==r?"dim":""].join(" ");return U`<g class="bar ${k}" data-bucket=${r}>
      ${$?U`<path d=${$}></path>`:q}
      ${g===r?U`<text class="value" x=${_+m/2} y=${b-4}>${pn(i,h,f)}</text>`:q}
      ${x?U`<text class="xlabel" x=${_+m/2} y=${162}>${function(e,t,i){const n=new Date(t.start);return"month"===i?n.toLocaleDateString(un(e),{month:"short"}):fn(e,n)}(i,e,a)}</text>`:q}
      <rect class="hit" x=${o+r*p} y=${l} width=${p} height=${152}
        tabindex="0" role="button" aria-pressed=${g===r}
        aria-label=${`${vn(i,e,a)}: ${mn(i,s,e[s])}`}
        @click=${w} @keydown=${yn(w)}>
        <title>${vn(i,e,a)}: ${gn(i,e)}</title>
      </rect>
    </g>`})}
      ${void 0!==h?U`<g class="avg">
            <line x1=${o} x2=${316} y1=${_(h)} y2=${_(h)}></line>
            <text x=${316} y=${_(h)-4}>${yi(i,"ins_avg",{value:pn(i,h,f)})}</text>
          </g>`:q}
    </svg>
  </figure>`}function wn(e){const{hass:t,state:i,robots:n,vacuum:s}=e,{buckets:a,source:r}=function(e,t){const{state:i,now:n}=e,s=t?Xi(i.replies?.[i.period],t.ids,n,i.period):void 0;return s?{buckets:s,source:"statistik"}:{buckets:tn(e.runs,n,i.period),source:"archiv"}}(e,n.find(e=>e.vacuum===s)),o=void 0!==i.selected?a[i.selected]:void 0,l=a.every(e=>0===e.area&&0===e.minutes&&0===e.count),c=void 0===i.replies,d=B`<div class="filters">
    ${bn(yi(t,"ins_period"),[["week",yi(t,"ins_weeks")],["month",yi(t,"ins_months")]],i.period,e=>i.set({period:e,selected:void 0}),"zeitraum")}
    ${bn(yi(t,"ins_metric"),qi.map(e=>[e,yi(t,`ins_metric_${e}`)]),i.metric,e=>i.set({metric:e}),"kennzahl")}
  </div>`;let h;return h=c?B`<p class="group-note">${yi(t,"ins_loading")}</p>`:l?B`<p class="group-note">${yi(t,"ins_empty")}</p>`:i.table?function(e,t){const{hass:i,state:n}=e;return B`<table class="ins-table" data-table="verlauf">
    <thead>
      <tr>
        <th>${yi(i,"week"===n.period?"ins_week":"ins_month")}</th>
        <th>${yi(i,"ins_metric_area")}</th>
        <th>${yi(i,"ins_metric_minutes")}</th>
        <th>${yi(i,"ins_metric_count")}</th>
      </tr>
    </thead>
    <tbody>
      ${[...t].reverse().map(e=>B`<tr class=${e.current?"current":""}>
          <td>${vn(i,e,n.period,!0)}</td>
          <td>${mn(i,"area",e.area)}</td>
          <td>${mn(i,"minutes",e.minutes)}</td>
          <td>${pn(i,e.count)}</td>
        </tr>`)}
    </tbody>
  </table>`}(e,a):B`${$n(e,a)}
      <div class="chart-foot">
        ${o?B`<span class="chart-detail"><b>${vn(t,o,i.period)}</b> · ${gn(t,o)}</span>`:B`<span>${yi(t,"ins_hint")}</span>`}
        <span class="legend"><i class="swatch current"></i>${yi(t,"week"===i.period?"ins_current_week":"ins_current_month")}</span>
      </div>`,B`<section class="group insights" data-group="verlauf">
    <h2><ha-icon icon="mdi:chart-timeline-variant"></ha-icon>${yi(t,"ins_history")}</h2>
    ${d} ${h}
    ${c?q:B`<div class="ins-foot">
            <span class="source">${yi(t,"statistik"===r?"ins_source_stats":"ins_source_archive")}</span>
            ${l?q:B`<button class="pill small" data-action="tabelle" @click=${()=>i.set({table:!i.table})}>
                  <ha-icon icon=${i.table?"mdi:chart-bar":"mdi:table"}></ha-icon>${yi(t,i.table?"ins_as_chart":"ins_as_table")}
                </button>`}
          </div>
          ${function(e){const{hass:t,state:i,robots:n,vacuum:s}=e;if(n.length<2||!i.replies)return q;const a=n.map(t=>{const n=Xi(i.replies?.[i.period],t.ids,e.now,i.period);return{robot:t,sum:n?sn(n):void 0}});if(!a.some(e=>e.sum))return q;const r=Math.max(0,...a.map(e=>e.sum?e.sum[i.metric]:0));return B`<div class="compare" data-part="vergleich">
    <h3>${yi(t,"week"===i.period?"ins_compare_weeks":"ins_compare_months",{count:12})}</h3>
    ${a.map(({robot:e,sum:n})=>{const a=n?n[i.metric]:0,o=n?qi.filter(e=>e!==i.metric).map(e=>"count"===e?_n(t,n.count):mn(t,e,n[e])).join(" · "):yi(t,"ins_compare_none");return B`<div class="ins-meter ${e.vacuum===s?"mine":""}" data-robot=${e.vacuum}>
        <div class="ins-meter-head">
          <span class="ins-meter-name">${e.name}</span>
          <span class="ins-meter-value">${n?mn(t,i.metric,a):"–"}</span>
        </div>
        <div class="ins-meter-track"><div class="ins-meter-fill" style="width:${r>0?a/r*100:0}%"></div></div>
        <div class="ins-meter-sub">${o}</div>
      </div>`})}
  </div>`}(e)}`}
  </section>`}function xn(e){const{hass:t,archive:i}=e,n=e.now.getTime()/1e3,s=function(e,t,i=30){if(!e)return[];const n=new Map;for(const[t,i]of Object.entries(e.raumnamen??{})){const e=Number(t);Number.isInteger(e)&&n.set(e,{id:e,name:i,recent:0,total:0})}const s=t-86400*i;for(const i of e.laeufe)for(const e of i.raeume??[]){const a=n.get(e);a&&(a.total+=1,i.start>=s&&i.start<=t&&(a.recent+=1),(void 0===a.last||i.start>a.last)&&(a.last=i.start))}return[...n.values()].sort((e,t)=>(e.last??-1/0)-(t.last??-1/0)||e.name.localeCompare(t.name))}(i,n),a=i?.laeufe.some(e=>e.raeume?.length),r=Math.max(1,...s.map(e=>e.recent)),o=i?.laeufe.length?new Date(1e3*i.laeufe[0].start).toLocaleDateString(un(t)):"";let l;return l=e.configured?i?a&&s.length?B`<p class="group-note">${yi(t,"ins_rooms_note",{date:o})}</p>
      <div class="meters">
        ${s.map(e=>{const i=void 0===e.last||an(e.last,n)>=7;return B`<div class="ins-meter" data-room=${e.id}>
            <div class="ins-meter-head">
              <span class="ins-meter-name">${Se(t,e.name)}</span>
              <span class="ins-meter-value" title=${yi(t,"ins_rooms_count_title")}>${yi(t,"ins_times",{count:e.recent})}</span>
            </div>
            <div class="ins-meter-track"><div class="ins-meter-fill" style="width:${e.recent/r*100}%"></div></div>
            <div class="ins-meter-sub ${i?"stale":""}">
              ${i?B`<ha-icon icon="mdi:clock-alert-outline"></ha-icon>`:q}${function(e,t,i){if(void 0===t)return yi(e,"ins_room_never");const n=an(t,i);return n<=0?yi(e,"ins_today"):1===n?yi(e,"ins_yesterday"):yi(e,"ins_days_ago",{count:n})}(t,e.last,n)}
            </div>
          </div>`})}
      </div>`:B`<p class="group-note">${yi(t,"ins_rooms_empty")}</p>`:B`<p class="group-note">${yi(t,"ins_rooms_loading")}</p>`:B`<p class="group-note">${yi(t,"ins_rooms_no_archive")}</p>`,B`<section class="group insights" data-group="raeume-statistik">
    <h2><ha-icon icon="mdi:floor-plan"></ha-icon>${yi(t,"ins_rooms")}</h2>
    ${l}
  </section>`}function kn(e,t){return Array.from({length:7},(i,n)=>new Date(2024,0,1+n).toLocaleDateString(un(e),{weekday:t}))}function zn(e){const{hass:t,state:i,runs:n}=e,s=function(e){const t=Array.from({length:7},()=>new Array(12).fill(0));for(const i of e){const e=new Date(1e3*i.start);t[(e.getDay()+6)%7][Math.floor(e.getHours()/2)]+=1}return t}(n),a=Math.max(...s.flat()),r=kn(t,"short"),o=kn(t,"long"),l=i.cell,c=e=>yi(t,"ins_slot",{from:2*e,to:2*(e+1)}),d=e=>yi(t,1===e?"ins_starts_one":"ins_starts",{count:e}),h=l?`${o[l[0]]}, ${c(l[1])}: ${d(s[l[0]][l[1]])}`:void 0,u=n.length?new Date(1e3*n[0].start).toLocaleDateString(un(t)):"",p=(e,t)=>e.map((e,n)=>{const s=!!l&&l[0]===t&&l[1]===n,r=()=>i.set({cell:s?void 0:[t,n]});return U`<rect class="cell lv${function(e,t){return e<=0||t<=0?0:Math.min(4,Math.max(1,Math.ceil(e/t*4)))}(e,a)} ${s?"sel":""}" data-cell=${`${t}-${n}`}
        x=${30+24*n+1} y=${14+22*t+1} width=${22} height=${20} rx="3"
        tabindex="0" role="button" aria-pressed=${s} aria-label=${`${o[t]}, ${c(n)}: ${d(e)}`}
        @click=${r} @keydown=${yn(r)}>
        <title>${o[t]}, ${c(n)}: ${d(e)}</title>
      </rect>`}),m=n.length?B`<p class="group-note">${yi(t,"ins_when_note",{runs:_n(t,n.length),date:u})}</p>
        <figure class="heat">
          <svg viewBox="0 0 ${320} ${168}" role="img" aria-label=${yi(t,"ins_when")}>
            ${[0,3,6,9].map(e=>U`<text class="xlabel" x=${30+24*e+1} y=${10}>${2*e}</text>`)}
            ${s.map((e,t)=>U`<text class="axis" x=${24} y=${14+22*t+11}>${r[t]}</text>${p(e,t)}`)}
          </svg>
        </figure>
        <div class="chart-foot">
          ${h?B`<span class="chart-detail">${h}</span>`:B`<span>${yi(t,"ins_hint_cell")}</span>`}
          <span class="legend heat-legend">
            ${yi(t,"ins_less")} ${[0,1,2,3,4].map(e=>B`<i class="lv lv${e}"></i>`)} ${yi(t,"ins_more")}
          </span>
        </div>`:B`<p class="group-note">${yi(t,"ins_when_empty")}</p>`;return B`<section class="group insights" data-group="uhrzeit">
    <h2><ha-icon icon="mdi:calendar-clock"></ha-icon>${yi(t,"ins_when")}</h2>
    ${m}
  </section>`}const Sn=r`
  .insights .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 4px 0 10px;
  }
  .insights .filters .segmented {
    justify-content: flex-start;
  }
  .insights .chart {
    margin: 0;
  }
  .chart.periods .bar.current path {
    opacity: 0.45;
  }
  .chart.periods .bar.dim path {
    opacity: 0.3;
  }
  .chart.periods .bar.current.dim path {
    opacity: 0.18;
  }
  .chart .xlabel,
  .heat .xlabel {
    text-anchor: middle;
    font-size: 9px;
    fill: var(--secondary-text-color);
  }
  .heat .xlabel {
    text-anchor: start;
  }
  .chart .avg line {
    stroke: var(--secondary-text-color);
    stroke-width: 1.5;
    stroke-dasharray: 6 4;
  }
  .chart .avg text {
    text-anchor: end;
    font-size: 9px;
    font-weight: 600;
    fill: var(--secondary-text-color);
  }
  .swatch.current {
    width: 12px;
    height: 12px;
    border-radius: 3px;
    background: color-mix(in srgb, var(--mvc-accent) 45%, transparent);
  }
  .ins-foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin: 8px 0 4px;
  }
  .ins-foot .source {
    flex: 1 1 200px;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  button.pill.small {
    min-height: 32px;
    padding: 0 12px;
    font-size: 0.85rem;
  }
  .pill.small ha-icon {
    --mdc-icon-size: 18px;
  }
  .ins-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
    font-variant-numeric: tabular-nums;
  }
  .ins-table th,
  .ins-table td {
    padding: 6px 4px;
    text-align: right;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
  }
  .ins-table th:first-child,
  .ins-table td:first-child {
    text-align: left;
  }
  .ins-table td {
    white-space: nowrap;
  }
  .ins-table th {
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .ins-table tr.current td {
    color: var(--secondary-text-color);
  }
  .compare {
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
  }
  .compare h3 {
    margin: 0 0 4px;
    font-size: 0.95rem;
    font-weight: 600;
  }
  .meters {
    display: flex;
    flex-direction: column;
    margin-bottom: 6px;
  }
  .ins-meter {
    padding: 8px 0;
  }
  .meters .ins-meter + .ins-meter {
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
  }
  .ins-meter-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
  }
  .ins-meter-name {
    font-weight: 500;
  }
  .ins-meter-value {
    font-weight: 600;
    white-space: nowrap;
  }
  .ins-meter-track {
    height: 8px;
    margin: 5px 0 4px;
    border-radius: 4px;
    background: var(--mvc-surface);
    overflow: hidden;
  }
  .ins-meter-fill {
    height: 100%;
    border-radius: 4px;
    background: var(--mvc-accent);
  }
  .compare .ins-meter:not(.mine) .ins-meter-fill {
    background: color-mix(in srgb, var(--secondary-text-color) 55%, transparent);
  }
  .ins-meter-sub {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  .ins-meter-sub.stale {
    color: var(--warning-color, #ffa000);
  }
  .ins-meter-sub ha-icon {
    --mdc-icon-size: 16px;
  }
  .heat {
    margin: 0;
  }
  .heat svg {
    width: 100%;
    height: auto;
    display: block;
  }
  .heat .axis {
    text-anchor: end;
    dominant-baseline: central;
    font-size: 9px;
    fill: var(--secondary-text-color);
  }
  .heat .cell {
    cursor: pointer;
  }
  .heat .cell.sel {
    stroke: var(--primary-text-color);
    stroke-width: 1.5;
  }
  .chart .hit:focus,
  .heat .cell:focus {
    outline: none;
  }
  .chart .hit:focus-visible,
  .heat .cell:focus-visible {
    stroke: var(--primary-text-color);
    stroke-width: 1.5;
  }
  .lv0 {
    fill: var(--mvc-surface);
    background: var(--mvc-surface);
  }
  .lv1 {
    fill: color-mix(in srgb, var(--mvc-accent) 25%, var(--mvp-card, transparent));
    background: color-mix(in srgb, var(--mvc-accent) 25%, var(--mvp-card, transparent));
  }
  .lv2 {
    fill: color-mix(in srgb, var(--mvc-accent) 45%, var(--mvp-card, transparent));
    background: color-mix(in srgb, var(--mvc-accent) 45%, var(--mvp-card, transparent));
  }
  .lv3 {
    fill: color-mix(in srgb, var(--mvc-accent) 70%, var(--mvp-card, transparent));
    background: color-mix(in srgb, var(--mvc-accent) 70%, var(--mvp-card, transparent));
  }
  .lv4 {
    fill: var(--mvc-accent);
    background: var(--mvc-accent);
  }
  .heat-legend i.lv {
    display: inline-block;
    width: 11px;
    height: 11px;
    border-radius: 3px;
  }
`;function Mn(e){const t=e.customId?e.hass.states[e.customId]:void 0;if(!t)return q;const i="on"===t.state,n="unavailable"===t.state;return B`<div class="row" data-entity=${e.customId}>
    <div class="label">
      <div class="name">${yi(e.hass,"rooms_custom")}</div>
      <div class="help">${yi(e.hass,"rooms_custom_help")}</div>
    </div>
    <div class="control">
      <button
        class="switch ${i?"on":""}"
        role="switch"
        aria-checked=${i}
        aria-label=${yi(e.hass,"rooms_custom")}
        ?disabled=${n}
        @click=${()=>e.toggleCustom(!i)}
      >
        <span></span>
      </button>
    </div>
  </div>`}function An(e,t,i,n,s){const a=e.open===t.id;return B`<div class="room ${a?"open":""}" data-room=${t.id}>
    <div class="room-head">
      <span class="order-badge">${t.reihenfolge??"–"}</span>
      <button
        class="room-main"
        aria-expanded=${a}
        aria-label=${yi(e.hass,"room_edit",{room:Se(e.hass,t.name)})}
        @click=${()=>e.openRoom(a?void 0:t.id)}
      >
        <span class="name">${Se(e.hass,t.name)}</span>
        <span class="help">${function(e,t){const i=[];return null!==t.art&&t.art>=0&&t.art<=2&&i.push(zi(e,"art",t.art)),null!==t.saugkraft&&t.saugkraft>=0&&t.saugkraft<=3&&1!==t.art&&i.push(zi(e,"saugkraft",t.saugkraft)),ki(t)&&(null!==t.wasser&&t.wasser>=1&&t.wasser<=3?i.push(zi(e,"wasser",t.wasser)):null!==t.wasser_roh&&i.push(yi(e,"room_wasser_roh",{value:t.wasser_roh}))),null!==t.durchgaenge&&i.push(zi(e,"durchgaenge",t.durchgaenge)),i.join(" · ")}(e.hass,t)}</span>
      </button>
      <button
        class="icon-btn"
        data-move="up"
        aria-label=${yi(e.hass,"room_up")}
        title=${yi(e.hass,"room_up")}
        ?disabled=${0===i||e.busy}
        @click=${()=>e.move(t.id,-1)}
      >
        <ha-icon icon="mdi:chevron-up"></ha-icon>
      </button>
      <button
        class="icon-btn"
        data-move="down"
        aria-label=${yi(e.hass,"room_down")}
        title=${yi(e.hass,"room_down")}
        ?disabled=${i===n-1||e.busy}
        @click=${()=>e.move(t.id,1)}
      >
        <ha-icon icon="mdi:chevron-down"></ha-icon>
      </button>
    </div>
    ${a?function(e,t,i){const n=wi.filter(([e])=>"wasser"!==e||ki(t)).filter(([e])=>"saugkraft"!==e||1!==t.art);return B`<div class="room-edit">
    ${n.map(([n,s])=>B`<div class="room-field" data-key=${n}>
        <span class="room-field-name">${yi(e.hass,`room_${n}`)}</span>
        <div class="segmented">
          ${s.map(s=>{const a=t[n]===s;return B`<button
              class=${a?"on":""}
              aria-pressed=${a}
              ?disabled=${!i||e.busy}
              @click=${()=>a?void 0:e.setValue(t.id,n,s)}
            >
              ${zi(e.hass,n,s,!0)}
            </button>`})}
        </div>
      </div>`)}
  </div>`}(e,t,s):q}
  </div>`}function Rn(e){const t=e.reply,i=B`<h2><ha-icon icon="mdi:floor-plan"></ha-icon>${yi(e.hass,"rooms")}</h2>`;if(!t)return B`<section class="group rooms" data-group="raeume">
      ${i}${Mn(e)}
      <p class="group-note">${yi(e.hass,"rooms_loading")}</p>
    </section>`;if(!t.verfuegbar)return B`<section class="group rooms" data-group="raeume">
      ${i}${Mn(e)}
      <p class="group-note">${function(e,t){switch(t.grund){case"anderer_roboter":return yi(e,"rooms_other",{robot:t.roboter??"–"});case"keine_verbindung":return yi(e,"rooms_no_addon");case"keine_karte":return yi(e,"rooms_no_map");case"unklar":return yi(e,"rooms_unclear");default:return yi(e,"rooms_unknown")}}(e.hass,t)}</p>
    </section>`;const n=xi(t.raeume??[]),s=!1!==t.raumweise;return B`<section class="group rooms" data-group="raeume">
    ${i}${Mn(e)}
    ${s?q:B`<p class="group-note">${yi(e.hass,"rooms_off_note")}</p>`}
    ${e.error?B`<p class="help warn" role="alert">${e.error}</p>`:q}
    ${t.ausstehend?.length?B`<p class="help pending">${yi(e.hass,"rooms_pending")}</p>`:q}
    <div class="room-list">${n.map((t,i)=>An(e,t,i,n.length,s))}</div>
    <div class="rooms-foot">
      <p class="group-note">${yi(e.hass,"rooms_order_note")}</p>
      <button class="pill" data-action="order-reset" ?disabled=${e.busy} @click=${()=>e.resetOrder()}>
        <ha-icon icon="mdi:sort-numeric-ascending"></ha-icon>${yi(e.hass,"rooms_order_reset")}
      </button>
    </div>
  </section>`}const Dn=r`
  .room-list {
    display: flex;
    flex-direction: column;
  }
  .room {
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }
  .room-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 0;
  }
  .order-badge {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--mvp-accent) 15%, var(--mvp-card));
    color: var(--ds-gold-text, var(--mvp-accent));
    font-weight: 600;
    font-size: 0.85rem;
    font-variant-numeric: tabular-nums;
  }
  .room-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
    padding: 4px 0;
  }
  .room-main .help {
    margin-top: 1px;
  }
  .icon-btn {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    color: var(--secondary-text-color);
  }
  .icon-btn:not([disabled]):hover {
    background: var(--mvp-fill);
  }
  .icon-btn[disabled] {
    opacity: 0.3;
  }
  .room.open .room-head .name {
    color: var(--ds-gold-text, var(--mvp-accent));
  }
  .room-edit {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 2px 0 14px 34px;
  }
  .room-field {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  .room-field-name {
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }
  .room-field .segmented {
    justify-content: flex-start;
  }
  .room-field .segmented button[disabled] {
    opacity: 0.6;
  }
  .help.pending {
    color: var(--ds-gold-text, var(--mvp-accent));
  }
  .rooms-foot {
    border-top: 1px solid var(--divider-color, #e0e0e0);
    padding-top: 4px;
  }
  .rooms-foot .pill {
    margin: 4px 0 8px;
  }
`;function Tn(e,t,i=!0){const n=new Date(1e3*t),s="de"===ke(e)?"de-DE":"en-GB",a=n.toLocaleDateString(s,{weekday:"short",day:"2-digit",month:"2-digit"});return i?`${a}, ${n.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"})}`:a}function En(e,t,i){return B`<div class="tile" data-stat=${i}>
    <span class="tile-value">${t}</span>
    <span class="tile-label">${e}</span>
  </div>`}const Cn=new Set(["default_mode","customized_cleaning"]);function Wn(e,t){const i=[t.status,t.method&&!Cn.has(t.method)?t.method:void 0].filter(e=>Boolean(e)).map(t=>function(e,t){return $e[ke(e)][t]??Ae(t)}(e,t));return[`${t.area} m²`,cn(t.minutes),...i].join(" · ")}function On(e,t){const i=t.ids.cleaning_history,n=function(e){const t=e.filter(e=>!1!==e.completed);if(!t.length)return{count:0};const i=e=>t.reduce((t,i)=>t+e(i),0);return{area:Math.round(i(e=>e.area)/t.length),minutes:Math.round(i(e=>e.minutes)/t.length),count:t.length}}(ln(i?e.states[i]?.attributes:void 0)),s=Xe(e,t.ids.cleaning_count),a=Xe(e,t.ids.total_cleaned_area),r=Xe(e,t.ids.total_cleaning_time),o=Qe(e,t.ids.first_cleaning_date),l=o&&!Number.isNaN(Date.parse(o))?Date.parse(o)/1e3:void 0,c="de"===ke(e)?"de-DE":"en-GB";return B`<div class="stats">
    <div class="tiles">
      ${void 0!==s?En(Me(e,"stat_count"),s.toLocaleString(c),"count"):q}
      ${void 0!==a?En(Me(e,"stat_area"),`${a.toLocaleString(c)} m²`,"area"):q}
      ${void 0!==r?En(Me(e,"stat_time"),cn(r),"time"):q}
      ${void 0!==l?En(Me(e,"stat_since"),new Date(1e3*l).toLocaleDateString(c),"since"):q}
      ${void 0!==n.area?En(Me(e,"avg_area"),`${n.area} m²`,"avg_area"):q}
      ${void 0!==n.minutes?En(Me(e,"avg_time"),cn(n.minutes),"avg_time"):q}
    </div>
    ${n.count?B`<div class="small-note">${Me(e,"avg_note",{count:n.count})}</div>`:q}
  </div>`}function Fn(e){const{hass:t,robot:i}=e,n=i.ids.cleaning_history,s=ln(n?t.states[n]?.attributes:void 0);if(!s.length)return B`<div class="small-note">${Me(t,"no_history")}</div>`;const a=void 0!==e.selectedRun?s[e.selectedRun]:void 0;return B`<div class="stats">
    ${function(e,t){const{hass:i}=e,n=320,s=150,a=30,r=12,o=116,l=dn(Math.max(...t.map(e=>e.area))),c=286/t.length,d=Math.min(18,Math.max(4,c-2)),h=e=>128-e/l*o,u=e.selectedRun;return B`<figure class="chart">
    <figcaption>${Me(i,"chart_title",{count:t.length})}</figcaption>
    <svg viewBox="0 0 ${n} ${s}" role="img" aria-label=${Me(i,"chart_title",{count:t.length})}>
      <defs>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" class="hatch-bg"></rect>
          <line x1="0" y1="0" x2="0" y2="5" class="hatch-line"></line>
        </pattern>
      </defs>
      ${[0,l/2,l].map(e=>U`<line class="grid" x1=${a} x2=${316} y1=${h(e)} y2=${h(e)}></line>
          <text class="axis" x=${24} y=${h(e)}>${e.toLocaleString("de-DE")}</text>`)}
      ${t.map((t,n)=>{const s=a+n*c+(c-d)/2,h=Math.max(1,t.area/l*o),p=128-h,m=Math.min(4,d/2,h),_=`M ${s} 128 V ${p+m} Q ${s} ${p} ${s+m} ${p} H ${s+d-m} Q ${s+d} ${p} ${s+d} ${p+m} V 128 Z`,g=void 0!==u&&u!==n;return U`<g class="bar ${!1===t.completed?"aborted":""} ${g?"dim":""}" data-run=${n}>
      <path d=${_}></path>
      ${u===n?U`<text class="value" x=${s+d/2} y=${p-4}>${t.area}</text>`:q}
      <rect class="hit" x=${a+n*c} y=${r} width=${c} height=${138}
        @click=${()=>e.selectRun(u===n?void 0:n)}>
        <title>${Tn(i,t.start)}: ${Wn(i,t)}</title>
      </rect>
    </g>`})}
      <text class="axis date" x=${a} y=${144}>${Tn(i,t[0].start,!1)}</text>
      <text class="axis date end" x=${316} y=${144}>${Tn(i,t[t.length-1].start,!1)}</text>
    </svg>
    <div class="chart-foot">
      ${void 0!==u&&t[u]?B`<span class="chart-detail"><b>${Tn(i,t[u].start)}</b> · ${Wn(i,t[u])}</span>`:B`<span>${Me(i,"chart_hint")}</span>`}
      ${t.some(e=>!1===e.completed)?B`<span class="legend"><i class="swatch aborted"></i>${Me(i,"aborted_legend")}</span>`:q}
    </div>
  </figure>`}(e,s)}
    ${a&&e.kinds?B`<figure class="run-track">
          <figcaption>${Me(t,"track_title")} · ${Tn(t,a.start)}</figcaption>
          <mova-run-map .hass=${t} vacuum=${i.vacuum} .start=${a.start}></mova-run-map>
        </figure>`:q}
    <div class="runs">
      ${[...s].reverse().map(i=>{const n=s.indexOf(i),a=function(e,t){return t?Me(e,`done_${t}`):void 0}(t,e.kinds?.[String(Math.round(i.start))]);return B`<button
          class="run ${e.selectedRun===n?"on":""}"
          @click=${()=>e.selectRun(e.selectedRun===n?void 0:n)}
        >
          <ha-icon
            class=${!1===i.completed?"warn":"ok"}
            icon=${!1===i.completed?"mdi:alert-circle-outline":"mdi:check-circle-outline"}
            title=${Me(t,!1===i.completed?"aborted":"finished")}
          ></ha-icon>
          <span class="run-main">
            <span class="run-when">${Tn(t,i.start)}${a?` · ${a}`:q}</span>
            <span class="run-what">
              ${Wn(t,i)}${!1===i.completed?` · ${Me(t,"aborted")}`:""}
              ${i.blocked?B` · ${1===i.blocked?Me(t,"blocked_one"):Me(t,"blocked_many",{count:i.blocked})}`:q}
            </span>
          </span>
        </button>`})}
    </div>
  </div>`}const Ln=r`
  .stats {
    display: flex;
    flex-direction: column;
    gap: 12px;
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
  .chart,
  .run-track {
    margin: 0;
  }
  .run-track figcaption {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.85rem;
    font-weight: 500;
    margin-bottom: 6px;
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
  h3 {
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
`,Pn="1.8.1",Nn=[["steuerung","mdi:robot-vacuum","tab_control"],["karte","mdi:floor-plan","tab_map"],["pflege","mdi:wrench-outline","tab_care"],["einstellungen","mdi:tune-variant","tab_settings"],["statistik","mdi:chart-bar","tab_stats"]],jn="mova-vacuum-panel",Hn=/^\d{1,2}:\d{2}(:\d{2})?$/;function Vn(e){return"de"===ke(e)?"de-DE":"en-GB"}class Kn extends ce{constructor(){super(...arguments),this.narrow=!1,this._tab="steuerung",this._draft={},this._roomsBusy=!1,this._archiveKey="",this._roomsKey="",this._roomsPolls=0,this._insights=new hn(this),this._onLocation=()=>this._readLocation()}connectedCallback(){super.connectedCallback(),this._readLocation(),window.addEventListener("location-changed",this._onLocation),window.addEventListener("popstate",this._onLocation)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("location-changed",this._onLocation),window.removeEventListener("popstate",this._onLocation),clearTimeout(this._archiveTimer),clearTimeout(this._confirmTimer),clearTimeout(this._roomsTimer),this._roomsKey=""}_readLocation(){if(location.pathname!==dt&&!location.pathname.startsWith(`${dt}/`))return;const e=new URLSearchParams(location.search);let t={};try{t=JSON.parse(localStorage.getItem(jn)??"{}")}catch{t={}}const i="teile"===(n=e.get("tab")??t.tab)?"pflege":ht.find(e=>e===n);var n;i&&(this._tab=i);const s=e.get("sauger")??t.sauger;s&&(this._vacuum=s)}_choose(e,t){const i=this.renderRoot.querySelector("mova-map-editor");!i||e===this._vacuum&&t===this._tab?this._go(e,t):i.leave(()=>this._go(e,t))}_go(e,t){e!==this._vacuum&&(this._roomOpen=void 0,this._insights.selected=void 0,this._insights.cell=void 0),this._roomsError=void 0,this._vacuum=e,this._tab=t,this._confirm=void 0,this._selectedRun=void 0;try{localStorage.setItem(jn,JSON.stringify({sauger:e,tab:t}))}catch{}history.replaceState(history.state,"",ut(e,t))}_current(e){const t=He(e);return{robots:t,robot:t.find(e=>e.vacuum===this._vacuum)??t[0]}}willUpdate(e){if(this.hass&&e.has("hass")&&this.toggleAttribute("hell",!1===this.hass.themes?.darkMode),!this.hass||!(e.has("hass")||e.has("_vacuum")||e.has("_tab")))return;const{robot:t}=this._current(this.hass);if(!t)return;const i=this.hass,n={vacuum:t.vacuum,prefix:Le(t.vacuum)},s=Pe(i,n,"sensor","cleaning_history");if("statistik"===this._tab&&this._insights.watch(i,this._insightRobots(i),s?i.states[s]?.last_updated??"":""),!t.configured)return;this._watchRooms(i,t.vacuum,n);const a=[t.vacuum,s?i.states[s]?.last_updated:"",...et.map(([,e])=>Qe(i,Pe(i,n,"sensor",e))??"")].join("|");if(a===this._archiveKey)return;const r=this._archiveFor!==t.vacuum;this._archiveKey=a,clearTimeout(this._archiveTimer),this._archiveTimer=window.setTimeout(()=>{this._loadArchive(t.vacuum)},r?0:3e3)}async _loadArchive(e){if(this.hass?.callWS)try{const t=await this.hass.callWS({type:`${Wt}/archiv`,sauger:e});if(this._current(this.hass).robot?.vacuum!==e)return;this._archive=t,this._archiveFor=e}catch{this._archiveFor===e&&(this._archive=void 0)}}_archiveOf(e){return this._archiveFor===e?this._archive:void 0}_watchRooms(e,t,i){if("einstellungen"!==this._tab)return void(this._roomsKey="");const n=Qe(e,Pe(e,i,"switch","customized_cleaning"))??"",s=`${t}|${n}`;if(s===this._roomsKey)return;const a=this._roomsFor!==t||!this._roomsKey;this._roomsKey=s,clearTimeout(this._roomsTimer),this._roomsPolls=0,this._roomsTimer=window.setTimeout(()=>{this._loadRooms(t)},a?0:1500)}async _loadRooms(e){if(this.hass?.callWS)try{const t=await this.hass.callWS({type:`${Wt}/raeume`,sauger:e});if(this._current(this.hass).robot?.vacuum!==e)return;this._setRooms(e,t)}catch{this._setRooms(e,{verfuegbar:!1,grund:"keine_verbindung"})}}_setRooms(e,t){this._rooms=t,this._roomsFor=e,clearTimeout(this._roomsTimer),t.ausstehend?.length?this._roomsPolls<15&&(this._roomsPolls+=1,this._roomsTimer=window.setTimeout(()=>{this._loadRooms(e)},4e3)):this._roomsPolls=0}_roomsOf(e){return this._roomsFor===e?this._rooms:void 0}async _roomsChange(e,t,i){if(!this.hass?.callWS||this._roomsBusy)return;const n=this._rooms;i&&(this._rooms=i),this._roomsBusy=!0,this._roomsError=void 0;try{const i=await this.hass.callWS({...t,sauger:e});this._roomsPolls=0,this._setRooms(e,i)}catch(e){const t=e;this._rooms=n,this._roomsError=Si(this.hass,t?.code,t?.message??String(e))}finally{this._roomsBusy=!1}}_roomsSection(e,t){const i=t.vacuum,n=Pe(e,{vacuum:i,prefix:Le(i)},"switch","customized_cleaning");return Rn({hass:e,reply:this._roomsOf(i),customId:n,open:this._roomOpen,busy:this._roomsBusy,error:this._roomsError,toggleCustom:e=>{n&&this._call("switch",e?"turn_on":"turn_off",{entity_id:n})},openRoom:e=>this._roomOpen=e,setValue:(e,t,n)=>{const s=this._roomsOf(i);s&&this._roomsChange(i,{type:`${Wt}/raum_einstellen`,raum:e,[t]:n},function(e,t,i,n){return{...e,raeume:(e.raeume??[]).map(e=>e.id===t?{...e,[i]:n}:e)}}(s,e,t,n))},move:(e,t)=>{const n=this._roomsOf(i),s=n?function(e,t,i){const n=xi(e).map(e=>e.id),s=n.indexOf(t),a=s+i;if(!(s<0||a<0||a>=n.length))return[n[s],n[a]]=[n[a],n[s]],n}(n.raeume??[],e,t):void 0;n&&s&&this._roomsChange(i,{type:`${Wt}/reihenfolge`,raeume:s},function(e,t){return{...e,reihenfolge:[...t],raeume:(e.raeume??[]).map(e=>({...e,reihenfolge:t.includes(e.id)?t.indexOf(e.id)+1:null}))}}(n,s))},resetOrder:()=>{this._roomsChange(i,{type:`${Wt}/reihenfolge`,zuruecksetzen:!0})}})}async _call(e,t,i){try{await this.hass.callService(e,t,i)}catch(e){const t=e?.message??String(e);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:yi(this.hass,"failed",{error:t})},bubbles:!0,composed:!0}))}}_toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){const e=this.hass;if(!e)return q;const{robots:t,robot:i}=this._current(e),n=this.narrow||"always_hidden"===e.dockedSidebar;return B`
      <div class="toolbar">
        ${n?B`<button class="icon" aria-label=${yi(e,"menu")} title=${yi(e,"menu")} @click=${this._toggleMenu}>
              <ha-icon icon="mdi:menu"></ha-icon>
            </button>`:q}
        <div class="main-title">MOVA Cockpit</div>
      </div>
      <div class="content">
        ${i?B`${t.length>1?this._robotChips(e,t,i):q}
              <div class="tabs" role="tablist">
                ${Nn.map(([t,n,s])=>B`<button
                    role="tab"
                    data-tab=${t}
                    aria-selected=${this._tab===t}
                    class=${this._tab===t?"on":""}
                    @click=${()=>this._choose(i.vacuum,t)}
                  >
                    <ha-icon icon=${n}></ha-icon><span>${yi(e,s)}</span>
                  </button>`)}
              </div>
              ${i.configured?q:B`<div class="note"><ha-icon icon="mdi:information-outline"></ha-icon>${yi(e,"not_configured")}</div>`}
              ${"steuerung"===this._tab?this._controlTab(e,i):q}
              ${"karte"===this._tab?B`<mova-map-editor
                    .hass=${e}
                    .vacuum=${i.vacuum}
                    ?narrow=${this.narrow}
                    @raeume-einstellen=${()=>this._choose(i.vacuum,"einstellungen")}
                  ></mova-map-editor>`:q}
              ${"pflege"===this._tab?this._partsTab(e,i):q}
              ${"einstellungen"===this._tab?this._settingsTab(e,i):q}
              ${"statistik"===this._tab?this._statsTab(e,i):q}`:B`<div class="empty"><ha-icon icon="mdi:robot-vacuum-off"></ha-icon><p>${yi(e,"no_robot")}</p></div>`}
        ${"karte"===this._tab?q:B`<div class="version">MOVA Cockpit ${Pn}</div>`}
      </div>
    `}_robotChips(e,t,i){return B`<div class="robots">
      ${t.map(t=>{const n=Qe(e,t.vacuum);return B`<button
          class="robot ${t.vacuum===i.vacuum?"on":""}"
          data-vacuum=${t.vacuum}
          aria-pressed=${t.vacuum===i.vacuum}
          @click=${()=>this._choose(t.vacuum,this._tab)}
        >
          <span class="robot-pic">${Ye(at(e,t.vacuum),t.name,rt(n))}</span>
          <span class="robot-name">${t.name}</span>
          ${"cleaning"===n||"returning"===n?B`<span class="dot active"></span>`:q}
        </button>`})}
    </div>`}_controlTab(e,t){return B`<div class="surface steuerung">
      <mova-control .hass=${e} .vacuum=${t.vacuum} mode="seite"></mova-control>
    </div>`}_partsTab(e,t){const i={vacuum:t.vacuum,prefix:Le(t.vacuum)},n=this._archiveOf(t.vacuum),s=Pe(e,i,"sensor","cleaning_history"),a=ln(s?e.states[s]?.attributes:void 0),r=Date.now()/1e3,o=function(e,t,i=30){if(!e.length)return;const n=Math.min(...e.map(e=>e.start)),s=Math.max(t-i*ji,n),a=(t-s)/ji,r=e.filter(e=>e.start>=s&&e.start<=t);return a<3||r.length<2?void 0:{perDay:r.reduce((e,t)=>e+t.minutes,0)/a,count:r.length,days:Math.round(a)}}(function(e,t){const i=new Map;for(const e of t)i.set(Math.round(e.start),e.minutes);for(const t of e)i.set(Math.round(t.start),t.minuten??0);return[...i.entries()].map(([e,t])=>({start:e,minutes:t})).sort((e,t)=>e.start-t.start)}(n?.laeufe??[],a),r),l=function(e,t,i,n,s){const a=[];for(const[r,o,l,c]of et){const d=Pe(e,t,"sensor",o);if(!d)continue;const h=Xe(e,d),u=l?Xe(e,Pe(e,t,"sensor",l)):void 0,p=Pi[r]??{care:"replace",view:"unten"},m=n[r]??[];a.push({part:r,...p,percent:h,hours:u,level:tt(h),reset:Pe(e,t,"button",c),due:void 0!==h&&h<=0?void 0:Hi(u,i,s),last:m.length?new Date(m[m.length-1]):void 0})}const r={due:0,soon:1,ok:2};return a.sort((e,t)=>r[e.level]-r[t.level]||(e.percent??100)-(t.percent??100))}(e,i,o?.perDay,n?.wechsel??{},r),c=l.filter(e=>"due"===e.level).length,d=l.filter(e=>"soon"===e.level).length,h=Ni.filter(([t])=>Pe(e,i,"sensor",t));return B`
      <div class="summary">
        ${c?B`<span class="badge due">${yi(e,"summary_due",{count:c})}</span>`:q}
        ${d?B`<span class="badge soon">${yi(e,"summary_soon",{count:d})}</span>`:q}
        ${c||d||!l.length?q:B`<span class="badge ok">${yi(e,"summary_ok")}</span>`}
        <span class="basis">
          ${o?yi(e,"estimate",{count:o.count,days:o.days,minutes:Math.round(o.perDay)}):yi(e,"estimate_missing")}
        </span>
      </div>
      ${h.length?B`<h2 class="section">${yi(e,"station")}</h2>
            <div class="station-grid">
              ${h.map(([t,n])=>{const s=function(e,t,i){return Qe(e,Pe(e,t,"sensor",i))}(e,i,t),a=Me(e,t);return B`<div class="station-item ${st(s)?"warn":""}" data-sensor=${t}>
                  <div class="pic small">${Ii(n,a)}</div>
                  <div>
                    <div class="station-name">${a}</div>
                    <div class="station-value">${void 0===s?"–":xe(e,s)}</div>
                  </div>
                </div>`})}
            </div>`:q}
      ${this._stationActions(e,i)}
      <h2 class="section">${yi(e,"parts")}</h2>
      <div class="parts-grid">${l.map(t=>this._partCard(e,t))}</div>
      <div class="foot">
        ${l.some(e=>!e.reset)?B`<p>${yi(e,"reset_missing")}</p>`:q}
        <p>${yi(e,"tips_note")}</p>
      </div>
    `}_stationActions(e,t){const i=[["self_clean","mdi:water-sync","wash"],["manual_drying","mdi:weather-windy","dry"],["start_auto_empty","mdi:delete-restore","empty"],["base_station_cleaning","mdi:spray","clean_washboard"]].map(([i,n,s])=>[Pe(e,t,"button",i),n,s]).filter(([e])=>e),n=Qe(e,Pe(e,t,"sensor","self_wash_base_status")),s=Xe(e,Pe(e,t,"sensor","drying_left")),a=Xe(e,Pe(e,t,"sensor","drying_progress"));return i.length||n?B`<div class="station-actions">
      ${n?B`<div class="station-base">
            <span>${Me(e,"self_wash_base_status")}: <b>${xe(e,n)}</b></span>
            ${"drying"===n&&void 0!==s?B`<span>${Me(e,"drying_now",{minutes:s})}</span>
                  <div class="meter"><div style="width: ${Math.min(100,a??0)}%"></div></div>`:q}
          </div>`:q}
      <div class="pills" aria-label=${yi(e,"station_actions")}>
        ${i.map(([t,i,n])=>B`<button
            class="pill"
            data-button=${t}
            ?disabled=${"unavailable"===e.states[t]?.state}
            @click=${()=>this._call("button","press",{entity_id:t})}
          >
            <ha-icon icon=${i}></ha-icon>${Me(e,n)}
          </button>`)}
      </div>
    </div>`:q}_partCard(e,t){const i=function(e,t){return ye[ke(e)][t]??Ae(t)}(e,t.part),n=Vn(e),s=Math.min(100,Math.max(0,t.percent??0)),a=this._confirm===t.part,r=e=>e.toLocaleDateString(n,{day:"numeric",month:"short",year:e.getFullYear()!==(new Date).getFullYear()?"numeric":void 0});return B`<article class="part ${t.level}" data-part=${t.part}>
      <div class="pic-col">
        <div class="pic">${Ii(t.part,i)}</div>
        <span class="care ${t.care}">${function(e,t){return yi(e,`care_${t}`)}(e,t.care)}</span>
      </div>
      <div class="part-info">
        <h3>${i}</h3>
        <div class="part-value">
          <span class="percent">${void 0===t.percent?"–":`${t.percent} %`}</span>
          ${"ok"!==t.level?B`<span class="tag">${yi(e,t.level)}</span>`:q}
          ${void 0!==t.hours?B`<span class="hours">${yi(e,"hours_left",{hours:t.hours})}</span>`:q}
        </div>
        <div class="meter"><div style="width: ${s}%"></div></div>
        ${"due"!==t.level&&t.due?B`<div class="meta"><ha-icon icon="mdi:calendar-clock"></ha-icon>${yi(e,"due_at",{date:r(t.due)})}</div>`:q}
        ${t.last?B`<div class="meta"><ha-icon icon="mdi:history"></ha-icon>${function(e,t,i){return yi(e,`last_${t}`,{date:i})}(e,t.care,r(t.last))}</div>`:q}
        <p class="tip">${function(e,t){return $i[ke(e)][t]??""}(e,t.part)}</p>
        ${t.reset?B`<button
              class="reset ${a?"confirm":""}"
              @click=${()=>{clearTimeout(this._confirmTimer),a?(this._confirm=void 0,this._call("button","press",{entity_id:t.reset})):(this._confirm=t.part,this._confirmTimer=window.setTimeout(()=>this._confirm=void 0,5e3))}}
            >
              <ha-icon icon=${a?"mdi:check":"mdi:restore"}></ha-icon>
              ${a?yi(e,"confirm"):function(e,t){return yi(e,`done_${t}`)}(e,t.care)}
            </button>`:q}
      </div>
    </article>`}_settingsTab(e,t){const i=function(e,t){const i=t.split(".")[1]+"_",n=e.entities?.[t]?.device_id,s=new Set;if(n&&e.entities)for(const t of Object.values(e.entities))t.device_id===n&&s.add(t.entity_id);if(!s.size)for(const t of Object.keys(e.states))t.split(".")[1]?.startsWith(i)&&s.add(t);const a=Object.keys(bt),r=[];for(const t of s){const[n,s]=t.split(".");if(!xt.has(n))continue;const o=s.startsWith(i)?s.slice(i.length):a.find(e=>s.endsWith(`_${e}`))??s;if(wt.has(o))continue;const l=bt[o],c="config"===e.entities?.[t]?.entity_category;(l||c)&&r.push({entityId:t,domain:n,suffix:o,group:l?l[0]:"weitere"})}const o=e=>{const t=a.indexOf(e.suffix);return t<0?a.length:t};return r.sort((e,t)=>gt.indexOf(e.group)-gt.indexOf(t.group)||o(e)-o(t)||e.entityId.localeCompare(t.entityId))}(e,t.vacuum).filter(e=>"customized_cleaning"!==e.suffix);if(!i.length)return B`<div class="note">${yi(e,"no_settings")}</div>
        ${t.configured?B`<div class="settings-grid">${this._roomsSection(e,t)}</div>`:q}`;const n=gt.map(e=>[e,i.filter(t=>t.group===e)]).filter(([,e])=>e.length);return B`<p class="lead">${yi(e,"settings_note")}</p>
      <div class="settings-grid">
        ${t.configured?this._roomsSection(e,t):q}
        ${n.map(([t,i])=>B`<section class="group" data-group=${t}>
            <h2><ha-icon icon=${ft[t]}></ha-icon>${function(e,t){return vt[ke(e)][t]}(e,t)}</h2>
            ${this._rows(e,t,i)}
          </section>`)}
      </div>`}_rows(e,t,i){const n=new Map(i.map(e=>[e.suffix,e])),s=new Set,a=[];for(const t of i){if(s.has(t.suffix))continue;const i=/^(.*)_start$/.exec(t.suffix)?.[1],r=i?n.get(`${i}_end`):void 0;r?(s.add(r.suffix),a.push(this._periodRow(e,t,r))):a.push(this._row(e,t))}return"nicht_stoeren"===t&&a.push(B`<p class="group-note">${yi(e,"dnd_note")}</p>`),a}_row(e,t){const i=e.states[t.entityId],n=e.entities?.[t.entityId]?.name??Ae(t.suffix),{name:s,help:a}=function(e,t,i){const n=bt[t];return n?"de"===ke(e)?{name:n[1],help:n[2]}:{name:n[3],help:n[4]}:{name:i,help:""}}(e,t.suffix,n),r=!i||Je.has(i.state),o="number"===t.domain;return B`<div class="row ${o?"wide":""} ${r?"off":""}" data-entity=${t.entityId}>
      <div class="label">
        <div class="name">${s}</div>
        ${a?B`<div class="help">${a}</div>`:q}
        ${r?B`<div class="help warn">${yi(e,"unavailable")}</div>`:q}
      </div>
      <div class="control">${i?this._control(e,t,i,r,s):q}</div>
    </div>`}_periodRow(e,t,i){const n=e.states[t.entityId],s=e.states[i.entityId],a=!n||!s||Je.has(n.state)||Je.has(s.state);return B`<div class="row period ${a?"off":""}" data-entity=${t.entityId}>
      <div class="label">
        <div class="name">${yi(e,"period")}</div>
        ${a?B`<div class="help warn">${yi(e,"unavailable")}</div>`:q}
      </div>
      <div class="control times">
        ${n?this._time(t,n,a,yi(e,"from")):q}
        <span class="dash">–</span>
        ${s?this._time(i,s,a,yi(e,"to")):q}
      </div>
    </div>`}_control(e,t,i,n,s){const a=t.entityId;switch(t.domain){case"switch":{const e="on"===i.state;return B`<button
          class="switch ${e?"on":""}"
          role="switch"
          aria-checked=${e}
          aria-label=${s}
          ?disabled=${n}
          @click=${()=>this._call("switch",e?"turn_off":"turn_on",{entity_id:a})}
        >
          <span></span>
        </button>`}case"select":{const r=i.attributes.options??[],o=r.map(i=>$t(e,t.suffix,i));return r.length<=3&&o.join("").length<=16?B`<div class="segmented">
            ${r.map((e,t)=>B`<button
                class=${i.state===e?"on":""}
                aria-pressed=${i.state===e}
                ?disabled=${n}
                @click=${()=>this._call("select","select_option",{entity_id:a,option:e})}
              >
                ${o[t]}
              </button>`)}
          </div>`:B`<select
          aria-label=${s}
          ?disabled=${n}
          .value=${Li(i.state)}
          @change=${e=>this._call("select","select_option",{entity_id:a,option:e.target.value})}
        >
          ${r.map((e,t)=>B`<option value=${e} ?selected=${i.state===e}>${o[t]}</option>`)}
        </select>`}case"number":{const t=i.attributes,r=Number(t.min??0),o=Number(t.max??100),l=Number(t.step??1),c=this._draft[a]??Xe(e,a)??r,d=t.unit_of_measurement?` ${t.unit_of_measurement}`:"";return B`<div class="slider">
          <input
            type="range"
            aria-label=${s}
            min=${r}
            max=${o}
            step=${l}
            .value=${Li(String(c))}
            ?disabled=${n}
            @input=${e=>this._draft={...this._draft,[a]:Number(e.target.value)}}
            @change=${async e=>{await this._call("number","set_value",{entity_id:a,value:Number(e.target.value)});const{[a]:t,...i}=this._draft;this._draft=i}}
          />
          <span class="slider-value">${c.toLocaleString(Vn(e))}${d}</span>
        </div>`}case"text":case"time":return"time"===t.domain||Hn.test(i.state)||/_(start|end)$/.test(t.suffix)?this._time(t,i,n,s):B`<input
          type="text"
          aria-label=${s}
          .value=${Li(i.state)}
          ?disabled=${n}
          @change=${e=>this._call("text","set_value",{entity_id:a,value:e.target.value})}
        />`;default:return B`<span>${i.state}</span>`}}_time(e,t,i,n){const s=Hn.test(t.state)?t.state.padStart(5,"0").slice(0,5):"";return B`<input
      type="time"
      aria-label=${n}
      .value=${Li(s)}
      ?disabled=${i}
      @change=${t=>{const i=t.target.value;Hn.test(i)&&("time"===e.domain?this._call("time","set_value",{entity_id:e.entityId,time:`${i.slice(0,5)}:00`}):this._call("text","set_value",{entity_id:e.entityId,value:i.slice(0,5)}))}}
    />`}_insightRobots(e){return He(e).map(t=>{const i={vacuum:t.vacuum,prefix:Le(t.vacuum)};return{vacuum:t.vacuum,name:t.name,ids:Object.fromEntries(qi.map(t=>[t,Pe(e,i,"sensor",Gi[t])]))}})}_statsTab(e,t){const i=Vn(e),n=this._archiveOf(t.vacuum),s=n?.laeufe.length?new Date(1e3*n.laeufe[0].start):void 0,a=Ne(e,t.vacuum),r=a.ids.cleaning_history,o=ln(r?e.states[r]?.attributes:void 0);return B`<div class="surface stats-box">${On(e,a)}</div>
      <div class="settings-grid stats-grid">
        ${function(e){return B`${wn(e)}${xn(e)}${zn(e)}`}({hass:e,state:this._insights,robots:this._insightRobots(e),vacuum:t.vacuum,runs:en(n?.laeufe??[],o),archive:n,configured:t.configured,now:new Date})}
        <section class="group" data-group="letzte" @mova-track=${e=>{const i=String(Math.round(e.detail.start));n&&!n.wege?.some(e=>String(Math.round(e))===i)&&this._loadArchive(t.vacuum)}}>
          <h2><ha-icon icon="mdi:history"></ha-icon>${Me(e,"recent")}</h2>
          ${Fn({hass:e,robot:a,selectedRun:this._selectedRun,selectRun:e=>this._selectedRun=e,kinds:n?n.wege_art??{}:void 0})}
        </section>
        ${t.configured?B`<section class="group archive" data-group="archiv">
              <h2><ha-icon icon="mdi:archive-outline"></ha-icon>${yi(e,"archive")}</h2>
              <p>
                ${n&&s?yi(e,"archive_count",{count:n.laeufe.length.toLocaleString(i),date:s.toLocaleDateString(i)}):yi(e,"archive_empty")}
              </p>
            </section>`:q}
      </div>`}}function Bn(e,t,i,n){return B`<div class="dlg-head">
    <span class="dlg-icon"><ha-icon icon=${t}></ha-icon></span>
    <h2 id="dlg-title" tabindex="-1">${i}</h2>
    <button class="icon small" aria-label=${Me(e,"close")} title=${Me(e,"close")} @click=${n}>
      <ha-icon icon="mdi:close"></ha-icon>
    </button>
  </div>`}function Un(e,t){const i=function(e,t){const i=t.einstellungen??{},n=[];if(i.cleaning_mode&&n.push(be(e,i.cleaning_mode)),i.cleangenius&&"off"!==i.cleangenius)n.push(`${Me(e,"cleangenius")} ${be(e,i.cleangenius)}`),i.cleangenius_mode&&n.push(be(e,i.cleangenius_mode));else{if("on"===i.max_suction_power?n.push(Me(e,"max")):i.suction_level&&n.push(be(e,i.suction_level)),i.wetness_level&&"sweeping"!==i.cleaning_mode){const t=Number(i.wetness_level);n.push(`${be(e,zt(t))} (${t})`)}else i.mop_pad_humidity&&"sweeping"!==i.cleaning_mode&&n.push(be(e,i.mop_pad_humidity));i.cleaning_route&&"standard"!==i.cleaning_route&&n.push($t(e,"cleaning_route",i.cleaning_route))}return t.wiederholungen>1&&n.push(`×${t.wiederholungen}`),n.join(" · ")}(e,t);return B`<div class="job-box">
    <div class="job-target">${Ot(e,t)}</div>
    ${i?B`<div class="job-settings">${i}</div>`:q}
  </div>`}Kn.styles=[Ce,We,Ln,Sn,Dn,r`
    /* Gescrollt wird das Dokument (das Frontend gibt Panels keine feste Höhe); die Kopfzeile klebt oben. */
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
      --mvp-accent: var(--primary-color, #03a9f4);
      --mvp-card: var(--ds-surface);
      --mvp-radius: var(--ds-radius-l);
      --mvp-border: 1px solid var(--ds-line);
      --mvp-line: color-mix(in srgb, var(--primary-text-color) 45%, transparent);
      --mvp-fill: var(--ds-surface-2);
      --mvp-due: var(--error-color, #db4437);
      --mvp-soon: var(--warning-color, #ffa000);
      --mvp-ok: var(--success-color, #43a047);
      /* Für die Statistik (gemeinsam mit der Karte). */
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
    /* Home Assistant rückt das Panel um die Statusleiste des Handys ein (--oben). Der Kopf reicht bis unter sie,
       sonst schöbe er sich beim Scrollen hinter Uhr und Notch. */
    .toolbar {
      --oben: var(--safe-area-inset-top, 0px);
      position: sticky;
      top: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 8px;
      height: calc(var(--header-height, 56px) + var(--oben));
      margin-top: calc(-1 * var(--oben));
      padding: var(--oben) 12px 0;
      box-sizing: border-box;
      background: var(--ds-glass);
      -webkit-backdrop-filter: var(--ds-blur);
      backdrop-filter: var(--ds-blur);
      color: var(--ds-text);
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
      font-weight: 600;
      letter-spacing: -0.01em;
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
      min-height: 48px;
      padding: 0 18px 0 8px;
      border-radius: var(--ds-pill);
      background: var(--ds-surface);
      border: 1px solid var(--ds-line);
      transition: background 0.2s var(--ds-ease), color 0.2s;
    }
    .robot.on {
      background: var(--ds-gold);
      border-color: var(--ds-gold);
      color: var(--ds-on-gold);
    }
    .robot-pic {
      width: 36px;
      height: 28px;
      display: grid;
      place-items: center;
      flex: none;
    }
    .robot-pic svg {
      width: 100%;
      height: auto;
      display: block;
    }
    .robot-name {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    :host([narrow]) .robot {
      gap: 4px;
      padding: 0 12px 0 4px;
      font-size: 0.9rem;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: currentColor;
    }
    /* Reiter: Leiste mit goldener Pille; schmal schwebt sie als Glasleiste unten */
    .tabs {
      display: flex;
      gap: 4px;
      padding: 4px;
      margin-bottom: 16px;
      width: fit-content;
      max-width: 100%;
      box-sizing: border-box;
      border-radius: var(--ds-pill);
      background: var(--ds-surface);
      border: 1px solid var(--ds-line);
      overflow-x: auto;
      scrollbar-width: none;
    }
    .tabs button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 40px;
      padding: 0 16px;
      border-radius: var(--ds-pill);
      color: var(--ds-text-2);
      font-weight: 600;
      white-space: nowrap;
      transition: background 0.25s var(--ds-ease), color 0.2s;
    }
    .tabs button.on {
      background: var(--ds-gold);
      color: var(--ds-on-gold);
    }
    :host([narrow]) .tabs {
      position: fixed;
      z-index: 3;
      left: 12px;
      right: 12px;
      /* Den sicheren Rand unten hält die App von Home Assistant schon frei. */
      bottom: 12px;
      width: auto;
      margin: 0;
      justify-content: space-between;
      padding: 6px;
      background: var(--ds-glass);
      -webkit-backdrop-filter: var(--ds-blur);
      backdrop-filter: var(--ds-blur);
      box-shadow: var(--ds-shadow);
    }
    :host([narrow]) .tabs button {
      flex: 1 1 0;
      justify-content: center;
      min-width: 0;
      min-height: 48px;
      padding: 0 8px;
      font-size: 0.85rem;
      gap: 6px;
    }
    /* Schmal zeigt nur der gewählte Reiter seinen Namen, die anderen nur das Symbol */
    :host([narrow]) .tabs button:not(.on) span {
      display: none;
    }
    :host([narrow]) .tabs button.on {
      flex: 2.2 1 0;
    }
    :host([narrow]) .content {
      padding-bottom: 96px;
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
      color: var(--ds-gold-text, var(--mvp-accent));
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
      font-size: 1.15rem;
      font-weight: 600;
      margin: 24px 0 12px;
      color: var(--ds-text);
      letter-spacing: -0.01em;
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
      color: var(--ds-gold-text, var(--mvp-accent));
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
    .surface {
      border-radius: var(--mvp-radius);
      border: var(--mvp-border);
      background: var(--mvp-card);
      overflow: hidden;
    }
    .surface.steuerung {
      padding-bottom: 16px;
    }
    .stats-box {
      padding: 4px 16px 16px;
      margin-bottom: 16px;
    }
    .stats-box .chart {
      max-width: 640px;
    }
    .station-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 16px;
      margin: 12px 0 4px;
    }
    .station-base {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 180px;
      color: var(--secondary-text-color);
    }
    .station-base b {
      color: var(--primary-text-color);
      font-weight: 500;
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
      min-height: 40px;
      padding: 0 14px;
      border-radius: 999px;
      border: var(--mvp-border);
      background: var(--mvp-card);
      font-weight: 500;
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
  `],e([pe({attribute:!1})],Kn.prototype,"hass",void 0),e([pe({type:Boolean,reflect:!0})],Kn.prototype,"narrow",void 0),e([pe({attribute:!1})],Kn.prototype,"route",void 0),e([pe({attribute:!1})],Kn.prototype,"panel",void 0),e([me()],Kn.prototype,"_vacuum",void 0),e([me()],Kn.prototype,"_tab",void 0),e([me()],Kn.prototype,"_archive",void 0),e([me()],Kn.prototype,"_archiveFor",void 0),e([me()],Kn.prototype,"_confirm",void 0),e([me()],Kn.prototype,"_selectedRun",void 0),e([me()],Kn.prototype,"_draft",void 0),e([me()],Kn.prototype,"_rooms",void 0),e([me()],Kn.prototype,"_roomsFor",void 0),e([me()],Kn.prototype,"_roomOpen",void 0),e([me()],Kn.prototype,"_roomsBusy",void 0),e([me()],Kn.prototype,"_roomsError",void 0);const In=r`
  /* Handy: Blatt am unteren Rand; ab 600 px Breite: Karte in der Mitte. */
  dialog {
    box-sizing: border-box;
    width: 100%;
    max-width: 100%;
    max-height: 88vh;
    max-height: 88dvh;
    margin: auto 0 0;
    padding: 0;
    border: none;
    border-radius: var(--ds-radius-l, 24px) var(--ds-radius-l, 24px) 0 0;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: var(--ds-shadow, 0 8px 24px rgba(0, 0, 0, 0.35));
    overflow: auto;
    overscroll-behavior: contain;
  }
  dialog[open] {
    animation: dlg-in 0.25s var(--ds-ease, ease);
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.5);
    -webkit-backdrop-filter: blur(4px);
    backdrop-filter: blur(4px);
  }
  @keyframes dlg-in {
    from {
      transform: translateY(40px);
      opacity: 0;
    }
  }
  @media (min-width: 600px) {
    dialog {
      width: 440px;
      margin: auto;
      border-radius: var(--ds-radius-l, 24px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    dialog[open] {
      animation: none;
    }
  }
  .dlg-head {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 20px 20px 12px;
    background: var(--card-background-color, #fff);
  }
  .dlg-icon {
    flex: none;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--ds-gold-soft, color-mix(in srgb, var(--mvc-accent) 16%, transparent));
    color: var(--ds-gold-text, var(--mvc-accent));
  }
  .dlg-icon ha-icon {
    --mdc-icon-size: 22px;
  }
  .dlg-head h2 {
    flex: 1;
    min-width: 0;
    margin: 0;
    font-size: 1.2rem;
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: -0.01em;
    overflow-wrap: anywhere;
    outline: none;
  }
  .dlg-body {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 4px 20px 20px;
  }
  .dlg-body button.primary,
  .dlg-body button.secondary {
    flex: 1 1 0;
    justify-content: center;
    min-height: 48px;
  }
  .dlg-body > button.primary {
    flex: none;
  }
  .dlg-body .chip {
    min-height: 40px;
    padding: 0 14px;
  }
  .job-box {
    padding: 14px 16px;
    border-radius: var(--ds-radius-m, 16px);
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
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 48px;
    -webkit-appearance: none;
    appearance: none;
    font: inherit;
    font-size: 1rem;
    color: var(--primary-text-color);
    padding: 10px 12px;
    border-radius: 12px;
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    background: var(--mvc-surface);
  }
  .field input:focus {
    outline: 2px solid var(--mvc-accent);
    outline-offset: -1px;
  }
  .quick {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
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
    justify-content: center;
    min-height: 44px;
    margin-top: -4px;
    color: var(--secondary-text-color);
  }
  button.text.delete.danger {
    background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
    color: var(--error-color, #db4437);
  }
`;function qn(e,t){const i=e=>e[0][0]*(e[1][1]*e[2][2]-e[1][2]*e[2][1])-e[0][1]*(e[1][0]*e[2][2]-e[1][2]*e[2][0])+e[0][2]*(e[1][0]*e[2][1]-e[1][1]*e[2][0]),n=i(e);if(Math.abs(n)<1e-12)return;const s=i=>e.map((e,n)=>e.map((e,s)=>s===i?t[n]:e));return[i(s(0))/n,i(s(1))/n,i(s(2))/n]}function Gn(e,t=!1){if(!e||e.length<3)return;const[i,n,s]=e.map(e=>t?{from:e.map,to:e.vacuum}:{from:e.vacuum,to:e.map}),a=[i,n,s].map(e=>[e.from.x,e.from.y,1]),r=qn(a,[i.to.x,n.to.x,s.to.x]),o=qn(a,[i.to.y,n.to.y,s.to.y]);return r&&o?{a:r[0],b:r[1],c:r[2],d:o[0],e:o[1],f:o[2]}:void 0}function Zn(e,t){return{x:e.a*t.x+e.b*t.y+e.c,y:e.d*t.x+e.e*t.y+e.f}}const Yn=(e,t)=>e[t]<<16|e[t+1]<<8|e[t+2],Jn=(e,t)=>Math.max(e[t],e[t+1],e[t+2])-Math.min(e[t],e[t+1],e[t+2])<25;function Qn(e,t,i,n,s){const a=new Int16Array(t*i).fill(-1),r=n.map(n=>{const a=Zn(s,{x:n.x,y:n.y}),r=Zn(s,{x:n.x0,y:n.y0}),o=Zn(s,{x:n.x1,y:n.y1});return{colour:Xn(e,t,i,a),box:{x0:Math.min(r.x,o.x),y0:Math.min(r.y,o.y),x1:Math.max(r.x,o.x),y1:Math.max(r.y,o.y)},label:a}}),o=new Map;r.forEach((e,t)=>{e.colour<0||o.set(e.colour,[...o.get(e.colour)??[],t])});for(let n=0;n<i;n++)for(let i=0;i<t;i++){const s=n*t+i,l=4*s;if(e[l+3]<200)continue;if(Jn(e,l)){a[s]=e[l]<160?-2:-3;continue}const c=o.get(Yn(e,l));if(!c){a[s]=-3;continue}if(1===c.length){a[s]=c[0];continue}const d=c.filter(e=>{const t=r[e].box;return i>=t.x0-1&&i<=t.x1+1&&n>=t.y0-1&&n<=t.y1+1}),h=d.length?d:c;let u=h[0],p=1/0;for(const e of h){const t=(r[e].label.x-i)**2+(r[e].label.y-n)**2;t<p&&([u,p]=[e,t])}a[s]=u}return a}function Xn(e,t,i,n){const s=Math.round(n.x),a=Math.round(n.y);for(let n=0;n<=12;n++)for(let r=-n;r<=n;r++)for(let o=-n;o<=n;o++){if(Math.max(Math.abs(o),Math.abs(r))!==n)continue;const l=s+o,c=a+r;if(l<0||c<0||l>=t||c>=i)continue;const d=4*(c*t+l);if(e[d+3]>=200&&!Jn(e,d))return Yn(e,d)}return-1}function es(e,t){const i=e.trim(),n=/^#([0-9a-f]{6})$/i.exec(i);if(n){const e=parseInt(n[1],16);return[e>>16&255,e>>8&255,255&e]}const s=/^#([0-9a-f]{3})$/i.exec(i);if(s)return[...s[1]].map(e=>parseInt(e+e,16));const a=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(i);return a?[Number(a[1]),Number(a[2]),Number(a[3])]:t}function ts(e,t,i){return[0,1,2].map(n=>Math.round(e[n]*(1-i)+t[n]*i))}const is={rooms:["#dfe7f2","#e3eedf","#f0e6da","#e8e0f0"],wall:"#9aa3ad",floor:"#eceff2"},ns={rooms:["#3a4555","#3a4a3e","#4c4236","#463e50"],wall:"#6b737d",floor:"#2d3238"};function ss(e,t,i){if(t.spur)return{points:[],version:t.fassung,map:t.karte,active:t.aktiv,parts:t.spur};const n=i>0&&e?e:void 0;if(i>0&&(!n||n.version!==t.fassung||t.anzahl<i))return;const s=n?[...n.points,...t.punkte]:[...t.punkte];return s.length/2===t.anzahl?{points:s,version:t.fassung,map:t.karte,active:t.aktiv}:void 0}function as(e,t){if(e.length<4)return"";const i=[];for(let n=0;n+1<e.length;n+=2){const s=Zn(t,{x:e[n],y:e[n+1]});i.push(`${n?"L":"M"}${s.x.toFixed(1)} ${s.y.toFixed(1)}`)}return i.join(" ")}const rs=["beides","saugen","wischen"];function os(e,t,i){const n=e.parts??[{punkte:e.points}],s=n.map((e,s)=>({kind:e.art,d:as(i&&s===n.length-1?[...e.punkte,i.x,i.y]:e.punkte,t)}));return[void 0,...rs].map(e=>({kind:e,d:s.filter(t=>t.kind===e&&t.d).map(e=>e.d).join(" ")})).filter(e=>e.d)}function ls(e){const t=e.parts?e.parts.filter(e=>e.punkte.length>=4).flatMap(e=>e.punkte):e.points;if(!(t.length<4))return[{x:t[0],y:t[1]},{x:t[t.length-2],y:t[t.length-1]}]}const cs=["saugen","wischen","beides"];function ds(e,t,i,n=""){const s=Zn(t,{x:0,y:0}),a=Zn(t,{x:1e3,y:0}),r=Math.hypot(a.x-s.x,a.y-s.y)/1e3*220,o=e.filter(e=>"wischen"===e.kind||"beides"===e.kind).map(e=>e.d).join(" ");return U`${o?U`<path class="wet" d=${o} stroke-width=${r}></path>`:q}
    ${e.map(e=>U`<path class="track ${e.kind??n}" d=${e.d} stroke-width=${i}></path>`)}`}function hs(e,t){const i=cs.filter(e=>t.some(t=>t.kind===e));return i.length?B`<div class="track-legend">${i.map(t=>B`<span class="key ${t}">${Me(e,`way_${t}`)}</span>`)}</div>`:q}const us=r`
  :host {
    --way-saugen: var(--primary-text-color);
    --way-wischen: var(--ds-info, var(--info-color, #2f6f9f));
    --way-beides: var(--mvc-accent, var(--primary-color));
  }
  .track,
  .wet {
    fill: none;
    stroke: var(--mvc-accent, var(--primary-color));
    stroke-opacity: 0.8;
    stroke-linecap: round;
    stroke-linejoin: round;
    pointer-events: none;
  }
  .wet {
    stroke: var(--way-wischen);
    stroke-opacity: 0.22;
  }
  .track.last {
    stroke-opacity: 0.5;
  }
  .track.saugen {
    stroke: var(--way-saugen);
  }
  .track.wischen {
    stroke: var(--way-wischen);
  }
  .track.beides {
    stroke: var(--way-beides);
  }
  .track-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  .key::before {
    content: "";
    display: inline-block;
    width: 18px;
    height: 3px;
    border-radius: 2px;
    margin-right: 6px;
    vertical-align: middle;
    background: var(--way-saugen);
  }
  .key.wischen::before {
    background: var(--way-wischen);
  }
  .key.beides::before {
    background: var(--way-beides);
  }
`;class ps{constructor(){this.width=0,this.height=0,this._key=""}load(e,t,i,n,s){if(t===this._key)return;this._key=t;const a=new Image;a.onload=()=>{if(t===this._key){this.width=a.naturalWidth,this.height=a.naturalHeight,this.image=a,this.classes=void 0;try{const e=document.createElement("canvas");e.width=this.width,e.height=this.height;const t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(a,0,0);const s=t.getImageData(0,0,this.width,this.height).data;this.classes=Qn(s,this.width,this.height,i,n)}catch{}s()}},a.onerror=()=>{t===this._key&&(this._key="")},a.src=e}get ready(){return this.width>0}draw(e,t){if(!this.ready)return;e.width!==this.width&&(e.width=this.width),e.height!==this.height&&(e.height=this.height);const i=e.getContext("2d");if(!i)return;if(!this.classes)return i.clearRect(0,0,this.width,this.height),void(this.image&&i.drawImage(this.image,0,0));const n=i.createImageData(this.width,this.height);!function(e,t,i){const n=new Map;for(let s=0;s<e.length;s++){const a=e[s],r=4*s;if(-1===a){t[r+3]=0;continue}let o;-2===a?o=i.wall:-3===a?o=i.floor:(o=n.get(a)??i.room(a),n.set(a,o)),t[r]=o[0],t[r+1]=o[1],t[r+2]=o[2],t[r+3]=255}}(this.classes,n.data,t),i.putImageData(n,0,0)}roomAt(e,t){if(!this.classes)return-1;const i=Math.round(e),n=Math.round(t);if(i<0||n<0||i>=this.width||n>=this.height)return-1;for(let e=0;e<=3;e++)for(let t=-e;t<=e;t++)for(let s=-e;s<=e;s++){const e=i+s,a=n+t;if(e<0||a<0||e>=this.width||a>=this.height)continue;const r=this.classes[a*this.width+e];if(r>=0)return r}return-1}}const ms="mova-cockpit-karte-aufgeraeumt";function _s(){try{return"1"===localStorage.getItem(ms)}catch{return!1}}function gs(e,t){const i=t.ids.map_clean?e.states[t.ids.map_clean]:void 0;return Boolean(i?.attributes.entity_picture)&&!Je.has(i.state)}function fs(e,t,i){return i&&gs(e,t)?t.ids.map_clean:t.ids.map}const vs=[67,160,71],bs={sweeping:"mdi:robot-vacuum",mopping:"mdi:water",sweeping_and_mopping:"mdi:robot-vacuum-variant",mopping_after_sweeping:"mdi:debug-step-over"},ys={rooms:"mdi:floor-plan",zones:"mdi:selection-drag",point:"mdi:map-marker-radius-outline"};class $s extends ce{constructor(){super(...arguments),this.vacuum="",this.mode="voll",this._selected=[],this._repeats=1,this._mapVersion=0,this._target="rooms",this._tidy=_s(),this._zones=[],this._planValue="",this._favName="",this._confirmDelete=!1,this._robotKey="",this._painter=new ps,this._paintedKey="",this._trackPose="",this._trackBusy=!1,this._trackLoaded=0,this._trackMissing=!1,this._lastTries=0,this._lastAsked=0,this._washOpen=!1,this._helpOpen=!1,this._draft={},this._trackPathKey="",this._trackPathLines=[],this._openRooms=()=>{history.pushState(null,"",ut(this.vacuum,"einstellungen")),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}}willUpdate(e){e.has("vacuum")&&void 0!==e.get("vacuum")&&(this._selected=[],this._zones=[],this._point=void 0,this._dialog=void 0),e.has("vacuum")&&(this._robotKey="",this._track=void 0,this._trackPose="",this._trackMissing=!1,this._moreOpen=void 0,this._draft={},this._last=void 0,this._lastHistory=void 0,this._lastStart=void 0),e.has("hass")&&this._watchTrack()}_watchTrack(){const e=this.hass;if(!e||!this.vacuum||"kompakt"===this.mode)return;if(!this._taskRunning())return this._track=void 0,this._trackPose="",void this._watchLast(e);if(this._trackMissing||!e.callWS)return;const t=this._resolved(e).ids.map,i=JSON.stringify(t?e.states[t]?.attributes.vacuum_position:null);i===this._trackPose||this._trackBusy||this._track?.parts&&Date.now()-this._trackLoaded<6e3||(this._trackLoaded=Date.now(),this._trackPose=i,this._loadTrack())}_watchLast(e){if(!e.callWS)return;const t=this._resolved(e).ids.cleaning_history,i=t?e.states[t]?.attributes:void 0;if(i!==this._lastHistory){this._lastHistory=i,this._lastRun=ln(i).pop();const e=this._lastRun?.start;e!==this._lastStart&&(this._lastStart=e,this._last=void 0,this._lastTries=0,this._lastAsked=0)}void 0===this._lastStart||this._last||this._lastTries>=3||Date.now()-this._lastAsked<2e4||(this._lastAsked=Date.now(),this._lastTries++,this._loadLast(e,this.vacuum,this._lastStart))}async _loadLast(e,t,i){try{const n=await e.callWS({type:`${Wt}/fahrweg`,sauger:t,start:i,auftrag:!0}),s=ss(void 0,n,0);s&&t===this.vacuum&&i===this._lastStart&&(this._last={start:n.seit??i,track:s})}catch{}}async _loadTrack(){const e=this.hass;if(!e?.callWS)return;const t=this.vacuum,i=i=>e.callWS({type:`${Wt}/fahrweg`,sauger:t,ab:i});this._trackBusy=!0;try{const e=(n=this._track)?n.points.length/2:0;let s=ss(this._track,await i(e),e);!s&&e>0&&(s=ss(void 0,await i(0),0)),t===this.vacuum&&this._taskRunning()&&(this._track=s)}catch{t===this.vacuum&&(this._trackMissing=!0)}finally{this._trackBusy=!1}var n}_shownTrack(e){const t=this._taskRunning()?this._track:this._last?.track;return!t||null!==t.map&&t.map!==String(e.attrs.map_id??"")?void 0:t}_trackLines(e,t){const i=this._shownTrack(e);if(!i)return[];const n=this._taskRunning();n||(t=void 0);const s=`${n?"":this._last?.start}|${e.key}|${i.version}|${i.points.length}|${i.parts?this._trackLoaded:""}|${t?.x},${t?.y}`;return s!==this._trackPathKey&&(this._trackPathKey=s,this._trackPathLines=os(i,e.toImage,t)),this._trackPathLines}_resolved(e){const t=`${this.vacuum}|${Object.keys(e.states).length}|${Object.keys(e.entities??{}).length}`;return this._robot&&t===this._robotKey||(this._robot=Ne(e,this.vacuum),this._robotKey=t),this._robot}_id(e){return this._robot?.ids[e]}_state(e){return this.hass?Qe(this.hass,this._id(e)):void 0}async _call(e,t,i){try{return await this.hass.callService(e,t,i),!0}catch(e){const t=e?.message??String(e);return this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:Me(this.hass,"failed",{error:t})},bubbles:!0,composed:!0})),!1}}_select(e,t){const i=this._id(e);i&&this._call("select","select_option",{entity_id:i,option:t})}_press(e){const t=this._id(e);t&&this._call("button","press",{entity_id:t})}_vacuum(e){this._call("vacuum",e,{entity_id:this.vacuum})}_primary(e){const t=function(e,t){switch(t.kind){case"pause":return{domain:"vacuum",service:"pause",data:{entity_id:e}};case"resume":case"clean_all":return{domain:"vacuum",service:"start",data:{entity_id:e}};case"clean_rooms":return Tt(e,"clean_segment",{segments:t.segments,repeats:t.repeats});case"clean_zones":return Tt(e,"clean_zone",{zones:t.zones,repeats:t.repeats});case"clean_spot":return Tt(e,"clean_spot",{points:[[t.x,t.y]],repeats:t.repeats});case"goto":return Tt(e,"goto",{x:t.x,y:t.y});case"none":return}}(this.vacuum,e);t&&this._call(t.domain,t.service,t.data)}_suction(e){const t=this._id("max_suction_power");"max"!==e?(t&&"on"===this._state("max_suction_power")&&this._call("switch","turn_off",{entity_id:t}),this._select("suction_level",e)):t&&this._call("switch","turn_on",{entity_id:t})}render(){const e=this.hass;if(!e||!this.vacuum)return q;const t=e.states[this.vacuum];if(!t)return B`<div class="warning">${Me(e,"entity_missing",{entity:this.vacuum})}</div>`;const i=this._resolved(e),n=function(e,t){let i,n;for(const[s,a]of Object.entries(e.states))s.startsWith("sensor.")&&a.attributes?.sauger===t&&(Array.isArray(a.attributes.favoriten)&&(i=a.attributes.favoriten),Array.isArray(a.attributes.plaene)&&(n=a.attributes.plaene));if(i||n)return{favorites:i??[],plans:n??[]}}(e,this.vacuum);if("kompakt"===this.mode)return B`${this._problem(e)} ${this._progress(e,t.state)} ${this._favorites(e,n,void 0)}
        ${this._actions(e,t.state,n,void 0)} ${this._plans(e,n)} ${this._dialogs(e,n)}`;const s=this._mapInfo(e,i),a=n?this._currentJob(s):void 0,r="seite"===this.mode?lt(e,i,String(t.attributes.friendly_name??i.prefix)):q;return B`${r} ${this._problem(e)}
      <div class="layout">
        <div class="col-map">${this._map(e,s)} ${this._rooms(e,s)}</div>
        <div class="col-side">
          ${this._favorites(e,n,a)} ${this._progress(e,t.state)} ${this._controls(e)}
          ${this._actions(e,t.state,n,a)} ${this._plans(e,n)}
        </div>
      </div>
      ${this._coverage(e,i)} ${this._dialogs(e,n)}`}_dialogs(e,t){return B`<dialog
      aria-labelledby="dlg-title"
      style="color-scheme: ${e.themes?.darkMode?"dark":"light"}"
      @close=${()=>this._dialog=void 0}
      @click=${this._backdrop}
    >
      ${this._jobDialog(e,t)}
    </dialog>`}_currentJob(e){const t=new Map((e?.rooms??[]).map(e=>[e.room_id,Se(this.hass,e.custom_name||e.name)])),i="rooms"!==this._target||this._selected.length?this._repeats:1;return function(e,t,i,n){const s={wiederholungen:Math.min(3,Math.max(1,Math.round(t)||1)),einstellungen:n};switch(e.kind){case"rooms":return e.rooms.length?{ziel:"raeume",raeume:[...e.rooms],raumnamen:e.rooms.map(e=>i(e)??`#${e}`),...s}:{ziel:"alles",...s};case"zones":return e.zones.length?{ziel:"zonen",zonen:e.zones.map(Dt),...s}:void 0;case"point":return e.point?{ziel:"punkt",punkt:[Math.round(e.point.x),Math.round(e.point.y)],...s}:void 0}}(this._currentTarget(),i,e=>t.get(e),function(e){const t={},i=i=>{const n=e(i);void 0===n||Je.has(n)||(t[i]=n)};i("cleangenius"),i("cleaning_mode");const n=void 0!==t.cleangenius&&"off"!==t.cleangenius;return i("max_suction_power"),n?i("cleangenius_mode"):(i("cleaning_route"),"on"!==t.max_suction_power&&i("suction_level"),"sweeping"!==t.cleaning_mode&&(i("wetness_level"),void 0===t.wetness_level&&i("mop_pad_humidity"))),t}(e=>this._state(e)))}_favorites(e,t,i){return!t||this._taskRunning()?q:t.favorites.length||i?B`<div class="rooms favorites" aria-label=${Me(e,"favorites")}>
      ${t.favorites.map(t=>B`<button class="chip fav-chip" data-favorite=${t.id} title=${Ot(e,t)} @click=${()=>this._openFavorite(t)}>
          <ha-icon icon="mdi:star"></ha-icon>${t.name}
        </button>`)}
      ${i?B`<button class="chip add-fav" data-action="add-favorite" @click=${()=>this._openSave(i)}>
            <ha-icon icon="mdi:star-plus-outline"></ha-icon>${Me(e,"favorite_add")}
          </button>`:q}
    </div>`:q}_plans(e,t){if(!t?.plans.length)return q;const i=new Date;return B`<div class="plans">
      ${t.plans.map(t=>{const n=this._confirmPlan===t.id;return B`<div class="plan" data-plan=${t.id}>
          <ha-icon icon="mdi:calendar-clock"></ha-icon>
          <span class="plan-when">${function(e,t,i){const n=e?.locale?.language??e?.language??"de",s=`${Ft(t.getHours())}:${Ft(t.getMinutes())}`,a=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime(),r=Math.round((a(t)-a(i))/864e5);return 0===r?`${Me(e,"today")} ${s}`:1===r?`${Me(e,"tomorrow")} ${s}`:`${new Intl.DateTimeFormat(n,{weekday:"short",day:"2-digit",month:"2-digit"}).format(t)} ${s}`}(e,new Date(t.zeit),i)}</span>
          <span class="plan-what">${t.name??Ot(e,t)}</span>
          <button
            class=${n?"text danger":"icon small"}
            title=${Me(e,"plan_delete")}
            aria-label=${Me(e,"plan_delete")}
            @click=${()=>this._deletePlan(t.id)}
          >
            ${n?Me(e,"plan_delete_confirm"):B`<ha-icon icon="mdi:close"></ha-icon>`}
          </button>
        </div>`})}
    </div>`}_deletePlan(e){this._confirmPlan===e?(this._confirmPlan=void 0,this._call(Wt,"plan_loeschen",{sauger:this.vacuum,plan:e})):this._confirmPlan=e}_openPlan(e,t){this._job=e,this._favorite=t,this._planValue=Lt(function(e){const t=new Date(e.getTime()+36e5);return t.setSeconds(0,0),t.setMinutes(15*Math.ceil(t.getMinutes()/15)),t}(new Date)),this._dialog="plan"}_openFavorite(e){this._favorite=e,this._confirmDelete=!1,this._dialog="favorite"}_openSave(e){this._job=e,this._favName=function(e,t){const i=t.einstellungen?.cleaning_mode,n=Ot(e,t),s=i?`${n} – ${be(e,i)}`:n;return(t.wiederholungen>1?`${s} ×${t.wiederholungen}`:s).slice(0,40)}(this.hass,e),this._dialog="save_favorite"}async _service(e,t){await this._call(Wt,e,{sauger:this.vacuum,...t})&&(this._dialog=void 0)}_jobDialog(e,t){const i=()=>this._dialog=void 0;if("plan"===this._dialog&&this._job)return function(e){const{hass:t,now:i}=e,n=Pt(e.value),s=!n||n.getTime()<=i.getTime(),a=[["plan_plus",{hours:1},new Date(i.getTime()+36e5)],["plan_plus",{hours:3},new Date(i.getTime()+108e5)],["plan_tomorrow",{time:"09:00"},Nt(i,9)]];return B`${Bn(t,"mdi:calendar-clock",e.favorite?e.favorite.name:Me(t,"plan_title"),e.close)}
    <div class="dlg-body">
      ${Un(t,e.job)}
      <label class="field">
        <span>${Me(t,"plan_at")}</span>
        <input
          type="datetime-local"
          .value=${e.value}
          min=${Lt(i)}
          @input=${t=>e.setValue(t.target.value)}
        />
      </label>
      <div class="quick">
        ${a.map(([i,n,s])=>B`<button class="chip" @click=${()=>e.setValue(Lt(s))}>
            ${Me(t,i,n)}
          </button>`)}
      </div>
      ${n&&s?B`<div class="field-error">${Me(t,"plan_past")}</div>`:q}
      ${e.favorite?q:B`<div class="dlg-hint">${Me(t,"plan_settings")}</div>`}
      <button class="primary" data-action="plan" ?disabled=${s} @click=${e.submit}>
        <ha-icon icon="mdi:calendar-check"></ha-icon><span>${Me(t,"plan_button")}</span>
      </button>
    </div>`}({hass:e,now:new Date,job:this._job,favorite:this._favorite,value:this._planValue,setValue:e=>this._planValue=e,submit:()=>{const e=Pt(this._planValue);if(!e)return;const t=this._favorite?{favorit:this._favorite.id}:{...this._job};this._service("planen",{zeitpunkt:e.toISOString(),...t})},close:i});if("favorite"===this._dialog&&this._favorite){const t=this._favorite;return function(e){const{hass:t}=e;return B`${Bn(t,"mdi:star",e.favorite.name,e.close)}
    <div class="dlg-body">
      ${Un(t,e.favorite)}
      <div class="dlg-actions">
        <button class="primary" data-action="start" ?disabled=${e.busy} @click=${e.start}>
          <ha-icon icon="mdi:play"></ha-icon><span>${Me(t,"favorite_start")}</span>
        </button>
        <button class="secondary" data-action="plan" @click=${e.plan}>
          <ha-icon icon="mdi:calendar-clock"></ha-icon><span>${Me(t,"favorite_plan")}</span>
        </button>
      </div>
      <button class="text ${e.confirmDelete?"danger":""} delete" data-action="delete" @click=${e.remove}>
        <ha-icon icon="mdi:delete-outline"></ha-icon>${Me(t,e.confirmDelete?"favorite_delete_confirm":"favorite_delete")}
      </button>
    </div>`}({hass:e,favorite:t,busy:this._taskRunning(),confirmDelete:this._confirmDelete,start:()=>{this._service("starten",{favorit:t.id})},plan:()=>this._openPlan(t,t),remove:()=>{this._confirmDelete?this._service("favorit_loeschen",{favorit:t.id}):this._confirmDelete=!0},close:i})}if("save_favorite"===this._dialog&&this._job){const n=this._job;return function(e){const{hass:t}=e,i=e.name.trim(),n=e.existing.some(e=>e.toLocaleLowerCase()===i.toLocaleLowerCase());return B`${Bn(t,"mdi:star-plus-outline",Me(t,"favorite_save_title"),e.close)}
    <div class="dlg-body">
      ${Un(t,e.job)}
      <label class="field">
        <span>${Me(t,"favorite_name")}</span>
        <input
          type="text"
          maxlength="40"
          .value=${e.name}
          @input=${t=>e.setName(t.target.value)}
          @keydown=${t=>{"Enter"===t.key&&i&&e.save()}}
        />
      </label>
      ${n?B`<div class="dlg-hint">${Me(t,"favorite_same_name")}</div>`:q}
      <button class="primary" data-action="save" ?disabled=${!i} @click=${e.save}>
        <ha-icon icon="mdi:star-check-outline"></ha-icon><span>${Me(t,"favorite_save")}</span>
      </button>
    </div>`}({hass:e,job:n,name:this._favName,existing:(t?.favorites??[]).map(e=>e.name),setName:e=>this._favName=e,save:()=>{this._service("favorit_speichern",{name:this._favName.trim(),...n})},close:i})}return q}_backdrop(e){const t=e.currentTarget,i=t.getBoundingClientRect();e.clientX>=i.left&&e.clientX<=i.right&&e.clientY>=i.top&&e.clientY<=i.bottom||e.target!==t||(this._dialog=void 0)}_problem(e){const t=this._state("error"),i=this._id("problem"),n=i?e.states[i]:void 0,s=void 0!==t&&"no_error"!==t&&"none"!==t;if(!s&&"on"!==n?.state)return q;const a=n?.attributes.code??n?.attributes.type,r=s?Re(e,t):a?Re(e,a):Me(e,"problem"),o=this._id("clear_warning");return B`<div class="problem" role="alert">
      <ha-icon icon="mdi:alert-circle"></ha-icon>
      <span>${r}</span>
      ${o&&void 0!==Qe(e,o)?B`<button class="text" @click=${()=>this._press("clear_warning")}>${Me(e,"clear_warning")}</button>`:q}
    </div>`}_mapInfo(e,t){const i=fs(e,t,this._tidy),n=i?e.states[i]:void 0,s=n?.attributes.entity_picture;if(!n||!s||Je.has(n.state))return;const a=n.attributes,r=Gn(a.calibration_points),o=Gn(a.calibration_points,!0);if(!r||!o)return;const l=Object.values(a.rooms??{}),c=`${a.map_id??""}|${a.updated_at??""}`,d=`${s}${s.includes("?")?"&":"?"}v=${encodeURIComponent(c)}`,h=`${i}|${c}|${JSON.stringify(l.map(e=>[e.room_id,e.x,e.y]))}`;return{rooms:l,toImage:r,toMm:o,src:d,key:h,attrs:a}}_map(e,t){if(!t)return B`<div class="map empty">${Me(e,"no_map")}</div>`;this._followMap(t),this._painter.load(t.src,t.key,t.rooms,t.toImage,()=>{this._paintedKey="",this._mapVersion++});const i=this._painter,n=i.ready?`${i.width} / ${i.height}`:"4 / 3";return B`<div class="map" style="aspect-ratio: ${n}">
      <canvas></canvas>
      ${i.ready?this._overlay(t):q}
    </div>
    ${i.ready?hs(e,this._trackLines(t,t.attrs.vacuum_position)):q}
    ${this._lastCaption(e,t)} ${this._taskRunning()?q:this._mapTools(e)} ${this._tidyToggle(e)}`}_lastCaption(e,t){if(this._taskRunning()||!this._last||!this._shownTrack(t))return q;const i=this._lastRun?function(e,t=e.start){return e.minutes>0?(e.start-t)/60+e.minutes:0}(this._lastRun,this._last.start):0,n=[Tn(e,this._last.start),i?cn(i):""].filter(Boolean).join(" · ");return B`<div class="last-run">${Me(e,"track_last")}: ${n}</div>`}_tidyToggle(e){return this._robot&&gs(e,this._robot)?B`<div class="rooms">
      <button
        class="chip tidy ${this._tidy?"active":""}"
        data-action="tidy-map"
        aria-pressed=${this._tidy}
        @click=${()=>{this._tidy=!this._tidy,function(e){try{e?localStorage.setItem(ms,"1"):localStorage.removeItem(ms)}catch{}}(this._tidy)}}
      >
        <ha-icon icon=${this._tidy?"mdi:check":"mdi:auto-fix"}></ha-icon>${Me(e,"map_tidy")}
      </button>
    </div>`:q}_followMap(e){const t=String(e.attrs.map_id??"");void 0!==this._mapId&&t!==this._mapId&&(this._selected=[],this._zones=[],this._point=void 0),this._mapId=t}_mapTools(e){return B`<div class="segmented targets" role="radiogroup">
      ${["rooms","zones","point"].map(t=>B`<button
          role="radio"
          data-target=${t}
          aria-checked=${this._target===t}
          class=${this._target===t?"on":""}
          title=${Me(e,`target_${t}`)}
          aria-label=${Me(e,`target_${t}`)}
          @click=${()=>this._target=t}
        >
          <ha-icon icon=${ys[t]}></ha-icon><span>${Me(e,`target_${t}`)}</span>
        </button>`)}
    </div>`}_currentTarget(){return"zones"===this._target?{kind:"zones",zones:this._zones}:"point"===this._target?{kind:"point",point:this._point}:{kind:"rooms",rooms:this._selected}}_highlighted(e){return this._taskRunning()&&e?{selected:Ct(e.attrs.pending_segments),done:Ct(e.attrs.completed_segments)}:{selected:"rooms"===this._target?this._selected:[],done:[]}}_taskRunning(){const e=this.hass?.states[this.vacuum]?.state??"";return St.has(e)||"paused"===e||"returning"===e}_overlay(e){const{width:t,height:i}=this._painter,n=Math.max(t,i)/360,{selected:s}=this._highlighted(e),a=e.attrs.vacuum_position,r=e.attrs.charger_position,o=!this._taskRunning()&&"zones"===this._target,l=this._trackLines(e,a);return B`<svg
      class="overlay ${o?"drawing":""}"
      viewBox="0 0 ${t} ${i}"
      preserveAspectRatio="xMidYMid meet"
      @click=${t=>this._mapClick(t,e)}
      @pointerdown=${t=>this._pointerDown(t,e)}
      @pointermove=${t=>this._pointerMove(t,e)}
      @pointerup=${e=>this._pointerUp(e)}
      @pointercancel=${e=>this._pointerUp(e)}
    >
      ${ds(l,e.toImage,1.6*n,this._taskRunning()?"":"last")}
      ${e.rooms.map(t=>{const i=Zn(e.toImage,{x:t.x,y:t.y}),a=s.indexOf(t.room_id),r=Se(this.hass,t.custom_name||t.name);return U`<g class="label ${a>=0?"chosen":""}">
          <text x=${i.x} y=${i.y} font-size=${10*n}>${r}</text>
          ${a>=0&&!this._taskRunning()&&s.length>1?U`<circle cx=${i.x} cy=${i.y-13*n} r=${7*n}></circle>
                  <text class="badge" x=${i.x} y=${i.y-13*n} font-size=${9*n}>${a+1}</text>`:q}
        </g>`})}
      ${r?this._charger(e.toImage,r,n):q}
      ${"zones"!==this._target||this._taskRunning()?q:this._zoneShapes(e,n)}
      ${"point"===this._target&&this._point&&!this._taskRunning()?this._pointMarker(e,n):q}
      ${a?this._robotMarker(e.toImage,a,n):q}
    </svg>`}_zoneRect(e,t){const i=Zn(e.toImage,{x:t[0],y:t[1]}),n=Zn(e.toImage,{x:t[2],y:t[3]});return{x:Math.min(i.x,n.x),y:Math.min(i.y,n.y),w:Math.abs(n.x-i.x),h:Math.abs(n.y-i.y)}}_zoneShapes(e,t){const i=7*t;return this._zones.map((n,s)=>{const a=this._zoneRect(e,n);return U`<g class="zone">
        <rect x=${a.x} y=${a.y} width=${a.w} height=${a.h} data-zone=${s}></rect>
        <circle class="handle" cx=${a.x+a.w} cy=${a.y+a.h} r=${i} data-resize=${s}></circle>
        <g class="delete" data-delete=${s}>
          <circle cx=${a.x+a.w} cy=${a.y} r=${i} data-delete=${s}></circle>
          <path d="M ${a.x+a.w-.4*i} ${a.y-.4*i} L ${a.x+a.w+.4*i} ${a.y+.4*i} M ${a.x+a.w+.4*i} ${a.y-.4*i} L ${a.x+a.w-.4*i} ${a.y+.4*i}"></path>
        </g>
        <text class="zone-label" x=${a.x+4*t} y=${a.y+8*t} font-size=${9*t}>${s+1}</text>
      </g>`})}_pointMarker(e,t){const i=Zn(e.toImage,this._point),n=t;return U`<g class="target">
      <circle class="ring" cx=${i.x} cy=${i.y} r=${14*n}></circle>
      <path d="M ${i.x} ${i.y} l ${-6*n} ${-14*n} a ${6.5*n} ${6.5*n} 0 1 1 ${12*n} 0 z"></path>
      <circle class="dot" cx=${i.x} cy=${i.y-15*n} r=${2.4*n}></circle>
    </g>`}_eventPoint(e,t){const i=e.currentTarget.getScreenCTM();if(!i)return;const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(i.inverse());return{px:{x:n.x,y:n.y},mm:Zn(t.toMm,{x:n.x,y:n.y})}}_pointerDown(e,t){if(this._taskRunning()||"zones"!==this._target||e.button>0)return;const i=this._eventPoint(e,t);if(!i)return;const n=e.target,s=n.closest("[data-delete]")?.getAttribute("data-delete");if(null!=s)return this._zones=this._zones.filter((e,t)=>t!==Number(s)),void e.preventDefault();const a=n.getAttribute("data-resize"),r=n.getAttribute("data-zone");let o;if(null!=a){const e=Number(a);o={mode:"resize",index:e,start:i.mm,orig:this._zones[e],moved:!1}}else if(null!=r){const e=Number(r);o={mode:"move",index:e,start:i.mm,orig:this._zones[e],moved:!1}}else{if(this._zones.length>=10)return;const e=[i.mm.x,i.mm.y,i.mm.x,i.mm.y];this._zones=[...this._zones,e],o={mode:"new",index:this._zones.length-1,start:i.mm,orig:e,moved:!1}}this._drag=o,e.currentTarget.setPointerCapture(e.pointerId),e.preventDefault()}_pointerMove(e,t){const i=this._drag;if(!i)return;const n=this._eventPoint(e,t);if(!n)return;const s=n.mm.x-i.start.x,a=n.mm.y-i.start.y;Math.hypot(s,a)>150&&(i.moved=!0);const r=i.orig;let o;if("move"===i.mode)o=[r[0]+s,r[1]+a,r[2]+s,r[3]+a];else if("new"===i.mode)o=[r[0],r[1],n.mm.x,n.mm.y];else{const e=this._zoneRect(t,r),i=Zn(t.toMm,{x:e.x,y:e.y});o=[i.x,i.y,n.mm.x,n.mm.y]}this._zones=this._zones.map((e,t)=>t===i.index?o:e)}_pointerUp(e){const t=this._drag;if(!t)return;this._drag=void 0,e.currentTarget.releasePointerCapture?.(e.pointerId);let i=this._zones[t.index];if(i){if("new"===t.mode&&!t.moved){const e=750;i=[t.start.x-e,t.start.y-e,t.start.x+e,t.start.y+e]}this._zones=this._zones.map((e,n)=>n===t.index?Dt(i):e)}}_charger(e,t,i){const n=Zn(e,t),s=7*i;return U`<g class="charger">
      <rect x=${n.x-s} y=${n.y-s} width=${2*s} height=${2*s} rx=${2.5*i}></rect>
      <path d="M ${n.x+1.2*i} ${n.y-4.5*i} L ${n.x-2.5*i} ${n.y+.8*i} L ${n.x} ${n.y+.8*i} L ${n.x-1.2*i} ${n.y+4.5*i} L ${n.x+2.5*i} ${n.y-.8*i} L ${n.x} ${n.y-.8*i} Z"></path>
    </g>`}_robotMarker(e,t,i){const n=Zn(e,t),s=8*i;let a=q;if("number"==typeof t.a){const i=t.a*Math.PI/180,r=e.a*Math.cos(i)+e.b*Math.sin(i),o=e.d*Math.cos(i)+e.e*Math.sin(i),l=Math.hypot(r,o)||1,c=r/l,d=o/l;a=U`<circle class="eye" cx=${n.x+c*s*.45} cy=${n.y+d*s*.45} r=${.3*s}></circle>`}return U`<g class="robot">
      <circle class="halo" cx=${n.x} cy=${n.y} r=${1.9*s}></circle>
      <circle cx=${n.x} cy=${n.y} r=${s}></circle>
      ${a}
    </g>`}_mapClick(e,t){if(this._taskRunning()||"zones"===this._target)return;const i=this._eventPoint(e,t);if(!i)return;if("point"===this._target)return void(this._painter.roomAt(i.px.x,i.px.y)>=0&&(this._point=i.mm));const n=this._painter.roomAt(i.px.x,i.px.y);n<0||!t.rooms[n]||(this._selected=Et(this._selected,t.rooms[n].room_id))}updated(e){super.updated(e),this._paint();const t=this._dialogEl;t&&this._dialog&&!t.open?(t.showModal(),t.querySelector("h2")?.focus()):t&&!this._dialog&&t.open&&t.close()}_palette(e){const t=Boolean(this.hass?.themes?.darkMode),i=t?ns:is,n=getComputedStyle(this).getPropertyValue("--primary-color"),s=es(n,[3,169,244]),{selected:a,done:r}=this._highlighted(e),o=e.rooms.map((e,t)=>es(i.rooms[(e.color_index??t)%4],[200,200,200])),l=e.rooms.map((e,i)=>{if(r.includes(e.room_id))return ts(o[i],vs,t?.45:.4);const n=this._taskRunning()?.3:.45;return a.includes(e.room_id)?ts(o[i],s,t?n+.1:n):o[i]}),c={wall:es(i.wall,[150,150,150]),floor:es(i.floor,[230,230,230]),room:e=>l[e]??o[0]};return{palette:c,key:`${t}|${n}|${l.flat().join(",")}`}}_paint(){const e=this._canvas,t=this._robot;if(!(e&&this.hass&&t&&this._painter.ready))return;const i=this._mapInfo(this.hass,t);if(!i)return;const{palette:n,key:s}=this._palette(i),a=`${this._mapVersion}|${s}`;a===this._paintedKey&&e.width===this._painter.width||(this._paintedKey=a,this._painter.draw(e,n))}_rooms(e,t){if(!t||!t.rooms.length)return q;const i=this._taskRunning();if(!i&&"zones"===this._target)return B`<div class="rooms">
        <span class="hint-line"><ha-icon icon="mdi:gesture-tap"></ha-icon>${Me(e,"zone_hint")}</span>
        ${this._zones.length?B`<button class="chip clear-zones" @click=${()=>this._zones=[]}>
              <ha-icon icon="mdi:delete-outline"></ha-icon>${Me(e,"zones_clear")}
            </button>`:q}
      </div>`;if(!i&&"point"===this._target)return B`<div class="rooms">
        <span class="hint-line"><ha-icon icon="mdi:gesture-tap"></ha-icon>${Me(e,"point_hint")}</span>
      </div>`;const{selected:n,done:s}=this._highlighted(t);return B`<div class="rooms">
      <button
        class="chip ${i||n.length?"":"on"}"
        ?disabled=${i}
        @click=${()=>this._selected=[]}
      >
        <ha-icon icon="mdi:home-outline"></ha-icon>${Me(e,"scope_all")}
      </button>
      ${function(e,t=e=>e){const i=e=>t(e.custom_name||e.name||"");return[...e].sort((e,t)=>i(e).localeCompare(i(t),"de",{numeric:!0,sensitivity:"base"})||e.room_id-t.room_id)}(t.rooms,e=>Se(this.hass,e)).map(e=>{const t=n.includes(e.room_id),a=s.includes(e.room_id);return B`<button
          class="chip room-chip ${t?"on":""} ${a?"done":""}"
          data-room=${e.room_id}
          ?disabled=${i}
          @click=${()=>this._selected=Et(this._selected,e.room_id)}
        >
          ${a?B`<ha-icon icon="mdi:check"></ha-icon>`:q}${Se(this.hass,e.custom_name||e.name)}
        </button>`})}
    </div>`}_progress(e,t){if(!this._taskRunning())return q;const i=Xe(e,this._id("cleaning_progress")),n=Xe(e,this._id("cleaned_area")),s=Xe(e,this._id("cleaning_time")),a=this._state("current_room"),r=this._id("skip_current_area");return B`<div class="progress">
      <div class="progress-line">
        <span class="value">${i??0} %</span>
        <span class="facts">
          ${void 0!==n?B`<span><ha-icon icon="mdi:texture-box"></ha-icon>${n} m²</span>`:q}
          ${void 0!==s?B`<span><ha-icon icon="mdi:timer-outline"></ha-icon>${s} min</span>`:q}
        </span>
      </div>
      <div class="bar"><div style="width: ${Math.min(100,Math.max(0,i??0))}%"></div></div>
      ${a||r&&void 0!==Qe(e,r)&&"cleaning"===t?B`<div class="progress-line small">
            <span>${a?Me(e,"now_in",{room:Se(e,a)}):""}</span>
            ${r&&void 0!==Qe(e,r)&&"cleaning"===t?B`<button class="text" @click=${()=>this._press("skip_current_area")}>
                  <ha-icon icon="mdi:skip-next"></ha-icon>${Me(e,"skip")}
                </button>`:q}
          </div>`:q}
    </div>`}_segmented(e,t,i,n={}){const s=this._id(i),a=s?e.states[s]:void 0;if(!a)return q;const r=n.options??a.attributes.options??[],o=Je.has(a.state),l=n.extra?.on??!1,c=n.onPick??(e=>this._select(i,e));return B`<div class="row">
      <div class="row-title">
        ${Me(e,t)}
        ${n.help?B`<button
              class="help"
              title=${Me(e,"help")}
              aria-label=${Me(e,"help")}
              aria-expanded=${this._helpOpen}
              @click=${()=>this._helpOpen=!this._helpOpen}
            >
              <ha-icon icon="mdi:information-outline"></ha-icon>
            </button>`:q}
        ${o&&this._taskRunning()?B`<span class="hint">${Me(e,"locked")}</span>`:q}
      </div>
      <div class="segmented ${o?"locked":""}" role="radiogroup" data-key=${i}>
        ${r.map(t=>B`<button
              role="radio"
              aria-checked=${!l&&a.state===t}
              class=${l||a.state!==t?"":"on"}
              ?disabled=${o}
              @click=${()=>c(t)}
            >
              ${$t(e,i,t)}
            </button>`)}
        ${n.extra?B`<button
              role="radio"
              aria-checked=${l}
              class=${l?"on":""}
              ?disabled=${o}
              @click=${()=>c(n.extra.value)}
            >
              ${n.extra.label}
            </button>`:q}
      </div>
    </div>`}_controls(e){const t=this._id("cleaning_mode"),i=t?e.states[t]:void 0,n=this._state("cleangenius"),s=void 0!==n&&"off"!==n,a="on"===this._state("customized_cleaning"),r=!i||Je.has(i.state),o="sweeping"===i?.state,l=this._id("max_suction_power"),c="on"===this._state("max_suction_power");return B`<div class="controls">
      ${i?B`<div class="modes" role="radiogroup" data-key="cleaning_mode">
            ${(i.attributes.options??[]).map(t=>B`<button
                role="radio"
                aria-checked=${i.state===t}
                class="mode ${i.state===t?"on":""}"
                ?disabled=${r}
                @click=${()=>this._select("cleaning_mode",t)}
              >
                <ha-icon icon=${bs[t]??"mdi:broom"}></ha-icon>
                <span>${be(e,t)}</span>
              </button>`)}
          </div>`:q}
      ${a?B`<div class="note">
            <ha-icon icon="mdi:floor-plan"></ha-icon><span>${Me(e,"customized_active")}</span>
            <button class="note-link" data-action="room-settings" @click=${this._openRooms}>${Me(e,"room_settings")}</button>
          </div>`:s?B`<div class="note"><ha-icon icon="mdi:creation"></ha-icon>${Me(e,"cleangenius_active")}</div>`:B`${this._segmented(e,"suction","suction_level",{extra:l?{value:"max",label:Me(e,"max"),on:c}:void 0,onPick:e=>this._suction(e)})}
          ${o?q:this._water(e)}
          ${this._id("cleaning_route")?this._segmented(e,"route","cleaning_route",{options:Be(e,this.vacuum,this._id("cleaning_route"),i?.state)}):o?q:this._segmented(e,"mopping_type","mopping_type")}`}
      ${!o||s||a?this._mopWash(e):q}
      ${a?q:this._more(e,s)}
      ${this._showRepeats()?B`<div class="row">
            <div class="row-title">${Me(e,"repeats")}</div>
            <div class="segmented" role="radiogroup" data-key="repeats">
              ${[1,2,3].map(e=>B`<button
                  role="radio"
                  aria-checked=${this._repeats===e}
                  class=${this._repeats===e?"on":""}
                  @click=${()=>this._repeats=Mt(e)}
                >
                  ×${e}
                </button>`)}
            </div>
          </div>`:q}
    </div>`}_slider(e,t,i,n){const s=this._id(t),a=s?e.states[s]:void 0,r=Xe(e,s);if(!s||!a||void 0===r)return q;const o=a.attributes,l=this._draft[t]??r;return B`<input
      type="range"
      data-key=${t}
      aria-label=${i}
      aria-valuetext=${n(l)}
      min=${Number(o.min??0)}
      max=${Number(o.max??100)}
      step=${Number(o.step??1)}
      .value=${Li(String(l))}
      @input=${e=>this._draft={...this._draft,[t]:Number(e.target.value)}}
      @change=${e=>{this._setNumber(t,Number(e.target.value))}}
    />`}async _setNumber(e,t){const i=this._id(e);if(!i)return;this._draft={...this._draft,[e]:t};const n=await this._call("number","set_value",{entity_id:i,value:t});window.setTimeout(()=>{this._draft[e]===t&&(this._draft={...this._draft,[e]:void 0})},n?4e3:0)}_water(e){const t=Xe(e,this._id("wetness_level"));if(void 0===t)return this._segmented(e,"water","mop_pad_humidity");const i=this._draft.wetness_level??t,n=zt(i);return B`<div class="row">
      <div class="row-title">${Me(e,"water")}<span class="row-value">${i}</span></div>
      <div class="range">${this._slider(e,"wetness_level",Me(e,"water"),t=>`${be(e,zt(t))}, ${t}`)}</div>
      <div class="zones">
        ${kt.map(([t,i])=>B`<button
            class=${t===n?"on":""}
            aria-pressed=${t===n}
            data-zone=${t}
            @click=${()=>{this._setNumber("wetness_level",i)}}
          >
            ${be(e,t)}
          </button>`)}
      </div>
    </div>`}_mopWash(e){const t=this._state("self_clean_frequency");if(void 0===t||Je.has(t))return q;const i="off"===this._state("self_clean_enabled"),n="by_area"===t?"self_clean_area":"by_time"===t?"self_clean_time":void 0,s="self_clean_time"===n?"min":"m²",a=t=>Me(e,"mop_wash_every",{value:`${t} ${s}`}),r=n?this._draft[n]??Xe(e,this._id(n)):void 0,o=i?Me(e,"mop_wash_off"):void 0!==r?a(r):$t(e,"self_clean_frequency",t);return B`<div class="fold" data-fold="wash">
      <button class="fold-head" aria-expanded=${this._washOpen} @click=${()=>this._washOpen=!this._washOpen}>
        <span>${Me(e,"mop_wash")}</span><span class="fold-value">${o}</span>
        <ha-icon icon=${this._washOpen?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
      </button>
      ${this._washOpen?B`<div class="fold-body">
            <div class="help-text">${Me(e,i?"mop_wash_off_help":"mop_wash_help")}</div>
            ${i?q:B`${this._segmented(e,"mop_wash_when","self_clean_frequency")}
                  ${n&&void 0!==r?B`<div class="range">
                        ${this._slider(e,n,Me(e,"mop_wash"),a)}<span class="range-value">${r} ${s}</span>
                      </div>`:q}`}
          </div>`:q}
    </div>`}_more(e,t){const i=this._state("cleangenius");if(void 0===i)return q;const n=this._moreOpen??t;return B`<div class="fold" data-fold="more">
      <button class="fold-head" aria-expanded=${n} @click=${()=>this._moreOpen=!n}>
        <span>${Me(e,"more")}</span>
        <span class="fold-value">${t&&!Je.has(i)?`${Me(e,"cleangenius")}: ${be(e,i)}`:""}</span>
        <ha-icon icon=${n?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
      </button>
      ${n?B`<div class="fold-body">
            ${this._segmented(e,"cleangenius","cleangenius",{help:!0})}
            ${this._helpOpen?B`<div class="help-text" id="genius-help">${Me(e,"cleangenius_help")}</div>`:q}
            ${t?this._segmented(e,"cleangenius_mode","cleangenius_mode"):q}
          </div>`:q}
    </div>`}_showRepeats(){return!this._taskRunning()&&("rooms"!==this._target||this._selected.length>0)}_label(e,t){switch(t.kind){case"pause":return Me(e,"pause");case"resume":return Me(e,"resume");case"clean_all":return Me(e,"clean_all");case"clean_rooms":return 1===t.segments.length?Me(e,"clean_room"):Me(e,"clean_rooms",{count:t.segments.length});case"clean_zones":return 1===t.zones.length?Me(e,"clean_zone"):Me(e,"clean_zones",{count:t.zones.length});case"clean_spot":return Me(e,"clean_spot");case"goto":return Me(e,"goto");case"none":return Me(e,"zone"===t.need?"need_zone":"need_point")}}_actions(e,t,i,n){const s=function(e,t,i){if(St.has(e))return{kind:"pause"};if("paused"===e)return{kind:"resume"};const n=Mt(i);switch(t.kind){case"rooms":return t.rooms.length?{kind:"clean_rooms",segments:[...t.rooms],repeats:n}:{kind:"clean_all"};case"zones":return t.zones.length?{kind:"clean_zones",zones:t.zones.map(Dt),repeats:n}:{kind:"none",need:"zone"};case"point":return t.point?{kind:"clean_spot",...Rt(t.point),repeats:n}:{kind:"none",need:"point"}}}(t,this._currentTarget(),this._repeats),a="pause"===s.kind?"mdi:pause":"mdi:play",r=this._taskRunning(),o="docked"===t,l=!r&&"point"===this._target&&this._point?{kind:"goto",...Rt(this._point)}:void 0;return B`<div class="actions">
      <button class="primary" ?disabled=${"none"===s.kind} @click=${()=>this._primary(s)}>
        <ha-icon icon=${a}></ha-icon><span>${this._label(e,s)}</span>
      </button>
      ${i&&n&&s.kind.startsWith("clean_")?B`<button
            class="icon plan-button"
            data-action="plan"
            title=${Me(e,"plan")}
            aria-label=${Me(e,"plan")}
            @click=${()=>this._openPlan(n)}
          >
            <ha-icon icon="mdi:calendar-clock"></ha-icon>
          </button>`:q}
      ${l?B`<button class="secondary" @click=${()=>this._primary(l)}>
            <ha-icon icon="mdi:map-marker-path"></ha-icon><span>${Me(e,"goto")}</span>
          </button>`:q}
      ${r?B`<button class="icon" title=${Me(e,"stop")} aria-label=${Me(e,"stop")} @click=${()=>this._vacuum("stop")}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:q}
      <button
        class="icon"
        title=${Me(e,"dock")}
        aria-label=${Me(e,"dock")}
        ?disabled=${o}
        @click=${()=>this._vacuum("return_to_base")}
      >
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      ${l?q:B`<button class="icon" title=${Me(e,"locate")} aria-label=${Me(e,"locate")} @click=${()=>this._vacuum("locate")}>
            <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
          </button>`}
    </div>`}_coverage(e,t){const i=Fe.filter(e=>t.missing.includes(e));if(!i.length)return q;const n=Object.values(Oe).reduce((e,t)=>e+Object.keys(t).length,0),s=n-t.missing.length;return B`<details class="coverage">
      <summary>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${Me(e,"entities_found",{found:s,total:n})}
      </summary>
      <div class="warning">${Me(e,"required_missing")}</div>
      ${Object.keys(Oe).map(i=>{const n=Object.keys(Oe[i]),s=n.filter(e=>t.missing.includes(e));return B`<div class="group">
          <span class="group-name">${Me(e,`group_${i}`)}</span>
          <span class="group-count ${s.length?"partial":""}">${n.length-s.length}/${n.length}</span>
          ${s.length?B`<div class="missing">${Me(e,"entities_missing")}: ${s.join(", ")}</div>`:q}
        </div>`})}
      <div class="version">MOVA Cockpit ${Pn}</div>
    </details>`}}$s.styles=[pt,us,mt,In,r`
    :host {
      display: block;
      container-type: inline-size;
    }
    @container (min-width: 720px) {
      :host([mode="seite"]) .layout {
        display: grid;
        grid-template-columns: minmax(0, 3fr) minmax(320px, 2fr);
        gap: 8px;
        align-items: start;
      }
      :host([mode="seite"]) .col-side {
        padding-top: 8px;
      }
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
      color: var(--ds-gold-text, var(--mvc-accent));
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
    .track-legend {
      margin: 0 18px 6px;
    }
    .last-run {
      margin: 0 18px 8px;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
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
    /* Nur Anzeige, keine Auswahl: deshalb nicht gefüllt wie die Räume. */
    .chip.tidy ha-icon {
      --mdc-icon-size: 18px;
    }
    .chip.tidy.active {
      border-color: var(--mvc-accent);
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
      color: var(--ds-gold-text, var(--mvc-accent));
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
    /* „Tiefenreinigung“ braucht mehr Platz als die anderen Stufen. */
    .segmented[data-key="cleaning_route"] button {
      flex: 1 1 auto;
    }
    .segmented button.on {
      background: var(--card-background-color, #fff);
      color: var(--ds-gold-text, var(--mvc-accent));
      font-weight: 600;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
      opacity: 1;
    }
    .row-value {
      margin-left: auto;
      color: var(--ds-gold-text, var(--mvc-accent));
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .range {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .range input {
      flex: 1;
      min-width: 0;
      height: 32px;
      margin: 0;
      accent-color: var(--mvc-accent);
      touch-action: pan-y;
    }
    .range-value {
      min-width: 52px;
      text-align: right;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .zones {
      display: flex;
      justify-content: space-between;
    }
    .zones button {
      padding: 6px 2px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .zones button.on {
      color: var(--ds-gold-text, var(--mvc-accent));
      font-weight: 600;
    }
    .fold-head {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      min-height: 44px;
      padding: 0 12px;
      border-radius: 10px;
      background: var(--mvc-surface);
      font-size: 0.85rem;
      font-weight: 500;
      text-align: left;
    }
    .fold-value {
      margin-left: auto;
      color: var(--ds-gold-text, var(--mvc-accent));
    }
    .fold-body {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 10px 0 0;
    }
    .help-text {
      font-size: 0.85rem;
      line-height: 1.45;
      color: var(--secondary-text-color);
    }
    button.help {
      display: inline-flex;
      align-self: center;
      margin: -12px -8px;
      padding: 12px 8px;
      --mdc-icon-size: 18px;
      color: var(--ds-gold-text, var(--mvc-accent));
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
      color: var(--ds-gold-text, var(--mvc-accent));
    }
    .note span {
      flex: 1;
    }
    .note-link {
      flex: none;
      color: var(--ds-gold-text, var(--mvc-accent));
      font-weight: 500;
      padding: 4px 0;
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
      color: var(--ds-gold-text, var(--mvc-accent));
      font-weight: 600;
    }
    .warning {
      padding: 12px 16px;
      color: var(--error-color, #db4437);
    }
  `],e([pe({attribute:!1})],$s.prototype,"hass",void 0),e([pe()],$s.prototype,"vacuum",void 0),e([pe({reflect:!0})],$s.prototype,"mode",void 0),e([me()],$s.prototype,"_selected",void 0),e([me()],$s.prototype,"_repeats",void 0),e([me()],$s.prototype,"_mapVersion",void 0),e([me()],$s.prototype,"_target",void 0),e([me()],$s.prototype,"_tidy",void 0),e([me()],$s.prototype,"_zones",void 0),e([me()],$s.prototype,"_point",void 0),e([me()],$s.prototype,"_dialog",void 0),e([me()],$s.prototype,"_job",void 0),e([me()],$s.prototype,"_favorite",void 0),e([me()],$s.prototype,"_planValue",void 0),e([me()],$s.prototype,"_favName",void 0),e([me()],$s.prototype,"_confirmDelete",void 0),e([me()],$s.prototype,"_confirmPlan",void 0),e([_e("canvas")],$s.prototype,"_canvas",void 0),e([_e("dialog")],$s.prototype,"_dialogEl",void 0),e([me()],$s.prototype,"_track",void 0),e([me()],$s.prototype,"_last",void 0),e([me()],$s.prototype,"_moreOpen",void 0),e([me()],$s.prototype,"_washOpen",void 0),e([me()],$s.prototype,"_helpOpen",void 0),e([me()],$s.prototype,"_draft",void 0);class ws extends ce{constructor(){super(...arguments),this.vacuum="",this.start=0,this._version=0,this._painter=new ps,this._loadedFor="",this._paintedKey=""}willUpdate(e){const t=`${this.vacuum}|${this.start}`;(e.has("vacuum")||e.has("start")||e.has("hass"))&&t!==this._loadedFor&&this.hass&&(this._loadedFor=t,this._track=void 0,this._load(t))}async _load(e){let t=null;try{t=ss(void 0,await this.hass.callWS({type:`${Wt}/fahrweg`,sauger:this.vacuum,start:this.start}),0)??null}catch{t=null}e===this._loadedFor&&(this._track=t,t&&this.dispatchEvent(new CustomEvent("mova-track",{detail:{start:this.start},bubbles:!0,composed:!0})))}_camera(){const e=this.hass;if(!e)return;const t=fs(e,Ne(e,this.vacuum),_s()),i=t?e.states[t]:void 0,n=i?.attributes.entity_picture;if(!i||!n||Je.has(i.state))return;const s=i.attributes,a=Gn(s.calibration_points);if(!a)return;const r=Object.values(s.rooms??{}),o=`${s.map_id??""}|${s.updated_at??""}`,l=`${n}${n.includes("?")?"&":"?"}v=${encodeURIComponent(o)}`,c=`${t}|${o}|${JSON.stringify(r.map(e=>[e.room_id,e.x,e.y]))}`;return{attrs:s,toImage:a,rooms:r,src:l,key:c,mapId:String(s.map_id??"")}}render(){const e=this.hass;if(!e)return q;const t=this._track;if(void 0===t)return B`<p class="note">${Me(e,"track_loading")}</p>`;if(null===t||!ls(t))return B`<p class="note">${Me(e,"track_none")}</p>`;const i=this._camera();if(!i)return B`<p class="note">${Me(e,"no_map")}</p>`;if(null!==t.map&&t.map!==i.mapId)return B`<p class="note">${Me(e,"track_other_map")}</p>`;this._painter.load(i.src,i.key,i.rooms,i.toImage,()=>{this._paintedKey="",this._version++});const n=this._painter;if(!n.ready)return B`<p class="note">${Me(e,"track_loading")}</p>`;const s=Math.max(n.width,n.height)/360,[a,r]=ls(t).map(e=>Zn(i.toImage,e)),o=os(t,i.toImage);return B`<div class="map" style="aspect-ratio: ${n.width} / ${n.height}">
        <canvas></canvas>
        <svg class="overlay" viewBox="0 0 ${n.width} ${n.height}" preserveAspectRatio="xMidYMid meet">
          ${U`${ds(o,i.toImage,1.4*s)}
            <circle class="start" cx=${a.x} cy=${a.y} r=${4*s}></circle>
            <circle class="end" cx=${r.x} cy=${r.y} r=${4*s}></circle>`}
        </svg>
      </div>
      ${hs(e,o)}
      <p class="note">${Me(e,t.parts?"track_exact":"track_note")}</p>`}updated(){const e=this._canvas,t=this._camera();if(!e||!t||!this._painter.ready)return;const i=Boolean(this.hass?.themes?.darkMode),n=`${this._version}|${i}|${t.key}`;if(n===this._paintedKey&&e.width===this._painter.width)return;this._paintedKey=n;const s=i?ns:is,a=t.rooms.map((e,t)=>es(s.rooms[(e.color_index??t)%4],[200,200,200])),r={wall:es(s.wall,[150,150,150]),floor:es(s.floor,[230,230,230]),room:e=>a[e]??a[0]??[200,200,200]};this._painter.draw(e,r)}}ws.styles=[us,r`
    :host {
      display: block;
    }
    .map {
      position: relative;
      max-height: 360px;
      border-radius: 12px;
      background: var(--mvc-surface, var(--secondary-background-color));
      overflow: hidden;
    }
    canvas,
    .overlay {
      position: absolute;
      inset: 6px;
      width: calc(100% - 12px);
      height: calc(100% - 12px);
      object-fit: contain;
    }
    .track-legend {
      margin: 8px 2px 0;
    }
    .start {
      fill: var(--success-color, #43a047);
      stroke: #fff;
      stroke-width: 1.5px;
    }
    .end {
      fill: var(--mvc-accent, var(--primary-color));
      stroke: #fff;
      stroke-width: 1.5px;
    }
    .note {
      margin: 6px 2px 0;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
    }
  `],e([pe({attribute:!1})],ws.prototype,"hass",void 0),e([pe()],ws.prototype,"vacuum",void 0),e([pe({type:Number})],ws.prototype,"start",void 0),e([me()],ws.prototype,"_track",void 0),e([me()],ws.prototype,"_version",void 0),e([_e("canvas")],ws.prototype,"_canvas",void 0);const xs=[["mova-control",$s],["mova-run-map",ws],["mova-map-editor",Ti],["mova-card",_t],["mova-card-editor",Ee],["mova-panel",Kn],["mova-vacuum-card",_t],["mova-vacuum-card-editor",Ee]];const ks=window;ks.__mova||(ks.__mova=!0,function e(t,i=0){window.customElements.get("home-assistant")||i>=3e4?t():setTimeout(()=>e(t,i+100),100)}(function(){const e=window.customElements;for(const[t,i]of xs)e.get(t)||e.define(t,class extends i{})}),ks.customCards=ks.customCards??[],ks.customCards.push({type:"mova-card",name:"MOVA Cockpit",description:"Steuerung, Karte, Favoriten und Planen für MOVA-Roboter (voll oder kompakt) – auf Basis des Add-ons MOVA Hub (Fork von MOVA Local, JustAnotherPU)",preview:!1,documentationURL:"https://github.com/hubelbubel/ha-mova-vacuum-card"}),console.info(`%c MOVA Cockpit ${Pn} `,"background:#2a78d6;color:#fff;border-radius:4px"));
