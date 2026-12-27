function e(e,t,n,i){var a,r=arguments.length,s=r<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,n):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,i);else for(var o=e.length-1;o>=0;o--)(a=e[o])&&(s=(r<3?a(s):r>3?a(t,n,s):a(t,n))||s);return r>3&&s&&Object.defineProperty(t,n,s),s}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,n=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let r=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(n&&void 0===e){const n=void 0!==t&&1===t.length;n&&(e=a.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&a.set(t,e))}return e}toString(){return this.cssText}};const s=(e,...t)=>{const n=1===e.length?e[0]:t.reduce((t,n,i)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[i+1],e[0]);return new r(n,e,i)},o=n?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const n of e.cssRules)t+=n.cssText;return(e=>new r("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:u,getPrototypeOf:p}=Object,m=globalThis,g=m.trustedTypes,_=g?g.emptyScript:"",f=m.reactiveElementPolyfillSupport,v=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?_:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=null!==e;break;case Number:n=null===e?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch(e){n=null}}return n}},$=(e,t)=>!c(e,t),y={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=y){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(e,n,t);void 0!==i&&l(this.prototype,e,i)}}static getPropertyDescriptor(e,t,n){const{get:i,set:a}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:i,set(t){const r=i?.call(this);a?.call(this,t),this.requestUpdate(e,r,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??y}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=p(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...h(e),...u(e)];for(const n of t)this.createProperty(n,e[n])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const n=this._$Eu(e,t);void 0!==n&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const n=new Set(e.flat(1/0).reverse());for(const e of n)t.unshift(o(e))}else void 0!==e&&t.push(o(e));return t}static _$Eu(e,t){const n=t.attribute;return!1===n?void 0:"string"==typeof n?n:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,i)=>{if(n)e.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const n of i){const i=document.createElement("style"),a=t.litNonce;void 0!==a&&i.setAttribute("nonce",a),i.textContent=n.cssText,e.appendChild(i)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){const n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(void 0!==i&&!0===n.reflect){const a=(void 0!==n.converter?.toAttribute?n.converter:b).toAttribute(t,n.type);this._$Em=e,null==a?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(e,t){const n=this.constructor,i=n._$Eh.get(e);if(void 0!==i&&this._$Em!==i){const e=n.getPropertyOptions(i),a="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=i;const r=a.fromAttribute(t,e.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(e,t,n,i=!1,a){if(void 0!==e){const r=this.constructor;if(!1===i&&(a=this[e]),n??=r.getPropertyOptions(e),!((n.hasChanged??$)(a,t)||n.useDefault&&n.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:i,wrapped:a},r){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==a||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===i&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,n]of e){const{wrapped:e}=n,i=this[t];!0!==e||this._$AL.has(t)||void 0===i||this.C(t,void 0,n,i)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[v("elementProperties")]=new Map,x[v("finalized")]=new Map,f?.({ReactiveElement:x}),(m.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,k=e=>e,z=w.trustedTypes,S=z?z.createPolicy("lit-html",{createHTML:e=>e}):void 0,M="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,R="?"+A,D=`<${R}>`,E=document,T=()=>E.createComment(""),C=e=>null===e||"object"!=typeof e&&"function"!=typeof e,W=Array.isArray,F="[ \t\n\f\r]",P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L=/-->/g,O=/>/g,j=RegExp(`>|${F}(?:([^\\s"'>=/]+)(${F}*=${F}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),H=/'/g,N=/"/g,I=/^(?:script|style|textarea|title)$/i,V=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),B=V(1),U=V(2),K=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),G=new WeakMap,Z=E.createTreeWalker(E,129);function Y(e,t){if(!W(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(t):t}const Q=(e,t)=>{const n=e.length-1,i=[];let a,r=2===t?"<svg>":3===t?"<math>":"",s=P;for(let t=0;t<n;t++){const n=e[t];let o,c,l=-1,d=0;for(;d<n.length&&(s.lastIndex=d,c=s.exec(n),null!==c);)d=s.lastIndex,s===P?"!--"===c[1]?s=L:void 0!==c[1]?s=O:void 0!==c[2]?(I.test(c[2])&&(a=RegExp("</"+c[2],"g")),s=j):void 0!==c[3]&&(s=j):s===j?">"===c[0]?(s=a??P,l=-1):void 0===c[1]?l=-2:(l=s.lastIndex-c[2].length,o=c[1],s=void 0===c[3]?j:'"'===c[3]?N:H):s===N||s===H?s=j:s===L||s===O?s=P:(s=j,a=void 0);const h=s===j&&e[t+1].startsWith("/>")?" ":"";r+=s===P?n+D:l>=0?(i.push(o),n.slice(0,l)+M+n.slice(l)+A+h):n+A+(-2===l?t:h)}return[Y(e,r+(e[n]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),i]};class J{constructor({strings:e,_$litType$:t},n){let i;this.parts=[];let a=0,r=0;const s=e.length-1,o=this.parts,[c,l]=Q(e,t);if(this.el=J.createElement(c,n),Z.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(i=Z.nextNode())&&o.length<s;){if(1===i.nodeType){if(i.hasAttributes())for(const e of i.getAttributeNames())if(e.endsWith(M)){const t=l[r++],n=i.getAttribute(e).split(A),s=/([.?@])?(.*)/.exec(t);o.push({type:1,index:a,name:s[2],strings:n,ctor:"."===s[1]?ie:"?"===s[1]?ae:"@"===s[1]?re:ne}),i.removeAttribute(e)}else e.startsWith(A)&&(o.push({type:6,index:a}),i.removeAttribute(e));if(I.test(i.tagName)){const e=i.textContent.split(A),t=e.length-1;if(t>0){i.textContent=z?z.emptyScript:"";for(let n=0;n<t;n++)i.append(e[n],T()),Z.nextNode(),o.push({type:2,index:++a});i.append(e[t],T())}}}else if(8===i.nodeType)if(i.data===R)o.push({type:2,index:a});else{let e=-1;for(;-1!==(e=i.data.indexOf(A,e+1));)o.push({type:7,index:a}),e+=A.length-1}a++}}static createElement(e,t){const n=E.createElement("template");return n.innerHTML=e,n}}function X(e,t,n=e,i){if(t===K)return t;let a=void 0!==i?n._$Co?.[i]:n._$Cl;const r=C(t)?void 0:t._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),void 0===r?a=void 0:(a=new r(e),a._$AT(e,n,i)),void 0!==i?(n._$Co??=[])[i]=a:n._$Cl=a),void 0!==a&&(t=X(e,a._$AS(e,t.values),a,i)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:n}=this._$AD,i=(e?.creationScope??E).importNode(t,!0);Z.currentNode=i;let a=Z.nextNode(),r=0,s=0,o=n[0];for(;void 0!==o;){if(r===o.index){let t;2===o.type?t=new te(a,a.nextSibling,this,e):1===o.type?t=new o.ctor(a,o.name,o.strings,this,e):6===o.type&&(t=new se(a,this,e)),this._$AV.push(t),o=n[++s]}r!==o?.index&&(a=Z.nextNode(),r++)}return Z.currentNode=E,i}p(e){let t=0;for(const n of this._$AV)void 0!==n&&(void 0!==n.strings?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,i){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=X(this,e,t),C(e)?e===q||null==e||""===e?(this._$AH!==q&&this._$AR(),this._$AH=q):e!==this._$AH&&e!==K&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>W(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==q&&C(this._$AH)?this._$AA.nextSibling.data=e:this.T(E.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:n}=e,i="number"==typeof n?this._$AC(e):(void 0===n.el&&(n.el=J.createElement(Y(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(t);else{const e=new ee(i,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return void 0===t&&G.set(e.strings,t=new J(e)),t}k(e){W(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let n,i=0;for(const a of e)i===t.length?t.push(n=new te(this.O(T()),this.O(T()),this,this.options)):n=t[i],n._$AI(a),i++;i<t.length&&(this._$AR(n&&n._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ne{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,i,a){this.type=1,this._$AH=q,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=a,n.length>2||""!==n[0]||""!==n[1]?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=q}_$AI(e,t=this,n,i){const a=this.strings;let r=!1;if(void 0===a)e=X(this,e,t,0),r=!C(e)||e!==this._$AH&&e!==K,r&&(this._$AH=e);else{const i=e;let s,o;for(e=a[0],s=0;s<a.length-1;s++)o=X(this,i[n+s],t,s),o===K&&(o=this._$AH[s]),r||=!C(o)||o!==this._$AH[s],o===q?e=q:e!==q&&(e+=(o??"")+a[s+1]),this._$AH[s]=o}r&&!i&&this.j(e)}j(e){e===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ie extends ne{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===q?void 0:e}}class ae extends ne{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==q)}}class re extends ne{constructor(e,t,n,i,a){super(e,t,n,i,a),this.type=5}_$AI(e,t=this){if((e=X(this,e,t,0)??q)===K)return;const n=this._$AH,i=e===q&&n!==q||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,a=e!==q&&(n===q||i);i&&this.element.removeEventListener(this.name,this,n),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class se{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){X(this,e)}}const oe=w.litHtmlPolyfillSupport;oe?.(J,te),(w.litHtmlVersions??=[]).push("3.3.3");const ce=globalThis;let le=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,n)=>{const i=n?.renderBefore??t;let a=i._$litPart$;if(void 0===a){const e=n?.renderBefore??null;i._$litPart$=a=new te(t.insertBefore(T(),e),e,void 0,n??{})}return a._$AI(e),a})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}};le._$litElement$=!0,le.finalized=!0,ce.litElementHydrateSupport?.({LitElement:le});const de=ce.litElementPolyfillSupport;de?.({LitElement:le}),(ce.litElementVersions??=[]).push("4.2.2");const he={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:$},ue=(e=he,t,n)=>{const{kind:i,metadata:a}=n;let r=globalThis.litPropertyMetadata.get(a);if(void 0===r&&globalThis.litPropertyMetadata.set(a,r=new Map),"setter"===i&&((e=Object.create(e)).wrapped=!0),r.set(n.name,e),"accessor"===i){const{name:i}=n;return{set(n){const a=t.get.call(this);t.set.call(this,n),this.requestUpdate(i,a,e,!0,n)},init(t){return void 0!==t&&this.C(i,void 0,e,t),t}}}if("setter"===i){const{name:i}=n;return function(n){const a=this[i];t.call(this,n),this.requestUpdate(i,a,e,!0,n)}}throw Error("Unsupported decorator location: "+i)};function pe(e){return(t,n)=>"object"==typeof n?ue(e,t,n):((e,t,n)=>{const i=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),i?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function me(e){return pe({...e,state:!0,attribute:!1})}function ge(e,t){return(t,n,i)=>((e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&"object"!=typeof t&&Object.defineProperty(e,t,n),n))(t,n,{get(){return(t=>t.renderRoot?.querySelector(e)??null)(this)}})}const _e={de:{entity_missing:"Entität {entity} nicht gefunden.",no_entity:"Bitte in der Konfiguration einen Sauger angeben (entity: vacuum.…).",entities_found:"{found} von {total} Entitäten gefunden",entities_missing:"Fehlt",required_missing:"Wichtige Entitäten fehlen. Läuft das Add-on mit discovery_set: all?",no_map:"Noch keine Karte. Sie erscheint, sobald der Roboter seine gespeicherte Karte hochgeladen hat.",battery:"Akku",scope_all:"Ganze Wohnung",scope_rooms:"Räume",rooms_hint:"Räume auf der Karte oder hier antippen",mode:"Modus",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius wählt Saugkraft und Wasser selbst.",cleangenius_mode:"Ablauf",route:"Route",mopping_type:"Wischart",track_live:"Fahrweg",track_title:"Fahrweg",track_none:"Für diese Reinigung ist kein Fahrweg gespeichert.",track_loading:"Fahrweg wird geladen …",track_other_map:"Der Fahrweg gehört zu einer anderen Karte (Etage).",track_note:"Aus der Position des Roboters, etwa alle 2 Sekunden: Ecken sind abgerundet.",customized_active:"Raumweise Einstellungen sind an: Jeder Raum reinigt mit eigenem Modus, eigener Saugkraft und eigenem Wasser.",room_settings:"Räume einstellen",suction:"Saugkraft",water:"Wasser",repeats:"Durchgänge",max:"Max",clean_all:"Alles reinigen",clean_rooms:"{count} Räume reinigen",clean_room:"1 Raum reinigen",pause:"Pause",resume:"Fortsetzen",stop:"Stopp",dock:"Zur Station",locate:"Finden",skip:"Bereich überspringen",clear_warning:"Bestätigen",progress:"Fortschritt",now_in:"Gerade in {room}",locked:"Während der Reinigung gesperrt",failed:"Befehl fehlgeschlagen: {error}",problem:"Problem",statistics:"Statistik",stat_count:"Reinigungen",stat_area:"Fläche gesamt",stat_time:"Zeit gesamt",stat_since:"Erste Reinigung",avg_area:"Ø Fläche",avg_time:"Ø Dauer",avg_note:"Mittel aus {count} vollständigen Reinigungen",chart_title:"Gereinigte Fläche der letzten {count} Reinigungen (m²)",chart_hint:"Balken antippen für Details",aborted_legend:"Schraffiert: abgebrochen",recent:"Letzte Reinigungen",aborted:"Abgebrochen",finished:"Fertig",blocked_one:"1 Raum nicht erreicht",blocked_many:"{count} Räume nicht erreicht",no_history:"Noch keine Reinigungen gespeichert.",target_rooms:"Räume",target_zones:"Zone",target_point:"Punkt",zone_hint:"Rechteck auf der Karte aufziehen oder antippen",zones_clear:"Zonen löschen",point_hint:"Punkt auf der Karte antippen",clean_zones:"{count} Zonen reinigen",clean_zone:"1 Zone reinigen",clean_spot:"Hier reinigen",goto:"Hinfahren",need_zone:"Erst eine Zone aufziehen",need_point:"Erst einen Punkt wählen",maintenance:"Wartung",station:"Station",close:"Schließen",reset:"Zurücksetzen",reset_confirm:"Wirklich?",hours_left:"noch {hours} h",due:"Fällig",soon:"Bald fällig",resets_disabled:"Einige Knöpfe zum Zurücksetzen sind in Home Assistant deaktiviert. Am Gerät unter „Entitäten“ aktivieren.",open_device:"Gerät öffnen",care:"Pflege: Station und Verbrauchsteile",open_panel:"In der Seitenleiste öffnen",wash:"Mopps waschen",dry:"Mopps trocknen",empty:"Absaugen",clean_washboard:"Waschbrett reinigen",drying_now:"Trocknet, noch {minutes} min",auto_empty_mode:"Automatisch absaugen",drying_time:"Trockenzeit",washing_mode:"Mopp-Wäsche",water_temperature:"Wassertemperatur",detergent_a:"Reinigungsmittel zugeben",clean_water_tank_status:"Frischwasser",dirty_water_tank_status:"Schmutzwasser",dust_bag_status:"Staubbeutel",detergent_status:"Reinigungsmittel",mop_pad:"Mopps",self_wash_base_status:"Station",auto_empty_status:"Absaugstation",editor_entity:"Sauger (vom Add-on MOVA Local)",editor_name:"Name (optional)",editor_view:"Ansicht",view_voll:"Voll: Karte der Wohnung und alle Einstellungen",view_kompakt:"Kompakt: Status, Start, Favoriten",credit:"Daten und Steuerung kommen vom Add-on",group_basis:"Grundfunktionen",group_reinigung:"Reinigung",group_karte:"Karte",group_station:"Station",group_wartung:"Wartung",group_statistik:"Statistik",group_komfort:"Komfort",favorites:"Favoriten",favorite_add:"Als Favorit",favorite_save_title:"Favorit speichern",favorite_name:"Name",favorite_save:"Speichern",favorite_same_name:"Ein Favorit mit diesem Namen wird ersetzt.",favorite_start:"Starten",favorite_plan:"Planen …",favorite_delete:"Löschen",favorite_delete_confirm:"Wirklich löschen?",plan:"Planen",plan_title:"Lauf planen",plan_at:"Start am",plan_plus:"+{hours} Std.",plan_tomorrow:"Morgen {time}",plan_button:"Planen",plan_past:"Der Zeitpunkt liegt in der Vergangenheit.",plan_settings:"Beim Start werden die Einstellungen von jetzt gesetzt.",planned:"Geplant",plan_delete:"Geplanten Lauf löschen",plan_delete_confirm:"Löschen?",today:"Heute",tomorrow:"Morgen",job_rooms:"{count} Räume",job_room:"1 Raum",job_zones:"{count} Zonen",job_zone:"1 Zone",job_spot:"Punkt",no_integration:"Favoriten und Planen brauchen die Integration MOVA Cockpit für diesen Sauger."},en:{entity_missing:"Entity {entity} not found.",no_entity:"Please set a vacuum in the configuration (entity: vacuum.…).",entities_found:"{found} of {total} entities found",entities_missing:"Missing",required_missing:"Important entities are missing. Does the add-on run with discovery_set: all?",no_map:"No map yet. It appears once the robot has uploaded its saved map.",battery:"Battery",scope_all:"Whole home",scope_rooms:"Rooms",rooms_hint:"Tap rooms on the map or here",mode:"Mode",cleangenius:"CleanGenius",cleangenius_active:"CleanGenius picks suction and water itself.",cleangenius_mode:"Sequence",route:"Route",mopping_type:"Mopping type",track_live:"Path",track_title:"Path",track_none:"No path stored for this cleaning.",track_loading:"Loading path …",track_other_map:"The path belongs to another map (floor).",track_note:"From the robot's position about every 2 seconds: corners are rounded.",customized_active:"Customized cleaning is on: each room uses its own mode, suction and water.",room_settings:"Room settings",suction:"Suction",water:"Water",repeats:"Passes",max:"Max",clean_all:"Clean everything",clean_rooms:"Clean {count} rooms",clean_room:"Clean 1 room",pause:"Pause",resume:"Resume",stop:"Stop",dock:"Dock",locate:"Locate",skip:"Skip area",clear_warning:"Dismiss",progress:"Progress",now_in:"Now in {room}",locked:"Locked while cleaning",failed:"Command failed: {error}",problem:"Problem",statistics:"Statistics",stat_count:"Cleanings",stat_area:"Total area",stat_time:"Total time",stat_since:"First cleaning",avg_area:"Avg. area",avg_time:"Avg. duration",avg_note:"Average of {count} complete cleanings",chart_title:"Area cleaned in the last {count} cleanings (m²)",chart_hint:"Tap a bar for details",aborted_legend:"Hatched: aborted",recent:"Recent cleanings",aborted:"Aborted",finished:"Done",blocked_one:"1 room not reached",blocked_many:"{count} rooms not reached",no_history:"No cleanings stored yet.",target_rooms:"Rooms",target_zones:"Zone",target_point:"Point",zone_hint:"Drag a rectangle on the map or tap it",zones_clear:"Clear zones",point_hint:"Tap a point on the map",clean_zones:"Clean {count} zones",clean_zone:"Clean 1 zone",clean_spot:"Clean here",goto:"Go there",need_zone:"Draw a zone first",need_point:"Pick a point first",maintenance:"Maintenance",station:"Station",close:"Close",reset:"Reset",reset_confirm:"Sure?",hours_left:"{hours} h left",due:"Due",soon:"Due soon",resets_disabled:"Some reset buttons are disabled in Home Assistant. Enable them on the device under “Entities”.",open_device:"Open device",care:"Care: station and consumables",open_panel:"Open in the sidebar",wash:"Wash mops",dry:"Dry mops",empty:"Empty bin",clean_washboard:"Clean washboard",drying_now:"Drying, {minutes} min left",auto_empty_mode:"Auto empty",drying_time:"Drying time",washing_mode:"Mop washing",water_temperature:"Water temperature",detergent_a:"Add detergent",clean_water_tank_status:"Clean water",dirty_water_tank_status:"Dirty water",dust_bag_status:"Dust bag",detergent_status:"Detergent",mop_pad:"Mops",self_wash_base_status:"Station",auto_empty_status:"Auto empty",editor_entity:"Vacuum (from the MOVA Local add-on)",editor_name:"Name (optional)",editor_view:"View",view_voll:"Full: map of the home and all settings",view_kompakt:"Compact: status, start, favourites",credit:"Data and control come from the add-on",group_basis:"Basics",group_reinigung:"Cleaning",group_karte:"Map",group_station:"Station",group_wartung:"Maintenance",group_statistik:"Statistics",group_komfort:"Comfort",favorites:"Favourites",favorite_add:"Add favourite",favorite_save_title:"Save favourite",favorite_name:"Name",favorite_save:"Save",favorite_same_name:"A favourite with this name will be replaced.",favorite_start:"Start",favorite_plan:"Schedule …",favorite_delete:"Delete",favorite_delete_confirm:"Really delete?",plan:"Schedule",plan_title:"Schedule run",plan_at:"Start at",plan_plus:"+{hours} h",plan_tomorrow:"Tomorrow {time}",plan_button:"Schedule",plan_past:"This time is in the past.",plan_settings:"The current settings are applied at the start.",planned:"Scheduled",plan_delete:"Delete scheduled run",plan_delete_confirm:"Delete?",today:"Today",tomorrow:"Tomorrow",job_rooms:"{count} rooms",job_room:"1 room",job_zones:"{count} zones",job_zone:"1 zone",job_spot:"Spot",no_integration:"Favourites and scheduling need the MOVA Cockpit integration for this vacuum."}},fe={de:{unknown:"Unbekannt",idle:"Bereit",paused:"Pausiert",error:"Fehler",sweeping:"Saugt",mopping:"Wischt",sweeping_and_mopping:"Saugt und wischt",returning:"Fährt zur Station",returning_to_wash:"Fährt zum Mopp-Waschen",returning_install_mop:"Holt die Mopps",returning_remove_mop:"Legt die Mopps ab",returning_auto_empty:"Fährt zum Absaugen",returning_to_drain:"Fährt zum Entleeren",charging:"Lädt",charging_completed:"Geladen",smart_charging:"Lädt (intelligent)",intelligent_recharging:"Lädt nach",drying:"Trocknet die Mopps",washing:"Wäscht die Mopps",washing_paused:"Mopp-Waschen pausiert",auto_emptying:"Saugt den Staubbehälter ab",emptying:"Leert",building:"Erstellt die Karte",upgrading:"Aktualisiert",station_reset:"Station wird zurückgesetzt",water_check:"Prüft das Wasser",clean_add_water:"Füllt Wasser nach",clean_summon:"Saugt (gerufen)",remote_control:"Fernsteuerung",second_cleaning:"Nachwischen",spot_cleaning:"Spot-Reinigung",waiting_for_task:"Wartet auf Auftrag",station_cleaning:"Reinigt die Station",draining:"Entleert",auto_water_draining:"Entleert Wasser",dust_bag_drying:"Trocknet den Staubbeutel",dust_bag_drying_paused:"Staubbeutel-Trocknung pausiert",heading_to_extra_cleaning:"Fährt zur Zusatzreinigung",extra_cleaning:"Zusatzreinigung",shortcut:"Kurzbefehl",initial_deep_cleaning:"Erste Tiefenreinigung",initial_deep_cleaning_paused:"Tiefenreinigung pausiert",sanitizing:"Desinfiziert",sanitizing_with_dry:"Desinfiziert und trocknet",changing_mop:"Wechselt die Mopps",changing_mop_paused:"Mopp-Wechsel pausiert",installing_mop:"Setzt die Mopps ein",uninstalling_mop:"Legt die Mopps ab",entering_dock:"Fährt in die Station",leaving_dock:"Verlässt die Station",clean_water_tank_not_installed:"Frischwassertank fehlt",clean_water_tank_low_water:"Frischwasser fast leer",dirty_water_tank_not_installed_or_full:"Schmutzwassertank voll oder nicht eingesetzt",detergent_low_detergent:"Reinigungsmittel fast leer",dust_bag_not_installed:"Staubbeutel fehlt",dust_bag_check:"Staubbeutel prüfen",low_water:"Wenig Wasser"},en:{idle:"Ready",returning:"Returning to dock",charging_completed:"Charged",auto_emptying:"Emptying dust bin",washing:"Washing mops",drying:"Drying mops"}},ve={de:{sweeping:"Saugen",mopping:"Wischen",sweeping_and_mopping:"Saugen & Wischen",mopping_after_sweeping:"Erst saugen, dann wischen",quiet:"Leise",standard:"Standard",strong:"Stark",turbo:"Turbo",slightly_dry:"Leicht feucht",moist:"Feucht",wet:"Nass",off:"Aus",routine_cleaning:"Routine",deep_cleaning:"Gründlich",quick:"Schnell",intensive:"Intensiv",vacuum_and_mop:"Saugen & Wischen",mop_after_vacuum:"Erst saugen, dann wischen",daily:"Täglich",accurate:"Genau",intelligent:"Intelligent",low_frequency:"Seltener",high_frequency:"Häufiger",light:"Leicht",deep:"Gründlich",ultra_washing:"Intensiv",normal:"Normal",mild:"Lauwarm",warm:"Warm",hot:"Heiß"},en:{sweeping:"Vacuum",mopping:"Mop",sweeping_and_mopping:"Vacuum & mop",mopping_after_sweeping:"Vacuum, then mop",quiet:"Quiet",standard:"Standard",strong:"Strong",turbo:"Turbo",slightly_dry:"Slightly damp",moist:"Damp",wet:"Wet",off:"Off",routine_cleaning:"Routine",deep_cleaning:"Deep",quick:"Quick",intensive:"Intensive",vacuum_and_mop:"Vacuum & mop",mop_after_vacuum:"Vacuum, then mop",daily:"Daily",accurate:"Accurate",intelligent:"Smart",low_frequency:"Less often",high_frequency:"More often",light:"Light",deep:"Deep",ultra_washing:"Intense",normal:"Normal",mild:"Mild",warm:"Warm",hot:"Hot"}};function be(e,t){return ve[ke(e)][t]??Se(t)}const $e={de:{main_brush:"Hauptbürste",side_brush:"Seitenbürste",filter:"Filter",sensor:"Sensoren",wheel:"Räder",mop_pad:"Mopp-Pads",silver_ion:"Silberionen",tank_filter:"Tankfilter",squeegee:"Abzieher",detergent:"Reinigungsmittel",dirty_water_channel:"Schmutzwasserkanal",deodorizer:"Geruchsfilter",water_outlet_filter:"Wasserauslassfilter",onboard_dirty_water_tank:"Schmutzwassertank im Roboter",fluffing_roller:"Flusenwalze",roller_mop_filter:"Rollenmopp-Filter",track_cleaning:"Schienen reinigen",washboard_cleaning:"Waschbrett reinigen",filter_cleaning:"Filter reinigen",antiscalant:"Entkalker"},en:{main_brush:"Main brush",side_brush:"Side brush",filter:"Filter",sensor:"Sensors",wheel:"Wheels",mop_pad:"Mop pads",silver_ion:"Silver ion",tank_filter:"Tank filter",squeegee:"Squeegee",detergent:"Detergent",dirty_water_channel:"Dirty water channel",deodorizer:"Deodorizer",water_outlet_filter:"Water outlet filter",onboard_dirty_water_tank:"Onboard dirty water tank",fluffing_roller:"Fluffing roller",roller_mop_filter:"Roller mop filter",track_cleaning:"Track cleaning",washboard_cleaning:"Washboard cleaning",filter_cleaning:"Filter cleaning",antiscalant:"Antiscalant"}};const ye={de:{cleaning:"Ganze Wohnung",room_cleaning:"Räume",zone_cleaning:"Zone",spot_cleaning:"Punkt",fast_mapping:"Kartierung",default_mode:"Standard",customized_cleaning:"Raumweise",cleangenius:"CleanGenius",water_stain_cleaning:"Wasserflecken",other:"Sonstiges"},en:{cleaning:"Whole home",room_cleaning:"Rooms",zone_cleaning:"Zone",spot_cleaning:"Spot",default_mode:"Standard",customized_cleaning:"Per room"}};const xe={de:{installed:"Eingesetzt",not_installed:"Nicht eingesetzt",low_water:"Wenig Wasser",not_installed_or_full:"Voll oder nicht eingesetzt",check:"Prüfen",disabled:"Aus",low_detergent:"Fast leer",mop_installed:"Eingesetzt",in_station:"In der Station",idle:"Bereit",washing:"Wäscht",drying:"Trocknet",returning:"Fährt zurück",paused:"Pausiert",clean_add_water:"Füllt Wasser nach",returning_to_drain:"Fährt zum Entleeren",returning_for_dry_mop:"Fährt zum Trocknen",active:"Läuft",not_performed:"Nicht ausgeführt"},en:{installed:"Installed",not_installed:"Not installed",not_installed_or_full:"Full or not installed",low_detergent:"Almost empty",in_station:"In the station",idle:"Ready",active:"Running"}};function we(e,t){return xe[ke(e)][t]??Se(t)}function ke(e){return(e?.locale?.language??e?.language??"de").startsWith("de")?"de":"en"}function ze(e,t,n={}){let i=_e[ke(e)][t]??_e.de[t];for(const[e,t]of Object.entries(n))i=i.replace(`{${e}}`,String(t));return i}function Se(e){const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}function Me(e,t){return fe[ke(e)][t]??Se(t)}function Ae(e){switch(e){case"cleaning":case"returning":return"active";case"docked":return"ok";case"paused":return"warn";case"error":return"error";default:return"idle"}}const Re={entity:"editor_entity",name:"editor_name",ansicht:"editor_view"};class De extends le{setConfig(e){this._config=e}render(){return this.hass&&this._config?B`<ha-form
      .hass=${this.hass}
      .data=${{ansicht:"voll",...this._config}}
      .schema=${e=this.hass,[{name:"entity",required:!0,selector:{entity:{domain:"vacuum"}}},{name:"name",selector:{text:{}}},{name:"ansicht",selector:{select:{mode:"list",options:["voll","kompakt"].map(t=>({value:t,label:ze(e,`view_${t}`)}))}}}]}
      .computeLabel=${e=>ze(this.hass,Re[e.name])}
      @value-changed=${this._changed}
    ></ha-form>
    <p class="credit">
      ${ze(this.hass,"credit")}
      <a href="https://github.com/JustAnotherPU/mova-local-ha" target="_blank" rel="noreferrer">MOVA Local</a>
      (JustAnotherPU)
    </p>`:B``;var e}_changed(e){const t={...e.detail.value};t.name||delete t.name,"kompakt"!==t.ansicht&&delete t.ansicht,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}}De.styles=s`
    .credit {
      margin: 16px 0 0;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .credit a {
      color: var(--primary-color);
    }
  `,e([pe({attribute:!1})],De.prototype,"hass",void 0),e([me()],De.prototype,"_config",void 0);const Ee=s`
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
`,Te=s`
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
`,Ce={basis:{state:["sensor","state"],task_status:["sensor","task_status"],battery_level:["sensor","battery_level"],charging_status:["sensor","charging_status"],error:["sensor","error"],problem:["binary_sensor","problem"],clear_warning:["button","clear_warning"]},reinigung:{cleaning_mode:["select","cleaning_mode"],suction_level:["select","suction_level"],max_suction_power:["switch","max_suction_power"],mop_pad_humidity:["select","mop_pad_humidity"],wetness_level:["number","wetness_level"],cleangenius:["select","cleangenius"],cleangenius_mode:["select","cleangenius_mode"],cleaning_route:["select","cleaning_route"],mopping_type:["select","mopping_type"],mop_temperature:["select","mop_temperature"],cleaning_progress:["sensor","cleaning_progress"],cleaning_time:["sensor","cleaning_time"],cleaned_area:["sensor","cleaned_area"],current_room:["sensor","current_room"],skip_current_area:["button","skip_current_area"],mop_again_dirty_areas:["button","mop_again_dirty_areas"],customized_cleaning:["switch","customized_cleaning"],shortcuts:["sensor","shortcuts"]},karte:{map:["camera","map"]},station:{self_wash_base_status:["sensor","self_wash_base_status"],clean_water_tank_status:["sensor","clean_water_tank_status"],dirty_water_tank_status:["sensor","dirty_water_tank_status"],dust_bag_status:["sensor","dust_bag_status"],detergent_status:["sensor","detergent_status"],auto_empty_status:["sensor","auto_empty_status"],drying_progress:["sensor","drying_progress"],drying_left:["sensor","drying_left"],mop_pad:["sensor","mop_pad"],self_clean:["button","self_clean"],manual_drying:["button","manual_drying"],start_auto_empty:["button","start_auto_empty"],auto_empty_mode:["select","auto_empty_mode"],drying_time:["select","drying_time"],washing_mode:["select","washing_mode"],water_temperature:["select","water_temperature"],detergent_a:["switch","detergent_a"]},wartung:{main_brush_left:["sensor","main_brush_left"],main_brush_time_left:["sensor","main_brush_time_left"],side_brush_left:["sensor","side_brush_left"],side_brush_time_left:["sensor","side_brush_time_left"],filter_left:["sensor","filter_left"],filter_time_left:["sensor","filter_time_left"],sensor_dirty_left:["sensor","sensor_dirty_left"],sensor_dirty_time_left:["sensor","sensor_dirty_time_left"],wheel_dirty_left:["sensor","wheel_dirty_left"],wheel_dirty_time_left:["sensor","wheel_dirty_time_left"],antiscalant:["sensor","antiscalant"],maintenance:["binary_sensor","maintenance"],reset_main_brush:["button","reset_main_brush"],reset_side_brush:["button","reset_side_brush"],reset_filter:["button","reset_filter"],reset_sensor:["button","reset_sensor"],reset_wheel:["button","reset_wheel"],reset_antiscalant:["button","reset_antiscalant"]},statistik:{cleaning_count:["sensor","cleaning_count"],total_cleaned_area:["sensor","total_cleaned_area"],total_cleaning_time:["sensor","total_cleaning_time"],first_cleaning_date:["sensor","first_cleaning_date"],cleaning_history:["sensor","cleaning_history"]},komfort:{dnd:["switch","dnd"],volume:["number","volume"],child_lock:["switch","child_lock"],schedules:["sensor","schedules"]}},We=["state","battery_level","cleaning_mode","map"];function Fe(e){return e.slice(e.indexOf(".")+1)}function Pe(e,t,n,i){const a=`${n}.${t.prefix}_${i}`;return a in e.states?a:function(e,t){const n=e.entities?.[t]?.device_id;return n?Object.values(e.entities??{}).filter(e=>e.device_id===n).map(e=>e.entity_id):[]}(e,t.vacuum).find(t=>t.startsWith(`${n}.`)&&t.endsWith(`_${i}`)&&t in e.states)}function Le(e,t){const n={vacuum:t,prefix:Fe(t)},i={},a=[];for(const t of Object.values(Ce))for(const[r,[s,o]]of Object.entries(t)){const t=Pe(e,n,s,o);t?i[r]=t:a.push(r)}return{...n,ids:i,missing:a}}function Oe(e){return Object.keys(e.states).filter(e=>e.startsWith("vacuum.")).sort((t,n)=>Number(`camera.${Fe(n)}_map`in e.states)-Number(`camera.${Fe(t)}_map`in e.states))}function je(e){const t=new Set;for(const n of Object.values(e.states)){const i=n.attributes?.sauger;n.entity_id.startsWith("sensor.")&&"string"==typeof i&&"favoriten"in n.attributes&&i in e.states&&t.add(i)}const n=Oe(e).filter(n=>!t.has(n)&&`camera.${Fe(n)}_map`in e.states),i=t=>String(e.states[t]?.attributes?.friendly_name??Fe(t)),a=(e,t)=>i(e).localeCompare(i(t));return[...[...t].sort(a).map(e=>({vacuum:e,name:i(e),configured:!0})),...n.sort(a).map(e=>({vacuum:e,name:i(e),configured:!1}))]}const He="ds-mova",Ne=U`<defs>
  <radialGradient id="${He}-top" cx="0.3" cy="0.15" r="0.95">
    <stop offset="0" stop-color="#ffffff"></stop>
    <stop offset="0.6" stop-color="#f3f2ef"></stop>
    <stop offset="1" stop-color="#dcd9d3"></stop>
  </radialGradient>
  <linearGradient id="${He}-side" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#d3d0ca"></stop>
    <stop offset="0.3" stop-color="#f6f5f2"></stop>
    <stop offset="0.7" stop-color="#eceae5"></stop>
    <stop offset="1" stop-color="#b9b5ae"></stop>
  </linearGradient>
  <linearGradient id="${He}-blende" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3b3c40"></stop>
    <stop offset="1" stop-color="#141517"></stop>
  </linearGradient>
  <linearGradient id="${He}-modul" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#55565b"></stop>
    <stop offset="1" stop-color="#26272a"></stop>
  </linearGradient>
  <linearGradient id="${He}-front" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#eeece8"></stop>
    <stop offset="0.3" stop-color="#fdfcfa"></stop>
    <stop offset="1" stop-color="#ebe9e4"></stop>
  </linearGradient>
  <linearGradient id="${He}-flanke" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#dedbd5"></stop>
    <stop offset="1" stop-color="#c3bfb8"></stop>
  </linearGradient>
  <linearGradient id="${He}-nische" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#c9c6c0"></stop>
    <stop offset="0.35" stop-color="#e4e2dd"></stop>
    <stop offset="1" stop-color="#d6d3cd"></stop>
  </linearGradient>
  <linearGradient id="${He}-rampe" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e2dfd9"></stop>
    <stop offset="1" stop-color="#c8c4bd"></stop>
  </linearGradient>
  <radialGradient id="${He}-schatten" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" style="stop-color: var(--ds-img-shadow, rgba(0,0,0,.5))"></stop>
    <stop offset="1" style="stop-color: var(--ds-img-shadow, rgba(0,0,0,.5))" stop-opacity="0"></stop>
  </radialGradient>
  <radialGradient id="${He}-boden" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" style="stop-color: var(--ds-img-floor, rgba(237,201,110,.1))"></stop>
    <stop offset="1" style="stop-color: var(--ds-img-floor, rgba(237,201,110,.1))" stop-opacity="0"></stop>
  </radialGradient>
</defs>`;function Ie(e,t,n,i,a,r,s){const o=i*Math.sqrt(1-(a/n)**2);return`M${e-a} ${t+o+r} A${n} ${i} 0 0 0 ${e+a} ${t+o+r} L${e+a} ${t+o+s} A${n} ${i} 0 0 1 ${e-a} ${t+o+s} Z`}function Ve(e,t,n,i){const a=.3*n,r=.31*n,s=.27*n,o=t-.18*a,c=.11*n,l=.3*s;return U`
    <ellipse cx=${e} cy=${t+r+.55*a} rx=${1.1*n} ry=${.75*a} fill="url(#${He}-schatten)"></ellipse>
    <path d="M${e-.94*n} ${t+r} a${.94*n} ${a} 0 0 0 ${1.88*n} 0 v${.22*r} a${.94*n} ${a} 0 0 1 ${1.88*-n} 0 z"
      fill="#2a2a2c"></path>
    <path d="M${e-n} ${t} v${r} a${n} ${a} 0 0 0 ${2*n} 0 v${-r} z" fill="url(#${He}-side)"></path>
    <path d=${Ie(e,t,n,a,.5*n,.2*r,.86*r)} fill="url(#${He}-blende)"></path>
    <path d=${Ie(e,t,n,a,.5*n,.2*r,.86*r)} fill="none" stroke="#000" stroke-width=${.012*n}></path>
    <path d=${Ie(e,t,n,a,.36*n,.26*r,.8*r)} fill="#0e0e10"></path>
    <path d=${Ie(e,t,n,a,.2*n,.3*r,.76*r)} fill="url(#${He}-modul)" stroke="#6a6b70"
      stroke-width=${.008*n}></path>
    <circle cx=${e} cy=${t+a+.58*r} r=${.11*r} fill="#0c0c0d" stroke="#77787d" stroke-width=${.008*n}></circle>
    <path d=${Ie(e,t,n,a,.17*n,.36*r,.4*r)} fill="#8a8b90" opacity="0.6"></path>
    <ellipse cx=${e} cy=${t} rx=${n} ry=${a} fill="url(#${He}-top)"></ellipse>
    <ellipse cx=${e} cy=${t+.04*a} rx=${.93*n} ry=${.9*a} fill="none" stroke="#000" stroke-opacity="0.06"
      stroke-width=${.012*n}></ellipse>
    <path d="M${e-s} ${o} v${c} a${s} ${l} 0 0 0 ${2*s} 0 v${-c} z" fill="url(#${He}-side)"></path>
    <path d=${Ie(e,o,s,l,.72*s,.3*c,.72*c)} fill="#202123"></path>
    ${i?U`<path d="M${e-s} ${o+.95*c} a${s} ${l} 0 0 0 ${2*s} 0" fill="none" stroke=${i}
          stroke-width=${.025*n} stroke-linecap="round"></path>`:""}
    <ellipse cx=${e} cy=${o} rx=${s} ry=${l} fill="url(#${He}-top)"></ellipse>
    <ellipse cx=${e-.42*n} cy=${t-.4*a} rx=${.3*n} ry=${.2*a} fill="#fff" opacity="0.55"></ellipse>`}function Be(e,t){const n=58,i=142,a=12,r=140;return U`
    <ellipse cx="100" cy="192" rx="94" ry="14" fill="url(#${He}-boden)"></ellipse>
    <ellipse cx="104" cy="188" rx="72" ry="8" fill="url(#${He}-schatten)"></ellipse>
    <path d="M${34} ${194} L${62} ${180} H${148} L${162} ${194} Z" fill="url(#${He}-rampe)"></path>
    <path d="M${46} ${189} H${156} M${54} ${185} H${152}" stroke="#b5b1aa" stroke-width="0.8"
      stroke-dasharray="2 2.5"></path>
    <path d="M${141} ${18} L${156} ${12} V${176} L${141} ${182} Z" fill="url(#${He}-flanke)"></path>
    <path d="M${64} ${a} H${137} Q${i} ${a} ${i} ${18} L${156} ${12} Q${156} ${6} ${150} ${6}
      H${78} Z" fill="#f7f6f3"></path>
    <rect x=${134} y=${r} width=${16.4} height=${42} rx="3" fill="url(#${He}-flanke)"></rect>
    <path d="M${66} ${r} H${136} V${180} H${66} Z" fill="url(#${He}-nische)"></path>
    <path d="M${66} ${r} H${136} V${145} H${66} Z" fill="#000" opacity="0.12"></path>
    <rect x=${134} y=${r} width="5" height=${42} rx="2" fill="#f4f3ef"></rect>
    <path d="M${n} ${20} Q${n} ${a} ${66} ${a} H${134} Q${i} ${a} ${i} ${20} V${r} H${n} Z" fill="url(#${He}-front)"></path>
    <path d="M${60} ${19} H${140}" stroke="#000" stroke-opacity="0.08" stroke-width="0.8"></path>
    <rect x=${90} y=${11.5} width="20" height="2" rx="1" fill="#d7d4ce"></rect>
    <rect x=${93} y=${32} width="14" height="2.4" rx="1.2" fill="#b9b6b0"></rect>
    <path d="M${n} ${100} H${136} Q${143} ${100} ${143} ${107} V${133} Q${143} ${r} ${136} ${r} H${n} Z"
      fill="url(#${He}-front)" stroke="#000" stroke-opacity="0.09" stroke-width="0.8"></path>
    <path d="M${n} ${r} H${138}" stroke="#000" stroke-opacity="0.18" stroke-width="1.4"></path>
    <path d="M${n} ${141.2} H${138}" stroke="#fff" stroke-opacity="0.8" stroke-width="0.8"></path>
    <rect x=${n} y=${20} width="6" height=${120} fill="#fff" opacity="0.5"></rect>
    ${t?U`<circle cx=${100} cy=${26} r="1.8" fill=${t}></circle>`:""}
    ${e?Ve(94,164,52,t):""}`}function Ue(e,t,n){return U`<svg class="bild roboter-bild" viewBox="0 0 200 120" role="img" aria-label=${t}>
    ${Ne} ${Ve(100,44,88,n)}
  </svg>`}const Ke=new Set(["unavailable","unknown"]);function qe(e,t){if(!t)return;const n=e.states[t]?.state;return void 0===n||Ke.has(n)?void 0:n}function Ge(e,t){const n=qe(e,t);if(void 0===n)return;const i=Number(n);return Number.isFinite(i)?i:void 0}const Ze=[["main_brush","main_brush_left","main_brush_time_left","reset_main_brush"],["side_brush","side_brush_left","side_brush_time_left","reset_side_brush"],["filter","filter_left","filter_time_left","reset_filter"],["sensor","sensor_dirty_left","sensor_dirty_time_left","reset_sensor"],["wheel","wheel_dirty_left","wheel_dirty_time_left","reset_wheel"],["mop_pad","mop_pad_left","mop_pad_time_left","reset_mop_pad"],["silver_ion","silver_ion_left","silver_ion_time_left","reset_silver_ion"],["tank_filter","tank_filter_left","tank_filter_time_left","reset_tank_filter"],["squeegee","squeegee_left","squeegee_time_left","reset_squeegee"],["detergent","detergent_left","detergent_time_left","reset_detergent"],["dirty_water_channel","dirty_water_channel_dirty_left","dirty_water_channel_dirty_time_left","reset_dirty_water_channel"],["deodorizer","deodorizer_left","deodorizer_time_left","reset_deodorizer"],["water_outlet_filter","water_outlet_filter_dirty_left","water_outlet_filter_dirty_time_left","reset_water_outlet_filter"],["onboard_dirty_water_tank","onboard_dirty_water_tank_left","onboard_dirty_water_tank_time_left","reset_onboard_dirty_water_tank"],["fluffing_roller","fluffing_roller_dirty_left","fluffing_roller_dirty_time_left","reset_fluffing_roller"],["roller_mop_filter","roller_mop_filter_dirty_left","roller_mop_filter_dirty_time_left","reset_roller_mop_filter"],["track_cleaning","track_cleaning_left","track_cleaning_time_left","reset_track_cleaning"],["washboard_cleaning","washboard_cleaning_left","washboard_cleaning_time_left","reset_washboard_cleaning"],["filter_cleaning","filter_cleaning_left","filter_cleaning_time_left","reset_filter_cleaning"],["antiscalant","antiscalant","","reset_antiscalant"]];function Ye(e){return void 0===e?"ok":e<=5?"due":e<=20?"soon":"ok"}const Qe=new Set(["not_installed","low_water","not_installed_or_full","check","low_detergent","no_water_left","no_water_left_after_clean","no_water_for_clean","tank_not_installed"]),Je=["clean_water_tank_status","dirty_water_tank_status","dust_bag_status","detergent_status","mop_pad","self_wash_base_status","auto_empty_status"];function Xe(e){return void 0!==e&&Qe.has(e)}function et(e,t){const n=e.entities?.[t]?.device_id;return function(e){const t=(e??"").toLowerCase();return t.includes("e40")?"e40":t.includes("e30")?"e30":"allgemein"}((n?e.devices?.[n]?.model:void 0)??String(e.states[t]?.attributes.friendly_name??t))}function tt(e){return"cleaning"===e||"returning"===e?"var(--ds-gold, #edc96e)":void 0}function nt(e,t){return void 0===e?"mdi:battery-unknown":`mdi:battery${t?"-charging":""}${e>=95?"":`-${Math.max(10,10*Math.round(e/10))}`}`}function it(e,t,n){const i=e.states[t.vacuum],a=qe(e,t.ids.state),r=Ge(e,t.ids.battery_level),s="charging"===a||"smart_charging"===a,o="docked"===i?.state||s||"idle"===a,c=qe(e,t.ids.self_wash_base_status);return B`<div class="hero">
    <div class="hero-text">
      <div class="hero-name">${n}</div>
      <div class="status">
        <span class="dot ${Ae(i?.state)}"></span>
        <span class="state-text">${Me(e,a??i?.state??"unavailable")}</span>
      </div>
      ${void 0===r?q:B`<div class="hero-figure" title=${ze(e,"battery")}>
            <span class="hero-number">${r}</span><span class="hero-unit">%</span>
            <ha-icon .icon=${nt(r,s)}></ha-icon>
          </div>
          <div class="hero-meter ${r<=20?"low":""}"><div style="width: ${Math.max(0,Math.min(100,r))}%"></div></div>`}
      ${c&&"idle"!==c?B`<div class="hero-note">${ze(e,"self_wash_base_status")}: ${we(e,c)}</div>`:q}
    </div>
    <div class="hero-pic">${function(e,t,n,i){return U`<svg class="bild station-bild" viewBox="0 0 200 206" role="img" aria-label=${t}>
    ${Ne}
    ${n?Be(!0,i):U`<g transform="translate(30 -2) scale(0.88)">${Be(!1,i)}</g>`}
    ${n?"":Ve(56,170,46,i)}
  </svg>`}(et(e,t.vacuum),n,o,tt(i?.state))}</div>
  </div>`}function at(e,t){const n=(i=function(e,t){const n=[];for(const[i,a,r,s]of Ze){const o=Pe(e,t,"sensor",a);if(!o)continue;const c=Ge(e,o);n.push({part:i,percent:c,hours:r?Ge(e,Pe(e,t,"sensor",r)):void 0,level:Ye(c),reset:Pe(e,t,"button",s)})}return n}(e,t),i.some(e=>"due"===e.level)?"due":i.some(e=>"soon"===e.level)?"soon":"ok");var i;return"ok"!==n?n:function(e,t){return Je.some(n=>Xe(qe(e,t.ids[n])))}(e,t)?"soon":"ok"}const rt="/mova-cockpit",st=["steuerung","pflege","einstellungen","statistik"];function ot(e,t){const n=new URLSearchParams;return e&&n.set("sauger",e),n.set("tab",t),`${rt}?${n}`}const ct=s`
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
`,lt=s`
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
`;class dt extends le{constructor(){super(...arguments),this._robotKey=""}static getConfigElement(){return document.createElement("mova-card-editor")}static getStubConfig(e){return{entity:Oe(e)[0]??""}}setConfig(e){if(!e||"string"!=typeof e.entity||!e.entity.startsWith("vacuum."))throw new Error("entity: vacuum.… fehlt / missing");this._config=e,this._robotKey=""}get _compact(){return"kompakt"===this._config?.ansicht}getCardSize(){return this._compact?4:12}getGridOptions(){return this._compact?{columns:6,min_columns:6,rows:"auto"}:{columns:12,min_columns:6,rows:"auto"}}_resolved(e){const t=`${this._config.entity}|${Object.keys(e.states).length}|${Object.keys(e.entities??{}).length}`;return this._robot&&t===this._robotKey||(this._robot=Le(e,this._config.entity),this._robotKey=t),this._robot}_open(e){history.pushState(null,"",ot(this._config.entity,e)),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}willUpdate(){this.hass&&this.toggleAttribute("hell",!1===this.hass.themes?.darkMode)}render(){const e=this.hass,t=this._config;if(!e||!t)return q;const n=e.states[t.entity];if(!n)return B`<ha-card><div class="warning">${ze(e,"entity_missing",{entity:t.entity})}</div></ha-card>`;const i=this._resolved(e),a=t.name??n.attributes.friendly_name??i.prefix;return B`<ha-card class=${this._compact?"compact":""}>
      ${function(e,t,n,i=q){const a=e.states[t.vacuum],r=qe(e,t.ids.state),s=Ge(e,t.ids.battery_level),o=nt(s,"charging"===r||"smart_charging"===r);return B`<div class="header">
    <div class="avatar">${Ue(et(e,t.vacuum),n,tt(a?.state))}</div>
    <div class="title">
      <div class="name">${n}</div>
      <div class="status">
        <span class="dot ${Ae(a?.state)}"></span>
        <span class="state-text">${Me(e,r??a?.state??"unavailable")}</span>
        ${void 0===s?q:B`<span class="battery" title=${ze(e,"battery")}>
              <ha-icon .icon=${o}></ha-icon>${s} %
            </span>`}
      </div>
    </div>
    ${i}
  </div>`}(e,i,a,this._tools(e,i))}
      <mova-control .hass=${e} .vacuum=${t.entity} .mode=${this._compact?"kompakt":"voll"}></mova-control>
    </ha-card>`}_tools(e,t){const n=at(e,t),i=(e,t,n,i="")=>B`<button class="tool" data-tab=${e} title=${n} aria-label=${n} @click=${()=>this._open(e)}>
        <ha-icon icon=${t}></ha-icon>${i?B`<span class="badge ${i}"></span>`:q}
      </button>`;return B`<div class="tools">
      ${i("pflege","mdi:wrench-outline",ze(e,"care"),"ok"===n?"":n)}
      ${this._compact?i("steuerung","mdi:arrow-expand",ze(e,"open_panel")):t.ids.cleaning_count||t.ids.cleaning_history?i("statistik","mdi:chart-bar",ze(e,"statistics")):q}
    </div>`}}dt.styles=[Ee,Te,ct,lt,s`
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
    `],e([pe({attribute:!1})],dt.prototype,"hass",void 0),e([me()],dt.prototype,"_config",void 0);const ht=1,ut=3,pt=4;class mt{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}const gt={},_t=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends mt{constructor(e){if(super(e),e.type!==ut&&e.type!==ht&&e.type!==pt)throw Error("The `live` directive is not allowed on child or event bindings");if(!(e=>void 0===e.strings)(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===K||t===q)return t;const n=e.element,i=e.name;if(e.type===ut){if(t===n[i])return K}else if(e.type===pt){if(!!t===n.hasAttribute(i))return K}else if(e.type===ht&&n.getAttribute(i)===t+"")return K;return((e,t=gt)=>{e._$AH=t})(e),t}}),ft={main_brush:{care:"replace",view:"unten"},side_brush:{care:"replace",view:"unten"},filter:{care:"replace",view:"oben"},sensor:{care:"clean",view:"unten"},wheel:{care:"clean",view:"unten"},mop_pad:{care:"replace",view:"unten"},fluffing_roller:{care:"clean",view:"unten"},roller_mop_filter:{care:"clean",view:"unten"},filter_cleaning:{care:"clean",view:"oben"},onboard_dirty_water_tank:{care:"clean",view:"oben"},silver_ion:{care:"replace",view:"station"},tank_filter:{care:"replace",view:"station"},squeegee:{care:"replace",view:"station"},detergent:{care:"refill",view:"station"},dirty_water_channel:{care:"clean",view:"station"},deodorizer:{care:"replace",view:"station"},water_outlet_filter:{care:"clean",view:"station"},track_cleaning:{care:"clean",view:"station"},washboard_cleaning:{care:"clean",view:"station"},antiscalant:{care:"refill",view:"station"}},vt=[["clean_water_tank_status","clean_tank"],["dirty_water_tank_status","dirty_tank"],["dust_bag_status","dust_bag"],["detergent_status","detergent"]],bt=86400;function $t(e,t,n){if(void 0!==e&&t&&!(t<=0))return new Date(1e3*(n+60*e/t*bt))}const yt={main_brush:["unten","main_brush"],side_brush:["unten","side_brush"],sensor:["unten","sensor"],wheel:["unten","wheel"],mop_pad:["unten","mop_pad"],fluffing_roller:["unten","roller"],roller_mop_filter:["unten","roller"],filter:["oben","filter"],filter_cleaning:["oben","filter"],onboard_dirty_water_tank:["oben","onboard_tank"],silver_ion:["station","silver_ion"],tank_filter:["station","tank_filter"],squeegee:["station","squeegee"],detergent:["station","detergent"],dirty_water_channel:["station","channel"],deodorizer:["station","deodorizer"],water_outlet_filter:["station","outlet_filter"],track_cleaning:["station","track"],washboard_cleaning:["station","washboard"],antiscalant:["station","antiscalant"],clean_tank:["station","clean_tank"],dirty_tank:["station","dirty_tank"],dust_bag:["station","dust_bag"]},xt={main_brush:[80,80,40],side_brush:[36,44,24],sensor:[80,30,62],wheel:[80,92,70],mop_pad:[80,116,44],roller:[80,141,34],filter:[80,87,28],onboard_tank:[80,120,34],silver_ion:[52,41,16],tank_filter:[57,64,18],squeegee:[80,146,36],detergent:[111,95,16],channel:[116,137,16],deodorizer:[103,26,16],outlet_filter:[44,130,12],track:[80,138,58],washboard:[80,132,34],antiscalant:[49,95,16],clean_tank:[57,44,30],dirty_tank:[103,44,30],dust_bag:[80,95,22]},wt=(e,t)=>e===t?"piece hi":"piece";const kt={unten:function(e){return U`
    <circle class="body" cx="80" cy="80" r="70"></circle>
    <path class="front" d="M80 14 l-6 8 h12 z"></path>
    <g class=${wt("sensor",e)}>
      <rect x="34" y="24" width="12" height="6" rx="2"></rect>
      <rect x="114" y="24" width="12" height="6" rx="2"></rect>
      <rect x="15" y="58" width="6" height="12" rx="2"></rect>
      <rect x="139" y="58" width="6" height="12" rx="2"></rect>
    </g>
    <g class=${wt("wheel",e)}>
      <rect x="16" y="76" width="12" height="32" rx="5"></rect>
      <rect x="132" y="76" width="12" height="32" rx="5"></rect>
      <circle cx="80" cy="32" r="6"></circle>
    </g>
    <g class=${wt("side_brush",e)}>
      <path d="M36 44 L36 22 M36 44 L17 55 M36 44 L55 55" stroke-width="3" stroke-linecap="round"></path>
      <circle cx="36" cy="44" r="5"></circle>
    </g>
    <g class=${wt("main_brush",e)}>
      <rect x="46" y="72" width="68" height="16" rx="8"></rect>
      <path d="M52 84 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l4 6" fill="none"></path>
    </g>
    <g class=${wt("mop_pad",e)}>
      <circle cx="56" cy="116" r="16"></circle>
      <circle cx="104" cy="116" r="16"></circle>
      <circle class="inner" cx="56" cy="116" r="8"></circle>
      <circle class="inner" cx="104" cy="116" r="8"></circle>
    </g>
    <g class=${wt("roller",e)}>
      <rect x="52" y="136" width="56" height="10" rx="5"></rect>
      <path d="M60 136 v10 M70 136 v10 M80 136 v10 M90 136 v10 M100 136 v10" fill="none"></path>
    </g>`},oben:function(e){return U`
    <circle class="body" cx="80" cy="80" r="70"></circle>
    <path class="front" d="M80 14 l-6 8 h12 z"></path>
    <circle class="body" cx="80" cy="38" r="13"></circle>
    <circle class="body" cx="80" cy="38" r="6"></circle>
    <rect class="body" x="44" y="62" width="72" height="74" rx="10"></rect>
    <rect class="body" x="50" y="68" width="60" height="40" rx="6"></rect>
    <g class=${wt("filter",e)}>
      <rect x="58" y="74" width="44" height="26" rx="3"></rect>
      <path d="M64 74 v26 M70 74 v26 M76 74 v26 M82 74 v26 M88 74 v26 M94 74 v26" fill="none"></path>
    </g>
    <g class=${wt("onboard_tank",e)}>
      <rect x="50" y="112" width="60" height="18" rx="5"></rect>
      <path d="M56 123 q6 -5 12 0 t12 0 t12 0 t12 0" fill="none"></path>
    </g>`},station:function(e){return U`
    <rect class="body" x="28" y="8" width="104" height="154" rx="12"></rect>
    <g class=${wt("clean_tank",e)}>
      <rect x="36" y="16" width="42" height="56" rx="6"></rect>
      <path d="M40 30 q5 -4 10 0 t10 0 t10 0 t6 0" fill="none"></path>
    </g>
    <g class=${wt("silver_ion",e)}><rect x="47" y="33" width="10" height="18" rx="5"></rect></g>
    <g class=${wt("tank_filter",e)}>
      <rect x="44" y="60" width="26" height="8" rx="2"></rect>
      <path d="M50 60 v8 M56 60 v8 M62 60 v8" fill="none"></path>
    </g>
    <g class=${wt("dirty_tank",e)}>
      <rect x="82" y="16" width="42" height="56" rx="6"></rect>
      <path d="M86 50 q5 -4 10 0 t10 0 t10 0 t6 0" fill="none"></path>
    </g>
    <g class=${wt("deodorizer",e)}><rect x="92" y="22" width="22" height="8" rx="3"></rect></g>
    <rect class="body" x="36" y="78" width="88" height="34" rx="6"></rect>
    <g class=${wt("antiscalant",e)}>
      <rect x="42" y="86" width="14" height="22" rx="4"></rect><rect x="46" y="81" width="6" height="5" rx="1"></rect>
    </g>
    <g class=${wt("dust_bag",e)}>
      <path d="M64 84 h32 l-3 24 h-26 z"></path><path d="M72 84 v-3 h16 v3" fill="none"></path>
    </g>
    <g class=${wt("detergent",e)}>
      <rect x="104" y="86" width="14" height="22" rx="4"></rect><rect x="108" y="81" width="6" height="5" rx="1"></rect>
    </g>
    <rect class="body" x="36" y="120" width="88" height="36" rx="6"></rect>
    <g class=${wt("track",e)}>
      <rect x="31" y="118" width="4" height="40" rx="2"></rect>
      <rect x="125" y="118" width="4" height="40" rx="2"></rect>
    </g>
    <g class=${wt("outlet_filter",e)}>
      <rect x="39" y="124" width="10" height="12" rx="2"></rect><path d="M39 130 h10 M44 124 v12" fill="none"></path>
    </g>
    <g class=${wt("washboard",e)}>
      <rect x="52" y="124" width="56" height="16" rx="3"></rect>
      <path d="M58 124 v16 M64 124 v16 M70 124 v16 M76 124 v16 M82 124 v16 M88 124 v16 M94 124 v16 M100 124 v16" fill="none"></path>
    </g>
    <g class=${wt("squeegee",e)}><rect x="48" y="144" width="64" height="5" rx="2"></rect></g>
    <g class=${wt("channel",e)}><rect x="112" y="124" width="8" height="26" rx="3"></rect></g>`}};function zt(e,t){const n=yt[e];if(!n)return;const[i,a]=n,r=xt[a];return U`<svg class="illustration" viewBox="0 0 160 ${"station"===i?170:160}" role="img" aria-label=${t}>
    ${kt[i](a)}
    ${r?U`<circle class="ring" cx=${r[0]} cy=${r[1]} r=${r[2]}></circle>`:""}
  </svg>`}const St=new Set(["cleaning"]);function Mt(e){return Math.min(3,Math.max(1,Math.round(e)||1))}const At=e=>Math.max(-32767,Math.min(32767,Math.round(e)));function Rt(e){return{x:At(e.x),y:At(e.y)}}function Dt(e){let[t,n]=e[0]<=e[2]?[e[0],e[2]]:[e[2],e[0]],[i,a]=e[1]<=e[3]?[e[1],e[3]]:[e[3],e[1]];const r=(e,t)=>{if(t-e>100)return[e,t];const n=(e+t)/2;return[n-100,n+100]};return[t,n]=r(t,n),[i,a]=r(i,a),[At(t),At(i),At(n),At(a)]}const Et=(e,t,n)=>({domain:"vacuum",service:"send_command",data:{entity_id:e,command:t,params:n}});function Tt(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function Ct(e){return Array.isArray(e)?e.filter(e=>"number"==typeof e):[]}const Wt="mova_cockpit";function Ft(e,t){switch(t.ziel){case"raeume":{if(t.raumnamen?.length)return t.raumnamen.join(", ");const n=t.raeume?.length??0;return 1===n?ze(e,"job_room"):ze(e,"job_rooms",{count:n})}case"zonen":{const n=t.zonen?.length??0;return 1===n?ze(e,"job_zone"):ze(e,"job_zones",{count:n})}case"punkt":return ze(e,"job_spot");default:return ze(e,"scope_all")}}const Pt=e=>String(e).padStart(2,"0");function Lt(e){return`${e.getFullYear()}-${Pt(e.getMonth()+1)}-${Pt(e.getDate())}T${Pt(e.getHours())}:${Pt(e.getMinutes())}`}function Ot(e){const t=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(e);if(!t)return;const n=new Date(+t[1],+t[2]-1,+t[3],+t[4],+t[5]);return Number.isNaN(n.getTime())?void 0:n}function jt(e,t,n=0){return new Date(e.getFullYear(),e.getMonth(),e.getDate()+1,t,n)}const Ht=["area","minutes","count"],Nt={area:"total_cleaned_area",minutes:"total_cleaning_time",count:"cleaning_count"};function It(e,t){if("month"===t)return new Date(e.getFullYear(),e.getMonth(),1);const n=new Date(e.getFullYear(),e.getMonth(),e.getDate());return n.setDate(n.getDate()-(n.getDay()+6)%7),n}function Vt(e,t,n){return"month"===t?new Date(e.getFullYear(),e.getMonth()+n,1):new Date(e.getFullYear(),e.getMonth(),e.getDate()+7*n)}function Bt(e,t,n=12){const i=It(e,t);return Array.from({length:n},(e,a)=>({start:Vt(i,t,a-(n-1)).getTime(),area:0,minutes:0,count:0,current:a===n-1}))}function Ut(e,t,n){const i=It(new Date(t),n).getTime();return e.find(e=>e.start===i)}function Kt(e,t,n,i,a=12){if(!e)return;const r=Bt(n,i,a);let s=!1;for(const n of Ht){const a=t[n];for(const t of a&&e[a]||[]){if("number"!=typeof t.change||!Number.isFinite(t.start))continue;const e=Ut(r,t.start+432e5,i);e&&(e[n]+=Math.max(0,t.change),s=!0)}}return s?r:void 0}function qt(e,t){const n=new Map;for(const e of t)n.set(Math.round(e.start),{start:e.start,minutes:e.minutes,area:e.area,completed:e.completed});for(const t of e)n.set(Math.round(t.start),{start:t.start,minutes:t.minuten??0,area:t.flaeche??0,completed:t.fertig,rooms:t.raeume});return[...n.values()].sort((e,t)=>e.start-t.start)}function Gt(e,t,n,i=12){const a=Bt(t,n,i);for(const t of e){const e=Ut(a,1e3*t.start,n);e&&(e.area+=t.area,e.minutes+=t.minutes,e.count+=1)}return a}function Zt(e,t){return"minutes"===t?e.minutes/60:e[t]}function Yt(e){const t={area:0,minutes:0,count:0};for(const n of e)t.area+=n.area,t.minutes+=n.minutes,t.count+=n.count;return t}function Qt(e,t){const n=new Date(1e3*e),i=new Date(1e3*t),a=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()),r=Date.UTC(i.getFullYear(),i.getMonth(),i.getDate());return Math.round((r-a)/864e5)}const Jt={de:{menu:"Menü",tab_control:"Steuerung",tab_care:"Pflege",tab_settings:"Einstellungen",tab_stats:"Statistik",no_robot:"Kein Roboter gefunden. Die Seitenleiste zeigt die Roboter des Add-ons MOVA Local.",not_configured:"Die Integration MOVA Cockpit kennt diesen Roboter nicht: keine Favoriten, kein Archiv, keine Schätzung. Ist sie eingerichtet?",station:"Station",parts:"Teile",summary_due:"{count} fällig",summary_soon:"{count} bald fällig",summary_ok:"Alles in Ordnung",care_replace:"Wechseln",care_clean:"Reinigen",care_refill:"Nachfüllen",done_replace:"Gewechselt",done_clean:"Gereinigt",done_refill:"Nachgefüllt",last_replace:"Zuletzt gewechselt am {date}",last_clean:"Zuletzt gereinigt am {date}",last_refill:"Zuletzt nachgefüllt am {date}",confirm:"Zähler zurücksetzen?",hours_left:"noch {hours} h",due_at:"Fällig etwa am {date}",due:"Fällig",soon:"Bald fällig",estimate:"Schätzung aus {count} Reinigungen der letzten {days} Tage, im Mittel {minutes} min am Tag.",estimate_missing:"Für eine Schätzung des Termins braucht es Reinigungen aus mindestens drei Tagen.",reset_missing:"Einige Knöpfe zum Zurücksetzen sind in Home Assistant deaktiviert. Am Gerät unter „Entitäten“ aktivieren.",tips_note:"Hinweise sind allgemein gehalten; genaue Schritte stehen in der Anleitung des Roboters.",unavailable:"Gerade nicht verfügbar",period:"Zeitraum",from:"von",to:"bis",dnd_note:"Hier steht der erste Zeitraum von „Nicht stören“. Weitere Zeiträume aus der MOVA-App bleiben, wie sie sind.",settings_note:"Änderungen gehen sofort an den Roboter.",no_settings:"Keine Einstellungen gefunden. Läuft das Add-on mit discovery_set: all?",failed:"Befehl fehlgeschlagen: {error}",stat_count:"Reinigungen",stat_area:"Fläche gesamt",stat_time:"Zeit gesamt",stat_since:"Erste Reinigung",archive:"Archiv",archive_count:"{count} Reinigungen gesammelt, die älteste vom {date}.",archive_empty:"Das Archiv ist noch leer. Es sammelt ab jetzt jede Reinigung, auch über die 20 des Add-ons hinaus.",station_actions:"Station bedienen",rooms:"Räume",rooms_custom:"Raumweise Einstellungen",rooms_custom_help:"An: Jeder Raum reinigt mit seinen eigenen Werten von unten. Aus: Für alle Räume gelten die Einstellungen der Steuerung.",rooms_off_note:"Die Werte gelten erst, wenn „Raumweise Einstellungen“ an ist; ändern lassen sie sich auch nur dann.",rooms_order_note:"Die Reihenfolge gilt, wenn die ganze Wohnung oder mehrere Räume auf einmal gereinigt werden.",rooms_order_reset:"Reihenfolge zurücksetzen",rooms_pending:"Wird übernommen, sobald der Roboter seine Karte neu hochlädt …",rooms_loading:"Räume werden geladen …",rooms_other:"Raumeinstellungen gibt es hier nur für {robot}: MOVA Local liefert sie bei mehreren Robotern nur für den ersten. Für diesen Roboter bitte die MOVA-App nehmen.",rooms_no_addon:"Das Add-on MOVA Local antwortet nicht. Adresse prüfen: Einstellungen → Geräte & Dienste → MOVA → Neu konfigurieren.",rooms_no_map:"Der Roboter hat noch keine Karte hochgeladen.",rooms_unclear:"Unklar, für welchen Roboter MOVA Local die Räume liefert: Die Räume passen zu keiner oder zu mehreren Karten.",rooms_unknown:"Die Integration MOVA Cockpit kennt diesen Roboter nicht.",rooms_err_off:"„Raumweise Einstellungen“ ist am Roboter aus.",rooms_err_refused:"Der Roboter hat die Änderung abgelehnt: {error}",rooms_err:"Änderung fehlgeschlagen: {error}",room_up:"Früher reinigen",room_down:"Später reinigen",room_edit:"Einstellungen von {room}",room_art:"Art",room_saugkraft:"Saugkraft",room_wasser:"Wasser",room_durchgaenge:"Durchgänge",room_art_0:"Saugen",room_art_1:"Wischen",room_art_2:"Saugen & Wischen",room_art_2_short:"Beides",room_saugkraft_0:"Leise",room_saugkraft_1:"Standard",room_saugkraft_2:"Stark",room_saugkraft_3:"Turbo",room_wasser_1:"Leicht feucht",room_wasser_2:"Feucht",room_wasser_3:"Nass",room_wasser_roh:"Wasser {value} von 32",ins_history:"Verlauf",ins_period:"Zeitraum",ins_weeks:"Wochen",ins_months:"Monate",ins_metric:"Kennzahl",ins_metric_area:"Fläche",ins_metric_minutes:"Zeit",ins_metric_count:"Anzahl",ins_chart_area_week:"Gereinigte Fläche je Woche (m²)",ins_chart_area_month:"Gereinigte Fläche je Monat (m²)",ins_chart_minutes_week:"Reinigungszeit je Woche (Stunden)",ins_chart_minutes_month:"Reinigungszeit je Monat (Stunden)",ins_chart_count_week:"Reinigungen je Woche",ins_chart_count_month:"Reinigungen je Monat",ins_avg:"Ø {value}",ins_week_of:"Woche {range}",ins_week:"Woche",ins_month:"Monat",ins_runs:"{count} Reinigungen",ins_runs_one:"{count} Reinigung",ins_hint:"Säule antippen für Details",ins_current_week:"Blass: laufende Woche",ins_current_month:"Blass: laufender Monat",ins_loading:"Langzeitstatistik wird geladen …",ins_empty:"In diesem Zeitraum gibt es noch keine Reinigungen.",ins_source_stats:"Aus der Langzeitstatistik von Home Assistant (Sensoren Fläche, Zeit und Anzahl des Add-ons).",ins_source_archive:"Aus dem Archiv der Integration: Die Langzeitstatistik von Home Assistant hat für diesen Roboter keine Werte (Recorder aus oder Sensoren ausgeschlossen).",ins_as_table:"Tabelle",ins_as_chart:"Diagramm",ins_compare_weeks:"Vergleich der Roboter, letzte {count} Wochen",ins_compare_months:"Vergleich der Roboter, letzte {count} Monate",ins_compare_none:"Keine Langzeitstatistik",ins_rooms:"Räume",ins_rooms_note:"Wie oft in den letzten 30 Tagen und wann zuletzt gereinigt, am längsten nicht gereinigte zuerst. Aus dem Archiv seit {date}.",ins_rooms_empty:"Noch keine Reinigung mit Räumen im Archiv. Die Integration merkt sich ab jetzt, welche Räume der Roboter während einer Reinigung fertig meldet.",ins_rooms_no_archive:"Ohne Archiv keine Auswertung je Raum: Die Integration MOVA Cockpit kennt diesen Roboter nicht.",ins_rooms_count_title:"Reinigungen in den letzten 30 Tagen",ins_rooms_loading:"Archiv wird geladen …",ins_times:"{count}×",ins_room_never:"Noch nicht im Archiv",ins_today:"Zuletzt heute",ins_yesterday:"Zuletzt gestern",ins_days_ago:"Zuletzt vor {count} Tagen",ins_when:"Wann gereinigt wird",ins_when_note:"Starts nach Wochentag und Uhrzeit, aus {runs} seit {date}.",ins_when_empty:"Noch keine Reinigungen bekannt.",ins_slot:"{from}–{to} Uhr",ins_starts:"{count} Starts",ins_starts_one:"{count} Start",ins_hint_cell:"Feld antippen für Details",ins_less:"weniger",ins_more:"mehr"},en:{menu:"Menu",tab_control:"Control",tab_care:"Care",tab_settings:"Settings",tab_stats:"Statistics",no_robot:"No robot found. The sidebar shows the robots of the MOVA Local add-on.",not_configured:"The MOVA Cockpit integration does not know this robot: no favourites, no archive, no estimate. Is it set up?",station:"Station",parts:"Parts",summary_due:"{count} due",summary_soon:"{count} due soon",summary_ok:"All fine",care_replace:"Replace",care_clean:"Clean",care_refill:"Refill",done_replace:"Replaced",done_clean:"Cleaned",done_refill:"Refilled",last_replace:"Last replaced on {date}",last_clean:"Last cleaned on {date}",last_refill:"Last refilled on {date}",confirm:"Reset counter?",hours_left:"{hours} h left",due_at:"Due around {date}",due:"Due",soon:"Due soon",estimate:"Estimate from {count} cleanings in the last {days} days, on average {minutes} min a day.",estimate_missing:"An estimated date needs cleanings from at least three days.",reset_missing:"Some reset buttons are disabled in Home Assistant. Enable them on the device under “Entities”.",tips_note:"Tips are general; see the robot's manual for exact steps.",unavailable:"Currently unavailable",period:"Period",from:"from",to:"to",dnd_note:"This is the first do-not-disturb period. Further periods from the MOVA app stay as they are.",settings_note:"Changes go to the robot right away.",no_settings:"No settings found. Does the add-on run with discovery_set: all?",failed:"Command failed: {error}",stat_count:"Cleanings",stat_area:"Total area",stat_time:"Total time",stat_since:"First cleaning",archive:"Archive",archive_count:"{count} cleanings collected, the oldest from {date}.",archive_empty:"The archive is still empty. From now on it collects every cleaning, beyond the add-on's 20.",station_actions:"Operate the station",rooms:"Rooms",rooms_custom:"Per-room settings",rooms_custom_help:"On: each room cleans with its own values below. Off: the settings from Control apply to all rooms.",rooms_off_note:"The values only apply, and can only be changed, while “Per-room settings” is on.",rooms_order_note:"The order applies when the whole home or several rooms are cleaned at once.",rooms_order_reset:"Reset order",rooms_pending:"Applied once the robot uploads its map again …",rooms_loading:"Loading rooms …",rooms_other:"Room settings are only available here for {robot}: with several robots, MOVA Local serves them for the first one only. Please use the MOVA app for this robot.",rooms_no_addon:"The MOVA Local add-on does not answer. Check the address: Settings → Devices & services → MOVA → Reconfigure.",rooms_no_map:"The robot has not uploaded a map yet.",rooms_unclear:"It is unclear which robot MOVA Local serves the rooms for: the rooms match no map or several maps.",rooms_unknown:"The MOVA Cockpit integration does not know this robot.",rooms_err_off:"“Per-room settings” is off on the robot.",rooms_err_refused:"The robot refused the change: {error}",rooms_err:"Change failed: {error}",room_up:"Clean earlier",room_down:"Clean later",room_edit:"Settings of {room}",room_art:"Mode",room_saugkraft:"Suction",room_wasser:"Water",room_durchgaenge:"Passes",room_art_0:"Vacuum",room_art_1:"Mop",room_art_2:"Vacuum & mop",room_art_2_short:"Both",room_saugkraft_0:"Quiet",room_saugkraft_1:"Standard",room_saugkraft_2:"Strong",room_saugkraft_3:"Turbo",room_wasser_1:"Slightly damp",room_wasser_2:"Damp",room_wasser_3:"Wet",room_wasser_roh:"Water {value} of 32",ins_history:"History",ins_period:"Period",ins_weeks:"Weeks",ins_months:"Months",ins_metric:"Measure",ins_metric_area:"Area",ins_metric_minutes:"Time",ins_metric_count:"Count",ins_chart_area_week:"Area cleaned per week (m²)",ins_chart_area_month:"Area cleaned per month (m²)",ins_chart_minutes_week:"Cleaning time per week (hours)",ins_chart_minutes_month:"Cleaning time per month (hours)",ins_chart_count_week:"Cleanings per week",ins_chart_count_month:"Cleanings per month",ins_avg:"avg {value}",ins_week_of:"Week {range}",ins_week:"Week",ins_month:"Month",ins_runs:"{count} cleanings",ins_runs_one:"{count} cleaning",ins_hint:"Tap a bar for details",ins_current_week:"Faded: current week",ins_current_month:"Faded: current month",ins_loading:"Loading long-term statistics …",ins_empty:"No cleanings in this period yet.",ins_source_stats:"From Home Assistant's long-term statistics (the add-on's area, time and count sensors).",ins_source_archive:"From the integration's archive: Home Assistant's long-term statistics have no values for this robot (recorder off or sensors excluded).",ins_as_table:"Table",ins_as_chart:"Chart",ins_compare_weeks:"Robots compared, last {count} weeks",ins_compare_months:"Robots compared, last {count} months",ins_compare_none:"No long-term statistics",ins_rooms:"Rooms",ins_rooms_note:"How often in the last 30 days and when last cleaned, longest uncleaned first. From the archive since {date}.",ins_rooms_empty:"No cleaning with rooms in the archive yet. From now on the integration notes which rooms the robot reports as done during a cleaning.",ins_rooms_no_archive:"No per-room analysis without an archive: the MOVA Cockpit integration does not know this robot.",ins_rooms_count_title:"Cleanings in the last 30 days",ins_rooms_loading:"Loading the archive …",ins_times:"{count}×",ins_room_never:"Not in the archive yet",ins_today:"Last today",ins_yesterday:"Last yesterday",ins_days_ago:"Last {count} days ago",ins_when:"When cleaning happens",ins_when_note:"Starts by weekday and time of day, from {runs} since {date}.",ins_when_empty:"No cleanings known yet.",ins_slot:"{from}:00–{to}:00",ins_starts:"{count} starts",ins_starts_one:"{count} start",ins_hint_cell:"Tap a cell for details",ins_less:"less",ins_more:"more"}};function Xt(e,t,n={}){let i=Jt[ke(e)][t]??Jt.de[t];for(const[e,t]of Object.entries(n))i=i.replace(`{${e}}`,String(t));return i}const en={de:{main_brush:"Bürste unten herausnehmen, Haare an den Enden entfernen; sind die Borsten abgenutzt, eine neue einsetzen.",side_brush:"Seitenbürste abziehen oder abschrauben und eine neue aufsetzen.",filter:"Sitzt im Staubbehälter unter dem Deckel. Ausklopfen; nur waschen, wenn er als waschbar gekennzeichnet ist.",filter_cleaning:"Filter aus dem Staubbehälter nehmen und ausklopfen, vor dem Einsetzen ganz trocknen lassen.",sensor:"Kanten- und Absturzsensoren unten am Roboter mit einem weichen, trockenen Tuch abwischen.",wheel:"Haare und Schmutz von den Antriebsrädern und dem Vorderrad entfernen.",mop_pad:"Mopp-Pads abziehen und neue aufsetzen.",fluffing_roller:"Walze herausnehmen, Haare entfernen und abspülen.",roller_mop_filter:"Filter der Wischrolle herausnehmen und abspülen.",onboard_dirty_water_tank:"Schmutzwassertank im Roboter entleeren und ausspülen.",silver_ion:"Silberionen-Modul im Frischwassertank tauschen.",tank_filter:"Filter unten im Frischwassertank tauschen.",squeegee:"Abzieher in der Waschwanne der Station tauschen.",detergent:"Reinigungsmittel in der Station nachfüllen; nur vom Hersteller freigegebenes Mittel.",dirty_water_channel:"Schmutzwasserkanal an der Waschwanne herausnehmen und ausspülen.",deodorizer:"Geruchsfilter am Schmutzwassertank tauschen.",water_outlet_filter:"Filter am Ablauf der Waschwanne herausnehmen und ausspülen.",track_cleaning:"Fahrschienen der Station abwischen.",washboard_cleaning:"Waschbrett aus der Wanne nehmen und abspülen.",antiscalant:"Entkalker in der Station nachfüllen."},en:{main_brush:"Take out the brush and remove hair from the ends; fit a new one when the bristles are worn.",side_brush:"Pull or unscrew the side brush and fit a new one.",filter:"Sits in the dust bin under the lid. Tap it out; only wash it if it is marked washable.",filter_cleaning:"Take the filter out of the dust bin, tap it out and let it dry completely.",sensor:"Wipe the edge and cliff sensors under the robot with a soft, dry cloth.",wheel:"Remove hair and dirt from the drive wheels and the front wheel.",mop_pad:"Pull off the mop pads and fit new ones.",fluffing_roller:"Take out the roller, remove hair and rinse it.",roller_mop_filter:"Take out the roller mop filter and rinse it.",onboard_dirty_water_tank:"Empty and rinse the dirty water tank in the robot.",silver_ion:"Replace the silver ion module in the clean water tank.",tank_filter:"Replace the filter at the bottom of the clean water tank.",squeegee:"Replace the squeegee in the station's washing tray.",detergent:"Refill the detergent in the station; only use approved detergent.",dirty_water_channel:"Take out and rinse the dirty water channel of the washing tray.",deodorizer:"Replace the deodorizer on the dirty water tank.",water_outlet_filter:"Take out and rinse the filter at the washing tray's outlet.",track_cleaning:"Wipe the station's tracks.",washboard_cleaning:"Take the washboard out of the tray and rinse it.",antiscalant:"Refill the antiscalant in the station."}};function tn(e){return"string"==typeof e&&e?e.trim().toLowerCase().replace(/\s+/g,"_"):void 0}function nn(e){if("number"==typeof e)return Number.isFinite(e)?e:0;const t=parseFloat(String(e??""));return Number.isFinite(t)?t:0}function an(e){const t=[];for(const n of Object.values(e??{})){if(!n||"object"!=typeof n||Array.isArray(n))continue;const e=n,i=nn(e.timestamp);i<=0||t.push({start:i,minutes:nn(e.cleaning_time),area:nn(e.cleaned_area),status:tn(e.status),method:tn(e.cleanup_method),completed:"boolean"==typeof e.completed?e.completed:void 0,blocked:e.blocked_rooms&&"object"==typeof e.blocked_rooms?Object.keys(e.blocked_rooms).length:0})}return t.sort((e,t)=>e.start-t.start)}function rn(e){const t=Math.max(0,Math.round(e));if(t<60)return`${t} min`;return`${Math.floor(t/60).toLocaleString("de-DE")} h ${String(t%60).padStart(2,"0")} min`}function sn(e){if(e<=0)return 10;const t=Math.pow(10,Math.floor(Math.log10(e)));for(const n of[1,2,2.5,5,10])if(e<=n*t)return n*t;return 10*t}class on{constructor(e){this.host=e,this.period="week",this.metric="area",this.table=!1,this.key="",e.addController(this)}hostConnected(){}hostDisconnected(){this.key=""}set(e){Object.assign(this,e),this.host.requestUpdate()}watch(e,t,n){const i=[...new Set(t.flatMap(e=>Ht.map(t=>e.ids[t]).filter(e=>!!e)))],a=[...i,Math.floor(Date.now()/36e5),n].join("|");a!==this.key&&(this.key=a,i.length&&e.callWS?this.load(e,i,a):this.replies=null)}async load(e,t,n){const i=new Date;try{const[a,r]=await Promise.all(["week","month"].map(n=>e.callWS(function(e,t,n,i=12){const a=Bt(t,n,i)[0].start;return{type:"recorder/statistics_during_period",start_time:new Date(a-864e5).toISOString(),statistic_ids:e,period:n,types:["change"]}}(t,i,n))));if(n!==this.key)return;this.replies={week:a,month:r}}catch{if(n!==this.key)return;this.replies=null}this.host.requestUpdate()}}function cn(e){return"de"===ke(e)?"de-DE":"en-GB"}function ln(e,t,n=0){return t.toLocaleString(cn(e),{maximumFractionDigits:n})}function dn(e,t,n){return"area"===t?`${ln(e,n)} m²`:"minutes"===t?rn(n):ln(e,n)}function hn(e,t){return Xt(e,1===t?"ins_runs_one":"ins_runs",{count:ln(e,t)})}function un(e,t){return[dn(e,"area",t.area),dn(e,"minutes",t.minutes),hn(e,t.count)].join(" · ")}function pn(e,t){return t.toLocaleDateString(cn(e),{day:"numeric",month:"numeric"})}function mn(e,t,n,i=!1){const a=new Date(t.start);if("month"===n)return a.toLocaleDateString(cn(e),{month:i?"short":"long",year:"numeric"});const r=new Date(a.getFullYear(),a.getMonth(),a.getDate()+6),s=`${pn(e,a)}–${pn(e,r)}`;return i?s:Xt(e,"ins_week_of",{range:s})}function gn(e,t,n,i,a){return B`<div class="segmented" role="group" aria-label=${e} data-filter=${a}>
    ${t.map(([e,t])=>B`<button class=${e===n?"on":""} aria-pressed=${e===n} data-value=${e} @click=${()=>i(e)}>
          ${t}
        </button>`)}
  </div>`}function _n(e){return t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),e())}}function fn(e,t){const{hass:n,state:i}=e,{metric:a,period:r}=i,s=320,o=30,c=16,l=132,d=t.map(e=>Zt(e,a)),h=function(e,t){const n=e.filter(e=>!e.current),i=n.findIndex(e=>e[t]>0);if(i<0)return;const a=n.slice(i);return a.length<2?void 0:a.reduce((e,n)=>e+Zt(n,t),0)/a.length}(t,a),u=sn(Math.max(...d,h??0)),p=286/t.length,m=Math.min(18,Math.max(4,p-6)),g=e=>148-e/u*l,_=i.selected,f="minutes"===a?1:0,v=Xt(n,`ins_chart_${a}_${r}`);return B`<figure class="chart periods">
    <figcaption>${v}</figcaption>
    <svg viewBox="0 0 ${s} ${168}" role="img" aria-label=${v}>
      ${[0,u/2,u].map(e=>U`<line class="grid" x1=${o} x2=${316} y1=${g(e)} y2=${g(e)}></line>
          <text class="axis" x=${24} y=${g(e)}>${ln(n,e,1)}</text>`)}
      ${t.map((e,s)=>{const h=d[s],g=o+s*p+(p-m)/2,v=h>0?Math.max(2,h/u*l):0,b=148-v,$=Math.min(4,m/2,v),y=v?`M ${g} 148 V ${b+$} Q ${g} ${b} ${g+$} ${b} H ${g+m-$} Q ${g+m} ${b} ${g+m} ${b+$} V 148 Z`:"",x=()=>i.set({selected:_===s?void 0:s}),w="month"===r||(t.length-1-s)%3==0,k=[e.current?"current":"",void 0!==_&&_!==s?"dim":""].join(" ");return U`<g class="bar ${k}" data-bucket=${s}>
      ${y?U`<path d=${y}></path>`:q}
      ${_===s?U`<text class="value" x=${g+m/2} y=${b-4}>${ln(n,h,f)}</text>`:q}
      ${w?U`<text class="xlabel" x=${g+m/2} y=${162}>${function(e,t,n){const i=new Date(t.start);return"month"===n?i.toLocaleDateString(cn(e),{month:"short"}):pn(e,i)}(n,e,r)}</text>`:q}
      <rect class="hit" x=${o+s*p} y=${c} width=${p} height=${152}
        tabindex="0" role="button" aria-pressed=${_===s}
        aria-label=${`${mn(n,e,r)}: ${dn(n,a,e[a])}`}
        @click=${x} @keydown=${_n(x)}>
        <title>${mn(n,e,r)}: ${un(n,e)}</title>
      </rect>
    </g>`})}
      ${void 0!==h?U`<g class="avg">
            <line x1=${o} x2=${316} y1=${g(h)} y2=${g(h)}></line>
            <text x=${316} y=${g(h)-4}>${Xt(n,"ins_avg",{value:ln(n,h,f)})}</text>
          </g>`:q}
    </svg>
  </figure>`}function vn(e){const{hass:t,state:n,robots:i,vacuum:a}=e,{buckets:r,source:s}=function(e,t){const{state:n,now:i}=e,a=t?Kt(n.replies?.[n.period],t.ids,i,n.period):void 0;return a?{buckets:a,source:"statistik"}:{buckets:Gt(e.runs,i,n.period),source:"archiv"}}(e,i.find(e=>e.vacuum===a)),o=void 0!==n.selected?r[n.selected]:void 0,c=r.every(e=>0===e.area&&0===e.minutes&&0===e.count),l=void 0===n.replies,d=B`<div class="filters">
    ${gn(Xt(t,"ins_period"),[["week",Xt(t,"ins_weeks")],["month",Xt(t,"ins_months")]],n.period,e=>n.set({period:e,selected:void 0}),"zeitraum")}
    ${gn(Xt(t,"ins_metric"),Ht.map(e=>[e,Xt(t,`ins_metric_${e}`)]),n.metric,e=>n.set({metric:e}),"kennzahl")}
  </div>`;let h;return h=l?B`<p class="group-note">${Xt(t,"ins_loading")}</p>`:c?B`<p class="group-note">${Xt(t,"ins_empty")}</p>`:n.table?function(e,t){const{hass:n,state:i}=e;return B`<table class="ins-table" data-table="verlauf">
    <thead>
      <tr>
        <th>${Xt(n,"week"===i.period?"ins_week":"ins_month")}</th>
        <th>${Xt(n,"ins_metric_area")}</th>
        <th>${Xt(n,"ins_metric_minutes")}</th>
        <th>${Xt(n,"ins_metric_count")}</th>
      </tr>
    </thead>
    <tbody>
      ${[...t].reverse().map(e=>B`<tr class=${e.current?"current":""}>
          <td>${mn(n,e,i.period,!0)}</td>
          <td>${dn(n,"area",e.area)}</td>
          <td>${dn(n,"minutes",e.minutes)}</td>
          <td>${ln(n,e.count)}</td>
        </tr>`)}
    </tbody>
  </table>`}(e,r):B`${fn(e,r)}
      <div class="chart-foot">
        ${o?B`<span class="chart-detail"><b>${mn(t,o,n.period)}</b> · ${un(t,o)}</span>`:B`<span>${Xt(t,"ins_hint")}</span>`}
        <span class="legend"><i class="swatch current"></i>${Xt(t,"week"===n.period?"ins_current_week":"ins_current_month")}</span>
      </div>`,B`<section class="group insights" data-group="verlauf">
    <h2><ha-icon icon="mdi:chart-timeline-variant"></ha-icon>${Xt(t,"ins_history")}</h2>
    ${d} ${h}
    ${l?q:B`<div class="ins-foot">
            <span class="source">${Xt(t,"statistik"===s?"ins_source_stats":"ins_source_archive")}</span>
            ${c?q:B`<button class="pill small" data-action="tabelle" @click=${()=>n.set({table:!n.table})}>
                  <ha-icon icon=${n.table?"mdi:chart-bar":"mdi:table"}></ha-icon>${Xt(t,n.table?"ins_as_chart":"ins_as_table")}
                </button>`}
          </div>
          ${function(e){const{hass:t,state:n,robots:i,vacuum:a}=e;if(i.length<2||!n.replies)return q;const r=i.map(t=>{const i=Kt(n.replies?.[n.period],t.ids,e.now,n.period);return{robot:t,sum:i?Yt(i):void 0}});if(!r.some(e=>e.sum))return q;const s=Math.max(0,...r.map(e=>e.sum?e.sum[n.metric]:0));return B`<div class="compare" data-part="vergleich">
    <h3>${Xt(t,"week"===n.period?"ins_compare_weeks":"ins_compare_months",{count:12})}</h3>
    ${r.map(({robot:e,sum:i})=>{const r=i?i[n.metric]:0,o=i?Ht.filter(e=>e!==n.metric).map(e=>"count"===e?hn(t,i.count):dn(t,e,i[e])).join(" · "):Xt(t,"ins_compare_none");return B`<div class="ins-meter ${e.vacuum===a?"mine":""}" data-robot=${e.vacuum}>
        <div class="ins-meter-head">
          <span class="ins-meter-name">${e.name}</span>
          <span class="ins-meter-value">${i?dn(t,n.metric,r):"–"}</span>
        </div>
        <div class="ins-meter-track"><div class="ins-meter-fill" style="width:${s>0?r/s*100:0}%"></div></div>
        <div class="ins-meter-sub">${o}</div>
      </div>`})}
  </div>`}(e)}`}
  </section>`}function bn(e){const{hass:t,archive:n}=e,i=e.now.getTime()/1e3,a=function(e,t,n=30){if(!e)return[];const i=new Map;for(const[t,n]of Object.entries(e.raumnamen??{})){const e=Number(t);Number.isInteger(e)&&i.set(e,{id:e,name:n,recent:0,total:0})}const a=t-86400*n;for(const n of e.laeufe)for(const e of n.raeume??[]){const r=i.get(e);r&&(r.total+=1,n.start>=a&&n.start<=t&&(r.recent+=1),(void 0===r.last||n.start>r.last)&&(r.last=n.start))}return[...i.values()].sort((e,t)=>(e.last??-1/0)-(t.last??-1/0)||e.name.localeCompare(t.name))}(n,i),r=n?.laeufe.some(e=>e.raeume?.length),s=Math.max(1,...a.map(e=>e.recent)),o=n?.laeufe.length?new Date(1e3*n.laeufe[0].start).toLocaleDateString(cn(t)):"";let c;return c=e.configured?n?r&&a.length?B`<p class="group-note">${Xt(t,"ins_rooms_note",{date:o})}</p>
      <div class="meters">
        ${a.map(e=>{const n=void 0===e.last||Qt(e.last,i)>=7;return B`<div class="ins-meter" data-room=${e.id}>
            <div class="ins-meter-head">
              <span class="ins-meter-name">${e.name}</span>
              <span class="ins-meter-value" title=${Xt(t,"ins_rooms_count_title")}>${Xt(t,"ins_times",{count:e.recent})}</span>
            </div>
            <div class="ins-meter-track"><div class="ins-meter-fill" style="width:${e.recent/s*100}%"></div></div>
            <div class="ins-meter-sub ${n?"stale":""}">
              ${n?B`<ha-icon icon="mdi:clock-alert-outline"></ha-icon>`:q}${function(e,t,n){if(void 0===t)return Xt(e,"ins_room_never");const i=Qt(t,n);return i<=0?Xt(e,"ins_today"):1===i?Xt(e,"ins_yesterday"):Xt(e,"ins_days_ago",{count:i})}(t,e.last,i)}
            </div>
          </div>`})}
      </div>`:B`<p class="group-note">${Xt(t,"ins_rooms_empty")}</p>`:B`<p class="group-note">${Xt(t,"ins_rooms_loading")}</p>`:B`<p class="group-note">${Xt(t,"ins_rooms_no_archive")}</p>`,B`<section class="group insights" data-group="raeume-statistik">
    <h2><ha-icon icon="mdi:floor-plan"></ha-icon>${Xt(t,"ins_rooms")}</h2>
    ${c}
  </section>`}function $n(e,t){return Array.from({length:7},(n,i)=>new Date(2024,0,1+i).toLocaleDateString(cn(e),{weekday:t}))}function yn(e){const{hass:t,state:n,runs:i}=e,a=function(e){const t=Array.from({length:7},()=>new Array(12).fill(0));for(const n of e){const e=new Date(1e3*n.start);t[(e.getDay()+6)%7][Math.floor(e.getHours()/2)]+=1}return t}(i),r=Math.max(...a.flat()),s=$n(t,"short"),o=$n(t,"long"),c=n.cell,l=e=>Xt(t,"ins_slot",{from:2*e,to:2*(e+1)}),d=e=>Xt(t,1===e?"ins_starts_one":"ins_starts",{count:e}),h=c?`${o[c[0]]}, ${l(c[1])}: ${d(a[c[0]][c[1]])}`:void 0,u=i.length?new Date(1e3*i[0].start).toLocaleDateString(cn(t)):"",p=(e,t)=>e.map((e,i)=>{const a=!!c&&c[0]===t&&c[1]===i,s=()=>n.set({cell:a?void 0:[t,i]});return U`<rect class="cell lv${function(e,t){return e<=0||t<=0?0:Math.min(4,Math.max(1,Math.ceil(e/t*4)))}(e,r)} ${a?"sel":""}" data-cell=${`${t}-${i}`}
        x=${30+24*i+1} y=${14+22*t+1} width=${22} height=${20} rx="3"
        tabindex="0" role="button" aria-pressed=${a} aria-label=${`${o[t]}, ${l(i)}: ${d(e)}`}
        @click=${s} @keydown=${_n(s)}>
        <title>${o[t]}, ${l(i)}: ${d(e)}</title>
      </rect>`}),m=i.length?B`<p class="group-note">${Xt(t,"ins_when_note",{runs:hn(t,i.length),date:u})}</p>
        <figure class="heat">
          <svg viewBox="0 0 ${320} ${168}" role="img" aria-label=${Xt(t,"ins_when")}>
            ${[0,3,6,9].map(e=>U`<text class="xlabel" x=${30+24*e+1} y=${10}>${2*e}</text>`)}
            ${a.map((e,t)=>U`<text class="axis" x=${24} y=${14+22*t+11}>${s[t]}</text>${p(e,t)}`)}
          </svg>
        </figure>
        <div class="chart-foot">
          ${h?B`<span class="chart-detail">${h}</span>`:B`<span>${Xt(t,"ins_hint_cell")}</span>`}
          <span class="legend heat-legend">
            ${Xt(t,"ins_less")} ${[0,1,2,3,4].map(e=>B`<i class="lv lv${e}"></i>`)} ${Xt(t,"ins_more")}
          </span>
        </div>`:B`<p class="group-note">${Xt(t,"ins_when_empty")}</p>`;return B`<section class="group insights" data-group="uhrzeit">
    <h2><ha-icon icon="mdi:calendar-clock"></ha-icon>${Xt(t,"ins_when")}</h2>
    ${m}
  </section>`}const xn=s`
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
`,wn=[["art",[0,1,2]],["saugkraft",[0,1,2,3]],["wasser",[1,2,3]],["durchgaenge",[1,2,3]]];function kn(e){const t=e=>e.reihenfolge??Number.MAX_SAFE_INTEGER;return[...e].sort((e,n)=>t(e)-t(n)||e.id-n.id)}function zn(e){return 0!==e.art}function Sn(e,t,n,i=!1){return"durchgaenge"===t?`${n}×`:Xt(e,"art"===t&&i&&2===n?"room_art_2_short":`room_${t}_${n}`)}function Mn(e){const t=e.customId?e.hass.states[e.customId]:void 0;if(!t)return q;const n="on"===t.state,i="unavailable"===t.state;return B`<div class="row" data-entity=${e.customId}>
    <div class="label">
      <div class="name">${Xt(e.hass,"rooms_custom")}</div>
      <div class="help">${Xt(e.hass,"rooms_custom_help")}</div>
    </div>
    <div class="control">
      <button
        class="switch ${n?"on":""}"
        role="switch"
        aria-checked=${n}
        aria-label=${Xt(e.hass,"rooms_custom")}
        ?disabled=${i}
        @click=${()=>e.toggleCustom(!n)}
      >
        <span></span>
      </button>
    </div>
  </div>`}function An(e,t,n,i,a){const r=e.open===t.id;return B`<div class="room ${r?"open":""}" data-room=${t.id}>
    <div class="room-head">
      <span class="order-badge">${t.reihenfolge??"–"}</span>
      <button
        class="room-main"
        aria-expanded=${r}
        aria-label=${Xt(e.hass,"room_edit",{room:t.name})}
        @click=${()=>e.openRoom(r?void 0:t.id)}
      >
        <span class="name">${t.name}</span>
        <span class="help">${function(e,t){const n=[];return null!==t.art&&t.art>=0&&t.art<=2&&n.push(Sn(e,"art",t.art)),null!==t.saugkraft&&t.saugkraft>=0&&t.saugkraft<=3&&1!==t.art&&n.push(Sn(e,"saugkraft",t.saugkraft)),zn(t)&&(null!==t.wasser&&t.wasser>=1&&t.wasser<=3?n.push(Sn(e,"wasser",t.wasser)):null!==t.wasser_roh&&n.push(Xt(e,"room_wasser_roh",{value:t.wasser_roh}))),null!==t.durchgaenge&&n.push(Sn(e,"durchgaenge",t.durchgaenge)),n.join(" · ")}(e.hass,t)}</span>
      </button>
      <button
        class="icon-btn"
        data-move="up"
        aria-label=${Xt(e.hass,"room_up")}
        title=${Xt(e.hass,"room_up")}
        ?disabled=${0===n||e.busy}
        @click=${()=>e.move(t.id,-1)}
      >
        <ha-icon icon="mdi:chevron-up"></ha-icon>
      </button>
      <button
        class="icon-btn"
        data-move="down"
        aria-label=${Xt(e.hass,"room_down")}
        title=${Xt(e.hass,"room_down")}
        ?disabled=${n===i-1||e.busy}
        @click=${()=>e.move(t.id,1)}
      >
        <ha-icon icon="mdi:chevron-down"></ha-icon>
      </button>
    </div>
    ${r?function(e,t,n){const i=wn.filter(([e])=>"wasser"!==e||zn(t)).filter(([e])=>"saugkraft"!==e||1!==t.art);return B`<div class="room-edit">
    ${i.map(([i,a])=>B`<div class="room-field" data-key=${i}>
        <span class="room-field-name">${Xt(e.hass,`room_${i}`)}</span>
        <div class="segmented">
          ${a.map(a=>{const r=t[i]===a;return B`<button
              class=${r?"on":""}
              aria-pressed=${r}
              ?disabled=${!n||e.busy}
              @click=${()=>r?void 0:e.setValue(t.id,i,a)}
            >
              ${Sn(e.hass,i,a,!0)}
            </button>`})}
        </div>
      </div>`)}
  </div>`}(e,t,a):q}
  </div>`}function Rn(e){const t=e.reply,n=B`<h2><ha-icon icon="mdi:floor-plan"></ha-icon>${Xt(e.hass,"rooms")}</h2>`;if(!t)return B`<section class="group rooms" data-group="raeume">
      ${n}${Mn(e)}
      <p class="group-note">${Xt(e.hass,"rooms_loading")}</p>
    </section>`;if(!t.verfuegbar)return B`<section class="group rooms" data-group="raeume">
      ${n}${Mn(e)}
      <p class="group-note">${function(e,t){switch(t.grund){case"anderer_roboter":return Xt(e,"rooms_other",{robot:t.roboter??"–"});case"keine_verbindung":return Xt(e,"rooms_no_addon");case"keine_karte":return Xt(e,"rooms_no_map");case"unklar":return Xt(e,"rooms_unclear");default:return Xt(e,"rooms_unknown")}}(e.hass,t)}</p>
    </section>`;const i=kn(t.raeume??[]),a=!1!==t.raumweise;return B`<section class="group rooms" data-group="raeume">
    ${n}${Mn(e)}
    ${a?q:B`<p class="group-note">${Xt(e.hass,"rooms_off_note")}</p>`}
    ${e.error?B`<p class="help warn" role="alert">${e.error}</p>`:q}
    ${t.ausstehend?.length?B`<p class="help pending">${Xt(e.hass,"rooms_pending")}</p>`:q}
    <div class="room-list">${i.map((t,n)=>An(e,t,n,i.length,a))}</div>
    <div class="rooms-foot">
      <p class="group-note">${Xt(e.hass,"rooms_order_note")}</p>
      <button class="pill" data-action="order-reset" ?disabled=${e.busy} @click=${()=>e.resetOrder()}>
        <ha-icon icon="mdi:sort-numeric-ascending"></ha-icon>${Xt(e.hass,"rooms_order_reset")}
      </button>
    </div>
  </section>`}const Dn=s`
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
`,En=["reinigung","teppich","hindernisse","station","nicht_stoeren","akku","roboter","weitere"],Tn={reinigung:"mdi:broom",teppich:"mdi:rug",hindernisse:"mdi:eye-outline",station:"mdi:home-import-outline",nicht_stoeren:"mdi:sleep",akku:"mdi:battery-charging-outline",roboter:"mdi:robot-vacuum",weitere:"mdi:dots-horizontal-circle-outline"},Cn={de:{reinigung:"Reinigung",teppich:"Teppich",hindernisse:"Hindernisse und KI",station:"Station",nicht_stoeren:"Nicht stören",akku:"Akku und Laden",roboter:"Roboter",weitere:"Weitere"},en:{reinigung:"Cleaning",teppich:"Carpet",hindernisse:"Obstacles and AI",station:"Station",nicht_stoeren:"Do not disturb",akku:"Battery and charging",roboter:"Robot",weitere:"More"}};const Wn={cleaning_route:["reinigung","Route","Schnell fährt weitere Bahnen, Standard gründlicher.","Route","Quick uses wider lanes, standard is more thorough."],mopping_type:["reinigung","Wischart","Wie gründlich gewischt wird, bei Robotern ohne Route.","Mopping type","How thoroughly to mop, on robots without a route."],wetness_level:["reinigung","Wassermenge (fein)","Feinstufe des Wassers beim Wischen, 1 bis 32.","Water level (fine)","Fine water level for mopping, 1 to 32."],mop_temperature:["reinigung","Mopp-Temperatur","Mit warmen Mopps wischen.","Mop temperature","Mop with warm pads."],cleangenius_mode:["reinigung","CleanGenius-Art","Was CleanGenius macht: saugen und wischen oder erst saugen, dann wischen.","CleanGenius mode","What CleanGenius does: vacuum and mop, or mop after vacuuming."],customized_cleaning:["reinigung","Raumweise Einstellungen","Jeder Raum reinigt mit seinen eigenen Einstellungen aus der App.","Per-room settings","Each room cleans with its own settings from the app."],resume_cleaning:["reinigung","Nach dem Laden fortsetzen","Bei leerem Akku laden und danach weiterreinigen.","Resume after charging","Charge when the battery is low, then continue."],tight_mopping:["reinigung","Enges Wischen","Wischt mit engeren Bahnen.","Tight mopping","Mops in tighter lanes."],side_reach:["reinigung","Seitenbürste ausfahren","Die Seitenbürste fährt an Kanten und in Ecken aus.","Side brush reach","The side brush extends at edges and corners."],mop_extend:["reinigung","Mopp ausfahren","Der Mopp fährt an Kanten aus.","Mop extend","The mop extends at edges."],mop_extend_frequency:["reinigung","Mopp ausfahren: wie oft","Wie oft der Mopp an Kanten ausfährt.","Mop extend frequency","How often the mop extends at edges."],gap_cleaning_extension:["reinigung","Spalten wischen","Wischt in schmale Spalten, etwa an Möbelfüßen.","Gap mopping","Mops into narrow gaps, e.g. around furniture legs."],mopping_under_furnitures:["reinigung","Unter Möbeln wischen","Fährt den Mopp unter niedrige Möbel aus.","Mop under furniture","Extends the mop under low furniture."],floor_direction_cleaning:["reinigung","Entlang der Dielen","Reinigt in Richtung der Bodendielen.","Along floorboards","Cleans along the direction of the floorboards."],intelligent_stain_cleaning:["reinigung","Flecken gezielt reinigen","Erkannte Flecken werden gründlicher gewischt.","Stain cleaning","Detected stains are mopped more thoroughly."],stain_avoidance:["reinigung","Flecken umfahren","Fährt um nasse oder klebrige Flecken herum.","Stain avoidance","Drives around wet or sticky stains."],pressurized_cleaning:["reinigung","Mit Druck wischen","Drückt den Mopp stärker auf den Boden.","Pressurized mopping","Presses the mop harder onto the floor."],large_particles_boost:["reinigung","Grobe Partikel","Mehr Saugkraft bei groben Partikeln.","Large particles boost","More suction for large particles."],hair_compression:["reinigung","Haare verdichten","Verdichtet Haare im Staubbehälter.","Hair compression","Compresses hair in the dust bin."],side_brush_carpet_rotate:["reinigung","Seitenbürste auf Teppich","Seitenbürste dreht auch auf Teppich.","Side brush on carpet","Side brush also spins on carpet."],auto_lds_coverage:["reinigung","Lasersensor absenken","Senkt den Lasersensor, um unter niedrige Möbel zu fahren.","Lower laser sensor","Lowers the laser sensor to get under low furniture."],low_lying_area_frequency:["reinigung","Niedrige Bereiche","Wie oft unter niedrigen Möbeln gereinigt wird.","Low-lying areas","How often areas under low furniture are cleaned."],lds_state:["reinigung","Lasersensor angehoben","Lasersensor oben (aus) oder abgesenkt.","Laser sensor raised","Laser sensor up or lowered."],uv_sterilization:["reinigung","UV-Licht","Entkeimt mit UV-Licht während der Reinigung.","UV sterilization","Sterilizes with UV light while cleaning."],water_electrolysis:["reinigung","Elektrolysewasser","Wischt mit elektrolysiertem Wasser.","Electrolysed water","Mops with electrolysed water."],pet_focused_cleaning:["reinigung","Haustierbereiche","Reinigt Futter- und Schlafplätze von Haustieren gründlicher.","Pet areas","Cleans pet feeding and sleeping spots more thoroughly."],carpet_cleaning:["teppich","Teppich mit Mopp","Was der Roboter beim Wischen mit Teppich macht.","Carpet while mopping","What the robot does with carpet while mopping."],carpet_boost:["teppich","Teppich-Turbo","Mehr Saugkraft auf Teppich.","Carpet boost","More suction on carpet."],intensive_carpet_cleaning:["teppich","Teppich gründlich","Teppich in engeren Bahnen saugen.","Deep carpet cleaning","Vacuum carpet in tighter lanes."],clean_carpets_first:["teppich","Teppiche zuerst","Erst Teppiche saugen, dann wischen.","Carpets first","Vacuum carpets first, then mop."],lift_chassis_on_carpet:["teppich","Auf Teppich anheben","Hebt das Gehäuse auf Teppich an.","Lift on carpet","Lifts the chassis on carpet."],close_roller_cover_on_carpet:["teppich","Rollenabdeckung schließen","Schließt die Abdeckung der Wischrolle auf Teppich.","Close roller cover","Closes the mop roller cover on carpet."],obstacle_avoidance:["hindernisse","Hindernisse umfahren","Weicht erkannten Hindernissen aus.","Obstacle avoidance","Avoids detected obstacles."],ai_obstacle_detection:["hindernisse","KI-Hinderniserkennung","Erkennt Kabel, Socken und Ähnliches mit der Kamera.","AI obstacle detection","Detects cables, socks and the like with the camera."],ai_furniture_detection:["hindernisse","Möbel erkennen","Erkennt Möbel und trägt sie in die Karte ein.","Furniture detection","Detects furniture and adds it to the map."],ai_fluid_detection:["hindernisse","Flüssigkeiten erkennen","Erkennt verschüttete Flüssigkeiten.","Fluid detection","Detects spilled liquids."],ai_pet_detection:["hindernisse","Haustiere erkennen","Erkennt Haustiere und ihren Kot.","Pet detection","Detects pets and pet waste."],pet_focused_detection:["hindernisse","Haustier-Fokus","Achtet besonders auf Haustiere.","Pet focus","Pays special attention to pets."],fuzzy_obstacle_detection:["hindernisse","Unklare Hindernisse","Umfährt auch Hindernisse, die nicht sicher erkannt sind.","Uncertain obstacles","Also avoids obstacles it is not sure about."],ai_obstacle_picture:["hindernisse","Fotos von Hindernissen","Speichert Fotos erkannter Hindernisse.","Obstacle photos","Saves photos of detected obstacles."],ai_obstacle_image_upload:["hindernisse","Hindernisfotos hochladen","Lädt Hindernisfotos hoch.","Upload obstacle photos","Uploads obstacle photos."],pet_picture:["hindernisse","Fotos von Haustieren","Speichert Fotos von Haustieren.","Pet photos","Saves photos of pets."],dynamic_obstacle_cleaning:["hindernisse","Nah an Hindernisse","Reinigt nach dem Ausweichen nah am Hindernis.","Close to obstacles","Cleans close to an obstacle after avoiding it."],collision_avoidance:["hindernisse","Sanft anfahren","Weniger Stöße an Möbeln.","Gentle collisions","Fewer bumps into furniture."],intelligent_recognition:["hindernisse","Intelligente Erkennung","Erkennt Bodenarten und Bereiche.","Smart recognition","Recognises floor types and areas."],obstacle_crossing_mode:["hindernisse","Schwellen überwinden","Wie der Roboter über Schwellen klettert.","Threshold crossing","How the robot climbs thresholds."],active_suspension_crossing:["hindernisse","Federung beim Überfahren","Hebt sich beim Überfahren von Schwellen an.","Suspension crossing","Raises itself when crossing thresholds."],human_follow:["hindernisse","Person folgen","Folgt einer Person (Kamera).","Follow person","Follows a person (camera)."],auto_empty_mode:["station","Automatisch absaugen","Wann die Station den Staubbehälter absaugt.","Auto empty","When the station empties the dust bin."],auto_empty_area:["station","Absaugen nach Fläche","Bei „Häufiger“: alle so viele m² absaugen.","Empty after area","With “more often”: empty every this many m²."],washing_mode:["station","Mopp-Wäsche","Wie gründlich die Station die Mopps wäscht.","Mop washing","How thoroughly the station washes the mops."],water_temperature:["station","Wassertemperatur","Temperatur des Waschwassers.","Water temperature","Temperature of the washing water."],drying_time:["station","Trockenzeit","Wie lange die Mopps nach der Reinigung trocknen.","Drying time","How long the mops dry after cleaning."],auto_drying:["station","Automatisch trocknen","Mopps nach der Reinigung trocknen.","Auto drying","Dry the mops after cleaning."],smart_drying:["station","Intelligent trocknen","Trockenzeit nach Feuchte wählen.","Smart drying","Choose drying time by humidity."],silent_drying:["station","Leise trocknen","Trocknet leiser, dafür länger.","Silent drying","Dries more quietly but longer."],hot_washing:["station","Heiß waschen","Mopps mit heißem Wasser waschen.","Hot washing","Wash mops with hot water."],self_clean_enabled:["station","Mopps zwischendurch waschen","Die Station wäscht die Mopps während der Reinigung.","Wash mops during cleaning","The station washes the mops during cleaning."],self_clean_frequency:["station","Waschen: wann","Nach Fläche, Zeit, Raum oder intelligent.","Washing: when","By area, time, room or smart."],self_clean_area:["station","Waschen nach Fläche","Mopps alle so viele m² waschen.","Wash after area","Wash mops every this many m²."],self_clean_time:["station","Waschen nach Zeit","Mopps alle so viele Minuten waschen.","Wash after time","Wash mops every this many minutes."],smart_mop_washing:["station","Intelligent waschen","Wäscht nach Verschmutzung.","Smart mop washing","Washes by how dirty the mops are."],auto_mount_mop:["station","Mopps automatisch anbringen","Mopps in der Station ab- und anlegen.","Auto mop mounting","Detach and attach mops in the station."],auto_change_mop:["station","Mopps wechseln","Wechselt die Mopps automatisch.","Auto mop change","Changes the mops automatically."],auto_water_refilling:["station","Wasser nachfüllen","Füllt Wasser automatisch nach (Festwasseranschluss).","Auto water refill","Refills water automatically (plumbed)."],auto_add_detergent:["station","Reinigungsmittel zugeben","Gibt Reinigungsmittel automatisch zu.","Auto add detergent","Adds detergent automatically."],mopping_with_detergent:["station","Mit Reinigungsmittel wischen","Reinigungsmittel ins Wischwasser.","Mop with detergent","Detergent in the mopping water."],detergent_a:["station","Reinigungsmittel (Fach A)","Reinigungsmittel aus Fach A zugeben.","Detergent (tank A)","Add detergent from tank A."],detergent_b:["station","Reinigungsmittel (Fach B)","Menge aus Fach B.","Detergent (tank B)","Amount from tank B."],detergent_c:["station","Reinigungsmittel (Fach C)","Menge aus Fach C.","Detergent (tank C)","Amount from tank C."],dust_bag_drying:["station","Staubbeutel trocknen","Trocknet den Staubbeutel gegen Gerüche.","Dust bag drying","Dries the dust bag against odours."],dnd:["nicht_stoeren","Nicht stören","In dieser Zeit startet der Roboter nicht von selbst.","Do not disturb","The robot does not start on its own in this time."],dnd_start:["nicht_stoeren","Beginn","","Start",""],dnd_end:["nicht_stoeren","Ende","","End",""],dnd_reduce_volume:["nicht_stoeren","Leiser","Ansagen leiser.","Lower volume","Quieter voice prompts."],dnd_disable_resume_cleaning:["nicht_stoeren","Nicht fortsetzen","Nach dem Laden nicht weiterreinigen.","Do not resume","Do not continue after charging."],dnd_disable_auto_empty:["nicht_stoeren","Nicht absaugen","Die Station saugt nicht ab.","No auto empty","The station does not empty."],battery_charge_level:["akku","Laden bis","Schont den Akku, wenn nicht ganz voll geladen wird.","Charge up to","Saves the battery when not charged fully."],auto_charging:["akku","Intelligent laden","Lädt nur so weit, wie für die nächste Reinigung nötig.","Smart charging","Charges only as far as needed for the next clean."],off_peak_charging:["akku","Laden außerhalb der Spitzenzeit","Lädt bevorzugt im gewählten Zeitraum.","Off-peak charging","Prefers charging in the chosen period."],off_peak_charging_start:["akku","Beginn","","Start",""],off_peak_charging_end:["akku","Ende","","End",""],volume:["roboter","Lautstärke","Lautstärke der Ansagen.","Volume","Volume of voice prompts."],voice_assistant:["roboter","Sprachassistent","Reagiert auf Sprachbefehle.","Voice assistant","Responds to voice commands."],voice_assistant_language:["roboter","Sprache des Assistenten","","Assistant language",""],child_lock:["roboter","Kindersicherung","Sperrt die Tasten am Roboter.","Child lock","Locks the buttons on the robot."],ring_light_always_on:["roboter","Ringlicht immer an","","Ring light always on",""],fill_light:["roboter","Zusatzlicht","Licht für die Kamera im Dunkeln.","Fill light","Light for the camera in the dark."],map_saving:["roboter","Karte speichern","Speichert die Karte dauerhaft.","Save map","Keeps the map."],video_prompt_level:["roboter","Hinweis bei Video","Wie der Roboter anzeigt, dass jemand zuschaut.","Video prompt","How the robot shows that someone is watching."]},Fn={de:{"cleaning_route.quick":"Schnell","cleaning_route.intensive":"Intensiv","cleaning_route.deep":"Tief","mopping_type.daily":"Täglich","mopping_type.accurate":"Genau","mopping_type.deep":"Tief","carpet_cleaning.avoidance":"Umfahren","carpet_cleaning.adaptation":"Anpassen","carpet_cleaning.remove_mop":"Mopps ablegen","carpet_cleaning.cross":"Überfahren","carpet_cleaning.ignore":"Ignorieren","cleangenius_mode.vacuum_and_mop":"Saugen & Wischen","cleangenius_mode.mop_after_vacuum":"Erst saugen, dann wischen","auto_lds_coverage.security":"Vorsichtig","auto_lds_coverage.extreme":"Maximal","low_lying_area_frequency.weekly":"Wöchentlich","low_lying_area_frequency.daily":"Täglich","obstacle_crossing_mode.hurdle":"Klettern","obstacle_crossing_mode.synchronized_dual_leg":"Mit beiden Beinen","detergent_b.high":"Viel","detergent_c.high":"Viel","mop_extend_frequency.high":"Häufig","video_prompt_level.weak":"Beim Start und Ende","video_prompt_level.strong":"Alle 15 Sekunden","video_prompt_level.quiet":"Nur Licht","self_clean_frequency.by_area":"Nach Fläche","self_clean_frequency.by_time":"Nach Zeit","self_clean_frequency.by_room":"Nach Raum","voice_assistant_language.default":"Standard","voice_assistant_language.german":"Deutsch","voice_assistant_language.english":"Englisch","voice_assistant_language.french":"Französisch","voice_assistant_language.italian":"Italienisch","voice_assistant_language.russian":"Russisch","voice_assistant_language.korean":"Koreanisch","voice_assistant_language.chinese":"Chinesisch"},en:{"cleaning_route.quick":"Quick","cleaning_route.intensive":"Intensive","cleaning_route.deep":"Deep","mopping_type.daily":"Daily","mopping_type.accurate":"Accurate","mopping_type.deep":"Deep","carpet_cleaning.avoidance":"Avoid","carpet_cleaning.adaptation":"Adapt","carpet_cleaning.remove_mop":"Remove mops","carpet_cleaning.cross":"Cross","carpet_cleaning.ignore":"Ignore","cleangenius_mode.vacuum_and_mop":"Vacuum & mop","cleangenius_mode.mop_after_vacuum":"Vacuum, then mop","auto_lds_coverage.security":"Careful","auto_lds_coverage.extreme":"Maximum","low_lying_area_frequency.weekly":"Weekly","low_lying_area_frequency.daily":"Daily","obstacle_crossing_mode.hurdle":"Climb","obstacle_crossing_mode.synchronized_dual_leg":"Both legs","detergent_b.high":"High","detergent_c.high":"High","mop_extend_frequency.high":"Often","video_prompt_level.weak":"At start and end","video_prompt_level.strong":"Every 15 seconds","video_prompt_level.quiet":"Light only","self_clean_frequency.by_area":"By area","self_clean_frequency.by_time":"By time","self_clean_frequency.by_room":"By room"}};const Pn=new Set(["cleaning_mode","suction_level","mop_pad_humidity","cleangenius","cleangenius_mode","cleaning_route","mopping_type","max_suction_power"]),Ln=new Set(["switch","select","number","text","time"]);function On(e,t){return!!e?.some(e=>Math.round(e)===Math.round(t))}function jn(e,t,n=!0){const i=new Date(1e3*t),a="de"===ke(e)?"de-DE":"en-GB",r=i.toLocaleDateString(a,{weekday:"short",day:"2-digit",month:"2-digit"});return n?`${r}, ${i.toLocaleTimeString(a,{hour:"2-digit",minute:"2-digit"})}`:r}function Hn(e,t,n){return B`<div class="tile" data-stat=${n}>
    <span class="tile-value">${t}</span>
    <span class="tile-label">${e}</span>
  </div>`}function Nn(e,t){const n=[t.status,t.method&&"default_mode"!==t.method?t.method:void 0].filter(e=>Boolean(e)).map(t=>function(e,t){return ye[ke(e)][t]??Se(t)}(e,t));return[`${t.area} m²`,rn(t.minutes),...n].join(" · ")}function In(e,t){const n=t.ids.cleaning_history,i=function(e){const t=e.filter(e=>!1!==e.completed);if(!t.length)return{count:0};const n=e=>t.reduce((t,n)=>t+e(n),0);return{area:Math.round(n(e=>e.area)/t.length),minutes:Math.round(n(e=>e.minutes)/t.length),count:t.length}}(an(n?e.states[n]?.attributes:void 0)),a=Ge(e,t.ids.cleaning_count),r=Ge(e,t.ids.total_cleaned_area),s=Ge(e,t.ids.total_cleaning_time),o=qe(e,t.ids.first_cleaning_date),c=o&&!Number.isNaN(Date.parse(o))?Date.parse(o)/1e3:void 0,l="de"===ke(e)?"de-DE":"en-GB";return B`<div class="stats">
    <div class="tiles">
      ${void 0!==a?Hn(ze(e,"stat_count"),a.toLocaleString(l),"count"):q}
      ${void 0!==r?Hn(ze(e,"stat_area"),`${r.toLocaleString(l)} m²`,"area"):q}
      ${void 0!==s?Hn(ze(e,"stat_time"),rn(s),"time"):q}
      ${void 0!==c?Hn(ze(e,"stat_since"),new Date(1e3*c).toLocaleDateString(l),"since"):q}
      ${void 0!==i.area?Hn(ze(e,"avg_area"),`${i.area} m²`,"avg_area"):q}
      ${void 0!==i.minutes?Hn(ze(e,"avg_time"),rn(i.minutes),"avg_time"):q}
    </div>
    ${i.count?B`<div class="small-note">${ze(e,"avg_note",{count:i.count})}</div>`:q}
  </div>`}function Vn(e){const{hass:t,robot:n}=e,i=n.ids.cleaning_history,a=an(i?t.states[i]?.attributes:void 0);if(!a.length)return B`<div class="small-note">${ze(t,"no_history")}</div>`;const r=void 0!==e.selectedRun?a[e.selectedRun]:void 0;return B`<div class="stats">
    ${function(e,t){const{hass:n}=e,i=320,a=150,r=30,s=12,o=116,c=sn(Math.max(...t.map(e=>e.area))),l=286/t.length,d=Math.min(18,Math.max(4,l-2)),h=e=>128-e/c*o,u=e.selectedRun;return B`<figure class="chart">
    <figcaption>${ze(n,"chart_title",{count:t.length})}</figcaption>
    <svg viewBox="0 0 ${i} ${a}" role="img" aria-label=${ze(n,"chart_title",{count:t.length})}>
      <defs>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" class="hatch-bg"></rect>
          <line x1="0" y1="0" x2="0" y2="5" class="hatch-line"></line>
        </pattern>
      </defs>
      ${[0,c/2,c].map(e=>U`<line class="grid" x1=${r} x2=${316} y1=${h(e)} y2=${h(e)}></line>
          <text class="axis" x=${24} y=${h(e)}>${e.toLocaleString("de-DE")}</text>`)}
      ${t.map((t,i)=>{const a=r+i*l+(l-d)/2,h=Math.max(1,t.area/c*o),p=128-h,m=Math.min(4,d/2,h),g=`M ${a} 128 V ${p+m} Q ${a} ${p} ${a+m} ${p} H ${a+d-m} Q ${a+d} ${p} ${a+d} ${p+m} V 128 Z`,_=void 0!==u&&u!==i;return U`<g class="bar ${!1===t.completed?"aborted":""} ${_?"dim":""}" data-run=${i}>
      <path d=${g}></path>
      ${u===i?U`<text class="value" x=${a+d/2} y=${p-4}>${t.area}</text>`:q}
      <rect class="hit" x=${r+i*l} y=${s} width=${l} height=${138}
        @click=${()=>e.selectRun(u===i?void 0:i)}>
        <title>${jn(n,t.start)}: ${Nn(n,t)}</title>
      </rect>
    </g>`})}
      <text class="axis date" x=${r} y=${144}>${jn(n,t[0].start,!1)}</text>
      <text class="axis date end" x=${316} y=${144}>${jn(n,t[t.length-1].start,!1)}</text>
    </svg>
    <div class="chart-foot">
      ${void 0!==u&&t[u]?B`<span class="chart-detail"><b>${jn(n,t[u].start)}</b> · ${Nn(n,t[u])}</span>`:B`<span>${ze(n,"chart_hint")}</span>`}
      ${t.some(e=>!1===e.completed)?B`<span class="legend"><i class="swatch aborted"></i>${ze(n,"aborted_legend")}</span>`:q}
    </div>
  </figure>`}(e,a)}
    ${r&&On(e.tracks,r.start)?B`<figure class="run-track">
          <figcaption><ha-icon icon="mdi:map-marker-path"></ha-icon>${ze(t,"track_title")} · ${jn(t,r.start)}</figcaption>
          <mova-run-map .hass=${t} vacuum=${n.vacuum} .start=${r.start}></mova-run-map>
        </figure>`:q}
    <div class="runs">
      ${[...a].reverse().map(n=>{const i=a.indexOf(n);return B`<button
          class="run ${e.selectedRun===i?"on":""}"
          @click=${()=>e.selectRun(e.selectedRun===i?void 0:i)}
        >
          <ha-icon
            class=${!1===n.completed?"warn":"ok"}
            icon=${!1===n.completed?"mdi:alert-circle-outline":"mdi:check-circle-outline"}
            title=${ze(t,!1===n.completed?"aborted":"finished")}
          ></ha-icon>
          <span class="run-main">
            <span class="run-when">${jn(t,n.start)}${On(e.tracks,n.start)?B` <ha-icon class="has-track" icon="mdi:map-marker-path" title=${ze(t,"track_title")}></ha-icon>`:q}</span>
            <span class="run-what">
              ${Nn(t,n)}${!1===n.completed?` · ${ze(t,"aborted")}`:""}
              ${n.blocked?B` · ${1===n.blocked?ze(t,"blocked_one"):ze(t,"blocked_many",{count:n.blocked})}`:q}
            </span>
          </span>
        </button>`})}
    </div>
  </div>`}const Bn=s`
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
  .run-track figcaption ha-icon,
  .has-track {
    --mdc-icon-size: 16px;
    color: var(--mvc-accent, var(--primary-color));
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
`,Un="1.4.2",Kn=[["steuerung","mdi:robot-vacuum","tab_control"],["pflege","mdi:wrench-outline","tab_care"],["einstellungen","mdi:tune-variant","tab_settings"],["statistik","mdi:chart-bar","tab_stats"]],qn="mova-vacuum-panel",Gn=/^\d{1,2}:\d{2}(:\d{2})?$/;function Zn(e){return"de"===ke(e)?"de-DE":"en-GB"}class Yn extends le{constructor(){super(...arguments),this.narrow=!1,this._tab="steuerung",this._draft={},this._roomsBusy=!1,this._archiveKey="",this._roomsKey="",this._roomsPolls=0,this._insights=new on(this),this._onLocation=()=>this._readLocation()}connectedCallback(){super.connectedCallback(),this._readLocation(),window.addEventListener("location-changed",this._onLocation),window.addEventListener("popstate",this._onLocation)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("location-changed",this._onLocation),window.removeEventListener("popstate",this._onLocation),clearTimeout(this._archiveTimer),clearTimeout(this._confirmTimer),clearTimeout(this._roomsTimer),this._roomsKey=""}_readLocation(){if(location.pathname!==rt&&!location.pathname.startsWith(`${rt}/`))return;const e=new URLSearchParams(location.search);let t={};try{t=JSON.parse(localStorage.getItem(qn)??"{}")}catch{t={}}const n="teile"===(i=e.get("tab")??t.tab)?"pflege":st.find(e=>e===i);var i;n&&(this._tab=n);const a=e.get("sauger")??t.sauger;a&&(this._vacuum=a)}_choose(e,t){e!==this._vacuum&&(this._roomOpen=void 0,this._insights.selected=void 0,this._insights.cell=void 0),this._roomsError=void 0,this._vacuum=e,this._tab=t,this._confirm=void 0,this._selectedRun=void 0;try{localStorage.setItem(qn,JSON.stringify({sauger:e,tab:t}))}catch{}history.replaceState(history.state,"",ot(e,t))}_current(e){const t=je(e);return{robots:t,robot:t.find(e=>e.vacuum===this._vacuum)??t[0]}}willUpdate(e){if(this.hass&&e.has("hass")&&this.toggleAttribute("hell",!1===this.hass.themes?.darkMode),!this.hass||!(e.has("hass")||e.has("_vacuum")||e.has("_tab")))return;const{robot:t}=this._current(this.hass);if(!t)return;const n=this.hass,i={vacuum:t.vacuum,prefix:Fe(t.vacuum)},a=Pe(n,i,"sensor","cleaning_history");if("statistik"===this._tab&&this._insights.watch(n,this._insightRobots(n),a?n.states[a]?.last_updated??"":""),!t.configured)return;this._watchRooms(n,t.vacuum,i);const r=[t.vacuum,a?n.states[a]?.last_updated:"",...Ze.map(([,e])=>qe(n,Pe(n,i,"sensor",e))??"")].join("|");if(r===this._archiveKey)return;const s=this._archiveFor!==t.vacuum;this._archiveKey=r,clearTimeout(this._archiveTimer),this._archiveTimer=window.setTimeout(()=>{this._loadArchive(t.vacuum)},s?0:3e3)}async _loadArchive(e){if(this.hass?.callWS)try{const t=await this.hass.callWS({type:`${Wt}/archiv`,sauger:e});if(this._current(this.hass).robot?.vacuum!==e)return;this._archive=t,this._archiveFor=e}catch{this._archiveFor===e&&(this._archive=void 0)}}_archiveOf(e){return this._archiveFor===e?this._archive:void 0}_watchRooms(e,t,n){if("einstellungen"!==this._tab)return void(this._roomsKey="");const i=qe(e,Pe(e,n,"switch","customized_cleaning"))??"",a=`${t}|${i}`;if(a===this._roomsKey)return;const r=this._roomsFor!==t||!this._roomsKey;this._roomsKey=a,clearTimeout(this._roomsTimer),this._roomsPolls=0,this._roomsTimer=window.setTimeout(()=>{this._loadRooms(t)},r?0:1500)}async _loadRooms(e){if(this.hass?.callWS)try{const t=await this.hass.callWS({type:`${Wt}/raeume`,sauger:e});if(this._current(this.hass).robot?.vacuum!==e)return;this._setRooms(e,t)}catch{this._setRooms(e,{verfuegbar:!1,grund:"keine_verbindung"})}}_setRooms(e,t){this._rooms=t,this._roomsFor=e,clearTimeout(this._roomsTimer),t.ausstehend?.length?this._roomsPolls<15&&(this._roomsPolls+=1,this._roomsTimer=window.setTimeout(()=>{this._loadRooms(e)},4e3)):this._roomsPolls=0}_roomsOf(e){return this._roomsFor===e?this._rooms:void 0}async _roomsChange(e,t,n){if(!this.hass?.callWS||this._roomsBusy)return;const i=this._rooms;n&&(this._rooms=n),this._roomsBusy=!0,this._roomsError=void 0;try{const n=await this.hass.callWS({...t,sauger:e});this._roomsPolls=0,this._setRooms(e,n)}catch(e){const t=e;this._rooms=i,this._roomsError=(a=this.hass,r=t?.code,s=t?.message??String(e),"raumweise_aus"===r?Xt(a,"rooms_err_off"):"abgelehnt"===r?Xt(a,"rooms_err_refused",{error:s}):"keine_verbindung"===r?Xt(a,"rooms_no_addon"):Xt(a,"rooms_err",{error:s}))}finally{this._roomsBusy=!1}var a,r,s}_roomsSection(e,t){const n=t.vacuum,i=Pe(e,{vacuum:n,prefix:Fe(n)},"switch","customized_cleaning");return Rn({hass:e,reply:this._roomsOf(n),customId:i,open:this._roomOpen,busy:this._roomsBusy,error:this._roomsError,toggleCustom:e=>{i&&this._call("switch",e?"turn_on":"turn_off",{entity_id:i})},openRoom:e=>this._roomOpen=e,setValue:(e,t,i)=>{const a=this._roomsOf(n);a&&this._roomsChange(n,{type:`${Wt}/raum_einstellen`,raum:e,[t]:i},function(e,t,n,i){return{...e,raeume:(e.raeume??[]).map(e=>e.id===t?{...e,[n]:i}:e)}}(a,e,t,i))},move:(e,t)=>{const i=this._roomsOf(n),a=i?function(e,t,n){const i=kn(e).map(e=>e.id),a=i.indexOf(t),r=a+n;if(!(a<0||r<0||r>=i.length))return[i[a],i[r]]=[i[r],i[a]],i}(i.raeume??[],e,t):void 0;i&&a&&this._roomsChange(n,{type:`${Wt}/reihenfolge`,raeume:a},function(e,t){return{...e,reihenfolge:[...t],raeume:(e.raeume??[]).map(e=>({...e,reihenfolge:t.includes(e.id)?t.indexOf(e.id)+1:null}))}}(i,a))},resetOrder:()=>{this._roomsChange(n,{type:`${Wt}/reihenfolge`,zuruecksetzen:!0})}})}async _call(e,t,n){try{await this.hass.callService(e,t,n)}catch(e){const t=e?.message??String(e);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:Xt(this.hass,"failed",{error:t})},bubbles:!0,composed:!0}))}}_toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){const e=this.hass;if(!e)return q;const{robots:t,robot:n}=this._current(e),i=this.narrow||"always_hidden"===e.dockedSidebar;return B`
      <div class="toolbar">
        ${i?B`<button class="icon" aria-label=${Xt(e,"menu")} title=${Xt(e,"menu")} @click=${this._toggleMenu}>
              <ha-icon icon="mdi:menu"></ha-icon>
            </button>`:q}
        <div class="main-title">MOVA Cockpit</div>
      </div>
      <div class="content">
        ${n?B`${t.length>1?this._robotChips(e,t,n):q}
              <div class="tabs" role="tablist">
                ${Kn.map(([t,i,a])=>B`<button
                    role="tab"
                    data-tab=${t}
                    aria-selected=${this._tab===t}
                    class=${this._tab===t?"on":""}
                    @click=${()=>this._choose(n.vacuum,t)}
                  >
                    <ha-icon icon=${i}></ha-icon><span>${Xt(e,a)}</span>
                  </button>`)}
              </div>
              ${n.configured?q:B`<div class="note"><ha-icon icon="mdi:information-outline"></ha-icon>${Xt(e,"not_configured")}</div>`}
              ${"steuerung"===this._tab?this._controlTab(e,n):q}
              ${"pflege"===this._tab?this._partsTab(e,n):q}
              ${"einstellungen"===this._tab?this._settingsTab(e,n):q}
              ${"statistik"===this._tab?this._statsTab(e,n):q}`:B`<div class="empty"><ha-icon icon="mdi:robot-vacuum-off"></ha-icon><p>${Xt(e,"no_robot")}</p></div>`}
        <div class="version">MOVA Cockpit ${Un}</div>
      </div>
    `}_robotChips(e,t,n){return B`<div class="robots">
      ${t.map(t=>{const i=qe(e,t.vacuum);return B`<button
          class="robot ${t.vacuum===n.vacuum?"on":""}"
          data-vacuum=${t.vacuum}
          aria-pressed=${t.vacuum===n.vacuum}
          @click=${()=>this._choose(t.vacuum,this._tab)}
        >
          <span class="robot-pic">${Ue(et(e,t.vacuum),t.name,tt(i))}</span>
          <span class="robot-name">${t.name}</span>
          ${"cleaning"===i||"returning"===i?B`<span class="dot active"></span>`:q}
        </button>`})}
    </div>`}_controlTab(e,t){return B`<div class="surface steuerung">
      <mova-control .hass=${e} .vacuum=${t.vacuum} mode="seite"></mova-control>
    </div>`}_partsTab(e,t){const n={vacuum:t.vacuum,prefix:Fe(t.vacuum)},i=this._archiveOf(t.vacuum),a=Pe(e,n,"sensor","cleaning_history"),r=an(a?e.states[a]?.attributes:void 0),s=Date.now()/1e3,o=function(e,t,n=30){if(!e.length)return;const i=Math.min(...e.map(e=>e.start)),a=Math.max(t-n*bt,i),r=(t-a)/bt,s=e.filter(e=>e.start>=a&&e.start<=t);return r<3||s.length<2?void 0:{perDay:s.reduce((e,t)=>e+t.minutes,0)/r,count:s.length,days:Math.round(r)}}(function(e,t){const n=new Map;for(const e of t)n.set(Math.round(e.start),e.minutes);for(const t of e)n.set(Math.round(t.start),t.minuten??0);return[...n.entries()].map(([e,t])=>({start:e,minutes:t})).sort((e,t)=>e.start-t.start)}(i?.laeufe??[],r),s),c=function(e,t,n,i,a){const r=[];for(const[s,o,c,l]of Ze){const d=Pe(e,t,"sensor",o);if(!d)continue;const h=Ge(e,d),u=c?Ge(e,Pe(e,t,"sensor",c)):void 0,p=ft[s]??{care:"replace",view:"unten"},m=i[s]??[];r.push({part:s,...p,percent:h,hours:u,level:Ye(h),reset:Pe(e,t,"button",l),due:void 0!==h&&h<=0?void 0:$t(u,n,a),last:m.length?new Date(m[m.length-1]):void 0})}const s={due:0,soon:1,ok:2};return r.sort((e,t)=>s[e.level]-s[t.level]||(e.percent??100)-(t.percent??100))}(e,n,o?.perDay,i?.wechsel??{},s),l=c.filter(e=>"due"===e.level).length,d=c.filter(e=>"soon"===e.level).length,h=vt.filter(([t])=>Pe(e,n,"sensor",t));return B`
      <div class="summary">
        ${l?B`<span class="badge due">${Xt(e,"summary_due",{count:l})}</span>`:q}
        ${d?B`<span class="badge soon">${Xt(e,"summary_soon",{count:d})}</span>`:q}
        ${l||d||!c.length?q:B`<span class="badge ok">${Xt(e,"summary_ok")}</span>`}
        <span class="basis">
          ${o?Xt(e,"estimate",{count:o.count,days:o.days,minutes:Math.round(o.perDay)}):Xt(e,"estimate_missing")}
        </span>
      </div>
      ${h.length?B`<h2 class="section">${Xt(e,"station")}</h2>
            <div class="station-grid">
              ${h.map(([t,i])=>{const a=function(e,t,n){return qe(e,Pe(e,t,"sensor",n))}(e,n,t),r=ze(e,t);return B`<div class="station-item ${Xe(a)?"warn":""}" data-sensor=${t}>
                  <div class="pic small">${zt(i,r)}</div>
                  <div>
                    <div class="station-name">${r}</div>
                    <div class="station-value">${void 0===a?"–":we(e,a)}</div>
                  </div>
                </div>`})}
            </div>`:q}
      ${this._stationActions(e,n)}
      <h2 class="section">${Xt(e,"parts")}</h2>
      <div class="parts-grid">${c.map(t=>this._partCard(e,t))}</div>
      <div class="foot">
        ${c.some(e=>!e.reset)?B`<p>${Xt(e,"reset_missing")}</p>`:q}
        <p>${Xt(e,"tips_note")}</p>
      </div>
    `}_stationActions(e,t){const n=[["self_clean","mdi:water-sync","wash"],["manual_drying","mdi:weather-windy","dry"],["start_auto_empty","mdi:delete-restore","empty"],["base_station_cleaning","mdi:spray","clean_washboard"]].map(([n,i,a])=>[Pe(e,t,"button",n),i,a]).filter(([e])=>e),i=qe(e,Pe(e,t,"sensor","self_wash_base_status")),a=Ge(e,Pe(e,t,"sensor","drying_left")),r=Ge(e,Pe(e,t,"sensor","drying_progress"));return n.length||i?B`<div class="station-actions">
      ${i?B`<div class="station-base">
            <span>${ze(e,"self_wash_base_status")}: <b>${we(e,i)}</b></span>
            ${"drying"===i&&void 0!==a?B`<span>${ze(e,"drying_now",{minutes:a})}</span>
                  <div class="meter"><div style="width: ${Math.min(100,r??0)}%"></div></div>`:q}
          </div>`:q}
      <div class="pills" aria-label=${Xt(e,"station_actions")}>
        ${n.map(([t,n,i])=>B`<button
            class="pill"
            data-button=${t}
            ?disabled=${"unavailable"===e.states[t]?.state}
            @click=${()=>this._call("button","press",{entity_id:t})}
          >
            <ha-icon icon=${n}></ha-icon>${ze(e,i)}
          </button>`)}
      </div>
    </div>`:q}_partCard(e,t){const n=function(e,t){return $e[ke(e)][t]??Se(t)}(e,t.part),i=Zn(e),a=Math.min(100,Math.max(0,t.percent??0)),r=this._confirm===t.part,s=e=>e.toLocaleDateString(i,{day:"numeric",month:"short",year:e.getFullYear()!==(new Date).getFullYear()?"numeric":void 0});return B`<article class="part ${t.level}" data-part=${t.part}>
      <div class="pic-col">
        <div class="pic">${zt(t.part,n)}</div>
        <span class="care ${t.care}">${function(e,t){return Xt(e,`care_${t}`)}(e,t.care)}</span>
      </div>
      <div class="part-info">
        <h3>${n}</h3>
        <div class="part-value">
          <span class="percent">${void 0===t.percent?"–":`${t.percent} %`}</span>
          ${"ok"!==t.level?B`<span class="tag">${Xt(e,t.level)}</span>`:q}
          ${void 0!==t.hours?B`<span class="hours">${Xt(e,"hours_left",{hours:t.hours})}</span>`:q}
        </div>
        <div class="meter"><div style="width: ${a}%"></div></div>
        ${"due"!==t.level&&t.due?B`<div class="meta"><ha-icon icon="mdi:calendar-clock"></ha-icon>${Xt(e,"due_at",{date:s(t.due)})}</div>`:q}
        ${t.last?B`<div class="meta"><ha-icon icon="mdi:history"></ha-icon>${function(e,t,n){return Xt(e,`last_${t}`,{date:n})}(e,t.care,s(t.last))}</div>`:q}
        <p class="tip">${function(e,t){return en[ke(e)][t]??""}(e,t.part)}</p>
        ${t.reset?B`<button
              class="reset ${r?"confirm":""}"
              @click=${()=>{clearTimeout(this._confirmTimer),r?(this._confirm=void 0,this._call("button","press",{entity_id:t.reset})):(this._confirm=t.part,this._confirmTimer=window.setTimeout(()=>this._confirm=void 0,5e3))}}
            >
              <ha-icon icon=${r?"mdi:check":"mdi:restore"}></ha-icon>
              ${r?Xt(e,"confirm"):function(e,t){return Xt(e,`done_${t}`)}(e,t.care)}
            </button>`:q}
      </div>
    </article>`}_settingsTab(e,t){const n=function(e,t){const n=t.split(".")[1]+"_",i=e.entities?.[t]?.device_id,a=new Set;if(i&&e.entities)for(const t of Object.values(e.entities))t.device_id===i&&a.add(t.entity_id);if(!a.size)for(const t of Object.keys(e.states))t.split(".")[1]?.startsWith(n)&&a.add(t);const r=Object.keys(Wn),s=[];for(const t of a){const[i,a]=t.split(".");if(!Ln.has(i))continue;const o=a.startsWith(n)?a.slice(n.length):r.find(e=>a.endsWith(`_${e}`))??a;if(Pn.has(o))continue;const c=Wn[o],l="config"===e.entities?.[t]?.entity_category;(c||l)&&s.push({entityId:t,domain:i,suffix:o,group:c?c[0]:"weitere"})}const o=e=>{const t=r.indexOf(e.suffix);return t<0?r.length:t};return s.sort((e,t)=>En.indexOf(e.group)-En.indexOf(t.group)||o(e)-o(t)||e.entityId.localeCompare(t.entityId))}(e,t.vacuum).filter(e=>"customized_cleaning"!==e.suffix);if(!n.length)return B`<div class="note">${Xt(e,"no_settings")}</div>
        ${t.configured?B`<div class="settings-grid">${this._roomsSection(e,t)}</div>`:q}`;const i=En.map(e=>[e,n.filter(t=>t.group===e)]).filter(([,e])=>e.length);return B`<p class="lead">${Xt(e,"settings_note")}</p>
      <div class="settings-grid">
        ${t.configured?this._roomsSection(e,t):q}
        ${i.map(([t,n])=>B`<section class="group" data-group=${t}>
            <h2><ha-icon icon=${Tn[t]}></ha-icon>${function(e,t){return Cn[ke(e)][t]}(e,t)}</h2>
            ${this._rows(e,t,n)}
          </section>`)}
      </div>`}_rows(e,t,n){const i=new Map(n.map(e=>[e.suffix,e])),a=new Set,r=[];for(const t of n){if(a.has(t.suffix))continue;const n=/^(.*)_start$/.exec(t.suffix)?.[1],s=n?i.get(`${n}_end`):void 0;s?(a.add(s.suffix),r.push(this._periodRow(e,t,s))):r.push(this._row(e,t))}return"nicht_stoeren"===t&&r.push(B`<p class="group-note">${Xt(e,"dnd_note")}</p>`),r}_row(e,t){const n=e.states[t.entityId],i=e.entities?.[t.entityId]?.name??Se(t.suffix),{name:a,help:r}=function(e,t,n){const i=Wn[t];return i?"de"===ke(e)?{name:i[1],help:i[2]}:{name:i[3],help:i[4]}:{name:n,help:""}}(e,t.suffix,i),s=!n||Ke.has(n.state),o="number"===t.domain;return B`<div class="row ${o?"wide":""} ${s?"off":""}" data-entity=${t.entityId}>
      <div class="label">
        <div class="name">${a}</div>
        ${r?B`<div class="help">${r}</div>`:q}
        ${s?B`<div class="help warn">${Xt(e,"unavailable")}</div>`:q}
      </div>
      <div class="control">${n?this._control(e,t,n,s,a):q}</div>
    </div>`}_periodRow(e,t,n){const i=e.states[t.entityId],a=e.states[n.entityId],r=!i||!a||Ke.has(i.state)||Ke.has(a.state);return B`<div class="row period ${r?"off":""}" data-entity=${t.entityId}>
      <div class="label">
        <div class="name">${Xt(e,"period")}</div>
        ${r?B`<div class="help warn">${Xt(e,"unavailable")}</div>`:q}
      </div>
      <div class="control times">
        ${i?this._time(t,i,r,Xt(e,"from")):q}
        <span class="dash">–</span>
        ${a?this._time(n,a,r,Xt(e,"to")):q}
      </div>
    </div>`}_control(e,t,n,i,a){const r=t.entityId;switch(t.domain){case"switch":{const e="on"===n.state;return B`<button
          class="switch ${e?"on":""}"
          role="switch"
          aria-checked=${e}
          aria-label=${a}
          ?disabled=${i}
          @click=${()=>this._call("switch",e?"turn_off":"turn_on",{entity_id:r})}
        >
          <span></span>
        </button>`}case"select":{const s=n.attributes.options??[],o=s.map(n=>function(e,t,n){const i=ke(e);return Fn[i][`${t}.${n}`]??Fn.de[`${t}.${n}`]??be(e,n)}(e,t.suffix,n));return s.length<=3&&o.join("").length<=16?B`<div class="segmented">
            ${s.map((e,t)=>B`<button
                class=${n.state===e?"on":""}
                aria-pressed=${n.state===e}
                ?disabled=${i}
                @click=${()=>this._call("select","select_option",{entity_id:r,option:e})}
              >
                ${o[t]}
              </button>`)}
          </div>`:B`<select
          aria-label=${a}
          ?disabled=${i}
          .value=${_t(n.state)}
          @change=${e=>this._call("select","select_option",{entity_id:r,option:e.target.value})}
        >
          ${s.map((e,t)=>B`<option value=${e} ?selected=${n.state===e}>${o[t]}</option>`)}
        </select>`}case"number":{const t=n.attributes,s=Number(t.min??0),o=Number(t.max??100),c=Number(t.step??1),l=this._draft[r]??Ge(e,r)??s,d=t.unit_of_measurement?` ${t.unit_of_measurement}`:"";return B`<div class="slider">
          <input
            type="range"
            aria-label=${a}
            min=${s}
            max=${o}
            step=${c}
            .value=${_t(String(l))}
            ?disabled=${i}
            @input=${e=>this._draft={...this._draft,[r]:Number(e.target.value)}}
            @change=${async e=>{await this._call("number","set_value",{entity_id:r,value:Number(e.target.value)});const{[r]:t,...n}=this._draft;this._draft=n}}
          />
          <span class="slider-value">${l.toLocaleString(Zn(e))}${d}</span>
        </div>`}case"text":case"time":return"time"===t.domain||Gn.test(n.state)||/_(start|end)$/.test(t.suffix)?this._time(t,n,i,a):B`<input
          type="text"
          aria-label=${a}
          .value=${_t(n.state)}
          ?disabled=${i}
          @change=${e=>this._call("text","set_value",{entity_id:r,value:e.target.value})}
        />`;default:return B`<span>${n.state}</span>`}}_time(e,t,n,i){const a=Gn.test(t.state)?t.state.padStart(5,"0").slice(0,5):"";return B`<input
      type="time"
      aria-label=${i}
      .value=${_t(a)}
      ?disabled=${n}
      @change=${t=>{const n=t.target.value;Gn.test(n)&&("time"===e.domain?this._call("time","set_value",{entity_id:e.entityId,time:`${n.slice(0,5)}:00`}):this._call("text","set_value",{entity_id:e.entityId,value:n.slice(0,5)}))}}
    />`}_insightRobots(e){return je(e).map(t=>{const n={vacuum:t.vacuum,prefix:Fe(t.vacuum)};return{vacuum:t.vacuum,name:t.name,ids:Object.fromEntries(Ht.map(t=>[t,Pe(e,n,"sensor",Nt[t])]))}})}_statsTab(e,t){const n=Zn(e),i=this._archiveOf(t.vacuum),a=i?.laeufe.length?new Date(1e3*i.laeufe[0].start):void 0,r=Le(e,t.vacuum),s=r.ids.cleaning_history,o=an(s?e.states[s]?.attributes:void 0);return B`<div class="surface stats-box">${In(e,r)}</div>
      <div class="settings-grid stats-grid">
        ${function(e){return B`${vn(e)}${bn(e)}${yn(e)}`}({hass:e,state:this._insights,robots:this._insightRobots(e),vacuum:t.vacuum,runs:qt(i?.laeufe??[],o),archive:i,configured:t.configured,now:new Date})}
        <section class="group" data-group="letzte">
          <h2><ha-icon icon="mdi:history"></ha-icon>${ze(e,"recent")}</h2>
          ${Vn({hass:e,robot:r,selectedRun:this._selectedRun,selectRun:e=>this._selectedRun=e,tracks:i?.wege})}
        </section>
        ${t.configured?B`<section class="group archive" data-group="archiv">
              <h2><ha-icon icon="mdi:archive-outline"></ha-icon>${Xt(e,"archive")}</h2>
              <p>
                ${i&&a?Xt(e,"archive_count",{count:i.laeufe.length.toLocaleString(n),date:a.toLocaleDateString(n)}):Xt(e,"archive_empty")}
              </p>
            </section>`:q}
      </div>`}}function Qn(e,t,n,i){return B`<div class="dlg-head">
    <span class="dlg-icon"><ha-icon icon=${t}></ha-icon></span>
    <h2 id="dlg-title" tabindex="-1">${n}</h2>
    <button class="icon small" aria-label=${ze(e,"close")} title=${ze(e,"close")} @click=${i}>
      <ha-icon icon="mdi:close"></ha-icon>
    </button>
  </div>`}function Jn(e,t){const n=function(e,t){const n=t.einstellungen??{},i=[];return n.cleaning_mode&&i.push(be(e,n.cleaning_mode)),n.cleangenius&&"off"!==n.cleangenius?(i.push(`${ze(e,"cleangenius")} ${be(e,n.cleangenius)}`),n.cleangenius_mode&&i.push(be(e,n.cleangenius_mode))):("on"===n.max_suction_power?i.push(ze(e,"max")):n.suction_level&&i.push(be(e,n.suction_level)),n.mop_pad_humidity&&"sweeping"!==n.cleaning_mode&&i.push(be(e,n.mop_pad_humidity)),n.cleaning_route&&"standard"!==n.cleaning_route&&i.push(be(e,n.cleaning_route))),t.wiederholungen>1&&i.push(`×${t.wiederholungen}`),i.join(" · ")}(e,t);return B`<div class="job-box">
    <div class="job-target">${Ft(e,t)}</div>
    ${n?B`<div class="job-settings">${n}</div>`:q}
  </div>`}Yn.styles=[Ee,Te,Bn,xn,Dn,s`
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
  `],e([pe({attribute:!1})],Yn.prototype,"hass",void 0),e([pe({type:Boolean,reflect:!0})],Yn.prototype,"narrow",void 0),e([pe({attribute:!1})],Yn.prototype,"route",void 0),e([pe({attribute:!1})],Yn.prototype,"panel",void 0),e([me()],Yn.prototype,"_vacuum",void 0),e([me()],Yn.prototype,"_tab",void 0),e([me()],Yn.prototype,"_archive",void 0),e([me()],Yn.prototype,"_archiveFor",void 0),e([me()],Yn.prototype,"_confirm",void 0),e([me()],Yn.prototype,"_selectedRun",void 0),e([me()],Yn.prototype,"_draft",void 0),e([me()],Yn.prototype,"_rooms",void 0),e([me()],Yn.prototype,"_roomsFor",void 0),e([me()],Yn.prototype,"_roomOpen",void 0),e([me()],Yn.prototype,"_roomsBusy",void 0),e([me()],Yn.prototype,"_roomsError",void 0);const Xn=s`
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
`;function ei(e,t){const n=e=>e[0][0]*(e[1][1]*e[2][2]-e[1][2]*e[2][1])-e[0][1]*(e[1][0]*e[2][2]-e[1][2]*e[2][0])+e[0][2]*(e[1][0]*e[2][1]-e[1][1]*e[2][0]),i=n(e);if(Math.abs(i)<1e-12)return;const a=n=>e.map((e,i)=>e.map((e,a)=>a===n?t[i]:e));return[n(a(0))/i,n(a(1))/i,n(a(2))/i]}function ti(e,t=!1){if(!e||e.length<3)return;const[n,i,a]=e.map(e=>t?{from:e.map,to:e.vacuum}:{from:e.vacuum,to:e.map}),r=[n,i,a].map(e=>[e.from.x,e.from.y,1]),s=ei(r,[n.to.x,i.to.x,a.to.x]),o=ei(r,[n.to.y,i.to.y,a.to.y]);return s&&o?{a:s[0],b:s[1],c:s[2],d:o[0],e:o[1],f:o[2]}:void 0}function ni(e,t){return{x:e.a*t.x+e.b*t.y+e.c,y:e.d*t.x+e.e*t.y+e.f}}const ii=(e,t)=>e[t]<<16|e[t+1]<<8|e[t+2],ai=(e,t)=>Math.max(e[t],e[t+1],e[t+2])-Math.min(e[t],e[t+1],e[t+2])<25;function ri(e,t,n,i,a){const r=new Int16Array(t*n).fill(-1),s=i.map(i=>{const r=ni(a,{x:i.x,y:i.y}),s=ni(a,{x:i.x0,y:i.y0}),o=ni(a,{x:i.x1,y:i.y1});return{colour:si(e,t,n,r),box:{x0:Math.min(s.x,o.x),y0:Math.min(s.y,o.y),x1:Math.max(s.x,o.x),y1:Math.max(s.y,o.y)},label:r}}),o=new Map;s.forEach((e,t)=>{e.colour<0||o.set(e.colour,[...o.get(e.colour)??[],t])});for(let i=0;i<n;i++)for(let n=0;n<t;n++){const a=i*t+n,c=4*a;if(e[c+3]<200)continue;if(ai(e,c)){r[a]=e[c]<160?-2:-3;continue}const l=o.get(ii(e,c));if(!l){r[a]=-3;continue}if(1===l.length){r[a]=l[0];continue}const d=l.filter(e=>{const t=s[e].box;return n>=t.x0-1&&n<=t.x1+1&&i>=t.y0-1&&i<=t.y1+1}),h=d.length?d:l;let u=h[0],p=1/0;for(const e of h){const t=(s[e].label.x-n)**2+(s[e].label.y-i)**2;t<p&&([u,p]=[e,t])}r[a]=u}return r}function si(e,t,n,i){const a=Math.round(i.x),r=Math.round(i.y);for(let i=0;i<=12;i++)for(let s=-i;s<=i;s++)for(let o=-i;o<=i;o++){if(Math.max(Math.abs(o),Math.abs(s))!==i)continue;const c=a+o,l=r+s;if(c<0||l<0||c>=t||l>=n)continue;const d=4*(l*t+c);if(e[d+3]>=200&&!ai(e,d))return ii(e,d)}return-1}function oi(e,t){const n=e.trim(),i=/^#([0-9a-f]{6})$/i.exec(n);if(i){const e=parseInt(i[1],16);return[e>>16&255,e>>8&255,255&e]}const a=/^#([0-9a-f]{3})$/i.exec(n);if(a)return[...a[1]].map(e=>parseInt(e+e,16));const r=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(n);return r?[Number(r[1]),Number(r[2]),Number(r[3])]:t}function ci(e,t,n){return[0,1,2].map(i=>Math.round(e[i]*(1-n)+t[i]*n))}const li={rooms:["#dfe7f2","#e3eedf","#f0e6da","#e8e0f0"],wall:"#9aa3ad",floor:"#eceff2"},di={rooms:["#3a4555","#3a4a3e","#4c4236","#463e50"],wall:"#6b737d",floor:"#2d3238"};function hi(e,t,n){const i=n>0&&e?e:void 0;if(n>0&&(!i||i.version!==t.fassung||t.anzahl<n))return;const a=i?[...i.points,...t.punkte]:[...t.punkte];return a.length/2===t.anzahl?{points:a,version:t.fassung,map:t.karte,active:t.aktiv}:void 0}function ui(e,t){if(e.length<4)return"";const n=[];for(let i=0;i+1<e.length;i+=2){const a=ni(t,{x:e[i],y:e[i+1]});n.push(`${i?"L":"M"}${a.x.toFixed(1)} ${a.y.toFixed(1)}`)}return n.join(" ")}class pi{constructor(){this.width=0,this.height=0,this._key=""}load(e,t,n,i,a){if(t===this._key)return;this._key=t;const r=new Image;r.onload=()=>{if(t===this._key){this.width=r.naturalWidth,this.height=r.naturalHeight,this.image=r,this.classes=void 0;try{const e=document.createElement("canvas");e.width=this.width,e.height=this.height;const t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(r,0,0);const a=t.getImageData(0,0,this.width,this.height).data;this.classes=ri(a,this.width,this.height,n,i)}catch{}a()}},r.onerror=()=>{t===this._key&&(this._key="")},r.src=e}get ready(){return this.width>0}draw(e,t){if(!this.ready)return;e.width!==this.width&&(e.width=this.width),e.height!==this.height&&(e.height=this.height);const n=e.getContext("2d");if(!n)return;if(!this.classes)return n.clearRect(0,0,this.width,this.height),void(this.image&&n.drawImage(this.image,0,0));const i=n.createImageData(this.width,this.height);!function(e,t,n){const i=new Map;for(let a=0;a<e.length;a++){const r=e[a],s=4*a;if(-1===r){t[s+3]=0;continue}let o;-2===r?o=n.wall:-3===r?o=n.floor:(o=i.get(r)??n.room(r),i.set(r,o)),t[s]=o[0],t[s+1]=o[1],t[s+2]=o[2],t[s+3]=255}}(this.classes,i.data,t),n.putImageData(i,0,0)}roomAt(e,t){if(!this.classes)return-1;const n=Math.round(e),i=Math.round(t);if(n<0||i<0||n>=this.width||i>=this.height)return-1;for(let e=0;e<=3;e++)for(let t=-e;t<=e;t++)for(let a=-e;a<=e;a++){const e=n+a,r=i+t;if(e<0||r<0||e>=this.width||r>=this.height)continue;const s=this.classes[r*this.width+e];if(s>=0)return s}return-1}}const mi=[67,160,71],gi={sweeping:"mdi:robot-vacuum",mopping:"mdi:water",sweeping_and_mopping:"mdi:robot-vacuum-variant",mopping_after_sweeping:"mdi:debug-step-over"},_i={rooms:"mdi:floor-plan",zones:"mdi:selection-drag",point:"mdi:map-marker-radius-outline"};class fi extends le{constructor(){super(...arguments),this.vacuum="",this.mode="voll",this._selected=[],this._repeats=1,this._mapVersion=0,this._target="rooms",this._zones=[],this._planValue="",this._favName="",this._confirmDelete=!1,this._robotKey="",this._painter=new pi,this._paintedKey="",this._trackPose="",this._trackBusy=!1,this._trackMissing=!1,this._trackPathKey="",this._trackPathD="",this._openRooms=()=>{history.pushState(null,"",ot(this.vacuum,"einstellungen")),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}}willUpdate(e){e.has("vacuum")&&void 0!==e.get("vacuum")&&(this._selected=[],this._zones=[],this._point=void 0,this._dialog=void 0),e.has("vacuum")&&(this._robotKey="",this._track=void 0,this._trackPose="",this._trackMissing=!1),e.has("hass")&&this._watchTrack()}_watchTrack(){const e=this.hass;if(!e||!this.vacuum)return;if(!this._taskRunning())return this._track=void 0,void(this._trackPose="");if(this._trackMissing||!e.callWS)return;const t=this._resolved(e).ids.map,n=JSON.stringify(t?e.states[t]?.attributes.vacuum_position:null);n===this._trackPose||this._trackBusy||(this._trackPose=n,this._loadTrack())}async _loadTrack(){const e=this.hass;if(!e?.callWS)return;const t=this.vacuum,n=n=>e.callWS({type:`${Wt}/fahrweg`,sauger:t,ab:n});this._trackBusy=!0;try{const e=(i=this._track)?i.points.length/2:0;let a=hi(this._track,await n(e),e);!a&&e>0&&(a=hi(void 0,await n(0),0)),t===this.vacuum&&this._taskRunning()&&(this._track=a)}catch{t===this.vacuum&&(this._trackMissing=!0)}finally{this._trackBusy=!1}var i}_trackD(e,t){const n=this._track;if(!n||!this._taskRunning())return"";if(null!==n.map&&n.map!==String(e.attrs.map_id??""))return"";const i=`${e.key}|${n.version}|${n.points.length}|${t?.x},${t?.y}`;if(i!==this._trackPathKey){this._trackPathKey=i;const a=t?[...n.points,t.x,t.y]:n.points;this._trackPathD=ui(a,e.toImage)}return this._trackPathD}_resolved(e){const t=`${this.vacuum}|${Object.keys(e.states).length}|${Object.keys(e.entities??{}).length}`;return this._robot&&t===this._robotKey||(this._robot=Le(e,this.vacuum),this._robotKey=t),this._robot}_id(e){return this._robot?.ids[e]}_state(e){return this.hass?qe(this.hass,this._id(e)):void 0}async _call(e,t,n){try{return await this.hass.callService(e,t,n),!0}catch(e){const t=e?.message??String(e);return this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:ze(this.hass,"failed",{error:t})},bubbles:!0,composed:!0})),!1}}_select(e,t){const n=this._id(e);n&&this._call("select","select_option",{entity_id:n,option:t})}_press(e){const t=this._id(e);t&&this._call("button","press",{entity_id:t})}_vacuum(e){this._call("vacuum",e,{entity_id:this.vacuum})}_primary(e){const t=function(e,t){switch(t.kind){case"pause":return{domain:"vacuum",service:"pause",data:{entity_id:e}};case"resume":case"clean_all":return{domain:"vacuum",service:"start",data:{entity_id:e}};case"clean_rooms":return Et(e,"clean_segment",{segments:t.segments,repeats:t.repeats});case"clean_zones":return Et(e,"clean_zone",{zones:t.zones,repeats:t.repeats});case"clean_spot":return Et(e,"clean_spot",{points:[[t.x,t.y]],repeats:t.repeats});case"goto":return Et(e,"goto",{x:t.x,y:t.y});case"none":return}}(this.vacuum,e);t&&this._call(t.domain,t.service,t.data)}_suction(e){const t=this._id("max_suction_power");"max"!==e?(t&&"on"===this._state("max_suction_power")&&this._call("switch","turn_off",{entity_id:t}),this._select("suction_level",e)):t&&this._call("switch","turn_on",{entity_id:t})}render(){const e=this.hass;if(!e||!this.vacuum)return q;const t=e.states[this.vacuum];if(!t)return B`<div class="warning">${ze(e,"entity_missing",{entity:this.vacuum})}</div>`;const n=this._resolved(e),i=function(e,t){let n,i;for(const[a,r]of Object.entries(e.states))a.startsWith("sensor.")&&r.attributes?.sauger===t&&(Array.isArray(r.attributes.favoriten)&&(n=r.attributes.favoriten),Array.isArray(r.attributes.plaene)&&(i=r.attributes.plaene));if(n||i)return{favorites:n??[],plans:i??[]}}(e,this.vacuum);if("kompakt"===this.mode)return B`${this._problem(e)} ${this._progress(e,t.state)} ${this._favorites(e,i,void 0)}
        ${this._actions(e,t.state,i,void 0)} ${this._plans(e,i)} ${this._dialogs(e,i)}`;const a=this._mapInfo(e,n),r=i?this._currentJob(a):void 0,s="seite"===this.mode?it(e,n,String(t.attributes.friendly_name??n.prefix)):q;return B`${s} ${this._problem(e)}
      <div class="layout">
        <div class="col-map">${this._map(e,a)} ${this._rooms(e,a)}</div>
        <div class="col-side">
          ${this._favorites(e,i,r)} ${this._progress(e,t.state)} ${this._controls(e)}
          ${this._actions(e,t.state,i,r)} ${this._plans(e,i)}
        </div>
      </div>
      ${this._coverage(e,n)} ${this._dialogs(e,i)}`}_dialogs(e,t){return B`<dialog
      aria-labelledby="dlg-title"
      style="color-scheme: ${e.themes?.darkMode?"dark":"light"}"
      @close=${()=>this._dialog=void 0}
      @click=${this._backdrop}
    >
      ${this._jobDialog(e,t)}
    </dialog>`}_currentJob(e){const t=new Map((e?.rooms??[]).map(e=>[e.room_id,e.custom_name||e.name])),n="rooms"!==this._target||this._selected.length?this._repeats:1;return function(e,t,n,i){const a={wiederholungen:Math.min(3,Math.max(1,Math.round(t)||1)),einstellungen:i};switch(e.kind){case"rooms":return e.rooms.length?{ziel:"raeume",raeume:[...e.rooms],raumnamen:e.rooms.map(e=>n(e)??`#${e}`),...a}:{ziel:"alles",...a};case"zones":return e.zones.length?{ziel:"zonen",zonen:e.zones.map(Dt),...a}:void 0;case"point":return e.point?{ziel:"punkt",punkt:[Math.round(e.point.x),Math.round(e.point.y)],...a}:void 0}}(this._currentTarget(),n,e=>t.get(e),function(e){const t={},n=n=>{const i=e(n);void 0===i||Ke.has(i)||(t[n]=i)};n("cleangenius"),n("cleaning_mode");const i=void 0!==t.cleangenius&&"off"!==t.cleangenius;return n("max_suction_power"),i?n("cleangenius_mode"):(n("cleaning_route"),"on"!==t.max_suction_power&&n("suction_level"),"sweeping"!==t.cleaning_mode&&n("mop_pad_humidity")),t}(e=>this._state(e)))}_favorites(e,t,n){return!t||this._taskRunning()?q:t.favorites.length||n?B`<div class="rooms favorites" aria-label=${ze(e,"favorites")}>
      ${t.favorites.map(t=>B`<button class="chip fav-chip" data-favorite=${t.id} title=${Ft(e,t)} @click=${()=>this._openFavorite(t)}>
          <ha-icon icon="mdi:star"></ha-icon>${t.name}
        </button>`)}
      ${n?B`<button class="chip add-fav" data-action="add-favorite" @click=${()=>this._openSave(n)}>
            <ha-icon icon="mdi:star-plus-outline"></ha-icon>${ze(e,"favorite_add")}
          </button>`:q}
    </div>`:q}_plans(e,t){if(!t?.plans.length)return q;const n=new Date;return B`<div class="plans">
      ${t.plans.map(t=>{const i=this._confirmPlan===t.id;return B`<div class="plan" data-plan=${t.id}>
          <ha-icon icon="mdi:calendar-clock"></ha-icon>
          <span class="plan-when">${function(e,t,n){const i=e?.locale?.language??e?.language??"de",a=`${Pt(t.getHours())}:${Pt(t.getMinutes())}`,r=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime(),s=Math.round((r(t)-r(n))/864e5);return 0===s?`${ze(e,"today")} ${a}`:1===s?`${ze(e,"tomorrow")} ${a}`:`${new Intl.DateTimeFormat(i,{weekday:"short",day:"2-digit",month:"2-digit"}).format(t)} ${a}`}(e,new Date(t.zeit),n)}</span>
          <span class="plan-what">${t.name??Ft(e,t)}</span>
          <button
            class=${i?"text danger":"icon small"}
            title=${ze(e,"plan_delete")}
            aria-label=${ze(e,"plan_delete")}
            @click=${()=>this._deletePlan(t.id)}
          >
            ${i?ze(e,"plan_delete_confirm"):B`<ha-icon icon="mdi:close"></ha-icon>`}
          </button>
        </div>`})}
    </div>`}_deletePlan(e){this._confirmPlan===e?(this._confirmPlan=void 0,this._call(Wt,"plan_loeschen",{sauger:this.vacuum,plan:e})):this._confirmPlan=e}_openPlan(e,t){this._job=e,this._favorite=t,this._planValue=Lt(function(e){const t=new Date(e.getTime()+36e5);return t.setSeconds(0,0),t.setMinutes(15*Math.ceil(t.getMinutes()/15)),t}(new Date)),this._dialog="plan"}_openFavorite(e){this._favorite=e,this._confirmDelete=!1,this._dialog="favorite"}_openSave(e){this._job=e,this._favName=function(e,t){const n=t.einstellungen?.cleaning_mode,i=Ft(e,t),a=n?`${i} – ${be(e,n)}`:i;return(t.wiederholungen>1?`${a} ×${t.wiederholungen}`:a).slice(0,40)}(this.hass,e),this._dialog="save_favorite"}async _service(e,t){await this._call(Wt,e,{sauger:this.vacuum,...t})&&(this._dialog=void 0)}_jobDialog(e,t){const n=()=>this._dialog=void 0;if("plan"===this._dialog&&this._job)return function(e){const{hass:t,now:n}=e,i=Ot(e.value),a=!i||i.getTime()<=n.getTime(),r=[["plan_plus",{hours:1},new Date(n.getTime()+36e5)],["plan_plus",{hours:3},new Date(n.getTime()+108e5)],["plan_tomorrow",{time:"09:00"},jt(n,9)]];return B`${Qn(t,"mdi:calendar-clock",e.favorite?e.favorite.name:ze(t,"plan_title"),e.close)}
    <div class="dlg-body">
      ${Jn(t,e.job)}
      <label class="field">
        <span>${ze(t,"plan_at")}</span>
        <input
          type="datetime-local"
          .value=${e.value}
          min=${Lt(n)}
          @input=${t=>e.setValue(t.target.value)}
        />
      </label>
      <div class="quick">
        ${r.map(([n,i,a])=>B`<button class="chip" @click=${()=>e.setValue(Lt(a))}>
            ${ze(t,n,i)}
          </button>`)}
      </div>
      ${i&&a?B`<div class="field-error">${ze(t,"plan_past")}</div>`:q}
      ${e.favorite?q:B`<div class="dlg-hint">${ze(t,"plan_settings")}</div>`}
      <button class="primary" data-action="plan" ?disabled=${a} @click=${e.submit}>
        <ha-icon icon="mdi:calendar-check"></ha-icon><span>${ze(t,"plan_button")}</span>
      </button>
    </div>`}({hass:e,now:new Date,job:this._job,favorite:this._favorite,value:this._planValue,setValue:e=>this._planValue=e,submit:()=>{const e=Ot(this._planValue);if(!e)return;const t=this._favorite?{favorit:this._favorite.id}:{...this._job};this._service("planen",{zeitpunkt:e.toISOString(),...t})},close:n});if("favorite"===this._dialog&&this._favorite){const t=this._favorite;return function(e){const{hass:t}=e;return B`${Qn(t,"mdi:star",e.favorite.name,e.close)}
    <div class="dlg-body">
      ${Jn(t,e.favorite)}
      <div class="dlg-actions">
        <button class="primary" data-action="start" ?disabled=${e.busy} @click=${e.start}>
          <ha-icon icon="mdi:play"></ha-icon><span>${ze(t,"favorite_start")}</span>
        </button>
        <button class="secondary" data-action="plan" @click=${e.plan}>
          <ha-icon icon="mdi:calendar-clock"></ha-icon><span>${ze(t,"favorite_plan")}</span>
        </button>
      </div>
      <button class="text ${e.confirmDelete?"danger":""} delete" data-action="delete" @click=${e.remove}>
        <ha-icon icon="mdi:delete-outline"></ha-icon>${ze(t,e.confirmDelete?"favorite_delete_confirm":"favorite_delete")}
      </button>
    </div>`}({hass:e,favorite:t,busy:this._taskRunning(),confirmDelete:this._confirmDelete,start:()=>{this._service("starten",{favorit:t.id})},plan:()=>this._openPlan(t,t),remove:()=>{this._confirmDelete?this._service("favorit_loeschen",{favorit:t.id}):this._confirmDelete=!0},close:n})}if("save_favorite"===this._dialog&&this._job){const i=this._job;return function(e){const{hass:t}=e,n=e.name.trim(),i=e.existing.some(e=>e.toLocaleLowerCase()===n.toLocaleLowerCase());return B`${Qn(t,"mdi:star-plus-outline",ze(t,"favorite_save_title"),e.close)}
    <div class="dlg-body">
      ${Jn(t,e.job)}
      <label class="field">
        <span>${ze(t,"favorite_name")}</span>
        <input
          type="text"
          maxlength="40"
          .value=${e.name}
          @input=${t=>e.setName(t.target.value)}
          @keydown=${t=>{"Enter"===t.key&&n&&e.save()}}
        />
      </label>
      ${i?B`<div class="dlg-hint">${ze(t,"favorite_same_name")}</div>`:q}
      <button class="primary" data-action="save" ?disabled=${!n} @click=${e.save}>
        <ha-icon icon="mdi:star-check-outline"></ha-icon><span>${ze(t,"favorite_save")}</span>
      </button>
    </div>`}({hass:e,job:i,name:this._favName,existing:(t?.favorites??[]).map(e=>e.name),setName:e=>this._favName=e,save:()=>{this._service("favorit_speichern",{name:this._favName.trim(),...i})},close:n})}return q}_backdrop(e){const t=e.currentTarget,n=t.getBoundingClientRect();e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom||e.target!==t||(this._dialog=void 0)}_problem(e){const t=this._state("error"),n=this._id("problem"),i=n?e.states[n]:void 0,a=void 0!==t&&"no_error"!==t&&"none"!==t;if(!a&&"on"!==i?.state)return q;const r=i?.attributes.code??i?.attributes.type,s=a?Me(e,t):r?Me(e,r):ze(e,"problem"),o=this._id("clear_warning");return B`<div class="problem" role="alert">
      <ha-icon icon="mdi:alert-circle"></ha-icon>
      <span>${s}</span>
      ${o&&void 0!==qe(e,o)?B`<button class="text" @click=${()=>this._press("clear_warning")}>${ze(e,"clear_warning")}</button>`:q}
    </div>`}_mapInfo(e,t){const n=t.ids.map?e.states[t.ids.map]:void 0,i=n?.attributes.entity_picture;if(!n||!i||Ke.has(n.state))return;const a=n.attributes,r=ti(a.calibration_points),s=ti(a.calibration_points,!0);if(!r||!s)return;const o=Object.values(a.rooms??{}),c=`${a.map_id??""}|${a.updated_at??""}`,l=`${i}${i.includes("?")?"&":"?"}v=${encodeURIComponent(c)}`,d=`${t.ids.map}|${c}|${JSON.stringify(o.map(e=>[e.room_id,e.x,e.y]))}`;return{rooms:o,toImage:r,toMm:s,src:l,key:d,attrs:a}}_map(e,t){if(!t)return B`<div class="map empty">${ze(e,"no_map")}</div>`;this._followMap(t),this._painter.load(t.src,t.key,t.rooms,t.toImage,()=>{this._paintedKey="",this._mapVersion++});const n=this._painter,i=n.ready?`${n.width} / ${n.height}`:"4 / 3";return B`<div class="map" style="aspect-ratio: ${i}">
      <canvas></canvas>
      ${n.ready?this._overlay(t):q}
    </div>
    ${this._taskRunning()?q:this._mapTools(e)}`}_followMap(e){const t=String(e.attrs.map_id??"");void 0!==this._mapId&&t!==this._mapId&&(this._selected=[],this._zones=[],this._point=void 0),this._mapId=t}_mapTools(e){return B`<div class="segmented targets" role="radiogroup">
      ${["rooms","zones","point"].map(t=>B`<button
          role="radio"
          data-target=${t}
          aria-checked=${this._target===t}
          class=${this._target===t?"on":""}
          title=${ze(e,`target_${t}`)}
          aria-label=${ze(e,`target_${t}`)}
          @click=${()=>this._target=t}
        >
          <ha-icon icon=${_i[t]}></ha-icon><span>${ze(e,`target_${t}`)}</span>
        </button>`)}
    </div>`}_currentTarget(){return"zones"===this._target?{kind:"zones",zones:this._zones}:"point"===this._target?{kind:"point",point:this._point}:{kind:"rooms",rooms:this._selected}}_highlighted(e){return this._taskRunning()&&e?{selected:Ct(e.attrs.pending_segments),done:Ct(e.attrs.completed_segments)}:{selected:"rooms"===this._target?this._selected:[],done:[]}}_taskRunning(){const e=this.hass?.states[this.vacuum]?.state??"";return St.has(e)||"paused"===e||"returning"===e}_overlay(e){const{width:t,height:n}=this._painter,i=Math.max(t,n)/360,{selected:a}=this._highlighted(e),r=e.attrs.vacuum_position,s=e.attrs.charger_position,o=!this._taskRunning()&&"zones"===this._target,c=this._trackD(e,r);return B`<svg
      class="overlay ${o?"drawing":""}"
      viewBox="0 0 ${t} ${n}"
      preserveAspectRatio="xMidYMid meet"
      @click=${t=>this._mapClick(t,e)}
      @pointerdown=${t=>this._pointerDown(t,e)}
      @pointermove=${t=>this._pointerMove(t,e)}
      @pointerup=${e=>this._pointerUp(e)}
      @pointercancel=${e=>this._pointerUp(e)}
    >
      ${e.rooms.map(t=>{const n=ni(e.toImage,{x:t.x,y:t.y}),r=a.indexOf(t.room_id),s=t.custom_name||t.name;return U`<g class="label ${r>=0?"chosen":""}">
          <text x=${n.x} y=${n.y} font-size=${10*i}>${s}</text>
          ${r>=0&&!this._taskRunning()&&a.length>1?U`<circle cx=${n.x} cy=${n.y-13*i} r=${7*i}></circle>
                  <text class="badge" x=${n.x} y=${n.y-13*i} font-size=${9*i}>${r+1}</text>`:q}
        </g>`})}
      ${c?U`<path class="track" d=${c} stroke-width=${1.6*i}></path>`:q}
      ${s?this._charger(e.toImage,s,i):q}
      ${"zones"!==this._target||this._taskRunning()?q:this._zoneShapes(e,i)}
      ${"point"===this._target&&this._point&&!this._taskRunning()?this._pointMarker(e,i):q}
      ${r?this._robotMarker(e.toImage,r,i):q}
    </svg>`}_zoneRect(e,t){const n=ni(e.toImage,{x:t[0],y:t[1]}),i=ni(e.toImage,{x:t[2],y:t[3]});return{x:Math.min(n.x,i.x),y:Math.min(n.y,i.y),w:Math.abs(i.x-n.x),h:Math.abs(i.y-n.y)}}_zoneShapes(e,t){const n=7*t;return this._zones.map((i,a)=>{const r=this._zoneRect(e,i);return U`<g class="zone">
        <rect x=${r.x} y=${r.y} width=${r.w} height=${r.h} data-zone=${a}></rect>
        <circle class="handle" cx=${r.x+r.w} cy=${r.y+r.h} r=${n} data-resize=${a}></circle>
        <g class="delete" data-delete=${a}>
          <circle cx=${r.x+r.w} cy=${r.y} r=${n} data-delete=${a}></circle>
          <path d="M ${r.x+r.w-.4*n} ${r.y-.4*n} L ${r.x+r.w+.4*n} ${r.y+.4*n} M ${r.x+r.w+.4*n} ${r.y-.4*n} L ${r.x+r.w-.4*n} ${r.y+.4*n}"></path>
        </g>
        <text class="zone-label" x=${r.x+4*t} y=${r.y+8*t} font-size=${9*t}>${a+1}</text>
      </g>`})}_pointMarker(e,t){const n=ni(e.toImage,this._point),i=t;return U`<g class="target">
      <circle class="ring" cx=${n.x} cy=${n.y} r=${14*i}></circle>
      <path d="M ${n.x} ${n.y} l ${-6*i} ${-14*i} a ${6.5*i} ${6.5*i} 0 1 1 ${12*i} 0 z"></path>
      <circle class="dot" cx=${n.x} cy=${n.y-15*i} r=${2.4*i}></circle>
    </g>`}_eventPoint(e,t){const n=e.currentTarget.getScreenCTM();if(!n)return;const i=new DOMPoint(e.clientX,e.clientY).matrixTransform(n.inverse());return{px:{x:i.x,y:i.y},mm:ni(t.toMm,{x:i.x,y:i.y})}}_pointerDown(e,t){if(this._taskRunning()||"zones"!==this._target||e.button>0)return;const n=this._eventPoint(e,t);if(!n)return;const i=e.target,a=i.closest("[data-delete]")?.getAttribute("data-delete");if(null!=a)return this._zones=this._zones.filter((e,t)=>t!==Number(a)),void e.preventDefault();const r=i.getAttribute("data-resize"),s=i.getAttribute("data-zone");let o;if(null!=r){const e=Number(r);o={mode:"resize",index:e,start:n.mm,orig:this._zones[e],moved:!1}}else if(null!=s){const e=Number(s);o={mode:"move",index:e,start:n.mm,orig:this._zones[e],moved:!1}}else{if(this._zones.length>=10)return;const e=[n.mm.x,n.mm.y,n.mm.x,n.mm.y];this._zones=[...this._zones,e],o={mode:"new",index:this._zones.length-1,start:n.mm,orig:e,moved:!1}}this._drag=o,e.currentTarget.setPointerCapture(e.pointerId),e.preventDefault()}_pointerMove(e,t){const n=this._drag;if(!n)return;const i=this._eventPoint(e,t);if(!i)return;const a=i.mm.x-n.start.x,r=i.mm.y-n.start.y;Math.hypot(a,r)>150&&(n.moved=!0);const s=n.orig;let o;if("move"===n.mode)o=[s[0]+a,s[1]+r,s[2]+a,s[3]+r];else if("new"===n.mode)o=[s[0],s[1],i.mm.x,i.mm.y];else{const e=this._zoneRect(t,s),n=ni(t.toMm,{x:e.x,y:e.y});o=[n.x,n.y,i.mm.x,i.mm.y]}this._zones=this._zones.map((e,t)=>t===n.index?o:e)}_pointerUp(e){const t=this._drag;if(!t)return;this._drag=void 0,e.currentTarget.releasePointerCapture?.(e.pointerId);let n=this._zones[t.index];if(n){if("new"===t.mode&&!t.moved){const e=750;n=[t.start.x-e,t.start.y-e,t.start.x+e,t.start.y+e]}this._zones=this._zones.map((e,i)=>i===t.index?Dt(n):e)}}_charger(e,t,n){const i=ni(e,t),a=7*n;return U`<g class="charger">
      <rect x=${i.x-a} y=${i.y-a} width=${2*a} height=${2*a} rx=${2.5*n}></rect>
      <path d="M ${i.x+1.2*n} ${i.y-4.5*n} L ${i.x-2.5*n} ${i.y+.8*n} L ${i.x} ${i.y+.8*n} L ${i.x-1.2*n} ${i.y+4.5*n} L ${i.x+2.5*n} ${i.y-.8*n} L ${i.x} ${i.y-.8*n} Z"></path>
    </g>`}_robotMarker(e,t,n){const i=ni(e,t),a=8*n;let r=q;if("number"==typeof t.a){const n=t.a*Math.PI/180,s=e.a*Math.cos(n)+e.b*Math.sin(n),o=e.d*Math.cos(n)+e.e*Math.sin(n),c=Math.hypot(s,o)||1,l=s/c,d=o/c;r=U`<circle class="eye" cx=${i.x+l*a*.45} cy=${i.y+d*a*.45} r=${.3*a}></circle>`}return U`<g class="robot">
      <circle class="halo" cx=${i.x} cy=${i.y} r=${1.9*a}></circle>
      <circle cx=${i.x} cy=${i.y} r=${a}></circle>
      ${r}
    </g>`}_mapClick(e,t){if(this._taskRunning()||"zones"===this._target)return;const n=this._eventPoint(e,t);if(!n)return;if("point"===this._target)return void(this._painter.roomAt(n.px.x,n.px.y)>=0&&(this._point=n.mm));const i=this._painter.roomAt(n.px.x,n.px.y);i<0||!t.rooms[i]||(this._selected=Tt(this._selected,t.rooms[i].room_id))}updated(e){super.updated(e),this._paint();const t=this._dialogEl;t&&this._dialog&&!t.open?(t.showModal(),t.querySelector("h2")?.focus()):t&&!this._dialog&&t.open&&t.close()}_palette(e){const t=Boolean(this.hass?.themes?.darkMode),n=t?di:li,i=getComputedStyle(this).getPropertyValue("--primary-color"),a=oi(i,[3,169,244]),{selected:r,done:s}=this._highlighted(e),o=e.rooms.map((e,t)=>oi(n.rooms[(e.color_index??t)%4],[200,200,200])),c=e.rooms.map((e,n)=>{if(s.includes(e.room_id))return ci(o[n],mi,t?.45:.4);const i=this._taskRunning()?.3:.45;return r.includes(e.room_id)?ci(o[n],a,t?i+.1:i):o[n]}),l={wall:oi(n.wall,[150,150,150]),floor:oi(n.floor,[230,230,230]),room:e=>c[e]??o[0]};return{palette:l,key:`${t}|${i}|${c.flat().join(",")}`}}_paint(){const e=this._canvas,t=this._robot;if(!(e&&this.hass&&t&&this._painter.ready))return;const n=this._mapInfo(this.hass,t);if(!n)return;const{palette:i,key:a}=this._palette(n),r=`${this._mapVersion}|${a}`;r===this._paintedKey&&e.width===this._painter.width||(this._paintedKey=r,this._painter.draw(e,i))}_rooms(e,t){if(!t||!t.rooms.length)return q;const n=this._taskRunning();if(!n&&"zones"===this._target)return B`<div class="rooms">
        <span class="hint-line"><ha-icon icon="mdi:gesture-tap"></ha-icon>${ze(e,"zone_hint")}</span>
        ${this._zones.length?B`<button class="chip clear-zones" @click=${()=>this._zones=[]}>
              <ha-icon icon="mdi:delete-outline"></ha-icon>${ze(e,"zones_clear")}
            </button>`:q}
      </div>`;if(!n&&"point"===this._target)return B`<div class="rooms">
        <span class="hint-line"><ha-icon icon="mdi:gesture-tap"></ha-icon>${ze(e,"point_hint")}</span>
      </div>`;const{selected:i,done:a}=this._highlighted(t);return B`<div class="rooms">
      <button
        class="chip ${n||i.length?"":"on"}"
        ?disabled=${n}
        @click=${()=>this._selected=[]}
      >
        <ha-icon icon="mdi:home-outline"></ha-icon>${ze(e,"scope_all")}
      </button>
      ${function(e){const t=e=>e.custom_name||e.name||"";return[...e].sort((e,n)=>t(e).localeCompare(t(n),"de",{numeric:!0,sensitivity:"base"})||e.room_id-n.room_id)}(t.rooms).map(e=>{const t=i.includes(e.room_id),r=a.includes(e.room_id);return B`<button
          class="chip room-chip ${t?"on":""} ${r?"done":""}"
          data-room=${e.room_id}
          ?disabled=${n}
          @click=${()=>this._selected=Tt(this._selected,e.room_id)}
        >
          ${r?B`<ha-icon icon="mdi:check"></ha-icon>`:q}${e.custom_name||e.name}
        </button>`})}
    </div>`}_progress(e,t){if(!this._taskRunning())return q;const n=Ge(e,this._id("cleaning_progress")),i=Ge(e,this._id("cleaned_area")),a=Ge(e,this._id("cleaning_time")),r=this._state("current_room"),s=this._id("skip_current_area");return B`<div class="progress">
      <div class="progress-line">
        <span class="value">${n??0} %</span>
        <span class="facts">
          ${void 0!==i?B`<span><ha-icon icon="mdi:texture-box"></ha-icon>${i} m²</span>`:q}
          ${void 0!==a?B`<span><ha-icon icon="mdi:timer-outline"></ha-icon>${a} min</span>`:q}
        </span>
      </div>
      <div class="bar"><div style="width: ${Math.min(100,Math.max(0,n??0))}%"></div></div>
      ${r||s&&void 0!==qe(e,s)&&"cleaning"===t?B`<div class="progress-line small">
            <span>${r?ze(e,"now_in",{room:r}):""}</span>
            ${s&&void 0!==qe(e,s)&&"cleaning"===t?B`<button class="text" @click=${()=>this._press("skip_current_area")}>
                  <ha-icon icon="mdi:skip-next"></ha-icon>${ze(e,"skip")}
                </button>`:q}
          </div>`:q}
    </div>`}_segmented(e,t,n,i={}){const a=this._id(n),r=a?e.states[a]:void 0;if(!r)return q;const s=r.attributes.options??[],o=Ke.has(r.state),c=i.extra?.on??!1,l=i.onPick??(e=>this._select(n,e));return B`<div class="row">
      <div class="row-title">
        ${ze(e,t)}
        ${o&&this._taskRunning()?B`<span class="hint">${ze(e,"locked")}</span>`:q}
      </div>
      <div class="segmented ${o?"locked":""}" role="radiogroup" data-key=${n}>
        ${s.map(t=>B`<button
              role="radio"
              aria-checked=${!c&&r.state===t}
              class=${c||r.state!==t?"":"on"}
              ?disabled=${o}
              @click=${()=>l(t)}
            >
              ${be(e,t)}
            </button>`)}
        ${i.extra?B`<button
              role="radio"
              aria-checked=${c}
              class=${c?"on":""}
              ?disabled=${o}
              @click=${()=>l(i.extra.value)}
            >
              ${i.extra.label}
            </button>`:q}
      </div>
    </div>`}_controls(e){const t=this._id("cleaning_mode"),n=t?e.states[t]:void 0,i=this._state("cleangenius"),a=void 0!==i&&"off"!==i,r="on"===this._state("customized_cleaning"),s=!n||Ke.has(n.state),o="sweeping"===n?.state,c=this._id("max_suction_power"),l="on"===this._state("max_suction_power");return B`<div class="controls">
      ${n?B`<div class="modes" role="radiogroup" data-key="cleaning_mode">
            ${(n.attributes.options??[]).map(t=>B`<button
                role="radio"
                aria-checked=${n.state===t}
                class="mode ${n.state===t?"on":""}"
                ?disabled=${s}
                @click=${()=>this._select("cleaning_mode",t)}
              >
                <ha-icon icon=${gi[t]??"mdi:broom"}></ha-icon>
                <span>${be(e,t)}</span>
              </button>`)}
          </div>`:q}
      ${r?q:this._segmented(e,"cleangenius","cleangenius")}
      ${r?B`<div class="note">
            <ha-icon icon="mdi:floor-plan"></ha-icon><span>${ze(e,"customized_active")}</span>
            <button class="note-link" data-action="room-settings" @click=${this._openRooms}>${ze(e,"room_settings")}</button>
          </div>`:a?B`${this._segmented(e,"cleangenius_mode","cleangenius_mode")}
            <div class="note"><ha-icon icon="mdi:creation"></ha-icon>${ze(e,"cleangenius_active")}</div>`:B`${this._segmented(e,"suction","suction_level",{extra:c?{value:"max",label:ze(e,"max"),on:l}:void 0,onPick:e=>this._suction(e)})}
          ${o?q:this._segmented(e,"water","mop_pad_humidity")}
          ${this._id("cleaning_route")?this._segmented(e,"route","cleaning_route"):o?q:this._segmented(e,"mopping_type","mopping_type")}`}
      ${this._showRepeats()?B`<div class="row">
            <div class="row-title">${ze(e,"repeats")}</div>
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
    </div>`}_showRepeats(){return!this._taskRunning()&&("rooms"!==this._target||this._selected.length>0)}_label(e,t){switch(t.kind){case"pause":return ze(e,"pause");case"resume":return ze(e,"resume");case"clean_all":return ze(e,"clean_all");case"clean_rooms":return 1===t.segments.length?ze(e,"clean_room"):ze(e,"clean_rooms",{count:t.segments.length});case"clean_zones":return 1===t.zones.length?ze(e,"clean_zone"):ze(e,"clean_zones",{count:t.zones.length});case"clean_spot":return ze(e,"clean_spot");case"goto":return ze(e,"goto");case"none":return ze(e,"zone"===t.need?"need_zone":"need_point")}}_actions(e,t,n,i){const a=function(e,t,n){if(St.has(e))return{kind:"pause"};if("paused"===e)return{kind:"resume"};const i=Mt(n);switch(t.kind){case"rooms":return t.rooms.length?{kind:"clean_rooms",segments:[...t.rooms],repeats:i}:{kind:"clean_all"};case"zones":return t.zones.length?{kind:"clean_zones",zones:t.zones.map(Dt),repeats:i}:{kind:"none",need:"zone"};case"point":return t.point?{kind:"clean_spot",...Rt(t.point),repeats:i}:{kind:"none",need:"point"}}}(t,this._currentTarget(),this._repeats),r="pause"===a.kind?"mdi:pause":"mdi:play",s=this._taskRunning(),o="docked"===t,c=!s&&"point"===this._target&&this._point?{kind:"goto",...Rt(this._point)}:void 0;return B`<div class="actions">
      <button class="primary" ?disabled=${"none"===a.kind} @click=${()=>this._primary(a)}>
        <ha-icon icon=${r}></ha-icon><span>${this._label(e,a)}</span>
      </button>
      ${n&&i&&a.kind.startsWith("clean_")?B`<button
            class="icon plan-button"
            data-action="plan"
            title=${ze(e,"plan")}
            aria-label=${ze(e,"plan")}
            @click=${()=>this._openPlan(i)}
          >
            <ha-icon icon="mdi:calendar-clock"></ha-icon>
          </button>`:q}
      ${c?B`<button class="secondary" @click=${()=>this._primary(c)}>
            <ha-icon icon="mdi:map-marker-path"></ha-icon><span>${ze(e,"goto")}</span>
          </button>`:q}
      ${s?B`<button class="icon" title=${ze(e,"stop")} aria-label=${ze(e,"stop")} @click=${()=>this._vacuum("stop")}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:q}
      <button
        class="icon"
        title=${ze(e,"dock")}
        aria-label=${ze(e,"dock")}
        ?disabled=${o}
        @click=${()=>this._vacuum("return_to_base")}
      >
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      ${c?q:B`<button class="icon" title=${ze(e,"locate")} aria-label=${ze(e,"locate")} @click=${()=>this._vacuum("locate")}>
            <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
          </button>`}
    </div>`}_coverage(e,t){const n=We.filter(e=>t.missing.includes(e));if(!n.length)return q;const i=Object.values(Ce).reduce((e,t)=>e+Object.keys(t).length,0),a=i-t.missing.length;return B`<details class="coverage">
      <summary>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${ze(e,"entities_found",{found:a,total:i})}
      </summary>
      <div class="warning">${ze(e,"required_missing")}</div>
      ${Object.keys(Ce).map(n=>{const i=Object.keys(Ce[n]),a=i.filter(e=>t.missing.includes(e));return B`<div class="group">
          <span class="group-name">${ze(e,`group_${n}`)}</span>
          <span class="group-count ${a.length?"partial":""}">${i.length-a.length}/${i.length}</span>
          ${a.length?B`<div class="missing">${ze(e,"entities_missing")}: ${a.join(", ")}</div>`:q}
        </div>`})}
      <div class="version">MOVA Cockpit ${Un}</div>
    </details>`}}fi.styles=[ct,lt,Xn,s`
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
    .overlay circle,
    .overlay .track {
      pointer-events: none;
    }
    .overlay .track {
      fill: none;
      stroke: var(--mvc-accent);
      stroke-opacity: 0.75;
      stroke-linecap: round;
      stroke-linejoin: round;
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
    .segmented button.on {
      background: var(--card-background-color, #fff);
      color: var(--ds-gold-text, var(--mvc-accent));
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
  `],e([pe({attribute:!1})],fi.prototype,"hass",void 0),e([pe()],fi.prototype,"vacuum",void 0),e([pe({reflect:!0})],fi.prototype,"mode",void 0),e([me()],fi.prototype,"_selected",void 0),e([me()],fi.prototype,"_repeats",void 0),e([me()],fi.prototype,"_mapVersion",void 0),e([me()],fi.prototype,"_target",void 0),e([me()],fi.prototype,"_zones",void 0),e([me()],fi.prototype,"_point",void 0),e([me()],fi.prototype,"_dialog",void 0),e([me()],fi.prototype,"_job",void 0),e([me()],fi.prototype,"_favorite",void 0),e([me()],fi.prototype,"_planValue",void 0),e([me()],fi.prototype,"_favName",void 0),e([me()],fi.prototype,"_confirmDelete",void 0),e([me()],fi.prototype,"_confirmPlan",void 0),e([ge("canvas")],fi.prototype,"_canvas",void 0),e([ge("dialog")],fi.prototype,"_dialogEl",void 0),e([me()],fi.prototype,"_track",void 0);class vi extends le{constructor(){super(...arguments),this.vacuum="",this.start=0,this._version=0,this._painter=new pi,this._loadedFor="",this._paintedKey=""}willUpdate(e){const t=`${this.vacuum}|${this.start}`;(e.has("vacuum")||e.has("start")||e.has("hass"))&&t!==this._loadedFor&&this.hass&&(this._loadedFor=t,this._track=void 0,this._load(t))}async _load(e){let t=null;try{t=hi(void 0,await this.hass.callWS({type:`${Wt}/fahrweg`,sauger:this.vacuum,start:this.start}),0)??null}catch{t=null}e===this._loadedFor&&(this._track=t)}_camera(){const e=this.hass;if(!e)return;const t=Le(e,this.vacuum).ids.map,n=t?e.states[t]:void 0,i=n?.attributes.entity_picture;if(!n||!i||Ke.has(n.state))return;const a=n.attributes,r=ti(a.calibration_points);if(!r)return;const s=Object.values(a.rooms??{}),o=`${a.map_id??""}|${a.updated_at??""}`,c=`${i}${i.includes("?")?"&":"?"}v=${encodeURIComponent(o)}`,l=`${t}|${o}|${JSON.stringify(s.map(e=>[e.room_id,e.x,e.y]))}`;return{attrs:a,toImage:r,rooms:s,src:c,key:l,mapId:String(a.map_id??"")}}render(){const e=this.hass;if(!e)return q;const t=this._track;if(void 0===t)return B`<p class="note">${ze(e,"track_loading")}</p>`;if(null===t||t.points.length<4)return B`<p class="note">${ze(e,"track_none")}</p>`;const n=this._camera();if(!n)return B`<p class="note">${ze(e,"no_map")}</p>`;if(null!==t.map&&t.map!==n.mapId)return B`<p class="note">${ze(e,"track_other_map")}</p>`;this._painter.load(n.src,n.key,n.rooms,n.toImage,()=>{this._paintedKey="",this._version++});const i=this._painter;if(!i.ready)return B`<p class="note">${ze(e,"track_loading")}</p>`;const a=Math.max(i.width,i.height)/360,r=t.points,s=ni(n.toImage,{x:r[0],y:r[1]}),o=ni(n.toImage,{x:r[r.length-2],y:r[r.length-1]});return B`<div class="map" style="aspect-ratio: ${i.width} / ${i.height}">
        <canvas></canvas>
        <svg class="overlay" viewBox="0 0 ${i.width} ${i.height}" preserveAspectRatio="xMidYMid meet">
          ${U`<path class="track" d=${ui(r,n.toImage)} stroke-width=${1.4*a}></path>
            <circle class="start" cx=${s.x} cy=${s.y} r=${4*a}></circle>
            <circle class="end" cx=${o.x} cy=${o.y} r=${4*a}></circle>`}
        </svg>
      </div>
      <p class="note">${ze(e,"track_note")}</p>`}updated(){const e=this._canvas,t=this._camera();if(!e||!t||!this._painter.ready)return;const n=Boolean(this.hass?.themes?.darkMode),i=`${this._version}|${n}|${t.key}`;if(i===this._paintedKey&&e.width===this._painter.width)return;this._paintedKey=i;const a=n?di:li,r=t.rooms.map((e,t)=>oi(a.rooms[(e.color_index??t)%4],[200,200,200])),s={wall:oi(a.wall,[150,150,150]),floor:oi(a.floor,[230,230,230]),room:e=>r[e]??r[0]??[200,200,200]};this._painter.draw(e,s)}}vi.styles=s`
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
    .track {
      fill: none;
      stroke: var(--mvc-accent, var(--primary-color));
      stroke-opacity: 0.8;
      stroke-linecap: round;
      stroke-linejoin: round;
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
  `,e([pe({attribute:!1})],vi.prototype,"hass",void 0),e([pe()],vi.prototype,"vacuum",void 0),e([pe({type:Number})],vi.prototype,"start",void 0),e([me()],vi.prototype,"_track",void 0),e([me()],vi.prototype,"_version",void 0),e([ge("canvas")],vi.prototype,"_canvas",void 0);const bi=[["mova-control",fi],["mova-run-map",vi],["mova-card",dt],["mova-card-editor",De],["mova-panel",Yn],["mova-vacuum-card",dt],["mova-vacuum-card-editor",De]];const $i=window;$i.__mova||($i.__mova=!0,function e(t,n=0){window.customElements.get("home-assistant")||n>=3e4?t():setTimeout(()=>e(t,n+100),100)}(function(){const e=window.customElements;for(const[t,n]of bi)e.get(t)||e.define(t,class extends n{})}),$i.customCards=$i.customCards??[],$i.customCards.push({type:"mova-card",name:"MOVA Cockpit",description:"Steuerung, Karte, Favoriten und Planen für MOVA-Roboter (voll oder kompakt) – auf Basis des Add-ons MOVA Local von JustAnotherPU",preview:!1,documentationURL:"https://github.com/hubelbubel/ha-mova-vacuum-card"}),console.info(`%c MOVA Cockpit ${Un} `,"background:#2a78d6;color:#fff;border-radius:4px"));
