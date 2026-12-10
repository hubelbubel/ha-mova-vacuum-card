function t(t,e,i,s){var n,r=arguments.length,o=r<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(n=t[a])&&(o=(r<3?n(o):r>3?n(e,i,o):n(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),n=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(e,t))}return t}toString(){return this.cssText}};const o=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:a,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,p=globalThis,_=p.trustedTypes,m=_?_.emptyScript:"",g=p.reactiveElementPolyfillSupport,f=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!a(t,e),b={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&c(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);n?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(o(t))}else void 0!==t&&e.push(o(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),n=e.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=s;const r=n.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const r=this.constructor;if(!1===s&&(n=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??y)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==n||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[f("elementProperties")]=new Map,$[f("finalized")]=new Map,g?.({ReactiveElement:$}),(p.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,w=t=>t,k=x.trustedTypes,A=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+E,C=`<${M}>`,P=document,O=()=>P.createComment(""),R=t=>null===t||"object"!=typeof t&&"function"!=typeof t,z=Array.isArray,U="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,T=/-->/g,j=/>/g,H=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),W=/'/g,L=/"/g,I=/^(?:script|style|textarea|title)$/i,D=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),V=D(1),B=D(2),K=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),F=new WeakMap,G=P.createTreeWalker(P,129);function Z(t,e){if(!z(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,s=[];let n,r=2===e?"<svg>":3===e?"<math>":"",o=N;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,d=0;for(;d<i.length&&(o.lastIndex=d,c=o.exec(i),null!==c);)d=o.lastIndex,o===N?"!--"===c[1]?o=T:void 0!==c[1]?o=j:void 0!==c[2]?(I.test(c[2])&&(n=RegExp("</"+c[2],"g")),o=H):void 0!==c[3]&&(o=H):o===H?">"===c[0]?(o=n??N,l=-1):void 0===c[1]?l=-2:(l=o.lastIndex-c[2].length,a=c[1],o=void 0===c[3]?H:'"'===c[3]?L:W):o===L||o===W?o=H:o===T||o===j?o=N:(o=H,n=void 0);const h=o===H&&t[e+1].startsWith("/>")?" ":"";r+=o===N?i+C:l>=0?(s.push(a),i.slice(0,l)+S+i.slice(l)+E+h):i+E+(-2===l?e:h)}return[Z(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Y{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,r=0;const o=t.length-1,a=this.parts,[c,l]=J(t,e);if(this.el=Y.createElement(c,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=G.nextNode())&&a.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(S)){const e=l[r++],i=s.getAttribute(t).split(E),o=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:o[2],strings:i,ctor:"."===o[1]?it:"?"===o[1]?st:"@"===o[1]?nt:et}),s.removeAttribute(t)}else t.startsWith(E)&&(a.push({type:6,index:n}),s.removeAttribute(t));if(I.test(s.tagName)){const t=s.textContent.split(E),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],O()),G.nextNode(),a.push({type:2,index:++n});s.append(t[e],O())}}}else if(8===s.nodeType)if(s.data===M)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(E,t+1));)a.push({type:7,index:n}),t+=E.length-1}n++}}static createElement(t,e){const i=P.createElement("template");return i.innerHTML=t,i}}function Q(t,e,i=t,s){if(e===K)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const r=R(e)?void 0:e._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),void 0===r?n=void 0:(n=new r(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=Q(t,n._$AS(t,e.values),n,s)),e}class X{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??P).importNode(e,!0);G.currentNode=s;let n=G.nextNode(),r=0,o=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new tt(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new rt(n,this,t)),this._$AV.push(e),a=i[++o]}r!==a?.index&&(n=G.nextNode(),r++)}return G.currentNode=P,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),R(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==K&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>z(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&R(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Y.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new X(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new Y(t)),e}k(t){z(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new tt(this.O(O()),this.O(O()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,s){const n=this.strings;let r=!1;if(void 0===n)t=Q(this,t,e,0),r=!R(t)||t!==this._$AH&&t!==K,r&&(this._$AH=t);else{const s=t;let o,a;for(t=n[0],o=0;o<n.length-1;o++)a=Q(this,s[i+o],e,o),a===K&&(a=this._$AH[o]),r||=!R(a)||a!==this._$AH[o],a===q?t=q:t!==q&&(t+=(a??"")+n[o+1]),this._$AH[o]=a}r&&!s&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class st extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class nt extends et{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??q)===K)return;const i=this._$AH,s=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==q&&(i===q||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const ot=x.litHtmlPolyfillSupport;ot?.(Y,tt),(x.litHtmlVersions??=[]).push("3.3.3");const at=globalThis;class ct extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new tt(e.insertBefore(O(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}}ct._$litElement$=!0,ct.finalized=!0,at.litElementHydrateSupport?.({LitElement:ct});const lt=at.litElementPolyfillSupport;lt?.({LitElement:ct}),(at.litElementVersions??=[]).push("4.2.2");const dt={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:y},ht=(t=dt,e,i)=>{const{kind:s,metadata:n}=i;let r=globalThis.litPropertyMetadata.get(n);if(void 0===r&&globalThis.litPropertyMetadata.set(n,r=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const n=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,n,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const n=this[s];e.call(this,i),this.requestUpdate(s,n,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function ut(t){return(e,i)=>"object"==typeof i?ht(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function pt(t){return ut({...t,state:!0,attribute:!1})}const _t=new Set(["cleaning"]);function mt(t){return Math.min(3,Math.max(1,Math.round(t)||1))}function gt(t,e){return t.includes(e)?t.filter(t=>t!==e):[...t,e]}function ft(t){return Array.isArray(t)?t.filter(t=>"number"==typeof t):[]}const vt={de:{entity_missing:"Entität {entity} nicht gefunden.",no_entity:"Bitte in der Konfiguration einen Sauger angeben (entity: vacuum.…).",entities_found:"{found} von {total} Entitäten gefunden",entities_missing:"Fehlt",required_missing:"Wichtige Entitäten fehlen. Läuft das Add-on mit discovery_set: all?",no_map:"Noch keine Karte. Sie erscheint, sobald der Roboter seine gespeicherte Karte hochgeladen hat.",battery:"Akku",scope_all:"Ganze Wohnung",scope_rooms:"Räume",rooms_hint:"Räume auf der Karte oder hier antippen",mode:"Modus",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius wählt Saugkraft und Wasser selbst.",suction:"Saugkraft",water:"Wasser",repeats:"Durchgänge",max:"Max",clean_all:"Alles reinigen",clean_rooms:"{count} Räume reinigen",clean_room:"1 Raum reinigen",pause:"Pause",resume:"Fortsetzen",stop:"Stopp",dock:"Zur Station",locate:"Finden",skip:"Bereich überspringen",clear_warning:"Bestätigen",progress:"Fortschritt",now_in:"Gerade in {room}",locked:"Während der Reinigung gesperrt",failed:"Befehl fehlgeschlagen: {error}",problem:"Problem",editor_entity:"Sauger (vom Add-on MOVA Local)",editor_name:"Name (optional)",group_basis:"Grundfunktionen",group_reinigung:"Reinigung",group_karte:"Karte",group_station:"Station",group_wartung:"Wartung",group_statistik:"Statistik",group_komfort:"Komfort"},en:{entity_missing:"Entity {entity} not found.",no_entity:"Please set a vacuum in the configuration (entity: vacuum.…).",entities_found:"{found} of {total} entities found",entities_missing:"Missing",required_missing:"Important entities are missing. Does the add-on run with discovery_set: all?",no_map:"No map yet. It appears once the robot has uploaded its saved map.",battery:"Battery",scope_all:"Whole home",scope_rooms:"Rooms",rooms_hint:"Tap rooms on the map or here",mode:"Mode",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius picks suction and water itself.",suction:"Suction",water:"Water",repeats:"Passes",max:"Max",clean_all:"Clean everything",clean_rooms:"Clean {count} rooms",clean_room:"Clean 1 room",pause:"Pause",resume:"Resume",stop:"Stop",dock:"Dock",locate:"Locate",skip:"Skip area",clear_warning:"Dismiss",progress:"Progress",now_in:"Now in {room}",locked:"Locked while cleaning",failed:"Command failed: {error}",problem:"Problem",editor_entity:"Vacuum (from the MOVA Local add-on)",editor_name:"Name (optional)",group_basis:"Basics",group_reinigung:"Cleaning",group_karte:"Map",group_station:"Station",group_wartung:"Maintenance",group_statistik:"Statistics",group_komfort:"Comfort"}},yt={de:{unknown:"Unbekannt",idle:"Bereit",paused:"Pausiert",error:"Fehler",sweeping:"Saugt",mopping:"Wischt",sweeping_and_mopping:"Saugt und wischt",returning:"Fährt zur Station",returning_to_wash:"Fährt zum Mopp-Waschen",returning_install_mop:"Holt die Mopps",returning_remove_mop:"Legt die Mopps ab",returning_auto_empty:"Fährt zum Absaugen",returning_to_drain:"Fährt zum Entleeren",charging:"Lädt",charging_completed:"Geladen",smart_charging:"Lädt (intelligent)",intelligent_recharging:"Lädt nach",drying:"Trocknet die Mopps",washing:"Wäscht die Mopps",washing_paused:"Mopp-Waschen pausiert",auto_emptying:"Saugt den Staubbehälter ab",emptying:"Leert",building:"Erstellt die Karte",upgrading:"Aktualisiert",station_reset:"Station wird zurückgesetzt",water_check:"Prüft das Wasser",clean_add_water:"Füllt Wasser nach",clean_summon:"Saugt (gerufen)",remote_control:"Fernsteuerung",second_cleaning:"Nachwischen",spot_cleaning:"Spot-Reinigung",waiting_for_task:"Wartet auf Auftrag",station_cleaning:"Reinigt die Station",draining:"Entleert",auto_water_draining:"Entleert Wasser",dust_bag_drying:"Trocknet den Staubbeutel",dust_bag_drying_paused:"Staubbeutel-Trocknung pausiert",heading_to_extra_cleaning:"Fährt zur Zusatzreinigung",extra_cleaning:"Zusatzreinigung",shortcut:"Kurzbefehl",initial_deep_cleaning:"Erste Tiefenreinigung",initial_deep_cleaning_paused:"Tiefenreinigung pausiert",sanitizing:"Desinfiziert",sanitizing_with_dry:"Desinfiziert und trocknet",changing_mop:"Wechselt die Mopps",changing_mop_paused:"Mopp-Wechsel pausiert",installing_mop:"Setzt die Mopps ein",uninstalling_mop:"Legt die Mopps ab",entering_dock:"Fährt in die Station",leaving_dock:"Verlässt die Station"},en:{idle:"Ready",returning:"Returning to dock",charging_completed:"Charged",auto_emptying:"Emptying dust bin",washing:"Washing mops",drying:"Drying mops"}},bt={de:{sweeping:"Saugen",mopping:"Wischen",sweeping_and_mopping:"Saugen & Wischen",mopping_after_sweeping:"Erst saugen, dann wischen",quiet:"Leise",standard:"Standard",strong:"Stark",turbo:"Turbo",slightly_dry:"Leicht feucht",moist:"Feucht",wet:"Nass",off:"Aus",routine_cleaning:"Routine",deep_cleaning:"Gründlich"},en:{sweeping:"Vacuum",mopping:"Mop",sweeping_and_mopping:"Vacuum & mop",mopping_after_sweeping:"Vacuum, then mop",quiet:"Quiet",standard:"Standard",strong:"Strong",turbo:"Turbo",slightly_dry:"Slightly damp",moist:"Damp",wet:"Wet",off:"Off",routine_cleaning:"Routine",deep_cleaning:"Deep"}};function $t(t,e){return bt[xt(t)][e]??kt(e)}function xt(t){return(t?.locale?.language??t?.language??"de").startsWith("de")?"de":"en"}function wt(t,e,i={}){let s=vt[xt(t)][e]??vt.de[e];for(const[t,e]of Object.entries(i))s=s.replace(`{${t}}`,String(e));return s}function kt(t){const e=t.replace(/_/g," ");return e.charAt(0).toUpperCase()+e.slice(1)}function At(t,e){return yt[xt(t)][e]??kt(e)}const St=[{name:"entity",required:!0,selector:{entity:{domain:"vacuum"}}},{name:"name",selector:{text:{}}}],Et={entity:"editor_entity",name:"editor_name"};class Mt extends ct{setConfig(t){this._config=t}render(){return this.hass&&this._config?V`<ha-form
      .hass=${this.hass}
      .data=${this._config}
      .schema=${St}
      .computeLabel=${t=>wt(this.hass,Et[t.name])}
      @value-changed=${this._changed}
    ></ha-form>`:V``}_changed(t){const e={...t.detail.value};e.name||delete e.name,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}}t([ut({attribute:!1})],Mt.prototype,"hass",void 0),t([pt()],Mt.prototype,"_config",void 0);const Ct={basis:{state:["sensor","state"],task_status:["sensor","task_status"],battery_level:["sensor","battery_level"],charging_status:["sensor","charging_status"],error:["sensor","error"],problem:["binary_sensor","problem"],clear_warning:["button","clear_warning"]},reinigung:{cleaning_mode:["select","cleaning_mode"],suction_level:["select","suction_level"],max_suction_power:["switch","max_suction_power"],mop_pad_humidity:["select","mop_pad_humidity"],wetness_level:["number","wetness_level"],cleangenius:["select","cleangenius"],cleangenius_mode:["select","cleangenius_mode"],cleaning_route:["select","cleaning_route"],mop_temperature:["select","mop_temperature"],cleaning_progress:["sensor","cleaning_progress"],cleaning_time:["sensor","cleaning_time"],cleaned_area:["sensor","cleaned_area"],current_room:["sensor","current_room"],skip_current_area:["button","skip_current_area"],mop_again_dirty_areas:["button","mop_again_dirty_areas"],customized_cleaning:["switch","customized_cleaning"],shortcuts:["sensor","shortcuts"]},karte:{map:["camera","map"]},station:{self_wash_base_status:["sensor","self_wash_base_status"],clean_water_tank_status:["sensor","clean_water_tank_status"],dirty_water_tank_status:["sensor","dirty_water_tank_status"],dust_bag_status:["sensor","dust_bag_status"],detergent_status:["sensor","detergent_status"],auto_empty_status:["sensor","auto_empty_status"],drying_progress:["sensor","drying_progress"],drying_left:["sensor","drying_left"],mop_pad:["sensor","mop_pad"],self_clean:["button","self_clean"],manual_drying:["button","manual_drying"],start_auto_empty:["button","start_auto_empty"],auto_empty_mode:["select","auto_empty_mode"],drying_time:["select","drying_time"],washing_mode:["select","washing_mode"],water_temperature:["select","water_temperature"],detergent_a:["switch","detergent_a"]},wartung:{main_brush_left:["sensor","main_brush_left"],main_brush_time_left:["sensor","main_brush_time_left"],side_brush_left:["sensor","side_brush_left"],side_brush_time_left:["sensor","side_brush_time_left"],filter_left:["sensor","filter_left"],filter_time_left:["sensor","filter_time_left"],sensor_dirty_left:["sensor","sensor_dirty_left"],sensor_dirty_time_left:["sensor","sensor_dirty_time_left"],wheel_dirty_left:["sensor","wheel_dirty_left"],wheel_dirty_time_left:["sensor","wheel_dirty_time_left"],antiscalant:["sensor","antiscalant"],maintenance:["binary_sensor","maintenance"],reset_main_brush:["button","reset_main_brush"],reset_side_brush:["button","reset_side_brush"],reset_filter:["button","reset_filter"],reset_sensor:["button","reset_sensor"],reset_wheel:["button","reset_wheel"],reset_antiscalant:["button","reset_antiscalant"]},statistik:{cleaning_count:["sensor","cleaning_count"],total_cleaned_area:["sensor","total_cleaned_area"],total_cleaning_time:["sensor","total_cleaning_time"],first_cleaning_date:["sensor","first_cleaning_date"],cleaning_history:["sensor","cleaning_history"]},komfort:{dnd:["switch","dnd"],volume:["number","volume"],child_lock:["switch","child_lock"],schedules:["sensor","schedules"]}},Pt=["state","battery_level","cleaning_mode","map"];function Ot(t){return t.slice(t.indexOf(".")+1)}function Rt(t){return Object.keys(t.states).filter(t=>t.startsWith("vacuum.")).sort((e,i)=>Number(`camera.${Ot(i)}_map`in t.states)-Number(`camera.${Ot(e)}_map`in t.states))}const zt=new Set(["unavailable","unknown"]);function Ut(t,e){if(!e)return;const i=t.states[e]?.state;return void 0===i||zt.has(i)?void 0:i}function Nt(t,e){const i=Ut(t,e);if(void 0===i)return;const s=Number(i);return Number.isFinite(s)?s:void 0}function Tt(t,e){const i=t=>t[0][0]*(t[1][1]*t[2][2]-t[1][2]*t[2][1])-t[0][1]*(t[1][0]*t[2][2]-t[1][2]*t[2][0])+t[0][2]*(t[1][0]*t[2][1]-t[1][1]*t[2][0]),s=i(t);if(Math.abs(s)<1e-12)return;const n=i=>t.map((t,s)=>t.map((t,n)=>n===i?e[s]:t));return[i(n(0))/s,i(n(1))/s,i(n(2))/s]}function jt(t,e){return{x:t.a*e.x+t.b*e.y+t.c,y:t.d*e.x+t.e*e.y+t.f}}const Ht=(t,e)=>t[e]<<16|t[e+1]<<8|t[e+2],Wt=(t,e)=>Math.max(t[e],t[e+1],t[e+2])-Math.min(t[e],t[e+1],t[e+2])<25;function Lt(t,e,i,s,n){const r=new Int16Array(e*i).fill(-1),o=s.map(s=>{const r=jt(n,{x:s.x,y:s.y}),o=jt(n,{x:s.x0,y:s.y0}),a=jt(n,{x:s.x1,y:s.y1});return{colour:It(t,e,i,r),box:{x0:Math.min(o.x,a.x),y0:Math.min(o.y,a.y),x1:Math.max(o.x,a.x),y1:Math.max(o.y,a.y)},label:r}}),a=new Map;o.forEach((t,e)=>{t.colour<0||a.set(t.colour,[...a.get(t.colour)??[],e])});for(let s=0;s<i;s++)for(let i=0;i<e;i++){const n=s*e+i,c=4*n;if(t[c+3]<200)continue;if(Wt(t,c)){r[n]=t[c]<160?-2:-3;continue}const l=a.get(Ht(t,c));if(!l){r[n]=-3;continue}if(1===l.length){r[n]=l[0];continue}const d=l.filter(t=>{const e=o[t].box;return i>=e.x0-1&&i<=e.x1+1&&s>=e.y0-1&&s<=e.y1+1}),h=d.length?d:l;let u=h[0],p=1/0;for(const t of h){const e=(o[t].label.x-i)**2+(o[t].label.y-s)**2;e<p&&([u,p]=[t,e])}r[n]=u}return r}function It(t,e,i,s){const n=Math.round(s.x),r=Math.round(s.y);for(let s=0;s<=12;s++)for(let o=-s;o<=s;o++)for(let a=-s;a<=s;a++){if(Math.max(Math.abs(a),Math.abs(o))!==s)continue;const c=n+a,l=r+o;if(c<0||l<0||c>=e||l>=i)continue;const d=4*(l*e+c);if(t[d+3]>=200&&!Wt(t,d))return Ht(t,d)}return-1}function Dt(t,e){const i=t.trim(),s=/^#([0-9a-f]{6})$/i.exec(i);if(s){const t=parseInt(s[1],16);return[t>>16&255,t>>8&255,255&t]}const n=/^#([0-9a-f]{3})$/i.exec(i);if(n)return[...n[1]].map(t=>parseInt(t+t,16));const r=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(i);return r?[Number(r[1]),Number(r[2]),Number(r[3])]:e}function Vt(t,e,i){return[0,1,2].map(s=>Math.round(t[s]*(1-i)+e[s]*i))}class Bt{constructor(){this.width=0,this.height=0,this._key=""}load(t,e,i,s,n){if(e===this._key)return;this._key=e;const r=new Image;r.onload=()=>{if(e===this._key){this.width=r.naturalWidth,this.height=r.naturalHeight,this.image=r,this.classes=void 0;try{const t=document.createElement("canvas");t.width=this.width,t.height=this.height;const e=t.getContext("2d",{willReadFrequently:!0});e.drawImage(r,0,0);const n=e.getImageData(0,0,this.width,this.height).data;this.classes=Lt(n,this.width,this.height,i,s)}catch{}n()}},r.onerror=()=>{e===this._key&&(this._key="")},r.src=t}get ready(){return this.width>0}draw(t,e){if(!this.ready)return;t.width!==this.width&&(t.width=this.width),t.height!==this.height&&(t.height=this.height);const i=t.getContext("2d");if(!i)return;if(!this.classes)return i.clearRect(0,0,this.width,this.height),void(this.image&&i.drawImage(this.image,0,0));const s=i.createImageData(this.width,this.height);!function(t,e,i){const s=new Map;for(let n=0;n<t.length;n++){const r=t[n],o=4*n;if(-1===r){e[o+3]=0;continue}let a;-2===r?a=i.wall:-3===r?a=i.floor:(a=s.get(r)??i.room(r),s.set(r,a)),e[o]=a[0],e[o+1]=a[1],e[o+2]=a[2],e[o+3]=255}}(this.classes,s.data,e),i.putImageData(s,0,0)}roomAt(t,e){if(!this.classes)return-1;const i=Math.round(t),s=Math.round(e);if(i<0||s<0||i>=this.width||s>=this.height)return-1;for(let t=0;t<=3;t++)for(let e=-t;e<=t;e++)for(let n=-t;n<=t;n++){const t=i+n,r=s+e;if(t<0||r<0||t>=this.width||r>=this.height)continue;const o=this.classes[r*this.width+t];if(o>=0)return o}return-1}}const Kt="0.2.0b1",qt={rooms:["#dfe7f2","#e3eedf","#f0e6da","#e8e0f0"],wall:"#9aa3ad",floor:"#eceff2"},Ft={rooms:["#3a4555","#3a4a3e","#4c4236","#463e50"],wall:"#6b737d",floor:"#2d3238"},Gt=[67,160,71],Zt={sweeping:"mdi:robot-vacuum",mopping:"mdi:water",sweeping_and_mopping:"mdi:robot-vacuum-variant",mopping_after_sweeping:"mdi:debug-step-over"};class Jt extends ct{constructor(){super(...arguments),this._selected=[],this._repeats=1,this._mapVersion=0,this._robotKey="",this._painter=new Bt,this._paintedKey=""}static getConfigElement(){return document.createElement("mova-vacuum-card-editor")}static getStubConfig(t){return{entity:Rt(t)[0]??""}}setConfig(t){if(!t||"string"!=typeof t.entity||!t.entity.startsWith("vacuum."))throw new Error("entity: vacuum.… fehlt / missing");t.entity!==this._config?.entity&&(this._selected=[]),this._config=t,this._robotKey=""}getCardSize(){return 12}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_resolved(t){const e=`${this._config.entity}|${Object.keys(t.states).length}|${Object.keys(t.entities??{}).length}`;return this._robot&&e===this._robotKey||(this._robot=function(t,e){const i=Ot(e),s=t.entities?.[e]?.device_id,n=s?Object.values(t.entities??{}).filter(t=>t.device_id===s).map(t=>t.entity_id):[],r={},o=[];for(const e of Object.values(Ct))for(const[s,[a,c]]of Object.entries(e)){const e=`${a}.${i}_${c}`,l=e in t.states?e:n.find(t=>t.startsWith(`${a}.`)&&t.endsWith(`_${c}`));l?r[s]=l:o.push(s)}return{vacuum:e,prefix:i,ids:r,missing:o}}(t,this._config.entity),this._robotKey=e),this._robot}_id(t){return this._robot?.ids[t]}_state(t){return this.hass?Ut(this.hass,this._id(t)):void 0}async _call(t,e,i){try{await this.hass.callService(t,e,i)}catch(t){const e=t?.message??String(t);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:wt(this.hass,"failed",{error:e})},bubbles:!0,composed:!0}))}}_select(t,e){const i=this._id(t);i&&this._call("select","select_option",{entity_id:i,option:e})}_press(t){const e=this._id(t);e&&this._call("button","press",{entity_id:e})}_vacuum(t){this._call("vacuum",t,{entity_id:this._config.entity})}_primary(t){const e=function(t,e){switch(e.kind){case"pause":return{domain:"vacuum",service:"pause",data:{entity_id:t}};case"resume":case"clean_all":return{domain:"vacuum",service:"start",data:{entity_id:t}};case"clean_rooms":return{domain:"vacuum",service:"send_command",data:{entity_id:t,command:"clean_segment",params:{segments:e.segments,repeats:e.repeats}}}}}(this._config.entity,t);this._call(e.domain,e.service,e.data)}_suction(t){const e=this._id("max_suction_power");"max"!==t?(e&&"on"===this._state("max_suction_power")&&this._call("switch","turn_off",{entity_id:e}),this._select("suction_level",t)):e&&this._call("switch","turn_on",{entity_id:e})}render(){const t=this.hass,e=this._config;if(!t||!e)return q;const i=t.states[e.entity];if(!i)return V`<ha-card><div class="warning">${wt(t,"entity_missing",{entity:e.entity})}</div></ha-card>`;const s=this._resolved(t),n=this._mapInfo(t,s);return V`<ha-card>
      ${this._header(t,s)} ${this._problem(t)} ${this._map(t,n)} ${this._rooms(t,n)}
      ${this._progress(t,i.state)} ${this._controls(t)} ${this._actions(t,i.state)}
      ${this._coverage(t,s)}
    </ha-card>`}_header(t,e){const i=t.states[e.vacuum],s=this._config.name??i.attributes.friendly_name??e.prefix,n=Ut(t,e.ids.state),r=Nt(t,e.ids.battery_level),o="charging"===n||"smart_charging"===n,a=function(t){switch(t){case"cleaning":case"returning":return"active";case"docked":return"ok";case"paused":return"warn";case"error":return"error";default:return"idle"}}(i.state),c=void 0===r?"mdi:battery-unknown":`mdi:battery${o?"-charging":""}${r>=95?"":`-${Math.max(10,10*Math.round(r/10))}`}`;return V`<div class="header">
      <div class="title">
        <div class="name">${s}</div>
        <div class="status">
          <span class="dot ${a}"></span>
          <span>${At(t,n??i.state)}</span>
        </div>
      </div>
      ${void 0===r?q:V`<div class="battery" title=${wt(t,"battery")}>
            <ha-icon .icon=${c}></ha-icon><span>${r} %</span>
          </div>`}
    </div>`}_problem(t){const e=this._state("error"),i=this._id("problem"),s=i?t.states[i]:void 0,n=void 0!==e&&"no_error"!==e&&"none"!==e;if(!n&&"on"!==s?.state)return q;const r=s?.attributes.type,o=n?At(t,e):r?At(t,r):wt(t,"problem"),a=this._id("clear_warning");return V`<div class="problem" role="alert">
      <ha-icon icon="mdi:alert-circle"></ha-icon>
      <span>${o}</span>
      ${a&&void 0!==Ut(t,a)?V`<button class="text" @click=${()=>this._press("clear_warning")}>${wt(t,"clear_warning")}</button>`:q}
    </div>`}_mapInfo(t,e){const i=e.ids.map?t.states[e.ids.map]:void 0,s=i?.attributes.entity_picture;if(!i||!s||zt.has(i.state))return;const n=i.attributes,r=function(t,e=!1){if(!t||t.length<3)return;const[i,s,n]=t.map(t=>e?{from:t.map,to:t.vacuum}:{from:t.vacuum,to:t.map}),r=[i,s,n].map(t=>[t.from.x,t.from.y,1]),o=Tt(r,[i.to.x,s.to.x,n.to.x]),a=Tt(r,[i.to.y,s.to.y,n.to.y]);return o&&a?{a:o[0],b:o[1],c:o[2],d:a[0],e:a[1],f:a[2]}:void 0}(n.calibration_points);if(!r)return;const o=Object.values(n.rooms??{}),a=`${n.map_id??""}|${n.updated_at??""}`,c=`${s}${s.includes("?")?"&":"?"}v=${encodeURIComponent(a)}`,l=`${e.ids.map}|${a}|${JSON.stringify(o.map(t=>[t.room_id,t.x,t.y]))}`;return{rooms:o,toImage:r,src:c,key:l,attrs:n}}_map(t,e){if(!e)return V`<div class="map empty">${wt(t,"no_map")}</div>`;this._painter.load(e.src,e.key,e.rooms,e.toImage,()=>{this._paintedKey="",this._mapVersion++});const i=this._painter,s=i.ready?`${i.width} / ${i.height}`:"4 / 3";return V`<div class="map" style="aspect-ratio: ${s}">
      <canvas></canvas>
      ${i.ready?this._overlay(e):q}
    </div>`}_highlighted(t){return this._taskRunning()&&t?{selected:ft(t.attrs.pending_segments),done:ft(t.attrs.completed_segments)}:{selected:this._selected,done:[]}}_taskRunning(){const t=this.hass?.states[this._config.entity]?.state??"";return _t.has(t)||"paused"===t||"returning"===t}_overlay(t){const{width:e,height:i}=this._painter,s=Math.max(e,i)/360,{selected:n}=this._highlighted(t),r=t.attrs.vacuum_position,o=t.attrs.charger_position;return V`<svg
      class="overlay"
      viewBox="0 0 ${e} ${i}"
      preserveAspectRatio="xMidYMid meet"
      @click=${e=>this._mapClick(e,t)}
    >
      ${t.rooms.map(e=>{const i=jt(t.toImage,{x:e.x,y:e.y}),r=n.indexOf(e.room_id),o=e.custom_name||e.name;return B`<g class="label ${r>=0?"chosen":""}">
          <text x=${i.x} y=${i.y} font-size=${10*s}>${o}</text>
          ${r>=0&&!this._taskRunning()&&n.length>1?B`<circle cx=${i.x} cy=${i.y-13*s} r=${7*s}></circle>
                  <text class="badge" x=${i.x} y=${i.y-13*s} font-size=${9*s}>${r+1}</text>`:q}
        </g>`})}
      ${o?this._charger(t.toImage,o,s):q}
      ${r?this._robotMarker(t.toImage,r,s):q}
    </svg>`}_charger(t,e,i){const s=jt(t,e),n=7*i;return B`<g class="charger">
      <rect x=${s.x-n} y=${s.y-n} width=${2*n} height=${2*n} rx=${2.5*i}></rect>
      <path d="M ${s.x+1.2*i} ${s.y-4.5*i} L ${s.x-2.5*i} ${s.y+.8*i} L ${s.x} ${s.y+.8*i} L ${s.x-1.2*i} ${s.y+4.5*i} L ${s.x+2.5*i} ${s.y-.8*i} L ${s.x} ${s.y-.8*i} Z"></path>
    </g>`}_robotMarker(t,e,i){const s=jt(t,e),n=8*i;let r=q;if("number"==typeof e.a){const i=e.a*Math.PI/180,o=t.a*Math.cos(i)+t.b*Math.sin(i),a=t.d*Math.cos(i)+t.e*Math.sin(i),c=Math.hypot(o,a)||1,l=o/c,d=a/c;r=B`<circle class="eye" cx=${s.x+l*n*.45} cy=${s.y+d*n*.45} r=${.3*n}></circle>`}return B`<g class="robot">
      <circle class="halo" cx=${s.x} cy=${s.y} r=${1.9*n}></circle>
      <circle cx=${s.x} cy=${s.y} r=${n}></circle>
      ${r}
    </g>`}_mapClick(t,e){if(this._taskRunning())return;const i=t.currentTarget.getScreenCTM();if(!i)return;const s=new DOMPoint(t.clientX,t.clientY).matrixTransform(i.inverse()),n=this._painter.roomAt(s.x,s.y);n<0||!e.rooms[n]||(this._selected=gt(this._selected,e.rooms[n].room_id))}updated(t){super.updated(t),this._paint()}_palette(t){const e=Boolean(this.hass?.themes?.darkMode),i=e?Ft:qt,s=getComputedStyle(this).getPropertyValue("--primary-color"),n=Dt(s,[3,169,244]),{selected:r,done:o}=this._highlighted(t),a=t.rooms.map((t,e)=>Dt(i.rooms[(t.color_index??e)%4],[200,200,200])),c=t.rooms.map((t,i)=>{if(o.includes(t.room_id))return Vt(a[i],Gt,e?.45:.4);const s=this._taskRunning()?.3:.45;return r.includes(t.room_id)?Vt(a[i],n,e?s+.1:s):a[i]}),l={wall:Dt(i.wall,[150,150,150]),floor:Dt(i.floor,[230,230,230]),room:t=>c[t]??a[0]};return{palette:l,key:`${e}|${s}|${c.flat().join(",")}`}}_paint(){const t=this._canvas,e=this._robot;if(!(t&&this.hass&&e&&this._painter.ready))return;const i=this._mapInfo(this.hass,e);if(!i)return;const{palette:s,key:n}=this._palette(i),r=`${this._mapVersion}|${n}`;r===this._paintedKey&&t.width===this._painter.width||(this._paintedKey=r,this._painter.draw(t,s))}_rooms(t,e){if(!e||!e.rooms.length)return q;const i=this._taskRunning(),{selected:s,done:n}=this._highlighted(e);return V`<div class="rooms">
      <button
        class="chip ${i||s.length?"":"on"}"
        ?disabled=${i}
        @click=${()=>this._selected=[]}
      >
        <ha-icon icon="mdi:home-outline"></ha-icon>${wt(t,"scope_all")}
      </button>
      ${e.rooms.map(t=>{const e=s.includes(t.room_id),r=n.includes(t.room_id);return V`<button
          class="chip room-chip ${e?"on":""} ${r?"done":""}"
          data-room=${t.room_id}
          ?disabled=${i}
          @click=${()=>this._selected=gt(this._selected,t.room_id)}
        >
          ${r?V`<ha-icon icon="mdi:check"></ha-icon>`:q}${t.custom_name||t.name}
        </button>`})}
    </div>`}_progress(t,e){if(!this._taskRunning())return q;const i=Nt(t,this._id("cleaning_progress")),s=Nt(t,this._id("cleaned_area")),n=Nt(t,this._id("cleaning_time")),r=this._state("current_room"),o=this._id("skip_current_area");return V`<div class="progress">
      <div class="progress-line">
        <span class="value">${i??0} %</span>
        <span class="facts">
          ${void 0!==s?V`<span><ha-icon icon="mdi:texture-box"></ha-icon>${s} m²</span>`:q}
          ${void 0!==n?V`<span><ha-icon icon="mdi:timer-outline"></ha-icon>${n} min</span>`:q}
        </span>
      </div>
      <div class="bar"><div style="width: ${Math.min(100,Math.max(0,i??0))}%"></div></div>
      ${r||o&&void 0!==Ut(t,o)&&"cleaning"===e?V`<div class="progress-line small">
            <span>${r?wt(t,"now_in",{room:r}):""}</span>
            ${o&&void 0!==Ut(t,o)&&"cleaning"===e?V`<button class="text" @click=${()=>this._press("skip_current_area")}>
                  <ha-icon icon="mdi:skip-next"></ha-icon>${wt(t,"skip")}
                </button>`:q}
          </div>`:q}
    </div>`}_segmented(t,e,i,s={}){const n=this._id(i),r=n?t.states[n]:void 0;if(!r)return q;const o=r.attributes.options??[],a=zt.has(r.state),c=s.extra?.on??!1,l=s.onPick??(t=>this._select(i,t));return V`<div class="row">
      <div class="row-title">
        ${wt(t,e)}
        ${a&&this._taskRunning()?V`<span class="hint">${wt(t,"locked")}</span>`:q}
      </div>
      <div class="segmented ${a?"locked":""}" role="radiogroup" data-key=${i}>
        ${o.map(e=>V`<button
              role="radio"
              aria-checked=${!c&&r.state===e}
              class=${c||r.state!==e?"":"on"}
              ?disabled=${a}
              @click=${()=>l(e)}
            >
              ${$t(t,e)}
            </button>`)}
        ${s.extra?V`<button
              role="radio"
              aria-checked=${c}
              class=${c?"on":""}
              ?disabled=${a}
              @click=${()=>l(s.extra.value)}
            >
              ${s.extra.label}
            </button>`:q}
      </div>
    </div>`}_controls(t){const e=this._id("cleaning_mode"),i=e?t.states[e]:void 0,s=this._state("cleangenius"),n=void 0!==s&&"off"!==s,r=!i||zt.has(i.state),o="sweeping"===i?.state,a=this._id("max_suction_power"),c="on"===this._state("max_suction_power");return V`<div class="controls">
      ${i?V`<div class="modes" role="radiogroup" data-key="cleaning_mode">
            ${(i.attributes.options??[]).map(e=>V`<button
                role="radio"
                aria-checked=${i.state===e}
                class="mode ${i.state===e?"on":""}"
                ?disabled=${r}
                @click=${()=>this._select("cleaning_mode",e)}
              >
                <ha-icon icon=${Zt[e]??"mdi:broom"}></ha-icon>
                <span>${$t(t,e)}</span>
              </button>`)}
          </div>`:q}
      ${this._segmented(t,"cleangenius","cleangenius")}
      ${n?V`<div class="note"><ha-icon icon="mdi:creation"></ha-icon>${wt(t,"cleangenius_active")}</div>`:V`${this._segmented(t,"suction","suction_level",{extra:a?{value:"max",label:wt(t,"max"),on:c}:void 0,onPick:t=>this._suction(t)})}
          ${o?q:this._segmented(t,"water","mop_pad_humidity")}`}
      ${this._selected.length&&!this._taskRunning()?V`<div class="row">
            <div class="row-title">${wt(t,"repeats")}</div>
            <div class="segmented" role="radiogroup" data-key="repeats">
              ${[1,2,3].map(t=>V`<button
                  role="radio"
                  aria-checked=${this._repeats===t}
                  class=${this._repeats===t?"on":""}
                  @click=${()=>this._repeats=mt(t)}
                >
                  ×${t}
                </button>`)}
            </div>
          </div>`:q}
    </div>`}_actions(t,e){const i=function(t,e,i){return _t.has(t)?{kind:"pause"}:"paused"===t?{kind:"resume"}:e.length?{kind:"clean_rooms",segments:[...e],repeats:mt(i)}:{kind:"clean_all"}}(e,this._selected,this._repeats),s="pause"===i.kind?wt(t,"pause"):"resume"===i.kind?wt(t,"resume"):"clean_all"===i.kind?wt(t,"clean_all"):1===i.segments.length?wt(t,"clean_room"):wt(t,"clean_rooms",{count:i.segments.length}),n="pause"===i.kind?"mdi:pause":"mdi:play",r=this._taskRunning(),o="docked"===e;return V`<div class="actions">
      <button class="primary" @click=${()=>this._primary(i)}>
        <ha-icon icon=${n}></ha-icon><span>${s}</span>
      </button>
      ${r?V`<button class="icon" title=${wt(t,"stop")} aria-label=${wt(t,"stop")} @click=${()=>this._vacuum("stop")}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:q}
      <button
        class="icon"
        title=${wt(t,"dock")}
        aria-label=${wt(t,"dock")}
        ?disabled=${o}
        @click=${()=>this._vacuum("return_to_base")}
      >
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      <button class="icon" title=${wt(t,"locate")} aria-label=${wt(t,"locate")} @click=${()=>this._vacuum("locate")}>
        <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
      </button>
    </div>`}_coverage(t,e){const i=Pt.filter(t=>e.missing.includes(t));if(!i.length)return q;const s=Object.values(Ct).reduce((t,e)=>t+Object.keys(e).length,0),n=s-e.missing.length;return V`<details class="coverage">
      <summary>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${wt(t,"entities_found",{found:n,total:s})}
      </summary>
      <div class="warning">${wt(t,"required_missing")}</div>
      ${Object.keys(Ct).map(i=>{const s=Object.keys(Ct[i]),n=s.filter(t=>e.missing.includes(t));return V`<div class="group">
          <span class="group-name">${wt(t,`group_${i}`)}</span>
          <span class="group-count ${n.length?"partial":""}">${s.length-n.length}/${s.length}</span>
          ${n.length?V`<div class="missing">${wt(t,"entities_missing")}: ${n.join(", ")}</div>`:q}
        </div>`})}
      <div class="version">MOVA Vacuum Card ${Kt}</div>
    </details>`}}Jt.styles=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(i,t,s)})`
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
    .battery {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px 10px 4px 6px;
      border-radius: 999px;
      background: var(--mvc-surface);
      font-weight: 500;
      font-size: 0.9rem;
    }
    .battery ha-icon {
      --mdc-icon-size: 20px;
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
    .warning {
      padding: 12px 16px;
      color: var(--error-color, #db4437);
    }
  `,t([ut({attribute:!1})],Jt.prototype,"hass",void 0),t([pt()],Jt.prototype,"_config",void 0),t([pt()],Jt.prototype,"_selected",void 0),t([pt()],Jt.prototype,"_repeats",void 0),t([pt()],Jt.prototype,"_mapVersion",void 0),t([function(t){return(e,i,s)=>((t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,i),i))(e,i,{get(){return(e=>e.renderRoot?.querySelector(t)??null)(this)}})}("canvas")],Jt.prototype,"_canvas",void 0);const Yt=window;Yt.__movaVacuumCard||(Yt.__movaVacuumCard=!0,function t(e,i=0){window.customElements.get("home-assistant")||i>=3e4?e():setTimeout(()=>t(e,i+100),100)}(function(){const t=window.customElements;t.get("mova-vacuum-card")||t.define("mova-vacuum-card",class extends Jt{}),t.get("mova-vacuum-card-editor")||t.define("mova-vacuum-card-editor",class extends Mt{})}),Yt.customCards=Yt.customCards??[],Yt.customCards.push({type:"mova-vacuum-card",name:"MOVA Vacuum Card",description:"Steuerung, Karte, Wartung und Statistik für MOVA-Roboter (Add-on MOVA Local)",preview:!1,documentationURL:"https://github.com/hubelbubel/ha-mova-vacuum-card"}),console.info(`%c MOVA Vacuum Card ${Kt} `,"background:#2a78d6;color:#fff;border-radius:4px"));export{Jt as MovaVacuumCard};
