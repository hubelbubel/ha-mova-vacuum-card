function t(t,e,s,i){var n,r=arguments.length,o=r<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,s,i);else for(var a=t.length-1;a>=0;a--)(n=t[a])&&(o=(r<3?n(o):r>3?n(e,s,o):n(e,s))||o);return r>3&&o&&Object.defineProperty(e,s,o),o}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),n=new WeakMap;let r=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&n.set(e,t))}return t}toString(){return this.cssText}};const o=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,p=globalThis,_=p.trustedTypes,g=_?_.emptyScript:"",m=p.reactiveElementPolyfillSupport,f=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},$=(t,e)=>!a(t,e),v={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=v){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&c(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:n}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const r=i?.call(this);n?.call(this,e),this.requestUpdate(t,r,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??v}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(o(t))}else void 0!==t&&e.push(o(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),n=e.litNonce;void 0!==n&&i.setAttribute("nonce",n),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const n=(void 0!==s.converter?.toAttribute?s.converter:y).toAttribute(e,s.type);this._$Em=t,null==n?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=i;const r=n.fromAttribute(e,t.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(t,e,s,i=!1,n){if(void 0!==t){const r=this.constructor;if(!1===i&&(n=this[t]),s??=r.getPropertyOptions(t),!((s.hasChanged??$)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:n},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==n||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[f("elementProperties")]=new Map,b[f("finalized")]=new Map,m?.({ReactiveElement:b}),(p.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,A=t=>t,x=w.trustedTypes,S=x?x.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+k,O=`<${C}>`,M=document,P=()=>M.createComment(""),U=t=>null===t||"object"!=typeof t&&"function"!=typeof t,z=Array.isArray,R="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,T=/-->/g,j=/>/g,H=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),L=/'/g,W=/"/g,D=/^(?:script|style|textarea|title)$/i,V=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),B=V(1),I=V(2),K=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),F=new WeakMap,Z=M.createTreeWalker(M,129);function G(t,e){if(!z(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const J=(t,e)=>{const s=t.length-1,i=[];let n,r=2===e?"<svg>":3===e?"<math>":"",o=N;for(let e=0;e<s;e++){const s=t[e];let a,c,l=-1,d=0;for(;d<s.length&&(o.lastIndex=d,c=o.exec(s),null!==c);)d=o.lastIndex,o===N?"!--"===c[1]?o=T:void 0!==c[1]?o=j:void 0!==c[2]?(D.test(c[2])&&(n=RegExp("</"+c[2],"g")),o=H):void 0!==c[3]&&(o=H):o===H?">"===c[0]?(o=n??N,l=-1):void 0===c[1]?l=-2:(l=o.lastIndex-c[2].length,a=c[1],o=void 0===c[3]?H:'"'===c[3]?W:L):o===W||o===L?o=H:o===T||o===j?o=N:(o=H,n=void 0);const h=o===H&&t[e+1].startsWith("/>")?" ":"";r+=o===N?s+O:l>=0?(i.push(a),s.slice(0,l)+E+s.slice(l)+k+h):s+k+(-2===l?e:h)}return[G(t,r+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class Y{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let n=0,r=0;const o=t.length-1,a=this.parts,[c,l]=J(t,e);if(this.el=Y.createElement(c,s),Z.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=Z.nextNode())&&a.length<o;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(E)){const e=l[r++],s=i.getAttribute(t).split(k),o=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:o[2],strings:s,ctor:"."===o[1]?st:"?"===o[1]?it:"@"===o[1]?nt:et}),i.removeAttribute(t)}else t.startsWith(k)&&(a.push({type:6,index:n}),i.removeAttribute(t));if(D.test(i.tagName)){const t=i.textContent.split(k),e=t.length-1;if(e>0){i.textContent=x?x.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],P()),Z.nextNode(),a.push({type:2,index:++n});i.append(t[e],P())}}}else if(8===i.nodeType)if(i.data===C)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=i.data.indexOf(k,t+1));)a.push({type:7,index:n}),t+=k.length-1}n++}}static createElement(t,e){const s=M.createElement("template");return s.innerHTML=t,s}}function Q(t,e,s=t,i){if(e===K)return e;let n=void 0!==i?s._$Co?.[i]:s._$Cl;const r=U(e)?void 0:e._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),void 0===r?n=void 0:(n=new r(t),n._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=n:s._$Cl=n),void 0!==n&&(e=Q(t,n._$AS(t,e.values),n,i)),e}class X{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??M).importNode(e,!0);Z.currentNode=i;let n=Z.nextNode(),r=0,o=0,a=s[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new tt(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new rt(n,this,t)),this._$AV.push(e),a=s[++o]}r!==a?.index&&(n=Z.nextNode(),r++)}return Z.currentNode=M,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),U(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==K&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>z(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=Y.createElement(G(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new X(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new Y(t)),e}k(t){z(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const n of t)i===e.length?e.push(s=new tt(this.O(P()),this.O(P()),this,this.options)):s=e[i],s._$AI(n),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,n){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=q}_$AI(t,e=this,s,i){const n=this.strings;let r=!1;if(void 0===n)t=Q(this,t,e,0),r=!U(t)||t!==this._$AH&&t!==K,r&&(this._$AH=t);else{const i=t;let o,a;for(t=n[0],o=0;o<n.length-1;o++)a=Q(this,i[s+o],e,o),a===K&&(a=this._$AH[o]),r||=!U(a)||a!==this._$AH[o],a===q?t=q:t!==q&&(t+=(a??"")+n[o+1]),this._$AH[o]=a}r&&!i&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class st extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class it extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class nt extends et{constructor(t,e,s,i,n){super(t,e,s,i,n),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??q)===K)return;const s=this._$AH,i=t===q&&s!==q||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==q&&(s===q||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const ot=w.litHtmlPolyfillSupport;ot?.(Y,tt),(w.litHtmlVersions??=[]).push("3.3.3");const at=globalThis;class ct extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let n=i._$litPart$;if(void 0===n){const t=s?.renderBefore??null;i._$litPart$=n=new tt(e.insertBefore(P(),t),t,void 0,s??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}}ct._$litElement$=!0,ct.finalized=!0,at.litElementHydrateSupport?.({LitElement:ct});const lt=at.litElementPolyfillSupport;lt?.({LitElement:ct}),(at.litElementVersions??=[]).push("4.2.2");const dt={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:$},ht=(t=dt,e,s)=>{const{kind:i,metadata:n}=s;let r=globalThis.litPropertyMetadata.get(n);if(void 0===r&&globalThis.litPropertyMetadata.set(n,r=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),r.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const n=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,n,t,!0,s)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const n=this[i];e.call(this,s),this.requestUpdate(i,n,t,!0,s)}}throw Error("Unsupported decorator location: "+i)};function ut(t){return(e,s)=>"object"==typeof s?ht(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}function pt(t){return ut({...t,state:!0,attribute:!1})}const _t={de:{entity_missing:"Entität {entity} nicht gefunden.",no_entity:"Bitte in der Konfiguration einen Sauger angeben (entity: vacuum.…).",entities_found:"{found} von {total} Entitäten gefunden",entities_missing:"Fehlt",required_missing:"Wichtige Entitäten fehlen. Läuft das Add-on mit discovery_set: all?",no_map:"Noch keine Karte. Sie erscheint, sobald der Roboter seine gespeicherte Karte hochgeladen hat.",battery:"Akku",editor_entity:"Sauger (vom Add-on MOVA Local)",editor_name:"Name (optional)",group_basis:"Grundfunktionen",group_reinigung:"Reinigung",group_karte:"Karte",group_station:"Station",group_wartung:"Wartung",group_statistik:"Statistik",group_komfort:"Komfort"},en:{entity_missing:"Entity {entity} not found.",no_entity:"Please set a vacuum in the configuration (entity: vacuum.…).",entities_found:"{found} of {total} entities found",entities_missing:"Missing",required_missing:"Important entities are missing. Does the add-on run with discovery_set: all?",no_map:"No map yet. It appears once the robot has uploaded its saved map.",battery:"Battery",editor_entity:"Vacuum (from the MOVA Local add-on)",editor_name:"Name (optional)",group_basis:"Basics",group_reinigung:"Cleaning",group_karte:"Map",group_station:"Station",group_wartung:"Maintenance",group_statistik:"Statistics",group_komfort:"Comfort"}},gt={de:{unknown:"Unbekannt",idle:"Bereit",paused:"Pausiert",error:"Fehler",sweeping:"Saugt",mopping:"Wischt",sweeping_and_mopping:"Saugt und wischt",returning:"Fährt zur Station",returning_to_wash:"Fährt zum Mopp-Waschen",returning_install_mop:"Holt die Mopps",returning_remove_mop:"Legt die Mopps ab",returning_auto_empty:"Fährt zum Absaugen",returning_to_drain:"Fährt zum Entleeren",charging:"Lädt",charging_completed:"Geladen",smart_charging:"Lädt (intelligent)",intelligent_recharging:"Lädt nach",drying:"Trocknet die Mopps",washing:"Wäscht die Mopps",washing_paused:"Mopp-Waschen pausiert",auto_emptying:"Saugt den Staubbehälter ab",emptying:"Leert",building:"Erstellt die Karte",upgrading:"Aktualisiert",station_reset:"Station wird zurückgesetzt",water_check:"Prüft das Wasser",clean_add_water:"Füllt Wasser nach",clean_summon:"Saugt (gerufen)",remote_control:"Fernsteuerung",second_cleaning:"Nachwischen",spot_cleaning:"Spot-Reinigung",waiting_for_task:"Wartet auf Auftrag",station_cleaning:"Reinigt die Station",draining:"Entleert",auto_water_draining:"Entleert Wasser",dust_bag_drying:"Trocknet den Staubbeutel",dust_bag_drying_paused:"Staubbeutel-Trocknung pausiert",heading_to_extra_cleaning:"Fährt zur Zusatzreinigung",extra_cleaning:"Zusatzreinigung",shortcut:"Kurzbefehl",initial_deep_cleaning:"Erste Tiefenreinigung",initial_deep_cleaning_paused:"Tiefenreinigung pausiert",sanitizing:"Desinfiziert",sanitizing_with_dry:"Desinfiziert und trocknet",changing_mop:"Wechselt die Mopps",changing_mop_paused:"Mopp-Wechsel pausiert",installing_mop:"Setzt die Mopps ein",uninstalling_mop:"Legt die Mopps ab",entering_dock:"Fährt in die Station",leaving_dock:"Verlässt die Station"},en:{idle:"Ready",returning:"Returning to dock",charging_completed:"Charged",auto_emptying:"Emptying dust bin",washing:"Washing mops",drying:"Drying mops"}};function mt(t){return(t?.locale?.language??t?.language??"de").startsWith("de")?"de":"en"}function ft(t,e,s={}){let i=_t[mt(t)][e]??_t.de[e];for(const[t,e]of Object.entries(s))i=i.replace(`{${t}}`,String(e));return i}const yt=[{name:"entity",required:!0,selector:{entity:{domain:"vacuum"}}},{name:"name",selector:{text:{}}}],$t={entity:"editor_entity",name:"editor_name"};class vt extends ct{setConfig(t){this._config=t}render(){return this.hass&&this._config?B`<ha-form
      .hass=${this.hass}
      .data=${this._config}
      .schema=${yt}
      .computeLabel=${t=>ft(this.hass,$t[t.name])}
      @value-changed=${this._changed}
    ></ha-form>`:B``}_changed(t){const e={...t.detail.value};e.name||delete e.name,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}}t([ut({attribute:!1})],vt.prototype,"hass",void 0),t([pt()],vt.prototype,"_config",void 0);const bt={basis:{state:["sensor","state"],task_status:["sensor","task_status"],battery_level:["sensor","battery_level"],charging_status:["sensor","charging_status"],error:["sensor","error"],problem:["binary_sensor","problem"],clear_warning:["button","clear_warning"]},reinigung:{cleaning_mode:["select","cleaning_mode"],suction_level:["select","suction_level"],max_suction_power:["switch","max_suction_power"],mop_pad_humidity:["select","mop_pad_humidity"],wetness_level:["number","wetness_level"],cleangenius:["select","cleangenius"],cleangenius_mode:["select","cleangenius_mode"],cleaning_route:["select","cleaning_route"],mop_temperature:["select","mop_temperature"],cleaning_progress:["sensor","cleaning_progress"],cleaning_time:["sensor","cleaning_time"],cleaned_area:["sensor","cleaned_area"],current_room:["sensor","current_room"],skip_current_area:["button","skip_current_area"],mop_again_dirty_areas:["button","mop_again_dirty_areas"],customized_cleaning:["switch","customized_cleaning"],shortcuts:["sensor","shortcuts"]},karte:{map:["camera","map"]},station:{self_wash_base_status:["sensor","self_wash_base_status"],clean_water_tank_status:["sensor","clean_water_tank_status"],dirty_water_tank_status:["sensor","dirty_water_tank_status"],dust_bag_status:["sensor","dust_bag_status"],detergent_status:["sensor","detergent_status"],auto_empty_status:["sensor","auto_empty_status"],drying_progress:["sensor","drying_progress"],drying_left:["sensor","drying_left"],mop_pad:["sensor","mop_pad"],self_clean:["button","self_clean"],manual_drying:["button","manual_drying"],start_auto_empty:["button","start_auto_empty"],auto_empty_mode:["select","auto_empty_mode"],drying_time:["select","drying_time"],washing_mode:["select","washing_mode"],water_temperature:["select","water_temperature"],detergent_a:["switch","detergent_a"]},wartung:{main_brush_left:["sensor","main_brush_left"],main_brush_time_left:["sensor","main_brush_time_left"],side_brush_left:["sensor","side_brush_left"],side_brush_time_left:["sensor","side_brush_time_left"],filter_left:["sensor","filter_left"],filter_time_left:["sensor","filter_time_left"],sensor_dirty_left:["sensor","sensor_dirty_left"],sensor_dirty_time_left:["sensor","sensor_dirty_time_left"],wheel_dirty_left:["sensor","wheel_dirty_left"],wheel_dirty_time_left:["sensor","wheel_dirty_time_left"],antiscalant:["sensor","antiscalant"],maintenance:["binary_sensor","maintenance"],reset_main_brush:["button","reset_main_brush"],reset_side_brush:["button","reset_side_brush"],reset_filter:["button","reset_filter"],reset_sensor:["button","reset_sensor"],reset_wheel:["button","reset_wheel"],reset_antiscalant:["button","reset_antiscalant"]},statistik:{cleaning_count:["sensor","cleaning_count"],total_cleaned_area:["sensor","total_cleaned_area"],total_cleaning_time:["sensor","total_cleaning_time"],first_cleaning_date:["sensor","first_cleaning_date"],cleaning_history:["sensor","cleaning_history"]},komfort:{dnd:["switch","dnd"],volume:["number","volume"],child_lock:["switch","child_lock"],schedules:["sensor","schedules"]}},wt=["state","battery_level","cleaning_mode","map"];function At(t){return t.slice(t.indexOf(".")+1)}function xt(t){return Object.keys(t.states).filter(t=>t.startsWith("vacuum.")).sort((e,s)=>Number(`camera.${At(s)}_map`in t.states)-Number(`camera.${At(e)}_map`in t.states))}const St=new Set(["unavailable","unknown"]);function Et(t,e){if(!e)return;const s=t.states[e]?.state;return void 0===s||St.has(s)?void 0:s}function kt(t,e){const s=t=>t[0][0]*(t[1][1]*t[2][2]-t[1][2]*t[2][1])-t[0][1]*(t[1][0]*t[2][2]-t[1][2]*t[2][0])+t[0][2]*(t[1][0]*t[2][1]-t[1][1]*t[2][0]),i=s(t);if(Math.abs(i)<1e-12)return;const n=s=>t.map((t,i)=>t.map((t,n)=>n===s?e[i]:t));return[s(n(0))/i,s(n(1))/i,s(n(2))/i]}function Ct(t,e){return{x:t.a*e.x+t.b*e.y+t.c,y:t.d*e.x+t.e*e.y+t.f}}const Ot="0.1.0b1";class Mt extends ct{constructor(){super(...arguments),this._robotKey=""}static getConfigElement(){return document.createElement("mova-vacuum-card-editor")}static getStubConfig(t){return{entity:xt(t)[0]??""}}setConfig(t){if(!t||"string"!=typeof t.entity||!t.entity.startsWith("vacuum."))throw new Error("entity: vacuum.… fehlt / missing");this._config=t,this._robotKey=""}getCardSize(){return 8}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}_resolved(t){const e=`${this._config.entity}|${Object.keys(t.states).length}|${Object.keys(t.entities??{}).length}`;return this._robot&&e===this._robotKey||(this._robot=function(t,e){const s=At(e),i=t.entities?.[e]?.device_id,n=i?Object.values(t.entities??{}).filter(t=>t.device_id===i).map(t=>t.entity_id):[],r={},o=[];for(const e of Object.values(bt))for(const[i,[a,c]]of Object.entries(e)){const e=`${a}.${s}_${c}`,l=e in t.states?e:n.find(t=>t.startsWith(`${a}.`)&&t.endsWith(`_${c}`));l?r[i]=l:o.push(i)}return{vacuum:e,prefix:s,ids:r,missing:o}}(t,this._config.entity),this._robotKey=e),this._robot}render(){const t=this.hass,e=this._config;if(!t||!e)return q;if(!t.states[e.entity])return B`<ha-card><div class="warning">${ft(t,"entity_missing",{entity:e.entity})}</div></ha-card>`;const s=this._resolved(t);return B`<ha-card>
      ${this._header(t,s)} ${this._map(t,s)} ${this._coverage(t,s)}
    </ha-card>`}_header(t,e){const s=t.states[e.vacuum],i=this._config.name??s.attributes.friendly_name??e.prefix,n=Et(t,e.ids.state),r=function(t,e){const s=Et(t,e);if(void 0===s)return;const i=Number(s);return Number.isFinite(i)?i:void 0}(t,e.ids.battery_level),o="charging"===n||"smart_charging"===n,a=function(t){switch(t){case"cleaning":case"returning":return"active";case"docked":return"ok";case"paused":return"warn";case"error":return"error";default:return"idle"}}(s.state),c=void 0===r?"mdi:battery-unknown":`mdi:battery${o?"-charging":""}${r>=95?"":`-${Math.max(10,10*Math.round(r/10))}`}`;return B`<div class="header">
      <div class="title">
        <div class="name">${i}</div>
        <div class="status">
          <span class="dot ${a}"></span>
          <span>${function(t,e){return gt[mt(t)][e]??function(t){const e=t.replace(/_/g," ");return e.charAt(0).toUpperCase()+e.slice(1)}(e)}(t,n??s.state)}</span>
        </div>
      </div>
      ${void 0===r?q:B`<div class="battery" title=${ft(t,"battery")}>
            <ha-icon .icon=${c}></ha-icon><span>${r} %</span>
          </div>`}
    </div>`}_map(t,e){const s=e.ids.map?t.states[e.ids.map]:void 0,i=s?.attributes.entity_picture;if(!s||!i||"unavailable"===s.state)return B`<div class="map empty">${ft(t,"no_map")}</div>`;const n=s.attributes,r=n.updated_at??"",o=`${i}${i.includes("?")?"&":"?"}v=${encodeURIComponent(r)}`;return B`<div class="map">
      <img src=${o} alt="" @load=${this._imageLoaded} />
      ${this._imageSize?this._overlay(n):q}
    </div>`}_imageLoaded(t){const e=t.target,s={w:e.naturalWidth,h:e.naturalHeight};s.w===this._imageSize?.w&&s.h===this._imageSize?.h||(this._imageSize=s)}_overlay(t){const{w:e,h:s}=this._imageSize,i=function(t,e=!1){if(!t||t.length<3)return;const[s,i,n]=t.map(t=>e?{from:t.map,to:t.vacuum}:{from:t.vacuum,to:t.map}),r=[s,i,n].map(t=>[t.from.x,t.from.y,1]),o=kt(r,[s.to.x,i.to.x,n.to.x]),a=kt(r,[s.to.y,i.to.y,n.to.y]);return o&&a?{a:o[0],b:o[1],c:o[2],d:a[0],e:a[1],f:a[2]}:void 0}(t.calibration_points);if(!i)return q;const n=Object.values(t.rooms??{}),r=t.vacuum_position,o=t.charger_position,a=Math.max(e,s)/400,c=(t,e,s)=>{const n=Ct(i,t);return I`<circle class=${e} cx=${n.x} cy=${n.y} r=${s*a}></circle>`};return B`<svg class="overlay" viewBox="0 0 ${e} ${s}" preserveAspectRatio="xMidYMid meet">
      ${n.map(t=>{const e=Ct(i,{x:t.x,y:t.y});return I`<text class="room" x=${e.x} y=${e.y} font-size=${11*a}>${t.name}</text>`})}
      ${o?c(o,"charger",6):q} ${r?c(r,"robot",8):q}
    </svg>`}_coverage(t,e){const s=Object.values(bt).reduce((t,e)=>t+Object.keys(e).length,0),i=s-e.missing.length,n=wt.filter(t=>e.missing.includes(t));return B`<details class="coverage">
      <summary>
        <ha-icon icon=${n.length?"mdi:alert-circle-outline":"mdi:check-circle-outline"}></ha-icon>
        ${ft(t,"entities_found",{found:i,total:s})}
      </summary>
      ${n.length?B`<div class="warning">${ft(t,"required_missing")}</div>`:q}
      ${Object.keys(bt).map(s=>{const i=Object.keys(bt[s]),n=i.filter(t=>e.missing.includes(t));return B`<div class="group">
          <span class="group-name">${ft(t,`group_${s}`)}</span>
          <span class="group-count ${n.length?"partial":""}">${i.length-n.length}/${i.length}</span>
          ${n.length?B`<div class="missing">${ft(t,"entities_missing")}: ${n.join(", ")}</div>`:q}
        </div>`})}
      <div class="version">MOVA Vacuum Card ${Ot}</div>
    </details>`}}Mt.styles=((t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new r(s,t,i)})`
    :host {
      --mvc-accent: var(--primary-color, #03a9f4);
      --mvc-radius: var(--ha-card-border-radius, 16px);
    }
    ha-card {
      overflow: hidden;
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
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
      font-weight: 500;
      font-size: 0.9rem;
    }
    .battery ha-icon {
      --mdc-icon-size: 20px;
      color: var(--success-color, #43a047);
    }
    .map {
      position: relative;
      margin: 8px 16px;
      border-radius: calc(var(--mvc-radius) - 4px);
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
      aspect-ratio: 4 / 3;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .map.empty {
      padding: 24px;
      text-align: center;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .map img,
    .overlay {
      position: absolute;
      inset: 8px;
      width: calc(100% - 16px);
      height: calc(100% - 16px);
      object-fit: contain;
    }
    .overlay text.room {
      /* Die Raumflächen des Add-ons sind immer hell, daher dunkle Schrift auch im Dunkelmodus. */
      fill: #1c1c1c;
      text-anchor: middle;
      dominant-baseline: middle;
      font-weight: 600;
      paint-order: stroke;
      stroke: rgba(255, 255, 255, 0.8);
      stroke-width: 3px;
      stroke-linejoin: round;
    }
    .overlay .robot {
      fill: var(--mvc-accent);
      stroke: #fff;
      stroke-width: 3px;
    }
    .overlay .charger {
      fill: var(--success-color, #43a047);
      stroke: #fff;
      stroke-width: 2px;
    }
    .coverage {
      margin: 8px 16px 16px;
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
    .coverage summary ha-icon {
      --mdc-icon-size: 18px;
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
  `,t([ut({attribute:!1})],Mt.prototype,"hass",void 0),t([pt()],Mt.prototype,"_config",void 0),t([pt()],Mt.prototype,"_imageSize",void 0);const Pt=window;Pt.__movaVacuumCard||(Pt.__movaVacuumCard=!0,function t(e,s=0){window.customElements.get("home-assistant")||s>=3e4?e():setTimeout(()=>t(e,s+100),100)}(function(){const t=window.customElements;t.get("mova-vacuum-card")||t.define("mova-vacuum-card",class extends Mt{}),t.get("mova-vacuum-card-editor")||t.define("mova-vacuum-card-editor",class extends vt{})}),Pt.customCards=Pt.customCards??[],Pt.customCards.push({type:"mova-vacuum-card",name:"MOVA Vacuum Card",description:"Steuerung, Karte, Wartung und Statistik für MOVA-Roboter (Add-on MOVA Local)",preview:!1,documentationURL:"https://github.com/hubelbubel/ha-mova-vacuum-card"}),console.info(`%c MOVA Vacuum Card ${Ot} `,"background:#2a78d6;color:#fff;border-radius:4px"));export{Mt as MovaVacuumCard};
