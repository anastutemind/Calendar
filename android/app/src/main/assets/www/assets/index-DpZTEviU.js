(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const d of c)if(d.type==="childList")for(const f of d.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(c){const d={};return c.integrity&&(d.integrity=c.integrity),c.referrerPolicy&&(d.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?d.credentials="include":c.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(c){if(c.ep)return;c.ep=!0;const d=i(c);fetch(c.href,d)}})();function u3(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Lc={exports:{}},fr={};var L7;function o3(){if(L7)return fr;L7=1;var n=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function i(s,c,d){var f=null;if(d!==void 0&&(f=""+d),c.key!==void 0&&(f=""+c.key),"key"in c){d={};for(var g in c)g!=="key"&&(d[g]=c[g])}else d=c;return c=d.ref,{$$typeof:n,type:s,key:f,ref:c!==void 0?c:null,props:d}}return fr.Fragment=r,fr.jsx=i,fr.jsxs=i,fr}var Q7;function c3(){return Q7||(Q7=1,Lc.exports=o3()),Lc.exports}var o=c3(),Qc={exports:{}},Sa={};var Y7;function h3(){if(Y7)return Sa;Y7=1;var n=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),f=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),A=Symbol.for("react.activity"),b=Symbol.iterator;function M(C){return C===null||typeof C!="object"?null:(C=b&&C[b]||C["@@iterator"],typeof C=="function"?C:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,k={};function S(C,Q,aa){this.props=C,this.context=Q,this.refs=k,this.updater=aa||N}S.prototype.isReactComponent={},S.prototype.setState=function(C,Q){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,Q,"setState")},S.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function O(){}O.prototype=S.prototype;function w(C,Q,aa){this.props=C,this.context=Q,this.refs=k,this.updater=aa||N}var W=w.prototype=new O;W.constructor=w,E(W,S.prototype),W.isPureReactComponent=!0;var T=Array.isArray;function H(){}var _={H:null,A:null,T:null,S:null},I=Object.prototype.hasOwnProperty;function q(C,Q,aa){var na=aa.ref;return{$$typeof:n,type:C,key:Q,ref:na!==void 0?na:null,props:aa}}function ea(C,Q){return q(C.type,Q,C.props)}function R(C){return typeof C=="object"&&C!==null&&C.$$typeof===n}function ta(C){var Q={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(aa){return Q[aa]})}var ba=/\/+/g;function ja(C,Q){return typeof C=="object"&&C!==null&&C.key!=null?ta(""+C.key):Q.toString(36)}function ca(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(H,H):(C.status="pending",C.then(function(Q){C.status==="pending"&&(C.status="fulfilled",C.value=Q)},function(Q){C.status==="pending"&&(C.status="rejected",C.reason=Q)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function G(C,Q,aa,na,ma){var ua=typeof C;(ua==="undefined"||ua==="boolean")&&(C=null);var xa=!1;if(C===null)xa=!0;else switch(ua){case"bigint":case"string":case"number":xa=!0;break;case"object":switch(C.$$typeof){case n:case r:xa=!0;break;case v:return xa=C._init,G(xa(C._payload),Q,aa,na,ma)}}if(xa)return ma=ma(C),xa=na===""?"."+ja(C,0):na,T(ma)?(aa="",xa!=null&&(aa=xa.replace(ba,"$&/")+"/"),G(ma,Q,aa,"",function(le){return le})):ma!=null&&(R(ma)&&(ma=ea(ma,aa+(ma.key==null||C&&C.key===ma.key?"":(""+ma.key).replace(ba,"$&/")+"/")+xa)),Q.push(ma)),1;xa=0;var ya=na===""?".":na+":";if(T(C))for(var Ma=0;Ma<C.length;Ma++)na=C[Ma],ua=ya+ja(na,Ma),xa+=G(na,Q,aa,ua,ma);else if(Ma=M(C),typeof Ma=="function")for(C=Ma.call(C),Ma=0;!(na=C.next()).done;)na=na.value,ua=ya+ja(na,Ma++),xa+=G(na,Q,aa,ua,ma);else if(ua==="object"){if(typeof C.then=="function")return G(ca(C),Q,aa,na,ma);throw Q=String(C),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return xa}function $(C,Q,aa){if(C==null)return C;var na=[],ma=0;return G(C,na,"","",function(ua){return Q.call(aa,ua,ma++)}),na}function ia(C){if(C._status===-1){var Q=C._result;Q=Q(),Q.then(function(aa){(C._status===0||C._status===-1)&&(C._status=1,C._result=aa)},function(aa){(C._status===0||C._status===-1)&&(C._status=2,C._result=aa)}),C._status===-1&&(C._status=0,C._result=Q)}if(C._status===1)return C._result.default;throw C._result}var ha=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)},fa={map:$,forEach:function(C,Q,aa){$(C,function(){Q.apply(this,arguments)},aa)},count:function(C){var Q=0;return $(C,function(){Q++}),Q},toArray:function(C){return $(C,function(Q){return Q})||[]},only:function(C){if(!R(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return Sa.Activity=A,Sa.Children=fa,Sa.Component=S,Sa.Fragment=i,Sa.Profiler=c,Sa.PureComponent=w,Sa.StrictMode=s,Sa.Suspense=m,Sa.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=_,Sa.__COMPILER_RUNTIME={__proto__:null,c:function(C){return _.H.useMemoCache(C)}},Sa.cache=function(C){return function(){return C.apply(null,arguments)}},Sa.cacheSignal=function(){return null},Sa.cloneElement=function(C,Q,aa){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var na=E({},C.props),ma=C.key;if(Q!=null)for(ua in Q.key!==void 0&&(ma=""+Q.key),Q)!I.call(Q,ua)||ua==="key"||ua==="__self"||ua==="__source"||ua==="ref"&&Q.ref===void 0||(na[ua]=Q[ua]);var ua=arguments.length-2;if(ua===1)na.children=aa;else if(1<ua){for(var xa=Array(ua),ya=0;ya<ua;ya++)xa[ya]=arguments[ya+2];na.children=xa}return q(C.type,ma,na)},Sa.createContext=function(C){return C={$$typeof:f,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:d,_context:C},C},Sa.createElement=function(C,Q,aa){var na,ma={},ua=null;if(Q!=null)for(na in Q.key!==void 0&&(ua=""+Q.key),Q)I.call(Q,na)&&na!=="key"&&na!=="__self"&&na!=="__source"&&(ma[na]=Q[na]);var xa=arguments.length-2;if(xa===1)ma.children=aa;else if(1<xa){for(var ya=Array(xa),Ma=0;Ma<xa;Ma++)ya[Ma]=arguments[Ma+2];ma.children=ya}if(C&&C.defaultProps)for(na in xa=C.defaultProps,xa)ma[na]===void 0&&(ma[na]=xa[na]);return q(C,ua,ma)},Sa.createRef=function(){return{current:null}},Sa.forwardRef=function(C){return{$$typeof:g,render:C}},Sa.isValidElement=R,Sa.lazy=function(C){return{$$typeof:v,_payload:{_status:-1,_result:C},_init:ia}},Sa.memo=function(C,Q){return{$$typeof:p,type:C,compare:Q===void 0?null:Q}},Sa.startTransition=function(C){var Q=_.T,aa={};_.T=aa;try{var na=C(),ma=_.S;ma!==null&&ma(aa,na),typeof na=="object"&&na!==null&&typeof na.then=="function"&&na.then(H,ha)}catch(ua){ha(ua)}finally{Q!==null&&aa.types!==null&&(Q.types=aa.types),_.T=Q}},Sa.unstable_useCacheRefresh=function(){return _.H.useCacheRefresh()},Sa.use=function(C){return _.H.use(C)},Sa.useActionState=function(C,Q,aa){return _.H.useActionState(C,Q,aa)},Sa.useCallback=function(C,Q){return _.H.useCallback(C,Q)},Sa.useContext=function(C){return _.H.useContext(C)},Sa.useDebugValue=function(){},Sa.useDeferredValue=function(C,Q){return _.H.useDeferredValue(C,Q)},Sa.useEffect=function(C,Q){return _.H.useEffect(C,Q)},Sa.useEffectEvent=function(C){return _.H.useEffectEvent(C)},Sa.useId=function(){return _.H.useId()},Sa.useImperativeHandle=function(C,Q,aa){return _.H.useImperativeHandle(C,Q,aa)},Sa.useInsertionEffect=function(C,Q){return _.H.useInsertionEffect(C,Q)},Sa.useLayoutEffect=function(C,Q){return _.H.useLayoutEffect(C,Q)},Sa.useMemo=function(C,Q){return _.H.useMemo(C,Q)},Sa.useOptimistic=function(C,Q){return _.H.useOptimistic(C,Q)},Sa.useReducer=function(C,Q,aa){return _.H.useReducer(C,Q,aa)},Sa.useRef=function(C){return _.H.useRef(C)},Sa.useState=function(C){return _.H.useState(C)},Sa.useSyncExternalStore=function(C,Q,aa){return _.H.useSyncExternalStore(C,Q,aa)},Sa.useTransition=function(){return _.H.useTransition()},Sa.version="19.2.3",Sa}var J7;function Th(){return J7||(J7=1,Qc.exports=h3()),Qc.exports}var z=Th(),Yc={exports:{}},mr={},Jc={exports:{}},qc={};var q7;function d3(){return q7||(q7=1,(function(n){function r(G,$){var ia=G.length;G.push($);a:for(;0<ia;){var ha=ia-1>>>1,fa=G[ha];if(0<c(fa,$))G[ha]=$,G[ia]=fa,ia=ha;else break a}}function i(G){return G.length===0?null:G[0]}function s(G){if(G.length===0)return null;var $=G[0],ia=G.pop();if(ia!==$){G[0]=ia;a:for(var ha=0,fa=G.length,C=fa>>>1;ha<C;){var Q=2*(ha+1)-1,aa=G[Q],na=Q+1,ma=G[na];if(0>c(aa,ia))na<fa&&0>c(ma,aa)?(G[ha]=ma,G[na]=ia,ha=na):(G[ha]=aa,G[Q]=ia,ha=Q);else if(na<fa&&0>c(ma,ia))G[ha]=ma,G[na]=ia,ha=na;else break a}}return $}function c(G,$){var ia=G.sortIndex-$.sortIndex;return ia!==0?ia:G.id-$.id}if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;n.unstable_now=function(){return d.now()}}else{var f=Date,g=f.now();n.unstable_now=function(){return f.now()-g}}var m=[],p=[],v=1,A=null,b=3,M=!1,N=!1,E=!1,k=!1,S=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;function W(G){for(var $=i(p);$!==null;){if($.callback===null)s(p);else if($.startTime<=G)s(p),$.sortIndex=$.expirationTime,r(m,$);else break;$=i(p)}}function T(G){if(E=!1,W(G),!N)if(i(m)!==null)N=!0,H||(H=!0,ta());else{var $=i(p);$!==null&&ca(T,$.startTime-G)}}var H=!1,_=-1,I=5,q=-1;function ea(){return k?!0:!(n.unstable_now()-q<I)}function R(){if(k=!1,H){var G=n.unstable_now();q=G;var $=!0;try{a:{N=!1,E&&(E=!1,O(_),_=-1),M=!0;var ia=b;try{e:{for(W(G),A=i(m);A!==null&&!(A.expirationTime>G&&ea());){var ha=A.callback;if(typeof ha=="function"){A.callback=null,b=A.priorityLevel;var fa=ha(A.expirationTime<=G);if(G=n.unstable_now(),typeof fa=="function"){A.callback=fa,W(G),$=!0;break e}A===i(m)&&s(m),W(G)}else s(m);A=i(m)}if(A!==null)$=!0;else{var C=i(p);C!==null&&ca(T,C.startTime-G),$=!1}}break a}finally{A=null,b=ia,M=!1}$=void 0}}finally{$?ta():H=!1}}}var ta;if(typeof w=="function")ta=function(){w(R)};else if(typeof MessageChannel<"u"){var ba=new MessageChannel,ja=ba.port2;ba.port1.onmessage=R,ta=function(){ja.postMessage(null)}}else ta=function(){S(R,0)};function ca(G,$){_=S(function(){G(n.unstable_now())},$)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(G){G.callback=null},n.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<G?Math.floor(1e3/G):5},n.unstable_getCurrentPriorityLevel=function(){return b},n.unstable_next=function(G){switch(b){case 1:case 2:case 3:var $=3;break;default:$=b}var ia=b;b=$;try{return G()}finally{b=ia}},n.unstable_requestPaint=function(){k=!0},n.unstable_runWithPriority=function(G,$){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var ia=b;b=G;try{return $()}finally{b=ia}},n.unstable_scheduleCallback=function(G,$,ia){var ha=n.unstable_now();switch(typeof ia=="object"&&ia!==null?(ia=ia.delay,ia=typeof ia=="number"&&0<ia?ha+ia:ha):ia=ha,G){case 1:var fa=-1;break;case 2:fa=250;break;case 5:fa=1073741823;break;case 4:fa=1e4;break;default:fa=5e3}return fa=ia+fa,G={id:v++,callback:$,priorityLevel:G,startTime:ia,expirationTime:fa,sortIndex:-1},ia>ha?(G.sortIndex=ia,r(p,G),i(m)===null&&G===i(p)&&(E?(O(_),_=-1):E=!0,ca(T,ia-ha))):(G.sortIndex=fa,r(m,G),N||M||(N=!0,H||(H=!0,ta()))),G},n.unstable_shouldYield=ea,n.unstable_wrapCallback=function(G){var $=b;return function(){var ia=b;b=$;try{return G.apply(this,arguments)}finally{b=ia}}}})(qc)),qc}var V7;function f3(){return V7||(V7=1,Jc.exports=d3()),Jc.exports}var Vc={exports:{}},Ne={};var _7;function m3(){if(_7)return Ne;_7=1;var n=Th();function r(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal");function d(m,p,v){var A=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:A==null?null:""+A,children:m,containerInfo:p,implementation:v}}var f=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Ne.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Ne.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(r(299));return d(m,p,null,v)},Ne.flushSync=function(m){var p=f.T,v=s.p;try{if(f.T=null,s.p=2,m)return m()}finally{f.T=p,s.p=v,s.d.f()}},Ne.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},Ne.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},Ne.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,A=g(v,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,M=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:A,integrity:b,fetchPriority:M}):v==="script"&&s.d.X(m,{crossOrigin:A,integrity:b,fetchPriority:M,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Ne.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=g(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},Ne.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,A=g(v,p.crossOrigin);s.d.L(m,v,{crossOrigin:A,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Ne.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=g(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},Ne.requestFormReset=function(m){s.d.r(m)},Ne.unstable_batchedUpdates=function(m,p){return m(p)},Ne.useFormState=function(m,p,v){return f.H.useFormState(m,p,v)},Ne.useFormStatus=function(){return f.H.useHostTransitionStatus()},Ne.version="19.2.3",Ne}var W7;function g3(){if(W7)return Vc.exports;W7=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(r){console.error(r)}}return n(),Vc.exports=m3(),Vc.exports}var Z7;function p3(){if(Z7)return mr;Z7=1;var n=f3(),r=Th(),i=g3();function s(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function d(a){var e=a,t=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;while(a)}return e.tag===3?t:null}function f(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function g(a){if(a.tag===31){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function m(a){if(d(a)!==a)throw Error(s(188))}function p(a){var e=a.alternate;if(!e){if(e=d(a),e===null)throw Error(s(188));return e!==a?null:a}for(var t=a,l=e;;){var u=t.return;if(u===null)break;var h=u.alternate;if(h===null){if(l=u.return,l!==null){t=l;continue}break}if(u.child===h.child){for(h=u.child;h;){if(h===t)return m(u),a;if(h===l)return m(u),e;h=h.sibling}throw Error(s(188))}if(t.return!==l.return)t=u,l=h;else{for(var y=!1,j=u.child;j;){if(j===t){y=!0,t=u,l=h;break}if(j===l){y=!0,l=u,t=h;break}j=j.sibling}if(!y){for(j=h.child;j;){if(j===t){y=!0,t=h,l=u;break}if(j===l){y=!0,l=h,t=u;break}j=j.sibling}if(!y)throw Error(s(189))}}if(t.alternate!==l)throw Error(s(190))}if(t.tag!==3)throw Error(s(188));return t.stateNode.current===t?a:e}function v(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=v(a),e!==null)return e;a=a.sibling}return null}var A=Object.assign,b=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),N=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),O=Symbol.for("react.consumer"),w=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),T=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),_=Symbol.for("react.memo"),I=Symbol.for("react.lazy"),q=Symbol.for("react.activity"),ea=Symbol.for("react.memo_cache_sentinel"),R=Symbol.iterator;function ta(a){return a===null||typeof a!="object"?null:(a=R&&a[R]||a["@@iterator"],typeof a=="function"?a:null)}var ba=Symbol.for("react.client.reference");function ja(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===ba?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case E:return"Fragment";case S:return"Profiler";case k:return"StrictMode";case T:return"Suspense";case H:return"SuspenseList";case q:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case N:return"Portal";case w:return a.displayName||"Context";case O:return(a._context.displayName||"Context")+".Consumer";case W:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case _:return e=a.displayName||null,e!==null?e:ja(a.type)||"Memo";case I:e=a._payload,a=a._init;try{return ja(a(e))}catch{}}return null}var ca=Array.isArray,G=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ia={pending:!1,data:null,method:null,action:null},ha=[],fa=-1;function C(a){return{current:a}}function Q(a){0>fa||(a.current=ha[fa],ha[fa]=null,fa--)}function aa(a,e){fa++,ha[fa]=a.current,a.current=e}var na=C(null),ma=C(null),ua=C(null),xa=C(null);function ya(a,e){switch(aa(ua,e),aa(ma,a),aa(na,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?c7(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=c7(e),a=h7(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}Q(na),aa(na,a)}function Ma(){Q(na),Q(ma),Q(ua)}function le(a){a.memoizedState!==null&&aa(xa,a);var e=na.current,t=h7(e,a.type);e!==t&&(aa(ma,a),aa(na,t))}function He(a){ma.current===a&&(Q(na),Q(ma)),xa.current===a&&(Q(xa),or._currentValue=ia)}var Le,F;function oa(a){if(Le===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Le=e&&e[1]||"",F=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Le+a+F}var La=!1;function X(a,e){if(!a||La)return"";La=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var V=function(){throw Error()};if(Object.defineProperty(V.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(V,[])}catch(L){var U=L}Reflect.construct(a,[],V)}else{try{V.call()}catch(L){U=L}a.call(V.prototype)}}else{try{throw Error()}catch(L){U=L}(V=a())&&typeof V.catch=="function"&&V.catch(function(){})}}catch(L){if(L&&U&&typeof L.stack=="string")return[L.stack,U.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=l.DetermineComponentFrameRoot(),y=h[0],j=h[1];if(y&&j){var x=y.split(`
`),P=j.split(`
`);for(u=l=0;l<x.length&&!x[l].includes("DetermineComponentFrameRoot");)l++;for(;u<P.length&&!P[u].includes("DetermineComponentFrameRoot");)u++;if(l===x.length||u===P.length)for(l=x.length-1,u=P.length-1;1<=l&&0<=u&&x[l]!==P[u];)u--;for(;1<=l&&0<=u;l--,u--)if(x[l]!==P[u]){if(l!==1||u!==1)do if(l--,u--,0>u||x[l]!==P[u]){var Y=`
`+x[l].replace(" at new "," at ");return a.displayName&&Y.includes("<anonymous>")&&(Y=Y.replace("<anonymous>",a.displayName)),Y}while(1<=l&&0<=u);break}}}finally{La=!1,Error.prepareStackTrace=t}return(t=a?a.displayName||a.name:"")?oa(t):""}function va(a,e){switch(a.tag){case 26:case 27:case 5:return oa(a.type);case 16:return oa("Lazy");case 13:return a.child!==e&&e!==null?oa("Suspense Fallback"):oa("Suspense");case 19:return oa("SuspenseList");case 0:case 15:return X(a.type,!1);case 11:return X(a.type.render,!1);case 1:return X(a.type,!0);case 31:return oa("Activity");default:return""}}function Ta(a){try{var e="",t=null;do e+=va(a,t),t=a,a=a.return;while(a);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ba=Object.prototype.hasOwnProperty,Pa=n.unstable_scheduleCallback,Wa=n.unstable_cancelCallback,Ot=n.unstable_shouldYield,Be=n.unstable_requestPaint,ie=n.unstable_now,Jn=n.unstable_getCurrentPriorityLevel,bi=n.unstable_ImmediatePriority,yl=n.unstable_UserBlockingPriority,vl=n.unstable_NormalPriority,Dr=n.unstable_LowPriority,Al=n.unstable_IdlePriority,Nu=n.log,Z=n.unstable_setDisableYieldValue,ga=null,Na=null;function re(a){if(typeof Nu=="function"&&Z(a),Na&&typeof Na.setStrictMode=="function")try{Na.setStrictMode(ga,a)}catch{}}var ze=Math.clz32?Math.clz32:Wf,ji=Math.log,qn=Math.LN2;function Wf(a){return a>>>=0,a===0?32:31-(ji(a)/qn|0)|0}var Er=256,Kr=262144,Pr=4194304;function Vn(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return a&261888;case 262144:case 524288:case 1048576:case 2097152:return a&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function Ur(a,e,t){var l=a.pendingLanes;if(l===0)return 0;var u=0,h=a.suspendedLanes,y=a.pingedLanes;a=a.warmLanes;var j=l&134217727;return j!==0?(l=j&~h,l!==0?u=Vn(l):(y&=j,y!==0?u=Vn(y):t||(t=j&~a,t!==0&&(u=Vn(t))))):(j=l&~h,j!==0?u=Vn(j):y!==0?u=Vn(y):t||(t=l&~a,t!==0&&(u=Vn(t)))),u===0?0:e!==0&&e!==u&&(e&h)===0&&(h=u&-u,t=e&-e,h>=t||h===32&&(t&4194048)!==0)?e:u}function Mi(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function Zf(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qh(){var a=Pr;return Pr<<=1,(Pr&62914560)===0&&(Pr=4194304),a}function Cu(a){for(var e=[],t=0;31>t;t++)e.push(a);return e}function Si(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function Xf(a,e,t,l,u,h){var y=a.pendingLanes;a.pendingLanes=t,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=t,a.entangledLanes&=t,a.errorRecoveryDisabledLanes&=t,a.shellSuspendCounter=0;var j=a.entanglements,x=a.expirationTimes,P=a.hiddenUpdates;for(t=y&~t;0<t;){var Y=31-ze(t),V=1<<Y;j[Y]=0,x[Y]=-1;var U=P[Y];if(U!==null)for(P[Y]=null,Y=0;Y<U.length;Y++){var L=U[Y];L!==null&&(L.lane&=-536870913)}t&=~V}l!==0&&Vh(a,l,0),h!==0&&u===0&&a.tag!==0&&(a.suspendedLanes|=h&~(y&~e))}function Vh(a,e,t){a.pendingLanes|=e,a.suspendedLanes&=~e;var l=31-ze(e);a.entangledLanes|=e,a.entanglements[l]=a.entanglements[l]|1073741824|t&261930}function _h(a,e){var t=a.entangledLanes|=e;for(a=a.entanglements;t;){var l=31-ze(t),u=1<<l;u&e|a[l]&e&&(a[l]|=e),t&=~u}}function Wh(a,e){var t=e&-e;return t=(t&42)!==0?1:Tu(t),(t&(a.suspendedLanes|e))!==0?0:t}function Tu(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Bu(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function Zh(){var a=$.p;return a!==0?a:(a=window.event,a===void 0?32:K7(a.type))}function Xh(a,e){var t=$.p;try{return $.p=a,e()}finally{$.p=t}}var on=Math.random().toString(36).slice(2),je="__reactFiber$"+on,Ee="__reactProps$"+on,bl="__reactContainer$"+on,zu="__reactEvents$"+on,Ff="__reactListeners$"+on,If="__reactHandles$"+on,Fh="__reactResources$"+on,wi="__reactMarker$"+on;function Du(a){delete a[je],delete a[Ee],delete a[zu],delete a[Ff],delete a[If]}function jl(a){var e=a[je];if(e)return e;for(var t=a.parentNode;t;){if(e=t[bl]||t[je]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(a=v7(a);a!==null;){if(t=a[je])return t;a=v7(a)}return e}a=t,t=a.parentNode}return null}function Ml(a){if(a=a[je]||a[bl]){var e=a.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return a}return null}function ki(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(s(33))}function Sl(a){var e=a[Fh];return e||(e=a[Fh]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ye(a){a[wi]=!0}var Ih=new Set,$h={};function _n(a,e){wl(a,e),wl(a+"Capture",e)}function wl(a,e){for($h[a]=e,a=0;a<e.length;a++)Ih.add(e[a])}var $f=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ad={},ed={};function am(a){return Ba.call(ed,a)?!0:Ba.call(ad,a)?!1:$f.test(a)?ed[a]=!0:(ad[a]=!0,!1)}function Rr(a,e,t){if(am(e))if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+t)}}function Or(a,e,t){if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+t)}}function Gt(a,e,t,l){if(l===null)a.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(t);return}a.setAttributeNS(e,t,""+l)}}function Ie(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function td(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function em(a,e,t){var l=Object.getOwnPropertyDescriptor(a.constructor.prototype,e);if(!a.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,h=l.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return u.call(this)},set:function(y){t=""+y,h.call(this,y)}}),Object.defineProperty(a,e,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(y){t=""+y},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function Eu(a){if(!a._valueTracker){var e=td(a)?"checked":"value";a._valueTracker=em(a,e,""+a[e])}}function nd(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var t=e.getValue(),l="";return a&&(l=td(a)?a.checked?"true":"false":a.value),a=l,a!==t?(e.setValue(a),!0):!1}function Gr(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var tm=/[\n"\\]/g;function $e(a){return a.replace(tm,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Ku(a,e,t,l,u,h,y,j){a.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?a.type=y:a.removeAttribute("type"),e!=null?y==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+Ie(e)):a.value!==""+Ie(e)&&(a.value=""+Ie(e)):y!=="submit"&&y!=="reset"||a.removeAttribute("value"),e!=null?Pu(a,y,Ie(e)):t!=null?Pu(a,y,Ie(t)):l!=null&&a.removeAttribute("value"),u==null&&h!=null&&(a.defaultChecked=!!h),u!=null&&(a.checked=u&&typeof u!="function"&&typeof u!="symbol"),j!=null&&typeof j!="function"&&typeof j!="symbol"&&typeof j!="boolean"?a.name=""+Ie(j):a.removeAttribute("name")}function ld(a,e,t,l,u,h,y,j){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(a.type=h),e!=null||t!=null){if(!(h!=="submit"&&h!=="reset"||e!=null)){Eu(a);return}t=t!=null?""+Ie(t):"",e=e!=null?""+Ie(e):t,j||e===a.value||(a.value=e),a.defaultValue=e}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,a.checked=j?a.checked:!!l,a.defaultChecked=!!l,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(a.name=y),Eu(a)}function Pu(a,e,t){e==="number"&&Gr(a.ownerDocument)===a||a.defaultValue===""+t||(a.defaultValue=""+t)}function kl(a,e,t,l){if(a=a.options,e){e={};for(var u=0;u<t.length;u++)e["$"+t[u]]=!0;for(t=0;t<a.length;t++)u=e.hasOwnProperty("$"+a[t].value),a[t].selected!==u&&(a[t].selected=u),u&&l&&(a[t].defaultSelected=!0)}else{for(t=""+Ie(t),e=null,u=0;u<a.length;u++){if(a[u].value===t){a[u].selected=!0,l&&(a[u].defaultSelected=!0);return}e!==null||a[u].disabled||(e=a[u])}e!==null&&(e.selected=!0)}}function id(a,e,t){if(e!=null&&(e=""+Ie(e),e!==a.value&&(a.value=e),t==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=t!=null?""+Ie(t):""}function rd(a,e,t,l){if(e==null){if(l!=null){if(t!=null)throw Error(s(92));if(ca(l)){if(1<l.length)throw Error(s(93));l=l[0]}t=l}t==null&&(t=""),e=t}t=Ie(e),a.defaultValue=t,l=a.textContent,l===t&&l!==""&&l!==null&&(a.value=l),Eu(a)}function xl(a,e){if(e){var t=a.firstChild;if(t&&t===a.lastChild&&t.nodeType===3){t.nodeValue=e;return}}a.textContent=e}var nm=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function sd(a,e,t){var l=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":l?a.setProperty(e,t):typeof t!="number"||t===0||nm.has(e)?e==="float"?a.cssFloat=t:a[e]=(""+t).trim():a[e]=t+"px"}function ud(a,e,t){if(e!=null&&typeof e!="object")throw Error(s(62));if(a=a.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?a.setProperty(l,""):l==="float"?a.cssFloat="":a[l]="");for(var u in e)l=e[u],e.hasOwnProperty(u)&&t[u]!==l&&sd(a,u,l)}else for(var h in e)e.hasOwnProperty(h)&&sd(a,h,e[h])}function Uu(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lm=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),im=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hr(a){return im.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}function Ht(){}var Ru=null;function Ou(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Nl=null,Cl=null;function od(a){var e=Ml(a);if(e&&(a=e.stateNode)){var t=a[Ee]||null;a:switch(a=e.stateNode,e.type){case"input":if(Ku(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=a;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+$e(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var l=t[e];if(l!==a&&l.form===a.form){var u=l[Ee]||null;if(!u)throw Error(s(90));Ku(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(e=0;e<t.length;e++)l=t[e],l.form===a.form&&nd(l)}break a;case"textarea":id(a,t.value,t.defaultValue);break a;case"select":e=t.value,e!=null&&kl(a,!!t.multiple,e,!1)}}}var Gu=!1;function cd(a,e,t){if(Gu)return a(e,t);Gu=!0;try{var l=a(e);return l}finally{if(Gu=!1,(Nl!==null||Cl!==null)&&(Ns(),Nl&&(e=Nl,a=Cl,Cl=Nl=null,od(e),a)))for(e=0;e<a.length;e++)od(a[e])}}function xi(a,e){var t=a.stateNode;if(t===null)return null;var l=t[Ee]||null;if(l===null)return null;t=l[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(a=a.type,l=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!l;break a;default:a=!1}if(a)return null;if(t&&typeof t!="function")throw Error(s(231,e,typeof t));return t}var Lt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hu=!1;if(Lt)try{var Ni={};Object.defineProperty(Ni,"passive",{get:function(){Hu=!0}}),window.addEventListener("test",Ni,Ni),window.removeEventListener("test",Ni,Ni)}catch{Hu=!1}var cn=null,Lu=null,Lr=null;function hd(){if(Lr)return Lr;var a,e=Lu,t=e.length,l,u="value"in cn?cn.value:cn.textContent,h=u.length;for(a=0;a<t&&e[a]===u[a];a++);var y=t-a;for(l=1;l<=y&&e[t-l]===u[h-l];l++);return Lr=u.slice(a,1<l?1-l:void 0)}function Qr(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function Yr(){return!0}function dd(){return!1}function Ke(a){function e(t,l,u,h,y){this._reactName=t,this._targetInst=u,this.type=l,this.nativeEvent=h,this.target=y,this.currentTarget=null;for(var j in a)a.hasOwnProperty(j)&&(t=a[j],this[j]=t?t(h):h[j]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Yr:dd,this.isPropagationStopped=dd,this}return A(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Yr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Yr)},persist:function(){},isPersistent:Yr}),e}var Wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jr=Ke(Wn),Ci=A({},Wn,{view:0,detail:0}),rm=Ke(Ci),Qu,Yu,Ti,qr=A({},Ci,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qu,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==Ti&&(Ti&&a.type==="mousemove"?(Qu=a.screenX-Ti.screenX,Yu=a.screenY-Ti.screenY):Yu=Qu=0,Ti=a),Qu)},movementY:function(a){return"movementY"in a?a.movementY:Yu}}),fd=Ke(qr),sm=A({},qr,{dataTransfer:0}),um=Ke(sm),om=A({},Ci,{relatedTarget:0}),Ju=Ke(om),cm=A({},Wn,{animationName:0,elapsedTime:0,pseudoElement:0}),hm=Ke(cm),dm=A({},Wn,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),fm=Ke(dm),mm=A({},Wn,{data:0}),md=Ke(mm),gm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ym={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vm(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=ym[a])?!!e[a]:!1}function qu(){return vm}var Am=A({},Ci,{key:function(a){if(a.key){var e=gm[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=Qr(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?pm[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qu,charCode:function(a){return a.type==="keypress"?Qr(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?Qr(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),bm=Ke(Am),jm=A({},qr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gd=Ke(jm),Mm=A({},Ci,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qu}),Sm=Ke(Mm),wm=A({},Wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),km=Ke(wm),xm=A({},qr,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),Nm=Ke(xm),Cm=A({},Wn,{newState:0,oldState:0}),Tm=Ke(Cm),Bm=[9,13,27,32],Vu=Lt&&"CompositionEvent"in window,Bi=null;Lt&&"documentMode"in document&&(Bi=document.documentMode);var zm=Lt&&"TextEvent"in window&&!Bi,pd=Lt&&(!Vu||Bi&&8<Bi&&11>=Bi),yd=" ",vd=!1;function Ad(a,e){switch(a){case"keyup":return Bm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bd(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var Tl=!1;function Dm(a,e){switch(a){case"compositionend":return bd(e);case"keypress":return e.which!==32?null:(vd=!0,yd);case"textInput":return a=e.data,a===yd&&vd?null:a;default:return null}}function Em(a,e){if(Tl)return a==="compositionend"||!Vu&&Ad(a,e)?(a=hd(),Lr=Lu=cn=null,Tl=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return pd&&e.locale!=="ko"?null:e.data;default:return null}}var Km={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jd(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!Km[a.type]:e==="textarea"}function Md(a,e,t,l){Nl?Cl?Cl.push(l):Cl=[l]:Nl=l,e=Ks(e,"onChange"),0<e.length&&(t=new Jr("onChange","change",null,t,l),a.push({event:t,listeners:e}))}var zi=null,Di=null;function Pm(a){l7(a,0)}function Vr(a){var e=ki(a);if(nd(e))return a}function Sd(a,e){if(a==="change")return e}var wd=!1;if(Lt){var _u;if(Lt){var Wu="oninput"in document;if(!Wu){var kd=document.createElement("div");kd.setAttribute("oninput","return;"),Wu=typeof kd.oninput=="function"}_u=Wu}else _u=!1;wd=_u&&(!document.documentMode||9<document.documentMode)}function xd(){zi&&(zi.detachEvent("onpropertychange",Nd),Di=zi=null)}function Nd(a){if(a.propertyName==="value"&&Vr(Di)){var e=[];Md(e,Di,a,Ou(a)),cd(Pm,e)}}function Um(a,e,t){a==="focusin"?(xd(),zi=e,Di=t,zi.attachEvent("onpropertychange",Nd)):a==="focusout"&&xd()}function Rm(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return Vr(Di)}function Om(a,e){if(a==="click")return Vr(e)}function Gm(a,e){if(a==="input"||a==="change")return Vr(e)}function Hm(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var Qe=typeof Object.is=="function"?Object.is:Hm;function Ei(a,e){if(Qe(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var t=Object.keys(a),l=Object.keys(e);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var u=t[l];if(!Ba.call(e,u)||!Qe(a[u],e[u]))return!1}return!0}function Cd(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function Td(a,e){var t=Cd(a);a=0;for(var l;t;){if(t.nodeType===3){if(l=a+t.textContent.length,a<=e&&l>=e)return{node:t,offset:e-a};a=l}a:{for(;t;){if(t.nextSibling){t=t.nextSibling;break a}t=t.parentNode}t=void 0}t=Cd(t)}}function Bd(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?Bd(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function zd(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=Gr(a.document);e instanceof a.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)a=e.contentWindow;else break;e=Gr(a.document)}return e}function Zu(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var Lm=Lt&&"documentMode"in document&&11>=document.documentMode,Bl=null,Xu=null,Ki=null,Fu=!1;function Dd(a,e,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Fu||Bl==null||Bl!==Gr(l)||(l=Bl,"selectionStart"in l&&Zu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ki&&Ei(Ki,l)||(Ki=l,l=Ks(Xu,"onSelect"),0<l.length&&(e=new Jr("onSelect","select",null,e,t),a.push({event:e,listeners:l}),e.target=Bl)))}function Zn(a,e){var t={};return t[a.toLowerCase()]=e.toLowerCase(),t["Webkit"+a]="webkit"+e,t["Moz"+a]="moz"+e,t}var zl={animationend:Zn("Animation","AnimationEnd"),animationiteration:Zn("Animation","AnimationIteration"),animationstart:Zn("Animation","AnimationStart"),transitionrun:Zn("Transition","TransitionRun"),transitionstart:Zn("Transition","TransitionStart"),transitioncancel:Zn("Transition","TransitionCancel"),transitionend:Zn("Transition","TransitionEnd")},Iu={},Ed={};Lt&&(Ed=document.createElement("div").style,"AnimationEvent"in window||(delete zl.animationend.animation,delete zl.animationiteration.animation,delete zl.animationstart.animation),"TransitionEvent"in window||delete zl.transitionend.transition);function Xn(a){if(Iu[a])return Iu[a];if(!zl[a])return a;var e=zl[a],t;for(t in e)if(e.hasOwnProperty(t)&&t in Ed)return Iu[a]=e[t];return a}var Kd=Xn("animationend"),Pd=Xn("animationiteration"),Ud=Xn("animationstart"),Qm=Xn("transitionrun"),Ym=Xn("transitionstart"),Jm=Xn("transitioncancel"),Rd=Xn("transitionend"),Od=new Map,$u="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");$u.push("scrollEnd");function gt(a,e){Od.set(a,e),_n(e,[a])}var _r=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},at=[],Dl=0,ao=0;function Wr(){for(var a=Dl,e=ao=Dl=0;e<a;){var t=at[e];at[e++]=null;var l=at[e];at[e++]=null;var u=at[e];at[e++]=null;var h=at[e];if(at[e++]=null,l!==null&&u!==null){var y=l.pending;y===null?u.next=u:(u.next=y.next,y.next=u),l.pending=u}h!==0&&Gd(t,u,h)}}function Zr(a,e,t,l){at[Dl++]=a,at[Dl++]=e,at[Dl++]=t,at[Dl++]=l,ao|=l,a.lanes|=l,a=a.alternate,a!==null&&(a.lanes|=l)}function eo(a,e,t,l){return Zr(a,e,t,l),Xr(a)}function Fn(a,e){return Zr(a,null,null,e),Xr(a)}function Gd(a,e,t){a.lanes|=t;var l=a.alternate;l!==null&&(l.lanes|=t);for(var u=!1,h=a.return;h!==null;)h.childLanes|=t,l=h.alternate,l!==null&&(l.childLanes|=t),h.tag===22&&(a=h.stateNode,a===null||a._visibility&1||(u=!0)),a=h,h=h.return;return a.tag===3?(h=a.stateNode,u&&e!==null&&(u=31-ze(t),a=h.hiddenUpdates,l=a[u],l===null?a[u]=[e]:l.push(e),e.lane=t|536870912),h):null}function Xr(a){if(50<tr)throw tr=0,hc=null,Error(s(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var El={};function qm(a,e,t,l){this.tag=a,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ye(a,e,t,l){return new qm(a,e,t,l)}function to(a){return a=a.prototype,!(!a||!a.isReactComponent)}function Qt(a,e){var t=a.alternate;return t===null?(t=Ye(a.tag,e,a.key,a.mode),t.elementType=a.elementType,t.type=a.type,t.stateNode=a.stateNode,t.alternate=a,a.alternate=t):(t.pendingProps=e,t.type=a.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=a.flags&65011712,t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=a.sibling,t.index=a.index,t.ref=a.ref,t.refCleanup=a.refCleanup,t}function Hd(a,e){a.flags&=65011714;var t=a.alternate;return t===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,a.type=t.type,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function Fr(a,e,t,l,u,h){var y=0;if(l=a,typeof a=="function")to(a)&&(y=1);else if(typeof a=="string")y=X8(a,t,na.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case q:return a=Ye(31,t,e,u),a.elementType=q,a.lanes=h,a;case E:return In(t.children,u,h,e);case k:y=8,u|=24;break;case S:return a=Ye(12,t,e,u|2),a.elementType=S,a.lanes=h,a;case T:return a=Ye(13,t,e,u),a.elementType=T,a.lanes=h,a;case H:return a=Ye(19,t,e,u),a.elementType=H,a.lanes=h,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case w:y=10;break a;case O:y=9;break a;case W:y=11;break a;case _:y=14;break a;case I:y=16,l=null;break a}y=29,t=Error(s(130,a===null?"null":typeof a,"")),l=null}return e=Ye(y,t,e,u),e.elementType=a,e.type=l,e.lanes=h,e}function In(a,e,t,l){return a=Ye(7,a,l,e),a.lanes=t,a}function no(a,e,t){return a=Ye(6,a,null,e),a.lanes=t,a}function Ld(a){var e=Ye(18,null,null,0);return e.stateNode=a,e}function lo(a,e,t){return e=Ye(4,a.children!==null?a.children:[],a.key,e),e.lanes=t,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var Qd=new WeakMap;function et(a,e){if(typeof a=="object"&&a!==null){var t=Qd.get(a);return t!==void 0?t:(e={value:a,source:e,stack:Ta(e)},Qd.set(a,e),e)}return{value:a,source:e,stack:Ta(e)}}var Kl=[],Pl=0,Ir=null,Pi=0,tt=[],nt=0,hn=null,St=1,wt="";function Yt(a,e){Kl[Pl++]=Pi,Kl[Pl++]=Ir,Ir=a,Pi=e}function Yd(a,e,t){tt[nt++]=St,tt[nt++]=wt,tt[nt++]=hn,hn=a;var l=St;a=wt;var u=32-ze(l)-1;l&=~(1<<u),t+=1;var h=32-ze(e)+u;if(30<h){var y=u-u%5;h=(l&(1<<y)-1).toString(32),l>>=y,u-=y,St=1<<32-ze(e)+u|t<<u|l,wt=h+a}else St=1<<h|t<<u|l,wt=a}function io(a){a.return!==null&&(Yt(a,1),Yd(a,1,0))}function ro(a){for(;a===Ir;)Ir=Kl[--Pl],Kl[Pl]=null,Pi=Kl[--Pl],Kl[Pl]=null;for(;a===hn;)hn=tt[--nt],tt[nt]=null,wt=tt[--nt],tt[nt]=null,St=tt[--nt],tt[nt]=null}function Jd(a,e){tt[nt++]=St,tt[nt++]=wt,tt[nt++]=hn,St=e.id,wt=e.overflow,hn=a}var Me=null,Za=null,Ua=!1,dn=null,lt=!1,so=Error(s(519));function fn(a){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ui(et(e,a)),so}function qd(a){var e=a.stateNode,t=a.type,l=a.memoizedProps;switch(e[je]=a,e[Ee]=l,t){case"dialog":Da("cancel",e),Da("close",e);break;case"iframe":case"object":case"embed":Da("load",e);break;case"video":case"audio":for(t=0;t<lr.length;t++)Da(lr[t],e);break;case"source":Da("error",e);break;case"img":case"image":case"link":Da("error",e),Da("load",e);break;case"details":Da("toggle",e);break;case"input":Da("invalid",e),ld(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Da("invalid",e);break;case"textarea":Da("invalid",e),rd(e,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||l.suppressHydrationWarning===!0||u7(e.textContent,t)?(l.popover!=null&&(Da("beforetoggle",e),Da("toggle",e)),l.onScroll!=null&&Da("scroll",e),l.onScrollEnd!=null&&Da("scrollend",e),l.onClick!=null&&(e.onclick=Ht),e=!0):e=!1,e||fn(a,!0)}function Vd(a){for(Me=a.return;Me;)switch(Me.tag){case 5:case 31:case 13:lt=!1;return;case 27:case 3:lt=!0;return;default:Me=Me.return}}function Ul(a){if(a!==Me)return!1;if(!Ua)return Vd(a),Ua=!0,!1;var e=a.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=a.type,t=!(t!=="form"&&t!=="button")||xc(a.type,a.memoizedProps)),t=!t),t&&Za&&fn(a),Vd(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));Za=y7(a)}else if(e===31){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));Za=y7(a)}else e===27?(e=Za,Nn(a.type)?(a=zc,zc=null,Za=a):Za=e):Za=Me?rt(a.stateNode.nextSibling):null;return!0}function $n(){Za=Me=null,Ua=!1}function uo(){var a=dn;return a!==null&&(Oe===null?Oe=a:Oe.push.apply(Oe,a),dn=null),a}function Ui(a){dn===null?dn=[a]:dn.push(a)}var oo=C(null),al=null,Jt=null;function mn(a,e,t){aa(oo,e._currentValue),e._currentValue=t}function qt(a){a._currentValue=oo.current,Q(oo)}function co(a,e,t){for(;a!==null;){var l=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),a===t)break;a=a.return}}function ho(a,e,t,l){var u=a.child;for(u!==null&&(u.return=a);u!==null;){var h=u.dependencies;if(h!==null){var y=u.child;h=h.firstContext;a:for(;h!==null;){var j=h;h=u;for(var x=0;x<e.length;x++)if(j.context===e[x]){h.lanes|=t,j=h.alternate,j!==null&&(j.lanes|=t),co(h.return,t,a),l||(y=null);break a}h=j.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(s(341));y.lanes|=t,h=y.alternate,h!==null&&(h.lanes|=t),co(y,t,a),y=null}else y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===a){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function Rl(a,e,t,l){a=null;for(var u=e,h=!1;u!==null;){if(!h){if((u.flags&524288)!==0)h=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var j=u.type;Qe(u.pendingProps.value,y.value)||(a!==null?a.push(j):a=[j])}}else if(u===xa.current){if(y=u.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(a!==null?a.push(or):a=[or])}u=u.return}a!==null&&ho(e,a,t,l),e.flags|=262144}function $r(a){for(a=a.firstContext;a!==null;){if(!Qe(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function el(a){al=a,Jt=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function Se(a){return _d(al,a)}function as(a,e){return al===null&&el(a),_d(a,e)}function _d(a,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},Jt===null){if(a===null)throw Error(s(308));Jt=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else Jt=Jt.next=e;return t}var Vm=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(t,l){a.push(l)}};this.abort=function(){e.aborted=!0,a.forEach(function(t){return t()})}},_m=n.unstable_scheduleCallback,Wm=n.unstable_NormalPriority,ce={$$typeof:w,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fo(){return{controller:new Vm,data:new Map,refCount:0}}function Ri(a){a.refCount--,a.refCount===0&&_m(Wm,function(){a.controller.abort()})}var Oi=null,mo=0,Ol=0,Gl=null;function Zm(a,e){if(Oi===null){var t=Oi=[];mo=0,Ol=yc(),Gl={status:"pending",value:void 0,then:function(l){t.push(l)}}}return mo++,e.then(Wd,Wd),e}function Wd(){if(--mo===0&&Oi!==null){Gl!==null&&(Gl.status="fulfilled");var a=Oi;Oi=null,Ol=0,Gl=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function Xm(a,e){var t=[],l={status:"pending",value:null,reason:null,then:function(u){t.push(u)}};return a.then(function(){l.status="fulfilled",l.value=e;for(var u=0;u<t.length;u++)(0,t[u])(e)},function(u){for(l.status="rejected",l.reason=u,u=0;u<t.length;u++)(0,t[u])(void 0)}),l}var Zd=G.S;G.S=function(a,e){D2=ie(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Zm(a,e),Zd!==null&&Zd(a,e)};var tl=C(null);function go(){var a=tl.current;return a!==null?a:_a.pooledCache}function es(a,e){e===null?aa(tl,tl.current):aa(tl,e.pool)}function Xd(){var a=go();return a===null?null:{parent:ce._currentValue,pool:a}}var Hl=Error(s(460)),po=Error(s(474)),ts=Error(s(542)),ns={then:function(){}};function Fd(a){return a=a.status,a==="fulfilled"||a==="rejected"}function Id(a,e,t){switch(t=a[t],t===void 0?a.push(e):t!==e&&(e.then(Ht,Ht),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,a1(a),a;default:if(typeof e.status=="string")e.then(Ht,Ht);else{if(a=_a,a!==null&&100<a.shellSuspendCounter)throw Error(s(482));a=e,a.status="pending",a.then(function(l){if(e.status==="pending"){var u=e;u.status="fulfilled",u.value=l}},function(l){if(e.status==="pending"){var u=e;u.status="rejected",u.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,a1(a),a}throw ll=e,Hl}}function nl(a){try{var e=a._init;return e(a._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(ll=t,Hl):t}}var ll=null;function $d(){if(ll===null)throw Error(s(459));var a=ll;return ll=null,a}function a1(a){if(a===Hl||a===ts)throw Error(s(483))}var Ll=null,Gi=0;function ls(a){var e=Gi;return Gi+=1,Ll===null&&(Ll=[]),Id(Ll,a,e)}function Hi(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function is(a,e){throw e.$$typeof===b?Error(s(525)):(a=Object.prototype.toString.call(e),Error(s(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function e1(a){function e(D,B){if(a){var K=D.deletions;K===null?(D.deletions=[B],D.flags|=16):K.push(B)}}function t(D,B){if(!a)return null;for(;B!==null;)e(D,B),B=B.sibling;return null}function l(D){for(var B=new Map;D!==null;)D.key!==null?B.set(D.key,D):B.set(D.index,D),D=D.sibling;return B}function u(D,B){return D=Qt(D,B),D.index=0,D.sibling=null,D}function h(D,B,K){return D.index=K,a?(K=D.alternate,K!==null?(K=K.index,K<B?(D.flags|=67108866,B):K):(D.flags|=67108866,B)):(D.flags|=1048576,B)}function y(D){return a&&D.alternate===null&&(D.flags|=67108866),D}function j(D,B,K,J){return B===null||B.tag!==6?(B=no(K,D.mode,J),B.return=D,B):(B=u(B,K),B.return=D,B)}function x(D,B,K,J){var da=K.type;return da===E?Y(D,B,K.props.children,J,K.key):B!==null&&(B.elementType===da||typeof da=="object"&&da!==null&&da.$$typeof===I&&nl(da)===B.type)?(B=u(B,K.props),Hi(B,K),B.return=D,B):(B=Fr(K.type,K.key,K.props,null,D.mode,J),Hi(B,K),B.return=D,B)}function P(D,B,K,J){return B===null||B.tag!==4||B.stateNode.containerInfo!==K.containerInfo||B.stateNode.implementation!==K.implementation?(B=lo(K,D.mode,J),B.return=D,B):(B=u(B,K.children||[]),B.return=D,B)}function Y(D,B,K,J,da){return B===null||B.tag!==7?(B=In(K,D.mode,J,da),B.return=D,B):(B=u(B,K),B.return=D,B)}function V(D,B,K){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=no(""+B,D.mode,K),B.return=D,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case M:return K=Fr(B.type,B.key,B.props,null,D.mode,K),Hi(K,B),K.return=D,K;case N:return B=lo(B,D.mode,K),B.return=D,B;case I:return B=nl(B),V(D,B,K)}if(ca(B)||ta(B))return B=In(B,D.mode,K,null),B.return=D,B;if(typeof B.then=="function")return V(D,ls(B),K);if(B.$$typeof===w)return V(D,as(D,B),K);is(D,B)}return null}function U(D,B,K,J){var da=B!==null?B.key:null;if(typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint")return da!==null?null:j(D,B,""+K,J);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case M:return K.key===da?x(D,B,K,J):null;case N:return K.key===da?P(D,B,K,J):null;case I:return K=nl(K),U(D,B,K,J)}if(ca(K)||ta(K))return da!==null?null:Y(D,B,K,J,null);if(typeof K.then=="function")return U(D,B,ls(K),J);if(K.$$typeof===w)return U(D,B,as(D,K),J);is(D,K)}return null}function L(D,B,K,J,da){if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return D=D.get(K)||null,j(B,D,""+J,da);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case M:return D=D.get(J.key===null?K:J.key)||null,x(B,D,J,da);case N:return D=D.get(J.key===null?K:J.key)||null,P(B,D,J,da);case I:return J=nl(J),L(D,B,K,J,da)}if(ca(J)||ta(J))return D=D.get(K)||null,Y(B,D,J,da,null);if(typeof J.then=="function")return L(D,B,K,ls(J),da);if(J.$$typeof===w)return L(D,B,K,as(B,J),da);is(B,J)}return null}function la(D,B,K,J){for(var da=null,Oa=null,sa=B,Ca=B=0,Ka=null;sa!==null&&Ca<K.length;Ca++){sa.index>Ca?(Ka=sa,sa=null):Ka=sa.sibling;var Ga=U(D,sa,K[Ca],J);if(Ga===null){sa===null&&(sa=Ka);break}a&&sa&&Ga.alternate===null&&e(D,sa),B=h(Ga,B,Ca),Oa===null?da=Ga:Oa.sibling=Ga,Oa=Ga,sa=Ka}if(Ca===K.length)return t(D,sa),Ua&&Yt(D,Ca),da;if(sa===null){for(;Ca<K.length;Ca++)sa=V(D,K[Ca],J),sa!==null&&(B=h(sa,B,Ca),Oa===null?da=sa:Oa.sibling=sa,Oa=sa);return Ua&&Yt(D,Ca),da}for(sa=l(sa);Ca<K.length;Ca++)Ka=L(sa,D,Ca,K[Ca],J),Ka!==null&&(a&&Ka.alternate!==null&&sa.delete(Ka.key===null?Ca:Ka.key),B=h(Ka,B,Ca),Oa===null?da=Ka:Oa.sibling=Ka,Oa=Ka);return a&&sa.forEach(function(Dn){return e(D,Dn)}),Ua&&Yt(D,Ca),da}function pa(D,B,K,J){if(K==null)throw Error(s(151));for(var da=null,Oa=null,sa=B,Ca=B=0,Ka=null,Ga=K.next();sa!==null&&!Ga.done;Ca++,Ga=K.next()){sa.index>Ca?(Ka=sa,sa=null):Ka=sa.sibling;var Dn=U(D,sa,Ga.value,J);if(Dn===null){sa===null&&(sa=Ka);break}a&&sa&&Dn.alternate===null&&e(D,sa),B=h(Dn,B,Ca),Oa===null?da=Dn:Oa.sibling=Dn,Oa=Dn,sa=Ka}if(Ga.done)return t(D,sa),Ua&&Yt(D,Ca),da;if(sa===null){for(;!Ga.done;Ca++,Ga=K.next())Ga=V(D,Ga.value,J),Ga!==null&&(B=h(Ga,B,Ca),Oa===null?da=Ga:Oa.sibling=Ga,Oa=Ga);return Ua&&Yt(D,Ca),da}for(sa=l(sa);!Ga.done;Ca++,Ga=K.next())Ga=L(sa,D,Ca,Ga.value,J),Ga!==null&&(a&&Ga.alternate!==null&&sa.delete(Ga.key===null?Ca:Ga.key),B=h(Ga,B,Ca),Oa===null?da=Ga:Oa.sibling=Ga,Oa=Ga);return a&&sa.forEach(function(s3){return e(D,s3)}),Ua&&Yt(D,Ca),da}function Va(D,B,K,J){if(typeof K=="object"&&K!==null&&K.type===E&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case M:a:{for(var da=K.key;B!==null;){if(B.key===da){if(da=K.type,da===E){if(B.tag===7){t(D,B.sibling),J=u(B,K.props.children),J.return=D,D=J;break a}}else if(B.elementType===da||typeof da=="object"&&da!==null&&da.$$typeof===I&&nl(da)===B.type){t(D,B.sibling),J=u(B,K.props),Hi(J,K),J.return=D,D=J;break a}t(D,B);break}else e(D,B);B=B.sibling}K.type===E?(J=In(K.props.children,D.mode,J,K.key),J.return=D,D=J):(J=Fr(K.type,K.key,K.props,null,D.mode,J),Hi(J,K),J.return=D,D=J)}return y(D);case N:a:{for(da=K.key;B!==null;){if(B.key===da)if(B.tag===4&&B.stateNode.containerInfo===K.containerInfo&&B.stateNode.implementation===K.implementation){t(D,B.sibling),J=u(B,K.children||[]),J.return=D,D=J;break a}else{t(D,B);break}else e(D,B);B=B.sibling}J=lo(K,D.mode,J),J.return=D,D=J}return y(D);case I:return K=nl(K),Va(D,B,K,J)}if(ca(K))return la(D,B,K,J);if(ta(K)){if(da=ta(K),typeof da!="function")throw Error(s(150));return K=da.call(K),pa(D,B,K,J)}if(typeof K.then=="function")return Va(D,B,ls(K),J);if(K.$$typeof===w)return Va(D,B,as(D,K),J);is(D,K)}return typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint"?(K=""+K,B!==null&&B.tag===6?(t(D,B.sibling),J=u(B,K),J.return=D,D=J):(t(D,B),J=no(K,D.mode,J),J.return=D,D=J),y(D)):t(D,B)}return function(D,B,K,J){try{Gi=0;var da=Va(D,B,K,J);return Ll=null,da}catch(sa){if(sa===Hl||sa===ts)throw sa;var Oa=Ye(29,sa,null,D.mode);return Oa.lanes=J,Oa.return=D,Oa}}}var il=e1(!0),t1=e1(!1),gn=!1;function yo(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vo(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function pn(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function yn(a,e,t){var l=a.updateQueue;if(l===null)return null;if(l=l.shared,(Ha&2)!==0){var u=l.pending;return u===null?e.next=e:(e.next=u.next,u.next=e),l.pending=e,e=Xr(a),Gd(a,null,t),e}return Zr(a,l,e,t),Xr(a)}function Li(a,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var l=e.lanes;l&=a.pendingLanes,t|=l,e.lanes=t,_h(a,t)}}function Ao(a,e){var t=a.updateQueue,l=a.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var u=null,h=null;if(t=t.firstBaseUpdate,t!==null){do{var y={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};h===null?u=h=y:h=h.next=y,t=t.next}while(t!==null);h===null?u=h=e:h=h.next=e}else u=h=e;t={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:h,shared:l.shared,callbacks:l.callbacks},a.updateQueue=t;return}a=t.lastBaseUpdate,a===null?t.firstBaseUpdate=e:a.next=e,t.lastBaseUpdate=e}var bo=!1;function Qi(){if(bo){var a=Gl;if(a!==null)throw a}}function Yi(a,e,t,l){bo=!1;var u=a.updateQueue;gn=!1;var h=u.firstBaseUpdate,y=u.lastBaseUpdate,j=u.shared.pending;if(j!==null){u.shared.pending=null;var x=j,P=x.next;x.next=null,y===null?h=P:y.next=P,y=x;var Y=a.alternate;Y!==null&&(Y=Y.updateQueue,j=Y.lastBaseUpdate,j!==y&&(j===null?Y.firstBaseUpdate=P:j.next=P,Y.lastBaseUpdate=x))}if(h!==null){var V=u.baseState;y=0,Y=P=x=null,j=h;do{var U=j.lane&-536870913,L=U!==j.lane;if(L?(Ea&U)===U:(l&U)===U){U!==0&&U===Ol&&(bo=!0),Y!==null&&(Y=Y.next={lane:0,tag:j.tag,payload:j.payload,callback:null,next:null});a:{var la=a,pa=j;U=e;var Va=t;switch(pa.tag){case 1:if(la=pa.payload,typeof la=="function"){V=la.call(Va,V,U);break a}V=la;break a;case 3:la.flags=la.flags&-65537|128;case 0:if(la=pa.payload,U=typeof la=="function"?la.call(Va,V,U):la,U==null)break a;V=A({},V,U);break a;case 2:gn=!0}}U=j.callback,U!==null&&(a.flags|=64,L&&(a.flags|=8192),L=u.callbacks,L===null?u.callbacks=[U]:L.push(U))}else L={lane:U,tag:j.tag,payload:j.payload,callback:j.callback,next:null},Y===null?(P=Y=L,x=V):Y=Y.next=L,y|=U;if(j=j.next,j===null){if(j=u.shared.pending,j===null)break;L=j,j=L.next,L.next=null,u.lastBaseUpdate=L,u.shared.pending=null}}while(!0);Y===null&&(x=V),u.baseState=x,u.firstBaseUpdate=P,u.lastBaseUpdate=Y,h===null&&(u.shared.lanes=0),Mn|=y,a.lanes=y,a.memoizedState=V}}function n1(a,e){if(typeof a!="function")throw Error(s(191,a));a.call(e)}function l1(a,e){var t=a.callbacks;if(t!==null)for(a.callbacks=null,a=0;a<t.length;a++)n1(t[a],e)}var Ql=C(null),rs=C(0);function i1(a,e){a=an,aa(rs,a),aa(Ql,e),an=a|e.baseLanes}function jo(){aa(rs,an),aa(Ql,Ql.current)}function Mo(){an=rs.current,Q(Ql),Q(rs)}var Je=C(null),it=null;function vn(a){var e=a.alternate;aa(se,se.current&1),aa(Je,a),it===null&&(e===null||Ql.current!==null||e.memoizedState!==null)&&(it=a)}function So(a){aa(se,se.current),aa(Je,a),it===null&&(it=a)}function r1(a){a.tag===22?(aa(se,se.current),aa(Je,a),it===null&&(it=a)):An()}function An(){aa(se,se.current),aa(Je,Je.current)}function qe(a){Q(Je),it===a&&(it=null),Q(se)}var se=C(0);function ss(a){for(var e=a;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Tc(t)||Bc(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Vt=0,ka=null,Ja=null,he=null,us=!1,Yl=!1,rl=!1,os=0,Ji=0,Jl=null,Fm=0;function te(){throw Error(s(321))}function wo(a,e){if(e===null)return!1;for(var t=0;t<e.length&&t<a.length;t++)if(!Qe(a[t],e[t]))return!1;return!0}function ko(a,e,t,l,u,h){return Vt=h,ka=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,G.H=a===null||a.memoizedState===null?Y1:Ho,rl=!1,h=t(l,u),rl=!1,Yl&&(h=u1(e,t,l,u)),s1(a),h}function s1(a){G.H=_i;var e=Ja!==null&&Ja.next!==null;if(Vt=0,he=Ja=ka=null,us=!1,Ji=0,Jl=null,e)throw Error(s(300));a===null||de||(a=a.dependencies,a!==null&&$r(a)&&(de=!0))}function u1(a,e,t,l){ka=a;var u=0;do{if(Yl&&(Jl=null),Ji=0,Yl=!1,25<=u)throw Error(s(301));if(u+=1,he=Ja=null,a.updateQueue!=null){var h=a.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}G.H=J1,h=e(t,l)}while(Yl);return h}function Im(){var a=G.H,e=a.useState()[0];return e=typeof e.then=="function"?qi(e):e,a=a.useState()[0],(Ja!==null?Ja.memoizedState:null)!==a&&(ka.flags|=1024),e}function xo(){var a=os!==0;return os=0,a}function No(a,e,t){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~t}function Co(a){if(us){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}us=!1}Vt=0,he=Ja=ka=null,Yl=!1,Ji=os=0,Jl=null}function De(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return he===null?ka.memoizedState=he=a:he=he.next=a,he}function ue(){if(Ja===null){var a=ka.alternate;a=a!==null?a.memoizedState:null}else a=Ja.next;var e=he===null?ka.memoizedState:he.next;if(e!==null)he=e,Ja=a;else{if(a===null)throw ka.alternate===null?Error(s(467)):Error(s(310));Ja=a,a={memoizedState:Ja.memoizedState,baseState:Ja.baseState,baseQueue:Ja.baseQueue,queue:Ja.queue,next:null},he===null?ka.memoizedState=he=a:he=he.next=a}return he}function cs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function qi(a){var e=Ji;return Ji+=1,Jl===null&&(Jl=[]),a=Id(Jl,a,e),e=ka,(he===null?e.memoizedState:he.next)===null&&(e=e.alternate,G.H=e===null||e.memoizedState===null?Y1:Ho),a}function hs(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return qi(a);if(a.$$typeof===w)return Se(a)}throw Error(s(438,String(a)))}function To(a){var e=null,t=ka.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var l=ka.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(u){return u.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=cs(),ka.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(a),l=0;l<a;l++)t[l]=ea;return e.index++,t}function _t(a,e){return typeof e=="function"?e(a):e}function ds(a){var e=ue();return Bo(e,Ja,a)}function Bo(a,e,t){var l=a.queue;if(l===null)throw Error(s(311));l.lastRenderedReducer=t;var u=a.baseQueue,h=l.pending;if(h!==null){if(u!==null){var y=u.next;u.next=h.next,h.next=y}e.baseQueue=u=h,l.pending=null}if(h=a.baseState,u===null)a.memoizedState=h;else{e=u.next;var j=y=null,x=null,P=e,Y=!1;do{var V=P.lane&-536870913;if(V!==P.lane?(Ea&V)===V:(Vt&V)===V){var U=P.revertLane;if(U===0)x!==null&&(x=x.next={lane:0,revertLane:0,gesture:null,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null}),V===Ol&&(Y=!0);else if((Vt&U)===U){P=P.next,U===Ol&&(Y=!0);continue}else V={lane:0,revertLane:P.revertLane,gesture:null,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null},x===null?(j=x=V,y=h):x=x.next=V,ka.lanes|=U,Mn|=U;V=P.action,rl&&t(h,V),h=P.hasEagerState?P.eagerState:t(h,V)}else U={lane:V,revertLane:P.revertLane,gesture:P.gesture,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null},x===null?(j=x=U,y=h):x=x.next=U,ka.lanes|=V,Mn|=V;P=P.next}while(P!==null&&P!==e);if(x===null?y=h:x.next=j,!Qe(h,a.memoizedState)&&(de=!0,Y&&(t=Gl,t!==null)))throw t;a.memoizedState=h,a.baseState=y,a.baseQueue=x,l.lastRenderedState=h}return u===null&&(l.lanes=0),[a.memoizedState,l.dispatch]}function zo(a){var e=ue(),t=e.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=a;var l=t.dispatch,u=t.pending,h=e.memoizedState;if(u!==null){t.pending=null;var y=u=u.next;do h=a(h,y.action),y=y.next;while(y!==u);Qe(h,e.memoizedState)||(de=!0),e.memoizedState=h,e.baseQueue===null&&(e.baseState=h),t.lastRenderedState=h}return[h,l]}function o1(a,e,t){var l=ka,u=ue(),h=Ua;if(h){if(t===void 0)throw Error(s(407));t=t()}else t=e();var y=!Qe((Ja||u).memoizedState,t);if(y&&(u.memoizedState=t,de=!0),u=u.queue,Ko(d1.bind(null,l,u,a),[a]),u.getSnapshot!==e||y||he!==null&&he.memoizedState.tag&1){if(l.flags|=2048,ql(9,{destroy:void 0},h1.bind(null,l,u,t,e),null),_a===null)throw Error(s(349));h||(Vt&127)!==0||c1(l,e,t)}return t}function c1(a,e,t){a.flags|=16384,a={getSnapshot:e,value:t},e=ka.updateQueue,e===null?(e=cs(),ka.updateQueue=e,e.stores=[a]):(t=e.stores,t===null?e.stores=[a]:t.push(a))}function h1(a,e,t,l){e.value=t,e.getSnapshot=l,f1(e)&&m1(a)}function d1(a,e,t){return t(function(){f1(e)&&m1(a)})}function f1(a){var e=a.getSnapshot;a=a.value;try{var t=e();return!Qe(a,t)}catch{return!0}}function m1(a){var e=Fn(a,2);e!==null&&Ge(e,a,2)}function Do(a){var e=De();if(typeof a=="function"){var t=a;if(a=t(),rl){re(!0);try{t()}finally{re(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_t,lastRenderedState:a},e}function g1(a,e,t,l){return a.baseState=t,Bo(a,Ja,typeof l=="function"?l:_t)}function $m(a,e,t,l,u){if(gs(a))throw Error(s(485));if(a=e.action,a!==null){var h={payload:u,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){h.listeners.push(y)}};G.T!==null?t(!0):h.isTransition=!1,l(h),t=e.pending,t===null?(h.next=e.pending=h,p1(e,h)):(h.next=t.next,e.pending=t.next=h)}}function p1(a,e){var t=e.action,l=e.payload,u=a.state;if(e.isTransition){var h=G.T,y={};G.T=y;try{var j=t(u,l),x=G.S;x!==null&&x(y,j),y1(a,e,j)}catch(P){Eo(a,e,P)}finally{h!==null&&y.types!==null&&(h.types=y.types),G.T=h}}else try{h=t(u,l),y1(a,e,h)}catch(P){Eo(a,e,P)}}function y1(a,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){v1(a,e,l)},function(l){return Eo(a,e,l)}):v1(a,e,t)}function v1(a,e,t){e.status="fulfilled",e.value=t,A1(e),a.state=t,e=a.pending,e!==null&&(t=e.next,t===e?a.pending=null:(t=t.next,e.next=t,p1(a,t)))}function Eo(a,e,t){var l=a.pending;if(a.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=t,A1(e),e=e.next;while(e!==l)}a.action=null}function A1(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function b1(a,e){return e}function j1(a,e){if(Ua){var t=_a.formState;if(t!==null){a:{var l=ka;if(Ua){if(Za){e:{for(var u=Za,h=lt;u.nodeType!==8;){if(!h){u=null;break e}if(u=rt(u.nextSibling),u===null){u=null;break e}}h=u.data,u=h==="F!"||h==="F"?u:null}if(u){Za=rt(u.nextSibling),l=u.data==="F!";break a}}fn(l)}l=!1}l&&(e=t[0])}}return t=De(),t.memoizedState=t.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:b1,lastRenderedState:e},t.queue=l,t=H1.bind(null,ka,l),l.dispatch=t,l=Do(!1),h=Go.bind(null,ka,!1,l.queue),l=De(),u={state:e,dispatch:null,action:a,pending:null},l.queue=u,t=$m.bind(null,ka,u,h,t),u.dispatch=t,l.memoizedState=a,[e,t,!1]}function M1(a){var e=ue();return S1(e,Ja,a)}function S1(a,e,t){if(e=Bo(a,e,b1)[0],a=ds(_t)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=qi(e)}catch(y){throw y===Hl?ts:y}else l=e;e=ue();var u=e.queue,h=u.dispatch;return t!==e.memoizedState&&(ka.flags|=2048,ql(9,{destroy:void 0},a8.bind(null,u,t),null)),[l,h,a]}function a8(a,e){a.action=e}function w1(a){var e=ue(),t=Ja;if(t!==null)return S1(e,t,a);ue(),e=e.memoizedState,t=ue();var l=t.queue.dispatch;return t.memoizedState=a,[e,l,!1]}function ql(a,e,t,l){return a={tag:a,create:t,deps:l,inst:e,next:null},e=ka.updateQueue,e===null&&(e=cs(),ka.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=a.next=a:(l=t.next,t.next=a,a.next=l,e.lastEffect=a),a}function k1(){return ue().memoizedState}function fs(a,e,t,l){var u=De();ka.flags|=a,u.memoizedState=ql(1|e,{destroy:void 0},t,l===void 0?null:l)}function ms(a,e,t,l){var u=ue();l=l===void 0?null:l;var h=u.memoizedState.inst;Ja!==null&&l!==null&&wo(l,Ja.memoizedState.deps)?u.memoizedState=ql(e,h,t,l):(ka.flags|=a,u.memoizedState=ql(1|e,h,t,l))}function x1(a,e){fs(8390656,8,a,e)}function Ko(a,e){ms(2048,8,a,e)}function e8(a){ka.flags|=4;var e=ka.updateQueue;if(e===null)e=cs(),ka.updateQueue=e,e.events=[a];else{var t=e.events;t===null?e.events=[a]:t.push(a)}}function N1(a){var e=ue().memoizedState;return e8({ref:e,nextImpl:a}),function(){if((Ha&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function C1(a,e){return ms(4,2,a,e)}function T1(a,e){return ms(4,4,a,e)}function B1(a,e){if(typeof e=="function"){a=a();var t=e(a);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function z1(a,e,t){t=t!=null?t.concat([a]):null,ms(4,4,B1.bind(null,e,a),t)}function Po(){}function D1(a,e){var t=ue();e=e===void 0?null:e;var l=t.memoizedState;return e!==null&&wo(e,l[1])?l[0]:(t.memoizedState=[a,e],a)}function E1(a,e){var t=ue();e=e===void 0?null:e;var l=t.memoizedState;if(e!==null&&wo(e,l[1]))return l[0];if(l=a(),rl){re(!0);try{a()}finally{re(!1)}}return t.memoizedState=[l,e],l}function Uo(a,e,t){return t===void 0||(Vt&1073741824)!==0&&(Ea&261930)===0?a.memoizedState=e:(a.memoizedState=t,a=K2(),ka.lanes|=a,Mn|=a,t)}function K1(a,e,t,l){return Qe(t,e)?t:Ql.current!==null?(a=Uo(a,t,l),Qe(a,e)||(de=!0),a):(Vt&42)===0||(Vt&1073741824)!==0&&(Ea&261930)===0?(de=!0,a.memoizedState=t):(a=K2(),ka.lanes|=a,Mn|=a,e)}function P1(a,e,t,l,u){var h=$.p;$.p=h!==0&&8>h?h:8;var y=G.T,j={};G.T=j,Go(a,!1,e,t);try{var x=u(),P=G.S;if(P!==null&&P(j,x),x!==null&&typeof x=="object"&&typeof x.then=="function"){var Y=Xm(x,l);Vi(a,e,Y,We(a))}else Vi(a,e,l,We(a))}catch(V){Vi(a,e,{then:function(){},status:"rejected",reason:V},We())}finally{$.p=h,y!==null&&j.types!==null&&(y.types=j.types),G.T=y}}function t8(){}function Ro(a,e,t,l){if(a.tag!==5)throw Error(s(476));var u=U1(a).queue;P1(a,u,e,ia,t===null?t8:function(){return R1(a),t(l)})}function U1(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:ia,baseState:ia,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_t,lastRenderedState:ia},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_t,lastRenderedState:t},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function R1(a){var e=U1(a);e.next===null&&(e=a.alternate.memoizedState),Vi(a,e.next.queue,{},We())}function Oo(){return Se(or)}function O1(){return ue().memoizedState}function G1(){return ue().memoizedState}function n8(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var t=We();a=pn(t);var l=yn(e,a,t);l!==null&&(Ge(l,e,t),Li(l,e,t)),e={cache:fo()},a.payload=e;return}e=e.return}}function l8(a,e,t){var l=We();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},gs(a)?L1(e,t):(t=eo(a,e,t,l),t!==null&&(Ge(t,a,l),Q1(t,e,l)))}function H1(a,e,t){var l=We();Vi(a,e,t,l)}function Vi(a,e,t,l){var u={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(gs(a))L1(e,u);else{var h=a.alternate;if(a.lanes===0&&(h===null||h.lanes===0)&&(h=e.lastRenderedReducer,h!==null))try{var y=e.lastRenderedState,j=h(y,t);if(u.hasEagerState=!0,u.eagerState=j,Qe(j,y))return Zr(a,e,u,0),_a===null&&Wr(),!1}catch{}if(t=eo(a,e,u,l),t!==null)return Ge(t,a,l),Q1(t,e,l),!0}return!1}function Go(a,e,t,l){if(l={lane:2,revertLane:yc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},gs(a)){if(e)throw Error(s(479))}else e=eo(a,t,l,2),e!==null&&Ge(e,a,2)}function gs(a){var e=a.alternate;return a===ka||e!==null&&e===ka}function L1(a,e){Yl=us=!0;var t=a.pending;t===null?e.next=e:(e.next=t.next,t.next=e),a.pending=e}function Q1(a,e,t){if((t&4194048)!==0){var l=e.lanes;l&=a.pendingLanes,t|=l,e.lanes=t,_h(a,t)}}var _i={readContext:Se,use:hs,useCallback:te,useContext:te,useEffect:te,useImperativeHandle:te,useLayoutEffect:te,useInsertionEffect:te,useMemo:te,useReducer:te,useRef:te,useState:te,useDebugValue:te,useDeferredValue:te,useTransition:te,useSyncExternalStore:te,useId:te,useHostTransitionStatus:te,useFormState:te,useActionState:te,useOptimistic:te,useMemoCache:te,useCacheRefresh:te};_i.useEffectEvent=te;var Y1={readContext:Se,use:hs,useCallback:function(a,e){return De().memoizedState=[a,e===void 0?null:e],a},useContext:Se,useEffect:x1,useImperativeHandle:function(a,e,t){t=t!=null?t.concat([a]):null,fs(4194308,4,B1.bind(null,e,a),t)},useLayoutEffect:function(a,e){return fs(4194308,4,a,e)},useInsertionEffect:function(a,e){fs(4,2,a,e)},useMemo:function(a,e){var t=De();e=e===void 0?null:e;var l=a();if(rl){re(!0);try{a()}finally{re(!1)}}return t.memoizedState=[l,e],l},useReducer:function(a,e,t){var l=De();if(t!==void 0){var u=t(e);if(rl){re(!0);try{t(e)}finally{re(!1)}}}else u=e;return l.memoizedState=l.baseState=u,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:u},l.queue=a,a=a.dispatch=l8.bind(null,ka,a),[l.memoizedState,a]},useRef:function(a){var e=De();return a={current:a},e.memoizedState=a},useState:function(a){a=Do(a);var e=a.queue,t=H1.bind(null,ka,e);return e.dispatch=t,[a.memoizedState,t]},useDebugValue:Po,useDeferredValue:function(a,e){var t=De();return Uo(t,a,e)},useTransition:function(){var a=Do(!1);return a=P1.bind(null,ka,a.queue,!0,!1),De().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,t){var l=ka,u=De();if(Ua){if(t===void 0)throw Error(s(407));t=t()}else{if(t=e(),_a===null)throw Error(s(349));(Ea&127)!==0||c1(l,e,t)}u.memoizedState=t;var h={value:t,getSnapshot:e};return u.queue=h,x1(d1.bind(null,l,h,a),[a]),l.flags|=2048,ql(9,{destroy:void 0},h1.bind(null,l,h,t,e),null),t},useId:function(){var a=De(),e=_a.identifierPrefix;if(Ua){var t=wt,l=St;t=(l&~(1<<32-ze(l)-1)).toString(32)+t,e="_"+e+"R_"+t,t=os++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=Fm++,e="_"+e+"r_"+t.toString(32)+"_";return a.memoizedState=e},useHostTransitionStatus:Oo,useFormState:j1,useActionState:j1,useOptimistic:function(a){var e=De();e.memoizedState=e.baseState=a;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=Go.bind(null,ka,!0,t),t.dispatch=e,[a,e]},useMemoCache:To,useCacheRefresh:function(){return De().memoizedState=n8.bind(null,ka)},useEffectEvent:function(a){var e=De(),t={impl:a};return e.memoizedState=t,function(){if((Ha&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}},Ho={readContext:Se,use:hs,useCallback:D1,useContext:Se,useEffect:Ko,useImperativeHandle:z1,useInsertionEffect:C1,useLayoutEffect:T1,useMemo:E1,useReducer:ds,useRef:k1,useState:function(){return ds(_t)},useDebugValue:Po,useDeferredValue:function(a,e){var t=ue();return K1(t,Ja.memoizedState,a,e)},useTransition:function(){var a=ds(_t)[0],e=ue().memoizedState;return[typeof a=="boolean"?a:qi(a),e]},useSyncExternalStore:o1,useId:O1,useHostTransitionStatus:Oo,useFormState:M1,useActionState:M1,useOptimistic:function(a,e){var t=ue();return g1(t,Ja,a,e)},useMemoCache:To,useCacheRefresh:G1};Ho.useEffectEvent=N1;var J1={readContext:Se,use:hs,useCallback:D1,useContext:Se,useEffect:Ko,useImperativeHandle:z1,useInsertionEffect:C1,useLayoutEffect:T1,useMemo:E1,useReducer:zo,useRef:k1,useState:function(){return zo(_t)},useDebugValue:Po,useDeferredValue:function(a,e){var t=ue();return Ja===null?Uo(t,a,e):K1(t,Ja.memoizedState,a,e)},useTransition:function(){var a=zo(_t)[0],e=ue().memoizedState;return[typeof a=="boolean"?a:qi(a),e]},useSyncExternalStore:o1,useId:O1,useHostTransitionStatus:Oo,useFormState:w1,useActionState:w1,useOptimistic:function(a,e){var t=ue();return Ja!==null?g1(t,Ja,a,e):(t.baseState=a,[a,t.queue.dispatch])},useMemoCache:To,useCacheRefresh:G1};J1.useEffectEvent=N1;function Lo(a,e,t,l){e=a.memoizedState,t=t(l,e),t=t==null?e:A({},e,t),a.memoizedState=t,a.lanes===0&&(a.updateQueue.baseState=t)}var Qo={enqueueSetState:function(a,e,t){a=a._reactInternals;var l=We(),u=pn(l);u.payload=e,t!=null&&(u.callback=t),e=yn(a,u,l),e!==null&&(Ge(e,a,l),Li(e,a,l))},enqueueReplaceState:function(a,e,t){a=a._reactInternals;var l=We(),u=pn(l);u.tag=1,u.payload=e,t!=null&&(u.callback=t),e=yn(a,u,l),e!==null&&(Ge(e,a,l),Li(e,a,l))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var t=We(),l=pn(t);l.tag=2,e!=null&&(l.callback=e),e=yn(a,l,t),e!==null&&(Ge(e,a,t),Li(e,a,t))}};function q1(a,e,t,l,u,h,y){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(l,h,y):e.prototype&&e.prototype.isPureReactComponent?!Ei(t,l)||!Ei(u,h):!0}function V1(a,e,t,l){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,l),e.state!==a&&Qo.enqueueReplaceState(e,e.state,null)}function sl(a,e){var t=e;if("ref"in e){t={};for(var l in e)l!=="ref"&&(t[l]=e[l])}if(a=a.defaultProps){t===e&&(t=A({},t));for(var u in a)t[u]===void 0&&(t[u]=a[u])}return t}function _1(a){_r(a)}function W1(a){console.error(a)}function Z1(a){_r(a)}function ps(a,e){try{var t=a.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function X1(a,e,t){try{var l=a.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Yo(a,e,t){return t=pn(t),t.tag=3,t.payload={element:null},t.callback=function(){ps(a,e)},t}function F1(a){return a=pn(a),a.tag=3,a}function I1(a,e,t,l){var u=t.type.getDerivedStateFromError;if(typeof u=="function"){var h=l.value;a.payload=function(){return u(h)},a.callback=function(){X1(e,t,l)}}var y=t.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(a.callback=function(){X1(e,t,l),typeof u!="function"&&(Sn===null?Sn=new Set([this]):Sn.add(this));var j=l.stack;this.componentDidCatch(l.value,{componentStack:j!==null?j:""})})}function i8(a,e,t,l,u){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=t.alternate,e!==null&&Rl(e,t,u,!0),t=Je.current,t!==null){switch(t.tag){case 31:case 13:return it===null?Cs():t.alternate===null&&ne===0&&(ne=3),t.flags&=-257,t.flags|=65536,t.lanes=u,l===ns?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([l]):e.add(l),mc(a,l,u)),!1;case 22:return t.flags|=65536,l===ns?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([l]):t.add(l)),mc(a,l,u)),!1}throw Error(s(435,t.tag))}return mc(a,l,u),Cs(),!1}if(Ua)return e=Je.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=u,l!==so&&(a=Error(s(422),{cause:l}),Ui(et(a,t)))):(l!==so&&(e=Error(s(423),{cause:l}),Ui(et(e,t))),a=a.current.alternate,a.flags|=65536,u&=-u,a.lanes|=u,l=et(l,t),u=Yo(a.stateNode,l,u),Ao(a,u),ne!==4&&(ne=2)),!1;var h=Error(s(520),{cause:l});if(h=et(h,t),er===null?er=[h]:er.push(h),ne!==4&&(ne=2),e===null)return!0;l=et(l,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,a=u&-u,t.lanes|=a,a=Yo(t.stateNode,l,a),Ao(t,a),!1;case 1:if(e=t.type,h=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Sn===null||!Sn.has(h))))return t.flags|=65536,u&=-u,t.lanes|=u,u=F1(u),I1(u,a,t,l),Ao(t,u),!1}t=t.return}while(t!==null);return!1}var Jo=Error(s(461)),de=!1;function we(a,e,t,l){e.child=a===null?t1(e,null,t,l):il(e,a.child,t,l)}function $1(a,e,t,l,u){t=t.render;var h=e.ref;if("ref"in l){var y={};for(var j in l)j!=="ref"&&(y[j]=l[j])}else y=l;return el(e),l=ko(a,e,t,y,h,u),j=xo(),a!==null&&!de?(No(a,e,u),Wt(a,e,u)):(Ua&&j&&io(e),e.flags|=1,we(a,e,l,u),e.child)}function a2(a,e,t,l,u){if(a===null){var h=t.type;return typeof h=="function"&&!to(h)&&h.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=h,e2(a,e,h,l,u)):(a=Fr(t.type,null,l,e,e.mode,u),a.ref=e.ref,a.return=e,e.child=a)}if(h=a.child,!Io(a,u)){var y=h.memoizedProps;if(t=t.compare,t=t!==null?t:Ei,t(y,l)&&a.ref===e.ref)return Wt(a,e,u)}return e.flags|=1,a=Qt(h,l),a.ref=e.ref,a.return=e,e.child=a}function e2(a,e,t,l,u){if(a!==null){var h=a.memoizedProps;if(Ei(h,l)&&a.ref===e.ref)if(de=!1,e.pendingProps=l=h,Io(a,u))(a.flags&131072)!==0&&(de=!0);else return e.lanes=a.lanes,Wt(a,e,u)}return qo(a,e,t,l,u)}function t2(a,e,t,l){var u=l.children,h=a!==null?a.memoizedState:null;if(a===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(h=h!==null?h.baseLanes|t:t,a!==null){for(l=e.child=a.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~h}else l=0,e.child=null;return n2(a,e,h,t,l)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&es(e,h!==null?h.cachePool:null),h!==null?i1(e,h):jo(),r1(e);else return l=e.lanes=536870912,n2(a,e,h!==null?h.baseLanes|t:t,t,l)}else h!==null?(es(e,h.cachePool),i1(e,h),An(),e.memoizedState=null):(a!==null&&es(e,null),jo(),An());return we(a,e,u,t),e.child}function Wi(a,e){return a!==null&&a.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function n2(a,e,t,l,u){var h=go();return h=h===null?null:{parent:ce._currentValue,pool:h},e.memoizedState={baseLanes:t,cachePool:h},a!==null&&es(e,null),jo(),r1(e),a!==null&&Rl(a,e,l,!0),e.childLanes=u,null}function ys(a,e){return e=As({mode:e.mode,children:e.children},a.mode),e.ref=a.ref,a.child=e,e.return=a,e}function l2(a,e,t){return il(e,a.child,null,t),a=ys(e,e.pendingProps),a.flags|=2,qe(e),e.memoizedState=null,a}function r8(a,e,t){var l=e.pendingProps,u=(e.flags&128)!==0;if(e.flags&=-129,a===null){if(Ua){if(l.mode==="hidden")return a=ys(e,l),e.lanes=536870912,Wi(null,a);if(So(e),(a=Za)?(a=p7(a,lt),a=a!==null&&a.data==="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:hn!==null?{id:St,overflow:wt}:null,retryLane:536870912,hydrationErrors:null},t=Ld(a),t.return=e,e.child=t,Me=e,Za=null)):a=null,a===null)throw fn(e);return e.lanes=536870912,null}return ys(e,l)}var h=a.memoizedState;if(h!==null){var y=h.dehydrated;if(So(e),u)if(e.flags&256)e.flags&=-257,e=l2(a,e,t);else if(e.memoizedState!==null)e.child=a.child,e.flags|=128,e=null;else throw Error(s(558));else if(de||Rl(a,e,t,!1),u=(t&a.childLanes)!==0,de||u){if(l=_a,l!==null&&(y=Wh(l,t),y!==0&&y!==h.retryLane))throw h.retryLane=y,Fn(a,y),Ge(l,a,y),Jo;Cs(),e=l2(a,e,t)}else a=h.treeContext,Za=rt(y.nextSibling),Me=e,Ua=!0,dn=null,lt=!1,a!==null&&Jd(e,a),e=ys(e,l),e.flags|=4096;return e}return a=Qt(a.child,{mode:l.mode,children:l.children}),a.ref=e.ref,e.child=a,a.return=e,a}function vs(a,e){var t=e.ref;if(t===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(s(284));(a===null||a.ref!==t)&&(e.flags|=4194816)}}function qo(a,e,t,l,u){return el(e),t=ko(a,e,t,l,void 0,u),l=xo(),a!==null&&!de?(No(a,e,u),Wt(a,e,u)):(Ua&&l&&io(e),e.flags|=1,we(a,e,t,u),e.child)}function i2(a,e,t,l,u,h){return el(e),e.updateQueue=null,t=u1(e,l,t,u),s1(a),l=xo(),a!==null&&!de?(No(a,e,h),Wt(a,e,h)):(Ua&&l&&io(e),e.flags|=1,we(a,e,t,h),e.child)}function r2(a,e,t,l,u){if(el(e),e.stateNode===null){var h=El,y=t.contextType;typeof y=="object"&&y!==null&&(h=Se(y)),h=new t(l,h),e.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Qo,e.stateNode=h,h._reactInternals=e,h=e.stateNode,h.props=l,h.state=e.memoizedState,h.refs={},yo(e),y=t.contextType,h.context=typeof y=="object"&&y!==null?Se(y):El,h.state=e.memoizedState,y=t.getDerivedStateFromProps,typeof y=="function"&&(Lo(e,t,y,l),h.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(y=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),y!==h.state&&Qo.enqueueReplaceState(h,h.state,null),Yi(e,l,h,u),Qi(),h.state=e.memoizedState),typeof h.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(a===null){h=e.stateNode;var j=e.memoizedProps,x=sl(t,j);h.props=x;var P=h.context,Y=t.contextType;y=El,typeof Y=="object"&&Y!==null&&(y=Se(Y));var V=t.getDerivedStateFromProps;Y=typeof V=="function"||typeof h.getSnapshotBeforeUpdate=="function",j=e.pendingProps!==j,Y||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(j||P!==y)&&V1(e,h,l,y),gn=!1;var U=e.memoizedState;h.state=U,Yi(e,l,h,u),Qi(),P=e.memoizedState,j||U!==P||gn?(typeof V=="function"&&(Lo(e,t,V,l),P=e.memoizedState),(x=gn||q1(e,t,x,l,U,P,y))?(Y||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(e.flags|=4194308)):(typeof h.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=P),h.props=l,h.state=P,h.context=y,l=x):(typeof h.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{h=e.stateNode,vo(a,e),y=e.memoizedProps,Y=sl(t,y),h.props=Y,V=e.pendingProps,U=h.context,P=t.contextType,x=El,typeof P=="object"&&P!==null&&(x=Se(P)),j=t.getDerivedStateFromProps,(P=typeof j=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(y!==V||U!==x)&&V1(e,h,l,x),gn=!1,U=e.memoizedState,h.state=U,Yi(e,l,h,u),Qi();var L=e.memoizedState;y!==V||U!==L||gn||a!==null&&a.dependencies!==null&&$r(a.dependencies)?(typeof j=="function"&&(Lo(e,t,j,l),L=e.memoizedState),(Y=gn||q1(e,t,Y,l,U,L,x)||a!==null&&a.dependencies!==null&&$r(a.dependencies))?(P||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(l,L,x),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(l,L,x)),typeof h.componentDidUpdate=="function"&&(e.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof h.componentDidUpdate!="function"||y===a.memoizedProps&&U===a.memoizedState||(e.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||y===a.memoizedProps&&U===a.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=L),h.props=l,h.state=L,h.context=x,l=Y):(typeof h.componentDidUpdate!="function"||y===a.memoizedProps&&U===a.memoizedState||(e.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||y===a.memoizedProps&&U===a.memoizedState||(e.flags|=1024),l=!1)}return h=l,vs(a,e),l=(e.flags&128)!==0,h||l?(h=e.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:h.render(),e.flags|=1,a!==null&&l?(e.child=il(e,a.child,null,u),e.child=il(e,null,t,u)):we(a,e,t,u),e.memoizedState=h.state,a=e.child):a=Wt(a,e,u),a}function s2(a,e,t,l){return $n(),e.flags|=256,we(a,e,t,l),e.child}var Vo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _o(a){return{baseLanes:a,cachePool:Xd()}}function Wo(a,e,t){return a=a!==null?a.childLanes&~t:0,e&&(a|=_e),a}function u2(a,e,t){var l=e.pendingProps,u=!1,h=(e.flags&128)!==0,y;if((y=h)||(y=a!==null&&a.memoizedState===null?!1:(se.current&2)!==0),y&&(u=!0,e.flags&=-129),y=(e.flags&32)!==0,e.flags&=-33,a===null){if(Ua){if(u?vn(e):An(),(a=Za)?(a=p7(a,lt),a=a!==null&&a.data!=="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:hn!==null?{id:St,overflow:wt}:null,retryLane:536870912,hydrationErrors:null},t=Ld(a),t.return=e,e.child=t,Me=e,Za=null)):a=null,a===null)throw fn(e);return Bc(a)?e.lanes=32:e.lanes=536870912,null}var j=l.children;return l=l.fallback,u?(An(),u=e.mode,j=As({mode:"hidden",children:j},u),l=In(l,u,t,null),j.return=e,l.return=e,j.sibling=l,e.child=j,l=e.child,l.memoizedState=_o(t),l.childLanes=Wo(a,y,t),e.memoizedState=Vo,Wi(null,l)):(vn(e),Zo(e,j))}var x=a.memoizedState;if(x!==null&&(j=x.dehydrated,j!==null)){if(h)e.flags&256?(vn(e),e.flags&=-257,e=Xo(a,e,t)):e.memoizedState!==null?(An(),e.child=a.child,e.flags|=128,e=null):(An(),j=l.fallback,u=e.mode,l=As({mode:"visible",children:l.children},u),j=In(j,u,t,null),j.flags|=2,l.return=e,j.return=e,l.sibling=j,e.child=l,il(e,a.child,null,t),l=e.child,l.memoizedState=_o(t),l.childLanes=Wo(a,y,t),e.memoizedState=Vo,e=Wi(null,l));else if(vn(e),Bc(j)){if(y=j.nextSibling&&j.nextSibling.dataset,y)var P=y.dgst;y=P,l=Error(s(419)),l.stack="",l.digest=y,Ui({value:l,source:null,stack:null}),e=Xo(a,e,t)}else if(de||Rl(a,e,t,!1),y=(t&a.childLanes)!==0,de||y){if(y=_a,y!==null&&(l=Wh(y,t),l!==0&&l!==x.retryLane))throw x.retryLane=l,Fn(a,l),Ge(y,a,l),Jo;Tc(j)||Cs(),e=Xo(a,e,t)}else Tc(j)?(e.flags|=192,e.child=a.child,e=null):(a=x.treeContext,Za=rt(j.nextSibling),Me=e,Ua=!0,dn=null,lt=!1,a!==null&&Jd(e,a),e=Zo(e,l.children),e.flags|=4096);return e}return u?(An(),j=l.fallback,u=e.mode,x=a.child,P=x.sibling,l=Qt(x,{mode:"hidden",children:l.children}),l.subtreeFlags=x.subtreeFlags&65011712,P!==null?j=Qt(P,j):(j=In(j,u,t,null),j.flags|=2),j.return=e,l.return=e,l.sibling=j,e.child=l,Wi(null,l),l=e.child,j=a.child.memoizedState,j===null?j=_o(t):(u=j.cachePool,u!==null?(x=ce._currentValue,u=u.parent!==x?{parent:x,pool:x}:u):u=Xd(),j={baseLanes:j.baseLanes|t,cachePool:u}),l.memoizedState=j,l.childLanes=Wo(a,y,t),e.memoizedState=Vo,Wi(a.child,l)):(vn(e),t=a.child,a=t.sibling,t=Qt(t,{mode:"visible",children:l.children}),t.return=e,t.sibling=null,a!==null&&(y=e.deletions,y===null?(e.deletions=[a],e.flags|=16):y.push(a)),e.child=t,e.memoizedState=null,t)}function Zo(a,e){return e=As({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function As(a,e){return a=Ye(22,a,null,e),a.lanes=0,a}function Xo(a,e,t){return il(e,a.child,null,t),a=Zo(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function o2(a,e,t){a.lanes|=e;var l=a.alternate;l!==null&&(l.lanes|=e),co(a.return,e,t)}function Fo(a,e,t,l,u,h){var y=a.memoizedState;y===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:u,treeForkCount:h}:(y.isBackwards=e,y.rendering=null,y.renderingStartTime=0,y.last=l,y.tail=t,y.tailMode=u,y.treeForkCount=h)}function c2(a,e,t){var l=e.pendingProps,u=l.revealOrder,h=l.tail;l=l.children;var y=se.current,j=(y&2)!==0;if(j?(y=y&1|2,e.flags|=128):y&=1,aa(se,y),we(a,e,l,t),l=Ua?Pi:0,!j&&a!==null&&(a.flags&128)!==0)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&o2(a,t,e);else if(a.tag===19)o2(a,t,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(u){case"forwards":for(t=e.child,u=null;t!==null;)a=t.alternate,a!==null&&ss(a)===null&&(u=t),t=t.sibling;t=u,t===null?(u=e.child,e.child=null):(u=t.sibling,t.sibling=null),Fo(e,!1,u,t,h,l);break;case"backwards":case"unstable_legacy-backwards":for(t=null,u=e.child,e.child=null;u!==null;){if(a=u.alternate,a!==null&&ss(a)===null){e.child=u;break}a=u.sibling,u.sibling=t,t=u,u=a}Fo(e,!0,t,null,h,l);break;case"together":Fo(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function Wt(a,e,t){if(a!==null&&(e.dependencies=a.dependencies),Mn|=e.lanes,(t&e.childLanes)===0)if(a!==null){if(Rl(a,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(s(153));if(e.child!==null){for(a=e.child,t=Qt(a,a.pendingProps),e.child=t,t.return=e;a.sibling!==null;)a=a.sibling,t=t.sibling=Qt(a,a.pendingProps),t.return=e;t.sibling=null}return e.child}function Io(a,e){return(a.lanes&e)!==0?!0:(a=a.dependencies,!!(a!==null&&$r(a)))}function s8(a,e,t){switch(e.tag){case 3:ya(e,e.stateNode.containerInfo),mn(e,ce,a.memoizedState.cache),$n();break;case 27:case 5:le(e);break;case 4:ya(e,e.stateNode.containerInfo);break;case 10:mn(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,So(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(vn(e),e.flags|=128,null):(t&e.child.childLanes)!==0?u2(a,e,t):(vn(e),a=Wt(a,e,t),a!==null?a.sibling:null);vn(e);break;case 19:var u=(a.flags&128)!==0;if(l=(t&e.childLanes)!==0,l||(Rl(a,e,t,!1),l=(t&e.childLanes)!==0),u){if(l)return c2(a,e,t);e.flags|=128}if(u=e.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),aa(se,se.current),l)break;return null;case 22:return e.lanes=0,t2(a,e,t,e.pendingProps);case 24:mn(e,ce,a.memoizedState.cache)}return Wt(a,e,t)}function h2(a,e,t){if(a!==null)if(a.memoizedProps!==e.pendingProps)de=!0;else{if(!Io(a,t)&&(e.flags&128)===0)return de=!1,s8(a,e,t);de=(a.flags&131072)!==0}else de=!1,Ua&&(e.flags&1048576)!==0&&Yd(e,Pi,e.index);switch(e.lanes=0,e.tag){case 16:a:{var l=e.pendingProps;if(a=nl(e.elementType),e.type=a,typeof a=="function")to(a)?(l=sl(a,l),e.tag=1,e=r2(null,e,a,l,t)):(e.tag=0,e=qo(null,e,a,l,t));else{if(a!=null){var u=a.$$typeof;if(u===W){e.tag=11,e=$1(null,e,a,l,t);break a}else if(u===_){e.tag=14,e=a2(null,e,a,l,t);break a}}throw e=ja(a)||a,Error(s(306,e,""))}}return e;case 0:return qo(a,e,e.type,e.pendingProps,t);case 1:return l=e.type,u=sl(l,e.pendingProps),r2(a,e,l,u,t);case 3:a:{if(ya(e,e.stateNode.containerInfo),a===null)throw Error(s(387));l=e.pendingProps;var h=e.memoizedState;u=h.element,vo(a,e),Yi(e,l,null,t);var y=e.memoizedState;if(l=y.cache,mn(e,ce,l),l!==h.cache&&ho(e,[ce],t,!0),Qi(),l=y.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:y.cache},e.updateQueue.baseState=h,e.memoizedState=h,e.flags&256){e=s2(a,e,l,t);break a}else if(l!==u){u=et(Error(s(424)),e),Ui(u),e=s2(a,e,l,t);break a}else for(a=e.stateNode.containerInfo,a.nodeType===9?a=a.body:a=a.nodeName==="HTML"?a.ownerDocument.body:a,Za=rt(a.firstChild),Me=e,Ua=!0,dn=null,lt=!0,t=t1(e,null,l,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if($n(),l===u){e=Wt(a,e,t);break a}we(a,e,l,t)}e=e.child}return e;case 26:return vs(a,e),a===null?(t=M7(e.type,null,e.pendingProps,null))?e.memoizedState=t:Ua||(t=e.type,a=e.pendingProps,l=Ps(ua.current).createElement(t),l[je]=e,l[Ee]=a,ke(l,t,a),ye(l),e.stateNode=l):e.memoizedState=M7(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return le(e),a===null&&Ua&&(l=e.stateNode=A7(e.type,e.pendingProps,ua.current),Me=e,lt=!0,u=Za,Nn(e.type)?(zc=u,Za=rt(l.firstChild)):Za=u),we(a,e,e.pendingProps.children,t),vs(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&Ua&&((u=l=Za)&&(l=R8(l,e.type,e.pendingProps,lt),l!==null?(e.stateNode=l,Me=e,Za=rt(l.firstChild),lt=!1,u=!0):u=!1),u||fn(e)),le(e),u=e.type,h=e.pendingProps,y=a!==null?a.memoizedProps:null,l=h.children,xc(u,h)?l=null:y!==null&&xc(u,y)&&(e.flags|=32),e.memoizedState!==null&&(u=ko(a,e,Im,null,null,t),or._currentValue=u),vs(a,e),we(a,e,l,t),e.child;case 6:return a===null&&Ua&&((a=t=Za)&&(t=O8(t,e.pendingProps,lt),t!==null?(e.stateNode=t,Me=e,Za=null,a=!0):a=!1),a||fn(e)),null;case 13:return u2(a,e,t);case 4:return ya(e,e.stateNode.containerInfo),l=e.pendingProps,a===null?e.child=il(e,null,l,t):we(a,e,l,t),e.child;case 11:return $1(a,e,e.type,e.pendingProps,t);case 7:return we(a,e,e.pendingProps,t),e.child;case 8:return we(a,e,e.pendingProps.children,t),e.child;case 12:return we(a,e,e.pendingProps.children,t),e.child;case 10:return l=e.pendingProps,mn(e,e.type,l.value),we(a,e,l.children,t),e.child;case 9:return u=e.type._context,l=e.pendingProps.children,el(e),u=Se(u),l=l(u),e.flags|=1,we(a,e,l,t),e.child;case 14:return a2(a,e,e.type,e.pendingProps,t);case 15:return e2(a,e,e.type,e.pendingProps,t);case 19:return c2(a,e,t);case 31:return r8(a,e,t);case 22:return t2(a,e,t,e.pendingProps);case 24:return el(e),l=Se(ce),a===null?(u=go(),u===null&&(u=_a,h=fo(),u.pooledCache=h,h.refCount++,h!==null&&(u.pooledCacheLanes|=t),u=h),e.memoizedState={parent:l,cache:u},yo(e),mn(e,ce,u)):((a.lanes&t)!==0&&(vo(a,e),Yi(e,null,null,t),Qi()),u=a.memoizedState,h=e.memoizedState,u.parent!==l?(u={parent:l,cache:l},e.memoizedState=u,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=u),mn(e,ce,l)):(l=h.cache,mn(e,ce,l),l!==u.cache&&ho(e,[ce],t,!0))),we(a,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function Zt(a){a.flags|=4}function $o(a,e,t,l,u){if((e=(a.mode&32)!==0)&&(e=!1),e){if(a.flags|=16777216,(u&335544128)===u)if(a.stateNode.complete)a.flags|=8192;else if(O2())a.flags|=8192;else throw ll=ns,po}else a.flags&=-16777217}function d2(a,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!N7(e))if(O2())a.flags|=8192;else throw ll=ns,po}function bs(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?qh():536870912,a.lanes|=e,Zl|=e)}function Zi(a,e){if(!Ua)switch(a.tailMode){case"hidden":e=a.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?a.tail=null:t.sibling=null;break;case"collapsed":t=a.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:l.sibling=null}}function Xa(a){var e=a.alternate!==null&&a.alternate.child===a.child,t=0,l=0;if(e)for(var u=a.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags&65011712,l|=u.flags&65011712,u.return=a,u=u.sibling;else for(u=a.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=a,u=u.sibling;return a.subtreeFlags|=l,a.childLanes=t,e}function u8(a,e,t){var l=e.pendingProps;switch(ro(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Xa(e),null;case 1:return Xa(e),null;case 3:return t=e.stateNode,l=null,a!==null&&(l=a.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),qt(ce),Ma(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(a===null||a.child===null)&&(Ul(e)?Zt(e):a===null||a.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,uo())),Xa(e),null;case 26:var u=e.type,h=e.memoizedState;return a===null?(Zt(e),h!==null?(Xa(e),d2(e,h)):(Xa(e),$o(e,u,null,l,t))):h?h!==a.memoizedState?(Zt(e),Xa(e),d2(e,h)):(Xa(e),e.flags&=-16777217):(a=a.memoizedProps,a!==l&&Zt(e),Xa(e),$o(e,u,a,l,t)),null;case 27:if(He(e),t=ua.current,u=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==l&&Zt(e);else{if(!l){if(e.stateNode===null)throw Error(s(166));return Xa(e),null}a=na.current,Ul(e)?qd(e):(a=A7(u,l,t),e.stateNode=a,Zt(e))}return Xa(e),null;case 5:if(He(e),u=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==l&&Zt(e);else{if(!l){if(e.stateNode===null)throw Error(s(166));return Xa(e),null}if(h=na.current,Ul(e))qd(e);else{var y=Ps(ua.current);switch(h){case 1:h=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:h=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":h=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":h=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":h=y.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof l.is=="string"?y.createElement("select",{is:l.is}):y.createElement("select"),l.multiple?h.multiple=!0:l.size&&(h.size=l.size);break;default:h=typeof l.is=="string"?y.createElement(u,{is:l.is}):y.createElement(u)}}h[je]=e,h[Ee]=l;a:for(y=e.child;y!==null;){if(y.tag===5||y.tag===6)h.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===e)break a;for(;y.sibling===null;){if(y.return===null||y.return===e)break a;y=y.return}y.sibling.return=y.return,y=y.sibling}e.stateNode=h;a:switch(ke(h,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break a;case"img":l=!0;break a;default:l=!1}l&&Zt(e)}}return Xa(e),$o(e,e.type,a===null?null:a.memoizedProps,e.pendingProps,t),null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==l&&Zt(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(s(166));if(a=ua.current,Ul(e)){if(a=e.stateNode,t=e.memoizedProps,l=null,u=Me,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}a[je]=e,a=!!(a.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||u7(a.nodeValue,t)),a||fn(e,!0)}else a=Ps(a).createTextNode(l),a[je]=e,e.stateNode=a}return Xa(e),null;case 31:if(t=e.memoizedState,a===null||a.memoizedState!==null){if(l=Ul(e),t!==null){if(a===null){if(!l)throw Error(s(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(557));a[je]=e}else $n(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Xa(e),a=!1}else t=uo(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=t),a=!0;if(!a)return e.flags&256?(qe(e),e):(qe(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Xa(e),null;case 13:if(l=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(u=Ul(e),l!==null&&l.dehydrated!==null){if(a===null){if(!u)throw Error(s(318));if(u=e.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[je]=e}else $n(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Xa(e),u=!1}else u=uo(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=u),u=!0;if(!u)return e.flags&256?(qe(e),e):(qe(e),null)}return qe(e),(e.flags&128)!==0?(e.lanes=t,e):(t=l!==null,a=a!==null&&a.memoizedState!==null,t&&(l=e.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),h=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(h=l.memoizedState.cachePool.pool),h!==u&&(l.flags|=2048)),t!==a&&t&&(e.child.flags|=8192),bs(e,e.updateQueue),Xa(e),null);case 4:return Ma(),a===null&&jc(e.stateNode.containerInfo),Xa(e),null;case 10:return qt(e.type),Xa(e),null;case 19:if(Q(se),l=e.memoizedState,l===null)return Xa(e),null;if(u=(e.flags&128)!==0,h=l.rendering,h===null)if(u)Zi(l,!1);else{if(ne!==0||a!==null&&(a.flags&128)!==0)for(a=e.child;a!==null;){if(h=ss(a),h!==null){for(e.flags|=128,Zi(l,!1),a=h.updateQueue,e.updateQueue=a,bs(e,a),e.subtreeFlags=0,a=t,t=e.child;t!==null;)Hd(t,a),t=t.sibling;return aa(se,se.current&1|2),Ua&&Yt(e,l.treeForkCount),e.child}a=a.sibling}l.tail!==null&&ie()>ks&&(e.flags|=128,u=!0,Zi(l,!1),e.lanes=4194304)}else{if(!u)if(a=ss(h),a!==null){if(e.flags|=128,u=!0,a=a.updateQueue,e.updateQueue=a,bs(e,a),Zi(l,!0),l.tail===null&&l.tailMode==="hidden"&&!h.alternate&&!Ua)return Xa(e),null}else 2*ie()-l.renderingStartTime>ks&&t!==536870912&&(e.flags|=128,u=!0,Zi(l,!1),e.lanes=4194304);l.isBackwards?(h.sibling=e.child,e.child=h):(a=l.last,a!==null?a.sibling=h:e.child=h,l.last=h)}return l.tail!==null?(a=l.tail,l.rendering=a,l.tail=a.sibling,l.renderingStartTime=ie(),a.sibling=null,t=se.current,aa(se,u?t&1|2:t&1),Ua&&Yt(e,l.treeForkCount),a):(Xa(e),null);case 22:case 23:return qe(e),Mo(),l=e.memoizedState!==null,a!==null?a.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(t&536870912)!==0&&(e.flags&128)===0&&(Xa(e),e.subtreeFlags&6&&(e.flags|=8192)):Xa(e),t=e.updateQueue,t!==null&&bs(e,t.retryQueue),t=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==t&&(e.flags|=2048),a!==null&&Q(tl),null;case 24:return t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),qt(ce),Xa(e),null;case 25:return null;case 30:return null}throw Error(s(156,e.tag))}function o8(a,e){switch(ro(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return qt(ce),Ma(),a=e.flags,(a&65536)!==0&&(a&128)===0?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return He(e),null;case 31:if(e.memoizedState!==null){if(qe(e),e.alternate===null)throw Error(s(340));$n()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 13:if(qe(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(s(340));$n()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return Q(se),null;case 4:return Ma(),null;case 10:return qt(e.type),null;case 22:case 23:return qe(e),Mo(),a!==null&&Q(tl),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return qt(ce),null;case 25:return null;default:return null}}function f2(a,e){switch(ro(e),e.tag){case 3:qt(ce),Ma();break;case 26:case 27:case 5:He(e);break;case 4:Ma();break;case 31:e.memoizedState!==null&&qe(e);break;case 13:qe(e);break;case 19:Q(se);break;case 10:qt(e.type);break;case 22:case 23:qe(e),Mo(),a!==null&&Q(tl);break;case 24:qt(ce)}}function Xi(a,e){try{var t=e.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var u=l.next;t=u;do{if((t.tag&a)===a){l=void 0;var h=t.create,y=t.inst;l=h(),y.destroy=l}t=t.next}while(t!==u)}}catch(j){Ya(e,e.return,j)}}function bn(a,e,t){try{var l=e.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var h=u.next;l=h;do{if((l.tag&a)===a){var y=l.inst,j=y.destroy;if(j!==void 0){y.destroy=void 0,u=e;var x=t,P=j;try{P()}catch(Y){Ya(u,x,Y)}}}l=l.next}while(l!==h)}}catch(Y){Ya(e,e.return,Y)}}function m2(a){var e=a.updateQueue;if(e!==null){var t=a.stateNode;try{l1(e,t)}catch(l){Ya(a,a.return,l)}}}function g2(a,e,t){t.props=sl(a.type,a.memoizedProps),t.state=a.memoizedState;try{t.componentWillUnmount()}catch(l){Ya(a,e,l)}}function Fi(a,e){try{var t=a.ref;if(t!==null){switch(a.tag){case 26:case 27:case 5:var l=a.stateNode;break;case 30:l=a.stateNode;break;default:l=a.stateNode}typeof t=="function"?a.refCleanup=t(l):t.current=l}}catch(u){Ya(a,e,u)}}function kt(a,e){var t=a.ref,l=a.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(u){Ya(a,e,u)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(u){Ya(a,e,u)}else t.current=null}function p2(a){var e=a.type,t=a.memoizedProps,l=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break a;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(u){Ya(a,a.return,u)}}function ac(a,e,t){try{var l=a.stateNode;z8(l,a.type,t,e),l[Ee]=e}catch(u){Ya(a,a.return,u)}}function y2(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&Nn(a.type)||a.tag===4}function ec(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||y2(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&Nn(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function tc(a,e,t){var l=a.tag;if(l===5||l===6)a=a.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(a,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(a),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ht));else if(l!==4&&(l===27&&Nn(a.type)&&(t=a.stateNode,e=null),a=a.child,a!==null))for(tc(a,e,t),a=a.sibling;a!==null;)tc(a,e,t),a=a.sibling}function js(a,e,t){var l=a.tag;if(l===5||l===6)a=a.stateNode,e?t.insertBefore(a,e):t.appendChild(a);else if(l!==4&&(l===27&&Nn(a.type)&&(t=a.stateNode),a=a.child,a!==null))for(js(a,e,t),a=a.sibling;a!==null;)js(a,e,t),a=a.sibling}function v2(a){var e=a.stateNode,t=a.memoizedProps;try{for(var l=a.type,u=e.attributes;u.length;)e.removeAttributeNode(u[0]);ke(e,l,t),e[je]=a,e[Ee]=t}catch(h){Ya(a,a.return,h)}}var Xt=!1,fe=!1,nc=!1,A2=typeof WeakSet=="function"?WeakSet:Set,ve=null;function c8(a,e){if(a=a.containerInfo,wc=Qs,a=zd(a),Zu(a)){if("selectionStart"in a)var t={start:a.selectionStart,end:a.selectionEnd};else a:{t=(t=a.ownerDocument)&&t.defaultView||window;var l=t.getSelection&&t.getSelection();if(l&&l.rangeCount!==0){t=l.anchorNode;var u=l.anchorOffset,h=l.focusNode;l=l.focusOffset;try{t.nodeType,h.nodeType}catch{t=null;break a}var y=0,j=-1,x=-1,P=0,Y=0,V=a,U=null;e:for(;;){for(var L;V!==t||u!==0&&V.nodeType!==3||(j=y+u),V!==h||l!==0&&V.nodeType!==3||(x=y+l),V.nodeType===3&&(y+=V.nodeValue.length),(L=V.firstChild)!==null;)U=V,V=L;for(;;){if(V===a)break e;if(U===t&&++P===u&&(j=y),U===h&&++Y===l&&(x=y),(L=V.nextSibling)!==null)break;V=U,U=V.parentNode}V=L}t=j===-1||x===-1?null:{start:j,end:x}}else t=null}t=t||{start:0,end:0}}else t=null;for(kc={focusedElem:a,selectionRange:t},Qs=!1,ve=e;ve!==null;)if(e=ve,a=e.child,(e.subtreeFlags&1028)!==0&&a!==null)a.return=e,ve=a;else for(;ve!==null;){switch(e=ve,h=e.alternate,a=e.flags,e.tag){case 0:if((a&4)!==0&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(t=0;t<a.length;t++)u=a[t],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((a&1024)!==0&&h!==null){a=void 0,t=e,u=h.memoizedProps,h=h.memoizedState,l=t.stateNode;try{var la=sl(t.type,u);a=l.getSnapshotBeforeUpdate(la,h),l.__reactInternalSnapshotBeforeUpdate=a}catch(pa){Ya(t,t.return,pa)}}break;case 3:if((a&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)Cc(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Cc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(s(163))}if(a=e.sibling,a!==null){a.return=e.return,ve=a;break}ve=e.return}}function b2(a,e,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:It(a,t),l&4&&Xi(5,t);break;case 1:if(It(a,t),l&4)if(a=t.stateNode,e===null)try{a.componentDidMount()}catch(y){Ya(t,t.return,y)}else{var u=sl(t.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(u,e,a.__reactInternalSnapshotBeforeUpdate)}catch(y){Ya(t,t.return,y)}}l&64&&m2(t),l&512&&Fi(t,t.return);break;case 3:if(It(a,t),l&64&&(a=t.updateQueue,a!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{l1(a,e)}catch(y){Ya(t,t.return,y)}}break;case 27:e===null&&l&4&&v2(t);case 26:case 5:It(a,t),e===null&&l&4&&p2(t),l&512&&Fi(t,t.return);break;case 12:It(a,t);break;case 31:It(a,t),l&4&&S2(a,t);break;case 13:It(a,t),l&4&&w2(a,t),l&64&&(a=t.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(t=A8.bind(null,t),G8(a,t))));break;case 22:if(l=t.memoizedState!==null||Xt,!l){e=e!==null&&e.memoizedState!==null||fe,u=Xt;var h=fe;Xt=l,(fe=e)&&!h?$t(a,t,(t.subtreeFlags&8772)!==0):It(a,t),Xt=u,fe=h}break;case 30:break;default:It(a,t)}}function j2(a){var e=a.alternate;e!==null&&(a.alternate=null,j2(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&Du(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var ae=null,Pe=!1;function Ft(a,e,t){for(t=t.child;t!==null;)M2(a,e,t),t=t.sibling}function M2(a,e,t){if(Na&&typeof Na.onCommitFiberUnmount=="function")try{Na.onCommitFiberUnmount(ga,t)}catch{}switch(t.tag){case 26:fe||kt(t,e),Ft(a,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:fe||kt(t,e);var l=ae,u=Pe;Nn(t.type)&&(ae=t.stateNode,Pe=!1),Ft(a,e,t),rr(t.stateNode),ae=l,Pe=u;break;case 5:fe||kt(t,e);case 6:if(l=ae,u=Pe,ae=null,Ft(a,e,t),ae=l,Pe=u,ae!==null)if(Pe)try{(ae.nodeType===9?ae.body:ae.nodeName==="HTML"?ae.ownerDocument.body:ae).removeChild(t.stateNode)}catch(h){Ya(t,e,h)}else try{ae.removeChild(t.stateNode)}catch(h){Ya(t,e,h)}break;case 18:ae!==null&&(Pe?(a=ae,m7(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.stateNode),ni(a)):m7(ae,t.stateNode));break;case 4:l=ae,u=Pe,ae=t.stateNode.containerInfo,Pe=!0,Ft(a,e,t),ae=l,Pe=u;break;case 0:case 11:case 14:case 15:bn(2,t,e),fe||bn(4,t,e),Ft(a,e,t);break;case 1:fe||(kt(t,e),l=t.stateNode,typeof l.componentWillUnmount=="function"&&g2(t,e,l)),Ft(a,e,t);break;case 21:Ft(a,e,t);break;case 22:fe=(l=fe)||t.memoizedState!==null,Ft(a,e,t),fe=l;break;default:Ft(a,e,t)}}function S2(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null))){a=a.dehydrated;try{ni(a)}catch(t){Ya(e,e.return,t)}}}function w2(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{ni(a)}catch(t){Ya(e,e.return,t)}}function h8(a){switch(a.tag){case 31:case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new A2),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new A2),e;default:throw Error(s(435,a.tag))}}function Ms(a,e){var t=h8(a);e.forEach(function(l){if(!t.has(l)){t.add(l);var u=b8.bind(null,a,l);l.then(u,u)}})}function Ue(a,e){var t=e.deletions;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l],h=a,y=e,j=y;a:for(;j!==null;){switch(j.tag){case 27:if(Nn(j.type)){ae=j.stateNode,Pe=!1;break a}break;case 5:ae=j.stateNode,Pe=!1;break a;case 3:case 4:ae=j.stateNode.containerInfo,Pe=!0;break a}j=j.return}if(ae===null)throw Error(s(160));M2(h,y,u),ae=null,Pe=!1,h=u.alternate,h!==null&&(h.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)k2(e,a),e=e.sibling}var pt=null;function k2(a,e){var t=a.alternate,l=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Ue(e,a),Re(a),l&4&&(bn(3,a,a.return),Xi(3,a),bn(5,a,a.return));break;case 1:Ue(e,a),Re(a),l&512&&(fe||t===null||kt(t,t.return)),l&64&&Xt&&(a=a.updateQueue,a!==null&&(l=a.callbacks,l!==null&&(t=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=t===null?l:t.concat(l))));break;case 26:var u=pt;if(Ue(e,a),Re(a),l&512&&(fe||t===null||kt(t,t.return)),l&4){var h=t!==null?t.memoizedState:null;if(l=a.memoizedState,t===null)if(l===null)if(a.stateNode===null){a:{l=a.type,t=a.memoizedProps,u=u.ownerDocument||u;e:switch(l){case"title":h=u.getElementsByTagName("title")[0],(!h||h[wi]||h[je]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=u.createElement(l),u.head.insertBefore(h,u.querySelector("head > title"))),ke(h,l,t),h[je]=a,ye(h),l=h;break a;case"link":var y=k7("link","href",u).get(l+(t.href||""));if(y){for(var j=0;j<y.length;j++)if(h=y[j],h.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&h.getAttribute("rel")===(t.rel==null?null:t.rel)&&h.getAttribute("title")===(t.title==null?null:t.title)&&h.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){y.splice(j,1);break e}}h=u.createElement(l),ke(h,l,t),u.head.appendChild(h);break;case"meta":if(y=k7("meta","content",u).get(l+(t.content||""))){for(j=0;j<y.length;j++)if(h=y[j],h.getAttribute("content")===(t.content==null?null:""+t.content)&&h.getAttribute("name")===(t.name==null?null:t.name)&&h.getAttribute("property")===(t.property==null?null:t.property)&&h.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&h.getAttribute("charset")===(t.charSet==null?null:t.charSet)){y.splice(j,1);break e}}h=u.createElement(l),ke(h,l,t),u.head.appendChild(h);break;default:throw Error(s(468,l))}h[je]=a,ye(h),l=h}a.stateNode=l}else x7(u,a.type,a.stateNode);else a.stateNode=w7(u,l,a.memoizedProps);else h!==l?(h===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):h.count--,l===null?x7(u,a.type,a.stateNode):w7(u,l,a.memoizedProps)):l===null&&a.stateNode!==null&&ac(a,a.memoizedProps,t.memoizedProps)}break;case 27:Ue(e,a),Re(a),l&512&&(fe||t===null||kt(t,t.return)),t!==null&&l&4&&ac(a,a.memoizedProps,t.memoizedProps);break;case 5:if(Ue(e,a),Re(a),l&512&&(fe||t===null||kt(t,t.return)),a.flags&32){u=a.stateNode;try{xl(u,"")}catch(la){Ya(a,a.return,la)}}l&4&&a.stateNode!=null&&(u=a.memoizedProps,ac(a,u,t!==null?t.memoizedProps:u)),l&1024&&(nc=!0);break;case 6:if(Ue(e,a),Re(a),l&4){if(a.stateNode===null)throw Error(s(162));l=a.memoizedProps,t=a.stateNode;try{t.nodeValue=l}catch(la){Ya(a,a.return,la)}}break;case 3:if(Os=null,u=pt,pt=Us(e.containerInfo),Ue(e,a),pt=u,Re(a),l&4&&t!==null&&t.memoizedState.isDehydrated)try{ni(e.containerInfo)}catch(la){Ya(a,a.return,la)}nc&&(nc=!1,x2(a));break;case 4:l=pt,pt=Us(a.stateNode.containerInfo),Ue(e,a),Re(a),pt=l;break;case 12:Ue(e,a),Re(a);break;case 31:Ue(e,a),Re(a),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,Ms(a,l)));break;case 13:Ue(e,a),Re(a),a.child.flags&8192&&a.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(ws=ie()),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,Ms(a,l)));break;case 22:u=a.memoizedState!==null;var x=t!==null&&t.memoizedState!==null,P=Xt,Y=fe;if(Xt=P||u,fe=Y||x,Ue(e,a),fe=Y,Xt=P,Re(a),l&8192)a:for(e=a.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,u&&(t===null||x||Xt||fe||ul(a)),t=null,e=a;;){if(e.tag===5||e.tag===26){if(t===null){x=t=e;try{if(h=x.stateNode,u)y=h.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{j=x.stateNode;var V=x.memoizedProps.style,U=V!=null&&V.hasOwnProperty("display")?V.display:null;j.style.display=U==null||typeof U=="boolean"?"":(""+U).trim()}}catch(la){Ya(x,x.return,la)}}}else if(e.tag===6){if(t===null){x=e;try{x.stateNode.nodeValue=u?"":x.memoizedProps}catch(la){Ya(x,x.return,la)}}}else if(e.tag===18){if(t===null){x=e;try{var L=x.stateNode;u?g7(L,!0):g7(x.stateNode,!1)}catch(la){Ya(x,x.return,la)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=a.updateQueue,l!==null&&(t=l.retryQueue,t!==null&&(l.retryQueue=null,Ms(a,t))));break;case 19:Ue(e,a),Re(a),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,Ms(a,l)));break;case 30:break;case 21:break;default:Ue(e,a),Re(a)}}function Re(a){var e=a.flags;if(e&2){try{for(var t,l=a.return;l!==null;){if(y2(l)){t=l;break}l=l.return}if(t==null)throw Error(s(160));switch(t.tag){case 27:var u=t.stateNode,h=ec(a);js(a,h,u);break;case 5:var y=t.stateNode;t.flags&32&&(xl(y,""),t.flags&=-33);var j=ec(a);js(a,j,y);break;case 3:case 4:var x=t.stateNode.containerInfo,P=ec(a);tc(a,P,x);break;default:throw Error(s(161))}}catch(Y){Ya(a,a.return,Y)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function x2(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;x2(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function It(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)b2(a,e.alternate,e),e=e.sibling}function ul(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:bn(4,e,e.return),ul(e);break;case 1:kt(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&g2(e,e.return,t),ul(e);break;case 27:rr(e.stateNode);case 26:case 5:kt(e,e.return),ul(e);break;case 22:e.memoizedState===null&&ul(e);break;case 30:ul(e);break;default:ul(e)}a=a.sibling}}function $t(a,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,u=a,h=e,y=h.flags;switch(h.tag){case 0:case 11:case 15:$t(u,h,t),Xi(4,h);break;case 1:if($t(u,h,t),l=h,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(P){Ya(l,l.return,P)}if(l=h,u=l.updateQueue,u!==null){var j=l.stateNode;try{var x=u.shared.hiddenCallbacks;if(x!==null)for(u.shared.hiddenCallbacks=null,u=0;u<x.length;u++)n1(x[u],j)}catch(P){Ya(l,l.return,P)}}t&&y&64&&m2(h),Fi(h,h.return);break;case 27:v2(h);case 26:case 5:$t(u,h,t),t&&l===null&&y&4&&p2(h),Fi(h,h.return);break;case 12:$t(u,h,t);break;case 31:$t(u,h,t),t&&y&4&&S2(u,h);break;case 13:$t(u,h,t),t&&y&4&&w2(u,h);break;case 22:h.memoizedState===null&&$t(u,h,t),Fi(h,h.return);break;case 30:break;default:$t(u,h,t)}e=e.sibling}}function lc(a,e){var t=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(a!=null&&a.refCount++,t!=null&&Ri(t))}function ic(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&Ri(a))}function yt(a,e,t,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)N2(a,e,t,l),e=e.sibling}function N2(a,e,t,l){var u=e.flags;switch(e.tag){case 0:case 11:case 15:yt(a,e,t,l),u&2048&&Xi(9,e);break;case 1:yt(a,e,t,l);break;case 3:yt(a,e,t,l),u&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&Ri(a)));break;case 12:if(u&2048){yt(a,e,t,l),a=e.stateNode;try{var h=e.memoizedProps,y=h.id,j=h.onPostCommit;typeof j=="function"&&j(y,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(x){Ya(e,e.return,x)}}else yt(a,e,t,l);break;case 31:yt(a,e,t,l);break;case 13:yt(a,e,t,l);break;case 23:break;case 22:h=e.stateNode,y=e.alternate,e.memoizedState!==null?h._visibility&2?yt(a,e,t,l):Ii(a,e):h._visibility&2?yt(a,e,t,l):(h._visibility|=2,Vl(a,e,t,l,(e.subtreeFlags&10256)!==0||!1)),u&2048&&lc(y,e);break;case 24:yt(a,e,t,l),u&2048&&ic(e.alternate,e);break;default:yt(a,e,t,l)}}function Vl(a,e,t,l,u){for(u=u&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var h=a,y=e,j=t,x=l,P=y.flags;switch(y.tag){case 0:case 11:case 15:Vl(h,y,j,x,u),Xi(8,y);break;case 23:break;case 22:var Y=y.stateNode;y.memoizedState!==null?Y._visibility&2?Vl(h,y,j,x,u):Ii(h,y):(Y._visibility|=2,Vl(h,y,j,x,u)),u&&P&2048&&lc(y.alternate,y);break;case 24:Vl(h,y,j,x,u),u&&P&2048&&ic(y.alternate,y);break;default:Vl(h,y,j,x,u)}e=e.sibling}}function Ii(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=a,l=e,u=l.flags;switch(l.tag){case 22:Ii(t,l),u&2048&&lc(l.alternate,l);break;case 24:Ii(t,l),u&2048&&ic(l.alternate,l);break;default:Ii(t,l)}e=e.sibling}}var $i=8192;function _l(a,e,t){if(a.subtreeFlags&$i)for(a=a.child;a!==null;)C2(a,e,t),a=a.sibling}function C2(a,e,t){switch(a.tag){case 26:_l(a,e,t),a.flags&$i&&a.memoizedState!==null&&F8(t,pt,a.memoizedState,a.memoizedProps);break;case 5:_l(a,e,t);break;case 3:case 4:var l=pt;pt=Us(a.stateNode.containerInfo),_l(a,e,t),pt=l;break;case 22:a.memoizedState===null&&(l=a.alternate,l!==null&&l.memoizedState!==null?(l=$i,$i=16777216,_l(a,e,t),$i=l):_l(a,e,t));break;default:_l(a,e,t)}}function T2(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function ar(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];ve=l,z2(l,a)}T2(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)B2(a),a=a.sibling}function B2(a){switch(a.tag){case 0:case 11:case 15:ar(a),a.flags&2048&&bn(9,a,a.return);break;case 3:ar(a);break;case 12:ar(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,Ss(a)):ar(a);break;default:ar(a)}}function Ss(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];ve=l,z2(l,a)}T2(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:bn(8,e,e.return),Ss(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,Ss(e));break;default:Ss(e)}a=a.sibling}}function z2(a,e){for(;ve!==null;){var t=ve;switch(t.tag){case 0:case 11:case 15:bn(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Ri(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,ve=l;else a:for(t=a;ve!==null;){l=ve;var u=l.sibling,h=l.return;if(j2(l),l===t){ve=null;break a}if(u!==null){u.return=h,ve=u;break a}ve=h}}}var d8={getCacheForType:function(a){var e=Se(ce),t=e.data.get(a);return t===void 0&&(t=a(),e.data.set(a,t)),t},cacheSignal:function(){return Se(ce).controller.signal}},f8=typeof WeakMap=="function"?WeakMap:Map,Ha=0,_a=null,za=null,Ea=0,Qa=0,Ve=null,jn=!1,Wl=!1,rc=!1,an=0,ne=0,Mn=0,ol=0,sc=0,_e=0,Zl=0,er=null,Oe=null,uc=!1,ws=0,D2=0,ks=1/0,xs=null,Sn=null,me=0,wn=null,Xl=null,en=0,oc=0,cc=null,E2=null,tr=0,hc=null;function We(){return(Ha&2)!==0&&Ea!==0?Ea&-Ea:G.T!==null?yc():Zh()}function K2(){if(_e===0)if((Ea&536870912)===0||Ua){var a=Kr;Kr<<=1,(Kr&3932160)===0&&(Kr=262144),_e=a}else _e=536870912;return a=Je.current,a!==null&&(a.flags|=32),_e}function Ge(a,e,t){(a===_a&&(Qa===2||Qa===9)||a.cancelPendingCommit!==null)&&(Fl(a,0),kn(a,Ea,_e,!1)),Si(a,t),((Ha&2)===0||a!==_a)&&(a===_a&&((Ha&2)===0&&(ol|=t),ne===4&&kn(a,Ea,_e,!1)),xt(a))}function P2(a,e,t){if((Ha&6)!==0)throw Error(s(327));var l=!t&&(e&127)===0&&(e&a.expiredLanes)===0||Mi(a,e),u=l?p8(a,e):fc(a,e,!0),h=l;do{if(u===0){Wl&&!l&&kn(a,e,0,!1);break}else{if(t=a.current.alternate,h&&!m8(t)){u=fc(a,e,!1),h=!1;continue}if(u===2){if(h=e,a.errorRecoveryDisabledLanes&h)var y=0;else y=a.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){e=y;a:{var j=a;u=er;var x=j.current.memoizedState.isDehydrated;if(x&&(Fl(j,y).flags|=256),y=fc(j,y,!1),y!==2){if(rc&&!x){j.errorRecoveryDisabledLanes|=h,ol|=h,u=4;break a}h=Oe,Oe=u,h!==null&&(Oe===null?Oe=h:Oe.push.apply(Oe,h))}u=y}if(h=!1,u!==2)continue}}if(u===1){Fl(a,0),kn(a,e,0,!0);break}a:{switch(l=a,h=u,h){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e)break;case 6:kn(l,e,_e,!jn);break a;case 2:Oe=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(u=ws+300-ie(),10<u)){if(kn(l,e,_e,!jn),Ur(l,0,!0)!==0)break a;en=e,l.timeoutHandle=d7(U2.bind(null,l,t,Oe,xs,uc,e,_e,ol,Zl,jn,h,"Throttled",-0,0),u);break a}U2(l,t,Oe,xs,uc,e,_e,ol,Zl,jn,h,null,-0,0)}}break}while(!0);xt(a)}function U2(a,e,t,l,u,h,y,j,x,P,Y,V,U,L){if(a.timeoutHandle=-1,V=e.subtreeFlags,V&8192||(V&16785408)===16785408){V={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ht},C2(e,h,V);var la=(h&62914560)===h?ws-ie():(h&4194048)===h?D2-ie():0;if(la=I8(V,la),la!==null){en=h,a.cancelPendingCommit=la(J2.bind(null,a,e,h,t,l,u,y,j,x,Y,V,null,U,L)),kn(a,h,y,!P);return}}J2(a,e,h,t,l,u,y,j,x)}function m8(a){for(var e=a;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var u=t[l],h=u.getSnapshot;u=u.value;try{if(!Qe(h(),u))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function kn(a,e,t,l){e&=~sc,e&=~ol,a.suspendedLanes|=e,a.pingedLanes&=~e,l&&(a.warmLanes|=e),l=a.expirationTimes;for(var u=e;0<u;){var h=31-ze(u),y=1<<h;l[h]=-1,u&=~y}t!==0&&Vh(a,t,e)}function Ns(){return(Ha&6)===0?(nr(0),!1):!0}function dc(){if(za!==null){if(Qa===0)var a=za.return;else a=za,Jt=al=null,Co(a),Ll=null,Gi=0,a=za;for(;a!==null;)f2(a.alternate,a),a=a.return;za=null}}function Fl(a,e){var t=a.timeoutHandle;t!==-1&&(a.timeoutHandle=-1,K8(t)),t=a.cancelPendingCommit,t!==null&&(a.cancelPendingCommit=null,t()),en=0,dc(),_a=a,za=t=Qt(a.current,null),Ea=e,Qa=0,Ve=null,jn=!1,Wl=Mi(a,e),rc=!1,Zl=_e=sc=ol=Mn=ne=0,Oe=er=null,uc=!1,(e&8)!==0&&(e|=e&32);var l=a.entangledLanes;if(l!==0)for(a=a.entanglements,l&=e;0<l;){var u=31-ze(l),h=1<<u;e|=a[u],l&=~h}return an=e,Wr(),t}function R2(a,e){ka=null,G.H=_i,e===Hl||e===ts?(e=$d(),Qa=3):e===po?(e=$d(),Qa=4):Qa=e===Jo?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ve=e,za===null&&(ne=1,ps(a,et(e,a.current)))}function O2(){var a=Je.current;return a===null?!0:(Ea&4194048)===Ea?it===null:(Ea&62914560)===Ea||(Ea&536870912)!==0?a===it:!1}function G2(){var a=G.H;return G.H=_i,a===null?_i:a}function H2(){var a=G.A;return G.A=d8,a}function Cs(){ne=4,jn||(Ea&4194048)!==Ea&&Je.current!==null||(Wl=!0),(Mn&134217727)===0&&(ol&134217727)===0||_a===null||kn(_a,Ea,_e,!1)}function fc(a,e,t){var l=Ha;Ha|=2;var u=G2(),h=H2();(_a!==a||Ea!==e)&&(xs=null,Fl(a,e)),e=!1;var y=ne;a:do try{if(Qa!==0&&za!==null){var j=za,x=Ve;switch(Qa){case 8:dc(),y=6;break a;case 3:case 2:case 9:case 6:Je.current===null&&(e=!0);var P=Qa;if(Qa=0,Ve=null,Il(a,j,x,P),t&&Wl){y=0;break a}break;default:P=Qa,Qa=0,Ve=null,Il(a,j,x,P)}}g8(),y=ne;break}catch(Y){R2(a,Y)}while(!0);return e&&a.shellSuspendCounter++,Jt=al=null,Ha=l,G.H=u,G.A=h,za===null&&(_a=null,Ea=0,Wr()),y}function g8(){for(;za!==null;)L2(za)}function p8(a,e){var t=Ha;Ha|=2;var l=G2(),u=H2();_a!==a||Ea!==e?(xs=null,ks=ie()+500,Fl(a,e)):Wl=Mi(a,e);a:do try{if(Qa!==0&&za!==null){e=za;var h=Ve;e:switch(Qa){case 1:Qa=0,Ve=null,Il(a,e,h,1);break;case 2:case 9:if(Fd(h)){Qa=0,Ve=null,Q2(e);break}e=function(){Qa!==2&&Qa!==9||_a!==a||(Qa=7),xt(a)},h.then(e,e);break a;case 3:Qa=7;break a;case 4:Qa=5;break a;case 7:Fd(h)?(Qa=0,Ve=null,Q2(e)):(Qa=0,Ve=null,Il(a,e,h,7));break;case 5:var y=null;switch(za.tag){case 26:y=za.memoizedState;case 5:case 27:var j=za;if(y?N7(y):j.stateNode.complete){Qa=0,Ve=null;var x=j.sibling;if(x!==null)za=x;else{var P=j.return;P!==null?(za=P,Ts(P)):za=null}break e}}Qa=0,Ve=null,Il(a,e,h,5);break;case 6:Qa=0,Ve=null,Il(a,e,h,6);break;case 8:dc(),ne=6;break a;default:throw Error(s(462))}}y8();break}catch(Y){R2(a,Y)}while(!0);return Jt=al=null,G.H=l,G.A=u,Ha=t,za!==null?0:(_a=null,Ea=0,Wr(),ne)}function y8(){for(;za!==null&&!Ot();)L2(za)}function L2(a){var e=h2(a.alternate,a,an);a.memoizedProps=a.pendingProps,e===null?Ts(a):za=e}function Q2(a){var e=a,t=e.alternate;switch(e.tag){case 15:case 0:e=i2(t,e,e.pendingProps,e.type,void 0,Ea);break;case 11:e=i2(t,e,e.pendingProps,e.type.render,e.ref,Ea);break;case 5:Co(e);default:f2(t,e),e=za=Hd(e,an),e=h2(t,e,an)}a.memoizedProps=a.pendingProps,e===null?Ts(a):za=e}function Il(a,e,t,l){Jt=al=null,Co(e),Ll=null,Gi=0;var u=e.return;try{if(i8(a,u,e,t,Ea)){ne=1,ps(a,et(t,a.current)),za=null;return}}catch(h){if(u!==null)throw za=u,h;ne=1,ps(a,et(t,a.current)),za=null;return}e.flags&32768?(Ua||l===1?a=!0:Wl||(Ea&536870912)!==0?a=!1:(jn=a=!0,(l===2||l===9||l===3||l===6)&&(l=Je.current,l!==null&&l.tag===13&&(l.flags|=16384))),Y2(e,a)):Ts(e)}function Ts(a){var e=a;do{if((e.flags&32768)!==0){Y2(e,jn);return}a=e.return;var t=u8(e.alternate,e,an);if(t!==null){za=t;return}if(e=e.sibling,e!==null){za=e;return}za=e=a}while(e!==null);ne===0&&(ne=5)}function Y2(a,e){do{var t=o8(a.alternate,a);if(t!==null){t.flags&=32767,za=t;return}if(t=a.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(a=a.sibling,a!==null)){za=a;return}za=a=t}while(a!==null);ne=6,za=null}function J2(a,e,t,l,u,h,y,j,x){a.cancelPendingCommit=null;do Bs();while(me!==0);if((Ha&6)!==0)throw Error(s(327));if(e!==null){if(e===a.current)throw Error(s(177));if(h=e.lanes|e.childLanes,h|=ao,Xf(a,t,h,y,j,x),a===_a&&(za=_a=null,Ea=0),Xl=e,wn=a,en=t,oc=h,cc=u,E2=l,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,j8(vl,function(){return Z2(),null})):(a.callbackNode=null,a.callbackPriority=0),l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=G.T,G.T=null,u=$.p,$.p=2,y=Ha,Ha|=4;try{c8(a,e,t)}finally{Ha=y,$.p=u,G.T=l}}me=1,q2(),V2(),_2()}}function q2(){if(me===1){me=0;var a=wn,e=Xl,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=G.T,G.T=null;var l=$.p;$.p=2;var u=Ha;Ha|=4;try{k2(e,a);var h=kc,y=zd(a.containerInfo),j=h.focusedElem,x=h.selectionRange;if(y!==j&&j&&j.ownerDocument&&Bd(j.ownerDocument.documentElement,j)){if(x!==null&&Zu(j)){var P=x.start,Y=x.end;if(Y===void 0&&(Y=P),"selectionStart"in j)j.selectionStart=P,j.selectionEnd=Math.min(Y,j.value.length);else{var V=j.ownerDocument||document,U=V&&V.defaultView||window;if(U.getSelection){var L=U.getSelection(),la=j.textContent.length,pa=Math.min(x.start,la),Va=x.end===void 0?pa:Math.min(x.end,la);!L.extend&&pa>Va&&(y=Va,Va=pa,pa=y);var D=Td(j,pa),B=Td(j,Va);if(D&&B&&(L.rangeCount!==1||L.anchorNode!==D.node||L.anchorOffset!==D.offset||L.focusNode!==B.node||L.focusOffset!==B.offset)){var K=V.createRange();K.setStart(D.node,D.offset),L.removeAllRanges(),pa>Va?(L.addRange(K),L.extend(B.node,B.offset)):(K.setEnd(B.node,B.offset),L.addRange(K))}}}}for(V=[],L=j;L=L.parentNode;)L.nodeType===1&&V.push({element:L,left:L.scrollLeft,top:L.scrollTop});for(typeof j.focus=="function"&&j.focus(),j=0;j<V.length;j++){var J=V[j];J.element.scrollLeft=J.left,J.element.scrollTop=J.top}}Qs=!!wc,kc=wc=null}finally{Ha=u,$.p=l,G.T=t}}a.current=e,me=2}}function V2(){if(me===2){me=0;var a=wn,e=Xl,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=G.T,G.T=null;var l=$.p;$.p=2;var u=Ha;Ha|=4;try{b2(a,e.alternate,e)}finally{Ha=u,$.p=l,G.T=t}}me=3}}function _2(){if(me===4||me===3){me=0,Be();var a=wn,e=Xl,t=en,l=E2;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?me=5:(me=0,Xl=wn=null,W2(a,a.pendingLanes));var u=a.pendingLanes;if(u===0&&(Sn=null),Bu(t),e=e.stateNode,Na&&typeof Na.onCommitFiberRoot=="function")try{Na.onCommitFiberRoot(ga,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=G.T,u=$.p,$.p=2,G.T=null;try{for(var h=a.onRecoverableError,y=0;y<l.length;y++){var j=l[y];h(j.value,{componentStack:j.stack})}}finally{G.T=e,$.p=u}}(en&3)!==0&&Bs(),xt(a),u=a.pendingLanes,(t&261930)!==0&&(u&42)!==0?a===hc?tr++:(tr=0,hc=a):tr=0,nr(0)}}function W2(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,Ri(e)))}function Bs(){return q2(),V2(),_2(),Z2()}function Z2(){if(me!==5)return!1;var a=wn,e=oc;oc=0;var t=Bu(en),l=G.T,u=$.p;try{$.p=32>t?32:t,G.T=null,t=cc,cc=null;var h=wn,y=en;if(me=0,Xl=wn=null,en=0,(Ha&6)!==0)throw Error(s(331));var j=Ha;if(Ha|=4,B2(h.current),N2(h,h.current,y,t),Ha=j,nr(0,!1),Na&&typeof Na.onPostCommitFiberRoot=="function")try{Na.onPostCommitFiberRoot(ga,h)}catch{}return!0}finally{$.p=u,G.T=l,W2(a,e)}}function X2(a,e,t){e=et(t,e),e=Yo(a.stateNode,e,2),a=yn(a,e,2),a!==null&&(Si(a,2),xt(a))}function Ya(a,e,t){if(a.tag===3)X2(a,a,t);else for(;e!==null;){if(e.tag===3){X2(e,a,t);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Sn===null||!Sn.has(l))){a=et(t,a),t=F1(2),l=yn(e,t,2),l!==null&&(I1(t,l,e,a),Si(l,2),xt(l));break}}e=e.return}}function mc(a,e,t){var l=a.pingCache;if(l===null){l=a.pingCache=new f8;var u=new Set;l.set(e,u)}else u=l.get(e),u===void 0&&(u=new Set,l.set(e,u));u.has(t)||(rc=!0,u.add(t),a=v8.bind(null,a,e,t),e.then(a,a))}function v8(a,e,t){var l=a.pingCache;l!==null&&l.delete(e),a.pingedLanes|=a.suspendedLanes&t,a.warmLanes&=~t,_a===a&&(Ea&t)===t&&(ne===4||ne===3&&(Ea&62914560)===Ea&&300>ie()-ws?(Ha&2)===0&&Fl(a,0):sc|=t,Zl===Ea&&(Zl=0)),xt(a)}function F2(a,e){e===0&&(e=qh()),a=Fn(a,e),a!==null&&(Si(a,e),xt(a))}function A8(a){var e=a.memoizedState,t=0;e!==null&&(t=e.retryLane),F2(a,t)}function b8(a,e){var t=0;switch(a.tag){case 31:case 13:var l=a.stateNode,u=a.memoizedState;u!==null&&(t=u.retryLane);break;case 19:l=a.stateNode;break;case 22:l=a.stateNode._retryCache;break;default:throw Error(s(314))}l!==null&&l.delete(e),F2(a,t)}function j8(a,e){return Pa(a,e)}var zs=null,$l=null,gc=!1,Ds=!1,pc=!1,xn=0;function xt(a){a!==$l&&a.next===null&&($l===null?zs=$l=a:$l=$l.next=a),Ds=!0,gc||(gc=!0,S8())}function nr(a,e){if(!pc&&Ds){pc=!0;do for(var t=!1,l=zs;l!==null;){if(a!==0){var u=l.pendingLanes;if(u===0)var h=0;else{var y=l.suspendedLanes,j=l.pingedLanes;h=(1<<31-ze(42|a)+1)-1,h&=u&~(y&~j),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(t=!0,e7(l,h))}else h=Ea,h=Ur(l,l===_a?h:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(h&3)===0||Mi(l,h)||(t=!0,e7(l,h));l=l.next}while(t);pc=!1}}function M8(){I2()}function I2(){Ds=gc=!1;var a=0;xn!==0&&E8()&&(a=xn);for(var e=ie(),t=null,l=zs;l!==null;){var u=l.next,h=$2(l,e);h===0?(l.next=null,t===null?zs=u:t.next=u,u===null&&($l=t)):(t=l,(a!==0||(h&3)!==0)&&(Ds=!0)),l=u}me!==0&&me!==5||nr(a),xn!==0&&(xn=0)}function $2(a,e){for(var t=a.suspendedLanes,l=a.pingedLanes,u=a.expirationTimes,h=a.pendingLanes&-62914561;0<h;){var y=31-ze(h),j=1<<y,x=u[y];x===-1?((j&t)===0||(j&l)!==0)&&(u[y]=Zf(j,e)):x<=e&&(a.expiredLanes|=j),h&=~j}if(e=_a,t=Ea,t=Ur(a,a===e?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),l=a.callbackNode,t===0||a===e&&(Qa===2||Qa===9)||a.cancelPendingCommit!==null)return l!==null&&l!==null&&Wa(l),a.callbackNode=null,a.callbackPriority=0;if((t&3)===0||Mi(a,t)){if(e=t&-t,e===a.callbackPriority)return e;switch(l!==null&&Wa(l),Bu(t)){case 2:case 8:t=yl;break;case 32:t=vl;break;case 268435456:t=Al;break;default:t=vl}return l=a7.bind(null,a),t=Pa(t,l),a.callbackPriority=e,a.callbackNode=t,e}return l!==null&&l!==null&&Wa(l),a.callbackPriority=2,a.callbackNode=null,2}function a7(a,e){if(me!==0&&me!==5)return a.callbackNode=null,a.callbackPriority=0,null;var t=a.callbackNode;if(Bs()&&a.callbackNode!==t)return null;var l=Ea;return l=Ur(a,a===_a?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),l===0?null:(P2(a,l,e),$2(a,ie()),a.callbackNode!=null&&a.callbackNode===t?a7.bind(null,a):null)}function e7(a,e){if(Bs())return null;P2(a,e,!0)}function S8(){P8(function(){(Ha&6)!==0?Pa(bi,M8):I2()})}function yc(){if(xn===0){var a=Ol;a===0&&(a=Er,Er<<=1,(Er&261888)===0&&(Er=256)),xn=a}return xn}function t7(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:Hr(""+a)}function n7(a,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,a.id&&t.setAttribute("form",a.id),e.parentNode.insertBefore(t,e),a=new FormData(a),t.parentNode.removeChild(t),a}function w8(a,e,t,l,u){if(e==="submit"&&t&&t.stateNode===u){var h=t7((u[Ee]||null).action),y=l.submitter;y&&(e=(e=y[Ee]||null)?t7(e.formAction):y.getAttribute("formAction"),e!==null&&(h=e,y=null));var j=new Jr("action","action",null,l,u);a.push({event:j,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(xn!==0){var x=y?n7(u,y):new FormData(u);Ro(t,{pending:!0,data:x,method:u.method,action:h},null,x)}}else typeof h=="function"&&(j.preventDefault(),x=y?n7(u,y):new FormData(u),Ro(t,{pending:!0,data:x,method:u.method,action:h},h,x))},currentTarget:u}]})}}for(var vc=0;vc<$u.length;vc++){var Ac=$u[vc],k8=Ac.toLowerCase(),x8=Ac[0].toUpperCase()+Ac.slice(1);gt(k8,"on"+x8)}gt(Kd,"onAnimationEnd"),gt(Pd,"onAnimationIteration"),gt(Ud,"onAnimationStart"),gt("dblclick","onDoubleClick"),gt("focusin","onFocus"),gt("focusout","onBlur"),gt(Qm,"onTransitionRun"),gt(Ym,"onTransitionStart"),gt(Jm,"onTransitionCancel"),gt(Rd,"onTransitionEnd"),wl("onMouseEnter",["mouseout","mouseover"]),wl("onMouseLeave",["mouseout","mouseover"]),wl("onPointerEnter",["pointerout","pointerover"]),wl("onPointerLeave",["pointerout","pointerover"]),_n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),_n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),_n("onBeforeInput",["compositionend","keypress","textInput","paste"]),_n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),_n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),_n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),N8=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(lr));function l7(a,e){e=(e&4)!==0;for(var t=0;t<a.length;t++){var l=a[t],u=l.event;l=l.listeners;a:{var h=void 0;if(e)for(var y=l.length-1;0<=y;y--){var j=l[y],x=j.instance,P=j.currentTarget;if(j=j.listener,x!==h&&u.isPropagationStopped())break a;h=j,u.currentTarget=P;try{h(u)}catch(Y){_r(Y)}u.currentTarget=null,h=x}else for(y=0;y<l.length;y++){if(j=l[y],x=j.instance,P=j.currentTarget,j=j.listener,x!==h&&u.isPropagationStopped())break a;h=j,u.currentTarget=P;try{h(u)}catch(Y){_r(Y)}u.currentTarget=null,h=x}}}}function Da(a,e){var t=e[zu];t===void 0&&(t=e[zu]=new Set);var l=a+"__bubble";t.has(l)||(i7(e,a,2,!1),t.add(l))}function bc(a,e,t){var l=0;e&&(l|=4),i7(t,a,l,e)}var Es="_reactListening"+Math.random().toString(36).slice(2);function jc(a){if(!a[Es]){a[Es]=!0,Ih.forEach(function(t){t!=="selectionchange"&&(N8.has(t)||bc(t,!1,a),bc(t,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[Es]||(e[Es]=!0,bc("selectionchange",!1,e))}}function i7(a,e,t,l){switch(K7(e)){case 2:var u=e3;break;case 8:u=t3;break;default:u=Uc}t=u.bind(null,e,t,a),u=void 0,!Hu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(u=!0),l?u!==void 0?a.addEventListener(e,t,{capture:!0,passive:u}):a.addEventListener(e,t,!0):u!==void 0?a.addEventListener(e,t,{passive:u}):a.addEventListener(e,t,!1)}function Mc(a,e,t,l,u){var h=l;if((e&1)===0&&(e&2)===0&&l!==null)a:for(;;){if(l===null)return;var y=l.tag;if(y===3||y===4){var j=l.stateNode.containerInfo;if(j===u)break;if(y===4)for(y=l.return;y!==null;){var x=y.tag;if((x===3||x===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;j!==null;){if(y=jl(j),y===null)return;if(x=y.tag,x===5||x===6||x===26||x===27){l=h=y;continue a}j=j.parentNode}}l=l.return}cd(function(){var P=h,Y=Ou(t),V=[];a:{var U=Od.get(a);if(U!==void 0){var L=Jr,la=a;switch(a){case"keypress":if(Qr(t)===0)break a;case"keydown":case"keyup":L=bm;break;case"focusin":la="focus",L=Ju;break;case"focusout":la="blur",L=Ju;break;case"beforeblur":case"afterblur":L=Ju;break;case"click":if(t.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":L=fd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":L=um;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":L=Sm;break;case Kd:case Pd:case Ud:L=hm;break;case Rd:L=km;break;case"scroll":case"scrollend":L=rm;break;case"wheel":L=Nm;break;case"copy":case"cut":case"paste":L=fm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":L=gd;break;case"toggle":case"beforetoggle":L=Tm}var pa=(e&4)!==0,Va=!pa&&(a==="scroll"||a==="scrollend"),D=pa?U!==null?U+"Capture":null:U;pa=[];for(var B=P,K;B!==null;){var J=B;if(K=J.stateNode,J=J.tag,J!==5&&J!==26&&J!==27||K===null||D===null||(J=xi(B,D),J!=null&&pa.push(ir(B,J,K))),Va)break;B=B.return}0<pa.length&&(U=new L(U,la,null,t,Y),V.push({event:U,listeners:pa}))}}if((e&7)===0){a:{if(U=a==="mouseover"||a==="pointerover",L=a==="mouseout"||a==="pointerout",U&&t!==Ru&&(la=t.relatedTarget||t.fromElement)&&(jl(la)||la[bl]))break a;if((L||U)&&(U=Y.window===Y?Y:(U=Y.ownerDocument)?U.defaultView||U.parentWindow:window,L?(la=t.relatedTarget||t.toElement,L=P,la=la?jl(la):null,la!==null&&(Va=d(la),pa=la.tag,la!==Va||pa!==5&&pa!==27&&pa!==6)&&(la=null)):(L=null,la=P),L!==la)){if(pa=fd,J="onMouseLeave",D="onMouseEnter",B="mouse",(a==="pointerout"||a==="pointerover")&&(pa=gd,J="onPointerLeave",D="onPointerEnter",B="pointer"),Va=L==null?U:ki(L),K=la==null?U:ki(la),U=new pa(J,B+"leave",L,t,Y),U.target=Va,U.relatedTarget=K,J=null,jl(Y)===P&&(pa=new pa(D,B+"enter",la,t,Y),pa.target=K,pa.relatedTarget=Va,J=pa),Va=J,L&&la)e:{for(pa=C8,D=L,B=la,K=0,J=D;J;J=pa(J))K++;J=0;for(var da=B;da;da=pa(da))J++;for(;0<K-J;)D=pa(D),K--;for(;0<J-K;)B=pa(B),J--;for(;K--;){if(D===B||B!==null&&D===B.alternate){pa=D;break e}D=pa(D),B=pa(B)}pa=null}else pa=null;L!==null&&r7(V,U,L,pa,!1),la!==null&&Va!==null&&r7(V,Va,la,pa,!0)}}a:{if(U=P?ki(P):window,L=U.nodeName&&U.nodeName.toLowerCase(),L==="select"||L==="input"&&U.type==="file")var Oa=Sd;else if(jd(U))if(wd)Oa=Gm;else{Oa=Rm;var sa=Um}else L=U.nodeName,!L||L.toLowerCase()!=="input"||U.type!=="checkbox"&&U.type!=="radio"?P&&Uu(P.elementType)&&(Oa=Sd):Oa=Om;if(Oa&&(Oa=Oa(a,P))){Md(V,Oa,t,Y);break a}sa&&sa(a,U,P),a==="focusout"&&P&&U.type==="number"&&P.memoizedProps.value!=null&&Pu(U,"number",U.value)}switch(sa=P?ki(P):window,a){case"focusin":(jd(sa)||sa.contentEditable==="true")&&(Bl=sa,Xu=P,Ki=null);break;case"focusout":Ki=Xu=Bl=null;break;case"mousedown":Fu=!0;break;case"contextmenu":case"mouseup":case"dragend":Fu=!1,Dd(V,t,Y);break;case"selectionchange":if(Lm)break;case"keydown":case"keyup":Dd(V,t,Y)}var Ca;if(Vu)a:{switch(a){case"compositionstart":var Ka="onCompositionStart";break a;case"compositionend":Ka="onCompositionEnd";break a;case"compositionupdate":Ka="onCompositionUpdate";break a}Ka=void 0}else Tl?Ad(a,t)&&(Ka="onCompositionEnd"):a==="keydown"&&t.keyCode===229&&(Ka="onCompositionStart");Ka&&(pd&&t.locale!=="ko"&&(Tl||Ka!=="onCompositionStart"?Ka==="onCompositionEnd"&&Tl&&(Ca=hd()):(cn=Y,Lu="value"in cn?cn.value:cn.textContent,Tl=!0)),sa=Ks(P,Ka),0<sa.length&&(Ka=new md(Ka,a,null,t,Y),V.push({event:Ka,listeners:sa}),Ca?Ka.data=Ca:(Ca=bd(t),Ca!==null&&(Ka.data=Ca)))),(Ca=zm?Dm(a,t):Em(a,t))&&(Ka=Ks(P,"onBeforeInput"),0<Ka.length&&(sa=new md("onBeforeInput","beforeinput",null,t,Y),V.push({event:sa,listeners:Ka}),sa.data=Ca)),w8(V,a,P,t,Y)}l7(V,e)})}function ir(a,e,t){return{instance:a,listener:e,currentTarget:t}}function Ks(a,e){for(var t=e+"Capture",l=[];a!==null;){var u=a,h=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||h===null||(u=xi(a,t),u!=null&&l.unshift(ir(a,u,h)),u=xi(a,e),u!=null&&l.push(ir(a,u,h))),a.tag===3)return l;a=a.return}return[]}function C8(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function r7(a,e,t,l,u){for(var h=e._reactName,y=[];t!==null&&t!==l;){var j=t,x=j.alternate,P=j.stateNode;if(j=j.tag,x!==null&&x===l)break;j!==5&&j!==26&&j!==27||P===null||(x=P,u?(P=xi(t,h),P!=null&&y.unshift(ir(t,P,x))):u||(P=xi(t,h),P!=null&&y.push(ir(t,P,x)))),t=t.return}y.length!==0&&a.push({event:e,listeners:y})}var T8=/\r\n?/g,B8=/\u0000|\uFFFD/g;function s7(a){return(typeof a=="string"?a:""+a).replace(T8,`
`).replace(B8,"")}function u7(a,e){return e=s7(e),s7(a)===e}function qa(a,e,t,l,u,h){switch(t){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||xl(a,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&xl(a,""+l);break;case"className":Or(a,"class",l);break;case"tabIndex":Or(a,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Or(a,t,l);break;case"style":ud(a,l,h);break;case"data":if(e!=="object"){Or(a,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||t!=="href")){a.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){a.removeAttribute(t);break}l=Hr(""+l),a.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){a.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(t==="formAction"?(e!=="input"&&qa(a,e,"name",u.name,u,null),qa(a,e,"formEncType",u.formEncType,u,null),qa(a,e,"formMethod",u.formMethod,u,null),qa(a,e,"formTarget",u.formTarget,u,null)):(qa(a,e,"encType",u.encType,u,null),qa(a,e,"method",u.method,u,null),qa(a,e,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){a.removeAttribute(t);break}l=Hr(""+l),a.setAttribute(t,l);break;case"onClick":l!=null&&(a.onclick=Ht);break;case"onScroll":l!=null&&Da("scroll",a);break;case"onScrollEnd":l!=null&&Da("scrollend",a);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(s(60));a.innerHTML=t}}break;case"multiple":a.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":a.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){a.removeAttribute("xlink:href");break}t=Hr(""+l),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,""+l):a.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,""):a.removeAttribute(t);break;case"capture":case"download":l===!0?a.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,l):a.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?a.setAttribute(t,l):a.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?a.removeAttribute(t):a.setAttribute(t,l);break;case"popover":Da("beforetoggle",a),Da("toggle",a),Rr(a,"popover",l);break;case"xlinkActuate":Gt(a,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Gt(a,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Gt(a,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Gt(a,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Gt(a,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Gt(a,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Gt(a,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Gt(a,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Gt(a,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Rr(a,"is",l);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=lm.get(t)||t,Rr(a,t,l))}}function Sc(a,e,t,l,u,h){switch(t){case"style":ud(a,l,h);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(s(60));a.innerHTML=t}}break;case"children":typeof l=="string"?xl(a,l):(typeof l=="number"||typeof l=="bigint")&&xl(a,""+l);break;case"onScroll":l!=null&&Da("scroll",a);break;case"onScrollEnd":l!=null&&Da("scrollend",a);break;case"onClick":l!=null&&(a.onclick=Ht);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!$h.hasOwnProperty(t))a:{if(t[0]==="o"&&t[1]==="n"&&(u=t.endsWith("Capture"),e=t.slice(2,u?t.length-7:void 0),h=a[Ee]||null,h=h!=null?h[t]:null,typeof h=="function"&&a.removeEventListener(e,h,u),typeof l=="function")){typeof h!="function"&&h!==null&&(t in a?a[t]=null:a.hasAttribute(t)&&a.removeAttribute(t)),a.addEventListener(e,l,u);break a}t in a?a[t]=l:l===!0?a.setAttribute(t,""):Rr(a,t,l)}}}function ke(a,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Da("error",a),Da("load",a);var l=!1,u=!1,h;for(h in t)if(t.hasOwnProperty(h)){var y=t[h];if(y!=null)switch(h){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:qa(a,e,h,y,t,null)}}u&&qa(a,e,"srcSet",t.srcSet,t,null),l&&qa(a,e,"src",t.src,t,null);return;case"input":Da("invalid",a);var j=h=y=u=null,x=null,P=null;for(l in t)if(t.hasOwnProperty(l)){var Y=t[l];if(Y!=null)switch(l){case"name":u=Y;break;case"type":y=Y;break;case"checked":x=Y;break;case"defaultChecked":P=Y;break;case"value":h=Y;break;case"defaultValue":j=Y;break;case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,e));break;default:qa(a,e,l,Y,t,null)}}ld(a,h,j,x,P,y,u,!1);return;case"select":Da("invalid",a),l=y=h=null;for(u in t)if(t.hasOwnProperty(u)&&(j=t[u],j!=null))switch(u){case"value":h=j;break;case"defaultValue":y=j;break;case"multiple":l=j;default:qa(a,e,u,j,t,null)}e=h,t=y,a.multiple=!!l,e!=null?kl(a,!!l,e,!1):t!=null&&kl(a,!!l,t,!0);return;case"textarea":Da("invalid",a),h=u=l=null;for(y in t)if(t.hasOwnProperty(y)&&(j=t[y],j!=null))switch(y){case"value":l=j;break;case"defaultValue":u=j;break;case"children":h=j;break;case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(91));break;default:qa(a,e,y,j,t,null)}rd(a,l,u,h);return;case"option":for(x in t)t.hasOwnProperty(x)&&(l=t[x],l!=null)&&(x==="selected"?a.selected=l&&typeof l!="function"&&typeof l!="symbol":qa(a,e,x,l,t,null));return;case"dialog":Da("beforetoggle",a),Da("toggle",a),Da("cancel",a),Da("close",a);break;case"iframe":case"object":Da("load",a);break;case"video":case"audio":for(l=0;l<lr.length;l++)Da(lr[l],a);break;case"image":Da("error",a),Da("load",a);break;case"details":Da("toggle",a);break;case"embed":case"source":case"link":Da("error",a),Da("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(P in t)if(t.hasOwnProperty(P)&&(l=t[P],l!=null))switch(P){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:qa(a,e,P,l,t,null)}return;default:if(Uu(e)){for(Y in t)t.hasOwnProperty(Y)&&(l=t[Y],l!==void 0&&Sc(a,e,Y,l,t,void 0));return}}for(j in t)t.hasOwnProperty(j)&&(l=t[j],l!=null&&qa(a,e,j,l,t,null))}function z8(a,e,t,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,h=null,y=null,j=null,x=null,P=null,Y=null;for(L in t){var V=t[L];if(t.hasOwnProperty(L)&&V!=null)switch(L){case"checked":break;case"value":break;case"defaultValue":x=V;default:l.hasOwnProperty(L)||qa(a,e,L,null,l,V)}}for(var U in l){var L=l[U];if(V=t[U],l.hasOwnProperty(U)&&(L!=null||V!=null))switch(U){case"type":h=L;break;case"name":u=L;break;case"checked":P=L;break;case"defaultChecked":Y=L;break;case"value":y=L;break;case"defaultValue":j=L;break;case"children":case"dangerouslySetInnerHTML":if(L!=null)throw Error(s(137,e));break;default:L!==V&&qa(a,e,U,L,l,V)}}Ku(a,y,j,x,P,Y,h,u);return;case"select":L=y=j=U=null;for(h in t)if(x=t[h],t.hasOwnProperty(h)&&x!=null)switch(h){case"value":break;case"multiple":L=x;default:l.hasOwnProperty(h)||qa(a,e,h,null,l,x)}for(u in l)if(h=l[u],x=t[u],l.hasOwnProperty(u)&&(h!=null||x!=null))switch(u){case"value":U=h;break;case"defaultValue":j=h;break;case"multiple":y=h;default:h!==x&&qa(a,e,u,h,l,x)}e=j,t=y,l=L,U!=null?kl(a,!!t,U,!1):!!l!=!!t&&(e!=null?kl(a,!!t,e,!0):kl(a,!!t,t?[]:"",!1));return;case"textarea":L=U=null;for(j in t)if(u=t[j],t.hasOwnProperty(j)&&u!=null&&!l.hasOwnProperty(j))switch(j){case"value":break;case"children":break;default:qa(a,e,j,null,l,u)}for(y in l)if(u=l[y],h=t[y],l.hasOwnProperty(y)&&(u!=null||h!=null))switch(y){case"value":U=u;break;case"defaultValue":L=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==h&&qa(a,e,y,u,l,h)}id(a,U,L);return;case"option":for(var la in t)U=t[la],t.hasOwnProperty(la)&&U!=null&&!l.hasOwnProperty(la)&&(la==="selected"?a.selected=!1:qa(a,e,la,null,l,U));for(x in l)U=l[x],L=t[x],l.hasOwnProperty(x)&&U!==L&&(U!=null||L!=null)&&(x==="selected"?a.selected=U&&typeof U!="function"&&typeof U!="symbol":qa(a,e,x,U,l,L));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var pa in t)U=t[pa],t.hasOwnProperty(pa)&&U!=null&&!l.hasOwnProperty(pa)&&qa(a,e,pa,null,l,U);for(P in l)if(U=l[P],L=t[P],l.hasOwnProperty(P)&&U!==L&&(U!=null||L!=null))switch(P){case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(s(137,e));break;default:qa(a,e,P,U,l,L)}return;default:if(Uu(e)){for(var Va in t)U=t[Va],t.hasOwnProperty(Va)&&U!==void 0&&!l.hasOwnProperty(Va)&&Sc(a,e,Va,void 0,l,U);for(Y in l)U=l[Y],L=t[Y],!l.hasOwnProperty(Y)||U===L||U===void 0&&L===void 0||Sc(a,e,Y,U,l,L);return}}for(var D in t)U=t[D],t.hasOwnProperty(D)&&U!=null&&!l.hasOwnProperty(D)&&qa(a,e,D,null,l,U);for(V in l)U=l[V],L=t[V],!l.hasOwnProperty(V)||U===L||U==null&&L==null||qa(a,e,V,U,l,L)}function o7(a){switch(a){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function D8(){if(typeof performance.getEntriesByType=="function"){for(var a=0,e=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var u=t[l],h=u.transferSize,y=u.initiatorType,j=u.duration;if(h&&j&&o7(y)){for(y=0,j=u.responseEnd,l+=1;l<t.length;l++){var x=t[l],P=x.startTime;if(P>j)break;var Y=x.transferSize,V=x.initiatorType;Y&&o7(V)&&(x=x.responseEnd,y+=Y*(x<j?1:(j-P)/(x-P)))}if(--l,e+=8*(h+y)/(u.duration/1e3),a++,10<a)break}}if(0<a)return e/a/1e6}return navigator.connection&&(a=navigator.connection.downlink,typeof a=="number")?a:5}var wc=null,kc=null;function Ps(a){return a.nodeType===9?a:a.ownerDocument}function c7(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function h7(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function xc(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Nc=null;function E8(){var a=window.event;return a&&a.type==="popstate"?a===Nc?!1:(Nc=a,!0):(Nc=null,!1)}var d7=typeof setTimeout=="function"?setTimeout:void 0,K8=typeof clearTimeout=="function"?clearTimeout:void 0,f7=typeof Promise=="function"?Promise:void 0,P8=typeof queueMicrotask=="function"?queueMicrotask:typeof f7<"u"?function(a){return f7.resolve(null).then(a).catch(U8)}:d7;function U8(a){setTimeout(function(){throw a})}function Nn(a){return a==="head"}function m7(a,e){var t=e,l=0;do{var u=t.nextSibling;if(a.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"||t==="/&"){if(l===0){a.removeChild(u),ni(e);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")rr(a.ownerDocument.documentElement);else if(t==="head"){t=a.ownerDocument.head,rr(t);for(var h=t.firstChild;h;){var y=h.nextSibling,j=h.nodeName;h[wi]||j==="SCRIPT"||j==="STYLE"||j==="LINK"&&h.rel.toLowerCase()==="stylesheet"||t.removeChild(h),h=y}}else t==="body"&&rr(a.ownerDocument.body);t=u}while(t);ni(e)}function g7(a,e){var t=a;a=0;do{var l=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(a===0)break;a--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||a++;t=l}while(t)}function Cc(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Cc(t),Du(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}a.removeChild(t)}}function R8(a,e,t,l){for(;a.nodeType===1;){var u=t;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(l){if(!a[wi])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(h=a.getAttribute("rel"),h==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(h!==u.rel||a.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||a.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||a.getAttribute("title")!==(u.title==null?null:u.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(h=a.getAttribute("src"),(h!==(u.src==null?null:u.src)||a.getAttribute("type")!==(u.type==null?null:u.type)||a.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&h&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var h=u.name==null?null:""+u.name;if(u.type==="hidden"&&a.getAttribute("name")===h)return a}else return a;if(a=rt(a.nextSibling),a===null)break}return null}function O8(a,e,t){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!t||(a=rt(a.nextSibling),a===null))return null;return a}function p7(a,e){for(;a.nodeType!==8;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!e||(a=rt(a.nextSibling),a===null))return null;return a}function Tc(a){return a.data==="$?"||a.data==="$~"}function Bc(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState!=="loading"}function G8(a,e){var t=a.ownerDocument;if(a.data==="$~")a._reactRetry=e;else if(a.data!=="$?"||t.readyState!=="loading")e();else{var l=function(){e(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),a._reactRetry=l}}function rt(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return a}var zc=null;function y7(a){a=a.nextSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="/$"||t==="/&"){if(e===0)return rt(a.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}a=a.nextSibling}return null}function v7(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return a;e--}else t!=="/$"&&t!=="/&"||e++}a=a.previousSibling}return null}function A7(a,e,t){switch(e=Ps(t),a){case"html":if(a=e.documentElement,!a)throw Error(s(452));return a;case"head":if(a=e.head,!a)throw Error(s(453));return a;case"body":if(a=e.body,!a)throw Error(s(454));return a;default:throw Error(s(451))}}function rr(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Du(a)}var st=new Map,b7=new Set;function Us(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var tn=$.d;$.d={f:H8,r:L8,D:Q8,C:Y8,L:J8,m:q8,X:_8,S:V8,M:W8};function H8(){var a=tn.f(),e=Ns();return a||e}function L8(a){var e=Ml(a);e!==null&&e.tag===5&&e.type==="form"?R1(e):tn.r(a)}var ai=typeof document>"u"?null:document;function j7(a,e,t){var l=ai;if(l&&typeof e=="string"&&e){var u=$e(e);u='link[rel="'+a+'"][href="'+u+'"]',typeof t=="string"&&(u+='[crossorigin="'+t+'"]'),b7.has(u)||(b7.add(u),a={rel:a,crossOrigin:t,href:e},l.querySelector(u)===null&&(e=l.createElement("link"),ke(e,"link",a),ye(e),l.head.appendChild(e)))}}function Q8(a){tn.D(a),j7("dns-prefetch",a,null)}function Y8(a,e){tn.C(a,e),j7("preconnect",a,e)}function J8(a,e,t){tn.L(a,e,t);var l=ai;if(l&&a&&e){var u='link[rel="preload"][as="'+$e(e)+'"]';e==="image"&&t&&t.imageSrcSet?(u+='[imagesrcset="'+$e(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(u+='[imagesizes="'+$e(t.imageSizes)+'"]')):u+='[href="'+$e(a)+'"]';var h=u;switch(e){case"style":h=ei(a);break;case"script":h=ti(a)}st.has(h)||(a=A({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:a,as:e},t),st.set(h,a),l.querySelector(u)!==null||e==="style"&&l.querySelector(sr(h))||e==="script"&&l.querySelector(ur(h))||(e=l.createElement("link"),ke(e,"link",a),ye(e),l.head.appendChild(e)))}}function q8(a,e){tn.m(a,e);var t=ai;if(t&&a){var l=e&&typeof e.as=="string"?e.as:"script",u='link[rel="modulepreload"][as="'+$e(l)+'"][href="'+$e(a)+'"]',h=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=ti(a)}if(!st.has(h)&&(a=A({rel:"modulepreload",href:a},e),st.set(h,a),t.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(ur(h)))return}l=t.createElement("link"),ke(l,"link",a),ye(l),t.head.appendChild(l)}}}function V8(a,e,t){tn.S(a,e,t);var l=ai;if(l&&a){var u=Sl(l).hoistableStyles,h=ei(a);e=e||"default";var y=u.get(h);if(!y){var j={loading:0,preload:null};if(y=l.querySelector(sr(h)))j.loading=5;else{a=A({rel:"stylesheet",href:a,"data-precedence":e},t),(t=st.get(h))&&Dc(a,t);var x=y=l.createElement("link");ye(x),ke(x,"link",a),x._p=new Promise(function(P,Y){x.onload=P,x.onerror=Y}),x.addEventListener("load",function(){j.loading|=1}),x.addEventListener("error",function(){j.loading|=2}),j.loading|=4,Rs(y,e,l)}y={type:"stylesheet",instance:y,count:1,state:j},u.set(h,y)}}}function _8(a,e){tn.X(a,e);var t=ai;if(t&&a){var l=Sl(t).hoistableScripts,u=ti(a),h=l.get(u);h||(h=t.querySelector(ur(u)),h||(a=A({src:a,async:!0},e),(e=st.get(u))&&Ec(a,e),h=t.createElement("script"),ye(h),ke(h,"link",a),t.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(u,h))}}function W8(a,e){tn.M(a,e);var t=ai;if(t&&a){var l=Sl(t).hoistableScripts,u=ti(a),h=l.get(u);h||(h=t.querySelector(ur(u)),h||(a=A({src:a,async:!0,type:"module"},e),(e=st.get(u))&&Ec(a,e),h=t.createElement("script"),ye(h),ke(h,"link",a),t.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(u,h))}}function M7(a,e,t,l){var u=(u=ua.current)?Us(u):null;if(!u)throw Error(s(446));switch(a){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=ei(t.href),t=Sl(u).hoistableStyles,l=t.get(e),l||(l={type:"style",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){a=ei(t.href);var h=Sl(u).hoistableStyles,y=h.get(a);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(a,y),(h=u.querySelector(sr(a)))&&!h._p&&(y.instance=h,y.state.loading=5),st.has(a)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},st.set(a,t),h||Z8(u,a,t,y.state))),e&&l===null)throw Error(s(528,""));return y}if(e&&l!==null)throw Error(s(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=ti(t),t=Sl(u).hoistableScripts,l=t.get(e),l||(l={type:"script",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,a))}}function ei(a){return'href="'+$e(a)+'"'}function sr(a){return'link[rel="stylesheet"]['+a+"]"}function S7(a){return A({},a,{"data-precedence":a.precedence,precedence:null})}function Z8(a,e,t,l){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=a.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),ke(e,"link",t),ye(e),a.head.appendChild(e))}function ti(a){return'[src="'+$e(a)+'"]'}function ur(a){return"script[async]"+a}function w7(a,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var l=a.querySelector('style[data-href~="'+$e(t.href)+'"]');if(l)return e.instance=l,ye(l),l;var u=A({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(a.ownerDocument||a).createElement("style"),ye(l),ke(l,"style",u),Rs(l,t.precedence,a),e.instance=l;case"stylesheet":u=ei(t.href);var h=a.querySelector(sr(u));if(h)return e.state.loading|=4,e.instance=h,ye(h),h;l=S7(t),(u=st.get(u))&&Dc(l,u),h=(a.ownerDocument||a).createElement("link"),ye(h);var y=h;return y._p=new Promise(function(j,x){y.onload=j,y.onerror=x}),ke(h,"link",l),e.state.loading|=4,Rs(h,t.precedence,a),e.instance=h;case"script":return h=ti(t.src),(u=a.querySelector(ur(h)))?(e.instance=u,ye(u),u):(l=t,(u=st.get(h))&&(l=A({},t),Ec(l,u)),a=a.ownerDocument||a,u=a.createElement("script"),ye(u),ke(u,"link",l),a.head.appendChild(u),e.instance=u);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Rs(l,t.precedence,a));return e.instance}function Rs(a,e,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,h=u,y=0;y<l.length;y++){var j=l[y];if(j.dataset.precedence===e)h=j;else if(h!==u)break}h?h.parentNode.insertBefore(a,h.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(a,e.firstChild))}function Dc(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function Ec(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var Os=null;function k7(a,e,t){if(Os===null){var l=new Map,u=Os=new Map;u.set(t,l)}else u=Os,l=u.get(t),l||(l=new Map,u.set(t,l));if(l.has(a))return l;for(l.set(a,null),t=t.getElementsByTagName(a),u=0;u<t.length;u++){var h=t[u];if(!(h[wi]||h[je]||a==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var y=h.getAttribute(e)||"";y=a+y;var j=l.get(y);j?j.push(h):l.set(y,[h])}}return l}function x7(a,e,t){a=a.ownerDocument||a,a.head.insertBefore(t,e==="title"?a.querySelector("head > title"):null)}function X8(a,e,t){if(t===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(a=e.disabled,typeof e.precedence=="string"&&a==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function N7(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}function F8(a,e,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var u=ei(l.href),h=e.querySelector(sr(u));if(h){e=h._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=Gs.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=h,ye(h);return}h=e.ownerDocument||e,l=S7(l),(u=st.get(u))&&Dc(l,u),h=h.createElement("link"),ye(h);var y=h;y._p=new Promise(function(j,x){y.onload=j,y.onerror=x}),ke(h,"link",l),t.instance=h}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=Gs.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}var Kc=0;function I8(a,e){return a.stylesheets&&a.count===0&&Ls(a,a.stylesheets),0<a.count||0<a.imgCount?function(t){var l=setTimeout(function(){if(a.stylesheets&&Ls(a,a.stylesheets),a.unsuspend){var h=a.unsuspend;a.unsuspend=null,h()}},6e4+e);0<a.imgBytes&&Kc===0&&(Kc=62500*D8());var u=setTimeout(function(){if(a.waitingForImages=!1,a.count===0&&(a.stylesheets&&Ls(a,a.stylesheets),a.unsuspend)){var h=a.unsuspend;a.unsuspend=null,h()}},(a.imgBytes>Kc?50:800)+e);return a.unsuspend=t,function(){a.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function Gs(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ls(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var Hs=null;function Ls(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,Hs=new Map,e.forEach($8,a),Hs=null,Gs.call(a))}function $8(a,e){if(!(e.state.loading&4)){var t=Hs.get(a);if(t)var l=t.get(null);else{t=new Map,Hs.set(a,t);for(var u=a.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<u.length;h++){var y=u[h];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(t.set(y.dataset.precedence,y),l=y)}l&&t.set(null,l)}u=e.instance,y=u.getAttribute("data-precedence"),h=t.get(y)||l,h===l&&t.set(null,u),t.set(y,u),this.count++,l=Gs.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),h?h.parentNode.insertBefore(u,h.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(u,a.firstChild)),e.state.loading|=4}}var or={$$typeof:w,Provider:null,Consumer:null,_currentValue:ia,_currentValue2:ia,_threadCount:0};function a3(a,e,t,l,u,h,y,j,x){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Cu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Cu(0),this.hiddenUpdates=Cu(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=h,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=x,this.incompleteTransitions=new Map}function C7(a,e,t,l,u,h,y,j,x,P,Y,V){return a=new a3(a,e,t,y,x,P,Y,V,j),e=1,h===!0&&(e|=24),h=Ye(3,null,null,e),a.current=h,h.stateNode=a,e=fo(),e.refCount++,a.pooledCache=e,e.refCount++,h.memoizedState={element:l,isDehydrated:t,cache:e},yo(h),a}function T7(a){return a?(a=El,a):El}function B7(a,e,t,l,u,h){u=T7(u),l.context===null?l.context=u:l.pendingContext=u,l=pn(e),l.payload={element:t},h=h===void 0?null:h,h!==null&&(l.callback=h),t=yn(a,l,e),t!==null&&(Ge(t,a,e),Li(t,a,e))}function z7(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var t=a.retryLane;a.retryLane=t!==0&&t<e?t:e}}function Pc(a,e){z7(a,e),(a=a.alternate)&&z7(a,e)}function D7(a){if(a.tag===13||a.tag===31){var e=Fn(a,67108864);e!==null&&Ge(e,a,67108864),Pc(a,67108864)}}function E7(a){if(a.tag===13||a.tag===31){var e=We();e=Tu(e);var t=Fn(a,e);t!==null&&Ge(t,a,e),Pc(a,e)}}var Qs=!0;function e3(a,e,t,l){var u=G.T;G.T=null;var h=$.p;try{$.p=2,Uc(a,e,t,l)}finally{$.p=h,G.T=u}}function t3(a,e,t,l){var u=G.T;G.T=null;var h=$.p;try{$.p=8,Uc(a,e,t,l)}finally{$.p=h,G.T=u}}function Uc(a,e,t,l){if(Qs){var u=Rc(l);if(u===null)Mc(a,e,l,Ys,t),P7(a,l);else if(l3(u,a,e,t,l))l.stopPropagation();else if(P7(a,l),e&4&&-1<n3.indexOf(a)){for(;u!==null;){var h=Ml(u);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var y=Vn(h.pendingLanes);if(y!==0){var j=h;for(j.pendingLanes|=2,j.entangledLanes|=2;y;){var x=1<<31-ze(y);j.entanglements[1]|=x,y&=~x}xt(h),(Ha&6)===0&&(ks=ie()+500,nr(0))}}break;case 31:case 13:j=Fn(h,2),j!==null&&Ge(j,h,2),Ns(),Pc(h,2)}if(h=Rc(l),h===null&&Mc(a,e,l,Ys,t),h===u)break;u=h}u!==null&&l.stopPropagation()}else Mc(a,e,l,null,t)}}function Rc(a){return a=Ou(a),Oc(a)}var Ys=null;function Oc(a){if(Ys=null,a=jl(a),a!==null){var e=d(a);if(e===null)a=null;else{var t=e.tag;if(t===13){if(a=f(e),a!==null)return a;a=null}else if(t===31){if(a=g(e),a!==null)return a;a=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return Ys=a,null}function K7(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Jn()){case bi:return 2;case yl:return 8;case vl:case Dr:return 32;case Al:return 268435456;default:return 32}default:return 32}}var Gc=!1,Cn=null,Tn=null,Bn=null,cr=new Map,hr=new Map,zn=[],n3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function P7(a,e){switch(a){case"focusin":case"focusout":Cn=null;break;case"dragenter":case"dragleave":Tn=null;break;case"mouseover":case"mouseout":Bn=null;break;case"pointerover":case"pointerout":cr.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":hr.delete(e.pointerId)}}function dr(a,e,t,l,u,h){return a===null||a.nativeEvent!==h?(a={blockedOn:e,domEventName:t,eventSystemFlags:l,nativeEvent:h,targetContainers:[u]},e!==null&&(e=Ml(e),e!==null&&D7(e)),a):(a.eventSystemFlags|=l,e=a.targetContainers,u!==null&&e.indexOf(u)===-1&&e.push(u),a)}function l3(a,e,t,l,u){switch(e){case"focusin":return Cn=dr(Cn,a,e,t,l,u),!0;case"dragenter":return Tn=dr(Tn,a,e,t,l,u),!0;case"mouseover":return Bn=dr(Bn,a,e,t,l,u),!0;case"pointerover":var h=u.pointerId;return cr.set(h,dr(cr.get(h)||null,a,e,t,l,u)),!0;case"gotpointercapture":return h=u.pointerId,hr.set(h,dr(hr.get(h)||null,a,e,t,l,u)),!0}return!1}function U7(a){var e=jl(a.target);if(e!==null){var t=d(e);if(t!==null){if(e=t.tag,e===13){if(e=f(t),e!==null){a.blockedOn=e,Xh(a.priority,function(){E7(t)});return}}else if(e===31){if(e=g(t),e!==null){a.blockedOn=e,Xh(a.priority,function(){E7(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){a.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}a.blockedOn=null}function Js(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var t=Rc(a.nativeEvent);if(t===null){t=a.nativeEvent;var l=new t.constructor(t.type,t);Ru=l,t.target.dispatchEvent(l),Ru=null}else return e=Ml(t),e!==null&&D7(e),a.blockedOn=t,!1;e.shift()}return!0}function R7(a,e,t){Js(a)&&t.delete(e)}function i3(){Gc=!1,Cn!==null&&Js(Cn)&&(Cn=null),Tn!==null&&Js(Tn)&&(Tn=null),Bn!==null&&Js(Bn)&&(Bn=null),cr.forEach(R7),hr.forEach(R7)}function qs(a,e){a.blockedOn===e&&(a.blockedOn=null,Gc||(Gc=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,i3)))}var Vs=null;function O7(a){Vs!==a&&(Vs=a,n.unstable_scheduleCallback(n.unstable_NormalPriority,function(){Vs===a&&(Vs=null);for(var e=0;e<a.length;e+=3){var t=a[e],l=a[e+1],u=a[e+2];if(typeof l!="function"){if(Oc(l||t)===null)continue;break}var h=Ml(t);h!==null&&(a.splice(e,3),e-=3,Ro(h,{pending:!0,data:u,method:t.method,action:l},l,u))}}))}function ni(a){function e(x){return qs(x,a)}Cn!==null&&qs(Cn,a),Tn!==null&&qs(Tn,a),Bn!==null&&qs(Bn,a),cr.forEach(e),hr.forEach(e);for(var t=0;t<zn.length;t++){var l=zn[t];l.blockedOn===a&&(l.blockedOn=null)}for(;0<zn.length&&(t=zn[0],t.blockedOn===null);)U7(t),t.blockedOn===null&&zn.shift();if(t=(a.ownerDocument||a).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var u=t[l],h=t[l+1],y=u[Ee]||null;if(typeof h=="function")y||O7(t);else if(y){var j=null;if(h&&h.hasAttribute("formAction")){if(u=h,y=h[Ee]||null)j=y.formAction;else if(Oc(u)!==null)continue}else j=y.action;typeof j=="function"?t[l+1]=j:(t.splice(l,3),l-=3),O7(t)}}}function G7(){function a(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function e(){u!==null&&(u(),u=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",a),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",a),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),u!==null&&(u(),u=null)}}}function Hc(a){this._internalRoot=a}_s.prototype.render=Hc.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(s(409));var t=e.current,l=We();B7(t,l,a,e,null,null)},_s.prototype.unmount=Hc.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;B7(a.current,2,null,a,null,null),Ns(),e[bl]=null}};function _s(a){this._internalRoot=a}_s.prototype.unstable_scheduleHydration=function(a){if(a){var e=Zh();a={blockedOn:null,target:a,priority:e};for(var t=0;t<zn.length&&e!==0&&e<zn[t].priority;t++);zn.splice(t,0,a),t===0&&U7(a)}};var H7=r.version;if(H7!=="19.2.3")throw Error(s(527,H7,"19.2.3"));$.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(s(188)):(a=Object.keys(a).join(","),Error(s(268,a)));return a=p(e),a=a!==null?v(a):null,a=a===null?null:a.stateNode,a};var r3={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:G,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ws=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ws.isDisabled&&Ws.supportsFiber)try{ga=Ws.inject(r3),Na=Ws}catch{}}return mr.createRoot=function(a,e){if(!c(a))throw Error(s(299));var t=!1,l="",u=_1,h=W1,y=Z1;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(u=e.onUncaughtError),e.onCaughtError!==void 0&&(h=e.onCaughtError),e.onRecoverableError!==void 0&&(y=e.onRecoverableError)),e=C7(a,1,!1,null,null,t,l,null,u,h,y,G7),a[bl]=e.current,jc(a),new Hc(e)},mr.hydrateRoot=function(a,e,t){if(!c(a))throw Error(s(299));var l=!1,u="",h=_1,y=W1,j=Z1,x=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(h=t.onUncaughtError),t.onCaughtError!==void 0&&(y=t.onCaughtError),t.onRecoverableError!==void 0&&(j=t.onRecoverableError),t.formState!==void 0&&(x=t.formState)),e=C7(a,1,!0,e,t??null,l,u,x,h,y,j,G7),e.context=T7(null),t=e.current,l=We(),l=Tu(l),u=pn(l),u.callback=null,yn(t,u,l),t=l,e.current.lanes=t,Si(e,t),xt(e),a[bl]=e.current,jc(a),new _s(e)},mr.version="19.2.3",mr}var X7;function y3(){if(X7)return Yc.exports;X7=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(r){console.error(r)}}return n(),Yc.exports=p3(),Yc.exports}var v3=y3();function F7(n,r){try{const i=window.localStorage.getItem(n);return i?JSON.parse(i):r}catch(i){return console.warn(`Could not read "${n}":`,i),r}}function cu(n,r){const[i,s]=z.useState(()=>F7(n,r)),c=z.useRef(i),d=z.useRef(r),f=z.useCallback(g=>{const m=g instanceof Function?g(c.current):g;c.current=m,s(m);try{window.localStorage.setItem(n,JSON.stringify(m))}catch(p){console.warn(`Could not save "${n}":`,p)}},[n]);return z.useEffect(()=>{const g=m=>{m.key!==n&&m.key!==null||(c.current=F7(n,d.current),s(c.current))};return window.addEventListener("storage",g),()=>window.removeEventListener("storage",g)},[n]),[i,f]}const A3=`Mumbai|Maharashtra|19.073|72.883
Delhi|Delhi|28.652|77.231
Bengaluru|Karnataka|12.972|77.594
Hyderabad|Telangana|17.384|78.456
Ahmedabad|Gujarat|23.026|72.587
Chennai|Tamil Nadu|13.088|80.278
Kolkata|West Bengal|22.563|88.363
Surat|Gujarat|21.196|72.83
Pune|Maharashtra|18.52|73.855
Jaipur|Rajasthan|26.92|75.788
Kanpur|Uttar Pradesh|26.465|80.35
Navi Mumbai|Maharashtra|19.037|73.016
Lucknow|Uttar Pradesh|26.839|80.923
Nagpur|Maharashtra|21.146|79.085
Coimbatore|Tamil Nadu|11.006|76.966
Indore|Madhya Pradesh|22.718|75.833
Thane|Maharashtra|19.197|72.964
Vadodara|Gujarat|22.299|73.208
Bhopal|Madhya Pradesh|23.255|77.403
Rasapudipalem|Andhra Pradesh|17.733|83.316
Pimpri-Chinchwad|Maharashtra|18.619|73.804
Patna|Bihar|25.594|85.136
Kallakurichi|Tamil Nadu|11.734|78.959
Ludhiana|Punjab|30.912|75.854
Nashik|Maharashtra|19.997|73.791
Madurai|Tamil Nadu|9.919|78.12
Tirunelveli|Tamil Nadu|8.727|77.684
Agra|Uttar Pradesh|27.183|78.017
Faridabad|Haryana|28.411|77.313
Rajkot|Gujarat|22.292|70.793
Najafgarh|Delhi|28.609|76.98
Jamshedpur|Jharkhand|22.803|86.186
Pimpri|Maharashtra|18.623|73.807
Kalyan|Maharashtra|19.244|73.135
Dombivali|Maharashtra|19.217|73.083
Meerut|Uttar Pradesh|28.98|77.706
Virar|Maharashtra|19.456|72.811
Nowrangapur|Odisha|19.231|82.548
Srinagar|Jammu and Kashmir|34.086|74.806
Ghaziabad|Uttar Pradesh|28.665|77.439
Dhanbad|Jharkhand|23.798|86.43
Aurangabad|Maharashtra|19.878|75.342
Varanasi|Uttar Pradesh|25.317|83.01
Amritsar|Punjab|31.622|74.875
Vijayawada|Andhra Pradesh|16.508|80.647
Ranchi|Jharkhand|23.343|85.309
Jabalpur|Madhya Pradesh|23.167|79.95
Prayagraj|Uttar Pradesh|25.445|81.843
Visakhapatnam|Andhra Pradesh|17.68|83.202
Jodhpur|Rajasthan|26.268|73.006
Gwalior|Madhya Pradesh|26.23|78.173
Teni|Tamil Nadu|10.011|77.478
Howrah|West Bengal|22.577|88.319
Raipur|Chhattisgarh|21.233|81.633
Tiruchirappalli|Tamil Nadu|10.816|78.697
Kota|Rajasthan|25.183|75.839
Shivaji Nagar|Maharashtra|18.53|73.853
Sholapur|Maharashtra|17.672|75.91
Chandigarh|Chandigarh|30.736|76.788
Tiruppur|Tamil Nadu|11.115|77.355
Guwahati|Assam|26.184|91.746
Hubballi|Karnataka|15.348|75.134
Mysuru|Karnataka|12.298|76.639
Salem|Tamil Nadu|11.654|78.155
Gurugram|Haryana|28.46|77.026
Bhubaneswar|Odisha|20.272|85.834
Bhiwandi|Maharashtra|19.3|73.059
Jalandhar|Punjab|31.326|75.579
Rohini|Delhi|28.743|77.068
Kanayannur|Kerala|9.967|76.267
Bhayandar|Maharashtra|19.302|72.851
Narela|Delhi|28.853|77.093
Thiruvananthapuram|Kerala|8.486|76.949
Aligarh|Uttar Pradesh|27.881|78.075
Bareilly|Uttar Pradesh|28.367|79.432
Moradabad|Uttar Pradesh|28.839|78.777
Warangal|Telangana|18|79.583
Dharavi|Maharashtra|19.05|72.867
Gorakhpur|Uttar Pradesh|26.766|83.369
Guntur|Andhra Pradesh|16.3|80.457
Puducherry|Puducherry|11.934|79.83
Jajmau|Uttar Pradesh|26.43|80.409
Amravati|Maharashtra|20.933|77.75
Bikaner|Rajasthan|28.018|73.315
Kochi|Kerala|9.94|76.26
Bhilai|Chhattisgarh|21.209|81.428
Cuttack|Odisha|20.465|85.879
Borivli|Maharashtra|19.235|72.86
Bhavnagar|Gujarat|21.763|72.153
Sangli|Maharashtra|16.854|74.564
Jamnagar|Gujarat|22.473|70.067
Jammu|Jammu and Kashmir|32.735|74.862
Bokaro|Jharkhand|23.669|86.152
Nanded|Maharashtra|19.16|77.315
Kozhikode|Kerala|11.248|75.78
Kolhapur|Maharashtra|16.696|74.232
Nellore|Andhra Pradesh|14.45|79.987
Kalaburagi|Karnataka|17.336|76.838
Ajmer|Rajasthan|26.452|74.639
Dehradun|Uttarakhand|30.324|78.034
Erode|Tamil Nadu|11.343|77.727
Durgapur|West Bengal|23.516|87.308
Ulhasnagar|Maharashtra|19.217|73.15
Loni|Uttar Pradesh|28.751|77.29
Siliguri|West Bengal|26.71|88.428
Ujjain|Madhya Pradesh|23.182|75.776
Bilimora|Gujarat|20.77|72.961
Karol Bagh|Delhi|28.651|77.191
Asansol|West Bengal|23.683|86.983
Mangaluru|Karnataka|12.917|74.856
Belagavi|Karnataka|15.852|74.504
Saharanpur|Uttar Pradesh|29.968|77.545
Vellore|Tamil Nadu|12.918|79.133
Bhatpara|West Bengal|22.866|88.401
Malegaon|Maharashtra|20.55|74.535
Modinagar|Uttar Pradesh|28.831|77.573
Gaya|Bihar|24.797|85.004
Ambattur|Tamil Nadu|13.098|80.162
Jalgaon|Maharashtra|21.003|75.566
Kurnool|Andhra Pradesh|15.829|78.036
Ramgundam|Telangana|18.801|79.452
Udaipur|Rajasthan|24.586|73.713
Maheshtala|West Bengal|22.509|88.253
Patiala|Punjab|30.336|76.392
Shyamnagar|West Bengal|22.833|88.367
Davangere|Karnataka|14.467|75.927
Akola|Maharashtra|20.71|76.998
Rajpur Sonarpur|West Bengal|22.438|88.432
Korba|Chhattisgarh|22.346|82.696
Jhansi|Uttar Pradesh|25.459|78.58
Thoothukudi|Tamil Nadu|8.767|78.134
Ballari|Karnataka|15.142|76.924
Bhagalpur|Bihar|25.244|86.972
Agartala|Tripura|23.836|91.279
Gauriganj|Uttar Pradesh|26.208|81.693
Kakinada|Andhra Pradesh|16.96|82.238
Latur|Maharashtra|18.397|76.568
Panihati|West Bengal|22.691|88.374
Rajamahendravaram|Andhra Pradesh|17.005|81.778
Dhule|Maharashtra|20.901|74.777
Rohtak|Haryana|28.895|76.589
Ahilyanagar|Maharashtra|19.095|74.738
Kollam|Kerala|8.881|76.585
Bilaspur|Chhattisgarh|22.08|82.155
Bhilwara|Rajasthan|25.347|74.641
Brahmapur|Odisha|19.311|84.793
Muzaffarpur|Bihar|26.123|85.391
Punasa|Madhya Pradesh|22.235|76.393
Muzaffarnagar|Uttar Pradesh|29.471|77.703
Avadi|Tamil Nadu|13.115|80.11
Kadapa|Andhra Pradesh|14.48|78.823
Kukatpally|Telangana|17.485|78.414
Kamarhati|West Bengal|22.671|88.375
Mathura|Uttar Pradesh|27.503|77.672
Chanda|Maharashtra|19.951|79.295
Vijayapura|Karnataka|16.824|75.715
Shivamogga|Karnataka|13.932|75.568
Alwar|Rajasthan|27.562|76.625
Shahjanpur|Uttar Pradesh|27.882|79.909
Junagadh|Gujarat|21.52|70.46
New Delhi|Delhi|28.621|77.215
Thrissur|Kerala|10.517|76.217
Nizamabad|Telangana|18.672|78.099
Tumkur|Karnataka|13.341|77.102
Parbhani|Maharashtra|19.269|76.771
Hisar|Haryana|29.154|75.723
Firozabad|Uttar Pradesh|27.151|78.398
Kulti|West Bengal|23.732|86.844
Karnal|Haryana|29.692|76.984
Barddhaman|West Bengal|23.256|87.857
Gundupalaiyam|Puducherry|11.941|79.803
Barasat|West Bengal|22.721|88.482
Mulugu|Telangana|18.191|79.943
Bihar Sharif|Bihar|25.201|85.524
Bali|West Bengal|22.649|88.341
Rampur|Uttar Pradesh|28.81|79.027
Darbhanga|Bihar|26.152|85.897
Panipat|Haryana|29.387|76.968
Tirupati|Andhra Pradesh|13.636|79.42
Greater Noida|Uttar Pradesh|28.496|77.536
Noida|Uttar Pradesh|28.58|77.33
Aizawl|Mizoram|23.729|92.718
Gandhinagar|Gujarat|23.217|72.683
Dindigul|Tamil Nadu|10.369|77.98
Thanjavur|Tamil Nadu|10.785|79.139
Karimnagar|Telangana|18.439|79.129
Dewas|Madhya Pradesh|22.966|76.055
Sonipat|Haryana|28.995|77.019
Ichalkaranji|Maharashtra|16.691|74.46
Bathinda|Punjab|30.207|74.939
Jalna|Maharashtra|19.841|75.886
Kirari Sulemannagar|Delhi|28.697|77.065
Satna|Madhya Pradesh|24.577|80.827
Purnia|Bihar|25.779|87.474
Imphal|Manipur|24.808|93.944
Saugor|Madhya Pradesh|23.839|78.739
Kushinagar|Uttar Pradesh|26.741|83.887
Rourkela|Odisha|22.225|84.864
Durg|Chhattisgarh|21.192|81.276
Anantapur|Andhra Pradesh|14.678|77.608
Ratlam|Madhya Pradesh|23.33|75.04
Ranipet|Tamil Nadu|12.925|79.333
Lal Bahadur Nagar|Telangana|17.348|78.558
Arrah|Bihar|25.556|84.663
Baranagar|West Bengal|22.641|88.377
Gajuwaka|Andhra Pradesh|17.7|83.217
Etawah|Uttar Pradesh|26.776|79.021
Ambarnath|Maharashtra|19.2|73.167
Naihati|West Bengal|22.894|88.415
Bharatpur|Rajasthan|27.217|77.49
Begusarai|Bihar|25.419|86.134
Tiruvottiyur|Tamil Nadu|13.158|80.302
Gandhidham|Gujarat|23.083|70.133
Mau|Uttar Pradesh|25.942|83.561
Sikar|Rajasthan|27.612|75.14
Ramagundam|Telangana|18.755|79.474
Hapur|Uttar Pradesh|28.73|77.781
Farrukhabad|Uttar Pradesh|27.391|79.579
Alappuzha|Kerala|9.49|76.326
Katihar|Bihar|25.538|87.57
Sri Ganganagar|Rajasthan|29.92|73.875
Rewa|Madhya Pradesh|24.533|81.292
Uluberiya|West Bengal|22.476|88.099
Sivakasi|Tamil Nadu|9.45|77.798
Karur|Tamil Nadu|10.958|78.081
Raichur|Karnataka|16.206|77.356
Pallavaram|Tamil Nadu|12.968|80.15
Ooty|Tamil Nadu|11.413|76.695
Pali|Rajasthan|25.773|73.323
Hosur|Tamil Nadu|12.736|77.833
Vizianagaram|Andhra Pradesh|18.117|83.412
Shrirampur|West Bengal|22.753|88.342
Quthbullapur|Telangana|17.501|78.458
Nadiad|Gujarat|22.694|72.862
Nagercoil|Tamil Nadu|8.179|77.432
Karawalnagar|Delhi|28.727|77.27
Mango|Jharkhand|22.828|86.216
Murwara|Madhya Pradesh|23.838|80.394
Kanchipuram|Tamil Nadu|12.835|79.7
Singrauli|Madhya Pradesh|24.2|82.675
Mirzapur|Uttar Pradesh|25.145|82.565
Kharagpur|West Bengal|22.34|87.325
Eluru|Andhra Pradesh|16.713|81.104
Raniganj|Telangana|17.428|78.494
Yamuna Nagar|Haryana|30.128|77.284
Raurkela Industrial Township|Odisha|22.2|84.862
Bidar|Karnataka|17.908|77.515
Munger|Bihar|25.375|86.475
Nandyal|Andhra Pradesh|15.478|78.484
Panchkula|Haryana|30.695|76.85
Burhanpur|Madhya Pradesh|21.309|76.23
Morvi|Gujarat|22.817|70.838
Anand|Gujarat|22.552|72.955
Ongole|Andhra Pradesh|15.504|80.044
Hosapete|Karnataka|15.27|76.387
Nangloi Jat|Delhi|28.68|77.068
Secunderabad|Telangana|17.504|78.543
Deoghar|Jharkhand|24.49|86.699
Chapra|Bihar|25.78|84.747
Khandwa|Madhya Pradesh|21.824|76.351
Puri|Odisha|19.798|85.825
Morena|Madhya Pradesh|26.499|77.995
Gyanpur|Uttar Pradesh|25.333|82.466
Bulandshahr|Uttar Pradesh|28.404|77.858
Bhind|Madhya Pradesh|26.567|78.787
Bhalswa Jahangirpur|Delhi|28.736|77.167
Khammam|Telangana|17.248|80.144
Sambhal|Uttar Pradesh|28.585|78.57
Bhiwani|Haryana|28.793|76.14
Panvel|Maharashtra|18.989|73.11
Ambala|Haryana|30.361|76.798
Kumarapalayam|Tamil Nadu|11.445|77.711
Machilipatnam|Andhra Pradesh|16.188|81.139
Mahesana|Gujarat|23.599|72.385
Mahbubnagar|Telangana|16.744|77.986
Sambalpur|Odisha|21.465|83.976
Bhusawal|Maharashtra|21.044|75.785
Raebareli|Uttar Pradesh|26.231|81.233
Haridwar|Uttarakhand|29.948|78.16
Phusro|Jharkhand|23.756|86.005
Sopara|Maharashtra|19.416|72.801
Adoni|Andhra Pradesh|15.628|77.275
Sujangarh|Rajasthan|27.7|74.467
Sirsa|Haryana|29.535|75.029
Dinapur Nizamat|Bihar|25.639|85.051
Bahraigh|Uttar Pradesh|27.574|81.595
Karaikkudi|Tamil Nadu|10.066|78.768
Sultan Pur Majra|Delhi|28.69|77.076
Guna|Madhya Pradesh|24.647|77.311
Chandannagar|West Bengal|22.862|88.368
Baharampur|West Bengal|24.105|88.252
Shahuwadi|Maharashtra|16.91|73.947
Madanapalle|Andhra Pradesh|13.55|78.503
Shivpuri|Madhya Pradesh|25.424|77.662
Surendranagar|Gujarat|22.727|71.649
Neyveli|Tamil Nadu|11.609|79.499
Silchar|Assam|24.827|92.798
Proddatur|Andhra Pradesh|14.75|78.548
Hugli|West Bengal|22.909|88.397
Hashtsal|Delhi|28.634|77.058
Amroha|Uttar Pradesh|28.903|78.47
Chhindwara|Madhya Pradesh|22.057|78.94
Tambaram|Tamil Nadu|12.925|80.127
Bhetia|Jharkhand|22.793|86.141
Pathankot|Punjab|32.275|75.653
Badlapur|Maharashtra|19.155|73.266
Cuddalore|Tamil Nadu|11.756|79.767
Shimla|Himachal Pradesh|31.104|77.167
Gadag-Betageri|Karnataka|15.417|75.617
Gadag|Karnataka|15.43|75.63
Veraval|Gujarat|20.908|70.368
Navsari|Gujarat|20.942|72.925
Bahadurgarh|Haryana|28.693|76.936
Haldia|West Bengal|22.061|88.11
Raiganj|West Bengal|25.613|88.124
Malda|West Bengal|25.005|88.146
Jaunpur|Uttar Pradesh|25.754|82.687
Deoli|Delhi|28.503|77.231
Bharuch|Gujarat|21.695|72.981
Hoshiarpur|Punjab|31.537|75.913
Jind|Haryana|29.316|76.315
Kumbakonam|Tamil Nadu|10.962|79.391
Mohali|Punjab|30.68|76.722
Fatehpur|Uttar Pradesh|25.928|80.813
Tonk|Rajasthan|26.166|75.788
Udupi|Karnataka|13.335|74.746
Thenali|Andhra Pradesh|16.242|80.64
Sitapur|Uttar Pradesh|27.562|80.683
Alandur|Tamil Nadu|13.002|80.206
Bhadravati|Karnataka|13.848|75.705
Vapi|Gujarat|20.372|72.905
Moga|Punjab|30.814|75.169
Raj-Nandgaon|Chhattisgarh|21.097|81.029
Robertsonpet|Karnataka|12.956|78.275
Unnao|Uttar Pradesh|26.547|80.488
Budaun|Uttar Pradesh|28.038|79.127
Madhyamgram|West Bengal|22.689|88.446
Chittoor|Andhra Pradesh|13.211|79.096
Jamuria|West Bengal|23.705|87.079
Jaigaon|West Bengal|26.848|89.376
Batala|Punjab|31.809|75.203
Orai|Uttar Pradesh|25.99|79.453
Saharsa|Bihar|25.875|86.596
Vidisha|Madhya Pradesh|23.526|77.811
Hanumangarh|Rajasthan|29.582|74.329
Thanesar|Haryana|29.973|76.832
Hassan|Karnataka|13.007|76.096
Kishangarh|Rajasthan|26.59|74.854
Dalupura|Delhi|28.606|77.319
Rudrapur|Uttarakhand|28.98|79.4
Nalgonda|Telangana|17.054|79.267
Hazaribagh|Jharkhand|23.992|85.362
Medinipur|West Bengal|22.421|87.323
Balurghat|West Bengal|25.221|88.777
Fyzabad|Uttar Pradesh|26.776|82.15
Dinapore|Bihar|25.637|85.048
Porbandar|Gujarat|21.642|69.609
Banda|Uttar Pradesh|25.478|80.335
Hindupur|Andhra Pradesh|13.828|77.491
Beawar|Rajasthan|26.101|74.32
Anantnag|Jammu and Kashmir|33.731|75.154
Serilingampalle|Telangana|17.493|78.302
Raigarh|Chhattisgarh|21.898|83.397
Malkajgiri|Telangana|17.448|78.526
Shantipur|West Bengal|23.247|88.433
Bhuj|Gujarat|23.254|69.669
Barakpur|West Bengal|22.766|88.363
Hajipur|Bihar|25.685|85.21
Sasaram|Bihar|24.949|84.016
Bhimavaram|Andhra Pradesh|16.541|81.523
Beed|Maharashtra|18.989|75.756
Burari|Delhi|28.756|77.199
Krishnanagar|West Bengal|23.406|88.491
Chitradurga|Karnataka|14.223|76.4
Dibrugarh|Assam|27.48|94.908
Abohar|Punjab|30.145|74.195
Tiruvannamalai|Tamil Nadu|12.227|79.075
Kaithal|Haryana|29.802|76.4
Balasore|Odisha|21.493|86.933
Godhra|Gujarat|22.776|73.615
Shillong|Meghalaya|25.569|91.883
Rewari|Haryana|28.199|76.618
Basirhat City|West Bengal|22.661|88.855
Chhatarpur|Madhya Pradesh|24.918|79.589
Mandsaur|Madhya Pradesh|24.072|75.07
Chas|Jharkhand|23.636|86.167
Palanpur|Gujarat|24.171|72.438
Lakhimpur|Uttar Pradesh|27.948|80.779
Valsad|Gujarat|20.61|72.934
Damoh|Madhya Pradesh|23.833|79.442
Haldwani|Uttarakhand|29.223|79.529
Habra|West Bengal|22.842|88.656
Kolar|Karnataka|13.138|78.13
Srikakulam|Andhra Pradesh|18.299|83.897
Mandya|Karnataka|12.522|76.897
Madhurampur Dehri|Bihar|24.969|84.196
Kanchrapara|West Bengal|22.96|88.428
Dimapur|Nagaland|25.912|93.722
Maler Kotla|Punjab|30.531|75.879
Siwan|Bihar|26.221|84.356
Kalol|Gujarat|23.247|72.495
Bankura|West Bengal|23.232|87.072
Patan|Gujarat|23.851|72.13
Gonda City|Uttar Pradesh|27.132|81.953
Dhaulpur|Rajasthan|26.693|77.88
Gondia|Maharashtra|21.46|80.192
Palakkad|Kerala|10.773|76.654
Bettiah|Bihar|26.802|84.503
Palwal|Haryana|28.145|77.326
Raniganj|West Bengal|23.616|87.131
Etah|Uttar Pradesh|27.559|78.657
Pilibhit|Uttar Pradesh|28.631|79.804
Rajapalayam|Tamil Nadu|9.453|77.553
Botad|Gujarat|22.169|71.667
Deoria|Uttar Pradesh|26.502|83.779
Nimach|Rajasthan|24.459|74.866
Khardah|West Bengal|22.719|88.378
Yavatmal|Maharashtra|20.393|78.132
Halisahar|West Bengal|22.932|88.419
Khanna|Punjab|30.706|76.222
Titagarh|West Bengal|22.742|88.373
Mustafabad|Delhi|28.72|77.268
Hathras|Uttar Pradesh|27.596|78.052
Jorhat|Assam|26.758|94.203
Lalitpur|Uttar Pradesh|24.69|78.419
Guntakal|Andhra Pradesh|15.171|77.362
Pithampur|Madhya Pradesh|22.602|75.697
Mothihari|Bihar|26.649|84.917
Kanhangad|Kerala|12.308|75.106
Jagdalpur|Chhattisgarh|19.081|82.021
Jagadhri|Haryana|30.167|77.304
Darjiling|West Bengal|27.033|88.267
Kurichchi|Tamil Nadu|10.961|76.974
Dam Dam|West Bengal|22.633|88.423
Hardoi|Uttar Pradesh|27.395|80.132
Puruliya|West Bengal|23.331|86.363
Dharmavaram|Andhra Pradesh|14.414|77.72
Gokalpur|Delhi|28.703|77.29
Bhadreswar|West Bengal|22.825|88.338
Nagaon|Assam|26.35|92.667
Vejalpur|Gujarat|22.69|73.563
Chikmagalur|Karnataka|13.322|75.774
Bhadrak|Odisha|21.055|86.516
Sawai Madhopur|Rajasthan|26.023|76.344
Ambikapur|Chhattisgarh|23.119|83.195
Mandoli|Delhi|28.703|77.31
Satara|Maharashtra|17.686|73.993
Churu|Rajasthan|28.304|74.967
Gangapur|Rajasthan|26.473|76.717
Madhavaram|Tamil Nadu|13.148|80.231
Dohad|Gujarat|22.833|74.26
Barshi|Maharashtra|18.235|75.693
Adilabad|Telangana|19.672|78.536
Jhunjhunun|Rajasthan|28.126|75.398
Jetpur|Gujarat|21.755|70.624
Uppal Kalan|Telangana|17.406|78.559
Gudivada|Andhra Pradesh|16.436|80.996
Baran|Rajasthan|25.1|76.517
Narmadapuram|Madhya Pradesh|22.747|77.727
Amreli|Gujarat|21.6|71.212
Pudukkottai|Tamil Nadu|10.381|78.821
Narasaraopet|Andhra Pradesh|16.235|80.049
Rishra|West Bengal|22.724|88.346
Baripada|Odisha|21.935|86.728
Muktsar|Punjab|30.474|74.517
Azamgarh|Uttar Pradesh|26.068|83.184
Barnala|Punjab|30.375|75.549
Yelahanka|Karnataka|13.101|77.596
Chittorgarh|Rajasthan|24.89|74.624
Tinsukia|Assam|27.489|95.36
Khargone|Madhya Pradesh|21.823|75.614
Baidyabati|West Bengal|22.785|88.326
Basti|Uttar Pradesh|26.788|82.716
Gangavati|Karnataka|15.431|76.529
Ambur|Tamil Nadu|12.792|78.716
Giridih|Jharkhand|24.186|86.309
Wardha|Maharashtra|20.739|78.598
Tadepalligudem|Andhra Pradesh|16.815|81.527
Chanduasi|Uttar Pradesh|28.452|78.783
Bagaha|Bihar|27.099|84.09
Achalpur|Maharashtra|21.257|77.51
Gondal|Gujarat|21.961|70.803
Dharashiv|Maharashtra|18.182|76.039
Port Blair|Andaman and Nicobar|11.666|92.746
Bagalkot|Karnataka|16.187|75.696
Suriapet|Telangana|17.14|79.621
Bangaon|West Bengal|23.046|88.831
Ashoknagar Kalyangarh|West Bengal|22.864|88.637
Deesa|Gujarat|24.256|72.179
Navadwip|West Bengal|23.407|88.369
Nandurbar|Maharashtra|21.367|74.24
Sultanpur|Uttar Pradesh|26.258|82.073
Delhi Cantonment|Delhi|28.6|77.133
Firozpur|Punjab|30.926|74.613
Pandit Deen Dayal Upadhyaya Nagar|Uttar Pradesh|25.283|83.12
Sehore|Madhya Pradesh|23.2|77.083
Kanpur Cantonment|Uttar Pradesh|26.459|80.375
Bansbaria|West Bengal|22.954|88.401
Tadpatri|Andhra Pradesh|14.908|78.01
Jalpaiguri|West Bengal|26.517|88.733
Mangalagiri|Andhra Pradesh|16.431|80.568
Ranebennur|Karnataka|14.622|75.629
Khurja|Uttar Pradesh|28.254|77.855
Kishanganj|Bihar|26.102|87.955
Ponnani|Kerala|10.767|75.925
Hindaun|Rajasthan|26.734|77.035
Jamalpur|Bihar|25.313|86.489
Nagaur|Rajasthan|27.202|73.734
Ambala Sadar|Haryana|30.335|76.863
Bhiwadi|Rajasthan|28.21|76.861
Bundi|Rajasthan|25.439|75.637
Miryalaguda|Telangana|16.872|79.562
Soyibug|Jammu and Kashmir|34.077|74.706
Jagtial|Telangana|18.795|78.917
Roorkee|Uttarakhand|29.866|77.891
Udgir|Maharashtra|18.393|77.118
Nagda|Madhya Pradesh|23.458|75.418
Betul|Madhya Pradesh|21.901|77.902
Jahanabad|Bihar|25.214|84.987
Kashipur|Uttarakhand|29.214|78.957
Ghazipur|Uttar Pradesh|25.583|83.585
Amaravati|Andhra Pradesh|16.514|80.516
Nagapattinam|Tamil Nadu|10.764|79.843
Buxar|Bihar|25.576|83.98
Mormugao|Goa|15.389|73.815
Seoni|Madhya Pradesh|22.085|79.55
Aurangabad|Bihar|24.752|84.374
Hinganghat|Maharashtra|20.549|78.84
Dhamtari|Chhattisgarh|20.707|81.549
Chilakalurupet|Andhra Pradesh|16.09|80.167
Malappuram|Kerala|11.042|76.082
Banswara|Rajasthan|23.541|74.442
Itarsi|Madhya Pradesh|22.615|77.762
Vasco da Gama|Goa|15.396|73.816
Gangtok|Sikkim|27.326|88.612
Datia|Madhya Pradesh|25.673|78.459
Phagwara|Punjab|31.224|75.774
Airoli|Maharashtra|19.151|72.996
Luckeesarai|Bihar|25.177|86.095
Shikohabad|Uttar Pradesh|27.108|78.587
Kasganj|Uttar Pradesh|27.809|78.646
Khambhat|Gujarat|22.317|72.619
Kohima|Nagaland|25.675|94.111
Pandharpur|Maharashtra|17.679|75.331
Kapurthala Town|Punjab|31.38|75.381
Mahuva|Gujarat|21.09|71.769
Silvassa|Dadra and Nagar Haveli and Daman and Diu|20.274|72.997
Balangir|Odisha|20.704|83.49
Nawada|Bihar|24.887|85.544
Bhilai Charoda|Chhattisgarh|21.223|81.456
Shamli|Uttar Pradesh|29.45|77.31
Jharsuguda|Odisha|21.855|84.007
Sadatpur Gujran|Delhi|28.728|77.248
Chalisgaon|Maharashtra|20.458|75.016
Villupuram|Tamil Nadu|11.94|79.492
Amalner|Maharashtra|21.04|75.059
Tellicherry|Kerala|11.748|75.493
Manjeri|Kerala|11.12|76.12
Birgaon|Chhattisgarh|21.308|81.628
Barmer|Rajasthan|25.746|71.392
Puth Kalan|Delhi|28.712|77.079
Kuniyamuttur|Tamil Nadu|10.964|76.953
Sardarshahr|Rajasthan|28.441|74.491
Sanand|Gujarat|22.992|72.382
Sahibganj|Jharkhand|25.244|87.635
Paramagudi|Tamil Nadu|9.546|78.591
Zerakpur|Punjab|30.656|76.821
Tiruchengode|Tamil Nadu|11.38|77.894
Closepet|Karnataka|12.722|77.281
Emmiganur|Andhra Pradesh|15.772|77.484
Vaniyambadi|Tamil Nadu|12.682|78.62
Kovilpatti|Tamil Nadu|9.172|77.87
Parli Vaijnath|Maharashtra|18.851|76.532
Mainpuri|Uttar Pradesh|27.229|79.029
Khamgaon|Maharashtra|20.707|76.568
Makrana|Rajasthan|27.044|74.725
Allinagaram|Tamil Nadu|10.027|77.478
Gudiyatham|Tamil Nadu|12.946|78.874
Dhar|Madhya Pradesh|22.594|75.298
Baraut|Uttar Pradesh|29.102|77.263
Kalyani|West Bengal|22.976|88.434
Doddaballapura|Karnataka|13.294|77.538
Chirala|Andhra Pradesh|15.824|80.352
Akot|Maharashtra|21.096|77.059
Fatehpur|Rajasthan|27.995|74.956
Gharroli|Delhi|28.617|77.332
Rajpura|Punjab|30.479|76.593
Ballarpur|Maharashtra|19.847|79.346
Kot Kapura|Punjab|30.581|74.826
Bhandara|Maharashtra|21.168|79.649
Molarband|Delhi|28.503|77.314
Bagaha|Bihar|24.529|85.06
Rayachoti|Andhra Pradesh|14.057|78.751
Kadayanallur|Tamil Nadu|9.073|77.341
Valparai|Tamil Nadu|10.327|76.951
Pollachi|Tamil Nadu|10.658|77.008
Kavali|Andhra Pradesh|14.916|79.995
Roha|Maharashtra|18.437|73.12
Mancherial|Telangana|18.871|79.429
Avaniyapuram|Tamil Nadu|9.882|78.113
Muradnagar|Uttar Pradesh|28.781|77.499
Ankleshwar|Gujarat|21.632|72.99
Kadiri|Andhra Pradesh|14.112|78.16
Shahdol|Madhya Pradesh|23.294|81.362
Shrirampur|Maharashtra|19.622|74.657
Mahoba|Uttar Pradesh|25.291|79.875
Ramgarh|Jharkhand|23.63|85.522
Contai|West Bengal|21.78|87.749
Sangrur|Punjab|30.245|75.845
Nirmal|Telangana|19.097|78.344
Deoband|Uttar Pradesh|29.695|77.68
Neyyattinkara|Kerala|8.399|77.086
Tanda|Uttar Pradesh|26.549|82.658
Kolar|Madhya Pradesh|23.165|77.419
Jhumri Telaiya|Jharkhand|24.435|85.529
Aruppukkottai|Tamil Nadu|9.51|78.096
Faridkot|Punjab|30.674|74.756
Madgaon|Goa|15.275|73.958
Velampalaiyam|Tamil Nadu|11.138|77.311
Jamui|Bihar|24.926|86.225
Anjar|Gujarat|23.113|70.027
Paralakhemundi|Odisha|18.776|84.095
Jharia|Jharkhand|23.741|86.415
Karaikal|Puducherry|10.917|79.833
Kamthi|Maharashtra|21.216|79.197
Hansi|Haryana|29.102|75.963
Mayiladuthurai|Tamil Nadu|11.104|79.655
Anakapalle|Andhra Pradesh|17.691|83.004
Maduravoyal|Tamil Nadu|13.068|80.163
Sarni|Madhya Pradesh|22.103|78.172
Dausa|Rajasthan|26.89|76.336
Paradip Garh|Odisha|20.316|86.609
Hingoli|Maharashtra|19.715|77.142
Baruni|Bihar|25.475|85.968
Jeypore|Odisha|18.856|82.572
Bijnor|Uttar Pradesh|29.373|78.136
Dhoraji|Gujarat|21.734|70.45
Virappanchathiram|Tamil Nadu|11.353|77.713
Balaghat|Madhya Pradesh|21.816|80.189
Udhampur|Jammu and Kashmir|32.924|75.136
Najibabad|Uttar Pradesh|29.612|78.343
Idaiyarpalaiyam|Tamil Nadu|11.039|76.924
Harihar|Karnataka|14.513|75.807
Chilla Soroda Bangar|Delhi|28.596|77.302
Sirsilla|Telangana|18.389|78.811
Karauli|Rajasthan|26.498|77.028
Mansa|Punjab|29.988|75.402
Jangipur|West Bengal|24.47|88.077
Gobindgarh|Punjab|30.671|76.302
Saunda|Jharkhand|23.665|85.327
Maraimalainagar|Tamil Nadu|12.798|80.025
Ashoknagar|Madhya Pradesh|24.576|77.731
Phulwari Sharif|Bihar|25.578|85.073
Mhow|Madhya Pradesh|22.559|75.765
Malout|Punjab|30.211|74.482
Kadi|Gujarat|23.299|72.334
Vijalpor|Gujarat|20.922|72.909
Palakollu|Andhra Pradesh|16.517|81.73
Himatnagar|Gujarat|23.599|72.966
Dholka|Gujarat|22.727|72.441
Kotkapura|Punjab|30.582|74.833
Bargarh|Odisha|21.334|83.619
Kharghar|Maharashtra|19.05|73.07
Kairana|Uttar Pradesh|29.395|77.205
Brajarajnagar|Odisha|21.817|83.917
Kamareddi|Telangana|18.32|78.342
Palwancha|Telangana|17.581|80.677
Manmad|Maharashtra|20.253|74.438
Srikalahasti|Andhra Pradesh|13.755|79.701
Kottagudem|Telangana|17.551|80.618
Nawabganj|Uttar Pradesh|26.931|81.198
Gokak|Karnataka|16.169|74.824
Tikamgarh|Madhya Pradesh|24.743|78.831
Arakkonam|Tamil Nadu|13.085|79.671
Araria|Bihar|26.149|87.513
Koch Bihar|West Bengal|26.325|89.445
Kharakvasla|Maharashtra|18.44|73.775
Bhadohi|Uttar Pradesh|25.395|82.57
Katoya|West Bengal|23.646|88.133
Medininagar|Jharkhand|24.04|84.066
Washim|Maharashtra|20.111|77.133
Bagbera|Jharkhand|22.759|86.191
Savarkundla|Gujarat|21.337|71.303
Basoda|Madhya Pradesh|23.852|77.936
Tanuku|Andhra Pradesh|16.754|81.681
Gurdaspur|Punjab|32.039|75.403
Edattala|Kerala|10.056|76.385
Bodhan|Telangana|18.662|77.886
Balrampur|Uttar Pradesh|27.43|82.186
Baramula|Jammu and Kashmir|34.209|74.343
Karwar|Karnataka|14.814|74.13
Dhulian|West Bengal|24.681|87.954
Rabkavi-Banhatti|Karnataka|16.47|75.12
Mawana|Uttar Pradesh|29.103|77.922
Shirpur|Maharashtra|21.348|74.88
Budge Budge|West Bengal|22.483|88.182
Kundla|Gujarat|21.342|71.306
Visnagar|Gujarat|23.699|72.552
Kannauj|Uttar Pradesh|27.055|79.919
Khajoori Khas|Delhi|28.71|77.259
Neelankarai|Tamil Nadu|12.95|80.259
Nagina|Uttar Pradesh|29.444|78.436
Badagara|Kerala|11.598|75.581
Fazilka|Punjab|30.402|74.028
Electronic City Phase I|Karnataka|12.855|77.663
Ratnagiri|Maharashtra|16.991|73.31
Keshod|Gujarat|21.303|70.249
Konnagar|West Bengal|22.705|88.344
Chintamani|Karnataka|13.4|78.052
Pammal|Tamil Nadu|12.975|80.135
Sindhnur|Karnataka|15.77|76.756
Madhubani|Bihar|26.354|86.072
Bodinayakkanur|Tamil Nadu|10.012|77.35
Khadki|Maharashtra|18.564|73.852
Dhrangadhra|Gujarat|22.992|71.468
Tezpur|Assam|26.633|92.8
Srivilliputhur|Tamil Nadu|9.513|77.634
Benipur|Bihar|26.055|86.146
Paloncha|Telangana|17.602|80.705
Jaora|Madhya Pradesh|23.638|75.127
Tura|Meghalaya|25.514|90.202
Gudur|Andhra Pradesh|14.151|79.852
Narnaul|Haryana|28.044|76.108
Balotra|Rajasthan|25.832|72.24
Kharar|Punjab|30.746|76.647
Yadgir|Karnataka|16.77|77.138
Harda|Madhya Pradesh|22.344|77.095
Pilkhua|Uttar Pradesh|28.713|77.656
Ambajogai|Maharashtra|18.733|76.386
Kapas Herd|Delhi|28.526|77.084
Bela|Uttar Pradesh|25.921|81.996
Rabkavi|Karnataka|16.476|75.111
Bawana|Delhi|28.798|77.034
Shahabad|Uttar Pradesh|27.643|79.94
Virudhachalam|Tamil Nadu|11.515|79.328
Chandpur|Uttar Pradesh|29.135|78.272
Kasipalaiyam|Tamil Nadu|11.32|77.71
Sikandarabad|Uttar Pradesh|28.452|77.7
Virudunagar|Tamil Nadu|9.585|77.958
Pattukkottai|Tamil Nadu|10.424|79.32
Pusad|Maharashtra|19.913|77.578
Tindivanam|Tamil Nadu|12.234|79.656
Chopda|Maharashtra|21.246|75.299
Taliparamba|Kerala|12.042|75.359
Sangareddi|Telangana|17.625|78.087
Palghar|Maharashtra|19.697|72.765
Dharapuram|Tamil Nadu|10.738|77.532
Payyanur|Kerala|12.094|75.203
Sheopur|Madhya Pradesh|25.665|76.696
Channapatna|Karnataka|12.651|77.207
Koyilandy|Kerala|11.438|75.693
Faridpur|Uttar Pradesh|28.21|79.541
Barauni|Bihar|25.471|85.976
Krishnagiri|Tamil Nadu|12.519|78.214
Sopur|Jammu and Kashmir|34.287|74.472
Rayagada|Odisha|19.171|83.414
Zahirabad|Telangana|17.681|77.607
Khopoli|Maharashtra|18.786|73.346
Ratangarh|Rajasthan|28.081|74.618
Markapur|Andhra Pradesh|15.735|79.269
Kalamassery|Kerala|10.061|76.326
Bolpur|West Bengal|23.663|87.697
Panjim|Goa|15.496|73.826
Ranaghat|West Bengal|23.176|88.567
Fatehabad|Haryana|29.515|75.456
Bapatla|Andhra Pradesh|15.904|80.467
Beypore|Kerala|11.171|75.806
Koppal|Karnataka|15.345|76.155
Badvel|Andhra Pradesh|14.745|79.063
Dadri|Uttar Pradesh|28.553|77.554
Thenkasi|Tamil Nadu|8.96|77.315
Suratgarh|Rajasthan|29.322|73.9
Auraiya|Uttar Pradesh|26.465|79.509
Palani|Tamil Nadu|10.45|77.521
Nallur|Tamil Nadu|11.1|77.391
Chamrajnagar|Karnataka|11.923|76.939
Mithepur|Delhi|28.497|77.319
Mangrol|Gujarat|21.123|70.115
Basavakalyan|Karnataka|17.875|76.95
Pul Pehlad|Delhi|28.499|77.291
Chaibasa|Jharkhand|22.55|85.802
Tripunittura|Kerala|9.943|76.333
Shajapur|Madhya Pradesh|23.426|76.278
Mettupalayam|Tamil Nadu|11.3|76.935
Sunam|Punjab|30.129|75.799
Bhawanipatna|Odisha|19.907|83.167
Ziauddin Pur|Delhi|28.709|77.276
Jamkhandi|Karnataka|16.505|75.291
Basmat|Maharashtra|19.329|77.157
Taj Pul|Delhi|28.495|77.306
Kayamkulam|Kerala|9.182|76.501
Dharmapuri|Tamil Nadu|12.128|78.158
Bisalpur|Uttar Pradesh|28.293|79.805
Attili|Andhra Pradesh|16.7|81.6
Cumbum|Tamil Nadu|9.736|77.285
Munnar|Kerala|10.088|77.062
Panipat Taraf Makhdum Zadgan|Haryana|29.416|76.988
Nabha|Punjab|30.376|76.153
Bihat|Bihar|25.425|86.021
Samastipur|Bihar|25.862|85.779
Karanja|Maharashtra|20.483|77.489
Sitamarhi|Bihar|26.594|85.491
Rajsamand|Rajasthan|25.072|73.88
Malkapur|Maharashtra|20.886|76.199
Modasa|Gujarat|23.462|73.299
Jaisalmer|Rajasthan|26.918|70.904
Buldana|Maharashtra|20.529|76.185
Dhenkanal|Odisha|20.657|85.597
Urun-Islampur|Maharashtra|17.05|74.267
Gopalganj|Bihar|26.467|84.44
Bongaigaon|Assam|26.477|90.558
Sangamner|Maharashtra|19.568|74.212
Haveri|Karnataka|14.793|75.404
Mannargudi|Tamil Nadu|10.666|79.451
Jhalawar|Rajasthan|24.596|76.165
Tarn Taran|Punjab|31.452|74.928
Siddipet|Telangana|18.105|78.849
Bellampalli|Telangana|19.056|79.493
Barbil|Odisha|22.102|85.377
Koratla|Telangana|18.822|78.712
Rishikesh|Uttarakhand|30.108|78.293
Goyerkata|West Bengal|26.7|89.026
Mandamarri|Telangana|18.965|79.475
Puliyankudi|Tamil Nadu|9.175|77.398
Palasa|Andhra Pradesh|18.773|84.41
Gohana|Haryana|29.138|76.703
Pulivendla|Andhra Pradesh|14.421|78.225
Chengalpattu|Tamil Nadu|12.692|79.977
Wadgaon Kolhati|Maharashtra|19.843|75.236
Ladnun|Rajasthan|27.653|74.4
Supaul|Bihar|26.115|86.595
Gangarampur|West Bengal|25.401|88.53
Ramanathapuram|Tamil Nadu|9.372|78.831
Jagraon|Punjab|30.788|75.474
Sinnar|Maharashtra|19.845|73.999
Kopargaon|Maharashtra|19.882|74.476
Alipur Duar|West Bengal|26.483|89.523
Tandur|Telangana|17.248|77.577
Khatauli|Uttar Pradesh|29.278|77.733
Viraraghavapuram|Tamil Nadu|13.073|80.108
Siuri|West Bengal|23.908|87.528
Bina|Madhya Pradesh|24.172|78.188
Palitana|Gujarat|21.525|71.823
Chaumu|Rajasthan|27.17|75.722
Halol|Gujarat|22.503|73.472
Kodar|Telangana|16.998|79.966
Bangarda Chhota|Madhya Pradesh|22.744|75.814
Tadepalle|Andhra Pradesh|16.483|80.6
Tirupattur|Tamil Nadu|12.492|78.568
Chinnachowk|Andhra Pradesh|14.475|78.835
Bishnupur|West Bengal|23.074|87.32
Amur|Telangana|18.793|78.277
Baheri|Uttar Pradesh|28.774|79.497
Nawalgarh|Rajasthan|27.852|75.274
Anaiyur|Tamil Nadu|9.961|78.112
Kunnamkulam|Kerala|10.647|76.067
Raghogarh|Madhya Pradesh|24.443|77.198
Tohana|Haryana|29.713|75.904
Jatani|Odisha|20.16|85.707
Arni|Tamil Nadu|12.668|79.285
Chik Ballapur|Karnataka|13.435|77.728
Dhubri|Assam|26.019|89.986
Borsad|Gujarat|22.408|72.898
Gadwal|Telangana|16.235|77.796
Piduguralla|Andhra Pradesh|16.479|79.886
Sheikhpura|Bihar|25.14|85.841
Sirsi|Karnataka|14.621|74.835
Nipani|Maharashtra|16.399|74.383
Kannur|Kerala|11.867|75.358
Bari|Rajasthan|26.647|77.616
Nokha|Rajasthan|27.562|73.471
Vinukonda|Andhra Pradesh|16.053|79.74
Renukut|Uttar Pradesh|24.216|83.036
Nagari|Andhra Pradesh|13.321|79.586
Chidambaram|Tamil Nadu|11.399|79.691
Dabwali|Haryana|29.949|74.738
Sibsagar|Assam|26.984|94.638
Narwana|Haryana|29.599|76.119
Okha|Gujarat|22.468|69.07
Nani Daman|Dadra and Nagar Haveli and Daman and Diu|20.414|72.832
Kuchaman|Rajasthan|27.148|74.857
Nimbahera|Rajasthan|24.622|74.68
Siddhapur|Gujarat|23.918|72.372
Diphu|Assam|25.843|93.431
Attur|Tamil Nadu|11.594|78.601
Rayadrug|Andhra Pradesh|14.7|76.852
Rath|Uttar Pradesh|25.595|79.567
Cheruvannur|Kerala|11.19|75.828
Vriddhachalam|Tamil Nadu|11.518|79.324
Barh|Bihar|25.483|85.709
Shahada|Maharashtra|21.545|74.471
Dabra|Madhya Pradesh|25.886|78.332
Udumalaippettai|Tamil Nadu|10.588|77.248
Tiptur|Karnataka|13.256|76.478
Sahaswan|Uttar Pradesh|28.072|78.751
Wanparti|Telangana|16.367|78.069
Sirhind|Punjab|30.643|76.384
Bardoli|Gujarat|21.123|73.112
Mokameh|Bihar|25.397|85.922
Arambagh|West Bengal|22.883|87.783
Poonamalle|Tamil Nadu|13.049|80.115
Keonjhargarh|Odisha|21.632|85.597
Bhadravati|Maharashtra|20.1|79.114
Panruti|Tamil Nadu|11.777|79.553
Ilkal|Karnataka|15.959|76.114
Kiratpur|Uttar Pradesh|29.507|78.206
Vrindavan|Uttar Pradesh|27.581|77.697
Kodungallur|Kerala|10.233|76.195
Nedumangad|Kerala|8.603|77.001
Bangaon|Bihar|25.867|86.511
Narsimhapur|Madhya Pradesh|22.949|79.184
Ponnur|Andhra Pradesh|16.071|80.549
Kathua|Jammu and Kashmir|32.369|75.525
North Lakhimpur|Assam|27.235|94.104
Masaurhi Buzurg|Bihar|25.354|85.032
Nerkunram|Tamil Nadu|13.062|80.209
Shegaon|Maharashtra|20.793|76.699
Mandideep|Madhya Pradesh|23.082|77.533
Pachora|Maharashtra|20.667|75.353
Gobichettipalayam|Tamil Nadu|11.455|77.442
Gangoh|Uttar Pradesh|29.78|77.263
Itanagar|Arunachal Pradesh|27.087|93.61
Jaitpur|Haryana|28.506|77.33
Narasapur|Andhra Pradesh|16.434|81.698
Dhone|Andhra Pradesh|15.395|77.871
Rajgarh|Rajasthan|28.642|75.386
Ullal|Karnataka|12.806|74.861
Panna|Madhya Pradesh|24.721|80.188
Gola Gokarannath|Uttar Pradesh|28.078|80.471
Gohad|Madhya Pradesh|26.433|78.442
Wani|Maharashtra|20.055|78.953
Thiruvarur|Tamil Nadu|10.773|79.637
Upleta|Gujarat|21.74|70.283
Nuzvid|Andhra Pradesh|16.788|80.846
Lonavla|Maharashtra|18.753|73.406
Una|Gujarat|20.823|71.038
Sillod|Maharashtra|20.303|75.653
Sira|Karnataka|13.742|76.904
Chikhli|Maharashtra|20.351|76.258
Jhargram|West Bengal|22.454|86.995
Kagaznagar|Telangana|19.332|79.466
Bhatapara|Chhattisgarh|21.735|81.947
Kasibugga|Andhra Pradesh|18.759|84.416
Hasanpur|Uttar Pradesh|28.723|78.284
Lohardaga|Jharkhand|23.433|84.68
Jahangirabad|Uttar Pradesh|28.405|78.106
Sherkot|Uttar Pradesh|29.327|78.574
Katras|Jharkhand|23.797|86.298
Macherla|Andhra Pradesh|16.476|79.435
Naksalbari|West Bengal|26.683|88.22
Sankarankovil|Tamil Nadu|9.171|77.541
Mulbagal|Karnataka|13.164|78.394
Kandukur|Andhra Pradesh|15.215|79.904
Tiruvalla|Kerala|9.382|76.575
Roshanpura|Delhi|28.601|76.989
Ponnuru|Andhra Pradesh|16.066|80.552
Kollegal|Karnataka|12.155|77.111
Mukandpur|Delhi|28.739|77.183
Unjha|Gujarat|23.804|72.391
Chhibramau|Uttar Pradesh|27.149|79.501
Tilhar|Uttar Pradesh|27.963|79.738
Lunglei|Mizoram|22.892|92.742
Hoskote|Karnataka|13.071|77.798
Byasanagar|Odisha|20.956|86.126
Bada Barabil|Odisha|22.112|85.387
Samalkot|Andhra Pradesh|17.057|82.176
Karimganj|Assam|24.869|92.355
Bobbili|Andhra Pradesh|18.574|83.359
Mettur|Tamil Nadu|11.788|77.801
Sattenapalle|Andhra Pradesh|16.394|80.152
Tirurangadi|Kerala|11.043|75.923
Tennala|Kerala|10.993|75.935
Chakradharpur|Jharkhand|22.676|85.629
Sendhwa|Madhya Pradesh|21.686|75.096
Talegaon Dabhade|Maharashtra|18.735|73.676
Hiriyur|Karnataka|13.945|76.617
Anjangaon|Maharashtra|21.165|77.309
Charkhi Dadri|Haryana|28.592|76.272
Ujhani|Uttar Pradesh|28.003|79.008
Bankra|West Bengal|22.603|88.278
Dabhoi|Gujarat|22.183|73.433
Teghra|Bihar|25.49|85.94
Obra|Uttar Pradesh|24.419|82.988
Tiruvallur|Tamil Nadu|13.144|79.909
Mandapeta|Andhra Pradesh|16.863|81.929
Tirur|Kerala|10.914|75.921
Ropar|Punjab|30.969|76.527
Namakkal|Tamil Nadu|11.221|78.165
Arcot|Tamil Nadu|12.906|79.319
Laharpur|Uttar Pradesh|27.708|80.903
Viramgam|Gujarat|23.126|72.05
Islampur|West Bengal|26.265|88.19
Karad|Maharashtra|17.289|74.182
Yanam|Andhra Pradesh|16.733|82.214
Abu Road|Rajasthan|24.48|72.782
Raxaul|Bihar|26.98|84.851
Moonniyur|Kerala|11.06|75.903
Barwani|Madhya Pradesh|22.032|74.9
Kottayam|Kerala|9.587|76.521
Tiruttangal|Tamil Nadu|9.483|77.833
Petlad|Gujarat|22.477|72.8
Jalaun|Uttar Pradesh|26.145|79.337
Periya Semur|Tamil Nadu|11.361|77.689
Madhupur|Jharkhand|24.274|86.639
Dhuri|Punjab|30.369|75.868
Challakere|Karnataka|14.318|76.652
Etawa|Madhya Pradesh|24.183|78.203
Chiplun|Maharashtra|17.533|73.509
Mandla|Madhya Pradesh|22.599|80.371
Bhimunipatnam|Andhra Pradesh|17.89|83.452
Mawlai-Mawiong|Meghalaya|25.623|91.882
Kavanur|Tamil Nadu|12.996|80.075
Pithapuram|Andhra Pradesh|17.117|82.253
Kandi|West Bengal|23.959|88.04
Idappadi|Tamil Nadu|11.586|77.839
Sahibabad Daulotpur|Delhi|28.747|77.115
Punganuru|Andhra Pradesh|13.367|78.572
Ghatal|West Bengal|22.662|87.734
Jafarabad|Delhi|28.679|77.271
Sagar|Karnataka|14.165|75.029
Sihor|Gujarat|21.711|71.962
Mundka|Delhi|28.68|77.03
Deglur|Maharashtra|18.548|77.577
Madhepura|Bihar|25.921|86.793
Baramati|Maharashtra|18.152|74.578
Mahasamund|Chhattisgarh|21.107|82.095
Sidhi|Madhya Pradesh|24.404|81.879
Kasaragod|Kerala|12.498|74.99
Garhchiroli|Maharashtra|20.181|80.005
Puttur|Andhra Pradesh|13.442|79.553
Jalor|Rajasthan|25.346|72.616
Samana|Punjab|30.154|76.198
Razampeta|Andhra Pradesh|14.195|79.159
Wari|Maharashtra|21.153|79.008
Shella|Meghalaya|25.179|91.639
Palmaner|Andhra Pradesh|13.2|78.747
Deolali|Maharashtra|19.944|73.834
Kanakapura|Karnataka|12.546|77.42
Wokha|Nagaland|26.097|94.258
Umred|Maharashtra|20.854|79.325
Kalna|West Bengal|23.219|88.363
Pallichal|Kerala|8.45|77.026
Tandoni|Tamil Nadu|10.926|78.094
Parvatipuram|Andhra Pradesh|18.784|83.426
Kotharia|Gujarat|22.234|70.819
Ottapalam|Kerala|10.774|76.378
Didwana|Rajasthan|27.401|74.575
Begampur|Delhi|28.727|77.067
Gaddi Annaram|Telangana|17.367|78.524
Dumraon|Bihar|25.553|84.151
Nerupperichchal|Tamil Nadu|11.161|77.374
Jaggaiahpet|Andhra Pradesh|16.892|80.096
Rampur Hat|West Bengal|24.177|87.783
Khanapuram Haveli|Telangana|17.262|80.168
Goalpara|Assam|26.177|90.626
Tuni|Andhra Pradesh|17.359|82.546
Laxmangarh|Rajasthan|27.823|75.028
Shahpur|Karnataka|16.696|76.842
Bhongir|Telangana|17.515|78.886
Puttur|Karnataka|12.76|75.202
Ullagaram|Tamil Nadu|12.979|80.197
Sri Dungargarh|Rajasthan|28.096|74.009
Ayodhya|Uttar Pradesh|26.799|82.205
Mubarakpur|Uttar Pradesh|26.089|83.291
Amalapuram|Andhra Pradesh|16.579|82.006
Arsikere|Karnataka|13.315|76.257
Phaltan|Maharashtra|17.991|74.432
Ashta|Madhya Pradesh|23.017|76.722
Sandila|Uttar Pradesh|27.07|80.515
Vikarabad|Telangana|17.338|77.904
Baruipur|West Bengal|22.365|88.433
Choudwar|Odisha|20.539|85.915
Shahabad|Karnataka|17.131|76.944
Sultanganj|Bihar|25.238|86.736
Mandi Dabwali|Haryana|29.966|74.7
Konch|Uttar Pradesh|25.994|79.151
Baprola|Delhi|28.641|77.014
Venkatagiri|Andhra Pradesh|13.96|79.58
Dabhel|Dadra and Nagar Haveli and Daman and Diu|20.41|72.883
Biswan|Uttar Pradesh|27.496|80.996
Siruguppa|Karnataka|15.63|76.892
Kosi|Uttar Pradesh|27.794|77.437
Sironj|Madhya Pradesh|24.103|77.691
Jangaon|Telangana|17.726|79.152
Daudnagar|Bihar|25.035|84.401
Dandeli|Karnataka|15.267|74.617
Ramapuram|Tamil Nadu|13.032|80.182
Mudhol|Karnataka|16.334|75.283
Thodupuzha|Kerala|9.894|76.722
Devakottai|Tamil Nadu|9.947|78.823
Arwal|Bihar|25.243|84.666
Kaliyaganj|West Bengal|25.634|88.327
Nasirabad|Rajasthan|26.305|74.734
Khagaul|Bihar|25.579|85.046
Changanacheri|Kerala|9.442|76.536
Shorapur|Karnataka|16.521|76.757
Mandvi|Gujarat|22.833|69.352
Rajgangpur|Odisha|22.2|84.583
Ozar|Maharashtra|20.095|73.928
Peranampattu|Tamil Nadu|12.934|78.719
Gumla|Jharkhand|23.043|84.544
Ramnagar|Uttarakhand|29.392|79.128
Vazhakkala|Kerala|10.012|76.326
Shujalpur|Madhya Pradesh|23.407|76.71
Tirumangalam|Tamil Nadu|9.823|77.984
Sidlaghatta|Karnataka|13.389|77.864
Khurai|Madhya Pradesh|24.044|78.33
Hilsa|Bihar|25.316|85.282
Rampura Phul|Punjab|30.276|75.243
Fatwa|Bihar|25.51|85.305
Tundla|Uttar Pradesh|27.215|78.237
Mannarakkat|Kerala|10.992|76.464
Metpalle|Telangana|18.847|78.626
Naya Gaon|Punjab|30.775|76.793
Repalle|Andhra Pradesh|16.018|80.83
Hunsur|Karnataka|12.304|76.293
Nanjangud|Karnataka|12.118|76.684
Forbesganj|Bihar|26.302|87.266
Nithari|Delhi|28.705|77.053
Sunabeda|Odisha|18.728|82.829
Gajraula|Uttar Pradesh|28.846|78.24
Virapandi|Tamil Nadu|11.062|77.351
Dahanu|Maharashtra|19.968|72.713
Rasipuram|Tamil Nadu|11.46|78.186
Salur|Andhra Pradesh|18.517|83.206
Bhabhua|Bihar|25.041|83.608
Hodal|Haryana|27.892|77.367
Bhadrachalam|Telangana|17.669|80.889
Aonla|Uttar Pradesh|28.274|79.165
Tirupparangunram|Tamil Nadu|9.882|78.073
Chatra|Jharkhand|24.206|84.871
Khagaria|Bihar|25.502|86.467
Dhampur|Uttar Pradesh|29.309|78.511
Phalodi|Rajasthan|27.131|72.368
Gangakher|Maharashtra|18.97|76.749
Sardhana|Uttar Pradesh|29.145|77.614
Nohar|Rajasthan|29.183|74.771
Yeola|Maharashtra|20.042|74.489
Bhaisa|Telangana|19.113|77.963
Perintalmanna|Kerala|10.977|76.225
Jugsalai|Jharkhand|22.777|86.183
Perambalur|Tamil Nadu|11.233|78.883
Baduria|West Bengal|22.744|88.787
Gudalur|Tamil Nadu|11.521|76.481
Kizhake Chalakudi|Kerala|10.301|76.338
Narkatiaganj|Bihar|27.104|84.462
Peddapuram|Andhra Pradesh|17.077|82.138
Majalgaon|Maharashtra|19.155|76.21
Daund|Maharashtra|18.465|74.584
Kapadvanj|Gujarat|23.023|73.071
Kotputli|Rajasthan|27.702|76.199
Dyane|Maharashtra|20.567|74.528
Bail-Hongal|Karnataka|15.814|74.859
Biaora|Madhya Pradesh|23.921|76.911
Naugachhia|Bihar|25.388|87.099
Kanuru|Andhra Pradesh|16.498|80.691
Dehu Road|Maharashtra|18.682|73.732
Piparia|Madhya Pradesh|22.757|78.355
Barpeta|Assam|26.323|91.006
Gooty|Andhra Pradesh|15.118|77.638
Tamluk|West Bengal|22.301|87.926
Vengara|Kerala|11.051|75.978
Jaisingpur|Maharashtra|16.776|74.554
Nangal|Punjab|31.39|76.376
Jasdan|Gujarat|22.037|71.208
Godda|Jharkhand|24.827|87.213
Bikramganj|Bihar|25.211|84.255
Morar|Madhya Pradesh|26.226|78.225
Jhajjar|Haryana|28.606|76.656
Ramnagar|Bihar|27.164|84.323
Nihtaur|Uttar Pradesh|29.324|78.387
Mahnar Bazar|Bihar|25.61|85.481
Vite|Maharashtra|17.273|74.538
Gumia|Jharkhand|23.797|85.825
Anakaputhur|Tamil Nadu|12.983|80.126
Tanalur|Kerala|10.951|75.91
Bhinmal|Rajasthan|24.999|72.271
Sadasivpet|Telangana|17.619|77.953
Bakhtiarpur|Bihar|25.456|85.533
Jalandhar Cantonment|Punjab|31.294|75.62
Athani|Karnataka|16.726|75.064
Warud|Maharashtra|21.471|78.27
Wankaner|Gujarat|22.612|70.944
Churachandpur|Manipur|24.334|93.67
Dungarpur|Rajasthan|23.843|73.715
Chhaya|Gujarat|21.629|69.634
Dumka|Jharkhand|24.268|87.249
Gadarwara|Madhya Pradesh|22.924|78.785
Pithoragarh|Uttarakhand|29.584|80.21
Ballia|Bihar|25.421|86.314
Bihta|Bihar|25.559|84.871
Atrauli|Uttar Pradesh|28.03|78.286
Walajapet|Tamil Nadu|12.925|79.366
Koraput|Odisha|18.812|82.71
Umarkhed|Maharashtra|19.601|77.689
Gudalur|Tamil Nadu|9.678|77.249
Kunnamangalam|Kerala|11.305|75.878
Valasaravakkam|Tamil Nadu|13.044|80.172
Jodhpur|Gujarat|21.902|70.033
Alangad|Kerala|10.102|76.291
Alengad|Kerala|10.119|76.302
Punalur|Kerala|9.02|76.923
Vikramasingapuram|Tamil Nadu|8.715|77.39
Vattiyurkavu|Kerala|8.525|76.989
Padrauna|Uttar Pradesh|26.904|83.981
Ambah|Madhya Pradesh|26.704|78.227
Komalapuram|Kerala|9.542|76.342
Mattanur|Kerala|11.93|75.572
Harpanahalli|Karnataka|14.788|75.989
Kendraparha|Odisha|20.502|86.422
Tighri|Delhi|28.512|77.241
Pallikal|Kerala|11.137|75.926
Selu|Maharashtra|19.455|76.441
Medak|Telangana|18.045|78.261
Patancheru|Telangana|17.533|78.264
Chhatarpur|Delhi|28.498|77.183
Dondaicha|Maharashtra|21.324|74.568
Jamner|Maharashtra|20.809|75.778
Burla|Odisha|21.51|83.873
Porur|Tamil Nadu|13.036|80.158
Nellikkuppam|Tamil Nadu|11.775|79.67
Padra|Gujarat|22.24|73.085
Kawardha|Chhattisgarh|22.009|81.231
Gulaothi|Uttar Pradesh|28.589|77.793
Joda|Odisha|22.017|85.422
Seohara|Uttar Pradesh|29.209|78.588
Warora|Maharashtra|20.229|79.003
Manvi|Karnataka|15.991|77.05
Kurseong|West Bengal|26.883|88.277
Manglaur|Uttarakhand|29.791|77.878
Nilambur|Kerala|11.273|76.226
Ganj Dundwara|Uttar Pradesh|27.733|78.941
Nanpara|Uttar Pradesh|27.865|81.5
Khordha|Odisha|20.183|85.616
Atarra|Uttar Pradesh|25.286|80.572
Barbigha|Bihar|25.217|85.733
Merta|Rajasthan|26.649|74.034
Jammalamadugu|Andhra Pradesh|14.847|78.383
Garhwa|Jharkhand|24.16|83.808
Nawanshahr|Punjab|31.125|76.116
Ranavav|Gujarat|21.687|69.745
Banka|Bihar|24.881|86.923
Thoubal|Manipur|24.639|93.996
Mahmudabad|Uttar Pradesh|27.292|81.118
Milavittan|Tamil Nadu|8.819|78.091
Pakur|Jharkhand|24.639|87.842
Cherthala|Kerala|9.684|76.336
Nayudupet|Andhra Pradesh|13.907|79.895
Farrukhnagar|Telangana|17.078|78.203
Rampura|Punjab|30.256|75.241
Chirakkal|Kerala|11.913|75.361
Chirkunda|Jharkhand|23.748|86.788
Coonoor|Tamil Nadu|11.35|76.794
Pandhurna|Madhya Pradesh|21.596|78.526
Shertallai|Kerala|9.686|76.34
Kodur|Kerala|11.015|76.07
Giddarbaha|Punjab|30.2|74.666
Meddappakkam|Tamil Nadu|12.917|80.194
Nandikotkur|Andhra Pradesh|15.857|78.266
Khalilabad|Uttar Pradesh|26.773|83.072
Chittaranjan|West Bengal|23.857|86.903
Pathardih|Jharkhand|23.666|86.432
Champa|Chhattisgarh|22.035|82.642
Mehkar|Maharashtra|20.151|76.568
Dhanpuri|Madhya Pradesh|23.185|81.555
Sundergarh|Odisha|22.117|84.033
Dig|Rajasthan|27.472|77.326
Tumsar|Maharashtra|21.383|79.733
Rameswaram|Tamil Nadu|9.289|79.313
Bangarapet|Karnataka|12.991|78.178
Tanda|Uttar Pradesh|28.976|78.942
Visharam|Tamil Nadu|12.918|79.278
Thiruthani|Tamil Nadu|13.176|79.616
Digras|Maharashtra|20.104|77.719
Maradu|Kerala|9.937|76.324
Bandikui|Rajasthan|27.051|76.573
Dowleswaram|Andhra Pradesh|16.948|81.78
Balapur|Maharashtra|20.666|76.774
Tondalam|Tamil Nadu|11.501|76.35
Jawaharnagar|Telangana|17.51|78.566
Homnabad|Karnataka|17.771|77.125
Memari|West Bengal|23.177|88.097
Nandura|Maharashtra|20.834|76.459
Kottangara|Kerala|8.924|76.647
Angul|Odisha|20.841|85.102
Kottakkal|Kerala|11.001|76.006
Libaspur|Delhi|28.751|77.147
Dalli Rajhara|Chhattisgarh|20.586|81.075
Kalpi|Uttar Pradesh|26.117|79.733
Jintur|Maharashtra|19.612|76.687
Daman|Dadra and Nagar Haveli and Daman and Diu|20.414|72.832
Ramnagar|Uttar Pradesh|25.269|83.03
Anekal|Karnataka|12.711|77.696
Akkarampalle|Andhra Pradesh|13.65|79.42
Nidadavole|Andhra Pradesh|16.906|81.672
Raisen|Madhya Pradesh|23.33|77.781
Guduvancheri|Tamil Nadu|12.845|80.061
Varangaon|Maharashtra|21.018|75.91
Sihora|Madhya Pradesh|23.487|80.104
Chidawa|Rajasthan|28.239|75.64
Ahmadpur|Maharashtra|18.706|76.937
Olavanna|Kerala|11.218|75.832
Gobardanga|West Bengal|22.877|88.755
Melmadai|Tamil Nadu|9.926|78.15
Saint Thomas Mount|Tamil Nadu|13.003|80.196
Yellandu|Telangana|17.591|80.322
Haflong|Assam|25.165|93.017
Polavaram|Andhra Pradesh|17.247|81.644
Kanuru|Andhra Pradesh|16.286|81.255
Bodupal|Telangana|17.419|78.584
Ramachandrapuram|Andhra Pradesh|16.836|82.029
Panachikkad|Kerala|9.53|76.541
Shoranur|Kerala|10.762|76.271
Pallikaranai|Tamil Nadu|12.938|80.215
Kandhla|Uttar Pradesh|29.321|77.271
Barwala|Haryana|29.367|75.908
Nilithi|Delhi|28.652|77.056
Jambusar|Gujarat|22.052|72.801
Varkala|Kerala|8.733|76.717
Katol|Maharashtra|21.274|78.586
Kopali|Jharkhand|22.837|86.192
Sainthia|West Bengal|23.948|87.68
Choornikkara|Kerala|10.088|76.341
Perungudi|Tamil Nadu|12.961|80.241
Kamal Pur Majra Burari|Delhi|28.747|77.194
Jiwanpur|Uttar Pradesh|28.715|77.285
Barhiya|Bihar|25.288|86.021
Sojat|Rajasthan|25.925|73.666
Kalimpong|West Bengal|27.035|88.631
Periyakulam|Tamil Nadu|10.123|77.544
Simdega|Jharkhand|22.615|84.502
Bishrampur|Jharkhand|24.253|83.925
Kottuvalli|Kerala|10.111|76.246
Bairagnia|Bihar|26.741|85.273
Diglipur|Andaman and Nicobar|13.267|93
Panipat Taraf Ansar|Haryana|29.412|76.955
Ranjangaon S|Maharashtra|19.844|75.215
Kakkodi|Kerala|11.32|75.802
Mahbubabad|Telangana|17.597|80.002
Perumbaikad|Kerala|9.618|76.531
Arvi|Maharashtra|20.996|78.229
Parasia|Madhya Pradesh|22.191|78.759
Sivaganga|Tamil Nadu|9.847|78.484
Limbdi|Gujarat|22.565|71.811
Chavara|Kerala|8.967|76.542
Dahegam|Gujarat|23.169|72.822
Shahabad|Haryana|30.168|76.871
Jaspur|Uttarakhand|29.279|78.828
Than|Gujarat|22.574|71.199
Baola|Gujarat|22.828|72.364
Khekra|Uttar Pradesh|28.866|77.284
Bhupalpally|Telangana|18.429|79.864
Dinhata|West Bengal|26.135|89.461
Aland|Karnataka|17.564|76.569
Kumbalangy|Kerala|9.88|76.284
Naini Tal|Uttarakhand|29.397|79.447
Idar|Gujarat|23.841|73.001
Chinnamanur|Tamil Nadu|9.84|77.381
Bhawani Mandi|Madhya Pradesh|24.416|75.835
Kyathampalle|Telangana|19.668|78.529
Sikandra Rao|Uttar Pradesh|27.689|78.38
Palladam|Tamil Nadu|10.992|77.286
Razam|Andhra Pradesh|18.449|83.66
Jajpur|Odisha|20.849|86.337
Jora|Madhya Pradesh|26.342|77.809
Canning|West Bengal|22.314|88.665
Khairabad|Uttar Pradesh|27.527|80.755
Pratapgarh|Rajasthan|24.032|74.782
Dhaka|Bihar|26.675|85.167
Kannad|Maharashtra|20.257|75.138
Nathdwara|Rajasthan|24.938|73.824
Abdu Rahiman Nagar|Kerala|11.07|75.939
Golaghat|Assam|26.512|93.96
Kekri|Rajasthan|25.971|75.15
Barauli|Bihar|26.381|84.587
Mahe|Kerala|11.702|75.535
Diamond Harbour|West Bengal|22.193|88.189
Surampatti|Tamil Nadu|11.327|77.711
Baghpat|Uttar Pradesh|28.945|77.219
Bar Bigha|Bihar|25.219|85.733
Narayanpet|Telangana|16.748|77.495
Khambhaliya|Gujarat|22.207|69.65
Bilara|Rajasthan|26.181|73.706
Trikonavattam|Kerala|8.89|76.666
Rajgir|Bihar|25.028|85.421
Kudappanakkunnu|Kerala|8.551|76.961
Paithan|Maharashtra|19.475|75.386
Kodinar|Gujarat|20.794|70.702
Pileru|Andhra Pradesh|13.656|78.939
Pirayiri|Kerala|10.765|76.632
Ramganj Mandi|Rajasthan|24.646|75.943
Vaijapur|Maharashtra|19.927|74.728
Kannamangalam|Kerala|11.075|75.985
Saundatti|Karnataka|15.766|75.118
Jaggayyapeta|Andhra Pradesh|16.894|80.098
Peddapalli|Telangana|18.614|79.374
Dhupgari|West Bengal|26.589|89.007
Triprangod|Kerala|10.842|75.949
Chakan|Maharashtra|18.761|73.864
Bharthana|Uttar Pradesh|26.752|79.222
Patti|Punjab|31.281|74.859
Jalarpet|Tamil Nadu|12.57|78.573
Vadgaon|Maharashtra|20.376|78.113
Talcher|Odisha|20.949|85.234
Thottada|Kerala|11.838|75.421
Kalliyoor|Kerala|8.431|77.013
Arantangi|Tamil Nadu|10.172|78.991
Athiyannur|Kerala|8.393|77.064
Icchannur|Kerala|11.361|75.778
Sherghati|Bihar|24.559|84.792
Bhadra|Rajasthan|29.103|75.171
Jhajha|Bihar|24.771|86.379
Ghatsila|Jharkhand|22.585|86.477
Dharmanagar|Tripura|24.367|92.167
Kayalpattinam|Tamil Nadu|8.571|78.12
Nowgong|Madhya Pradesh|25.061|79.441
Savanur|Karnataka|14.973|75.337
Naila|Chhattisgarh|22.021|82.567
Nannambra|Kerala|10.992|75.908
Manapparai|Tamil Nadu|10.608|78.426
Boyampalaiyam|Tamil Nadu|11.149|77.354
Kallakkurichchi|Tamil Nadu|11.74|78.959
Kulathummal|Kerala|8.507|77.082
Ettumanur|Kerala|9.669|76.559
Ghatampur|Uttar Pradesh|26.153|80.168
Channarayapatna|Karnataka|12.906|76.388
Akividu|Andhra Pradesh|16.582|81.381
Kovvur|Andhra Pradesh|17.016|81.729
Vellakkovil|Tamil Nadu|10.946|77.712
Sabalgarh|Madhya Pradesh|26.249|77.408
Bhalki|Karnataka|18.044|77.206
Kattipparutti|Kerala|10.874|76.053
Murtajapur|Maharashtra|20.733|77.367
Peringathur|Kerala|11.714|75.586
Solan|Himachal Pradesh|30.909|77.109
Nadapuram|Kerala|11.685|75.655
Gursahaiganj|Uttar Pradesh|27.115|79.732
Maihar|Madhya Pradesh|24.266|80.761
Bantval|Karnataka|12.89|75.035
Pallipalayam|Tamil Nadu|11.365|77.762
Mapusa|Goa|15.591|73.809
Taki|West Bengal|22.589|88.933
Akalkot|Maharashtra|17.525|76.206
Maner|Bihar|25.646|84.873
Malur|Karnataka|13.003|77.938
Bakhri|Bihar|25.599|86.261
Mayyanad|Kerala|8.837|76.645
Mappilaiurani|Tamil Nadu|8.836|78.135
Melur|Tamil Nadu|10.032|78.339
Hasimara|West Bengal|26.747|89.354
Sathupalli|Telangana|17.25|80.869
Puranpur|Uttar Pradesh|28.513|80.148
Akluj|Maharashtra|17.892|75.021
Bansi|Uttar Pradesh|27.177|82.934
Bilaspur|Uttar Pradesh|28.887|79.27
Vadavalli|Tamil Nadu|11.025|76.897
Thakurdwara|Uttar Pradesh|29.192|78.862
Amudalavalasa|Andhra Pradesh|18.41|83.903
Vyara|Gujarat|21.111|73.394
Bhavani|Tamil Nadu|11.445|77.682
Samalkha|Haryana|29.235|77.013
Lakkanahalli|Tamil Nadu|12.112|78.154
Porsa|Madhya Pradesh|26.674|78.371
Kadungalur|Kerala|10.095|76.321
Kalappatti|Tamil Nadu|11.079|77.037
Anandpur|Odisha|21.214|86.125
Chaklasi|Gujarat|22.653|72.945
Radhanpur|Gujarat|23.832|71.605
Murshidabad|West Bengal|24.184|88.272
Manakunnam|Kerala|9.886|76.373
Bhachau|Gujarat|23.299|70.343
Jalalabad|Punjab|30.606|74.257
Kurinjippadi|Tamil Nadu|11.55|79.591
Sedam|Karnataka|17.179|77.29
Vadasinor|Gujarat|22.957|73.335
Kampli|Karnataka|15.406|76.6
Karo|Jharkhand|23.785|85.978
Tirkadavur|Kerala|8.924|76.591
Jogbani|Bihar|26.399|87.265
Mukondapalli|Tamil Nadu|12.751|77.802
Sirohi|Rajasthan|24.888|72.848
Aroor|Kerala|9.869|76.305
Othukkungal|Kerala|11.028|76.029
Ghosi|Uttar Pradesh|26.106|83.539
Sumerpur|Rajasthan|25.154|73.082
Pehowa|Haryana|29.979|76.582
Karakkad|Kerala|10.588|76.039
Nurpur|Uttar Pradesh|29.15|78.408
Revelganj|Bihar|25.79|84.636
Betamcherla|Andhra Pradesh|15.451|78.148
Belpahar|Odisha|21.822|83.846
Chika|Haryana|30.049|76.343
Paravur Tekkumbhagam|Kerala|8.795|76.668
Tuvagudi|Tamil Nadu|10.747|78.821
Dwarka|Gujarat|22.239|68.968
Kotamangalam|Kerala|10.064|76.628
Katpadi|Tamil Nadu|12.97|79.145
Rangat|Andaman and Nicobar|12.506|92.915
Sagauli|Bihar|26.764|84.743
Rahuri|Maharashtra|19.391|74.65
Sanawad|Madhya Pradesh|22.174|76.07
Kondapalle|Andhra Pradesh|16.62|80.542
Vetapalem|Andhra Pradesh|15.785|80.307
Sangaria|Rajasthan|29.799|74.467
Jalesar|Uttar Pradesh|27.473|78.303
Nattakam|Kerala|9.545|76.514
Palia Kalan|Uttar Pradesh|28.432|80.581
Bayana|Rajasthan|26.908|77.29
Rajula|Gujarat|21.038|71.444
Bodh Gaya|Bihar|24.698|84.987
Keru|Rajasthan|26.192|73.044
Kollancode|Tamil Nadu|8.289|77.108
Kilakarai|Tamil Nadu|9.232|78.785
Kumhari|Chhattisgarh|21.267|81.517
Chikodi|Karnataka|16.429|74.586
Khairtal|Rajasthan|27.804|76.639
Pathanamthitta|Kerala|9.267|76.783
Chorod|Kerala|11.628|75.591
Nandigama|Andhra Pradesh|16.772|80.286
Indi|Karnataka|17.177|75.953
Kondli|Delhi|28.612|77.327
Nildoh|Maharashtra|21.111|78.989
Kabnur|Maharashtra|16.702|74.439
Malavalli|Karnataka|12.386|77.061
Suluru|Andhra Pradesh|13.7|80.017
Kaman|Rajasthan|27.658|77.269
Chetwayi|Kerala|10.529|76.048
Nongthymmai|Meghalaya|25.564|91.906
Shahbazpur|Bihar|26.305|87.289
Wadi|Karnataka|17.052|76.99
Tirupati NMA|Andhra Pradesh|13.632|79.486
Gauribidanur|Karnataka|13.611|77.517
Tasgaon|Maharashtra|17.037|74.602
Agar|Madhya Pradesh|23.712|76.016
Rajakilpakkam|Tamil Nadu|12.919|80.17
Gharonda Neemka Bangar|Delhi|28.616|77.288
Dibai|Uttar Pradesh|28.209|78.262
Robertsganj|Uttar Pradesh|24.689|83.068
Pen|Maharashtra|18.737|73.096
Tarikere|Karnataka|13.71|75.814
Maudaha|Uttar Pradesh|25.683|80.114
Sathyamangalam|Tamil Nadu|11.505|77.238
Gharaunda|Haryana|29.537|76.971
Cheyyar|Tamil Nadu|12.661|79.543
Sonepur|Bihar|25.696|85.167
Niwai|Rajasthan|26.361|75.918
Gogri Jamalpur|Bihar|25.411|86.659
Bilasipara|Assam|26.233|90.234
Nangli Sakrawat|Delhi|28.622|76.992
Satana|Maharashtra|20.595|74.203
Rawatbhata|Rajasthan|24.93|75.592
Ellenabad|Haryana|29.453|74.661
Wanadongri|Maharashtra|21.094|78.973
Parola|Maharashtra|20.881|75.119
Pathri|Maharashtra|19.259|76.434
Bopal|Gujarat|23.033|72.467
Chettipalaiyam|Tamil Nadu|11.167|77.335
Talattala|Kerala|8.874|76.672
Jhalrapatan|Rajasthan|24.542|76.172
Zira|Punjab|30.968|74.991
Leh|Ladakh|34.165|77.584
Kanker|Chhattisgarh|20.272|81.492
Sarangpur|Madhya Pradesh|23.567|76.473
Sandur|Karnataka|15.086|76.547
Bangarmau|Uttar Pradesh|26.891|80.212
Kanigiri U|Andhra Pradesh|15.406|79.507
Jaito|Punjab|30.451|74.892
Dongargarh|Chhattisgarh|21.189|80.755
Phulbani|Odisha|20.481|84.231
Malayinkeezhu|Kerala|8.49|77.037
Attingal|Kerala|8.696|76.815
Perunkalattu|Tamil Nadu|12.918|80.082
Morsi|Maharashtra|21.34|78.013
Pilibangan|Rajasthan|29.45|74.101
Nelamangala|Karnataka|13.1|77.394
Sindgi|Karnataka|16.919|76.234
Vettur|Kerala|8.717|76.726
Bhadgaon|Maharashtra|20.669|75.229
Ratia|Haryana|29.69|75.577
Sirur|Maharashtra|18.828|74.375
Ashta|Maharashtra|16.949|74.409
Lalganj|Bihar|25.869|85.174
Tinnanur|Tamil Nadu|13.114|80.027
Bandipura|Jammu and Kashmir|34.417|74.643
Babarpur|Delhi|28.688|77.286
Pujali|West Bengal|22.468|88.145
Garhmuktesar|Uttar Pradesh|28.787|78.102
Bahadurganj|Bihar|26.262|87.824
Nakodar|Punjab|31.126|75.475
Lunavada|Gujarat|23.128|73.61
Vazhayur|Kerala|11.217|75.9
Hojai|Assam|26.003|92.856
Akbarpur|Uttar Pradesh|26.43|82.534
Pipar|Rajasthan|26.384|73.544
Lanka|Assam|25.929|92.949
Tuensang|Nagaland|26.267|94.824
Vuyyuru|Andhra Pradesh|16.363|80.844
Lakshmeshwar|Karnataka|15.127|75.469
Kumta|Karnataka|14.428|74.419
Yaval|Maharashtra|21.168|75.698
Tilda Newra|Chhattisgarh|21.553|81.802
Kattivakkam|Tamil Nadu|13.217|80.317
Peringottupulam|Kerala|11.027|76.099
Sohna|Haryana|28.247|77.065
Patamundai|Odisha|20.578|86.561
Kodaikanal|Tamil Nadu|10.239|77.489
Ichchapuram|Andhra Pradesh|19.114|84.687
Daryapur|Maharashtra|20.925|77.326
Chunar|Uttar Pradesh|25.128|82.882
Aminpur|Telangana|17.524|78.323
Mungeli|Chhattisgarh|22.066|81.685
Barnagar|Madhya Pradesh|23.049|75.378
Purna|Maharashtra|19.182|77.026
Khunti|Jharkhand|23.076|85.278
Nargund|Karnataka|15.723|75.387
Parappur|Kerala|11.012|75.995
Neem ka Thana|Rajasthan|27.74|75.787
Vilappil|Kerala|8.522|77.04
Nilanga|Maharashtra|18.117|76.753
Naharlagun|Arunachal Pradesh|27.105|93.695
Boisar|Maharashtra|19.804|72.756
Ausa|Maharashtra|18.247|76.499
Sadabad|Uttar Pradesh|27.438|78.038
Bindki|Uttar Pradesh|26.036|80.576
Mahalingpur|Karnataka|16.389|75.109
Ravu|Madhya Pradesh|22.637|75.815
Malpura|Rajasthan|26.284|75.365
Wai|Maharashtra|17.953|73.891
Bramhapuri|Maharashtra|20.611|79.861
Shikaripura|Karnataka|14.27|75.356
Shirdi|Maharashtra|19.766|74.477
Neduva|Kerala|11.057|75.867
Venganoor|Kerala|8.396|77.003
Ramanattukara|Kerala|11.178|75.869
Mokokchung|Nagaland|26.325|94.518
Pinjaur|Haryana|30.799|76.918
Partur|Maharashtra|19.599|76.215
Dindarpur|Delhi|28.598|76.992
Talakkad|Kerala|10.885|75.931
Krishnarajasagara|Karnataka|12.44|76.383
Jhabua|Madhya Pradesh|22.768|74.591
Madipakkam|Tamil Nadu|12.962|80.199
Karala|Delhi|28.735|77.035
Gariadhar|Gujarat|21.539|71.577
Kakrala|Uttar Pradesh|27.893|79.195
Bidasar|Rajasthan|27.836|74.318
Lahar|Madhya Pradesh|26.194|78.941
Ambasamudram|Tamil Nadu|8.711|77.452
Islampur|Bihar|25.141|85.206
Kaipamangalam|Kerala|10.335|76.139
Medchal|Telangana|17.63|78.481
Ganaur|Haryana|29.13|77.018
Sholinganallur|Tamil Nadu|12.89|80.231
Kovur|Andhra Pradesh|14.501|79.985
Tuljapur|Maharashtra|18.008|76.07
Barpeta Road|Assam|26.503|90.969
Uravakonda|Andhra Pradesh|14.944|77.255
Babina|Uttar Pradesh|25.239|78.47
Rafiganj|Bihar|24.818|84.635
Umarga|Maharashtra|17.838|76.623
Igatpuri|Maharashtra|19.695|73.563
Perumanna|Kerala|11.253|75.891
Budhana|Uttar Pradesh|29.288|77.475
Lingsugur|Karnataka|16.159|76.522
Rajpipla|Gujarat|21.867|73.5
Dharangaon|Maharashtra|21.012|75.274
Mahemdavad|Gujarat|22.824|72.755
Karamsad|Gujarat|22.542|72.904
Surandai|Tamil Nadu|8.976|77.419
Manali|Tamil Nadu|13.167|80.267
Waris Aliganj|Bihar|25.017|85.641
Pulgaon|Maharashtra|20.722|78.321
Usilampatti|Tamil Nadu|9.969|77.786
Puzhathi|Kerala|11.901|75.389
Perunad|Kerala|8.949|76.643
Karamadai|Tamil Nadu|11.241|76.96
Giddalur|Andhra Pradesh|15.374|78.926
Atmakur|Andhra Pradesh|15.881|78.587
Pappinissheri|Kerala|11.957|75.34
Vijapur|Gujarat|23.562|72.749
Rawatsar|Rajasthan|29.267|74.403
Dubrajpur|West Bengal|23.79|87.376
Karumattampatti|Tamil Nadu|11.109|77.182
Jalalabad|Uttar Pradesh|27.726|79.655
Marancheri|Kerala|10.741|75.971
Podaturpet|Tamil Nadu|13.282|79.485
Shahabad|Uttar Pradesh|28.567|79.01
Peruvallur|Kerala|11.105|75.933
Rairangpur|Odisha|22.267|86.174
Sirkazhi|Tamil Nadu|11.237|79.736
Kichha|Uttarakhand|28.912|79.52
Vijayapura|Karnataka|13.297|77.802
Hebbagodi|Karnataka|12.826|77.681
Chemancheri|Kerala|11.405|75.724
Erattupetta|Kerala|9.688|76.779
Ramdurg|Karnataka|15.946|75.298
Jamadoba|Jharkhand|23.717|86.4
Safidon|Haryana|29.406|76.67
Bolarum|Telangana|17.556|78.348
Bareli|Madhya Pradesh|23.004|78.23
Eramala|Kerala|11.686|75.591
Shikarpur|Uttar Pradesh|28.281|78.014
Sankeshwar|Karnataka|16.256|74.482
Karjat|Maharashtra|18.911|73.323
Bakhtiyarpur|Bihar|25.462|85.532
Bagasra|Gujarat|21.487|70.955
Villiappally|Kerala|11.625|75.629
Aymanam|Kerala|9.607|76.501
Angamali|Kerala|10.191|76.388
Villianur|Puducherry|11.914|79.756
Manipal|Karnataka|13.35|74.783
Lalsot|Rajasthan|26.559|76.329
Mehidpur|Madhya Pradesh|23.489|75.658
Soyagaon|Maharashtra|20.552|74.507
Sangola|Maharashtra|17.439|75.194
Vedaraniyam|Tamil Nadu|10.372|79.851
Kuruvattur|Kerala|11.336|75.835
Muddebihal|Karnataka|16.338|76.132
Navapur|Maharashtra|21.162|73.794
Khachrod|Madhya Pradesh|23.423|75.282
Yanamalakuduru|Andhra Pradesh|16.485|80.668
Malajkhand|Madhya Pradesh|22.052|80.716
Vapi INA|Gujarat|20.36|72.931
Kunigal|Karnataka|13.023|77.025
Kadur|Karnataka|13.553|76.012
Chelambra|Kerala|11.151|75.872
Hamirpur|Uttar Pradesh|25.955|80.148
Risod|Maharashtra|19.977|76.788
Kokrajhar|Assam|26.401|90.273
Nawabganj|Uttar Pradesh|28.541|79.635
Kalka|Himachal Pradesh|30.84|76.941
Kagal|Maharashtra|16.577|74.315
Parassala|Tamil Nadu|8.339|77.154
Titlagarh|Odisha|20.29|83.152
Begamganj|Madhya Pradesh|23.599|78.341
Nagalapuram|Andhra Pradesh|13.388|79.796
Jamkhed|Maharashtra|18.735|75.313
Fatehpur|Uttar Pradesh|27.173|81.211
Elampalloor|Kerala|8.956|76.674
Jayamkondacholapuram|Tamil Nadu|11.213|79.364
Tudiyalur|Tamil Nadu|11.082|76.945
Alankod|Kerala|10.746|76.035
Shahpura|Rajasthan|27.391|75.96
Elayavur|Kerala|11.889|75.412
Guledagudda|Karnataka|16.05|75.79
Iramallur|Kerala|10.062|76.572
Piro|Bihar|25.332|84.404
Guskhara|West Bengal|23.493|87.735
Umreth|Gujarat|22.699|73.116
Narsipatnam|Andhra Pradesh|17.667|82.612
Bahjoi|Uttar Pradesh|28.395|78.627
Dharmabad|Maharashtra|18.891|77.849
Chockli|Kerala|11.727|75.555
Vemalwada|Telangana|18.465|78.869
Colgong|Bihar|25.263|87.233
Basudebpur|Odisha|21.12|86.729
Rajakhera|Rajasthan|26.898|78.171
Hailakandi|Assam|24.684|92.561
Jagatsinghapur|Odisha|20.256|86.171
Gevrai|Maharashtra|19.264|75.75
Madikeri|Karnataka|12.426|75.738
Kopaganj|Uttar Pradesh|26.019|83.566
Thana Bhawan|Uttar Pradesh|29.586|77.418
Pundri|Haryana|29.761|76.56
Vagholi|Maharashtra|18.582|73.983
Chand Chaur|Bihar|25.728|85.787
Birmitrapur|Odisha|22.4|84.767
Chaksu|Rajasthan|26.605|75.948
Darsi|Andhra Pradesh|15.77|79.679
Zaidpur|Uttar Pradesh|26.831|81.329
Remuna|Odisha|21.528|86.872
Puthenvelikara|Kerala|10.185|76.245
Amli|Dadra and Nagar Haveli and Daman and Diu|20.283|73.017
Anupgarh|Rajasthan|29.191|73.209
Salaya|Gujarat|22.31|69.604
Idangansalai|Tamil Nadu|11.627|77.989
Kosamba|Gujarat|21.462|72.958
Basavana Bagevadi|Karnataka|16.573|75.972
Muhammadabad|Uttar Pradesh|25.619|83.756
Lakhyabad|West Bengal|23.667|86.667
Aya Nagar|Delhi|28.472|77.133
Umaria|Madhya Pradesh|23.525|80.837
Chanderi|Madhya Pradesh|24.713|78.138
Manendragarh|Chhattisgarh|23.213|82.202
Ramgarh|Rajasthan|28.171|74.98
Bhadasar|Rajasthan|28.315|74.29
Srvanampatti|Tamil Nadu|11.076|77.004
Patratu|Jharkhand|23.665|85.303
Bhokar|Maharashtra|19.219|77.67
Sanchor|Rajasthan|24.754|71.773
Kurumbapet|Puducherry|11.94|79.771
Kaimganj|Uttar Pradesh|27.554|79.335
Bamaur|Madhya Pradesh|26.339|78.101
Janjgir|Chhattisgarh|22.009|82.578
Egra|West Bengal|21.899|87.538
Bihariganj|Bihar|25.734|86.988
Mushabani|Jharkhand|22.511|86.457
Udaipur|Tripura|23.533|91.483
Dighwara|Bihar|25.744|85.01
Ngur|Mizoram|23.538|93.373
Garhakota|Madhya Pradesh|23.779|79.143
Vengola Kizhakkumbagam|Kerala|10.064|76.476
Mamun|Punjab|32.282|75.698
Nanjikkottai|Tamil Nadu|10.729|79.142
Bijuri|Madhya Pradesh|23.252|82.117
Ghugus|Maharashtra|19.938|79.112
Taranagar|Rajasthan|28.669|75.032
Nepanagar|Madhya Pradesh|21.454|76.393
Badepalli|Telangana|16.755|78.144
Nautanwa|Uttar Pradesh|27.427|83.418
Pirzadaguda|Telangana|17.395|78.591
Hisua|Bihar|24.834|85.417
Shamshabad|Telangana|17.252|78.418
Vallabh Vidyanagar|Gujarat|22.533|72.9
Erraguntla|Andhra Pradesh|14.639|78.54
Edappal|Kerala|10.783|76.008
Manuguru|Telangana|17.93|80.827
Soro|Odisha|21.279|86.688
Ulliyeri|Kerala|11.453|75.767
Saoner|Maharashtra|21.385|78.922
Muttayyapuram|Tamil Nadu|8.75|78.131
Manwath|Maharashtra|19.301|76.497
Dhandhuka|Gujarat|22.382|71.987
Jujuvadi|Tamil Nadu|12.768|77.792
Hatta|Madhya Pradesh|24.134|79.601
Jagdispur|Bihar|25.468|84.419
Almora|Uttarakhand|29.597|79.659
Thuraiyur|Tamil Nadu|11.148|78.599
Saknepalli|Telangana|18.929|79.457
Anta|Rajasthan|25.15|76.3
Gajendragarh|Karnataka|15.736|75.97
Narsinghgarh|Madhya Pradesh|23.708|77.093
Kalyandurg|Andhra Pradesh|14.545|77.106
Chittur|Kerala|10.7|76.747
Madhapar|Gujarat|23.238|69.7
Chhabra|Rajasthan|24.665|76.844
Manamadurai|Tamil Nadu|9.673|78.471
Tiruchchendur|Tamil Nadu|8.497|78.119
Bisauli|Uttar Pradesh|28.308|78.937
Kangayam|Tamil Nadu|11.006|77.561
Mannanchori|Kerala|9.572|76.353
Kakching|Manipur|24.498|93.981
Turaiyur|Tamil Nadu|11.15|78.599
Bijaynagar|Rajasthan|25.93|74.649
Ferokh|Kerala|11.18|75.841
Dhamnod|Madhya Pradesh|22.209|75.471
Jora Khurd|Madhya Pradesh|26.489|77.976
Pavugada|Karnataka|14.1|77.28
Thenhippalam|Kerala|11.132|75.882
Halvad|Gujarat|23.015|71.18
Zamania|Uttar Pradesh|25.42|83.558
Bhatkal|Karnataka|13.985|74.555
Malkapur|Maharashtra|17.262|74.176
Makhdumpur|Bihar|25.066|84.972
Shafi Pur Ranhola|Delhi|28.657|77.04
Jaridih|Jharkhand|23.766|85.939
Rasra|Uttar Pradesh|25.858|83.855
Sadpalli|Telangana|17.21|80.836
Sattur|Tamil Nadu|9.356|77.925
Maur|Punjab|30.083|75.25
Chhota Gobindpur|Jharkhand|22.746|86.259
Sasvad|Maharashtra|18.343|74.031
Vilavoorkkal|Kerala|8.481|77.022
Kotma|Madhya Pradesh|23.204|81.979
Kottaikuppam|Tamil Nadu|11.961|79.839
Khaira|Maharashtra|19.787|72.762
Talikota|Karnataka|16.473|76.311
Puzhal|Tamil Nadu|13.165|80.204
Kalpatta|Kerala|11.609|76.083
Ambad|Maharashtra|19.613|75.789
Sijua|Jharkhand|23.776|86.33
Rahatgarh|Madhya Pradesh|23.79|78.395
Vandavasi|Tamil Nadu|12.504|79.606
Tirumuruganpundi|Tamil Nadu|11.165|77.308
Thanneermukkom|Kerala|9.663|76.381
Parur|Kerala|10.148|76.23
Gomoh|Jharkhand|23.874|86.152
Elur|Kerala|10.067|76.283
Chemmumiahpet|Andhra Pradesh|14.463|78.812
Jalalpur|Uttar Pradesh|26.312|82.739
Kharagpur|Bihar|25.125|86.556
Sri Madhopur|Rajasthan|27.466|75.597
Lumding Railway Colony|Assam|25.749|93.17
Ahmedgarh|Punjab|30.677|75.826
Chitapur|Karnataka|17.124|77.082
Jhanjharpur|Bihar|26.265|86.28
Naspur|Telangana|18.846|79.462
Singanallur|Tamil Nadu|10.999|77.032
Unchagao|Maharashtra|16.698|74.273
Bagru|Rajasthan|26.811|75.547
Cheriyamundam|Kerala|10.948|75.956
Allapuram|Tamil Nadu|12.895|79.128
Ramapuram|Andhra Pradesh|13.101|79.184
Rosera|Bihar|25.755|86.032
Podili|Andhra Pradesh|15.606|79.615
Shrigonda|Maharashtra|18.615|74.699
Kalliyassheri|Kerala|11.976|75.365
Kannanendal|Tamil Nadu|9.965|78.142
Pandharkawada|Maharashtra|20.021|78.546
Mankachar|Meghalaya|25.534|89.864
Katirur|Kerala|11.785|75.53
Erandol|Maharashtra|20.922|75.326
Adirampattinam|Tamil Nadu|10.341|79.379
Kurali|Punjab|30.834|76.577
Jagdishpur|Uttar Pradesh|26.75|80.545
Ponneri|Tamil Nadu|13.339|80.195
Shamsabad|Uttar Pradesh|27.017|78.124
Malakanagiri|Odisha|18.364|81.888
Deolali|Maharashtra|19.474|74.621
Mangrul Pir|Maharashtra|20.314|77.342
Narsampet|Telangana|17.928|79.892
Berasia|Madhya Pradesh|23.631|77.433
Badami|Karnataka|15.915|75.677
Pasan|Chhattisgarh|22.844|82.198
Pamban|Tamil Nadu|9.279|79.211
Banda|Madhya Pradesh|24.045|78.961
Kondagaon|Chhattisgarh|19.591|81.664
Kalakkadu|Tamil Nadu|8.514|77.549
Puthuppariyaram|Kerala|10.813|76.629
Vilangudi|Tamil Nadu|9.946|78.094
Rudarpur|Uttar Pradesh|26.445|83.613
Sholinghur|Tamil Nadu|13.118|79.42
Manavadar|Gujarat|21.498|70.138
Puraini|Bihar|25.143|86.98
Deulgaon Raja|Maharashtra|20.018|76.038
Dharmadam|Kerala|11.775|75.465
Madurantakam|Tamil Nadu|12.512|79.885
Kizhuvalam-Koonthalloor|Kerala|8.662|76.81
Dharamsala|Himachal Pradesh|32.22|76.32
Pedana|Andhra Pradesh|16.256|81.144
Kaij|Maharashtra|18.714|76.067
Kallamchavadi|Tamil Nadu|12.953|80.131
Un|Gujarat|23.887|71.77
Vadanappally|Kerala|10.469|76.081
Irimbiliyam|Kerala|10.862|76.092
Mudbidri|Karnataka|13.066|74.995
Pallappatti|Tamil Nadu|10.721|77.879
Cheranellur|Kerala|10.054|76.29
Maharaganj|Uttar Pradesh|27.145|83.562
Nagavaram|Telangana|17.489|78.602
Tarakeswar|West Bengal|22.886|88.014
Tifra|Chhattisgarh|22.063|82.131
Siraspur|Delhi|28.758|77.131
Kundapura|Karnataka|13.631|74.69
Uran|Maharashtra|18.878|72.939
Kasba|Bihar|25.856|87.538
Karjan|Gujarat|22.047|73.118
Muvattupuzha|Kerala|9.98|76.574
Manawar|Madhya Pradesh|22.236|75.089
Pihani|Uttar Pradesh|27.62|80.203
Madukkarai|Tamil Nadu|10.906|76.963
Amlai|Madhya Pradesh|23.198|81.581
Mansa|Gujarat|23.426|72.657
Dharuhera|Haryana|28.206|76.797
Sarkhej|Gujarat|22.983|72.502
Banmankhi Bazar|Bihar|25.888|87.194
Rehli|Madhya Pradesh|23.637|79.063
Udaipur|Rajasthan|27.723|75.472
Taramangalam|Tamil Nadu|11.694|77.97
Amla|Madhya Pradesh|21.925|78.128
Tirukkoyilur|Tamil Nadu|11.966|79.203
Musiri|Tamil Nadu|10.953|78.444
Hirakud|Odisha|21.525|83.873
Khair|Uttar Pradesh|27.942|77.842
Rajauli|Bihar|24.645|85.5
Kakkalapalle|Andhra Pradesh|14.642|77.567
Cherukavu|Kerala|11.173|75.909
Seoni Malwa|Madhya Pradesh|22.451|77.466
Oddanchathiram|Tamil Nadu|10.48|77.75
Fatehpur Sikri|Uttar Pradesh|27.094|77.66
Azhiyur|Kerala|11.694|75.56
Byadgi|Karnataka|14.673|75.487
Birpara|West Bengal|26.704|89.145
Multai|Madhya Pradesh|21.775|78.258
Holenarasipura|Karnataka|12.786|76.243
Talaja|Gujarat|21.353|72.035
Marhaura|Bihar|25.974|84.868
Kareli|Madhya Pradesh|22.915|79.064
Bhongaon|Uttar Pradesh|27.255|79.181
Baddi|Himachal Pradesh|30.958|76.791
Panakkudi|Tamil Nadu|8.322|77.577
Gadhada|Gujarat|21.97|71.578
Pulakkod|Kerala|11.31|75.95
Mukerian|Punjab|31.954|75.617
Ramgarh|Rajasthan|27.251|75.179
Ariyankuppam|Puducherry|11.895|79.807
Karumalur|Kerala|10.133|76.28
Kottarakara|Kerala|9.004|76.774
Mavoor|Kerala|11.267|75.917
Pilani|Rajasthan|28.367|75.603
Devarkonda|Telangana|16.692|78.921
Rajgarh|Madhya Pradesh|24.008|76.733
Minad|Kerala|8.85|76.695
Nedumbassery|Kerala|10.156|76.402
Rajura|Maharashtra|19.779|79.365
Bilari|Uttar Pradesh|28.622|78.804
Muvattupula|Kerala|9.985|76.577
Adur|Kerala|9.156|76.732
Walwadi|Maharashtra|20.921|74.761
Puthuppally|Kerala|9.557|76.575
Raisinghnagar|Rajasthan|29.536|73.449
Miranpur Katra|Uttar Pradesh|28.03|79.668
Kidarakulam|Kerala|8.567|76.991
Kuttuparamba|Kerala|11.828|75.566
Arangaon|Maharashtra|19.027|74.715
Pakridayal|Bihar|26.563|85.045
Dhanera|Gujarat|24.51|72.023
Chengamanad|Kerala|10.154|76.342
Lakheri|Rajasthan|25.672|76.177
Kalavoor|Kerala|9.57|76.328
Behror|Rajasthan|27.888|76.281
Reddipalaiyam|Tamil Nadu|13.108|80.121
Zunheboto|Nagaland|25.967|94.517
Rajaori|Jammu and Kashmir|33.375|74.309
Sankagiri|Tamil Nadu|11.476|77.866
Mharal Bk|Maharashtra|19.246|73.177
Mainaguri|West Bengal|26.563|88.82
Nedumpana|Kerala|8.908|76.693
Puttankulam|Kerala|8.814|76.718
Sagwara|Rajasthan|23.68|74.02
Nagar Karnul|Telangana|16.482|78.325
Ibrahimpatnam|Andhra Pradesh|16.583|80.514
Vadakku Valliyur|Tamil Nadu|8.383|77.612
Jamtara|Jharkhand|23.963|86.803
Khedbrahma|Gujarat|24.03|73.046
Tirukkalikkunram|Tamil Nadu|12.608|80.055
Talakkolattur|Kerala|11.354|75.758
Palkonda|Andhra Pradesh|18.604|83.756
Dhari|Gujarat|21.329|71.026
Amballur|Kerala|10.434|76.263
Koovappady|Kerala|10.155|76.485
Chendamangalam|Kerala|10.163|76.235
Jewar|Uttar Pradesh|28.122|77.557
Nawapara|Chhattisgarh|20.972|81.859
Tarsadi|Gujarat|21.47|72.952
Ner|Maharashtra|20.49|77.866
Shahpura|Rajasthan|25.621|74.925
Vijayapuram|Kerala|9.591|76.561
Husainabad|Jharkhand|24.529|84
Udaipurwati|Rajasthan|27.73|75.472
Jandiala Guru|Punjab|31.562|75.028
Bachhraon|Uttar Pradesh|28.927|78.235
Irinjalakuda|Kerala|10.342|76.211
Renwal|Rajasthan|27.158|75.358
Kumbalam|Kerala|9.906|76.311
Basni|Rajasthan|27.172|73.645
Morigaon|Assam|26.249|92.348
Madhugiri|Karnataka|13.66|77.212
Urakam|Kerala|11.051|75.988
Islamnagar|Uttar Pradesh|28.329|78.725
Ariyalur|Tamil Nadu|11.139|79.076
Ponmana|Kerala|9.008|76.52
Mahendragarh|Haryana|28.269|76.153
Mudalgi|Karnataka|16.337|74.968
Nakrekal|Telangana|17.163|79.427
Unamaucheri|Tamil Nadu|12.861|80.107
Gorai|Maharashtra|19.25|72.783
Uttamapalaiyam|Tamil Nadu|9.807|77.327
Khandela|Rajasthan|27.605|75.502
Sirsaganj|Uttar Pradesh|27.057|78.687
Chodavaram|Andhra Pradesh|17.829|82.935
Umarkot|Chhattisgarh|19.665|82.206
Hupari|Maharashtra|16.617|74.404
Suar|Uttar Pradesh|29.028|79.056
Devadurga|Karnataka|16.423|76.936
Manoharpur|Rajasthan|27.298|75.95
Nahan|Himachal Pradesh|30.56|77.294
Ladwa|Haryana|29.994|77.046
Gil|Punjab|30.847|75.864
Gunupur|Odisha|19.08|83.809
Avinashi|Tamil Nadu|11.193|77.269
Kotagiri|Tamil Nadu|11.421|76.86
Sikka|Gujarat|22.432|69.842
Panipat Taraf Rajputan|Haryana|29.361|76.943
Kondotty|Kerala|11.142|75.966
Rusera|Bihar|25.754|86.026
Desaiganj|Maharashtra|20.623|79.965
Maddur|Karnataka|12.583|77.043
Nongstoin|Meghalaya|25.517|91.265
Raikot|Punjab|30.65|75.6
Dinapur Cantonment|Bihar|25.636|85.02
Jhalod|Gujarat|23.101|74.155
Karera|Madhya Pradesh|25.458|78.136
Murliganj|Bihar|25.897|86.996
Soron|Uttar Pradesh|27.891|78.746
Mukher|Maharashtra|18.706|77.368
Vandiyur|Tamil Nadu|9.909|78.161
Alandi|Maharashtra|18.678|73.899
Pattambi|Kerala|10.8|76.184
Tekkali|Andhra Pradesh|18.606|84.236
Duliajan|Assam|27.36|95.318
Duliajan Oil Town|Assam|27.358|95.314
Karaippudur|Tamil Nadu|11.057|77.306
Ambikapuram|Kerala|10.794|76.653
Suryampalaiyam|Tamil Nadu|11.405|77.712
Motipur|Bihar|26.253|85.161
Alangulam|Tamil Nadu|8.864|77.499
Addanki|Andhra Pradesh|15.811|79.973
Bemetara|Chhattisgarh|21.716|81.534
Milak|Uttar Pradesh|28.61|79.17
Losal|Rajasthan|27.4|74.917
Alirajpur|Madhya Pradesh|22.304|74.356
Pardi|Gujarat|20.509|72.946
Kinwat|Maharashtra|19.626|78.199
Pasan|Madhya Pradesh|23.165|81.929
Lalgola|West Bengal|24.422|88.252
Utraula|Uttar Pradesh|27.319|82.419
Baikunthpur|Chhattisgarh|23.262|82.561
Jowai|Meghalaya|25.436|92.191
Ochira|Kerala|9.135|76.512
Rapar|Gujarat|23.573|70.647
Jammu Cantonment|Jammu and Kashmir|32.704|74.861
Banswada|Telangana|18.377|77.88
Hosadurga|Karnataka|13.796|76.284
Ramanayyapeta|Andhra Pradesh|16.945|82.239
Minjur|Tamil Nadu|13.28|80.258
Sonamukhi|West Bengal|23.305|87.413
Kukshi|Madhya Pradesh|22.207|74.758
Kansad|Gujarat|21.075|72.879
Kalavad|Gujarat|22.208|70.383
Jashpur Nagar|Chhattisgarh|22.888|84.139
Mavelikara|Kerala|9.259|76.556
Dhanaura|Uttar Pradesh|28.959|78.256
Jalgaon Jamod|Maharashtra|21.052|76.535
Pallipuram|Kerala|9.755|76.357
Sujanpur|Punjab|32.316|75.607
Annigeri|Karnataka|15.425|75.433
Piravam|Kerala|9.867|76.5
Ganderbal|Jammu and Kashmir|34.226|74.775
Uliyazhathura|Kerala|8.582|76.922
Mandi|Himachal Pradesh|31.712|76.933
Atholi|Kerala|11.389|75.76
Shiggaon|Karnataka|14.991|75.225
Pandua|West Bengal|23.075|88.286
Punch|Jammu and Kashmir|33.77|74.093
Kottaikadu|Tamil Nadu|12.256|79.982
Hangal|Karnataka|14.765|75.125
Jhadeshwar|Gujarat|21.714|73.032
Polur|Tamil Nadu|12.512|79.124
Sheohar|Bihar|26.514|85.293
Perumbavoor|Kerala|10.107|76.474
Gundlupet|Karnataka|11.81|76.69
Sachin|Gujarat|21.087|72.882
Koynanagar|Maharashtra|17.4|73.767
Gotegaon|Madhya Pradesh|23.029|79.482
Kalwakurti|Telangana|16.664|78.491
Sheoganj|Rajasthan|25.139|73.068
Devanahalli|Karnataka|13.247|77.712
Aron|Madhya Pradesh|24.381|77.417
Hadagalli|Karnataka|15.021|75.932
Patran|Punjab|29.958|76.049
Tharad|Gujarat|24.396|71.626
Panagar|Madhya Pradesh|23.285|79.995
Dasna|Uttar Pradesh|28.677|77.522
Kulittalai|Tamil Nadu|10.935|78.412
Sulur|Tamil Nadu|11.024|77.126
Rangia|Assam|26.449|91.614
Bamor Kalan|Madhya Pradesh|24.893|78.151
Umargam|Gujarat|20.197|72.75
Nalbari|Assam|26.439|91.44
Pallikunnu|Kerala|11.89|75.356
Trittala|Kerala|10.803|76.129
Vadnagar|Gujarat|23.786|72.639
Jaswantnagar|Uttar Pradesh|26.883|78.903
Afzalgarh|Uttar Pradesh|29.394|78.674
Gangapur|Maharashtra|19.697|75.01
Mahna|Punjab|30.228|74.994
Raipur|Uttarakhand|30.311|78.09
Mathur|Tamil Nadu|13.171|80.248
Tehri|Uttarakhand|30.391|78.48
Magadi|Karnataka|12.957|77.224
Puvatuparamba|Kerala|11.271|75.889
Baspalli|Telangana|17.539|78.364
Mahad|Maharashtra|18.083|73.417
Ezhupunna|Kerala|9.821|76.3
Sankrail|West Bengal|22.55|88.225
Waraseoni|Madhya Pradesh|21.762|80.043
Beldanga|West Bengal|23.934|88.26
Jiladiguda|Telangana|17.332|78.525
Sausar|Madhya Pradesh|21.656|78.797
Moothakunnam|Kerala|10.19|76.201
Pathirappally|Kerala|9.535|76.322
Hadgaon|Maharashtra|19.495|77.659
Chandrapura|Jharkhand|23.749|86.12
Rajaldesar|Rajasthan|28.029|74.474
Pachor|Madhya Pradesh|23.71|76.734
Sadri|Rajasthan|25.186|73.453
Miranpur|Uttar Pradesh|29.29|77.949
Azhoor|Kerala|8.644|76.799
Kullattur|Tamil Nadu|12.942|80.195
Balussheri|Kerala|11.447|75.829
Kalanwali|Haryana|29.836|74.972
Kadodara|Gujarat|21.162|72.962
Chakapara|West Bengal|22.632|88.349
Nanminda|Kerala|11.423|75.823
Nokha|Bihar|25.105|84.116
Kattumannarkoil|Tamil Nadu|11.276|79.558
Kalamb|Maharashtra|19.044|73.956
Andippatti|Tamil Nadu|9.998|77.621
Arumuganeri|Tamil Nadu|8.569|78.091
Elamanchili|Andhra Pradesh|17.549|82.858
Adichanallur|Kerala|8.88|76.716
Laitumkhrah|Meghalaya|25.571|91.898
Gulabpura|Rajasthan|25.904|74.66
Pathardi|Maharashtra|19.173|75.174
Kundarkhi|Uttar Pradesh|28.683|78.786
Ukhrul|Manipur|25.12|94.364
Gadhinglaj|Maharashtra|16.223|74.35
Bilgram|Uttar Pradesh|27.175|80.032
Ali|Delhi|28.516|77.31
Jafarabad|Gujarat|20.866|71.366
Bidhuna|Uttar Pradesh|26.802|79.508
Bhelai|Chhattisgarh|22.309|82.609
Ayakudi|Tamil Nadu|10.45|77.552
Vettanad|Kerala|8.606|76.942
Asandh|Haryana|29.521|76.606
Perumpavur|Kerala|10.115|76.476
Chanpatia|Bihar|26.944|84.538
Afzalpur|Karnataka|17.2|76.36
Gobindpur|Jharkhand|22.634|86.072
Tikkotti|Kerala|11.483|75.617
Gingee|Tamil Nadu|12.253|79.417
Raver|Maharashtra|21.248|76.035
Bagepalli|Karnataka|13.783|77.797
Kotdwara|Uttarakhand|29.746|78.522
Payakaraopeta|Andhra Pradesh|17.368|82.568
Bhawanipur|Bihar|26.453|87.027
Elamkunnapuzha|Kerala|10.027|76.222
Ettumanoor|Kerala|9.67|76.57
Latehar|Jharkhand|23.744|84.5
Chengam|Tamil Nadu|12.309|78.791
Rajgarh|Rajasthan|27.237|76.622
Kumarapuram|Kerala|9.271|76.433
Margherita|Assam|27.285|95.668
Kulasekarapuram|Kerala|9.091|76.53
Samba|Jammu and Kashmir|32.562|75.12
Pirthipur|Madhya Pradesh|25.208|78.752
Vepagunta|Andhra Pradesh|17.778|83.216
Nocchad|Kerala|11.527|75.755
Vadipatti|Tamil Nadu|10.085|77.961
Shenkottai|Tamil Nadu|8.977|77.246
Edaccheri|Kerala|11.682|75.625
Banmankhi|Bihar|25.889|87.194
Srinivaspur|Karnataka|13.339|78.212
Palavakkam|Tamil Nadu|12.954|80.257
Chandur|Maharashtra|19.734|79.172
Indapur|Maharashtra|18.3|73.25
Varappuzha|Kerala|10.076|76.272
Kemri|Uttar Pradesh|28.807|79.205
Alattur|Kerala|10.65|76.533
Bela|Bihar|25.557|84.431
Krishnapuram|Kerala|9.152|76.523
Kartarpur|Punjab|31.443|75.499
Mamidalapadu|Andhra Pradesh|15.854|78.015
Karhal|Uttar Pradesh|27.001|78.939
Lar|Uttar Pradesh|26.204|83.969
Kudligi|Karnataka|14.905|76.385
Aliganj|Uttar Pradesh|27.494|79.171
Baloda Bazar|Chhattisgarh|21.657|82.161
Manihari|Bihar|25.339|87.62
Kottur|Tamil Nadu|10.537|76.98
Faizpur|Maharashtra|21.168|75.86
Manasa|Madhya Pradesh|24.478|75.141
Sankarapatti|Tamil Nadu|10.048|78.747
Songadh|Gujarat|21.17|73.564
Pauri|Uttarakhand|30.153|78.777
Shahganj|Uttar Pradesh|26.05|82.684
Dhrol|Gujarat|22.567|70.418
Pallippatti|Tamil Nadu|11.94|78.402
Barwah|Madhya Pradesh|22.254|76.038
Mauganj|Madhya Pradesh|24.667|81.873
Bablai|Haryana|30.357|76.879
Terdal|Karnataka|16.494|75.047
Nadbai|Rajasthan|27.223|77.196
Kallidaikurichi|Tamil Nadu|8.686|77.466
Taloda|Maharashtra|21.561|74.212
Murugampalaiyam|Tamil Nadu|11.081|77.324
Mon|Nagaland|26.736|95.058
Kheri|Uttar Pradesh|27.904|80.797
Bilsi|Uttar Pradesh|28.129|78.911
Basi|Punjab|30.588|76.845
Ayancheri|Kerala|11.626|75.674
Kotturu|Karnataka|14.824|76.22
Anjad|Madhya Pradesh|22.042|75.055
Chinnalapatti|Tamil Nadu|10.285|77.923
Narasannapeta|Andhra Pradesh|18.414|84.045
Ongallur-II|Kerala|10.79|76.219
Rampur|Uttar Pradesh|29.806|77.453
Aklera|Rajasthan|24.413|76.567
Mirganj|Bihar|26.373|84.335
Tekkalakote|Karnataka|15.534|76.877
Mungaoli|Madhya Pradesh|24.408|78.096
Budhlada|Punjab|29.928|75.562
Anuppanadi|Tamil Nadu|9.904|78.143
Reengus|Rajasthan|27.364|75.568
Sutrapara|Gujarat|20.843|70.483
Kodoli|Maharashtra|17.67|74.035
Phulera|Rajasthan|26.874|75.242
Renigunta|Andhra Pradesh|13.651|79.513
Basi|Rajasthan|26.831|76.049
Khoni|Maharashtra|19.317|73.06
Areraj|Bihar|26.55|84.68
Muttanampalaiyam|Tamil Nadu|11.085|77.397
Junnar|Maharashtra|19.208|73.875
Mehsi|Bihar|26.356|85.093
Edavai|Kerala|8.764|76.689
Mangaldai|Assam|26.442|92.031
Naduvannur|Kerala|11.488|75.775
Krishnarajpet|Karnataka|12.666|76.488
Tirawari|Haryana|29.802|76.928
Mannachanallur|Tamil Nadu|10.91|78.699
Periyanayakkanpalaiyam|Tamil Nadu|11.153|76.952
Kalol|Gujarat|22.608|73.463
Kuttikkattur|Kerala|11.263|75.88
Jaynagar Majilpur|West Bengal|22.175|88.42
Kailaras|Madhya Pradesh|26.305|77.616
Chipurupalle|Andhra Pradesh|18.311|83.569
Iringal|Kerala|11.559|75.617
Jamjodhpur|Gujarat|21.902|70.036
Chumukedima|Nagaland|25.825|93.776
Thodiyoor|Kerala|9.078|76.578
Nalhati|West Bengal|24.297|87.829
Jamul|Chhattisgarh|21.25|81.4
Kaladi|Kerala|10.819|76.006
Muhamma|Kerala|9.609|76.361
Ponmundam|Kerala|10.954|75.947
Mulamthuruthy|Kerala|9.9|76.387
Gokarna|Karnataka|14.55|74.317
Ganguwa|Haryana|29.113|75.696
Koregaon|Maharashtra|18.646|74.059
Kandla|Gujarat|23.033|70.217
Erannoli|Kerala|11.769|75.518
Karkala|Karnataka|13.214|74.992
Darwha|Maharashtra|20.31|77.773
Chhota Udepur|Gujarat|22.304|74.016
Avanigadda|Andhra Pradesh|16.021|80.918
Mussoorie|Uttarakhand|30.455|78.071
Kuttippuram|Kerala|10.842|76.031
Jaleshwar|Odisha|21.802|87.222
Jais|Uttar Pradesh|26.265|81.549
Kallam|Maharashtra|18.575|76.022
Pawayan|Uttar Pradesh|28.066|80.103
Irugur|Tamil Nadu|11.018|77.063
Jevargi|Karnataka|17.014|76.773
Mechcheri|Tamil Nadu|11.834|77.944
Silao|Bihar|25.084|85.428
Khajuraho Group of Monuments|Madhya Pradesh|24.848|79.933
Silapathar|Assam|27.594|94.724
Dakor|Gujarat|22.753|73.15
Wadgaon|Maharashtra|16.835|74.313
Deori Khas|Madhya Pradesh|23.39|79.016
Jandiala|Punjab|31.159|75.618
Balakrishnapuram|Tamil Nadu|10.359|78.003
Panayattur Vadakkumbhagam|Kerala|8.955|76.618
Pasighat|Arunachal Pradesh|28.066|95.327
Kheda|Gujarat|22.752|72.685
Nagar|Rajasthan|27.424|77.099
Viswanatham|Tamil Nadu|9.43|77.8
Kamalapuram|Karnataka|15.304|76.477
Poranki|Andhra Pradesh|16.478|80.708
Parangipettai|Tamil Nadu|11.491|79.76
Andipalayam|Tamil Nadu|11.092|77.312
Adampur|Haryana|29.28|75.468
Kakkanad|Kerala|10.016|76.342
Indapur|Maharashtra|18.115|75.029
Talikkulam|Kerala|10.44|76.095
Colonelganj|Uttar Pradesh|27.134|81.699
Mehndawal|Uttar Pradesh|26.976|83.11
Koelwar|Bihar|25.581|84.797
Harur|Tamil Nadu|12.053|78.48
Bannur|Karnataka|12.333|76.862
Mul|Maharashtra|20.07|79.678
Kuttampuzha|Kerala|10.15|76.735
Karuva|Kerala|8.95|76.599
Doraha|Punjab|30.799|76.024
Koothanallur|Tamil Nadu|10.72|79.516
Khategaon|Madhya Pradesh|22.596|76.913
Nileshwar|Kerala|12.259|75.135
Edaicode|Tamil Nadu|8.383|77.198
Kadakkavoor|Kerala|8.679|76.767
Haludbani|Jharkhand|22.751|86.21
Chandor|Maharashtra|20.331|74.245
Sundarnagar|Himachal Pradesh|31.535|76.905
Karungappalli|Kerala|9.104|76.537
Amarpur|Bihar|25.04|86.903
Gadkhol|Gujarat|21.644|73.012
Banganapalle|Andhra Pradesh|15.318|78.227
Anupshahr|Uttar Pradesh|28.358|78.269
Jalalabad|Uttar Pradesh|29.619|77.439
Chitaguppa|Karnataka|17.697|77.215
Babra|Gujarat|21.846|71.305
Shamsabad|Uttar Pradesh|27.537|79.438
Kithor|Uttar Pradesh|28.867|77.939
Kallur Vadakummuri|Kerala|10.253|76.328
Machhlishahr|Uttar Pradesh|25.686|82.411
Bagha Purana|Punjab|30.688|75.098
Bhander|Madhya Pradesh|25.736|78.746
Azhikkod|Kerala|11.92|75.335
Uttiramerur|Tamil Nadu|12.614|79.757
Dasuya|Punjab|31.817|75.653
Gursarai|Uttar Pradesh|25.617|79.18
Paonta Sahib|Himachal Pradesh|30.437|77.625
Tirora|Maharashtra|21.404|79.926
Rajgurunagar|Maharashtra|18.867|73.9
Pottaneri Nallakavundanpatti|Tamil Nadu|11.804|77.857
Kamaruddinnagar|Delhi|28.677|77.054
Gauripur|Assam|26.083|89.961
Rania|Haryana|29.524|74.837
Mugalivakkam|Tamil Nadu|13.021|80.165
Thazhecode|Kerala|11.323|75.976
Saiha|Mizoram|22.492|92.981
Chinna Salem|Tamil Nadu|11.634|78.874
Vayalar|Kerala|9.712|76.339
Ahraura|Uttar Pradesh|25.016|83.033
Rampachodavaram|Andhra Pradesh|17.441|81.776
Mangrol|Rajasthan|25.331|76.51
Shrirangapattana|Karnataka|12.423|76.684
Kharkhauda|Haryana|28.879|76.911
Kantai|Bihar|26.214|85.297
Kanigiri|Andhra Pradesh|15.406|79.507
Chengannur|Kerala|9.316|76.615
Sohagpur|Madhya Pradesh|22.701|78.195
Chandauli|Uttar Pradesh|25.258|83.268
Velur|Tamil Nadu|11.108|78.001
Paramathi Velur|Tamil Nadu|11.192|77.956
Naubatpur|Bihar|25.499|84.961
Sandi|Uttar Pradesh|27.289|79.952
Padam|Ladakh|33.467|76.885
Marayur|Kerala|10.276|77.162
Kolasib|Mizoram|24.224|92.679
Abu|Rajasthan|24.594|72.718
Sadulshahar|Rajasthan|29.909|74.176
Borawar|Rajasthan|27.024|74.676
Marutharod|Kerala|10.775|76.7
Gajwel|Telangana|17.848|78.683
Devarshola|Tamil Nadu|11.544|76.44
Kunda|Uttar Pradesh|25.717|81.514
Sakleshpur|Karnataka|12.941|75.785
Perundurai|Tamil Nadu|11.276|77.588
Mundargi|Karnataka|15.207|75.884
Machhiwara|Punjab|30.916|76.2
Nainpur|Madhya Pradesh|22.43|80.106
Tarana|Madhya Pradesh|23.334|76.043
Keirao Bitra|Manipur|24.711|93.975
Kanth|Uttar Pradesh|29.059|78.629
Charkhari|Uttar Pradesh|25.403|79.749
Kushtagi|Karnataka|15.756|76.191
Churi|Jharkhand|23.655|85.013
Vellalur|Tamil Nadu|10.977|77.026
Sriperumbudur|Tamil Nadu|12.968|79.942
Muthutala|Kerala|10.835|76.16
Mahwa|Rajasthan|27.046|76.931
Kandahar|Maharashtra|18.873|77.192
Falna|Rajasthan|25.267|73.239
Avilala|Andhra Pradesh|13.611|79.421
Ghoti Budrukh|Maharashtra|19.716|73.628
Safipur|Uttar Pradesh|26.738|80.344
Brahmana Periya Agraharam|Tamil Nadu|11.369|77.706
Thirunavaya|Kerala|10.875|75.986
Anklesvar INA|Gujarat|21.617|73.028
Kalamnuri|Maharashtra|19.674|77.311
Kabrai|Uttar Pradesh|25.403|80.0
Ilaiyankudi|Tamil Nadu|9.625|78.624
Talwara|Punjab|31.938|75.887
Firozpur Jhirka|Haryana|27.788|76.945
Tijara|Rajasthan|27.934|76.855
Punahana|Haryana|27.864|77.204
Tattankuttai|Tamil Nadu|11.435|77.724
Koregaon|Maharashtra|17.699|74.162
Phillaur|Punjab|31.019|75.791
Pakala|Andhra Pradesh|13.449|79.115
Hinjilicut|Odisha|19.482|84.745
Damua|Madhya Pradesh|22.193|78.467
Ezhudesam|Tamil Nadu|8.265|77.142
Andol|Telangana|17.815|78.077
Shamgarh|Madhya Pradesh|24.188|75.639
Ratanpur|Chhattisgarh|22.287|82.168
Kodarma|Jharkhand|24.468|85.594
Keshorai Patan|Rajasthan|25.293|75.939
Navalgund|Karnataka|15.559|75.353
Bholav|Gujarat|21.72|73.011
Williamnagar|Meghalaya|25.495|90.617
Bijbehara|Jammu and Kashmir|33.794|75.107
Gorantla|Andhra Pradesh|13.984|77.772
Dataganj|Uttar Pradesh|28.025|79.408
Tiruppuvanam|Tamil Nadu|9.826|78.258
Beohari|Madhya Pradesh|24.024|81.378
Pantheeramkavu|Kerala|11.23|75.852
Chharra|Uttar Pradesh|27.925|78.401
Hudkeshwar Buzurg|Maharashtra|21.082|79.127
Pindwara|Rajasthan|24.797|73.055
Singapur|Telangana|17.47|78.126
Sahaspur|Uttar Pradesh|29.121|78.623
Ugrakheri|Haryana|29.378|77.009
Kant|Uttar Pradesh|27.811|79.792
Bhokardan|Maharashtra|20.258|75.77
Maheshwar|Madhya Pradesh|22.176|75.587
Thiruthuraipoondi|Tamil Nadu|10.528|79.633
Meenambakkam|Tamil Nadu|12.985|80.175
Chiknayakanhalli|Karnataka|13.416|76.621`,b3=`Andorra|Andorra|42.5|1.517|Europe/Andorra
Dubai|United Arab Emirates|25.3|55.3|Asia/Dubai
Kabul|Afghanistan|34.517|69.2|Asia/Kabul
Antigua|Antigua & Barbuda|17.05|-61.8|America/Antigua
Anguilla|Anguilla|18.2|-63.067|America/Anguilla
Tirane|Albania|41.333|19.833|Europe/Tirane
Yerevan|Armenia|40.183|44.5|Asia/Yerevan
Luanda|Angola|-8.8|13.233|Africa/Luanda
Buenos Aires|Argentina|-34.6|-58.45|America/Argentina/Buenos_Aires
Cordoba|Argentina|-31.4|-64.183|America/Argentina/Cordoba
Salta|Argentina|-24.783|-65.417|America/Argentina/Salta
Jujuy|Argentina|-24.183|-65.3|America/Argentina/Jujuy
Tucuman|Argentina|-26.817|-65.217|America/Argentina/Tucuman
Catamarca|Argentina|-28.467|-65.783|America/Argentina/Catamarca
La Rioja|Argentina|-29.433|-66.85|America/Argentina/La_Rioja
San Juan|Argentina|-31.533|-68.517|America/Argentina/San_Juan
Mendoza|Argentina|-32.883|-68.817|America/Argentina/Mendoza
San Luis|Argentina|-33.317|-66.35|America/Argentina/San_Luis
Rio Gallegos|Argentina|-51.633|-69.217|America/Argentina/Rio_Gallegos
Ushuaia|Argentina|-54.8|-68.3|America/Argentina/Ushuaia
Pago Pago|Samoa (American)|-14.267|-170.7|Pacific/Pago_Pago
Vienna|Austria|48.217|16.333|Europe/Vienna
Lord Howe|Australia|-31.55|159.083|Australia/Lord_Howe
Macquarie|Australia|-54.5|158.95|Antarctica/Macquarie
Hobart|Australia|-42.883|147.317|Australia/Hobart
Melbourne|Australia|-37.817|144.967|Australia/Melbourne
Sydney|Australia|-33.867|151.217|Australia/Sydney
Broken Hill|Australia|-31.95|141.45|Australia/Broken_Hill
Brisbane|Australia|-27.467|153.033|Australia/Brisbane
Lindeman|Australia|-20.267|149.0|Australia/Lindeman
Adelaide|Australia|-34.917|138.583|Australia/Adelaide
Darwin|Australia|-12.467|130.833|Australia/Darwin
Perth|Australia|-31.95|115.85|Australia/Perth
Eucla|Australia|-31.717|128.867|Australia/Eucla
Aruba|Aruba|12.5|-69.967|America/Aruba
Mariehamn|Åland Islands|60.1|19.95|Europe/Mariehamn
Baku|Azerbaijan|40.383|49.85|Asia/Baku
Sarajevo|Bosnia & Herzegovina|43.867|18.417|Europe/Sarajevo
Barbados|Barbados|13.1|-59.617|America/Barbados
Dhaka|Bangladesh|23.717|90.417|Asia/Dhaka
Brussels|Belgium|50.833|4.333|Europe/Brussels
Ouagadougou|Burkina Faso|12.367|-1.517|Africa/Ouagadougou
Sofia|Bulgaria|42.683|23.317|Europe/Sofia
Bahrain|Bahrain|26.383|50.583|Asia/Bahrain
Bujumbura|Burundi|-3.383|29.367|Africa/Bujumbura
Porto-Novo|Benin|6.483|2.617|Africa/Porto-Novo
St Barthelemy|St Barthelemy|17.883|-62.85|America/St_Barthelemy
Bermuda|Bermuda|32.283|-64.767|Atlantic/Bermuda
Brunei|Brunei|4.933|114.917|Asia/Brunei
La Paz|Bolivia|-16.5|-68.15|America/La_Paz
Kralendijk|Caribbean NL|12.151|-68.277|America/Kralendijk
Noronha|Brazil|-3.85|-32.417|America/Noronha
Belem|Brazil|-1.45|-48.483|America/Belem
Fortaleza|Brazil|-3.717|-38.5|America/Fortaleza
Recife|Brazil|-8.05|-34.9|America/Recife
Araguaina|Brazil|-7.2|-48.2|America/Araguaina
Maceio|Brazil|-9.667|-35.717|America/Maceio
Bahia|Brazil|-12.983|-38.517|America/Bahia
Sao Paulo|Brazil|-23.533|-46.617|America/Sao_Paulo
Campo Grande|Brazil|-20.45|-54.617|America/Campo_Grande
Cuiaba|Brazil|-15.583|-56.083|America/Cuiaba
Santarem|Brazil|-2.433|-54.867|America/Santarem
Porto Velho|Brazil|-8.767|-63.9|America/Porto_Velho
Boa Vista|Brazil|2.817|-60.667|America/Boa_Vista
Manaus|Brazil|-3.133|-60.017|America/Manaus
Eirunepe|Brazil|-6.667|-69.867|America/Eirunepe
Rio Branco|Brazil|-9.967|-67.8|America/Rio_Branco
Nassau|Bahamas|25.083|-77.35|America/Nassau
Thimphu|Bhutan|27.467|89.65|Asia/Thimphu
Gaborone|Botswana|-24.65|25.917|Africa/Gaborone
Minsk|Belarus|53.9|27.567|Europe/Minsk
Belize|Belize|17.5|-88.2|America/Belize
St Johns|Canada|47.567|-52.717|America/St_Johns
Halifax|Canada|44.65|-63.6|America/Halifax
Glace Bay|Canada|46.2|-59.95|America/Glace_Bay
Moncton|Canada|46.1|-64.783|America/Moncton
Goose Bay|Canada|53.333|-60.417|America/Goose_Bay
Blanc-Sablon|Canada|51.417|-57.117|America/Blanc-Sablon
Toronto|Canada|43.65|-79.383|America/Toronto
Iqaluit|Canada|63.733|-68.467|America/Iqaluit
Atikokan|Canada|48.759|-91.622|America/Atikokan
Winnipeg|Canada|49.883|-97.15|America/Winnipeg
Resolute|Canada|74.696|-94.829|America/Resolute
Rankin Inlet|Canada|62.817|-92.083|America/Rankin_Inlet
Regina|Canada|50.4|-104.65|America/Regina
Swift Current|Canada|50.283|-107.833|America/Swift_Current
Edmonton|Canada|53.55|-113.467|America/Edmonton
Cambridge Bay|Canada|69.114|-105.053|America/Cambridge_Bay
Inuvik|Canada|68.35|-133.717|America/Inuvik
Vancouver|Canada|49.267|-123.117|America/Vancouver
Creston|Canada|49.1|-116.517|America/Creston
Dawson Creek|Canada|55.767|-120.233|America/Dawson_Creek
Fort Nelson|Canada|58.8|-122.7|America/Fort_Nelson
Whitehorse|Canada|60.717|-135.05|America/Whitehorse
Dawson|Canada|64.067|-139.417|America/Dawson
Cocos|Cocos (Keeling) Islands|-12.167|96.917|Indian/Cocos
Kinshasa|Congo (Dem. Rep.)|-4.3|15.3|Africa/Kinshasa
Lubumbashi|Congo (Dem. Rep.)|-11.667|27.467|Africa/Lubumbashi
Bangui|Central African Rep.|4.367|18.583|Africa/Bangui
Brazzaville|Congo (Rep.)|-4.267|15.283|Africa/Brazzaville
Zurich|Switzerland|47.383|8.533|Europe/Zurich
Abidjan|Côte d’Ivoire|5.317|-4.033|Africa/Abidjan
Rarotonga|Cook Islands|-21.233|-159.767|Pacific/Rarotonga
Santiago|Chile|-33.45|-70.667|America/Santiago
Coyhaique|Chile|-45.567|-72.067|America/Coyhaique
Punta Arenas|Chile|-53.15|-70.917|America/Punta_Arenas
Easter|Chile|-27.15|-109.433|Pacific/Easter
Douala|Cameroon|4.05|9.7|Africa/Douala
Shanghai|China|31.233|121.467|Asia/Shanghai
Urumqi|China|43.8|87.583|Asia/Urumqi
Bogota|Colombia|4.6|-74.083|America/Bogota
Costa Rica|Costa Rica|9.933|-84.083|America/Costa_Rica
Havana|Cuba|23.133|-82.367|America/Havana
Cape Verde|Cape Verde|14.917|-23.517|Atlantic/Cape_Verde
Curacao|Curaçao|12.183|-69.0|America/Curacao
Christmas|Christmas Island|-10.417|105.717|Indian/Christmas
Nicosia|Cyprus|35.167|33.367|Asia/Nicosia
Famagusta|Cyprus|35.117|33.95|Asia/Famagusta
Prague|Czech Republic|50.083|14.433|Europe/Prague
Berlin|Germany|52.5|13.367|Europe/Berlin
Busingen|Germany|47.7|8.683|Europe/Busingen
Djibouti|Djibouti|11.6|43.15|Africa/Djibouti
Copenhagen|Denmark|55.667|12.583|Europe/Copenhagen
Dominica|Dominica|15.3|-61.4|America/Dominica
Santo Domingo|Dominican Republic|18.467|-69.9|America/Santo_Domingo
Algiers|Algeria|36.783|3.05|Africa/Algiers
Guayaquil|Ecuador|-2.167|-79.833|America/Guayaquil
Galapagos|Ecuador|-0.9|-89.6|Pacific/Galapagos
Tallinn|Estonia|59.417|24.75|Europe/Tallinn
Cairo|Egypt|30.05|31.25|Africa/Cairo
El Aaiun|Western Sahara|27.15|-13.2|Africa/El_Aaiun
Asmara|Eritrea|15.333|38.883|Africa/Asmara
Madrid|Spain|40.4|-3.683|Europe/Madrid
Ceuta|Spain|35.883|-5.317|Africa/Ceuta
Canary|Spain|28.1|-15.4|Atlantic/Canary
Addis Ababa|Ethiopia|9.033|38.7|Africa/Addis_Ababa
Helsinki|Finland|60.167|24.967|Europe/Helsinki
Fiji|Fiji|-18.133|178.417|Pacific/Fiji
Stanley|Falkland Islands|-51.7|-57.85|Atlantic/Stanley
Chuuk|Micronesia|7.417|151.783|Pacific/Chuuk
Pohnpei|Micronesia|6.967|158.217|Pacific/Pohnpei
Kosrae|Micronesia|5.317|162.983|Pacific/Kosrae
Faroe|Faroe Islands|62.017|-6.767|Atlantic/Faroe
Paris|France|48.867|2.333|Europe/Paris
Libreville|Gabon|0.383|9.45|Africa/Libreville
London|Britain (UK)|51.508|-0.125|Europe/London
Grenada|Grenada|12.05|-61.75|America/Grenada
Tbilisi|Georgia|41.717|44.817|Asia/Tbilisi
Cayenne|French Guiana|4.933|-52.333|America/Cayenne
Guernsey|Guernsey|49.455|-2.536|Europe/Guernsey
Accra|Ghana|5.55|-0.217|Africa/Accra
Gibraltar|Gibraltar|36.133|-5.35|Europe/Gibraltar
Nuuk|Greenland|64.183|-51.733|America/Nuuk
Danmarkshavn|Greenland|76.767|-18.667|America/Danmarkshavn
Scoresbysund|Greenland|70.483|-21.967|America/Scoresbysund
Thule|Greenland|76.567|-68.783|America/Thule
Banjul|Gambia|13.467|-16.65|Africa/Banjul
Conakry|Guinea|9.517|-13.717|Africa/Conakry
Guadeloupe|Guadeloupe|16.233|-61.533|America/Guadeloupe
Malabo|Equatorial Guinea|3.75|8.783|Africa/Malabo
Athens|Greece|37.967|23.717|Europe/Athens
South Georgia|South Georgia & the South Sandwich Islands|-54.267|-36.533|Atlantic/South_Georgia
Guatemala|Guatemala|14.633|-90.517|America/Guatemala
Guam|Guam|13.467|144.75|Pacific/Guam
Bissau|Guinea-Bissau|11.85|-15.583|Africa/Bissau
Guyana|Guyana|6.8|-58.167|America/Guyana
Hong Kong|Hong Kong|22.283|114.15|Asia/Hong_Kong
Tegucigalpa|Honduras|14.1|-87.217|America/Tegucigalpa
Zagreb|Croatia|45.8|15.967|Europe/Zagreb
Port-au-Prince|Haiti|18.533|-72.333|America/Port-au-Prince
Budapest|Hungary|47.5|19.083|Europe/Budapest
Jakarta|Indonesia|-6.167|106.8|Asia/Jakarta
Pontianak|Indonesia|-0.033|109.333|Asia/Pontianak
Makassar|Indonesia|-5.117|119.4|Asia/Makassar
Jayapura|Indonesia|-2.533|140.7|Asia/Jayapura
Dublin|Ireland|53.333|-6.25|Europe/Dublin
Jerusalem|Israel|31.781|35.224|Asia/Jerusalem
Isle of Man|Isle of Man|54.15|-4.467|Europe/Isle_of_Man
Chagos|British Indian Ocean Territory|-7.333|72.417|Indian/Chagos
Baghdad|Iraq|33.35|44.417|Asia/Baghdad
Tehran|Iran|35.667|51.433|Asia/Tehran
Reykjavik|Iceland|64.15|-21.85|Atlantic/Reykjavik
Rome|Italy|41.9|12.483|Europe/Rome
Jersey|Jersey|49.184|-2.107|Europe/Jersey
Jamaica|Jamaica|17.968|-76.793|America/Jamaica
Amman|Jordan|31.95|35.933|Asia/Amman
Tokyo|Japan|35.654|139.745|Asia/Tokyo
Nairobi|Kenya|-1.283|36.817|Africa/Nairobi
Bishkek|Kyrgyzstan|42.9|74.6|Asia/Bishkek
Phnom Penh|Cambodia|11.55|104.917|Asia/Phnom_Penh
Tarawa|Kiribati|1.417|173.0|Pacific/Tarawa
Kanton|Kiribati|-2.783|-171.717|Pacific/Kanton
Kiritimati|Kiribati|1.867|-157.333|Pacific/Kiritimati
Comoro|Comoros|-11.683|43.267|Indian/Comoro
St Kitts|St Kitts & Nevis|17.3|-62.717|America/St_Kitts
Pyongyang|Korea (North)|39.017|125.75|Asia/Pyongyang
Seoul|Korea (South)|37.55|126.967|Asia/Seoul
Kuwait|Kuwait|29.333|47.983|Asia/Kuwait
Cayman|Cayman Islands|19.3|-81.383|America/Cayman
Almaty|Kazakhstan|43.25|76.95|Asia/Almaty
Qyzylorda|Kazakhstan|44.8|65.467|Asia/Qyzylorda
Qostanay|Kazakhstan|53.2|63.617|Asia/Qostanay
Aqtobe|Kazakhstan|50.283|57.167|Asia/Aqtobe
Aqtau|Kazakhstan|44.517|50.267|Asia/Aqtau
Atyrau|Kazakhstan|47.117|51.933|Asia/Atyrau
Oral|Kazakhstan|51.217|51.35|Asia/Oral
Vientiane|Laos|17.967|102.6|Asia/Vientiane
Beirut|Lebanon|33.883|35.5|Asia/Beirut
St Lucia|St Lucia|14.017|-61.0|America/St_Lucia
Vaduz|Liechtenstein|47.15|9.517|Europe/Vaduz
Colombo|Sri Lanka|6.933|79.85|Asia/Colombo
Monrovia|Liberia|6.3|-10.783|Africa/Monrovia
Maseru|Lesotho|-29.467|27.5|Africa/Maseru
Vilnius|Lithuania|54.683|25.317|Europe/Vilnius
Luxembourg|Luxembourg|49.6|6.15|Europe/Luxembourg
Riga|Latvia|56.95|24.1|Europe/Riga
Tripoli|Libya|32.9|13.183|Africa/Tripoli
Casablanca|Morocco|33.65|-7.583|Africa/Casablanca
Monaco|Monaco|43.7|7.383|Europe/Monaco
Chisinau|Moldova|47.0|28.833|Europe/Chisinau
Podgorica|Montenegro|42.433|19.267|Europe/Podgorica
Marigot|St Martin (French)|18.067|-63.083|America/Marigot
Antananarivo|Madagascar|-18.917|47.517|Indian/Antananarivo
Majuro|Marshall Islands|7.15|171.2|Pacific/Majuro
Kwajalein|Marshall Islands|9.083|167.333|Pacific/Kwajalein
Skopje|North Macedonia|41.983|21.433|Europe/Skopje
Bamako|Mali|12.65|-8.0|Africa/Bamako
Yangon|Myanmar (Burma)|16.783|96.167|Asia/Yangon
Ulaanbaatar|Mongolia|47.917|106.883|Asia/Ulaanbaatar
Hovd|Mongolia|48.017|91.65|Asia/Hovd
Macau|Macau|22.197|113.542|Asia/Macau
Saipan|Northern Mariana Islands|15.2|145.75|Pacific/Saipan
Martinique|Martinique|14.6|-61.083|America/Martinique
Nouakchott|Mauritania|18.1|-15.95|Africa/Nouakchott
Montserrat|Montserrat|16.717|-62.217|America/Montserrat
Malta|Malta|35.9|14.517|Europe/Malta
Mauritius|Mauritius|-20.167|57.5|Indian/Mauritius
Maldives|Maldives|4.167|73.5|Indian/Maldives
Blantyre|Malawi|-15.783|35.0|Africa/Blantyre
Mexico City|Mexico|19.4|-99.15|America/Mexico_City
Cancun|Mexico|21.083|-86.767|America/Cancun
Merida|Mexico|20.967|-89.617|America/Merida
Monterrey|Mexico|25.667|-100.317|America/Monterrey
Matamoros|Mexico|25.833|-97.5|America/Matamoros
Chihuahua|Mexico|28.633|-106.083|America/Chihuahua
Ciudad Juarez|Mexico|31.733|-106.483|America/Ciudad_Juarez
Ojinaga|Mexico|29.567|-104.417|America/Ojinaga
Mazatlan|Mexico|23.217|-106.417|America/Mazatlan
Bahia Banderas|Mexico|20.8|-105.25|America/Bahia_Banderas
Hermosillo|Mexico|29.067|-110.967|America/Hermosillo
Tijuana|Mexico|32.533|-117.017|America/Tijuana
Kuala Lumpur|Malaysia|3.167|101.7|Asia/Kuala_Lumpur
Kuching|Malaysia|1.55|110.333|Asia/Kuching
Maputo|Mozambique|-25.967|32.583|Africa/Maputo
Windhoek|Namibia|-22.567|17.1|Africa/Windhoek
Noumea|New Caledonia|-22.267|166.45|Pacific/Noumea
Niamey|Niger|13.517|2.117|Africa/Niamey
Norfolk|Norfolk Island|-29.05|167.967|Pacific/Norfolk
Lagos|Nigeria|6.45|3.4|Africa/Lagos
Managua|Nicaragua|12.15|-86.283|America/Managua
Amsterdam|Netherlands|52.367|4.9|Europe/Amsterdam
Oslo|Norway|59.917|10.75|Europe/Oslo
Kathmandu|Nepal|27.717|85.317|Asia/Kathmandu
Nauru|Nauru|-0.517|166.917|Pacific/Nauru
Niue|Niue|-19.017|-169.917|Pacific/Niue
Auckland|New Zealand|-36.867|174.767|Pacific/Auckland
Chatham|New Zealand|-43.95|-176.55|Pacific/Chatham
Muscat|Oman|23.6|58.583|Asia/Muscat
Panama|Panama|8.967|-79.533|America/Panama
Lima|Peru|-12.05|-77.05|America/Lima
Tahiti|French Polynesia|-17.533|-149.567|Pacific/Tahiti
Marquesas|French Polynesia|-9.0|-139.5|Pacific/Marquesas
Gambier|French Polynesia|-23.133|-134.95|Pacific/Gambier
Port Moresby|Papua New Guinea|-9.5|147.167|Pacific/Port_Moresby
Bougainville|Papua New Guinea|-6.217|155.567|Pacific/Bougainville
Manila|Philippines|14.587|120.968|Asia/Manila
Karachi|Pakistan|24.867|67.05|Asia/Karachi
Warsaw|Poland|52.25|21.0|Europe/Warsaw
Miquelon|St Pierre & Miquelon|47.05|-56.333|America/Miquelon
Pitcairn|Pitcairn|-25.067|-130.083|Pacific/Pitcairn
Puerto Rico|Puerto Rico|18.468|-66.106|America/Puerto_Rico
Gaza|Palestine|31.5|34.467|Asia/Gaza
Hebron|Palestine|31.533|35.095|Asia/Hebron
Lisbon|Portugal|38.717|-9.133|Europe/Lisbon
Madeira|Portugal|32.633|-16.9|Atlantic/Madeira
Azores|Portugal|37.733|-25.667|Atlantic/Azores
Palau|Palau|7.333|134.483|Pacific/Palau
Asuncion|Paraguay|-25.267|-57.667|America/Asuncion
Qatar|Qatar|25.283|51.533|Asia/Qatar
Reunion|Réunion|-20.867|55.467|Indian/Reunion
Bucharest|Romania|44.433|26.1|Europe/Bucharest
Belgrade|Serbia|44.833|20.5|Europe/Belgrade
Kaliningrad|Russia|54.717|20.5|Europe/Kaliningrad
Moscow|Russia|55.756|37.618|Europe/Moscow
Simferopol|Ukraine|44.95|34.1|Europe/Simferopol
Kirov|Russia|58.6|49.65|Europe/Kirov
Volgograd|Russia|48.733|44.417|Europe/Volgograd
Astrakhan|Russia|46.35|48.05|Europe/Astrakhan
Saratov|Russia|51.567|46.033|Europe/Saratov
Ulyanovsk|Russia|54.333|48.4|Europe/Ulyanovsk
Samara|Russia|53.2|50.15|Europe/Samara
Yekaterinburg|Russia|56.85|60.6|Asia/Yekaterinburg
Omsk|Russia|55.0|73.4|Asia/Omsk
Novosibirsk|Russia|55.033|82.917|Asia/Novosibirsk
Barnaul|Russia|53.367|83.75|Asia/Barnaul
Tomsk|Russia|56.5|84.967|Asia/Tomsk
Novokuznetsk|Russia|53.75|87.117|Asia/Novokuznetsk
Krasnoyarsk|Russia|56.017|92.833|Asia/Krasnoyarsk
Irkutsk|Russia|52.267|104.333|Asia/Irkutsk
Chita|Russia|52.05|113.467|Asia/Chita
Yakutsk|Russia|62.0|129.667|Asia/Yakutsk
Khandyga|Russia|62.656|135.554|Asia/Khandyga
Vladivostok|Russia|43.167|131.933|Asia/Vladivostok
Ust-Nera|Russia|64.56|143.227|Asia/Ust-Nera
Magadan|Russia|59.567|150.8|Asia/Magadan
Sakhalin|Russia|46.967|142.7|Asia/Sakhalin
Srednekolymsk|Russia|67.467|153.717|Asia/Srednekolymsk
Kamchatka|Russia|53.017|158.65|Asia/Kamchatka
Anadyr|Russia|64.75|177.483|Asia/Anadyr
Kigali|Rwanda|-1.95|30.067|Africa/Kigali
Riyadh|Saudi Arabia|24.633|46.717|Asia/Riyadh
Guadalcanal|Solomon Islands|-9.533|160.2|Pacific/Guadalcanal
Mahe|Seychelles|-4.667|55.467|Indian/Mahe
Khartoum|Sudan|15.6|32.533|Africa/Khartoum
Stockholm|Sweden|59.333|18.05|Europe/Stockholm
Singapore|Singapore|1.283|103.85|Asia/Singapore
St Helena|St Helena|-15.917|-5.7|Atlantic/St_Helena
Ljubljana|Slovenia|46.05|14.517|Europe/Ljubljana
Longyearbyen|Svalbard & Jan Mayen|78.0|16.0|Arctic/Longyearbyen
Bratislava|Slovakia|48.15|17.117|Europe/Bratislava
Freetown|Sierra Leone|8.5|-13.25|Africa/Freetown
San Marino|San Marino|43.917|12.467|Europe/San_Marino
Dakar|Senegal|14.667|-17.433|Africa/Dakar
Mogadishu|Somalia|2.067|45.367|Africa/Mogadishu
Paramaribo|Suriname|5.833|-55.167|America/Paramaribo
Juba|South Sudan|4.85|31.617|Africa/Juba
Sao Tome|Sao Tome & Principe|0.333|6.733|Africa/Sao_Tome
El Salvador|El Salvador|13.7|-89.2|America/El_Salvador
Lower Princes|St Maarten (Dutch)|18.051|-63.047|America/Lower_Princes
Damascus|Syria|33.5|36.3|Asia/Damascus
Mbabane|Eswatini (Swaziland)|-26.3|31.1|Africa/Mbabane
Grand Turk|Turks & Caicos Is|21.467|-71.133|America/Grand_Turk
Ndjamena|Chad|12.117|15.05|Africa/Ndjamena
Kerguelen|French S. Terr.|-49.353|70.218|Indian/Kerguelen
Lome|Togo|6.133|1.217|Africa/Lome
Bangkok|Thailand|13.75|100.517|Asia/Bangkok
Dushanbe|Tajikistan|38.583|68.8|Asia/Dushanbe
Fakaofo|Tokelau|-9.367|-171.233|Pacific/Fakaofo
Dili|East Timor|-8.55|125.583|Asia/Dili
Ashgabat|Turkmenistan|37.95|58.383|Asia/Ashgabat
Tunis|Tunisia|36.8|10.183|Africa/Tunis
Tongatapu|Tonga|-21.133|-175.2|Pacific/Tongatapu
Istanbul|Turkey|41.017|28.967|Europe/Istanbul
Port of Spain|Trinidad & Tobago|10.65|-61.517|America/Port_of_Spain
Funafuti|Tuvalu|-8.517|179.217|Pacific/Funafuti
Taipei|Taiwan|25.05|121.5|Asia/Taipei
Dar es Salaam|Tanzania|-6.8|39.283|Africa/Dar_es_Salaam
Kyiv|Ukraine|50.433|30.517|Europe/Kyiv
Kampala|Uganda|0.317|32.417|Africa/Kampala
Midway|US minor outlying islands|28.217|-177.367|Pacific/Midway
Wake|US minor outlying islands|19.283|166.617|Pacific/Wake
New York|United States|40.714|-74.006|America/New_York
Detroit|United States|42.331|-83.046|America/Detroit
Louisville|United States|38.254|-85.759|America/Kentucky/Louisville
Monticello|United States|36.83|-84.849|America/Kentucky/Monticello
Indianapolis|United States|39.768|-86.158|America/Indiana/Indianapolis
Vincennes|United States|38.677|-87.529|America/Indiana/Vincennes
Winamac|United States|41.051|-86.603|America/Indiana/Winamac
Marengo|United States|38.376|-86.345|America/Indiana/Marengo
Petersburg|United States|38.492|-87.279|America/Indiana/Petersburg
Vevay|United States|38.748|-85.067|America/Indiana/Vevay
Chicago|United States|41.85|-87.65|America/Chicago
Tell City|United States|37.953|-86.761|America/Indiana/Tell_City
Knox|United States|41.296|-86.625|America/Indiana/Knox
Menominee|United States|45.108|-87.614|America/Menominee
Center|United States|47.116|-101.299|America/North_Dakota/Center
New Salem|United States|46.845|-101.411|America/North_Dakota/New_Salem
Beulah|United States|47.264|-101.778|America/North_Dakota/Beulah
Denver|United States|39.739|-104.984|America/Denver
Boise|United States|43.614|-116.203|America/Boise
Phoenix|United States|33.448|-112.073|America/Phoenix
Los Angeles|United States|34.052|-118.243|America/Los_Angeles
Anchorage|United States|61.218|-149.9|America/Anchorage
Juneau|United States|58.302|-134.42|America/Juneau
Sitka|United States|57.176|-135.302|America/Sitka
Metlakatla|United States|55.127|-131.576|America/Metlakatla
Yakutat|United States|59.547|-139.727|America/Yakutat
Nome|United States|64.501|-165.406|America/Nome
Adak|United States|51.88|-176.658|America/Adak
Honolulu|United States|21.307|-157.858|Pacific/Honolulu
Montevideo|Uruguay|-34.909|-56.213|America/Montevideo
Samarkand|Uzbekistan|39.667|66.8|Asia/Samarkand
Tashkent|Uzbekistan|41.333|69.3|Asia/Tashkent
Vatican|Vatican City|41.902|12.453|Europe/Vatican
St Vincent|St Vincent|13.15|-61.233|America/St_Vincent
Caracas|Venezuela|10.5|-66.933|America/Caracas
Tortola|Virgin Islands (UK)|18.45|-64.617|America/Tortola
St Thomas|Virgin Islands (US)|18.35|-64.933|America/St_Thomas
Ho Chi Minh|Vietnam|10.75|106.667|Asia/Ho_Chi_Minh
Efate|Vanuatu|-17.667|168.417|Pacific/Efate
Wallis|Wallis & Futuna|-13.3|-176.167|Pacific/Wallis
Apia|Samoa (western)|-13.833|-171.733|Pacific/Apia
Aden|Yemen|12.75|45.2|Asia/Aden
Mayotte|Mayotte|-12.783|45.233|Indian/Mayotte
Johannesburg|South Africa|-26.25|28.0|Africa/Johannesburg
Lusaka|Zambia|-15.417|28.283|Africa/Lusaka
Harare|Zimbabwe|-17.833|31.05|Africa/Harare`,fi={name:"New Delhi",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},j3=[{id:"new-delhi",name:"New Delhi",country:"India",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"mumbai",name:"Mumbai",country:"India",latitude:19.076,longitude:72.8777,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"kolkata",name:"Kolkata",country:"India",latitude:22.5726,longitude:88.3639,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"chennai",name:"Chennai",country:"India",latitude:13.0827,longitude:80.2707,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"bangalore",name:"Bangalore",country:"India",latitude:12.9716,longitude:77.5946,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"hyderabad",name:"Hyderabad",country:"India",latitude:17.385,longitude:78.4867,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ahmedabad",name:"Ahmedabad",country:"India",latitude:23.0225,longitude:72.5714,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"pune",name:"Pune",country:"India",latitude:18.5204,longitude:73.8567,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"jaipur",name:"Jaipur",country:"India",latitude:26.9124,longitude:75.7873,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"lucknow",name:"Lucknow",country:"India",latitude:26.8467,longitude:80.9462,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"varanasi",name:"Varanasi",country:"India",latitude:25.3176,longitude:82.9739,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ujjain",name:"Ujjain",country:"India",latitude:23.1765,longitude:75.7885,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"patna",name:"Patna",country:"India",latitude:25.5941,longitude:85.1376,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"karachi",name:"Karachi",country:"Pakistan",latitude:24.8607,longitude:67.0011,timezone:"Asia/Karachi",timezoneOffset:5},{id:"lahore",name:"Lahore",country:"Pakistan",latitude:31.5497,longitude:74.3436,timezone:"Asia/Karachi",timezoneOffset:5},{id:"islamabad",name:"Islamabad",country:"Pakistan",latitude:33.6844,longitude:73.0479,timezone:"Asia/Karachi",timezoneOffset:5},{id:"dhaka",name:"Dhaka",country:"Bangladesh",latitude:23.8103,longitude:90.4125,timezone:"Asia/Dhaka",timezoneOffset:6},{id:"kathmandu",name:"Kathmandu",country:"Nepal",latitude:27.7172,longitude:85.324,timezone:"Asia/Kathmandu",timezoneOffset:5.75},{id:"colombo",name:"Colombo",country:"Sri Lanka",latitude:6.9271,longitude:79.8612,timezone:"Asia/Colombo",timezoneOffset:5.5},{id:"dubai",name:"Dubai",country:"UAE",latitude:25.2048,longitude:55.2708,timezone:"Asia/Dubai",timezoneOffset:4},{id:"riyadh",name:"Riyadh",country:"Saudi Arabia",latitude:24.7136,longitude:46.6753,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"mecca",name:"Mecca",country:"Saudi Arabia",latitude:21.4225,longitude:39.8262,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"singapore",name:"Singapore",country:"Singapore",latitude:1.3521,longitude:103.8198,timezone:"Asia/Singapore",timezoneOffset:8},{id:"kuala-lumpur",name:"Kuala Lumpur",country:"Malaysia",latitude:3.139,longitude:101.6869,timezone:"Asia/Kuala_Lumpur",timezoneOffset:8},{id:"jakarta",name:"Jakarta",country:"Indonesia",latitude:-6.2088,longitude:106.8456,timezone:"Asia/Jakarta",timezoneOffset:7},{id:"london",name:"London",country:"UK",latitude:51.5074,longitude:-.1278,timezone:"Europe/London",timezoneOffset:0},{id:"new-york",name:"New York",country:"USA",latitude:40.7128,longitude:-74.006,timezone:"America/New_York",timezoneOffset:-5},{id:"los-angeles",name:"Los Angeles",country:"USA",latitude:34.0522,longitude:-118.2437,timezone:"America/Los_Angeles",timezoneOffset:-8},{id:"toronto",name:"Toronto",country:"Canada",latitude:43.6532,longitude:-79.3832,timezone:"America/Toronto",timezoneOffset:-5},{id:"sydney",name:"Sydney",country:"Australia",latitude:-33.8688,longitude:151.2093,timezone:"Australia/Sydney",timezoneOffset:11},{id:"melbourne",name:"Melbourne",country:"Australia",latitude:-37.8136,longitude:144.9631,timezone:"Australia/Melbourne",timezoneOffset:11},{id:"johannesburg",name:"Johannesburg",country:"South Africa",latitude:-26.2041,longitude:28.0473,timezone:"Africa/Johannesburg",timezoneOffset:2},{id:"nairobi",name:"Nairobi",country:"Kenya",latitude:-1.2921,longitude:36.8219,timezone:"Africa/Nairobi",timezoneOffset:3}],I7={bengaluru:"bangalore",bangalore:"bengaluru",bombay:"mumbai",calcutta:"kolkata",madras:"chennai",gurgaon:"gurugram",gurugram:"gurgaon",allahabad:"prayagraj",prayagraj:"allahabad",baroda:"vadodara",mysore:"mysuru",mysuru:"mysore",panjim:"panaji",madgaon:"margao",trivandrum:"thiruvananthapuram",poona:"pune",benares:"varanasi",banaras:"varanasi",kashi:"varanasi",cochin:"kochi",kochi:"cochin",calicut:"kozhikode",mangalore:"mangaluru",mangaluru:"mangalore",pondicherry:"puducherry",simla:"shimla",vizag:"visakhapatnam",makkah:"mecca",madinah:"medina"},M3=`Panaji|Goa|15.499|73.828
Margao|Goa|15.273|73.958
Ponda|Goa|15.403|74.015
Bicholim|Goa|15.589|73.947
Canacona|Goa|15.01|74.05
Curchorem|Goa|15.263|74.109`,S3=`Medina|Saudi Arabia|24.469|39.611|Asia/Riyadh
Jeddah|Saudi Arabia|21.543|39.173|Asia/Riyadh
Abu Dhabi|United Arab Emirates|24.454|54.377|Asia/Dubai
Sharjah|United Arab Emirates|25.346|55.421|Asia/Dubai
Birmingham|Britain (UK)|52.486|-1.89|Europe/London
Manchester|Britain (UK)|53.481|-2.242|Europe/London
San Francisco|United States|37.775|-122.419|America/Los_Angeles
Houston|United States|29.76|-95.37|America/Chicago
Washington|United States|38.907|-77.037|America/New_York`,ru=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function $0(n,r=new Date){try{const i=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:n,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(r).map(s=>[s.type,Number(s.value)]));return Math.round((Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute)-r.getTime())/9e5)/4}catch{return 0}}let _c=null;function w3(){if(_c)return _c;const n=new Set,r=[],i=c=>{const d=`${ru(c.name)}|${Math.round(c.latitude)}|${Math.round(c.longitude)}`;n.has(d)||(n.add(d),r.push({place:c,name:ru(c.name),region:ru(c.country)}))};j3.forEach(i);const s=(c,d)=>c.split(`
`).forEach(f=>{const[g,m,p,v,A=d??"UTC"]=f.split("|");i({id:`${g}-${p}-${v}`,name:g,country:d?`${m}, India`:m,latitude:Number(p),longitude:Number(v),timezone:A,timezoneOffset:d?5.5:NaN})});return s(M3,"Asia/Kolkata"),s(A3,"Asia/Kolkata"),s(S3),s(b3),_c=r}function k3(n,r=12){const i=ru(n);if(!i)return[];const s=[i,...I7[i]?[I7[i]]:[]],c=d=>Math.min(...s.map(f=>d.name===f?0:d.name.startsWith(f)?1:` ${d.name}`.includes(` ${f}`)?2:d.region.startsWith(f)?3:d.name.includes(f)?4:` ${d.region}`.includes(` ${f}`)?5:9));return w3().map((d,f)=>({f:d,i:f,s:c(d)})).filter(d=>d.s<9).sort((d,f)=>d.s-f.s||d.i-f.i).slice(0,r).map(({f:{place:d}})=>Number.isNaN(d.timezoneOffset)?{...d,timezoneOffset:$0(d.timezone)}:d)}function x3(n){const r=n.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);if(!r||!N3(Number(r[1]),Number(r[2])))return null;const i=Intl.DateTimeFormat().resolvedOptions().timeZone;return{id:"typed",name:`${r[1]}, ${r[2]}`,country:"These coordinates",latitude:Number(r[1]),longitude:Number(r[2]),timezone:i,timezoneOffset:$0(i)}}function N3(n,r){return n>=-90&&n<=90&&r>=-180&&r<=180}function C3(n,r){const i=n>=0?"N":"S",s=r>=0?"E":"W";return`${Math.abs(n).toFixed(4)}°${i}, ${Math.abs(r).toFixed(4)}°${s}`}const Wc=n=>({fontSize:34,fontWeight:"semibold",textColor:"",language:"english",headerFormat:"full",...n}),oi={theme:"light",layout:"horizontal",cellShape:"square",monthView:"month",primaryCalendar:"gregorian",enabledCalendars:["gregorian","hijri"],quickCalendars:["gregorian","hijri","panchang"],firstDayOfWeek:1,showSunTimes:!0,weekdayColors:{default:"",friday:"",saturday:"",sunday:""},weekdayColorMode:"text",weekdayHeader:{fontSize:12,fontWeight:"semibold",format:"short-cap"},headerTypography:{fontSize:32,fontWeight:"normal"},pictureHeader:{enabled:!1,imageData:"",height:"medium",fit:"cover",position:"center",borderRadius:"medium",showCaption:!1,caption:"",captionPosition:"below"},gregorianSettings:Wc({}),hijriSettings:Wc({language:"urdu"}),panchangSettings:Wc({language:"hindi"}),hijriAdjustment:0,hijriRule:"local",monthSystem:"purnimanta",panchangAdjustment:0,moonIconStyle:"realistic",userLocation:fi,englishOnly:!1,glance:"day"};function T3(n){if(!n.englishOnly)return n;const r=i=>({...i,language:"english"});return{...n,gregorianSettings:r(n.gregorianSettings),hijriSettings:r(n.hijriSettings),panchangSettings:r(n.panchangSettings)}}const Nr=["gregorian","hijri","panchang"];function B3(n,r){const i=n.enabledCalendars.includes(r)?n.enabledCalendars:n.enabledCalendars.map(s=>s===n.primaryCalendar?r:s);return{primaryCalendar:r,enabledCalendars:Nr.filter(s=>i.includes(s))}}function z3(n,r,i){return{enabledCalendars:Nr.filter(s=>s===n.primaryCalendar||(s===r?i:n.enabledCalendars.includes(s)))}}const Zs=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),D3=new Set(["#000000","#1f2937","#059669","#7c3aed","#dc2626","#374151"]);function $7(n){if(!Zs(n))return oi;const r=!("hijriRule"in n),i=Object.keys(n).length>0?{cellShape:"tall",theme:"dark"}:{},s={...oi,...i};for(const[g,m]of Object.entries(oi)){const p=n[g];if(p!=null)if(Zs(m)){if(!Zs(p))continue;const v=Object.fromEntries(Object.entries(p).filter(([A,b])=>A in m&&b!==void 0));if(r&&g!=="pictureHeader"&&g!=="userLocation")for(const[A,b]of Object.entries(v))(typeof b=="string"&&D3.has(b)||A==="fontSize"&&(b===70||b===24)||g==="weekdayHeader"&&A==="format")&&delete v[A];s[g]={...m,...v}}else typeof p==typeof m&&Array.isArray(p)===Array.isArray(m)&&(s[g]=p)}Zs(n.calendars)&&(s.enabledCalendars=Object.keys(n.calendars).filter(g=>n.calendars[g]));const c=s,d=Nr,f=d.filter(g=>c.enabledCalendars.includes(g));return d.includes(c.primaryCalendar)||(c.primaryCalendar="gregorian"),n.displayMode==="single"?c.enabledCalendars=[c.primaryCalendar]:c.enabledCalendars=f.includes(c.primaryCalendar)?f:[c.primaryCalendar,...f],c}const E3=n=>n?{...oi,theme:"dark",cellShape:"tall"}:oi,a0="calendar-settings-v4",e0=()=>window.AndroidBridge,af=z.createContext(void 0);function K3({children:n}){const[r,i]=cu(a0,E3(e0()?.wasUpdated?.()??!1));z.useEffect(()=>{window.localStorage.getItem(a0)===null&&i(g=>g)},[i]);const s=z.useMemo(()=>T3($7(r)),[r]),c=z.useCallback(g=>{i(m=>{const p=$7(m);return{...p,...g(p)}})},[i]),d=z.useMemo(()=>({updateSettings:g=>c(()=>g),updateWeekdayColors:g=>c(m=>({weekdayColors:{...m.weekdayColors,...g}})),updatePictureHeader:g=>c(m=>({pictureHeader:{...m.pictureHeader,...g}})),updateCalendarSettings:(g,m)=>c(p=>{const v=`${g}Settings`;return{[v]:{...p[v],...m}}}),updateHeaderTypography:g=>c(m=>({headerTypography:{...m.headerTypography,...g}})),updateWeekdayHeader:g=>c(m=>({weekdayHeader:{...m.weekdayHeader,...g}})),updateLocation:g=>c(()=>({userLocation:g})),setMain:g=>c(m=>B3(m,g)),setBeside:(g,m)=>c(p=>z3(p,g,m)),toggleTheme:()=>c(g=>({theme:g.theme==="dark"?"light":"dark"})),resetSettings:()=>i(oi)}),[c,i]);z.useEffect(()=>{document.documentElement.setAttribute("data-theme",s.theme),e0()?.setTheme?.(s.theme==="light")},[s.theme]);const f=z.useMemo(()=>({settings:s,...d}),[s,d]);return o.jsx(af.Provider,{value:f,children:n})}function pe(){const n=z.useContext(af);if(!n)throw new Error("useSettings must be used within a SettingsProvider");return n}const P3=[{id:"1",title:"New Year",date:"2026-01-01",emoji:"🎉",recurring:"yearly",calendarType:"gregorian"}],Zc=()=>`${Date.now()}-${Math.random().toString(36).slice(2,11)}`,ef=z.createContext(void 0);function U3({children:n}){const[r,i]=cu("calendar-events",P3),[s,c]=cu("calendar-trackers",[]),d=z.useCallback(b=>{const M={...b,id:Zc()};i(N=>[...N,M])},[i]),f=z.useCallback((b,M)=>{i(N=>N.map(E=>E.id===b?{...E,...M}:E))},[i]),g=z.useCallback(b=>{i(M=>M.filter(N=>N.id!==b))},[i]),m=z.useCallback(b=>{i(M=>[...M,...b.map(N=>({...N,id:Zc()}))])},[i]),p=z.useCallback(b=>{c(M=>b.id?M.map(N=>N.id===b.id?{...b,id:N.id}:N):[...M,{...b,id:Zc()}])},[c]),v=z.useCallback(b=>c(M=>M.filter(N=>N.id!==b)),[c]),A=z.useMemo(()=>({events:r,addEvent:d,addEvents:m,updateEvent:f,deleteEvent:g,trackers:s,saveTracker:p,deleteTracker:v}),[r,d,m,f,g,s,p,v]);return o.jsx(ef.Provider,{value:A,children:n})}function Fe(){const n=z.useContext(ef);if(n===void 0)throw new Error("useEvents must be used within an EventsProvider");return n}const Au={light:300,normal:400,semibold:600,bold:700},R3={small:"80px",medium:"120px",large:"160px",xlarge:"200px"},O3={none:"0",small:"0.375rem",medium:"0.5rem",large:"0.75rem"},G3={western:["0","1","2","3","4","5","6","7","8","9"],arabic:["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"],urdu:["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"],hindi:["०","१","२","३","४","५","६","७","८","९"]};function Dt(n,r){const i=G3[r];return String(n).split("").map(s=>{if(s==="-")return"-";if(s===".")return".";const c=parseInt(s,10);return isNaN(c)?s:i[c]}).join("")}const bu={english:{full:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],short:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],letter:["S","M","T","W","T","F","S"]},arabic:{full:["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],short:["أحد","إثن","ثلا","أرب","خمي","جمع","سبت"],letter:["ح","ن","ث","ر","خ","ج","س"]},urdu:{full:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],short:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],letter:["ا","پ","م","ب","ج","ج","ہ"]},hindi:{full:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"],short:["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"],letter:["र","सो","मं","बु","गु","शु","श"]}},H3={english:["January","February","March","April","May","June","July","August","September","October","November","December"],urdu:["جنوری","فروری","مارچ","اپریل","مئی","جون","جولائی","اگست","ستمبر","اکتوبر","نومبر","دسمبر"],hindi:["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"]},ch={english:["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Shaban","Ramadan","Shawwal","Dhul Qadah","Dhul Hijjah"],arabic:["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"],urdu:["محرم","صفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب","شعبان","رمضان","شوال","ذوالقعدہ","ذوالحجہ"]},L3={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]};function vr(n,r,i){const s=n==="hijri"?ch:n==="panchang"?L3:H3;return(s[i]??s.english)[r-1]}const On=n=>n==="english"?"western":n,Q3=[[175347046,0,0],[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,.067],[317,5.849,11790.629],[284,1.899,796.298],[271,.315,10977.079],[243,.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,.645,.98],[103,.636,4694.003],[102,.976,15720.839],[102,4.267,7.114],[99,6.21,2146.17],[98,.68,155.42],[86,5.98,161000.69],[85,1.3,6275.96],[85,3.67,71430.7],[80,1.81,17260.15],[79,3.04,12036.46],[75,1.76,5088.63],[74,3.5,3154.69],[74,4.68,801.82],[70,.83,9437.76],[62,3.98,8827.39],[61,1.82,7084.9],[57,2.78,6286.6],[56,4.39,14143.5],[56,3.47,6279.55],[52,.19,12139.55],[52,1.33,1748.02],[51,.28,5856.48],[49,.49,1194.45],[41,5.37,8429.24],[41,2.4,19651.05],[39,6.17,10447.39],[37,6.04,10213.29],[37,2.57,1059.38],[36,1.71,2352.87],[36,1.78,6812.77],[33,.59,17789.85],[30,.44,83996.85],[30,2.74,1349.87],[25,3.16,4690.48]],Y3=[[628331966747,0,0],[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42],[45,.4,796.3],[36,.47,775.52],[29,2.65,7.11],[21,5.34,.98],[19,1.85,5486.78],[19,4.97,213.3],[17,2.99,6275.96],[16,.03,2544.31],[16,1.43,2146.17],[15,1.21,10977.08],[12,2.83,1748.02],[12,3.26,5088.63],[12,5.27,1194.45],[12,2.08,4694],[11,.77,553.57],[10,1.3,6286.6],[10,4.24,1349.87],[9,2.7,242.73],[9,5.64,951.72],[8,5.3,2352.87],[6,2.65,9437.76],[6,4.67,4690.48]],J3=[[52919,0,0],[8720,1.0721,6283.0758],[309,.867,12566.152],[27,.05,3.52],[16,5.19,26.3],[16,3.68,155.42],[10,.76,18849.23],[9,2.06,77713.77],[7,.83,775.52],[5,4.66,1577.34],[4,1.03,7.11],[4,3.44,5573.14],[3,5.14,796.3],[3,6.05,5507.55],[3,1.19,242.73],[3,6.12,529.69],[3,.31,398.15],[3,2.28,553.57],[2,4.38,5223.69],[2,3.75,.98]],q3=[[289,5.844,6283.076],[35,0,0],[17,5.49,12566.15],[3,5.2,155.42],[1,4.72,3.52],[1,5.3,18849.23],[1,5.97,242.73]],V3=[[114,3.142,0],[8,4.13,6283.08],[1,3.84,12566.15]],_3=[[1,3.14,0]],W3=[[280,3.199,84334.662],[102,5.422,5507.553],[80,3.88,5223.69],[44,3.7,2352.87],[32,4,1577.34]],Z3=[[9,3.9,5507.55],[6,1.73,5223.69]],X3=[[100013989,0,0],[1670700,3.0984635,6283.07585],[13956,3.05525,12566.1517],[3084,5.1985,77713.7715],[1628,1.1739,5753.3849],[1576,2.8469,7860.4194],[925,5.453,11506.77],[542,4.564,3930.21],[472,3.661,5884.927],[346,.964,5507.553],[329,5.9,5223.694],[307,.299,5573.143],[243,4.273,11790.629],[212,5.847,1577.344],[186,5.022,10977.079],[175,3.012,18849.228],[110,5.055,5486.778],[98,.89,6069.78],[86,5.69,15720.84],[86,1.27,161000.69],[65,.27,17260.15],[63,.92,529.69],[57,2.01,83996.85],[56,5.24,71430.7],[49,3.25,2544.31],[47,2.58,775.52],[45,5.54,9437.76],[43,6.01,6275.96],[39,5.36,4694],[38,2.39,8827.39],[37,.83,19651.05],[37,4.9,12139.55],[36,1.67,12036.46],[35,1.84,2942.46],[33,.24,7084.9],[32,.18,5088.63],[32,1.78,398.15],[28,1.21,6286.6],[28,1.9,6279.55],[26,4.59,10447.39]],F3=[[103019,1.10749,6283.07585],[1721,1.0644,12566.1517],[702,3.142,0],[32,1.02,18849.23],[31,2.84,5507.55],[25,1.32,5223.69],[18,1.42,1577.34],[10,5.91,10977.08],[9,1.42,6275.96],[9,.27,5486.78]],I3=[[4359,5.7846,6283.0758],[124,5.579,12566.152],[12,3.14,0],[9,3.63,77713.77],[6,1.87,5573.14],[3,5.47,18849.23]],$3=[[145,4.273,6283.076],[7,3.92,12566.15]],ag=[[4,2.56,6283.08]];function Ze(n,r){let i=0;for(const[s,c,d]of n)i+=s*Math.cos(c+d*r);return i}function eg(n){const r=(n-2451545)/365250,i=Ze(Q3,r),s=Ze(Y3,r),c=Ze(J3,r),d=Ze(q3,r),f=Ze(V3,r),g=Ze(_3,r);let m=(i+s*r+c*r*r+d*r*r*r+f*r*r*r*r+g*r*r*r*r*r)/1e8;return m=m%(2*Math.PI),m<0&&(m+=2*Math.PI),m}function tg(n){const r=(n-2451545)/365250,i=Ze(W3,r),s=Ze(Z3,r);return(i+s*r)/1e8}function ng(n){const r=(n-2451545)/365250,i=Ze(X3,r),s=Ze(F3,r),c=Ze(I3,r),d=Ze($3,r),f=Ze(ag,r);return(i+s*r+c*r*r+d*r*r*r+f*r*r*r*r)/1e8}function lg(n,r){let i=n+Math.PI;i>=2*Math.PI&&(i-=2*Math.PI);const s=-r;return{longitude:i,latitude:s}}function ig(n,r,i){const s=(i-2451545)/36525,c=n-(1.397+31e-5*s)*Math.PI/180*s,d=-.09033/3600*Math.PI/180,f=.03916/3600*Math.PI/180*(Math.cos(c)-Math.sin(c));return{longitude:n+d,latitude:r+f}}function ju(n){const r=(n-2451545)/36525,i=(297.85036+445267.11148*r-.0019142*r*r)*Math.PI/180,s=(93.27191+483202.017538*r-.0036825*r*r)*Math.PI/180,c=(125.04452-1934.136261*r+.0020708*r*r)*Math.PI/180,d=(-17.2*Math.sin(c)-1.32*Math.sin(2*(s-i+c))-.23*Math.sin(2*(s+c))+.21*Math.sin(2*c))/3600*Math.PI/180,f=(9.2*Math.cos(c)+.57*Math.cos(2*(s-i+c))+.1*Math.cos(2*(s+c))-.09*Math.cos(2*c))/3600*Math.PI/180,m=(23.439291-.0130042*r-16e-8*r*r+f*180/Math.PI)*Math.PI/180;return{deltaPsi:d,deltaEpsilon:f,epsilon:m}}function rg(n){const r=eg(n),i=tg(n);let{longitude:s,latitude:c}=lg(r,i);({longitude:s,latitude:c}=ig(s,c,n));const{deltaPsi:d}=ju(n);s+=d;let f=s*180/Math.PI;return f=f%360,f<0&&(f+=360),f}function tf(n){return ng(n)}function nf(n){const{epsilon:r}=ju(n);return r*180/Math.PI}function Bh(n){const r=n*n,i=r*n,s=i*n,c=218.3164477+481267.88123421*n-.0015786*r+i/538841-s/65194e3,d=297.8501921+445267.1114034*n-.0018819*r+i/545868-s/113065e3,f=357.5291092+35999.0502909*n-1536e-7*r+i/2449e4,g=134.9633964+477198.8675055*n+.0087414*r+i/69699-s/14712e3,m=93.272095+483202.0175233*n-.0036539*r-i/3526e3+s/86331e4,p=119.75+131.849*n,v=53.09+479264.29*n,A=313.45+481266.484*n,b=1-.002516*n-74e-7*r;return{Lp:c,D:d,M:f,Mp:g,F:m,A1:p,A2:v,A3:A,E:b}}function Ce(n){return n*Math.PI/180}function lf(n){let r=n%360;return r<0&&(r+=360),r}const sg=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]],ug=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833]],og=[[0,0,1,0,-20905355],[2,0,-1,0,-3699111],[2,0,0,0,-2955968],[0,0,2,0,-569925],[0,1,0,0,48888],[0,0,0,2,-3149],[2,0,-2,0,246158],[2,-1,-1,0,-152138],[2,0,1,0,-170733],[2,-1,0,0,-204586],[0,1,-1,0,-129620],[1,0,0,0,108743],[0,1,1,0,104755],[2,0,0,-2,10321],[0,0,1,2,0],[0,0,1,-2,79661],[4,0,-1,0,-34782],[0,0,3,0,-23210],[4,0,-2,0,-21636],[2,1,-1,0,24208],[2,1,0,0,30824],[1,0,-1,0,-8379],[1,1,0,0,-16675],[2,-1,1,0,-12831],[2,0,2,0,-10445],[4,0,0,0,-11650],[2,0,-3,0,14403],[0,1,-2,0,-7003],[2,0,-1,2,0],[2,-1,-2,0,10056],[1,0,1,0,6322],[2,-2,0,0,-9884],[0,1,2,0,5751]];function cg(n){const r=(n-2451545)/36525,i=Bh(r);let s=i.Lp;for(const[c,d,f,g,m]of sg){const p=c*i.D+d*i.M+f*i.Mp+g*i.F;let v=m*Math.sin(Ce(p));Math.abs(d)===1?v*=i.E:Math.abs(d)===2&&(v*=i.E*i.E),s+=v/1e6}return s+=3958*Math.sin(Ce(i.A1))/1e6,s+=1962*Math.sin(Ce(i.Lp-i.F))/1e6,s+=318*Math.sin(Ce(i.A2))/1e6,lf(s)}function hg(n){const r=(n-2451545)/36525,i=Bh(r);let s=0;for(const[c,d,f,g,m]of ug){const p=c*i.D+d*i.M+f*i.Mp+g*i.F;let v=m*Math.sin(Ce(p));Math.abs(d)===1?v*=i.E:Math.abs(d)===2&&(v*=i.E*i.E),s+=v/1e6}return s-=2235*Math.sin(Ce(i.Lp))/1e6,s+=382*Math.sin(Ce(i.A3))/1e6,s+=175*Math.sin(Ce(i.A1-i.F))/1e6,s+=175*Math.sin(Ce(i.A1+i.F))/1e6,s+=127*Math.sin(Ce(i.Lp-i.Mp))/1e6,s-=115*Math.sin(Ce(i.Lp+i.Mp))/1e6,s}function dg(n){const r=(n-2451545)/36525,i=Bh(r);let s=385000.56;for(const[c,d,f,g,m]of og){const p=c*i.D+d*i.M+f*i.Mp+g*i.F;let v=m*Math.cos(Ce(p));Math.abs(d)===1?v*=i.E:Math.abs(d)===2&&(v*=i.E*i.E),s+=v/1e3}return s}function fg(n){const r=(n-2451545)/36525;let i=cg(n);const s=297.85036+445267.11148*r,c=93.27191+483202.017538*r,d=125.04452-1934.136261*r,f=(-17.2*Math.sin(Ce(d))-1.32*Math.sin(Ce(2*(c-s+d)))-.23*Math.sin(Ce(2*(c+d)))+.21*Math.sin(Ce(2*d)))/3600;return i+=f,lf(i)}const Et=864e5,Te=Math.PI/180,oe=n=>Math.sin(n*Te),ee=n=>Math.cos(n*Te),Kt=n=>(n%360+360)%360,Mr=n=>Kt(n+180)-180,dt=n=>n/Et+24405875e-1,mg=n=>(n-24405875e-1)*Et;function zh(n){const r=2e3+(n-2451545)/365.25,i=r-2e3,s=(r-1820)/100;let c;if(r>=2005&&r<2050)c=62.92+.32217*i+.005589*i*i;else if(r>=1986&&r<2005)c=63.86+.3345*i-.060374*i*i+.0017275*i**3;else if(r>=1950&&r<1986){const d=r-1975;c=45.45+1.067*d-d*d/260-d**3/718}else c=-20+32*s*s-(r>=2050&&r<2150?.5628*(2150-r):0);return c/86400}function mi(n){const r=dt(n)+zh(dt(n));return Kt(rg(r)-20.4898/3600/tf(r))}function Dh(n){return fg(dt(n)+zh(dt(n)))}const nn=n=>Kt(Dh(n)-mi(n));function rf(n){const r=dt(n),i=(r-2451545)/36525;return 23.857092+1.396971*i+3086e-7*i*i+ju(r).deltaPsi/Te}const t0=new Map;function gi(n,r){let i=t0.get(n.timezone);if(i===void 0){try{i=new Intl.DateTimeFormat("en-US",{timeZone:n.timezone,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"})}catch{i=null}t0.set(n.timezone,i)}if(!i)return n.timezoneOffset;const s={};for(const{type:d,value:f}of i.formatToParts(r))s[d]=Number(f);const c=Date.UTC(s.year,s.month-1,s.day,s.hour,s.minute);return Math.round((c-Math.floor(r/6e4)*6e4)/6e4)/60}function hu(n,r){const i=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()),s=i-gi(r,i)*36e5;return i-gi(r,s)*36e5}function Ia(n,r,i=!1){if(n===null)return"—";const s=new Date(Math.round(n/6e4)*6e4+gi(r,n)*36e5),c=s.getUTCHours(),d=String(s.getUTCMinutes()).padStart(2,"0");return`${c%12||12}:${d}${i?"":c<12?" AM":" PM"}`}function sf(n,r,i,s){const c=Math.asin(oe(r)*ee(i)+ee(r)*oe(i)*oe(n))/Te;return{ra:Kt(Math.atan2(oe(n)*ee(i)-oe(r)/ee(r)*oe(i),ee(n))/Te),dec:c,km:s}}function Cr(n){const r=dt(n);return sf(mi(n),0,nf(r),tf(r)*1495978707e-1)}function Eh(n){const r=dt(n)+zh(dt(n));return sf(Dh(n),hg(r),nf(r),dg(r))}function Kh(n,r){const i=dt(n)-2451545,{deltaPsi:s,epsilon:c}=ju(dt(n));return Kt(280.46061837+360.98564736629*i+s/Te*Math.cos(c)+r)}function dl(n,r,i){const s=Kh(r,i.longitude),c=Math.atan(.99664719*Math.tan(i.latitude*Te)),d=6378.14,f=d*Math.cos(c)*ee(s),g=d*Math.cos(c)*oe(s),m=d*.99664719*Math.sin(c),p=n.km*ee(n.dec)*ee(n.ra)-f,v=n.km*ee(n.dec)*oe(n.ra)-g,A=n.km*oe(n.dec)-m,b=Math.hypot(p,v,A),M=Kt(Math.atan2(v,p)/Te),N=Math.asin(A/b)/Te,E=s-M,k=Math.asin(oe(i.latitude)*oe(N)+ee(i.latitude)*ee(N)*ee(E))/Te,S=Kt(Math.atan2(-ee(N)*oe(E),oe(N)*ee(i.latitude)-ee(N)*ee(E)*oe(i.latitude))/Te);return{alt:k,az:S,ra:M,dec:N,km:b}}function du(n,r,i,s){let c=n+Et/2;for(let d=0;d<5;d++){const{ra:f,dec:g}=Cr(c),m=(oe(i)-oe(r.latitude)*oe(g))/(ee(r.latitude)*ee(g));if(Math.abs(m)>1)return null;const p=s*Math.acos(m)/Te,v=Mr(Kh(c,r.longitude)-f);c+=Mr(p-v)/360.985647*Et}return c}function gl(n){const r=new Map;return(i,s)=>{const c=r.get(i);if(c!==void 0)return c;r.size>=n&&r.clear();const d=s();return r.set(i,d),d}}const Tr=n=>`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`,pl=n=>`${n.latitude},${n.longitude},${n.timezone},${n.timezoneOffset}`,gg=gl(1500);function ft(n,r){return gg(`${Tr(n)}|${pl(r)}`,()=>{const i=hu(n,r);return{start:i,sunrise:du(i,r,-.833,-1),sunset:du(i,r,-.833,1)}})}function vi(n,r){const{start:i,sunrise:s,sunset:c}=ft(n,r);let d=i+Et/2;for(let g=0;g<3;g++)d-=Mr(Kh(d,r.longitude)-Cr(d).ra)/360.985647*Et;const f=g=>[du(i,r,g,-1),du(i,r,g,1)];return{start:i,sunrise:s,sunset:c,noon:d,civil:f(-6),nautical:f(-12),astronomical:f(-18),golden:f(6)}}const Mu=29.530588861;function uf(n,r){let i=n;for(let s=0;s<12;s++){const c=Mr(r-nn(i))/12.1907*Et;if(i+=c,Math.abs(c)<1e3)break}return i}const n0=new Map;function Gn(n){let r=n0.get(n);return r===void 0&&(r=uf(mg(245155009766e-5+Mu*n),0),n0.set(n,r)),r}function Ph(n){let r=Math.round((dt(n)-245155009766e-5)/Mu);for(;Gn(r)>n;)r--;for(;Gn(r+1)<=n;)r++;return r}function ln(n,r){const i=Kt(r-nn(n));return uf(n+i/360*Mu*Et,r)}const Rn=(n,r)=>dl(Eh(n),n,r).alt;function Br(n,r,i=24){let c=null,d=null,f=n,g=Rn(f,r)- -.833;for(let m=1;m<=i&&(c===null||d===null);m++){const p=n+m*36e5,v=Rn(p,r)- -.833;if(g<0!=v<0){let A=f,b=p;for(let M=0;M<12;M++){const N=(A+b)/2;Rn(N,r)- -.833<0==g<0?A=N:b=N}g<0?c??=(A+b)/2:d??=(A+b)/2}f=p,g=v}return{rise:c,set:d}}const pg=gl(600);function hh(n,r){return pg(`${Tr(n)}|${pl(r)}`,()=>{const{sunset:i}=ft(n,r);if(i===null)return null;const s=Gn(Math.round((dt(i)-245155009766e-5)/Mu)),c=Rn(i,r)>-.833,d=c?Br(i,r,14).set:null,f=d===null?0:(d-i)/6e4,g=i+f*6e4*4/9,m=dl(Cr(g),g,r),p=dl(Eh(g),g,r),v=Math.acos(Math.min(1,oe(m.dec)*oe(p.dec)+ee(m.dec)*ee(p.dec)*ee(m.ra-p.ra)))/Te,A=Math.asin(1737.4/p.km)/Te*60*(1-ee(v)),b=p.alt-m.alt-(-.1018*A**3+.7319*A**2-6.3226*A+7.1651);return{band:!c||s>i||b<-.96?"none":b<2?"optical":b<5.65?"likely":"eye",v:b,sunset:i,bestTime:g,ageHours:(i-s)/36e5,altitude:Rn(i,r),elongation:v,lagMinutes:f}})}const Sr=(n,r)=>dl(Cr(n),n,r).alt;function yg(n,r){let i=n+Kt(r-mi(n))/.98565*Et;for(let s=0;s<6;s++)i+=Mr(r-mi(i))/.98565*Et;return i}function of(n,r){const i=new Date(n+gi(r,n)*36e5);return new Date(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())}const Xs=696e3,Fs=1737.4,Is=6378.14,ut=(n,r)=>Math.asin(n/r)/Te,$s=(n,r)=>2*Math.asin(Math.sqrt(oe((n.dec-r.dec)/2)**2+ee(n.dec)*ee(r.dec)*oe((n.ra-r.ra)/2)**2))/Te;function vg(n,r,i){let s=1/0,c=n,d=!1,f=!1;for(let g=n-3.5*36e5;g<=n+3.5*36e5;g+=3e5){const m=Cr(g),p=Eh(g);if(r==="moon"){const v={ra:Kt(m.ra+180),dec:-m.dec},A=1.02*(.99834*ut(Is,p.km)+ut(Is,m.km)-ut(Xs,m.km)),b=$s(v,p),M=ut(Fs,p.km);b-A-M<s&&(s=b-A-M,c=g,f=b+M<A),b<A+M&&dl(p,g,i).alt>0&&(d=!0)}else{const v=$s(m,p)-ut(Is,p.km)+ut(Is,m.km)-ut(Xs,m.km)-ut(Fs,p.km);v<s&&(s=v,c=g);const A=dl(m,g,i),b=dl(p,g,i),M=ut(Xs,A.km)+ut(Fs,b.km);A.alt>0&&$s(A,b)<M&&(d=!0,$s(A,b)<ut(Fs,b.km)-ut(Xs,A.km)&&(f=!0))}}return s<0?{at:c,body:r,total:f,seen:d}:null}const Aa=(n,r)=>new Date(n.getFullYear(),n.getMonth(),n.getDate()+r),ra=n=>Math.round(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5),cf=n=>{const r=new Date(n*864e5);return new Date(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate())},Ag=(n,r)=>Math.ceil(29.5*(r-1))+(n-1)*354+Math.floor((3+11*n)/30)-492148,dh=(n,r,i)=>{const s=n*12+(r-1)+i;return{year:Math.floor(s/12),month:s%12+1}};let gr;function bg(n){if(gr===void 0)try{const i=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{timeZone:"UTC",year:"numeric",month:"numeric",day:"numeric"});gr=i.resolvedOptions().calendar==="islamic-umalqura"?i:null}catch{gr=null}if(!gr)return null;const r={};for(const{type:i,value:s}of gr.formatToParts(n*864e5))r[i]=parseInt(s,10);return{year:r.year,month:r.month,day:r.day}}const jg=gl(2e3);function fh(n,r,i,s){return jg(`${n}/${r}/${i==="local"?pl(s):""}`,()=>{const c=Ag(n,r);if(i==="umalqura"){for(let m=c-4;m<=c+4;m++){const p=bg(m);if(p&&p.year===n&&p.month===r&&p.day===1)return m}return c}const d=Math.round(((c-1.5)*864e5-Gn(0))/(29.530588861*864e5)),f=Gn(d),g=Math.floor((f+s.longitude/15*36e5)/864e5);for(let m=g;m<g+4;m++){const p=hh(cf(m),s);if(p&&(p.band==="eye"||p.band==="likely"))return m+1}return g+2})}function mh(n,r,i,s={}){return cf(fh(n,r,s.rule??"local",s.place??fi)+i-1-(s.adjustment??0))}const Mg=gl(3e3);function Sg(n,r={}){const i=r.rule??"local",s=r.place??fi,c=r.adjustment??0;return Mg(`${Tr(n)}/${c}/${i}/${pl(s)}`,()=>{const d=ra(n)+c,f=Math.floor((d+492148)/29.530588861);let g=dh(1,1,f+1);for(;fh(g.year,g.month,i,s)>d;)g=dh(g.year,g.month,-1);return{...g,day:d-fh(g.year,g.month,i,s)+1,monthName:ch.english[g.month-1],monthNameArabic:ch.arabic[g.month-1]}})}function hf(n,r,i={}){const s=dh(n,r,1);return ra(mh(s.year,s.month,1,i))-ra(mh(n,r,1,i))}const wg={"1-1":"Islamic new year","1-10":"Ashura","3-12":"Mawlid","7-27":"Shab-e-Miraj (traditional date)","8-15":"Shab-e-Barat (mid-Shaban)","9-1":"Ramadan begins","9-20":"Last ten nights begin at sunset","10-1":"Eid al-Fitr","12-1":"First ten days of Dhul Hijjah","12-8":"Hajj begins","12-9":"Day of Arafah","12-10":"Eid al-Adha","12-11":"Days of Tashriq begin"},kg=n=>wg[`${n.month}-${n.day}`]??null,ui={english:["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima","Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Amavasya"],hindi:["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा","प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","अमावस्या"]},l0={english:["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"],hindi:["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वाफाल्गुनी","उत्तराफाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वाभाद्रपद","उत्तराभाद्रपद","रेवती"]},i0={english:["Vishkumbha","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma","Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata","Variyan","Parigha","Shiva","Siddha","Sadhya","Shubha","Shukla","Brahma","Indra","Vaidhriti"],hindi:["विष्कुम्भ","प्रीति","आयुष्मान","सौभाग्य","शोभन","अतिगण्ड","सुकर्मा","धृति","शूल","गण्ड","वृद्धि","ध्रुव","व्याघात","हर्षण","वज्र","सिद्धि","व्यतीपात","वरीयान","परिघ","शिव","सिद्ध","साध्य","शुभ","शुक्ल","ब्रह्म","इन्द्र","वैधृति"]},r0={english:["Bava","Balava","Kaulava","Taitila","Garija","Vanija","Vishti","Shakuni","Chatushpada","Naga","Kimstughna"],hindi:["बव","बालव","कौलव","तैतिल","गरज","वणिज","विष्टि","शकुनि","चतुष्पद","नाग","किंस्तुघ्न"]},s0={english:["Ravivara","Somavara","Mangalavara","Budhavara","Guruvara","Shukravara","Shanivara"],hindi:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"]},u0={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]},o0=360/27,gh=n=>(n%360+360)%360;function xg(n){const r=Math.floor(n/6);return r===0?10:r>=57?r-50:(r-1)%7}const fu=n=>Math.floor(gh(mi(n)-rf(n))/30),c0=new Map;function Uh(n){let r=c0.get(n);if(!r){const i=Gn(n),s=fu(i),c=(s+1)%12,d=new Date(i),f=d.getUTCFullYear()-(c>=8&&d.getUTCMonth()<6?1:0);r={index:c,isAdhik:fu(Gn(n+1))===s,samvat:f+57},c0.set(n,r)}return r}function h0(n,r){const{start:i,sunrise:s}=ft(n,r);return Math.floor(nn(s??i+6*36e5)/12)}const Ng=gl(3e3);function df(n,r="purnimanta",i=fi,s=0){return Ng(`${Tr(n)}/${r}/${s}/${pl(i)}`,()=>{const c=Aa(n,s),{start:d,sunrise:f}=ft(c,i),g=f??d+6*36e5,m=nn(g),p=rf(g),v=Math.floor(m/12),A=gh(Dh(g)-p),b=Math.floor(A/o0),M=Math.floor(gh(A+mi(g)-p)/o0),N=xg(m),E=v>=15,k=Uh(Ph(g)),S=r==="purnimanta"&&E&&!k.isAdhik?(k.index+1)%12:k.index,O=n.getDay(),w=(h0(Aa(c,1),i)-v+30)%30===2?(v+1)%30:-1;return{tithi:{name:ui.english[v],nameHindi:ui.hindi[v],number:v%15+1,paksha:E?"krishna":"shukla"},nakshatra:{name:l0.english[b],nameHindi:l0.hindi[b],number:b+1},yoga:{name:i0.english[M],nameHindi:i0.hindi[M],number:M+1},karana:{name:r0.english[N],nameHindi:r0.hindi[N],number:N+1},vara:{name:s0.english[O],nameHindi:s0.hindi[O]},masa:{name:u0.english[S],nameHindi:u0.hindi[S],isAdhik:k.isAdhik,month:S+1},samvat:k.samvat,skipped:w<0?null:{name:ui.english[w],nameHindi:ui.hindi[w],number:w%15+1,paksha:w>=15?"krishna":"shukla"},repeated:h0(Aa(c,-1),i)===v}})}function Su(n,r){const i=[];let s=Math.floor(nn(n)/12),c=ln(n-1.3*864e5,s*12);for(;c<r;){const d=ln(c+432e5,(s+1)%30*12);i.push({index:s,from:c,to:d,number:s%15+1,paksha:s>=15?"krishna":"shukla",name:ui.english[s],nameHindi:ui.hindi[s]}),s=(s+1)%30,c=d}return i}const d0=(n,r)=>{const{sunset:i}=ft(n,r);return i!==null&&Math.floor(nn(i)/12)===29?i:null};function Cg(n,r,i,s="purnimanta"){const c=d0(r,i);if(c!==null&&d0(Aa(r,-1),i)===null){const f=Uh(Ph(c));if(f.index===6&&!f.isAdhik)return"Diwali"}if([n.repeated?null:n.tithi,n.skipped].some(f=>f?.paksha==="shukla"&&f.number===1)){const f=df(Aa(r,1),s,i);if(f.masa.month===1&&!f.masa.isAdhik&&f.tithi.paksha==="shukla")return"Hindu new year"}for(const f of[n.tithi,n.skipped]){if(f?.number===11)return"Ekadashi";if(f?.number===15)return f.paksha==="shukla"?"Purnima":"Amavasya"}return null}const Tg=[["Ram Navami",0,8,"midday"],["Hanuman Jayanti",0,14,"sunrise"],["Buddha Purnima",1,14,"sunrise"],["Guru Purnima",3,14,"sunrise"],["Raksha Bandhan",4,14,"sunrise"],["Janmashtami",4,22,"midnight"],["Ganesh Chaturthi",5,3,"midday"],["Navratri begins",6,0,"sunrise"],["Dussehra",6,9,"afternoon"],["Karwa Chauth",6,18,"dusk"],["Dhanteras",6,27,"dusk"],["Govardhan Puja",7,0,"sunrise"],["Bhai Dooj",7,1,"midday"],["Chhath Puja",7,5,"sunrise"],["Guru Nanak Jayanti",7,14,"sunrise"],["Vasant Panchami",10,4,"morning"],["Maha Shivaratri",10,28,"midnight"]];function Rh(n,r,i){const{start:s,sunrise:c,sunset:d}=ft(n,i),f=c??s+6*36e5,g=d??s+18*36e5,m={sunrise:0,morning:.25,midday:.5,afternoon:.66,dusk:1,midnight:0}[r];return r==="midnight"?g+(864e5-(g-f))/2:f+(g-f)*m}function f0(n,r,i,s){const c=of(n,s);for(let d=-1;d<3;d++){const f=Aa(c,d),g=Rh(f,i,s);if(g>=n&&g<r)return f}return c}const Bg=gl(200);function zg(n,r){return Bg(`${n}|${pl(r)}`,()=>{const i=new Map,s=Uh(n),c=Gn(n),d=(g,m)=>i.set(ra(g),[...i.get(ra(g))??[],m]);if(s.isAdhik)return i;const f=g=>{const m=g===0?c:ln(c+(g-1.5)*.984*864e5,g*12);return[m,ln(m+432e5,(g+1)*12%360)]};for(const[g,m,p,v]of Tg)m===s.index&&d(f0(...f(p),v,r),g);if(s.index===11){const[g,m]=f(14),p=f0(g,m,"dusk",r),v=ft(Aa(p,1),r),A=ln(g+36e5,174)>Rh(p,"midnight",r)&&v.sunrise!==null&&v.sunset!==null&&m>v.sunrise+(v.sunset-v.sunrise)*7/8,b=Aa(p,A?1:0);d(b,"Holika Dahan"),d(Aa(b,1),"Holi")}return i})}function Dg(n,r){const i=ft(n,r).start,s=Ph(i+432e5),c=[];for(const d of[s-1,s,s+1])c.push(...zg(d,r).get(ra(n))??[]);if(n.getMonth()===0&&n.getDate()>10&&n.getDate()<20){const d=f=>Rh(f,"dusk",r);fu(d(n))===9&&fu(d(Aa(n,-1)))===8&&c.push("Makar Sankranti")}return c}function Eg(n,r,i){const s=[8,2,7,5,6,4,3][n],c=(i-r)/8;return[r+(s-1)*c,r+s*c]}const m0={"1-1":"New Year's Day","3-8":"Women's Day","4-22":"Earth Day","5-1":"Labour Day","12-25":"Christmas"},g0={"1-26":"Republic Day","4-14":"Ambedkar Jayanti","8-15":"Independence Day","9-5":"Teachers' Day","10-2":"Gandhi Jayanti","11-14":"Children's Day"};function Kg(n){const r=n%19,i=Math.floor(n/100),s=n%100,c=(19*r+i-Math.floor(i/4)-Math.floor((i-Math.floor((i+8)/25)+1)/3)+15)%30,d=(32+2*(i%4)+2*Math.floor(s/4)-c-s%4)%7,f=c+d-7*Math.floor((r+11*c+22*d)/451)+114;return new Date(n,Math.floor(f/31)-1,f%31+1)}function Pg(n,r){const i=`${n.getMonth()+1}-${n.getDate()}`,s=[];if(m0[i]&&s.push(m0[i]),g0[i]&&/^Asia\/(Kolkata|Calcutta)$/.test(r.timezone)&&s.push(g0[i]),n.getMonth()===2||n.getMonth()===3){const c=Kg(n.getFullYear()),d=Math.round((c.getTime()-n.getTime())/864e5);d===2&&s.push("Good Friday"),d===0&&s.push("Easter")}return s}const p0={"2-14":"Valentine's Day","3-20":"Day of Happiness","3-22":"Water Day","4-7":"World Health Day","4-23":"Book Day","5-31":"No Tobacco Day","6-5":"Environment Day","6-21":"Yoga Day","7-11":"Population Day","8-19":"Photography Day","9-21":"Day of Peace","10-5":"World Teachers' Day","10-10":"Mental Health Day","10-31":"Halloween","11-19":"Men's Day","12-1":"AIDS Day","12-3":"Day of Persons with Disabilities","12-10":"Human Rights Day","12-24":"Christmas Eve","12-31":"New Year's Eve"},y0={"1-12":"National Youth Day","1-15":"Army Day","1-23":"Netaji Jayanti","1-25":"Voters' Day","1-30":"Martyrs' Day","2-28":"Science Day","4-24":"Panchayati Raj Day","5-11":"Technology Day","7-1":"Doctors' Day","7-26":"Kargil Victory Day","8-7":"Handloom Day","8-29":"Sports Day","9-14":"Hindi Diwas","9-15":"Engineers' Day","10-8":"Air Force Day","10-31":"National Unity Day","11-26":"Constitution Day","12-4":"Navy Day","12-16":"Victory Day","12-23":"Farmers' Day"};function Ug(n,r){const i=n.getMonth()+1,s=n.getDate(),c=`${i}-${s}`,d=[];if(p0[c]&&d.push(p0[c]),y0[c]&&/^Asia\/(Kolkata|Calcutta)$/.test(r.timezone)&&d.push(y0[c]),n.getDay()===0){const f=Math.ceil(s/7);i===5&&f===2&&d.push("Mother's Day"),i===6&&f===3&&d.push("Father's Day"),i===8&&f===1&&d.push("Friendship Day")}return d}const wu=n=>({adjustment:n.hijriAdjustment,rule:n.hijriRule,place:n.userLocation}),Pt=(n,r)=>Sg(n,wu(r)),sn=(n,r)=>df(n,r.monthSystem,r.userLocation,r.panchangAdjustment),be=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;function Hn(n){const[r,i,s]=n.split("-").map(Number);return new Date(r,i-1,s)}const ff=(n,r)=>ra(n)===ra(r);function Oh(n,r,i){const s=Hn(n.date);if(ff(s,r))return!0;if(n.recurring==="none"||ra(r)<ra(s))return!1;if(n.recurring==="weekly")return s.getDay()===r.getDay();const c=n.recurring==="yearly";if(n.calendarType==="hijri"){const f=Pt(s,i),g=Pt(r,i);return c&&f.month!==g.month?!1:g.day===f.day||f.day===30&&g.day===29&&hf(g.year,g.month,wu(i))===29}if(n.calendarType==="panchang"){const f=sn(s,i),g=sn(r,i);return c&&(f.masa.month!==g.masa.month||g.masa.isAdhik)?!1:[g.repeated?null:g.tithi,g.skipped].some(p=>p?.number===f.tithi.number&&p.paksha===f.tithi.paksha)}if(c&&s.getMonth()!==r.getMonth())return!1;const d=new Date(r.getFullYear(),r.getMonth()+1,0).getDate();return r.getDate()===Math.min(s.getDate(),d)}function Xe(n,r,i,s=!0){return{date:n,gregorian:{day:n.getDate(),month:n.getMonth(),year:n.getFullYear()},hijri:Pt(n,i),panchang:sn(n,i),events:r.filter(c=>Oh(c,n,i)).sort((c,d)=>(c.time??"").localeCompare(d.time??"")),isToday:ff(n,new Date),isCurrentMonth:s,dayOfWeek:n.getDay()}}function Ut(n,r,i){const s=[];if(r.includes("gregorian"))for(const d of Pg(n.date,i.userLocation))s.push({calendar:"gregorian",name:d});const c=r.includes("hijri")&&kg(n.hijri);if(c&&s.push({calendar:"hijri",name:c}),r.includes("panchang")){const d=Dg(n.date,i.userLocation),f=Cg(n.panchang,n.date,i.userLocation,i.monthSystem);f&&(!d.length||!wr.has(f))&&d.push(f);for(const g of d)s.push({calendar:"panchang",name:g})}return s}const wr=new Set(["Ekadashi","Purnima","Amavasya"]);function Gh(n,r){if(n.hijri.day>3&&n.hijri.day<27)return null;const i=hh(n.date,r.userLocation);if(!i||i.ageHours<-12||i.ageHours>72)return null;const s=hh(Aa(n.date,-1),r.userLocation);return s&&s.ageHours>0&&(s.band==="eye"||s.band==="likely")?null:i}const mu={none:{short:"No moon",long:"The new crescent cannot be seen this evening, even with a telescope."},optical:{short:"Telescope",long:"The new crescent may be found with binoculars or a telescope, not by eye."},likely:{short:"Faint moon",long:"The new crescent may be seen by eye if the sky is very clear."},eye:{short:"Crescent",long:"The new crescent should be easy to see by eye in a clear sky."}},fl=(n,r,i)=>{if(r==="gregorian")return`${n.getFullYear()}-${n.getMonth()}`;if(r==="hijri"){const c=Pt(n,i);return`${c.year}-${c.month}`}const s=sn(n,i);return`${s.masa.month}-${s.masa.isAdhik}`};function Ln(n,r,i){if(r==="gregorian")return{first:new Date(n.getFullYear(),n.getMonth(),1),last:new Date(n.getFullYear(),n.getMonth()+1,0)};if(r==="hijri"){const f=Pt(n,i),g=Aa(n,1-f.day);return{first:g,last:Aa(g,hf(f.year,f.month,wu(i))-1)}}const s=fl(n,r,i);let c=Aa(n,0),d=c;for(;fl(Aa(c,-1),r,i)===s;)c=Aa(c,-1);for(;fl(Aa(d,1),r,i)===s;)d=Aa(d,1);return{first:c,last:d}}function mf(n,r,i,s){const{first:c,last:d}=Ln(n,r,s);return i>0?Aa(d,1):Ln(Aa(c,-1),r,s).first}function kr(n,r,i){return r==="gregorian"?n.getFullYear():r==="hijri"?Pt(n,i).year:sn(n,i).samvat}function gf(n,r,i,s){if(n==="gregorian")return new Date(r,i-1,1);if(n==="hijri")return mh(r,i,1,wu(s));let c=new Date(r-57,2+i-1,1);for(let d=0;d<80;d++,c=Aa(c,1)){const f=sn(c,s);if(f.masa.month===i&&!f.masa.isAdhik&&f.samvat===r)return Ln(c,n,s).first}return new Date(r-57,2+i-1,15)}function pf(n,r,i,s,c){const{first:d,last:f}=Ln(n,r,c),g=(d.getDay()-i+7)%7,m=ra(f)-ra(d)+1,p=Math.ceil((g+m)/7)*7,v=Array.from({length:p},(A,b)=>Xe(Aa(d,b-g),s,c,b>=g&&b<g+m));return{first:d,last:f,days:v}}function mt(n,r,i){const s=r==="gregorian"?n.gregorian.day:r==="hijri"?n.hijri.day:n.panchang.tithi.number;return Dt(s,On(i))}const rn=(n,r)=>r==="hindi"?n==="shukla"?"शुक्ल":"कृष्ण":n==="shukla"?"Shukla":"Krishna";function jt(n,r,i){if(r==="gregorian")return vr(r,n.gregorian.month+1,i);if(r==="hijri")return vr(r,n.hijri.month,i);const{month:s,isAdhik:c}=n.panchang.masa;return`${c?i==="hindi"?"अधिक ":"Adhik ":""}${vr(r,s,i)}`}const Ai=(n,r,i)=>fl(n.date,r,i)!==fl(Aa(n.date,-1),r,i);function Qn(n,r,i,s,c){const d=[];for(let A=n.first;ra(A)<=ra(n.last);A=Aa(A,1))(!d.length||fl(A,r,c)!==fl(d[d.length-1].date,r,c))&&d.push(Xe(A,[],c));const f=On(i),g=A=>{if(s==="numeric"){const M=r==="gregorian"?A.gregorian.month+1:r==="hijri"?A.hijri.month:A.panchang.masa.month;return Dt(M,f).padStart(2,Dt(0,f))}const b=jt(A,r,i);return r==="gregorian"&&i==="english"&&(s.startsWith("short")||d.length>1)?b.slice(0,3):b},m=A=>{const b=kr(A,r,c);return Dt(s==="short-year"?b%100:b,f)},p=m(n.first),v=m(n.last);return{months:[...new Set(d.map(g))].join(" – "),year:s==="month-only"?"":p===v?v:`${p} – ${v}`}}const Rg=(n,r)=>ft(n.date,r.userLocation),Ar=4,v0=3;function Og(n){const r=n.length;return{above:r*Ar,below:n.some(i=>i>0)?r*Ar+1:0}}function Gg(n,r,i,s,c,d,f){const g=(s-(c-1)/2)*Ar,m=i.tops[n]+(f?-v0-(c-1-s)*Ar:g),p=i.bottoms[n]+(f?v0+s*Ar:g),v=r*i.width/7+d;return r===0?[[0,m],[i.width,m]]:[[0,p],[v,p],[v,m],[i.width,m]]}function Hg(n,r,i){const s=n.flatMap((c,d)=>c.map(f=>({calendar:d,start:f})));return s.map(({calendar:c,start:d})=>{const f=Math.floor(d/7),g=s.filter(A=>Math.floor(A.start/7)===f).sort((A,b)=>A.start-b.start||A.calendar-b.calendar),m=g.findIndex(A=>A.calendar===c&&A.start===d),p=g.filter(A=>A.start===d),v=p.length>1?(p.findIndex(A=>A.calendar===c)-(p.length-1)/2)*3:0;return{calendar:c,start:d,points:Gg(f,d%7,r,m,g.length,v,i)}})}function ph(n,r,i=!1){const s=n.filter((g,m)=>m===0||Math.hypot(g[0]-n[m-1][0],g[1]-n[m-1][1])>.01),c=g=>String(Math.round(g*100)/100);let d=`M${c(s[0][0])} ${c(s[0][1])}`;for(let g=1;g<s.length-1;g++){const[m,p,v]=[s[g-1],s[g],s[g+1]],A=Math.hypot(p[0]-m[0],p[1]-m[1]),b=Math.hypot(v[0]-p[0],v[1]-p[1]),M=Math.min(r,A/2,b/2);d+=`L${c(p[0]+(m[0]-p[0])/A*M)} ${c(p[1]+(m[1]-p[1])/A*M)}Q${c(p[0])} ${c(p[1])} ${c(p[0]+(v[0]-p[0])/b*M)} ${c(p[1]+(v[1]-p[1])/b*M)}`}const f=s[s.length-1];return`${d}L${c(f[0])} ${c(f[1])}${i?"Z":""}`}function Lg(n,r,i){let s="";for(let c=0;c<n.length;c+=2){const d=n[c+1],f=d===void 0?[[r.width,r.height],[0,r.height]]:[...d].reverse(),g=ph(n[c],i),m=ph(f,i);s+=`${g}${m.replace("M","L")}Z`}return s}const A0=10;function yf({days:n,others:r,basis:i,firsts:s,vertical:c=!1,roomy:d=!1}){const f=z.useRef(null),g=z.useRef(s),[m,p]=z.useState(null);z.useLayoutEffect(()=>{const b=f.current?.parentElement;if(!b)return;const M=g.current(b),N=()=>{const k=b.getBoundingClientRect(),[S,O]=c?[k.height,k.width]:[k.width,k.height],w=[],W=[];for(const T of M){const H=T.getBoundingClientRect(),_=getComputedStyle(T),I=T.tagName!=="BUTTON",q=I?parseFloat(_.paddingTop):0,ea=I?parseFloat(_.paddingBottom):0;w.push(c?H.left-k.left:H.top-k.top+q),W.push(c?H.right-k.left:H.bottom-k.top-ea)}p(T=>T&&T.width===S&&T.height===O&&T.tops.every((H,_)=>H===w[_])&&T.bottoms.every((H,_)=>H===W[_])?T:{width:S,height:O,tops:w,bottoms:W})};N();const E=new ResizeObserver(N);return E.observe(b),M.forEach(k=>E.observe(k)),()=>E.disconnect()},[n,c]);const v=z.useMemo(()=>r.map(b=>({calendar:b,at:n.flatMap((M,N)=>N>0&&Ai(M,b,i)?[N]:[])})),[n,r,i]),A=m&&m.tops.length*7===n.length?Hg(v.map(b=>b.at),m,d):[];return o.jsx("svg",{ref:f,className:"month-lines","aria-hidden":!0,viewBox:m?c?`0 0 ${m.height} ${m.width}`:`0 0 ${m.width} ${m.height}`:void 0,preserveAspectRatio:"none",children:m&&m.tops.length*7===n.length&&o.jsx("g",{transform:c?"matrix(0 1 1 0 0 0)":void 0,children:v.map(({calendar:b},M)=>{const N=A.filter(E=>E.calendar===M);return o.jsxs("g",{className:b,children:[M===0&&o.jsx("path",{className:"shade",d:Lg(N.map(E=>E.points),m,A0)}),N.filter(E=>m.bottoms[Math.floor(E.start/7)]-m.tops[Math.floor(E.start/7)]>8).map(E=>o.jsx("path",{className:"line",d:ph(E.points,A0)},E.start))]},b)})})})}const ml={gregorian:"Gregorian",hijri:"Hijri",panchang:"Panchang"};function ge({options:n,value:r,onChange:i,labels:s,off:c=[],label:d}){return o.jsx("div",{className:"choices",role:"radiogroup","aria-label":d,children:n.map(f=>o.jsx("button",{type:"button",role:"radio","aria-checked":r===f,disabled:c.includes(f),onClick:()=>i(f),children:s?.[f]??f},f))})}function $a({label:n,hint:r,children:i}){return o.jsxs("div",{className:"form-row",children:[o.jsx("p",{className:"form-label",children:n}),r&&o.jsx("p",{className:"form-hint",children:r}),i]})}function b0({options:n,value:r,onChange:i,label:s}){return o.jsx("div",{className:"pictured",role:"radiogroup","aria-label":s,children:n.map(c=>o.jsxs("button",{type:"button",role:"radio","aria-checked":r===c.value,onClick:()=>i(c.value),children:[o.jsx("span",{"aria-hidden":!0,children:c.picture}),c.name]},c.value))})}function j0({value:n,onChange:r,min:i,max:s,label:c,text:d}){return o.jsxs("div",{className:"stepped",role:"group","aria-label":c,children:[o.jsx("button",{type:"button",disabled:n<=i,onClick:()=>r(n-1),"aria-label":"One day earlier",children:"−"}),o.jsx("output",{"aria-live":"polite",children:d}),o.jsx("button",{type:"button",disabled:n>=s,onClick:()=>r(n+1),"aria-label":"One day later",children:"+"})]})}function ht({checked:n,onChange:r,label:i,description:s}){return o.jsxs("label",{className:"toggle",children:[o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"form-label",children:i}),s&&o.jsx("span",{className:"form-hint",children:s})]}),o.jsx("input",{type:"checkbox",role:"switch",checked:n,onChange:c=>r(c.target.checked)}),o.jsx("i",{"aria-hidden":!0})]})}function yh({value:n,onChange:r,min:i,max:s,label:c}){const[d,f]=z.useState(null);return o.jsxs("span",{className:"flex items-center gap-2",children:[o.jsx("input",{className:"field !w-24",type:"number","aria-label":c,min:i,max:s,value:d??n,onChange:g=>f(g.target.value),onBlur:()=>{d!==null&&r(Math.max(i,Math.min(s,parseInt(d)||n))),f(null)},onKeyDown:g=>g.key==="Enter"&&g.currentTarget.blur()}),o.jsxs("span",{className:"form-hint",children:["pixels, ",i," to ",s]})]})}const vf=n=>/^#[0-9a-f]{6}$/i.test(n);function vh(n){const[r,i,s]=[1,3,5].map(g=>parseInt(n.slice(g,g+2),16)/255),c=Math.max(r,i,s),d=c-Math.min(r,i,s);return{h:(d===0?0:c===r?((i-s)/d+6)%6:c===i?(s-r)/d+2:(r-i)/d+4)*60,s:c===0?0:d/c,v:c}}function gu({h:n,s:r,v:i}){const s=c=>{const d=(c+n/60)%6;return Math.round((i-i*r*Math.max(0,Math.min(d,4-d,1)))*255).toString(16).padStart(2,"0")};return`#${s(5)}${s(3)}${s(1)}`}const Qg={month:"M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z",day:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",events:"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",settings:"M4 7h9m5 0h2M4 17h2m5 0h9M15.5 9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8.5 19.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",calendars:"M8 4h10a2 2 0 012 2v10M6 8h8a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2z",look:"M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1.300-1-1.500-1-2.700 0-.9.8-1.500 1.800-1.500H17a4 4 0 004-4c0-4.400-4-8-9-8zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01",week:"M4 5h16v14H4zM9.300 5v14M14.700 5v14",title:"M5 6h14M12 6v13M9 19h6",picture:"M4 5h16v14H4zM4 16l4.500-4.500 4 4L15 13l5 5M15.500 9h.01",place:"M12 21s7-6.100 7-11.500a7 7 0 10-14 0C5 14.900 12 21 12 21zM12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z",save:"M12 4v11m0 0l-4-4m4 4l4-4M5 19h14",back:"M15 19l-7-7 7-7",next:"M9 5l7 7-7 7",open:"M6 9l6 6 6-6",add:"M12 5v14M5 12h14",close:"M6 18L18 6M6 6l12 12",light:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",dark:"M20.400 15.400A9 9 0 018.600 3.600 9 9 0 1020.400 15.400z",bell:"M6 16.500V11a6 6 0 1112 0v5.500l1.500 2h-15zM10 21h4M12 5V3.500",tick:"M5 12.500l4.500 4.500L19 7.500",all:"M5 5h5.500v5.500H5zM13.500 5H19v5.500h-5.500zM5 13.500h5.500V19H5zM13.500 13.500H19V19h-5.500z",star:"M12 3.800l2.500 5.200 5.700.800-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.800z",crescent:"M17.500 16.800A8 8 0 1114 4.300a6.600 6.600 0 103.500 12.500z",lamp:"M3.500 13h17c-.600 4-3.900 6-8.500 6s-7.900-2-8.500-6zM12 10.500c-1.600 0-2.600-1-2.600-2.400C9.400 6.300 12 3.500 12 3.500s2.600 2.800 2.600 4.600c0 1.400-1 2.400-2.600 2.400z",moon:"M12 20.500a8.500 8.500 0 100-17 8.500 8.500 0 000 17zM9.500 10a1.800 1.800 0 100-3.600 1.800 1.800 0 000 3.600zM14.800 15.600a2.200 2.200 0 100-4.400 2.200 2.200 0 000 4.400zM9 15.500h.01"};function Ra({name:n,size:r=22}){return o.jsx("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:"shrink-0",children:o.jsx("path",{d:Qg[n]})})}const M0={"#c0262d":"Red","#d9541e":"Orange","#b7791f":"Amber","#3f7d20":"Green","#0f766e":"Teal","#0e7490":"Sea blue","#1d4ed8":"Blue","#5b3cc4":"Indigo","#9333a8":"Purple","#be185d":"Pink","#7a5238":"Brown","#64748b":"Slate"},au=n=>Math.min(1,Math.max(0,n));function Hh({value:n,onChange:r,label:i,plain:s,shown:c=d=>d}){const d=n!==""&&!(n.toLowerCase()in M0),[f,g]=z.useState(!1);return o.jsxs("div",{className:"picker",children:[o.jsxs("div",{className:"swatches",role:"radiogroup","aria-label":i,children:[s&&o.jsx("button",{type:"button",role:"radio","aria-checked":n==="","aria-label":s,title:s,className:"plain",onClick:()=>{r(""),g(!1)},children:n===""?o.jsx(Ra,{name:"tick",size:18}):"A"}),Object.entries(M0).map(([m,p])=>o.jsx("button",{type:"button",role:"radio","aria-checked":n.toLowerCase()===m,"aria-label":p,title:p,style:{background:c(m)},onClick:()=>{r(m),g(!1)},children:n.toLowerCase()===m&&o.jsx(Ra,{name:"tick",size:18})},m)),o.jsx("button",{type:"button","aria-expanded":f,"aria-label":"Mix a colour",title:"Mix a colour",className:`mix ${d?"own":""}`,style:d?{background:c(n)}:void 0,onClick:()=>g(!f),children:o.jsx(Ra,{name:d&&!f?"tick":f?"close":"add",size:18})})]}),f&&o.jsx(Yg,{value:vf(n)?n:"#1d4ed8",onChange:r})]})}function Yg({value:n,onChange:r}){const[i,s]=z.useState(()=>vh(n)),[c,d]=z.useState(null),f=v=>{s(v),d(null),r(gu(v))},g=v=>{const A=v.currentTarget.getBoundingClientRect();f({...i,s:au((v.clientX-A.left)/A.width),v:1-au((v.clientY-A.top)/A.height)})},m=v=>{const A={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,.05],ArrowDown:[0,-.05]}[v.key];A&&(v.preventDefault(),f({...i,s:au(i.s+A[0]),v:au(i.v+A[1])}))},p=gu(i);return o.jsxs("div",{className:"mixer",style:{"--hue":`hsl(${i.h} 100% 50%)`,"--now":p},onTouchStart:v=>v.stopPropagation(),children:[o.jsx("div",{className:"mixer-field",role:"slider",tabIndex:0,"aria-label":"Strength and light","aria-valuenow":Math.round(i.s*100),"aria-valuetext":`Strength ${Math.round(i.s*100)}, light ${Math.round(i.v*100)}`,onKeyDown:m,onPointerDown:v=>{v.currentTarget.setPointerCapture(v.pointerId),g(v)},onPointerMove:v=>{v.buttons&&g(v)},children:o.jsx("i",{style:{left:`${i.s*100}%`,top:`${(1-i.v)*100}%`}})}),o.jsx("input",{className:"mixer-hue",type:"range",min:0,max:359,value:Math.round(i.h),"aria-label":"Hue",onChange:v=>f({...i,h:Number(v.target.value)})}),o.jsxs("label",{className:"mixer-code",children:[o.jsx("i",{}),o.jsx("span",{children:"Colour code"}),o.jsx("input",{className:"field",value:c??p,maxLength:7,spellCheck:!1,onBlur:()=>d(null),onChange:v=>{const A=v.target.value.trim(),b=A.startsWith("#")?A:`#${A}`;d(A),vf(b)&&(s(vh(b)),r(b.toLowerCase()))}})]})]})}function xr(){const{settings:n,toggleTheme:r}=pe(),i=n.theme==="dark";return o.jsx("button",{type:"button",className:"round theme-button",onClick:r,"aria-label":i?"Use the light theme":"Use the dark theme",children:o.jsx(Ra,{name:i?"light":"dark",size:20})})}const Jg={gregorian:"CE",hijri:"AH",panchang:"Vikram Samvat"};function Af({settings:n,basis:r,span:i,onPick:s,onClose:c}){const d=n.primaryCalendar,f=n[`${d}Settings`].language,g=k=>d==="gregorian"?k.getMonth()+1:d==="hijri"?Pt(k,r).month:sn(k,r).masa.month,m={year:kr(i.last,d,r),month:g(i.last)},p=new Date,v={year:kr(p,d,r),month:g(p)},[A,b]=z.useState(m.year),M=Number.isInteger(A)&&A>=1&&A<=9999,N=z.useMemo(()=>M?Array.from({length:12},(k,S)=>gf(d,A,S+1,r)):[],[M,d,A,r]),E=k=>{s(k),c()};return o.jsx("div",{className:"modal-overlay",onClick:c,onKeyDown:k=>k.key==="Escape"&&c(),children:o.jsxs("div",{className:"month-picker",role:"dialog","aria-label":"Choose a month",onClick:k=>k.stopPropagation(),children:[o.jsxs("div",{className:"picker-head",children:[o.jsx("h3",{children:"Choose a month"}),o.jsx("button",{type:"button",className:"round",onClick:c,"aria-label":"Close",children:o.jsx(Ra,{name:"close",size:20})})]}),o.jsxs("div",{className:"picker-year",children:[o.jsx("button",{type:"button",className:"round",onClick:()=>b(A-1),"aria-label":"Previous year",children:o.jsx(Ra,{name:"back"})}),o.jsxs("label",{children:[o.jsx("input",{type:"number",inputMode:"numeric",value:A,"aria-label":"Year",onChange:k=>b(Number(k.target.value)),className:"year-input"}),o.jsxs("small",{children:[ml[d],", ",Jg[d]]})]}),o.jsx("button",{type:"button",className:"round",onClick:()=>b(A+1),"aria-label":"Next year",children:o.jsx(Ra,{name:"next"})})]}),o.jsx("div",{className:"picker-grid",children:Array.from({length:12},(k,S)=>S+1).map(k=>{const S=A===m.year&&k===m.month,O=A===v.year&&k===v.month;return o.jsxs("button",{type:"button",disabled:!M,"aria-pressed":S,className:`month-choice ${S?"on":""} ${O?"now":""}`,onClick:()=>E(N[k-1]),children:[o.jsxs("small",{children:[Dt(k,On(f)),O&&o.jsx("em",{children:"Now"})]}),o.jsx("span",{className:f,children:vr(d,k,f)}),d!=="gregorian"&&o.jsx("small",{children:N[k-1]?.toLocaleDateString("en-US",{day:"numeric",month:"short",year:"2-digit"})})]},k)})}),o.jsx("button",{type:"button",className:"main-button w-full mt-3",onClick:()=>E(p),children:"Go to this month"})]})})}function S0({back:n=!1}){return o.jsx("svg",{className:"w-5 h-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,"aria-hidden":!0,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:n?"M15 19l-7-7 7-7":"M9 5l7 7-7 7"})})}function qg({settings:n,basis:r,span:i,hasToday:s,onGo:c,onJump:d,onToday:f,onLead:g,onCalendars:m}){const[p,v]=z.useState(!1),A=n.primaryCalendar,b=n[`${A}Settings`],M=Qn(i,A,b.language,b.headerFormat,r),N=n.enabledCalendars.filter(E=>E!==A);return o.jsxs("div",{className:"month-header",children:[o.jsx("button",{onClick:()=>c(-1),className:"nav-button","aria-label":"Previous month",children:o.jsx(S0,{back:!0})}),o.jsxs("div",{className:"min-w-0 flex-1 text-center",children:[o.jsxs("button",{className:`month-title ${b.language}`,onClick:()=>v(!0),title:"Choose a month",style:{fontSize:n.headerTypography.fontSize,fontWeight:Au[n.headerTypography.fontWeight]},children:[M.months," ",o.jsx("span",{className:"month-year",children:M.year})]}),o.jsxs("div",{className:"flex flex-wrap justify-center gap-2 mt-2",children:[N.map(E=>{const k=n[`${E}Settings`],S=Qn(i,E,k.language,k.headerFormat,r);return o.jsxs("button",{onClick:()=>g(E),className:`calendar-tag ${E}`,title:`Make ${ml[E]} the main calendar`,children:[o.jsxs("span",{className:k.language,children:[S.months," ",S.year]}),o.jsx("svg",{className:"w-3 h-3 opacity-60",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,"aria-hidden":!0,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M7 16V5m0 0L3.5 8.5M7 5l3.5 3.5M17 8v11m0 0l3.5-3.5M17 19l-3.5-3.5"})})]},E)}),o.jsxs("button",{type:"button",onClick:m,className:"calendars-button no-print",children:[o.jsx(Ra,{name:"calendars",size:16}),"Calendars"]})]})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("button",{onClick:f,className:`today-button ${s?"here":""}`,children:"Today"}),o.jsx("button",{onClick:()=>c(1),className:"nav-button","aria-label":"Next month",children:o.jsx(S0,{})})]}),p&&o.jsx(Af,{settings:n,basis:r,span:i,onPick:d,onClose:()=>v(!1)})]})}function Lh(n,r){return n===5&&r.friday||n===6&&r.saturday||n===0&&r.sunday||r.default}const bf=n=>Array.from({length:7},(r,i)=>(n+i)%7);function Vg(n,r,i){const s=i.startsWith("full")?r:n;return i.endsWith("upper")?s.toUpperCase():s}function _g({firstDayOfWeek:n,vertical:r,weekdayHeader:i,language:s}){const c=bu[s];return o.jsx("div",{className:r?"weekday-header vertical":"weekday-header",children:bf(n).map(d=>o.jsx("div",{className:`weekday-cell ${s}`,style:{fontSize:i.fontSize,fontWeight:Au[i.fontWeight]},children:Vg(c.short[d],c.full[d],i.format)},d))})}const Wg={new:"New Moon","waxing-crescent":"Waxing Crescent","first-quarter":"First Quarter","waxing-gibbous":"Waxing Gibbous",full:"Full Moon","waning-gibbous":"Waning Gibbous","last-quarter":"Last Quarter","waning-crescent":"Waning Crescent"};function zr(n){const r=nn(n),i=nn(n-432e5),s=(nn(n+432e5)-i+360)%360,c=f=>(f-i+360)%360<s,d=c(0)?"new":c(90)?"first-quarter":c(180)?"full":c(270)?"last-quarter":r<90?"waxing-crescent":r<180?"waxing-gibbous":r<270?"waning-gibbous":"waning-crescent";return{phase:d,name:Wg[d],angle:r,waxing:r<180,illumination:Math.round((1-Math.cos(r*Math.PI/180))*50)}}const Zg=gl(1500);function Yn(n,r){return Zg(`${Tr(n)}|${pl(r)}`,()=>{const{start:i,sunset:s}=ft(n,r);return zr(s??i+18*36e5)})}const w0=.145,Xg=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4;function un(n,r){if(!/^#[0-9a-f]{6}$/i.test(n))return n;const[i,s,c]=[1,3,5].map(N=>Xg(parseInt(n.slice(N,N+2),16)/255)),d=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*c),f=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*c),g=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*c),m=.2104542553*d+.793617785*f-.0040720468*g,p=1.9779984951*d-2.428592205*f+.4505937099*g,v=.0259040371*d+.7827717662*f-.808675766*g;if(Math.hypot(p,v)<=w0)return n;const[A,b]=r==="dark"?[.72,.82]:[.46,.54],M=(Math.atan2(v,p)*180/Math.PI+360)%360;return`oklch(${Math.min(b,Math.max(A,m)).toFixed(3)} ${w0} ${M.toFixed(1)})`}const Fg="data:image/webp;base64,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",Ig="data:image/webp;base64,UklGRvoEAABXRUJQVlA4WAoAAAAQAAAANwAANwAAQUxQSH0BAAABgFxbe9rol+VdmNdDJaSHpIHhXoJdDBQQaIRqGGbexrK+hSGJvikgIhi4baRoOrPMdL0vyDooX0TyreFo9gdr8TcbDVt5EfGVpGOjUO58fIM1uBmf57YMaJFG9xGANSa0AGBDYyyAx25DRG+c6km9+wpEI1wDawzw2q2Lt1miJ3L8BAQWG8EGwNOxiLdRsfxFMrR54CIvegM7mCVCWwVmB2tVS/MLAbZGgK+m6HX2DQMHMPhOV092YuZId1IaUzozj8yVzjNaJdOuEcAZAlyLTtghVnCIFQ5jqrzKWxi6lDB8q3gq8rvxNJdJXdGiVPXTWrdi7WdVKV96MHAMg574KvMe+a6994yS08h3752KTBG4lwBTKd7DuheL+2I7Moa2OzAMMeiMWTJeImRIiOUfK/kPNFia8QQ08IrwGuKdN9755t0n3v3lvRe894n2HhLfX957T/u+8L5ntO8n7XvN4wc0PkLjPzS+ReN3ND5J4680vszi5//jf4D2/yEAVlA4IFYDAABwEACdASo4ADgAPmkskUWkIqGYDAZ8QAaEs4BmNP/7Jcn0fQGFAWJP4XQyurvR1Bv1f3xT9ay2889OSvnZfnTMRg9SrMhf9f2QbCU3ufuqO/dsjQit6mbzH/sRL0wq20aSVks8AkqaQovdu/y+MmHN6EZA6HZFbsnlwxCxoH5ZtSJSvko8YDiaGZhQAAD+6ntuewKilFSd+7fBk4L2mVm/6Z3lWgAkm6KT8lRI1cx24d2Ur0kx2wwc1PhTbD8jnWUQRJboEQ5h9GOGtb9+lD6lzrl3XiLVAGp9guHK5w0wQY8QO4moBdhRqIBsfV3yXNUUkHXsXSnULbnAeBzeLXzRvXEzFpogyd6PLQIczeqDyVMNDLsbuJXdpRPXfh6fd+hUnexGmSbVCci4dzmP1FSp/wDvD+fD0Hm2bb+YBIXbhk+78HJbwss25hCU5Q87HJeWJJbdh/7dKuP0eLzW91YxsgU3e0Vwm6P4Tre0aon65gaA/r7yWc5jprquyOLEJwHZxB6laPNVu1EX2v0OB55oExRJslobd31hEg8iJnnDWN28n828auG/Ly72e6wccVmR/ziNNP3lgpqI0oYgitGHOembC29z9eJajBtaKPorIvXaAxlZO7CIuRTsHuUGVKnWXbVpa9bsgAa5SFs8KjRqkUei9DwveFrV28+iOD01aWarKM0VdZD+0n0lc3JJxAGfPUO6cgqVrhFR6vZpmKrytYWXm4gEIw51HjtYNIgk4G/NER4qJYuf/lDcSd4dd4BOfwcP50TsLGuz7JYz9P6ZDNBrbMVLeQlvccFVgeZMmg4Wd2XlpJ0qDhS87GbR0/g28nIxCbug7VTyuKld4uOHDqxLxW3jvR8RIB/VPfAIipxhA76AXdYkPWuu8JTtq6x5MHf9Le/EYryv/uEkxTfgy5CEzs8aHAZopSnA+oiReI8z2d5RCVDXhyOfLcKAcyNHn43sQk4/whT4enlqa4mCFVWnHdrDmp4Vku01uILzUUi7bmH4JmVCTd/M26BkeiVW/EGh0VIZmgD8n2h7d4RcmeIK/2bntYJ2EkR86KyeH7dIBTewY1CyAmxUAhyZAALAu8TOB7aA0Q9TIBZiPxLgMtWWtv8IDsgWsDo9/N29CaRyXrgAAA==",$g={new:"🌑","waxing-crescent":"🌒","first-quarter":"🌓","waxing-gibbous":"🌔",full:"🌕","waning-gibbous":"🌖","last-quarter":"🌗","waning-crescent":"🌘"},Mt=z.memo(function({phase:r,angle:i,style:s,size:c=16,south:d=!1}){if(s==="emoji")return o.jsx("span",{"aria-hidden":!0,style:{fontSize:c*.9,lineHeight:1},children:$g[r]});const f=s==="realistic"?48:46,g=(i%360+360)%360,m=g<180,p=Math.abs(Math.cos(g*Math.PI/180))*f,v=g<90||g>270,A=`M50 ${50-f}A${f} ${f} 0 0 1 50 ${50+f}A${p} ${f} 0 0 ${v?0:1} 50 ${50-f}Z`,b=d?{transform:"rotate(180deg)"}:void 0,M=m?void 0:"matrix(-1 0 0 1 100 0)";if(s!=="realistic")return o.jsxs("svg",{width:c,height:c,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:b,children:[o.jsx("circle",{cx:"50",cy:"50",r:f,fill:"var(--moon-dark)"}),o.jsx("path",{d:A,transform:M,fill:"var(--moon-lit)"}),o.jsx("circle",{cx:"50",cy:"50",r:f,fill:"none",stroke:"var(--moon-dark)",strokeWidth:6})]});const N=c>=24,E=`moon-${Math.round(g*10)}-${N?"l":"s"}`,k=N?Fg:Ig;return o.jsxs("svg",{width:c,height:c,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:b,children:[o.jsxs("defs",{children:[o.jsx("clipPath",{id:`${E}-disc`,children:o.jsx("circle",{cx:"50",cy:"50",r:f})}),N&&o.jsx("filter",{id:`${E}-soft`,x:"-20%",y:"-20%",width:"140%",height:"140%",children:o.jsx("feGaussianBlur",{stdDeviation:v?1.1:2.4})}),o.jsx("mask",{id:`${E}-lit`,children:o.jsx("path",{d:A,transform:M,fill:"#fff",stroke:"#fff",strokeWidth:N?1:3,filter:N?`url(#${E}-soft)`:void 0})})]}),o.jsx("circle",{cx:"50",cy:"50",r:f,fill:"#10151f"}),o.jsxs("g",{clipPath:`url(#${E}-disc)`,children:[o.jsx("image",{href:k,width:"100",height:"100",opacity:N?.2:.3}),o.jsx("image",{href:k,width:"100",height:"100",mask:`url(#${E}-lit)`})]}),o.jsx("circle",{cx:"50",cy:"50",r:f,fill:"none",stroke:"var(--moon-rim)",strokeWidth:N?.8:3})]})}),a5=(n,r)=>({fontWeight:Au[n.fontWeight],color:un(n.textColor,r)||void 0});function e5({day:n,calendar:r,settings:i,first:s}){const c=i[`${r}Settings`],d=Ai(n,r,i),f=jt(n,r,c.language),g=r==="panchang"&&!d&&!s?rn(n.panchang.tithi.paksha,c.language):f;return o.jsxs("div",{className:`other-date ${r} ${d?"opens":""}`,style:{color:un(c.textColor,i.theme)||void 0},children:[o.jsx("span",{className:`other-day ${c.language}`,style:{fontWeight:Au[c.fontWeight]},children:mt(n,r,c.language)}),o.jsx("span",{className:`other-word ${c.language}`,children:g})]})}const t5=z.memo(function({day:r,settings:i,isSelected:s,first:c,tabIndex:d,onSelect:f}){const{primaryCalendar:g,userLocation:m}=i,p=i.enabledCalendars,v=i[`${g}Settings`],A=Yn(r.date,m),b=p.includes("hijri")?Gh(r,i):null,M=Ut(r,p,i),{sunrise:N,sunset:E}=Rg(r,i),k=un(Lh(r.dayOfWeek,i.weekdayColors),i.theme),S=r.events.some(w=>w.holiday),O=r.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});return o.jsxs("button",{type:"button",onClick:()=>f(r),tabIndex:d,"data-day":r.date.getTime(),"aria-label":[O,...r.events.filter(w=>w.holiday).map(w=>w.title),...M.map(w=>w.name)].join(", "),"aria-current":r.isToday?"date":void 0,"aria-pressed":s,className:`day-cell ${r.isToday?"today":""} ${s?"selected":""} ${r.isCurrentMonth?"":"other-month"}`,style:k&&i.weekdayColorMode==="grid"?{background:`color-mix(in srgb, ${k} 16%, var(--bg-surface))`}:void 0,children:[o.jsxs("span",{className:"day-top",children:[o.jsx("span",{className:`day-main ${v.language}`,style:{...a5(v,i.theme),fontSize:Math.min(v.fontSize,64),...k&&i.weekdayColorMode==="text"?{color:k}:null,...S?{color:"var(--holiday)"}:null},children:mt(r,g,v.language)}),g==="panchang"&&o.jsx("span",{className:"day-half",children:rn(r.panchang.tithi.paksha,v.language)}),o.jsx("span",{className:"day-moon",title:`${A.name}, ${A.illumination}% lit at sunset`,children:o.jsx(Mt,{phase:A.phase,angle:A.angle,style:i.moonIconStyle,size:18,south:m.latitude<0})})]}),o.jsxs("span",{className:"day-notes",children:[M.map(w=>o.jsx("span",{className:`key-day ${w.calendar}`,children:w.name},w.name)),b&&o.jsx("span",{className:`sighting ${b.band}`,title:mu[b.band].long,children:mu[b.band].short}),r.events.slice(0,2).map(w=>o.jsxs("span",{className:`event-badge ${w.holiday?"holiday":""}`,style:{"--own":w.color||"var(--gold-primary)"},children:[w.emoji&&o.jsx("span",{children:w.emoji}),w.imageUrl&&o.jsx("img",{src:w.imageUrl,alt:"",className:"w-3 h-3 rounded-full object-cover"}),o.jsx("span",{className:"truncate",children:w.title})]},w.id)),r.events.length>2&&o.jsxs("span",{className:"more",children:["+",r.events.length-2," more"]})]}),o.jsxs("span",{className:"day-others",children:[p.filter(w=>w!==g).map(w=>o.jsx(e5,{day:r,calendar:w,settings:i,first:c},w)),i.showSunTimes&&o.jsxs("span",{className:"day-sun",title:"Sunrise and sunset",children:[o.jsxs("span",{children:["↑",Ia(N,m,!0)]}),o.jsxs("span",{children:["↓",Ia(E,m,!0)]})]})]})]})});function n5({pictureHeader:n}){if(!n.enabled||!n.imageData)return null;const r=R3[n.height],i=O3[n.borderRadius],s={width:"100%",height:r,objectFit:n.fit,objectPosition:n.position,borderRadius:n.borderRadius!=="none"?`${i} ${i} 0 0`:void 0},c={position:"relative",overflow:"hidden"},d={textAlign:"center",padding:"0.5rem 1rem",fontSize:"0.875rem",fontWeight:500},f={...d,position:"absolute",bottom:0,left:0,right:0,backgroundColor:"rgba(0, 0, 0, 0.6)",color:"white"},g={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"},m={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"};return o.jsxs("div",{style:c,children:[n.showCaption&&n.caption&&n.captionPosition==="above"&&o.jsx("div",{style:m,children:n.caption}),o.jsxs("div",{style:{position:"relative"},children:[o.jsx("img",{src:n.imageData,alt:n.caption||"Calendar header",style:s}),n.showCaption&&n.caption&&n.captionPosition==="overlay"&&o.jsx("div",{style:f,children:n.caption})]}),n.showCaption&&n.caption&&n.captionPosition==="below"&&o.jsx("div",{style:g,children:n.caption})]})}function jf(){const[n,r]=z.useState(()=>new Date);return z.useEffect(()=>{const i=()=>r(c=>ra(c)===ra(new Date)?c:new Date),s=setInterval(i,3e4);return document.addEventListener("visibilitychange",i),()=>{clearInterval(s),document.removeEventListener("visibilitychange",i)}},[]),n}function Mf(){const{settings:n,setMain:r}=pe(),{events:i}=Fe(),s=jf(),[c,d]=z.useState(s),[f,g]=z.useState(1),{primaryCalendar:m,firstDayOfWeek:p,hijriAdjustment:v,hijriRule:A,monthSystem:b,panchangAdjustment:M,userLocation:N}=n,E=z.useMemo(()=>({hijriAdjustment:v,hijriRule:A,monthSystem:b,panchangAdjustment:M,userLocation:N}),[v,A,b,M,N]),k=z.useMemo(()=>pf(c,m,p,i,E),[c,m,p,i,E,s]),S=z.useCallback(T=>{g(T),d(H=>mf(H,m,T,E))},[m,E]),O=z.useCallback(T=>{d(H=>(g(T<H?-1:1),T))},[]),w=ra(s)>=ra(k.first)&&ra(s)<=ra(k.last),W=z.useCallback(T=>{w&&d(new Date),r(T)},[w,r]);return{...k,basis:E,today:s,hasToday:w,direction:f,go:S,jump:O,lead:W,anchor:c}}function l5({onDaySelect:n,selectedDate:r,onCalendars:i}){const{settings:s}=pe(),c=Mf(),{days:d,basis:f,first:g,last:m,go:p,jump:v}=c,A=z.useRef(null),b=z.useRef(null),M=s.layout==="vertical",N=d.length/7,E=z.useCallback(H=>{n(H.date),H.isCurrentMonth||v(H.date)},[n,v]);z.useEffect(()=>{b.current!==null&&(A.current?.querySelector(`[data-day="${b.current}"]`)?.focus(),b.current=null)},[d]);const k=H=>{const _=Number(H.target.dataset.day);if(!_)return;const I=M?{ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}:{ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};if(H.key==="PageUp"||H.key==="PageDown"){H.preventDefault(),p(H.key==="PageUp"?-1:1);return}const q=I[H.key];if(!q)return;H.preventDefault();const ea=Aa(new Date(_),q),R=A.current?.querySelector(`[data-day="${ea.getTime()}"]:not(.other-month)`);R?R.focus():(b.current=ea.getTime(),v(ea))},S=r?ra(r):null,O=d.filter(H=>H.isCurrentMonth),w=(O.find(H=>ra(H.date)===S)??O.find(H=>H.isToday)??O[0]).date,W=s.enabledCalendars.filter(H=>H!==s.primaryCalendar),T=M?Array.from({length:d.length},(H,_)=>d[_%N*7+Math.floor(_/N)]):d;return o.jsxs("div",{className:"calendar-container",children:[o.jsx(n5,{pictureHeader:s.pictureHeader}),o.jsx(qg,{settings:s,basis:f,span:{first:g,last:m},hasToday:c.hasToday,onGo:p,onJump:v,onToday:()=>{const H=new Date;n(H),v(H)},onLead:c.lead,onCalendars:i}),o.jsxs("div",{className:`month-well ${M?"flex gap-1":""}`,children:[o.jsx(_g,{firstDayOfWeek:s.firstDayOfWeek,vertical:M,weekdayHeader:s.weekdayHeader,language:s.enabledCalendars.length===1?s[`${s.primaryCalendar}Settings`].language:"english"}),o.jsxs("div",{ref:A,onKeyDown:k,className:`day-grid ${s.cellShape} ${c.direction>0?"from-right":"from-left"}`,style:{gridTemplateColumns:`repeat(${M?N:7}, minmax(0, 1fr))`},children:[o.jsx(yf,{days:d,others:W,basis:f,vertical:M,firsts:H=>{const _=[...H.querySelectorAll(":scope > button")];return M?_.slice(0,N):_.filter((I,q)=>q%7===0)}}),T.map(H=>o.jsx(t5,{day:H,settings:s,first:H===d[0],isSelected:ra(H.date)===S,tabIndex:H.date===w?0:-1,onSelect:E},be(H.date)))]},g.getTime())]})]})}const i5={gregorian:"Always at midnight.",hijri:"The Islamic day starts at sunset, so this time follows the sun.",panchang:"The Hindu date follows the moon. Every hour the moon moves a little further from the sun in the sky. Each time the gap grows by one thirtieth of a circle, a new date starts. That takes 19 to 26 hours, so the time is different every day."};function r5({day:n,settings:r,basis:i,calendars:s}){const c=i.userLocation,d=s.includes(r.primaryCalendar)?r.primaryCalendar:s[0],f=S=>hu(Aa(n.date,S),c),g=S=>ft(Aa(n.date,S),c).sunset??f(S+1),m=S=>ft(Aa(n.date,S),c).sunrise??f(S),[p,v]=d==="hijri"?[g(-1),g(0)]:d==="panchang"?[m(0),m(1)]:[f(0),f(1)],A=S=>Math.min(100,Math.max(0,(S-p)/(v-p)*100)),b=(S,O)=>Dt(O,On(r[`${S}Settings`].language)),M=S=>new Date(S+gi(c,S)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",weekday:"short",day:"numeric",month:"short"}),N=[d,...s.filter(S=>S!==d)].map(S=>{const O=S==="panchang"?Su(p,v+1).map(I=>({from:I.from,to:I.to,number:b(S,I.number)})):[-1,0,1,2].map(I=>S==="hijri"?{from:g(I-1),to:g(I),number:b(S,Pt(Aa(n.date,I),i).day)}:{from:f(I),to:f(I+1),number:b(S,Aa(n.date,I).getDate())}),w=O.filter(I=>I.to>p+6e4&&I.from<v-6e4),W=w.slice(1).map(I=>I.from),T=w[w.length-1],H=W[0]??T.to,_=O.find(I=>Math.abs(I.from-H)<6e4);return{calendar:S,pieces:w,turns:W,next:H,was:w[0].number,will:_?.number}}),E=N.flatMap(S=>S.turns.map(O=>({ms:O,calendar:S.calendar}))).sort((S,O)=>S.ms-O.ms),k=d==="hijri"?["Sunset","Next sunset"]:d==="panchang"?["Sunrise","Next sunrise"]:["Midnight","Midnight"];return o.jsxs("section",{className:"details-card",children:[o.jsx("h4",{children:"When does the date change?"}),o.jsxs("p",{className:"quiet",children:["The bars show one ",ml[d]," day. Each line marks the moment another calendar moves to its next date."]}),o.jsxs("div",{className:"turns",children:[o.jsxs("div",{className:"turns-scale",children:[o.jsxs("span",{children:[k[0],o.jsx("b",{children:Ia(p,c)}),o.jsx("small",{children:M(p)})]}),o.jsxs("span",{children:[k[1],o.jsx("b",{children:Ia(v,c)}),o.jsx("small",{children:M(v)})]})]}),o.jsxs("div",{className:"turns-stage",style:{paddingTop:E.length*28+4},children:[N.map(S=>{const{language:O}=r[`${S.calendar}Settings`];return o.jsxs(z.Fragment,{children:[o.jsx("span",{className:`turn-name ${S.calendar}`,children:ml[S.calendar]}),o.jsx("div",{className:`turn-bar ${S.calendar}`,children:S.pieces.map((w,W)=>o.jsx("span",{className:W%2?"next":"",style:{left:`${A(w.from)}%`,width:`${A(w.to)-A(w.from)}%`},children:A(w.to)-A(w.from)>7&&o.jsx("b",{className:O,children:w.number})},w.from))})]},S.calendar)}),E.map(({ms:S,calendar:O},w)=>{const W=A(S);return o.jsx("div",{className:`turn-line ${O}`,style:{left:`${W}%`,top:w*28},children:o.jsx("b",{style:{transform:`translateX(-${W<18?8:W>82?92:50}%)`},children:Ia(S,c)})},`${O}${S}`)})]}),o.jsx("ul",{className:"turn-list",children:N.map(S=>{const{language:O}=r[`${S.calendar}Settings`];return o.jsxs("li",{className:S.calendar,children:[o.jsxs("p",{children:[o.jsx("b",{children:ml[S.calendar]})," ",o.jsxs("span",{className:O,children:[jt(n,S.calendar,O),S.calendar==="panchang"&&` ${rn(n.panchang.tithi.paksha,O)}`]})]}),o.jsxs("p",{className:"turn-when",children:[o.jsx("span",{className:O,children:S.was}),S.will&&o.jsxs(o.Fragment,{children:[" to ",o.jsx("span",{className:O,children:S.will})]})," at ",Ia(S.next,c),", ",M(S.next)]}),S.turns[1]!==void 0&&o.jsxs("p",{className:"turn-when",children:["and again at ",Ia(S.turns[1],c),", ",M(S.turns[1])]}),o.jsx("small",{children:i5[S.calendar]})]},S.calendar)})})]})]})}const br=1440,s5="09:00",Sf=[{minutes:0,timed:"At the time",allDay:"On the day"},{minutes:10,timed:"10 min before"},{minutes:60,timed:"1 hour before"},{minutes:br,timed:"1 day before",allDay:"1 day before"},{minutes:2*br,timed:"2 days before",allDay:"2 days before"},{minutes:7*br,timed:"1 week before",allDay:"1 week before"}],Rt=n=>{const[r,i]=n.split(":").map(Number);return`${r%12||12}:${String(i).padStart(2,"0")} ${r<12?"AM":"PM"}`},k0=n=>String(n).padStart(2,"0"),u5=n=>`${be(n)}T${k0(n.getHours())}:${k0(n.getMinutes())}`;function o5(n,r,i){const s=ra(r)-ra(i),c=n.time?Rt(n.time):"",d=s===0?"Today":s===1?"Tomorrow":r.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"});if(!c)return s>1?`${d}, in ${s} days`:d;const[f,g]=n.time.split(":").map(Number),m=(new Date(r.getFullYear(),r.getMonth(),r.getDate(),f,g).getTime()-i.getTime())/6e4;return m===0?`Now, ${c}`:m<=60?`In ${m===60?"1 hour":`${m} minutes`}, at ${c}`:`${d} at ${c}`}function c5(n,r,i,s=400,c=300){const d=n.filter(g=>g.alerts?.length),f=[];if(!d.length)return f;for(let g=0;g<=s;g++){const m=Aa(new Date(r.getFullYear(),r.getMonth(),r.getDate()),g);for(const p of d){if(p.recurring==="none"?p.date!==be(m):!Oh(p,m,i))continue;const[v,A]=(p.time??s5).split(":").map(Number);for(const b of new Set(p.alerts)){const M=Aa(m,-Math.floor(b/br)),N=new Date(M.getFullYear(),M.getMonth(),M.getDate(),v,A-b%br);N<=r||f.push({id:`${p.id}/${be(m)}/${b}`,at:u5(N),title:p.title,text:o5(p,m,N),note:p.description??"",emoji:p.emoji??"",date:be(m),ring:!!p.ring})}}}return f.sort((g,m)=>g.at.localeCompare(m.at)).slice(0,c)}function h5(n,r,i,s=370){if(!n.length)return null;const c=ra(r)+s,d=n.filter(f=>f.recurring!=="none"||Hn(f.date)>=r&&ra(Hn(f.date))<=c);if(!d.length)return null;for(let f=0;f<=s;f++){const g=Aa(r,f),m=d.filter(p=>Oh(p,g,i)).sort(d5)[0];if(m)return{event:m,date:g,days:f}}return null}const d5=(n,r)=>(n.time??"").localeCompare(r.time??""),f5=n=>n===0?"Today":n===1?"Tomorrow":`In ${n} days`;function wf({sun:n,moon:r,moonTimes:i,settings:s}){const c=s.userLocation,d=o.jsx(Mt,{phase:r.phase,angle:r.angle,style:s.moonIconStyle,size:34,south:c.latitude<0});return o.jsxs("div",{className:"rise-set",children:[o.jsx(eu,{kind:"sun up",name:"Sunrise",at:n.sunrise,none:"No sunrise",settings:s,children:o.jsx("i",{className:"sun-disc"})}),o.jsx(eu,{kind:"sun down",name:"Sunset",at:n.sunset,none:"No sunset",settings:s,children:o.jsx("i",{className:"sun-disc"})}),o.jsx(eu,{kind:"moon up",name:"Moonrise",at:i.rise,none:"Not on this day",settings:s,children:d}),o.jsx(eu,{kind:"moon down",name:"Moonset",at:i.set,none:"Not on this day",settings:s,children:d})]})}function eu({kind:n,name:r,at:i,none:s,settings:c,children:d}){return o.jsxs("div",{className:`rise-scene ${n} ${i===null?"none":""}`,children:[o.jsx("span",{className:"rise-glow","aria-hidden":!0}),o.jsx("span",{className:"rise-disc","aria-hidden":!0,children:d}),o.jsxs("svg",{className:"rise-land",viewBox:"0 0 170 26",preserveAspectRatio:"none","aria-hidden":!0,children:[o.jsx("path",{d:"M0 12C22 4 40 6 62 11S104 17 124 10 156 5 170 9V26H0Z"}),o.jsx("path",{d:"M0 19C30 12 58 20 88 18S140 13 170 18V26H0Z"})]}),o.jsxs("span",{className:"rise-text",children:[o.jsx("small",{children:r}),o.jsx("b",{children:i===null?s:Ia(i,c.userLocation)})]})]})}const li=[[-18,12,19,38],[-12,24,36,76],[-7,53,67,120],[-3,137,99,131],[0,216,138,99],[4,232,184,125],[10,137,182,215],[35,88,150,206]];function x0(n){const r=li.findIndex(d=>d[0]>=n);if(r===0)return`rgb(${li[0].slice(1).join(",")})`;if(r<0)return`rgb(${li[li.length-1].slice(1).join(",")})`;const i=li[r-1],s=li[r],c=(n-i[0])/(s[0]-i[0]);return`rgb(${[1,2,3].map(d=>Math.round(i[d]+(s[d]-i[d])*c)).join(",")})`}const ci={day:{name:"Daylight",looks:"Full, clear light",scene:["#5694ce","#c1def0"],land:"#447153",stars:0,sun:11},golden:{name:"Golden hour",looks:"Low sun, long shadows",scene:["#84afd0","#f7cd8e"],land:"#695a37",stars:0,sun:27},civil:{name:"Civil twilight",looks:"Sun is down, still easy to see",scene:["#5265a0","#e59970"],land:"#34344e",stars:1,sun:null},nautical:{name:"Nautical twilight",looks:"Only outlines are left",scene:["#223063","#86648c"],land:"#161b33",stars:4,sun:null},astronomical:{name:"Astronomical twilight",looks:"A last trace of glow",scene:["#121c3c","#2e3a6a"],land:"#0c1124",stars:6,sun:null},night:{name:"Night",looks:"Fully dark, all stars out",scene:["#080d1c","#131b35"],land:"#05080e",stars:8,sun:null}},Ah=n=>n>=6?"day":n>=-.833?"golden":n>=-6?"civil":n>=-12?"nautical":n>=-18?"astronomical":"night",ii=[[-18,[6,11,25],[17,27,54]],[-12,[11,20,46],[38,52,98]],[-6,[27,42,88],[142,96,124]],[-1,[44,70,124],[226,140,92]],[4,[48,90,148],[243,190,128]],[12,[38,98,164],[176,208,228]],[40,[26,92,164],[132,182,222]]];function kf(n){const r=ii[ii.length-1],i=Math.min(r[0],Math.max(ii[0][0],n)),s=Math.max(1,ii.findIndex(m=>m[0]>=i)),c=ii[s-1],d=ii[s],f=(i-c[0])/(d[0]-c[0]),g=(m,p)=>`rgb(${m.map((v,A)=>Math.round(v+(p[A]-v)*f)).join(",")})`;return[g(c[1],d[1]),g(c[2],d[2])]}const vt=360,En=190,N0=22,C0=24,ri=36e5;function m5({sun:n,place:r,isToday:i}){const s=z.useId().replace(/:/g,""),[c]=z.useState(()=>Date.now()),[d,f]=z.useState(null),g=n.start+24*ri,m=d??(i&&c>=n.start&&c<g?c:n.noon),{path:p,stops:v,ground:A,y:b}=z.useMemo(()=>{const T=Array.from({length:97},(R,ta)=>{const ba=n.start+ta*ri/4;return{t:ba,alt:Sr(ba,r)}}),H=R=>Math.sin(R*Math.PI/180),_=Math.max(...T.map(R=>H(R.alt)),.12),I=Math.min(...T.map(R=>H(R.alt)),-.12),q=R=>N0+(_-H(R))/(_-I)*(En-N0-C0-12),ea=R=>(R-n.start)/(24*ri)*vt;return{y:q,ground:q(0),path:T.map((R,ta)=>`${ta?"L":"M"}${ea(R.t).toFixed(1)} ${q(R.alt).toFixed(1)}`).join(""),stops:T.filter((R,ta)=>ta%2===0).map(R=>({at:(R.t-n.start)/(24*ri),color:x0(R.alt)}))}},[n,r]),M=T=>(T-n.start)/(24*ri)*vt,N=Sr(m,r),E=Ah(N),k=T=>{const H=T.currentTarget.getBoundingClientRect();f(n.start+Math.min(.9999,Math.max(0,(T.clientX-H.left)/H.width))*24*ri)},S=[["↑",n.sunrise],["↓",n.sunset]].filter(T=>T[1]!==null),O=(T,H)=>T===null||H===null?"—":`${Ia(T,r,!0)} – ${Ia(H,r,!0)}`,w={night:`until ${Ia(n.astronomical[0],r,!0)}`,astronomical:O(n.astronomical[0],n.nautical[0]),nautical:O(n.nautical[0],n.civil[0]),civil:O(n.civil[0],n.sunrise),golden:O(n.sunrise,n.golden[0]),day:`from ${Ia(n.golden[0],r,!0)}`},W={night:`from ${Ia(n.astronomical[1],r,!0)}`,astronomical:O(n.nautical[1],n.astronomical[1]),nautical:O(n.civil[1],n.nautical[1]),civil:O(n.sunset,n.civil[1]),golden:O(n.golden[1],n.sunset),day:`until ${Ia(n.golden[1],r,!0)}`};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{className:"sun-now","aria-live":"polite",children:[o.jsx("i",{style:{background:x0(N)}}),o.jsxs("span",{children:[o.jsx("b",{children:Ia(m,r)})," ",ci[E].name]}),o.jsxs("small",{children:["Sun ",Math.abs(N).toFixed(0),"° ",N>=0?"up":"below horizon"]})]}),o.jsxs("svg",{className:"sun-chart",viewBox:`0 0 ${vt} ${En}`,role:"img","aria-label":`The sun from midnight to midnight. Sunrise ${Ia(n.sunrise,r)}, sunset ${Ia(n.sunset,r)}.`,onPointerDown:T=>{T.currentTarget.setPointerCapture(T.pointerId),k(T)},onPointerMove:T=>T.buttons>0&&k(T),children:[o.jsxs("defs",{children:[o.jsx("linearGradient",{id:`${s}s`,children:v.map(T=>o.jsx("stop",{offset:T.at,stopColor:T.color},T.at))}),o.jsxs("radialGradient",{id:`${s}g`,children:[o.jsx("stop",{offset:"0",stopColor:"#f9d791",stopOpacity:"0.75"}),o.jsx("stop",{offset:"1",stopColor:"#f2b053",stopOpacity:"0"})]}),o.jsx("clipPath",{id:`${s}a`,children:o.jsx("rect",{width:vt,height:A})}),o.jsx("clipPath",{id:`${s}b`,children:o.jsx("rect",{y:A,width:vt,height:En-A})})]}),o.jsx("rect",{width:vt,height:En,fill:`url(#${s}s)`}),o.jsx("path",{d:`M0 ${A}C50 ${A-9} 90 ${A-2} 140 ${A-6}S230 ${A-11} 280 ${A-4}S340 ${A-8} ${vt} ${A-3}V${En}H0Z`,fill:"#0c1320",opacity:"0.42"}),o.jsx("rect",{y:A,width:vt,height:En-A,fill:"#0c1320",opacity:"0.5"}),o.jsx("path",{d:p,clipPath:`url(#${s}b)`,fill:"none",stroke:"#fff",strokeOpacity:"0.45",strokeWidth:"1.5",strokeDasharray:"3 4"}),o.jsx("path",{d:p,clipPath:`url(#${s}a)`,fill:"none",stroke:"#fff",strokeOpacity:"0.95",strokeWidth:"2.2"}),o.jsx("line",{x2:vt,y1:A,y2:A,stroke:"#fff",strokeOpacity:"0.5"}),S.map(([T,H])=>o.jsxs("g",{children:[o.jsx("circle",{cx:M(H),cy:A,r:"3.4",fill:"#fff"}),o.jsxs("text",{x:M(H),y:A+15,textAnchor:"middle",className:"sun-mark",children:[T," ",Ia(H,r)]})]},T)),o.jsx("line",{x1:M(m),x2:M(m),y1:0,y2:En-C0+6,stroke:"#fff",strokeOpacity:"0.55"}),N>-1&&o.jsx("circle",{cx:M(m),cy:b(N),r:"26",fill:`url(#${s}g)`}),o.jsx("circle",{cx:M(m),cy:b(N),r:"8",fill:N>-1?"#fae1a6":"none",stroke:N>-1?"#fff":"#fae1a6",strokeWidth:"1.6",strokeDasharray:N>-1?void 0:"3 2.4"}),["12 AM","6 AM","12 PM","6 PM","12 AM"].map((T,H)=>o.jsx("text",{x:H===0?8:H===4?vt-8:H*vt/4,y:En-8,textAnchor:H===0?"start":H===4?"end":"middle",className:"sun-hour",children:T},H))]}),o.jsx("p",{className:"quiet sun-hint",children:"Drag across the picture to see any moment of the day."}),o.jsxs("div",{className:"stages",children:[o.jsxs("div",{className:"stages-head",children:[o.jsx("span",{}),o.jsx("b",{children:"Morning"}),o.jsx("b",{children:"Evening"})]}),["day","golden","civil","nautical","astronomical","night"].map(T=>o.jsxs("div",{className:`stage ${T===E?"on":""}`,children:[o.jsx(g5,{stage:T}),o.jsxs("p",{children:[o.jsx("b",{children:ci[T].name}),o.jsx("small",{children:ci[T].looks})]}),o.jsx("span",{children:w[T]}),o.jsx("span",{children:W[T]})]},T))]})]})}function g5({stage:n}){const{scene:[r,i],land:s,stars:c,sun:d}=ci[n],f=`scene-${n}`;return o.jsxs("svg",{viewBox:"0 0 56 44",className:"scene","aria-hidden":!0,children:[o.jsx("defs",{children:o.jsxs("linearGradient",{id:f,x2:"0",y2:"1",children:[o.jsx("stop",{stopColor:r}),o.jsx("stop",{offset:"0.85",stopColor:i})]})}),o.jsx("rect",{width:"56",height:"44",fill:`url(#${f})`}),[[9,7],[31,5],[46,12],[20,14],[39,19],[5,20],[27,23],[50,25]].slice(0,c).map(([g,m])=>o.jsx("circle",{cx:g,cy:m,r:"0.9",fill:"#fff"},g)),d!==null&&o.jsx("circle",{cx:"38",cy:d,r:"5",fill:"#fcf1d1"}),o.jsx("path",{d:"M0 35Q14 29 28 34T56 32V44H0Z",fill:s}),o.jsx("path",{d:"M12 36V27M12 28c-5 0-5-7 0-8 5 1 5 8 0 8Z",fill:s,stroke:s,strokeWidth:"1.6"})]})}function Kn({label:n,children:r}){return o.jsxs("div",{className:"details-row",children:[o.jsx("span",{children:n}),o.jsx("span",{children:r})]})}function xf({date:n,onAddEvent:r,onEditEvent:i}){const{settings:s}=pe(),{events:c}=Fe(),d=s.userLocation,f=s.enabledCalendars,g=s.panchangSettings.language==="hindi",m=z.useMemo(()=>Xe(n,c,s),[n,c,s]),p=z.useMemo(()=>{const T=vi(n,d),H=T.sunset??T.start+18*36e5;return{sun:T,moon:zr(H),rise:Br(T.start,d),nextNew:ln(H,0),nextFull:ln(H,180),tithi:Su(T.sunrise??H,(T.sunrise??H)+1)[0]}},[n,d]),{sun:v,moon:A}=p,{hijri:b,panchang:M}=m,N=T=>Ia(T,d),E=T=>new Date(T+gi(d,T)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",day:"numeric",month:"short"}),k=T=>g?T.nameHindi:T.name,S=f.includes("hijri")?Gh(m,s):null,O=Ut(m,f,s),w=v.sunrise&&v.sunset?Math.round((v.sunset-v.sunrise)/6e4):null,W=v.sunrise&&v.sunset?Eg(n.getDay(),v.sunrise,v.sunset):null;return o.jsxs("div",{className:"day-details",children:[o.jsxs("header",{children:[o.jsxs("div",{className:"min-w-0 flex-1",children:[o.jsxs("p",{children:[n.toLocaleDateString("en-US",{weekday:"long"}),m.isToday&&o.jsx("span",{className:"today-pill",children:"Today"})]}),o.jsx("h3",{children:n.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}),f.includes("hijri")&&o.jsxs("div",{className:"also hijri",children:[b.day," ",b.monthName," ",b.year," ",!s.englishOnly&&o.jsx("span",{dir:"rtl",className:"arabic",children:b.monthNameArabic})]}),f.includes("panchang")&&o.jsxs("div",{className:"also panchang",children:[M.masa.isAdhik&&"Adhik ",M.masa.name," ",M.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",M.tithi.name,", ",M.samvat," ",!s.englishOnly&&o.jsx("span",{className:"hindi",children:M.masa.nameHindi})]}),O.length>0&&o.jsx("div",{className:"flex flex-wrap gap-1.5 mt-3",children:O.map(T=>o.jsx("span",{className:`key-day big ${T.calendar}`,children:T.name},T.name))})]}),o.jsxs("figure",{children:[o.jsx(Mt,{phase:A.phase,angle:A.angle,style:s.moonIconStyle,size:72,south:d.latitude<0}),o.jsxs("figcaption",{children:[A.illumination,"% lit"]})]})]}),o.jsxs("section",{className:"details-card",children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h4",{children:"Events"}),o.jsx("button",{onClick:r,className:"add-event",children:"+ Add"})]}),m.events.length===0?o.jsx("p",{className:"quiet",children:"Nothing planned"}):m.events.map(T=>o.jsxs("button",{onClick:()=>i(T),className:`event-row ${T.holiday?"holiday":""}`,style:{"--own":T.color||"var(--gold-primary)"},children:[T.emoji&&o.jsx("span",{className:"text-lg",children:T.emoji}),T.imageUrl&&o.jsx("img",{src:T.imageUrl,alt:"",className:"w-7 h-7 rounded-full object-cover"}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"block truncate",children:T.title}),(T.time||T.alerts||T.holiday||T.recurring!=="none"||T.description)&&o.jsx("small",{className:"block truncate",children:[T.time&&Rt(T.time),T.alerts&&(T.ring?"Alarm set":"Alert set"),T.holiday&&"Holiday",T.recurring!=="none"&&`Repeats ${T.recurring}`,T.description].filter(Boolean).join(", ")})]})]},T.id))]}),o.jsxs("section",{className:"details-card",children:[o.jsx("h4",{children:"Rise and set"}),o.jsx(wf,{sun:v,moon:A,moonTimes:p.rise,settings:s})]}),f.length>1&&o.jsx(r5,{day:m,settings:s,basis:s,calendars:f}),o.jsxs("section",{className:"details-card",children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h4",{children:A.name}),o.jsx("span",{className:"quiet",children:A.waxing?"Growing":"Shrinking"})]}),S&&o.jsxs("div",{className:`sighting-box ${S.band}`,children:[o.jsx("strong",{children:mu[S.band].long}),S.band!=="none"&&o.jsxs("span",{children:["Best at ",N(S.bestTime),", ",S.altitude.toFixed(1),"° up at sunset, ",Math.round(S.ageHours)," hours old."]}),o.jsxs("span",{children:["Calculated for ",d.name,". The local announcement decides the month."]})]}),o.jsxs("div",{className:"tiles",children:[o.jsxs("span",{children:[o.jsx("small",{children:"Next full moon"}),E(p.nextFull),o.jsx("em",{children:N(p.nextFull)})]}),o.jsxs("span",{children:[o.jsx("small",{children:"Next new moon"}),E(p.nextNew),o.jsx("em",{children:N(p.nextNew)})]})]})]}),o.jsxs("section",{className:"details-card",children:[o.jsxs("div",{className:"card-head",children:[o.jsxs("h4",{children:["Sun in ",d.name]}),w!==null&&o.jsxs("span",{className:"quiet",children:[Math.floor(w/60)," h ",w%60," min of daylight"]})]}),o.jsx(m5,{sun:v,place:d,isToday:m.isToday},v.start)]}),f.includes("panchang")&&o.jsxs("section",{className:"details-card",children:[o.jsx("h4",{children:"Panchang at sunrise"}),o.jsx(Kn,{label:"Tithi",children:k(M.tithi)}),s.panchangAdjustment===0&&o.jsxs(Kn,{label:"Tithi ends",children:[E(p.tithi.to),", ",N(p.tithi.to)]}),M.skipped&&o.jsx(Kn,{label:"Skipped today",children:k(M.skipped)}),o.jsx(Kn,{label:"Nakshatra",children:k(M.nakshatra)}),o.jsx(Kn,{label:"Yoga",children:k(M.yoga)}),o.jsx(Kn,{label:"Karana",children:k(M.karana)}),W&&o.jsxs(Kn,{label:"Rahu Kaal",children:[N(W[0])," – ",N(W[1])]}),o.jsxs(Kn,{label:"Samvat",children:["Vikram ",M.samvat,", Shaka ",M.samvat-135]})]})]})}var bh=function(n,r){return bh=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(i,s){i.__proto__=s}||function(i,s){for(var c in s)Object.prototype.hasOwnProperty.call(s,c)&&(i[c]=s[c])},bh(n,r)};function p5(n,r){if(typeof r!="function"&&r!==null)throw new TypeError("Class extends value "+String(r)+" is not a constructor or null");bh(n,r);function i(){this.constructor=n}n.prototype=r===null?Object.create(r):(i.prototype=r.prototype,new i)}var Ae=function(){return Ae=Object.assign||function(r){for(var i,s=1,c=arguments.length;s<c;s++){i=arguments[s];for(var d in i)Object.prototype.hasOwnProperty.call(i,d)&&(r[d]=i[d])}return r},Ae.apply(this,arguments)};var Xc,T0;function y5(){if(T0)return Xc;T0=1;var n=!1,r,i,s,c,d,f,g,m,p,v,A,b,M,N,E;function k(){if(!n){n=!0;var O=navigator.userAgent,w=/(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:Opera(?:.+Version.|.)(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(O),W=/(Mac OS X)|(Windows)|(Linux)/.exec(O);if(b=/\b(iPhone|iP[ao]d)/.exec(O),M=/\b(iP[ao]d)/.exec(O),v=/Android/i.exec(O),N=/FBAN\/\w+;/i.exec(O),E=/Mobile/i.exec(O),A=!!/Win64/.exec(O),w){r=w[1]?parseFloat(w[1]):w[5]?parseFloat(w[5]):NaN,r&&document&&document.documentMode&&(r=document.documentMode);var T=/(?:Trident\/(\d+.\d+))/.exec(O);f=T?parseFloat(T[1])+4:r,i=w[2]?parseFloat(w[2]):NaN,s=w[3]?parseFloat(w[3]):NaN,c=w[4]?parseFloat(w[4]):NaN,c?(w=/(?:Chrome\/(\d+\.\d+))/.exec(O),d=w&&w[1]?parseFloat(w[1]):NaN):d=NaN}else r=i=s=d=c=NaN;if(W){if(W[1]){var H=/(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(O);g=H?parseFloat(H[1].replace("_",".")):!0}else g=!1;m=!!W[2],p=!!W[3]}else g=m=p=!1}}var S={ie:function(){return k()||r},ieCompatibilityMode:function(){return k()||f>r},ie64:function(){return S.ie()&&A},firefox:function(){return k()||i},opera:function(){return k()||s},webkit:function(){return k()||c},safari:function(){return S.webkit()},chrome:function(){return k()||d},windows:function(){return k()||m},osx:function(){return k()||g},linux:function(){return k()||p},iphone:function(){return k()||b},mobile:function(){return k()||b||M||v||E},nativeApp:function(){return k()||N},android:function(){return k()||v},ipad:function(){return k()||M}};return Xc=S,Xc}var Fc,B0;function v5(){if(B0)return Fc;B0=1;var n=!!(typeof window<"u"&&window.document&&window.document.createElement),r={canUseDOM:n,canUseWorkers:typeof Worker<"u",canUseEventListeners:n&&!!(window.addEventListener||window.attachEvent),canUseViewport:n&&!!window.screen,isInWorker:!n};return Fc=r,Fc}var Ic,z0;function A5(){if(z0)return Ic;z0=1;var n=v5(),r;n.canUseDOM&&(r=document.implementation&&document.implementation.hasFeature&&document.implementation.hasFeature("","")!==!0);function i(s,c){if(!n.canUseDOM||c&&!("addEventListener"in document))return!1;var d="on"+s,f=d in document;if(!f){var g=document.createElement("div");g.setAttribute(d,"return;"),f=typeof g[d]=="function"}return!f&&r&&s==="wheel"&&(f=document.implementation.hasFeature("Events.wheel","3.0")),f}return Ic=i,Ic}var $c,D0;function b5(){if(D0)return $c;D0=1;var n=y5(),r=A5(),i=10,s=40,c=800;function d(f){var g=0,m=0,p=0,v=0;return"detail"in f&&(m=f.detail),"wheelDelta"in f&&(m=-f.wheelDelta/120),"wheelDeltaY"in f&&(m=-f.wheelDeltaY/120),"wheelDeltaX"in f&&(g=-f.wheelDeltaX/120),"axis"in f&&f.axis===f.HORIZONTAL_AXIS&&(g=m,m=0),p=g*i,v=m*i,"deltaY"in f&&(v=f.deltaY),"deltaX"in f&&(p=f.deltaX),(p||v)&&f.deltaMode&&(f.deltaMode==1?(p*=s,v*=s):(p*=c,v*=c)),p&&!g&&(g=p<1?-1:1),v&&!m&&(m=v<1?-1:1),{spinX:g,spinY:m,pixelX:p,pixelY:v}}return d.getEventType=function(){return n.firefox()?"DOMMouseScroll":r("wheel")?"wheel":"mousewheel"},$c=d,$c}var ah,E0;function j5(){return E0||(E0=1,ah=b5()),ah}var M5=j5();const S5=u3(M5);function w5(n,r,i,s,c,d){d===void 0&&(d=0);var f=pi(n,r,d),g=f.width,m=f.height,p=Math.min(g,i),v=Math.min(m,s);return p>v*c?{width:v*c,height:v}:{width:p,height:p/c}}function k5(n){return n.width>n.height?n.width/n.naturalWidth:n.height/n.naturalHeight}function pr(n,r,i,s,c){c===void 0&&(c=0);var d=pi(r.width,r.height,c),f=d.width,g=d.height;return{x:K0(n.x,f,i.width,s),y:K0(n.y,g,i.height,s)}}function K0(n,r,i,s){var c=r*s/2-i/2;return ku(n,-c,c)}function P0(n,r){return Math.sqrt(Math.pow(n.y-r.y,2)+Math.pow(n.x-r.x,2))}function U0(n,r){return Math.atan2(r.y-n.y,r.x-n.x)*180/Math.PI}function x5(n,r,i,s,c,d,f){d===void 0&&(d=0),f===void 0&&(f=!0);var g=f?N5:C5,m=pi(r.width,r.height,d),p=pi(r.naturalWidth,r.naturalHeight,d),v={x:g(100,((m.width-i.width/c)/2-n.x/c)/m.width*100),y:g(100,((m.height-i.height/c)/2-n.y/c)/m.height*100),width:g(100,i.width/m.width*100/c),height:g(100,i.height/m.height*100/c)},A=Math.round(g(p.width,v.width*p.width/100)),b=Math.round(g(p.height,v.height*p.height/100)),M=p.width>=p.height*s,N=M?{width:Math.round(b*s),height:b}:{width:A,height:Math.round(A/s)},E=Ae(Ae({},N),{x:Math.round(g(p.width-N.width,v.x*p.width/100)),y:Math.round(g(p.height-N.height,v.y*p.height/100))});return{croppedAreaPercentages:v,croppedAreaPixels:E}}function N5(n,r){return Math.min(n,Math.max(0,r))}function C5(n,r){return r}function T5(n,r,i,s,c,d){var f=pi(r.width,r.height,i),g=ku(s.width/f.width*(100/n.width),c,d),m={x:g*f.width/2-s.width/2-f.width*g*(n.x/100),y:g*f.height/2-s.height/2-f.height*g*(n.y/100)};return{crop:m,zoom:g}}function B5(n,r,i){var s=k5(r);return i.height>i.width?i.height/(n.height*s):i.width/(n.width*s)}function z5(n,r,i,s,c,d){i===void 0&&(i=0);var f=pi(r.naturalWidth,r.naturalHeight,i),g=ku(B5(n,r,s),c,d),m=s.height>s.width?s.height/n.height:s.width/n.width,p={x:((f.width-n.width)/2-n.x)*m,y:((f.height-n.height)/2-n.y)*m};return{crop:p,zoom:g}}function R0(n,r){return{x:(r.x+n.x)/2,y:(r.y+n.y)/2}}function D5(n){return n*Math.PI/180}function pi(n,r,i){var s=D5(i);return{width:Math.abs(Math.cos(s)*n)+Math.abs(Math.sin(s)*r),height:Math.abs(Math.sin(s)*n)+Math.abs(Math.cos(s)*r)}}function ku(n,r,i){return Math.min(Math.max(n,r),i)}function tu(){for(var n=[],r=0;r<arguments.length;r++)n[r]=arguments[r];return n.filter(function(i){return typeof i=="string"&&i.length>0}).join(" ").trim()}var E5=`.reactEasyCrop_Container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  user-select: none;
  touch-action: none;
  cursor: move;
  display: flex;
  justify-content: center;
  align-items: center;
}

.reactEasyCrop_Image,
.reactEasyCrop_Video {
  will-change: transform; /* this improves performances and prevent painting issues on iOS Chrome */
}

.reactEasyCrop_Contain {
  max-width: 100%;
  max-height: 100%;
  margin: auto;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
}
.reactEasyCrop_Cover_Horizontal {
  width: 100%;
  height: auto;
}
.reactEasyCrop_Cover_Vertical {
  width: auto;
  height: 100%;
}

.reactEasyCrop_CropArea {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-sizing: border-box;
  box-shadow: 0 0 0 9999em;
  color: rgba(0, 0, 0, 0.5);
  overflow: hidden;
}

.reactEasyCrop_CropAreaRound {
  border-radius: 50%;
}

.reactEasyCrop_CropAreaGrid::before {
  content: ' ';
  box-sizing: border-box;
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.5);
  top: 0;
  bottom: 0;
  left: 33.33%;
  right: 33.33%;
  border-top: 0;
  border-bottom: 0;
}

.reactEasyCrop_CropAreaGrid::after {
  content: ' ';
  box-sizing: border-box;
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.5);
  top: 33.33%;
  bottom: 33.33%;
  left: 0;
  right: 0;
  border-left: 0;
  border-right: 0;
}
`,K5=1,P5=3,U5=1,R5=(function(n){p5(r,n);function r(){var i=n!==null&&n.apply(this,arguments)||this;return i.cropperRef=z.createRef(),i.imageRef=z.createRef(),i.videoRef=z.createRef(),i.containerPosition={x:0,y:0},i.containerRef=null,i.styleRef=null,i.containerRect=null,i.mediaSize={width:0,height:0,naturalWidth:0,naturalHeight:0},i.dragStartPosition={x:0,y:0},i.dragStartCrop={x:0,y:0},i.gestureZoomStart=0,i.gestureRotationStart=0,i.isTouching=!1,i.lastPinchDistance=0,i.lastPinchRotation=0,i.rafDragTimeout=null,i.rafPinchTimeout=null,i.wheelTimer=null,i.currentDoc=typeof document<"u"?document:null,i.currentWindow=typeof window<"u"?window:null,i.resizeObserver=null,i.previousCropSize=null,i.isInitialized=!1,i.state={cropSize:null,hasWheelJustStarted:!1,mediaObjectFit:void 0},i.initResizeObserver=function(){if(!(typeof window.ResizeObserver>"u"||!i.containerRef)){var s=!0;i.resizeObserver=new window.ResizeObserver(function(c){if(s){s=!1;return}i.computeSizes()}),i.resizeObserver.observe(i.containerRef)}},i.preventZoomSafari=function(s){return s.preventDefault()},i.cleanEvents=function(){i.currentDoc&&(i.currentDoc.removeEventListener("mousemove",i.onMouseMove),i.currentDoc.removeEventListener("mouseup",i.onDragStopped),i.currentDoc.removeEventListener("touchmove",i.onTouchMove),i.currentDoc.removeEventListener("touchend",i.onDragStopped),i.currentDoc.removeEventListener("gesturechange",i.onGestureChange),i.currentDoc.removeEventListener("gestureend",i.onGestureEnd),i.currentDoc.removeEventListener("scroll",i.onScroll))},i.clearScrollEvent=function(){i.containerRef&&i.containerRef.removeEventListener("wheel",i.onWheel),i.wheelTimer&&clearTimeout(i.wheelTimer)},i.onMediaLoad=function(){var s=i.computeSizes();s&&(i.previousCropSize=s,i.emitCropData(),i.setInitialCrop(s),i.isInitialized=!0),i.props.onMediaLoaded&&i.props.onMediaLoaded(i.mediaSize)},i.setInitialCrop=function(s){if(i.props.initialCroppedAreaPercentages){var c=T5(i.props.initialCroppedAreaPercentages,i.mediaSize,i.props.rotation,s,i.props.minZoom,i.props.maxZoom),d=c.crop,f=c.zoom;i.props.onCropChange(d),i.props.onZoomChange&&i.props.onZoomChange(f)}else if(i.props.initialCroppedAreaPixels){var g=z5(i.props.initialCroppedAreaPixels,i.mediaSize,i.props.rotation,s,i.props.minZoom,i.props.maxZoom),d=g.crop,f=g.zoom;i.props.onCropChange(d),i.props.onZoomChange&&i.props.onZoomChange(f)}},i.computeSizes=function(){var s,c,d,f,g,m,p=i.imageRef.current||i.videoRef.current;if(p&&i.containerRef){i.containerRect=i.containerRef.getBoundingClientRect(),i.saveContainerPosition();var v=i.containerRect.width/i.containerRect.height,A=((s=i.imageRef.current)===null||s===void 0?void 0:s.naturalWidth)||((c=i.videoRef.current)===null||c===void 0?void 0:c.videoWidth)||0,b=((d=i.imageRef.current)===null||d===void 0?void 0:d.naturalHeight)||((f=i.videoRef.current)===null||f===void 0?void 0:f.videoHeight)||0,M=p.offsetWidth<A||p.offsetHeight<b,N=A/b,E=void 0;if(M)switch(i.state.mediaObjectFit){default:case"contain":E=v>N?{width:i.containerRect.height*N,height:i.containerRect.height}:{width:i.containerRect.width,height:i.containerRect.width/N};break;case"horizontal-cover":E={width:i.containerRect.width,height:i.containerRect.width/N};break;case"vertical-cover":E={width:i.containerRect.height*N,height:i.containerRect.height};break}else E={width:p.offsetWidth,height:p.offsetHeight};i.mediaSize=Ae(Ae({},E),{naturalWidth:A,naturalHeight:b}),i.props.setMediaSize&&i.props.setMediaSize(i.mediaSize);var k=i.props.cropSize?i.props.cropSize:w5(i.mediaSize.width,i.mediaSize.height,i.containerRect.width,i.containerRect.height,i.props.aspect,i.props.rotation);return(((g=i.state.cropSize)===null||g===void 0?void 0:g.height)!==k.height||((m=i.state.cropSize)===null||m===void 0?void 0:m.width)!==k.width)&&i.props.onCropSizeChange&&i.props.onCropSizeChange(k),i.setState({cropSize:k},i.recomputeCropPosition),i.props.setCropSize&&i.props.setCropSize(k),k}},i.saveContainerPosition=function(){if(i.containerRef){var s=i.containerRef.getBoundingClientRect();i.containerPosition={x:s.left,y:s.top}}},i.onMouseDown=function(s){i.currentDoc&&(s.preventDefault(),i.currentDoc.addEventListener("mousemove",i.onMouseMove),i.currentDoc.addEventListener("mouseup",i.onDragStopped),i.saveContainerPosition(),i.onDragStart(r.getMousePoint(s)))},i.onMouseMove=function(s){return i.onDrag(r.getMousePoint(s))},i.onScroll=function(s){i.currentDoc&&(s.preventDefault(),i.saveContainerPosition())},i.onTouchStart=function(s){i.currentDoc&&(i.isTouching=!0,!(i.props.onTouchRequest&&!i.props.onTouchRequest(s))&&(i.currentDoc.addEventListener("touchmove",i.onTouchMove,{passive:!1}),i.currentDoc.addEventListener("touchend",i.onDragStopped),i.saveContainerPosition(),s.touches.length===2?i.onPinchStart(s):s.touches.length===1&&i.onDragStart(r.getTouchPoint(s.touches[0]))))},i.onTouchMove=function(s){s.preventDefault(),s.touches.length===2?i.onPinchMove(s):s.touches.length===1&&i.onDrag(r.getTouchPoint(s.touches[0]))},i.onGestureStart=function(s){i.currentDoc&&(s.preventDefault(),i.currentDoc.addEventListener("gesturechange",i.onGestureChange),i.currentDoc.addEventListener("gestureend",i.onGestureEnd),i.gestureZoomStart=i.props.zoom,i.gestureRotationStart=i.props.rotation)},i.onGestureChange=function(s){if(s.preventDefault(),!i.isTouching){var c=r.getMousePoint(s),d=i.gestureZoomStart-1+s.scale;if(i.setNewZoom(d,c,{shouldUpdatePosition:!0}),i.props.onRotationChange){var f=i.gestureRotationStart+s.rotation;i.props.onRotationChange(f)}}},i.onGestureEnd=function(s){i.cleanEvents()},i.onDragStart=function(s){var c,d,f=s.x,g=s.y;i.dragStartPosition={x:f,y:g},i.dragStartCrop=Ae({},i.props.crop),(d=(c=i.props).onInteractionStart)===null||d===void 0||d.call(c)},i.onDrag=function(s){var c=s.x,d=s.y;i.currentWindow&&(i.rafDragTimeout&&i.currentWindow.cancelAnimationFrame(i.rafDragTimeout),i.rafDragTimeout=i.currentWindow.requestAnimationFrame(function(){if(i.state.cropSize&&!(c===void 0||d===void 0)){var f=c-i.dragStartPosition.x,g=d-i.dragStartPosition.y,m={x:i.dragStartCrop.x+f,y:i.dragStartCrop.y+g},p=i.props.restrictPosition?pr(m,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):m;i.props.onCropChange(p)}}))},i.onDragStopped=function(){var s,c;i.isTouching=!1,i.cleanEvents(),i.emitCropData(),(c=(s=i.props).onInteractionEnd)===null||c===void 0||c.call(s)},i.onWheel=function(s){if(i.currentWindow&&!(i.props.onWheelRequest&&!i.props.onWheelRequest(s))){s.preventDefault();var c=r.getMousePoint(s),d=S5(s).pixelY,f=i.props.zoom-d*i.props.zoomSpeed/200;i.setNewZoom(f,c,{shouldUpdatePosition:!0}),i.state.hasWheelJustStarted||i.setState({hasWheelJustStarted:!0},function(){var g,m;return(m=(g=i.props).onInteractionStart)===null||m===void 0?void 0:m.call(g)}),i.wheelTimer&&clearTimeout(i.wheelTimer),i.wheelTimer=i.currentWindow.setTimeout(function(){return i.setState({hasWheelJustStarted:!1},function(){var g,m;return(m=(g=i.props).onInteractionEnd)===null||m===void 0?void 0:m.call(g)})},250)}},i.getPointOnContainer=function(s,c){var d=s.x,f=s.y;if(!i.containerRect)throw new Error("The Cropper is not mounted");return{x:i.containerRect.width/2-(d-c.x),y:i.containerRect.height/2-(f-c.y)}},i.getPointOnMedia=function(s){var c=s.x,d=s.y,f=i.props,g=f.crop,m=f.zoom;return{x:(c+g.x)/m,y:(d+g.y)/m}},i.setNewZoom=function(s,c,d){var f=d===void 0?{}:d,g=f.shouldUpdatePosition,m=g===void 0?!0:g;if(!(!i.state.cropSize||!i.props.onZoomChange)){var p=ku(s,i.props.minZoom,i.props.maxZoom);if(m){var v=i.getPointOnContainer(c,i.containerPosition),A=i.getPointOnMedia(v),b={x:A.x*p-v.x,y:A.y*p-v.y},M=i.props.restrictPosition?pr(b,i.mediaSize,i.state.cropSize,p,i.props.rotation):b;i.props.onCropChange(M)}i.props.onZoomChange(p)}},i.getCropData=function(){if(!i.state.cropSize)return null;var s=i.props.restrictPosition?pr(i.props.crop,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):i.props.crop;return x5(s,i.mediaSize,i.state.cropSize,i.getAspect(),i.props.zoom,i.props.rotation,i.props.restrictPosition)},i.emitCropData=function(){var s=i.getCropData();if(s){var c=s.croppedAreaPercentages,d=s.croppedAreaPixels;i.props.onCropComplete&&i.props.onCropComplete(c,d),i.props.onCropAreaChange&&i.props.onCropAreaChange(c,d)}},i.emitCropAreaChange=function(){var s=i.getCropData();if(s){var c=s.croppedAreaPercentages,d=s.croppedAreaPixels;i.props.onCropAreaChange&&i.props.onCropAreaChange(c,d)}},i.recomputeCropPosition=function(){var s,c;if(i.state.cropSize){var d=i.props.crop;if(i.isInitialized&&(!((s=i.previousCropSize)===null||s===void 0)&&s.width)&&(!((c=i.previousCropSize)===null||c===void 0)&&c.height)){var f=Math.abs(i.previousCropSize.width-i.state.cropSize.width)>1e-6||Math.abs(i.previousCropSize.height-i.state.cropSize.height)>1e-6;if(f){var g=i.state.cropSize.width/i.previousCropSize.width,m=i.state.cropSize.height/i.previousCropSize.height;d={x:i.props.crop.x*g,y:i.props.crop.y*m}}}var p=i.props.restrictPosition?pr(d,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):d;i.previousCropSize=i.state.cropSize,i.props.onCropChange(p),i.emitCropData()}},i.onKeyDown=function(s){var c,d,f=i.props,g=f.crop,m=f.onCropChange,p=f.keyboardStep,v=f.zoom,A=f.rotation,b=p;if(i.state.cropSize){s.shiftKey&&(b*=.2);var M=Ae({},g);switch(s.key){case"ArrowUp":M.y-=b,s.preventDefault();break;case"ArrowDown":M.y+=b,s.preventDefault();break;case"ArrowLeft":M.x-=b,s.preventDefault();break;case"ArrowRight":M.x+=b,s.preventDefault();break;default:return}i.props.restrictPosition&&(M=pr(M,i.mediaSize,i.state.cropSize,v,A)),s.repeat||(d=(c=i.props).onInteractionStart)===null||d===void 0||d.call(c),m(M)}},i.onKeyUp=function(s){var c,d;switch(s.key){case"ArrowUp":case"ArrowDown":case"ArrowLeft":case"ArrowRight":s.preventDefault();break;default:return}i.emitCropData(),(d=(c=i.props).onInteractionEnd)===null||d===void 0||d.call(c)},i}return r.prototype.componentDidMount=function(){!this.currentDoc||!this.currentWindow||(this.containerRef&&(this.containerRef.ownerDocument&&(this.currentDoc=this.containerRef.ownerDocument),this.currentDoc.defaultView&&(this.currentWindow=this.currentDoc.defaultView),this.initResizeObserver(),typeof window.ResizeObserver>"u"&&this.currentWindow.addEventListener("resize",this.computeSizes),this.props.zoomWithScroll&&this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}),this.containerRef.addEventListener("gesturestart",this.onGestureStart)),this.currentDoc.addEventListener("scroll",this.onScroll),this.props.disableAutomaticStylesInjection||(this.styleRef=this.currentDoc.createElement("style"),this.styleRef.setAttribute("type","text/css"),this.props.nonce&&this.styleRef.setAttribute("nonce",this.props.nonce),this.styleRef.innerHTML=E5,this.currentDoc.head.appendChild(this.styleRef)),this.imageRef.current&&this.imageRef.current.complete&&this.onMediaLoad(),this.props.setImageRef&&this.props.setImageRef(this.imageRef),this.props.setVideoRef&&this.props.setVideoRef(this.videoRef),this.props.setCropperRef&&this.props.setCropperRef(this.cropperRef))},r.prototype.componentWillUnmount=function(){var i,s;!this.currentDoc||!this.currentWindow||(typeof window.ResizeObserver>"u"&&this.currentWindow.removeEventListener("resize",this.computeSizes),(i=this.resizeObserver)===null||i===void 0||i.disconnect(),this.containerRef&&this.containerRef.removeEventListener("gesturestart",this.preventZoomSafari),this.styleRef&&((s=this.styleRef.parentNode)===null||s===void 0||s.removeChild(this.styleRef)),this.cleanEvents(),this.props.zoomWithScroll&&this.clearScrollEvent())},r.prototype.componentDidUpdate=function(i){var s,c,d,f,g,m,p,v,A;i.rotation!==this.props.rotation?(this.computeSizes(),this.recomputeCropPosition()):i.aspect!==this.props.aspect?this.computeSizes():i.objectFit!==this.props.objectFit?this.computeSizes():i.zoom!==this.props.zoom?this.recomputeCropPosition():((s=i.cropSize)===null||s===void 0?void 0:s.height)!==((c=this.props.cropSize)===null||c===void 0?void 0:c.height)||((d=i.cropSize)===null||d===void 0?void 0:d.width)!==((f=this.props.cropSize)===null||f===void 0?void 0:f.width)?this.computeSizes():(((g=i.crop)===null||g===void 0?void 0:g.x)!==((m=this.props.crop)===null||m===void 0?void 0:m.x)||((p=i.crop)===null||p===void 0?void 0:p.y)!==((v=this.props.crop)===null||v===void 0?void 0:v.y))&&this.emitCropAreaChange(),i.zoomWithScroll!==this.props.zoomWithScroll&&this.containerRef&&(this.props.zoomWithScroll?this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}):this.clearScrollEvent()),i.video!==this.props.video&&((A=this.videoRef.current)===null||A===void 0||A.load());var b=this.getObjectFit();b!==this.state.mediaObjectFit&&this.setState({mediaObjectFit:b},this.computeSizes)},r.prototype.getAspect=function(){var i=this.props,s=i.cropSize,c=i.aspect;return s?s.width/s.height:c},r.prototype.getObjectFit=function(){var i,s,c,d;if(this.props.objectFit==="cover"){var f=this.imageRef.current||this.videoRef.current;if(f&&this.containerRef){this.containerRect=this.containerRef.getBoundingClientRect();var g=this.containerRect.width/this.containerRect.height,m=((i=this.imageRef.current)===null||i===void 0?void 0:i.naturalWidth)||((s=this.videoRef.current)===null||s===void 0?void 0:s.videoWidth)||0,p=((c=this.imageRef.current)===null||c===void 0?void 0:c.naturalHeight)||((d=this.videoRef.current)===null||d===void 0?void 0:d.videoHeight)||0,v=m/p;return v<g?"horizontal-cover":"vertical-cover"}return"horizontal-cover"}return this.props.objectFit},r.prototype.onPinchStart=function(i){var s=r.getTouchPoint(i.touches[0]),c=r.getTouchPoint(i.touches[1]);this.lastPinchDistance=P0(s,c),this.lastPinchRotation=U0(s,c),this.onDragStart(R0(s,c))},r.prototype.onPinchMove=function(i){var s=this;if(!(!this.currentDoc||!this.currentWindow)){var c=r.getTouchPoint(i.touches[0]),d=r.getTouchPoint(i.touches[1]),f=R0(c,d);this.onDrag(f),this.rafPinchTimeout&&this.currentWindow.cancelAnimationFrame(this.rafPinchTimeout),this.rafPinchTimeout=this.currentWindow.requestAnimationFrame(function(){var g=P0(c,d),m=s.props.zoom*(g/s.lastPinchDistance);s.setNewZoom(m,f,{shouldUpdatePosition:!1}),s.lastPinchDistance=g;var p=U0(c,d),v=s.props.rotation+(p-s.lastPinchRotation);s.props.onRotationChange&&s.props.onRotationChange(v),s.lastPinchRotation=p})}},r.prototype.render=function(){var i=this,s,c=this.props,d=c.image,f=c.video,g=c.mediaProps,m=c.cropperProps,p=c.transform,v=c.crop,A=v.x,b=v.y,M=c.rotation,N=c.zoom,E=c.cropShape,k=c.showGrid,S=c.roundCropAreaPixels,O=c.style,w=O.containerStyle,W=O.cropAreaStyle,T=O.mediaStyle,H=c.classes,_=H.containerClassName,I=H.cropAreaClassName,q=H.mediaClassName,ea=(s=this.state.mediaObjectFit)!==null&&s!==void 0?s:this.getObjectFit();return z.createElement("div",{onMouseDown:this.onMouseDown,onTouchStart:this.onTouchStart,ref:function(ta){return i.containerRef=ta},"data-testid":"container",style:w,className:tu("reactEasyCrop_Container",_)},d?z.createElement("img",Ae({alt:"",className:tu("reactEasyCrop_Image",ea==="contain"&&"reactEasyCrop_Contain",ea==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",ea==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",q)},g,{src:d,ref:this.imageRef,style:Ae(Ae({},T),{transform:p||"translate(".concat(A,"px, ").concat(b,"px) rotate(").concat(M,"deg) scale(").concat(N,")")}),onLoad:this.onMediaLoad})):f&&z.createElement("video",Ae({autoPlay:!0,playsInline:!0,loop:!0,muted:!0,className:tu("reactEasyCrop_Video",ea==="contain"&&"reactEasyCrop_Contain",ea==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",ea==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",q)},g,{ref:this.videoRef,onLoadedMetadata:this.onMediaLoad,style:Ae(Ae({},T),{transform:p||"translate(".concat(A,"px, ").concat(b,"px) rotate(").concat(M,"deg) scale(").concat(N,")")}),controls:!1}),(Array.isArray(f)?f:[{src:f}]).map(function(R){return z.createElement("source",Ae({key:R.src},R))})),this.state.cropSize&&z.createElement("div",Ae({ref:this.cropperRef,style:Ae(Ae({},W),{width:S?Math.round(this.state.cropSize.width):this.state.cropSize.width,height:S?Math.round(this.state.cropSize.height):this.state.cropSize.height}),tabIndex:0,onKeyDown:this.onKeyDown,onKeyUp:this.onKeyUp,"data-testid":"cropper",className:tu("reactEasyCrop_CropArea",E==="round"&&"reactEasyCrop_CropAreaRound",k&&"reactEasyCrop_CropAreaGrid",I)},m)))},r.defaultProps={zoom:1,rotation:0,aspect:4/3,maxZoom:P5,minZoom:K5,cropShape:"rect",objectFit:"contain",showGrid:!0,style:{},classes:{},mediaProps:{},cropperProps:{},zoomSpeed:1,restrictPosition:!0,zoomWithScroll:!0,keyboardStep:U5},r.getMousePoint=function(i){return{x:Number(i.clientX),y:Number(i.clientY)}},r.getTouchPoint=function(i){return{x:Number(i.clientX),y:Number(i.clientY)}},r})(z.Component);async function O5(n,r,i=0){const s=await G5(n),c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("Could not get canvas context");const f=Nf(i),{width:g,height:m}=H5(s.width,s.height,i);c.width=g,c.height=m,d.translate(g/2,m/2),d.rotate(f),d.translate(-s.width/2,-s.height/2),d.drawImage(s,0,0);const p=document.createElement("canvas"),v=p.getContext("2d");if(!v)throw new Error("Could not get cropped canvas context");return p.width=r.width,p.height=r.height,v.drawImage(c,r.x,r.y,r.width,r.height,0,0,r.width,r.height),p.toDataURL("image/jpeg",.9)}function G5(n){return new Promise((r,i)=>{const s=new Image;s.addEventListener("load",()=>r(s)),s.addEventListener("error",c=>i(c)),s.setAttribute("crossOrigin","anonymous"),s.src=n})}function Nf(n){return n*Math.PI/180}function H5(n,r,i){const s=Nf(i);return{width:Math.abs(Math.cos(s)*n)+Math.abs(Math.sin(s)*r),height:Math.abs(Math.sin(s)*n)+Math.abs(Math.cos(s)*r)}}function Cf({isOpen:n,imageSource:r,onComplete:i,onCancel:s,aspectRatio:c}){const[d,f]=z.useState({x:0,y:0}),[g,m]=z.useState(1),[p,v]=z.useState(0),[A,b]=z.useState(null),[M,N]=z.useState(!1),E=z.useCallback((w,W)=>{b(W)},[]),k=async()=>{if(A){N(!0);try{const w=await O5(r,A,p);i(w)}catch(w){console.error("Error cropping image:",w)}finally{N(!1)}}},S=()=>{f({x:0,y:0}),m(1),v(0)},O=w=>{switch(w){case"top":f({x:0,y:-50});break;case"center":f({x:0,y:0});break;case"bottom":f({x:0,y:50});break}};return n?o.jsx("div",{className:"fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4",children:o.jsxs("div",{className:"bg-[var(--bg-surface)] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col",children:[o.jsxs("div",{className:"flex items-center justify-between p-4 border-b",children:[o.jsx("h2",{className:"text-lg font-semibold text-[var(--text-primary)]",children:"Edit Image"}),o.jsx("button",{onClick:s,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:o.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),o.jsx("div",{className:"relative h-80 bg-gray-900",children:o.jsx(R5,{image:r,crop:d,zoom:g,rotation:p,aspect:c,onCropChange:f,onCropComplete:E,onZoomChange:m,onRotationChange:v})}),o.jsxs("div",{className:"p-4 space-y-4 overflow-y-auto",children:[o.jsxs("div",{className:"space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Zoom"}),o.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[g.toFixed(1),"x"]})]}),o.jsx("input",{type:"range",min:1,max:3,step:.1,value:g,onChange:w=>m(Number(w.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Rotation"}),o.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[p,"°"]})]}),o.jsx("input",{type:"range",min:0,max:360,step:1,value:p,onChange:w=>v(Number(w.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Position Presets"}),o.jsxs("div",{className:"flex gap-2",children:[o.jsx("button",{onClick:()=>O("top"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Top"}),o.jsx("button",{onClick:()=>O("center"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Center"}),o.jsx("button",{onClick:()=>O("bottom"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Bottom"})]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Quick Rotate"}),o.jsxs("div",{className:"flex gap-2",children:[o.jsxs("button",{onClick:()=>v(w=>(w-90+360)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[o.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"-90°"]}),o.jsxs("button",{onClick:()=>v(w=>(w+90)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[o.jsx("svg",{className:"w-4 h-4 transform scale-x-[-1]",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"+90°"]}),o.jsx("button",{onClick:S,className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Reset"})]})]})]}),o.jsxs("div",{className:"flex gap-3 p-4 border-t bg-gray-50",children:[o.jsx("button",{onClick:s,className:"flex-1 px-4 py-2 text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-accent)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors",children:"Cancel"}),o.jsx("button",{onClick:k,disabled:M,className:"flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-[var(--gold-light)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed",children:M?"Processing...":"Apply"})]})]})}):null}function jh(){return typeof window<"u"&&!!window.AndroidBridge}const Tf=n=>window.AndroidBridge?.setStatusIcons?.(n),L5=()=>window.AndroidBridge?.holdFeedback?.(),Q5=()=>window.AndroidBridge?.tick?.(),Y5=n=>window.AndroidBridge?.setWidgets?.(n),J5=n=>window.AndroidBridge?.setAlerts?.(n),q5=()=>window.AndroidBridge?.alertStatus?.(),pu=n=>window.AndroidBridge?.allowAlerts?.(n),V5=n=>window.AndroidBridge?.tryAlert?.(n),_5=()=>window.AndroidBridge?.startDate?.()||null;function W5(n){let r="";for(let i=0;i<n.length;i+=32768)r+=String.fromCharCode(...n.subarray(i,i+32768));return btoa(r)}function Bf(n,r){const i=window.AndroidBridge;if(i?.beginFile){const c=d=>{if(!d)throw new Error("there may not be enough space on the phone")};return c(i.beginFile(n,r)),{write:d=>{for(let f=0;f<d.length;f+=786432)c(i.addToFile(W5(d.subarray(f,f+786432))))},finish:()=>(c(i.finishFile()),"Downloads"),drop:()=>i.dropFile()}}const s=[];return{write:c=>{s.push(new Uint8Array(c))},finish:()=>{const c=URL.createObjectURL(new Blob(s,{type:r})),d=document.createElement("a");return d.href=c,d.download=n,document.body.append(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(c),6e4),"your downloads folder"},drop:()=>{s.length=0}}}const Z5=n=>`#${(n.match(/\d+/g)??[]).slice(0,3).map(r=>Number(r).toString(16).padStart(2,"0")).join("")}`,zf=36e5,X5=24*zf,F5=200,Qh=n=>r=>r==null?-1:Math.round((r-n.start)/6e4);function Df(n,r,i,s,c){const{language:d}=c[`${s}Settings`],f=Qh(i),g=(p,v)=>({from:v,number:mt(p,s,d),month:jt(p,s,d)});if(s==="hijri")return[g(n,0),g(r,i.sunset===null?1440:f(i.sunset))];if(s!=="panchang")return[g(n,0)];const m=p=>`${rn(p.panchang.tithi.paksha,d)} ${jt(p,s,d)}`;return c.panchangAdjustment!==0?[{...g(n,0),month:m(n)}]:Su(i.start,i.start+X5).map(p=>{const v=p.name===r.panchang.tithi.name&&p.paksha===r.panchang.tithi.paksha?r:n;return{from:Math.max(0,f(p.from)),number:Dt(p.number,On(d)),month:`${rn(p.paksha,d)} ${jt(v,s,d)}`}})}function I5(n,r,i){const s=vi(n,i.userLocation),c=Qh(s)(n.getTime()),d=Df(Xe(n,[],i),Xe(Aa(n,1),[],i),s,r,i);return d.filter(f=>f.from<=c).at(-1)??d[0]}function $5(n,r,i,s=F5){const c=i.primaryCalendar,d=i.userLocation,f=[c,...i.enabledCalendars.filter(M=>M!==c)],g=Aa(Ln(n,c,i).first,-6),m=i.theme==="light",p=Array.from({length:s+8},(M,N)=>Xe(Aa(g,N),r,i));let v={months:"",year:""};const A=p.slice(0,-1).map((M,N)=>{const E=p[N+1],k=vi(M.date,d),S=Br(k.start,d),O=Qh(k),w=Ai(M,c,i);(w||!N)&&(v=Qn(Ln(M.date,c,i),c,i[`${c}Settings`].language,"full",i));const W=f.map(q=>({calendar:q,language:i[`${q}Settings`].language,at:Df(M,E,k,q,i)})),T=M.events.map(q=>({title:q.title,at:q.time?Number(q.time.slice(0,2))*60+Number(q.time.slice(3,5)):-1,color:q.color?un(q.color,i.theme):"",holiday:!!q.holiday,mine:!0,icon:q.emoji??""})),H=Ut(M,f,i).filter(q=>!wr.has(q.name)).map(q=>({title:q.name,at:-1,color:"",holiday:!1,mine:!1,icon:""})),_=i.weekdayColorMode==="text"?un(Lh(M.dayOfWeek,i.weekdayColors),i.theme):"",I=q=>Array.from({length:25},(ea,R)=>Math.round(q(k.start+R*zf)*10)/10);return{date:be(M.date),weekday:M.dayOfWeek,reads:W,first:w,title:v.months,year:v.year,sunrise:O(k.sunrise),sunset:O(k.sunset),moonrise:O(S.rise),moonset:O(S.set),sun:I(q=>Sr(q,d)),moon:I(q=>Rn(q,d)),angle:Math.round(Yn(M.date,d).angle),color:_??"",events:[...T,...H]}}),b=Array.from({length:46},(M,N)=>kf(-20+N*2).map(Z5));return{light:m,south:d.latitude<0,place:d.name,week:i.firstDayOfWeek,sky:b,days:A}}function a6(){const{events:n}=Fe(),{settings:r}=pe(),[i,s]=z.useState(0);z.useEffect(()=>{const c=()=>s(d=>d+1);return window.addEventListener("app-shown",c),()=>window.removeEventListener("app-shown",c)},[]),z.useEffect(()=>{if(!jh())return;const c=setTimeout(()=>J5(JSON.stringify(c5(n,new Date,r))),250);return()=>clearTimeout(c)},[n,r,i]),z.useEffect(()=>{if(!jh())return;const c=setTimeout(()=>Y5(JSON.stringify($5(new Date,n,r))),1500);return()=>clearTimeout(c)},[n,r,i])}const e6=n=>(window.addEventListener("app-shown",n),()=>window.removeEventListener("app-shown",n)),t6='{"notify":true,"exact":true,"full":true}';function Ef(){const n=z.useSyncExternalStore(e6,()=>q5()??t6);return jh()?JSON.parse(n):null}function Kf(n){const r=z.useRef(n);z.useEffect(()=>{r.current=n}),z.useEffect(()=>{const i=()=>{const s=_5();s&&r.current(Hn(s))};return i(),window.addEventListener("app-shown",i),()=>window.removeEventListener("app-shown",i)},[])}function n6({time:n,alerts:r,ring:i,onTime:s,onAlerts:c,onRing:d}){const f=Ef(),g=Sf.filter(v=>n||v.allDay),m=r.filter(v=>g.some(A=>A.minutes===v)),p=v=>{c(m.includes(v)?m.filter(A=>A!==v):[...m,v]),!m.includes(v)&&f&&!f.notify&&pu("notify")};return o.jsxs("div",{className:"alert-fields",children:[o.jsxs("div",{children:[o.jsx("label",{className:"form-label",htmlFor:"event-time",children:"Time"}),o.jsxs("div",{className:"time-row",children:[o.jsx("input",{id:"event-time",type:"time",className:"field",value:n,onChange:v=>s(v.target.value)}),n?o.jsx("button",{type:"button",className:"soft-button",onClick:()=>s(""),children:"All day"}):o.jsx("span",{children:"All day"})]})]}),o.jsxs("div",{role:"group","aria-label":"Alert me",children:[o.jsx("p",{className:"form-label",children:"Alert me"}),o.jsx("div",{className:"lead-choices",children:g.map(v=>o.jsxs("button",{type:"button","aria-pressed":m.includes(v.minutes),onClick:()=>p(v.minutes),children:[m.includes(v.minutes)&&o.jsx(Ra,{name:"tick",size:14}),n?v.timed:v.allDay]},v.minutes))})]}),m.length>0&&o.jsxs(o.Fragment,{children:[o.jsx(ge,{options:["notice","alarm"],value:i?"alarm":"notice",onChange:v=>d(v==="alarm"),labels:{notice:"Notification",alarm:"Alarm"}}),o.jsxs("p",{className:"form-hint",children:[i?"Rings with a full screen until you stop it.":"One sound and a notification.",!n&&` Comes at ${Rt("09:00")}.`]}),f&&(!f.notify||!f.exact||i&&!f.full)&&o.jsx("button",{type:"button",className:"allow-note",onClick:()=>pu(f.notify?f.exact?"full":"exact":"notify"),children:f.notify?f.exact?"Tap to let alarms fill the locked screen.":"Alerts can come late. Tap to allow exact times.":"Notifications are off for this app. Tap to allow them."})]})]})}const l6=["🎂","🎉","🎊","🎁","💝","❤️","💕","🌹","🌸","🌺","⭐","🌟","✨","🔔","📅","📌","🏠","🏢","✈️","🚗","🎓","📚","💼","💰","🏆","🎖️","🎯","🎪","🎭","🎬","🍰","🎂","🥂","🍾","🎈","🪅","🎇","🎆","🕯️","💐","👶","👧","👦","👨","👩","👴","👵","👪","💑","💏","🌙","☀️","🕌","🕉️","☪️","✝️","☸️","🛕","⛪","🕍","🤲","📿","🪔","🎑","🏮","🧧","🎋","🎍","🎎","🎏"];function Pf(n){return n.isOpen?o.jsx(i6,{...n},n.editEvent?.id??"new"):null}function i6({onClose:n,selectedDate:r,editEvent:i}){const{settings:s}=pe(),{addEvent:c,updateEvent:d,deleteEvent:f}=Fe(),g=z.useRef(null),[m,p]=z.useState(i?.title??""),[v,A]=z.useState(i?.date??be(r??new Date)),[b,M]=z.useState(i?.holiday??!1),[N,E]=z.useState(i?.time??""),[k,S]=z.useState(i?.alerts??[]),[O,w]=z.useState(i?.ring??!1),[W,T]=z.useState(i?.emoji),[H,_]=z.useState(i?.imageUrl),[I,q]=z.useState(i?.color||"#dcae58"),[ea,R]=z.useState(i?.recurring??"none"),[ta,ba]=z.useState(i?.calendarType??s.primaryCalendar),[ja,ca]=z.useState(i?.description??""),[G,$]=z.useState(!1),[ia,ha]=z.useState(!1),[fa,C]=z.useState(""),Q=ya=>{if(ya.preventDefault(),!m.trim()||!v)return;const Ma=k.filter(He=>N||Sf.find(Le=>Le.minutes===He)?.allDay),le={time:N||void 0,alerts:Ma.length?Ma:void 0,ring:Ma.length>0&&O||void 0,title:m.trim(),date:v,holiday:b||void 0,emoji:W,imageUrl:H,color:I,recurring:ea,calendarType:ta,description:ja.trim()||void 0};i?d(i.id,le):c(le),n()},aa=()=>{i&&window.confirm("Delete this event?")&&(f(i.id),n())},na=ya=>{const Ma=ya.target.files?.[0];if(Ma){const le=new FileReader;le.onloadend=()=>{C(le.result),ha(!0)},le.readAsDataURL(Ma)}ya.target.value=""},ma=ya=>{_(ya),T(void 0),ha(!1),C("")},ua=()=>{H&&(C(H),ha(!0))},xa=ya=>{T(ya),_(void 0),$(!1)};return o.jsxs("div",{className:"fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-4",children:[o.jsxs("div",{className:"event-form bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto",children:[o.jsxs("div",{className:"sticky top-0 z-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-4 flex items-center justify-between",children:[o.jsx("h2",{className:"text-lg font-bold text-[var(--text-primary)]",children:i?"Edit Event":"Add Event"}),o.jsx("button",{onClick:n,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors","aria-label":"Close",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),o.jsxs("form",{onSubmit:Q,className:"p-4 space-y-4",children:[o.jsxs("label",{className:"block",children:[o.jsx("span",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:i&&i.recurring!=="none"?"First date":"Date"}),o.jsx("input",{type:"date",className:"field",value:v,onChange:ya=>A(ya.target.value),required:!0})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Title *"}),o.jsx("input",{type:"text",value:m,onChange:ya=>p(ya.target.value),className:"field",placeholder:"Enter event title",required:!0})]}),o.jsx(n6,{time:N,alerts:k,ring:O,onTime:E,onAlerts:S,onRing:w}),o.jsx(ht,{checked:b,onChange:M,label:"Holiday",description:"Shows the date in red"}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Icon (Emoji or Image)"}),o.jsxs("div",{className:"flex gap-2 items-center",children:[o.jsxs("div",{className:"icon-well",children:[W&&o.jsx("span",{className:"text-2xl",children:W}),H&&o.jsx("img",{src:H,alt:"Event icon",className:"w-10 h-10 object-cover rounded"}),!W&&!H&&o.jsx("span",{className:"text-[var(--text-muted)] text-xs",children:"No icon"})]}),o.jsx("button",{type:"button",onClick:()=>$(!G),className:"soft-button",children:"Pick Emoji"}),o.jsx("button",{type:"button",onClick:()=>g.current?.click(),className:"soft-button",children:"Upload Image"}),o.jsx("input",{ref:g,type:"file",accept:"image/*",onChange:na,className:"hidden"}),H&&o.jsx("button",{type:"button",onClick:ua,className:"soft-button",children:"Edit"}),(W||H)&&o.jsx("button",{type:"button",onClick:()=>{T(void 0),_(void 0)},className:"text-red-500 text-sm hover:underline",children:"Clear"})]}),G&&o.jsx("div",{className:"mt-2 p-2 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-surface)] shadow-lg max-h-48 overflow-y-auto",children:o.jsx("div",{className:"grid grid-cols-10 gap-1",children:l6.map(ya=>o.jsx("button",{type:"button",onClick:()=>xa(ya),className:"text-xl p-1 hover:bg-[var(--bg-elevated)] rounded transition-colors",children:ya},ya))})})]}),o.jsxs("div",{children:[o.jsx("p",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-2",children:"Colour"}),o.jsx(Hh,{label:"Colour of the event",value:I,onChange:q}),o.jsxs("div",{className:"event-preview mt-2",style:{"--own":I},children:[W," ",m||"Event title"]})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeat"}),o.jsxs("select",{value:ea,onChange:ya=>R(ya.target.value),className:"field",children:[o.jsx("option",{value:"none",children:"Does not repeat"}),o.jsx("option",{value:"weekly",children:"Every week"}),o.jsx("option",{value:"monthly",children:"Every month"}),o.jsx("option",{value:"yearly",children:"Every year"})]})]}),ea!=="none"&&o.jsxs("div",{children:[o.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeats by"}),o.jsxs("select",{value:ta,onChange:ya=>ba(ya.target.value),className:"field",children:[o.jsx("option",{value:"gregorian",children:"Gregorian"}),o.jsx("option",{value:"hijri",children:"Hijri (Islamic)"}),o.jsx("option",{value:"panchang",children:"Panchang (Hindu)"})]})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Description (Optional)"}),o.jsx("textarea",{value:ja,onChange:ya=>ca(ya.target.value),className:"field",rows:3,placeholder:"Add notes or details..."})]}),o.jsxs("div",{className:"flex gap-2 pt-2",children:[i&&o.jsx("button",{type:"button",onClick:aa,className:"px-4 py-2 text-red-400 border border-red-400/40 rounded-lg hover:bg-red-500/10 transition-colors",children:"Delete"}),o.jsx("button",{type:"button",onClick:n,className:"soft-button flex-1",children:"Cancel"}),o.jsx("button",{type:"submit",className:"save-button flex-1",children:i?"Update":"Add Event"})]})]})]}),o.jsx(Cf,{isOpen:ia,imageSource:fa,onComplete:ma,onCancel:()=>{ha(!1),C("")},aspectRatio:1})]})}const Mh=(n,r)=>new Date(r,n.getMonth(),Math.min(n.getDate(),new Date(r,n.getMonth()+1,0).getDate()));function r6(n,r){const i=Mh(n,r.getFullYear());return ra(i)>=ra(r)?i:Mh(n,r.getFullYear()+1)}function s6(n,r){let i=(r.getFullYear()-n.getFullYear())*12+r.getMonth()-n.getMonth();const s=c=>{const d=n.getFullYear(),f=n.getMonth()+c;return new Date(d,f,Math.min(n.getDate(),new Date(d,f+1,0).getDate()))};return ra(s(i))>ra(r)&&i--,{years:Math.floor(i/12),months:i%12,days:ra(r)-ra(s(i))}}const hl=(n,r)=>`${n.toLocaleString("en-IN")} ${r}${n===1?"":"s"}`,u6=n=>n===0?"today":n===1?"tomorrow":`in ${hl(n,"day")}`;function o6(n,r){const i=Hn(n.date),s=ra(i)-ra(r),c=r6(i,r),d=ra(c)-ra(r),f=Mh(i,c.getFullYear()-1),g=1-d/Math.max(1,ra(c)-ra(f));if(n.kind==="up"&&s<=0){const{years:M,months:N,days:E}=s6(i,r),k=[M&&hl(M,"year"),N&&hl(N,"month"),(E||!M&&!N)&&hl(E,"day")].filter(Boolean).join(", "),[S,O]=M?[M,"year"]:N?[N,"month"]:[E,"day"];return{value:String(S),unit:S===1?O:`${O}s`,line:k,note:`${hl(-s,"day")} in all. Next anniversary ${u6(d)}`,part:g}}const m=n.yearly?d:s,v=(n.yearly?c:i).toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});if(m===0)return{value:"Today",unit:"",line:v,note:"",part:1};const A=Math.floor(Math.abs(m)/7),b=Math.abs(m)%7;return{value:Math.abs(m).toLocaleString("en-IN"),unit:`${Math.abs(m)===1?"day":"days"} ${m>0?"left":"ago"}`,line:v,note:A?`${hl(A,"week")}${b?` and ${hl(b,"day")}`:""}`:"",part:n.yearly?g:null}}const c6=["🎂","💍","🎓","💼","🏠","✈️","👶","🕌","🛕","⭐"];function Uf({today:n}){const{trackers:r}=Fe(),[i,s]=z.useState(null);return i?o.jsx(h6,{tracker:i==="new"?null:i,today:n,onClose:()=>s(null)},i==="new"?"new":i.id):o.jsxs("div",{className:"trackers",children:[r.length===0&&o.jsx("p",{className:"quiet",children:"Keep the dates that matter to you here: your age, an anniversary, or the days left until a trip."}),r.map(c=>{const d=o6(c,n);return o.jsxs("button",{type:"button",className:"tracker",onClick:()=>s(c),children:[o.jsxs("span",{className:"tracker-count",children:[o.jsx("b",{children:d.value}),o.jsx("small",{children:d.unit})]}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsxs("strong",{children:[c.emoji," ",c.title]}),o.jsx("span",{children:d.line}),d.note&&o.jsx("small",{children:d.note}),d.part!==null&&o.jsx("i",{className:"tracker-bar","aria-hidden":!0,children:o.jsx("i",{style:{width:`${Math.round(d.part*100)}%`}})})]})]},c.id)}),o.jsx("button",{type:"button",className:"main-button w-full",onClick:()=>s("new"),children:"Add a tracker"})]})}function h6({tracker:n,today:r,onClose:i}){const{saveTracker:s,deleteTracker:c}=Fe(),[d,f]=z.useState(n?.title??""),[g,m]=z.useState(n?.date??be(r)),[p,v]=z.useState(n?.kind??"up"),[A,b]=z.useState(n?.yearly??!1),[M,N]=z.useState(n?.emoji??""),E=p==="up"&&g>be(r),k=S=>{S.preventDefault(),!(!d.trim()||!g||E)&&(s({id:n?.id,title:d.trim(),date:g,kind:p,yearly:p==="down"&&A,emoji:M||void 0}),i())};return o.jsxs("form",{className:"tracker-form",onSubmit:k,children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h4",{children:n?"Change tracker":"New tracker"}),o.jsx("button",{type:"button",className:"round",onClick:i,"aria-label":"Close","data-back":!0,children:o.jsx(Ra,{name:"close",size:20})})]}),o.jsx(ge,{options:["up","down"],value:p,onChange:v,labels:{up:"Time since",down:"Days until"}}),o.jsxs("label",{children:[o.jsx("span",{className:"form-label",children:"Name"}),o.jsx("input",{className:"field",value:d,onChange:S=>f(S.target.value),placeholder:p==="up"?"My age":"Trip to Goa",required:!0,maxLength:60})]}),o.jsxs("label",{children:[o.jsx("span",{className:"form-label",children:p==="up"?"Date it began":"Date"}),o.jsx("input",{className:"field",type:"date",value:g,onChange:S=>m(S.target.value),required:!0})]}),E&&o.jsx("p",{className:"form-hint",children:"That date has not come yet. Choose “Days until” to count down to it."}),p==="down"&&o.jsx(ht,{checked:A,onChange:b,label:"Comes round every year",description:"Starts again after each one"}),o.jsx("div",{className:"emoji-row",role:"group","aria-label":"Icon",children:c6.map(S=>o.jsx("button",{type:"button","aria-pressed":M===S,onClick:()=>N(M===S?"":S),children:S},S))}),o.jsxs("div",{className:"flex gap-2",children:[n&&o.jsx("button",{type:"button",className:"plain-button",onClick:()=>{window.confirm(`Delete “${n.title}”?`)&&(c(n.id),i())},children:"Delete"}),o.jsx("button",{type:"submit",className:"main-button flex-1",disabled:E,children:"Save"})]})]})}const d6=[[0,"March equinox","Day and night are about equal"],[90,"June solstice","Longest day in the north"],[180,"September equinox","Day and night are about equal"],[270,"December solstice","Shortest day in the north"]];function f6(n,r,i){const s=i.userLocation,c=hu(n,s),d=hu(r,s),f=[],g=(m,p,v,A)=>f.push({date:of(m,s),name:p,family:"sky",regular:v,note:A??Ia(m,s)});for(const[m,p]of[[0,"sun"],[180,"moon"]])for(let v=ln(c,m);v<d;v=ln(v+20*864e5,m)){if(v<c)continue;g(v,p==="sun"?"New moon":"Full moon",!0);const A=vg(v,p,s);A&&g(A.at,`${p==="sun"?"Solar":"Lunar"} eclipse`,!1,A.seen?`${A.total?"Total":"Partial"}, visible from ${s.name}`:`Not visible from ${s.name}`)}for(const[m,p,v]of d6){const A=yg(c,m);A<d&&g(A,p,!1,`${v}, ${Ia(A,s)}`)}return f}function m6(n,r,i,s){const c=f6(n,r,s),d=s.enabledCalendars,f=["gregorian",...d.filter(g=>g!=="gregorian")];for(let g=n;ra(g)<ra(r);g=Aa(g,1)){const m=Xe(g,i,s);for(const p of m.events)c.push({date:g,name:p.title,family:"yours",color:p.color,event:p,regular:p.recurring==="weekly",note:[p.time&&Rt(p.time),p.description].filter(Boolean).join(", ")||void 0});for(const p of Ut(m,f,s))p.name==="New Year's Day"&&m.events.some(v=>v.title.startsWith("New Year"))||wr.has(p.name)&&m.panchang.repeated||c.push({date:g,name:p.name,family:p.calendar,regular:wr.has(p.name)});for(const p of Ug(g,s.userLocation))c.push({date:g,name:p,family:"gregorian",regular:!0});d.includes("hijri")&&(Ai(m,"hijri",s)&&![1,9,10,12].includes(m.hijri.month)&&c.push({date:g,name:`${m.hijri.monthName} begins`,family:"hijri",regular:!0}),m.hijri.day===13&&m.hijri.month!==9&&m.hijri.month!==12&&c.push({date:g,name:"White days (13–15)",family:"hijri",regular:!0}))}return c.sort((g,m)=>ra(g.date)-ra(m.date)||Number(g.regular)-Number(m.regular))}const eh=12,g6={none:"Once",weekly:"Every week",monthly:"Every month",yearly:"Every year"},O0={all:"All",yours:"Yours",hijri:"Islamic",panchang:"Hindu",gregorian:"General",sky:"Moon"},p6={all:"all",yours:"star",hijri:"crescent",panchang:"lamp",gregorian:"month",sky:"moon"},th=n=>n.color||(n.family==="yours"?"var(--gold-primary)":`var(--${n.family})`);function Rf(n){const{settings:r}=pe();return o.jsx(y6,{...n},r.primaryCalendar)}function y6({today:n,onDay:r,onAdd:i,onEdit:s,onHolidays:c,phone:d=!1}){const{settings:f}=pe(),{events:g}=Fe(),m=f.primaryCalendar,{language:p}=f[`${m}Settings`],[v,A]=z.useState("main"),[b,M]=z.useState(2);z.useEffect(()=>{if(b>=eh)return;const R=setTimeout(()=>M(b+1),30);return()=>clearTimeout(R)},[b]);const N=z.useMemo(()=>{const R=[Ln(n,m,f)];for(;R.length<eh;)R.push(Ln(Aa(R[R.length-1].last,1),m,f));return R},[n,m,f]),E=z.useCallback(R=>m6(N[R].first,Aa(N[R].last,1),g,f),[N,g,f]),k=R=>{const ta=ra(R)-ra(n);return ta<0?ta===-1?"Yesterday":`${-ta} days ago`:ta===0?"Today":ta===1?"Tomorrow":ta<60?`In ${ta} days`:`In ${Math.round(ta/30.4)} months`},S=R=>Dt(R,On(p)),O=R=>m==="gregorian"?o.jsxs(o.Fragment,{children:[o.jsx("b",{className:p,children:S(R.getDate())}),R.toLocaleDateString("en-US",{weekday:"short"})]}):o.jsxs(o.Fragment,{children:[o.jsx("b",{className:p,children:S(m==="hijri"?Pt(R,f).day:sn(R,f).tithi.number)}),R.toLocaleDateString("en-US",{day:"numeric",month:"short"})]}),w=R=>{if(R.family===m)return m==="gregorian"?null:R.date.toLocaleDateString("en-US",{weekday:"long"});if(R.family==="hijri"){const ba=Pt(R.date,f);return`${ba.day} ${ba.monthName} ${ba.year}`}if(R.family!=="panchang")return null;const ta=sn(R.date,f);return`${ta.masa.name} ${ta.tithi.paksha==="shukla"?"Shukla":"Krishna"} ${ta.tithi.name}`},W=["yours",...f.enabledCalendars.filter(R=>R!==m),...f.enabledCalendars.includes("gregorian")?[]:["gregorian"],"sky"],T=v==="all"||v==="main"||W.includes(v)?v:"main",H=["main","all",...W],_=R=>T==="all"?R.name!=="Purnima"&&R.name!=="Amavasya":T==="main"?R.family===m||R.family==="yours"||m==="gregorian"&&R.family==="sky"&&!R.regular:R.family===T,q=z.useMemo(()=>Array.from({length:b},(R,ta)=>ta).map(E),[b,E]).map((R,ta)=>({span:N[ta],list:R.filter(_)})),ea=q.flatMap(R=>R.list).find(R=>!R.regular&&ra(R.date)>=ra(n));return o.jsxs("div",{className:"events",children:[o.jsxs("div",{className:"page-head",children:[o.jsx("h2",{children:"Events"}),o.jsx("button",{type:"button",className:"main-button",onClick:i,children:"Add event"}),d&&o.jsx(xr,{})]}),o.jsx("div",{className:"family-picker",role:"radiogroup","aria-label":"Show",style:{"--of":H.length,"--at":H.indexOf(T)},children:H.map(R=>{const ta=R==="main"?m:R;return o.jsxs("button",{type:"button",role:"radio","aria-checked":T===R,"aria-label":R==="all"?"All events":ta==="sky"?"Moon and sky":O0[ta],className:ta,onClick:()=>A(R),children:[o.jsx(Ra,{name:p6[ta],size:22}),o.jsx("span",{children:O0[ta]})]},R)})}),ea&&o.jsxs("button",{type:"button",className:"next-up",style:{"--own":th(ea)},onClick:()=>r(ea.date),children:[o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("small",{children:"Next up"}),o.jsxs("strong",{children:[ea.event?.emoji," ",ea.name]}),o.jsxs("span",{children:[ea.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),ea.event?.time&&` at ${Rt(ea.event.time)}`]})]}),o.jsxs("span",{className:"next-moon",children:[o.jsx(G0,{date:ea.date,settings:f,size:60}),o.jsx("b",{children:k(ea.date)})]})]}),q.map(({span:R,list:ta})=>{const ba=ta.filter(ca=>!ca.regular),ja=ta.filter(ca=>ca.regular);return ta.length?o.jsxs("section",{children:[o.jsx(v6,{span:R,settings:f}),ba.length>0&&o.jsx("div",{className:"settings-list",children:ba.map(ca=>{const G=[ca.note,w(ca)].filter(Boolean).join(" · ");return o.jsxs("button",{type:"button",className:`occasion ${ra(ca.date)<ra(n)?"past":""}`,style:{"--own":th(ca)},onClick:()=>r(ca.date),children:[o.jsx("span",{className:"date-block",children:O(ca.date)}),o.jsx(G0,{date:ca.date,settings:f,size:26}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsxs("span",{children:[ca.event?.emoji," ",ca.name]}),G&&o.jsx("small",{children:G})]}),o.jsx("small",{className:"away",children:k(ca.date)})]},`${be(ca.date)}${ca.family}${ca.event?.id??ca.name}`)})}),ja.length>0&&o.jsxs("div",{className:"lesser-days",children:[ba.length>0&&o.jsx("h4",{children:"Also this month"}),o.jsx("ul",{children:ja.map(ca=>{const G=ra(ca.date)-ra(n);return o.jsx("li",{children:o.jsxs("button",{type:"button",className:G<0?"past":"",style:{"--own":th(ca)},onClick:()=>r(ca.date),children:[o.jsx("b",{children:ca.date.toLocaleDateString("en-US",{day:"numeric",month:m==="gregorian"?void 0:"short"})}),o.jsxs("span",{children:[ca.name.replace("–","⁠–⁠"),G===0&&o.jsx("em",{children:"Today"})]})]})},`${be(ca.date)}${ca.event?.id??ca.name}`)})})]})]},R.first.getTime()):null}),T==="yours"&&b>=eh&&!ea&&o.jsx("p",{className:"quiet p-1",children:"Nothing of yours in the next 12 months."}),o.jsxs("p",{className:"quiet px-1 mt-4",children:["Islamic dates are calculated for ",f.userLocation.name,"; your local announcement decides. Festival dates can differ by a day between regions."]}),o.jsxs("section",{children:[o.jsx("h3",{children:"My trackers"}),o.jsx("div",{className:"settings-card",children:o.jsx(Uf,{today:n})})]}),o.jsxs("section",{children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h3",{children:"All your events"}),o.jsx("button",{type:"button",className:"add-event",onClick:c,children:"My holidays"})]}),g.length===0?o.jsx("p",{className:"quiet px-1",children:"You have not added any yet"}):o.jsx("div",{className:"settings-list",children:[...g].sort((R,ta)=>R.date.localeCompare(ta.date)).map(R=>o.jsxs("button",{type:"button",onClick:()=>s(R),children:[o.jsx("i",{className:"mark",style:{background:R.color||"var(--gold-primary)"}}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsxs("span",{children:[R.emoji," ",R.title]}),o.jsxs("small",{children:[R.holiday&&"Holiday. ",g6[R.recurring],", from ",Hn(R.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})]})]}),o.jsx("small",{children:"Edit"})]},R.id))})]})]})}const G0=z.memo(function({date:r,settings:i,size:s}){const c=Yn(r,i.userLocation);return o.jsx("span",{title:`${c.name}, ${c.illumination}% lit`,children:o.jsx(Mt,{phase:c.phase,angle:c.angle,style:i.moonIconStyle,size:s,south:i.userLocation.latitude<0})})});function v6({span:n,settings:r}){const i=r.primaryCalendar,{language:s}=r[`${i}Settings`],c=Qn(n,i,s,"full",r),d=f=>f.toLocaleDateString("en-US",{day:"numeric",month:"short"});return o.jsxs("h3",{children:[o.jsx("b",{className:s,children:c.months})," ",o.jsx("span",{className:s,children:c.year}),i!=="gregorian"&&o.jsxs("small",{children:[d(n.first)," to ",d(n.last)]})]})}const su=36e5,yr=24*su,nh=n=>Math.sin(n*Math.PI/180),A6=Array.from({length:46},(n,r)=>({x:(r*61.8+7)%100,y:(r*37.7+11)%83,r:r%7===0?2:r%3===0?1.5:1})),b6=()=>{const n=new Date;return n.getHours()+n.getMinutes()/60};function Sh({date:n,settings:r,short:i=!1,arc:s,legend:c=!0,corner:d}){const f=s??(i?60:108),g=f<70?26:40,m=r.userLocation,p=r.primaryCalendar,[v,A]=z.useState(null),b=z.useRef(null),{sun:M,moonUp:N,sunPath:E,moonPath:k,top:S}=z.useMemo(()=>{const F=vi(n,m),oa=Array.from({length:97},(Ba,Pa)=>F.start+Pa*yr/96),La=oa.map(Ba=>nh(Sr(Ba,m))),X=oa.map(Ba=>nh(Rn(Ba,m))),va=Math.max(.2,...La,...X),Ta=Ba=>Ba.map((Pa,Wa)=>`${Wa?"L":"M"}${(Wa/96*100).toFixed(2)} ${((1-Pa/va)*f).toFixed(1)}`).join("");return{sun:F,moonUp:Br(F.start,m),sunPath:Ta(La),moonPath:Ta(X),top:va}},[n,m,f]),O=Xe(n,[],r),w=z.useMemo(()=>Xe(Aa(n,1),[],r),[n,r]),W=z.useMemo(()=>Su(M.start,M.start+yr),[M]),T=M.sunset??M.start+yr,H=v??b6(),_=M.start+H*su,I=H/24*100,q=Sr(_,m),ea=Rn(_,m),R=F=>(1-nh(F)/S)*f,[ta,ba]=kf(q),ja=Math.min(1,Math.max(0,(-q-3)/11)),ca=zr(_),G=F=>{const{language:oa}=r[`${F}Settings`];if(F==="panchang"&&r.panchangAdjustment===0){const X=W.find(Ta=>_>=Ta.from&&_<Ta.to)??W[0],va=X.name===w.panchang.tithi.name&&X.paksha===w.panchang.tithi.paksha?w:O;return{number:Dt(X.number,On(oa)),month:`${rn(X.paksha,oa)} ${jt(va,F,oa)}`}}const La=F==="hijri"&&_>=T?w:O;return{number:mt(La,F,oa),month:`${F==="panchang"?`${rn(La.panchang.tithi.paksha,oa)} `:""}${jt(La,F,oa)}`}},$=[p,...r.enabledCalendars.filter(F=>F!==p)],ia=r[`${p}Settings`].language,ha=[{name:"Sunrise",kind:"sun up",ms:M.sunrise},{name:"Sunset",kind:"sun down",ms:M.sunset},{name:"Moonrise",kind:"moon up",ms:N.rise},{name:"Moonset",kind:"moon down",ms:N.set}].sort((F,oa)=>(F.ms??1/0)-(oa.ms??1/0)),fa=[...M.sunset&&r.enabledCalendars.includes("hijri")?[{ms:M.sunset,calendar:"hijri",text:`${mt(w,"hijri",r.hijriSettings.language)} ${jt(w,"hijri",r.hijriSettings.language)}`,language:r.hijriSettings.language}]:[],...r.enabledCalendars.includes("panchang")&&r.panchangAdjustment===0?W.slice(1).filter(F=>F.from<M.start+yr).map(F=>({ms:F.from,calendar:"panchang",language:r.panchangSettings.language,text:`${rn(F.paksha,r.panchangSettings.language)} ${Dt(F.number,On(r.panchangSettings.language))}`})):[]].sort((F,oa)=>F.ms-oa.ms),C=[...ha.flatMap(F=>F.ms===null?[]:[F.ms]),...fa.map(F=>F.ms)],Q=F=>(F-M.start)/yr*100,aa=z.useRef(null),[na,ma]=z.useState(!1),ua=F=>{const oa=Math.min(23.916666666666668,Math.max(0,Math.round(F*12)/12));C.some(La=>{const X=(La-M.start)/su;return X>H!=X>oa})&&Q5(),A(oa)},xa=()=>b.current.getBoundingClientRect(),ya=F=>{aa.current=F.target.closest("button")||F.button?null:{x:F.clientX,y:F.clientY,hour:H,moved:!1}},Ma=F=>{const oa=aa.current;if(oa){if(!oa.moved){if(Math.abs(F.clientX-oa.x)<5)return;oa.moved=!0,ma(!0),F.currentTarget.setPointerCapture(F.pointerId)}ua(oa.hour+(F.clientX-oa.x)/xa().width*24)}},le=F=>{const oa=aa.current,La=xa();oa&&!oa.moved&&F.type==="pointerup"&&F.clientY>La.top-12&&Math.abs(F.clientY-oa.y)<8&&ua((F.clientX-La.left)/La.width*24),aa.current=null,ma(!1)},He=F=>{const oa={ArrowLeft:-.25,ArrowRight:.25,PageDown:-1,PageUp:1}[F.key];oa&&(F.preventDefault(),ua(H+oa))},Le=ra(n)===ra(new Date);return o.jsxs("div",{className:`sky ${s===void 0?"":"trim"} ${na?"dragging":""}`,onTouchStart:F=>F.stopPropagation(),onTouchEnd:F=>F.stopPropagation(),onPointerDown:ya,onPointerMove:Ma,onPointerUp:le,onPointerCancel:le,children:[o.jsxs("div",{className:"sky-air",style:{"--high":ta,"--low":ba},children:[o.jsx("div",{className:"sky-stars","aria-hidden":!0,style:{opacity:ja},children:A6.map((F,oa)=>o.jsx("i",{style:{left:`${F.x}%`,top:`${F.y}%`,width:F.r,height:F.r}},oa))}),o.jsxs("div",{className:"sky-date","aria-live":"polite",children:[o.jsx("span",{className:`sky-day ${ia}`,children:G(p).number}),o.jsxs("div",{className:"sky-reads",children:[o.jsx("strong",{children:n.toLocaleDateString("en-US",{weekday:"long"})}),$.map((F,oa)=>{const La=G(F),{language:X}=r[`${F}Settings`];return o.jsxs("span",{className:X,children:[oa>0&&`${La.number} `,La.month,oa===0&&` ${F==="gregorian"?n.getFullYear():""}`]},F)})]}),o.jsxs("div",{className:"sky-when",children:[o.jsx("b",{children:Ia(_,m)}),o.jsx("span",{children:ci[Ah(q)].name}),o.jsx("span",{children:ea>-.6?"Moon is up":"Moon is down"}),v!==null?o.jsx("button",{type:"button",onClick:()=>A(null),children:Le?"Back to now":"Reset"}):o.jsx("small",{children:"Drag to change"})]}),d]}),o.jsxs("div",{ref:b,className:"sky-arc",style:{height:f},role:"slider",tabIndex:0,"aria-label":"Time of day","aria-valuemin":0,"aria-valuemax":24,"aria-valuenow":Math.round(H*4)/4,"aria-valuetext":`${Ia(_,m)}, ${ci[Ah(q)].name}. ${$.map(F=>`${ml[F]} ${G(F).number} ${G(F).month}`).join(", ")}`,onKeyDown:He,children:[o.jsxs("svg",{viewBox:`0 0 100 ${f}`,preserveAspectRatio:"none","aria-hidden":!0,children:[o.jsx("path",{d:k,className:"moon-path"}),o.jsx("path",{d:E})]}),ha.map(F=>F.ms!==null&&o.jsx("i",{className:`sky-cross ${F.kind}`,style:{left:`${Q(F.ms)}%`}},F.name)),o.jsx("i",{className:"sky-now",style:{left:`${I}%`}}),o.jsx("span",{className:"sky-moon",style:{left:`${I}%`,top:R(ea),opacity:.55+ja*.45},children:o.jsx(Mt,{phase:ca.phase,angle:ca.angle,style:r.moonIconStyle==="emoji"?"emoji":"realistic",size:g,south:m.latitude<0})}),o.jsx("span",{className:"sky-sun",style:{width:g*.85,height:g*.85,left:`${I}%`,top:R(q),background:q<7?"#ffd08a":"#fff6da"}})]})]}),o.jsxs("i",{className:"sky-grip","aria-hidden":!0,style:{left:`clamp(20px, ${I}%, calc(100% - 20px))`},children:[o.jsx(Ra,{name:"back",size:12}),o.jsx(Ra,{name:"next",size:12})]}),c?o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"sky-times",children:ha.map(F=>o.jsxs("button",{type:"button",className:F.kind,disabled:F.ms===null,"aria-pressed":F.ms!==null&&Math.abs(_-F.ms)<9e4,onClick:()=>F.ms!==null&&A((F.ms-M.start)/su),children:[o.jsx(j6,{kind:F.kind}),o.jsx("small",{children:F.name}),o.jsx("b",{children:F.ms===null?"None today":Ia(F.ms,m)})]},F.name))}),fa.length>0&&o.jsx("p",{className:"sky-turns",children:fa.map(F=>o.jsxs("span",{className:F.calendar,children:[o.jsx("b",{className:F.language,children:F.text})," from ",Ia(F.ms,m)]},F.ms))})]}):o.jsx("div",{className:"sky-foot"})]})}function j6({kind:n}){return o.jsxs("svg",{width:"22",height:"16",viewBox:"0 0 22 16","aria-hidden":!0,children:[o.jsx("path",{className:"body",d:n.startsWith("sun")?"M3 13.500a5.500 5.500 0 0111 0z":"M10.500 3.700a6.300 6.300 0 00.900 9.800H4.200A6 6 0 0110.500 3.700z"}),o.jsx("path",{className:"edge",d:`M1 14.500h20M18 ${n.endsWith("up")?"10V3m-2.500 2.500L18 3l2.500 2.500":"3v7m-2.500-2.500L18 10l2.500-2.500"}`})]})}function M6(){const n=Ef(),[r,i]=z.useState("none");if(!n)return o.jsx("div",{className:"settings-card",children:o.jsx("p",{className:"form-hint",children:"Alerts work in the Android app. Here you can still set them, and they stay with your events."})});const s=[{key:"notify",ok:n.notify,name:"Notifications",off:"Off, so no event can alert you"},{key:"exact",ok:n.exact,name:"On the exact minute",off:"Off, so alerts can come some minutes late"},{key:"full",ok:n.full,name:"Alarms fill the locked screen",off:"Off, so an alarm rings with a small banner only"}],c=d=>{if(!n.notify){pu("notify");return}V5(JSON.stringify({id:d?"try-alarm":"try-notice",at:"",title:d?"This is an alarm":"This is a notification",text:"Your events will look like this",note:"",emoji:"",date:"",ring:d})),i(d?"alarm":"notice")};return o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"settings-card",children:[o.jsx("p",{className:"form-hint",children:"Set alerts on each event, when you add or edit it. An event without a time alerts you at 9:00 AM."}),o.jsx("ul",{className:"allow-list",children:s.map(d=>o.jsxs("li",{children:[o.jsxs("span",{children:[o.jsx("b",{children:d.name}),o.jsx("small",{children:d.ok?"Allowed":d.off})]}),!d.ok&&o.jsx("button",{type:"button",className:"soft-button",onClick:()=>pu(d.key),children:"Allow"})]},d.key))})]}),o.jsxs("div",{className:"settings-card",children:[o.jsx("p",{className:"form-label",children:"Try one"}),o.jsxs("div",{className:"try-alerts",children:[o.jsx("button",{type:"button",className:"soft-button",onClick:()=>c(!1),children:"Notification"}),o.jsx("button",{type:"button",className:"soft-button",onClick:()=>c(!0),children:"Alarm"})]}),r!=="none"&&o.jsx("p",{className:"form-hint",role:"status",children:r==="alarm"?"Lock your phone now. It rings in 5 seconds.":"It arrives in 5 seconds."})]})]})}const H0=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],L0="(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?",S6=[[/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/,n=>[+n[1],+n[2],+n[3]]],[/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})\b/,n=>[n[3].length===2?2e3+ +n[3]:+n[3],+n[2],+n[1]]],[new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s,-]+${L0}(?:[\\s,-]+(\\d{4}))?`,"i"),n=>[n[3]?+n[3]:null,H0.indexOf(n[2].toLowerCase())+1,+n[1]]],[new RegExp(`\\b${L0}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:[\\s,-]+(\\d{4}))?`,"i"),n=>[n[3]?+n[3]:null,H0.indexOf(n[1].toLowerCase())+1,+n[2]]]],w6=/\(?\b(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?\b\.?\)?/gi;function k6(n,r){const i=[],s=[];for(const c of n.split(`
`)){const d=c.replace(/^\s*\d{1,3}(?:[.)]\s+|\t+)/,"").trim();if(!d)continue;const f=S6.map(([b,M])=>{const N=d.match(b);return N&&{text:N[0],date:M(N)}}).find(Boolean),g=f?d.replace(f.text," ").replace(w6," ").replace(/[\s,:;|–—-]+/g,b=>/[-–—]/.test(b)&&!/\s/.test(b)?b:" ").trim().replace(/^[-–—*•\s]+|[-–—\s]+$/g,""):"",[m,p,v]=f?f.date:[null,0,0],A=new Date(m??r,p-1,v);if(!g||A.getMonth()!==p-1||A.getDate()!==v){s.push(c.trim());continue}i.push({title:g,date:`${A.getFullYear()}-${String(p).padStart(2,"0")}-${String(v).padStart(2,"0")}`})}return{found:i,missed:s}}function x6(){const{events:n,addEvents:r,deleteEvent:i}=Fe(),s=new Date,[c,d]=z.useState(""),[f,g]=z.useState(be(s)),[m,p]=z.useState(!1),[v,A]=z.useState(""),[b,M]=z.useState(s.getMonth()>9?s.getFullYear()+1:s.getFullYear()),[N,E]=z.useState(""),k=n.filter(T=>T.holiday).sort((T,H)=>T.date.localeCompare(H.date)),{found:S,missed:O}=k6(v,b),w=T=>{const H=new Set(k.map(I=>`${I.date}|${I.title.toLowerCase()}`)),_=T.filter(I=>{const q=`${I.date}|${I.title.toLowerCase()}`;return!H.has(q)&&!!H.add(q)});r(_.map(I=>({...I,holiday:!0,color:"#d9545c",recurring:m?"yearly":"none",calendarType:"gregorian"}))),E(`${_.length} added${_.length<T.length?`, ${T.length-_.length} already there`:""}`)},W=T=>{T.preventDefault(),!(!c.trim()||!f)&&(w([{title:c.trim(),date:f}]),d(""))};return o.jsxs(o.Fragment,{children:[o.jsxs("form",{className:"settings-card holiday-form",onSubmit:W,children:[o.jsx("p",{className:"form-label",children:"Add one holiday"}),o.jsx("input",{className:"field",value:c,onChange:T=>d(T.target.value),placeholder:"Goa Liberation Day","aria-label":"Name of the holiday",maxLength:80}),o.jsx("input",{className:"field",type:"date",value:f,onChange:T=>g(T.target.value),"aria-label":"Date of the holiday"}),o.jsx(ht,{checked:m,onChange:p,label:"Same date every year",description:"Leave off for Eid, Diwali and others that move"}),o.jsx("button",{type:"submit",className:"main-button",disabled:!c.trim()||!f,children:"Add holiday"})]}),o.jsxs("div",{className:"settings-card holiday-form",children:[o.jsx("p",{className:"form-label",children:"Paste a whole list"}),o.jsx("p",{className:"form-hint",children:"One holiday to a line, with its date, such as “26 Jan Republic Day” or “19/12/2027 Goa Liberation Day”."}),o.jsx("textarea",{className:"field",rows:5,value:v,onChange:T=>{A(T.target.value),E("")},"aria-label":"List of holidays",placeholder:`26 Jan Republic Day
19 Dec Goa Liberation Day`}),o.jsxs("label",{className:"flex items-center gap-3",children:[o.jsx("span",{className:"form-hint flex-1",children:"Year, for lines that leave it out"}),o.jsx("input",{className:"field !w-24",type:"number",value:b,min:1900,max:2200,onChange:T=>M(Number(T.target.value))})]}),S.length>0&&o.jsx("ul",{className:"holiday-found",children:S.map((T,H)=>o.jsxs("li",{children:[o.jsx("b",{children:Hn(T.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})})," ",T.title]},H))}),O.length>0&&o.jsxs("p",{className:"form-hint",children:["No date and name found in: ",O.join("; ")]}),o.jsx("button",{type:"button",className:"main-button",disabled:!S.length,onClick:()=>{w(S),A("")},children:S.length?`Add ${S.length} holiday${S.length===1?"":"s"}`:"Add holidays"}),N&&o.jsx("p",{className:"form-hint",role:"status",children:N})]}),k.length>0&&o.jsx("div",{className:"settings-list",children:k.map(T=>o.jsxs("div",{className:"holiday-row",children:[o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("b",{children:T.title}),o.jsxs("small",{children:[Hn(T.date).toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),T.recurring==="yearly"&&", every year"]})]}),o.jsx("button",{type:"button",className:"round","aria-label":`Remove ${T.title}`,onClick:()=>{window.confirm(`Remove ${T.title}?`)&&i(T.id)},children:o.jsx(Ra,{name:"close",size:18})})]},T.id))})]})}const lh={gregorian:{title:"Gregorian",icon:"month"},hijri:{title:"Hijri",icon:"month"},panchang:{title:"Panchang",icon:"month"},look:{title:"Look of the month",icon:"look"},picture:{title:"Picture above the month",icon:"picture"},place:{title:"Location",icon:"place"},holidays:{title:"My holidays",icon:"events"},alerts:{title:"Event alerts",icon:"bell"},save:{title:"Print or save",icon:"save"}};function hi(n,r,i){const s=new Path2D;return s.arc(n,r,i,0,Math.PI*2),s}function N6(n,r){const i=new Path2D;return i.roundRect(n.x,n.y,n.w,n.h,r),i}const wa=1200,C6="'Schibsted Grotesk', 'Noto Color Emoji', sans-serif",T6="'Print Serif', Georgia, serif",bt=(n,r,i=600,s=!1)=>n==="urdu"?`${i>=600?700:400} ${r*.86}px 'Noto Nastaliq Urdu', serif`:n==="arabic"?`${i>=600?700:400} ${r}px 'Noto Sans Arabic', sans-serif`:n==="hindi"?`400 ${r}px 'Tiro Devanagari Hindi', 'Noto Serif Devanagari', serif`:s?`400 ${r}px ${T6}`:`${i} ${r}px ${C6}`;function Fa(n,r,i,s,{size:c,color:d,language:f="english",weight:g=600,serif:m=!1,align:p="center",max:v=1/0}){n.font=bt(f,c,g,m),n.direction=f==="urdu"||f==="arabic"?"rtl":"ltr",n.textAlign=p,n.fillStyle=d;const A=n.measureText(r).width,b=Math.min(1,v/A);b<1&&(n.font=bt(f,c*b,g,m)),n.textBaseline="alphabetic";const M=n.measureText(f==="urdu"||f==="hindi"?r:"H0");return n.fillText(r,i,s+(M.actualBoundingBoxAscent-M.actualBoundingBoxDescent)/2),A*b}function B6(n,r,i,s){const c=[];for(const f of r.split(/\s+/)){const g=c[c.length-1];g!==void 0&&n.measureText(`${g} ${f}`).width<=i?c[c.length-1]=`${g} ${f}`:c.push(f)}const d=(f,g)=>{let m=f;for(;m.length>1&&n.measureText(m+(g||m!==f?"…":"")).width>i;)m=m.slice(0,-1);return m+(g||m!==f?"…":"")};return c.slice(0,s).map((f,g)=>d(f,g===s-1&&c.length>s))}const z6=(n,r,i,s)=>{const c=Math.max(s.w/r.image.width,s.h/r.image.height)*r.zoom,d=r.image.width*c,f=r.image.height*c;n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(i,s.x-(d-s.w)*r.x,s.y-(f-s.h)*r.y,d,f)};function yu(n,r,i,s,c=r.photo){n.save(),s?n.clip(s):(n.beginPath(),n.rect(i.x,i.y,i.w,i.h),n.clip()),z6(n,c,c.image,i),n.restore()}function zt(n,r,i,s="rgb(0 0 0 / 0.45)"){const c=n.getTransform().a;n.shadowBlur=r*c,n.shadowOffsetY=i*c,n.shadowColor=s}function Of(n,r,i,s,c,d){const f=(d%360+360)%360,g=f<180,m=Math.abs(Math.cos(f*Math.PI/180))*c,p=f<90||f>270;n.save(),n.translate(i,s),r.month.south&&n.rotate(Math.PI),n.fillStyle="#10151f",n.fill(hi(0,0,c)),n.save(),n.clip(hi(0,0,c)),n.globalAlpha=.25,n.drawImage(r.moonFace,-c*1.04,-c*1.04,c*2.08,c*2.08),n.restore(),g||n.scale(-1,1);const v=new Path2D(`M0 ${-c}A${c} ${c} 0 0 1 0 ${c}A${m} ${c} 0 0 ${p?0:1} 0 ${-c}Z`);n.clip(v),g||n.scale(-1,1),n.drawImage(r.moonFace,-c*1.04,-c*1.04,c*2.08,c*2.08),n.restore()}const D6=(n,r)=>n.holiday?r.holiday:n.weekday===0?r.sunday:n.weekday===6?r.saturday:r.ink;function Gf(n,r,i,s){const{month:c}=r,d=54,f=i.w/7,g=(i.h-d)/c.rows;if(s.band&&(n.fillStyle=s.band,s.slant?(n.beginPath(),n.moveTo(i.x-10,i.y-4),n.lineTo(i.x+i.w+2,i.y-4),n.lineTo(i.x+i.w+26,i.y+d-4),n.lineTo(i.x-10,i.y+d-4),n.closePath(),n.fill()):n.fill(N6({x:i.x,y:i.y,w:i.w,h:d-8},8))),c.weekdays.forEach((m,p)=>Fa(n,s.upper===!1?m.name:m.name.toUpperCase(),i.x+f*(p+.5),i.y+d/2-4,{size:27,weight:700,color:(m.day===0?s.rest:void 0)??s.names??(m.day===0?s.sunday:m.day===6?s.saturday:s.ink)})),s.rule){n.strokeStyle=s.rule,n.lineWidth=1.5,n.beginPath();for(let m=0;m<=c.rows;m++)n.moveTo(i.x,i.y+d+m*g),n.lineTo(i.x+i.w,i.y+d+m*g);if(s.corner)for(let m=0;m<=7;m++)n.moveTo(i.x+m*f,i.y+d),n.lineTo(i.x+m*f,i.y+i.h);n.stroke()}c.days.forEach((m,p)=>{const v={x:i.x+p%7*f,y:i.y+d+Math.floor(p/7)*g,w:f,h:g};if(n.save(),!m.inside){if(!s.corner&&!r.showMoon){n.restore();return}n.globalAlpha=.3}E6(n,r,m.inside?m:{...m,marks:[],holiday:!1},v,s),n.restore()})}function E6(n,r,i,s,c){const d=D6(i,c),f=i.marks.slice(0,c.corner?3:2),g=i.marks.find(R=>R.icon||R.image),m=f.length>0,p=s.h,v=Math.min(c.corner?58:74,p*(m||i.others.length?.44:.52)),A=s.x+s.w/2,b=s.y+(c.corner?v*.62+10:m?p*.27:i.others.length?p*.36:p*.48);n.font=bt(i.language,v,700,c.serif);const M=s.w-n.measureText(i.number).width-(c.corner?34:14),N=(g?v*.8+8:0)+(r.showMoon?v*.62+8:0),E=Math.min(1,M/Math.max(N,1)),k=v*.8*E,S=v*.31*E,O=N*E,w=c.corner?s.x+16:A-O/2,W=Fa(n,i.number,w,b,{size:v,color:d,language:i.language,weight:700,serif:c.serif,align:c.corner?"left":"center"});let T=(c.corner?w+W:w+W/2)+8;if(c.corner&&(T=s.x+s.w-12-O+8),g){const R=g.image&&r.pictures.get(g.image);R?(n.save(),n.clip(hi(T+k/2,b,k/2)),n.drawImage(R,T,b-k/2,k,k),n.restore()):g.icon&&(n.font=`${k*.86}px 'Noto Color Emoji', sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="#000",n.direction="ltr",n.fillText(g.icon,T+k/2,b+k*.05)),T+=k+8}r.showMoon&&Of(n,r,T+S,b,S,i.angle);let H=b+v*.5+7;if(i.others.length){const R=Math.min(30,p*.19),ta=Math.min(52,s.w*.3),ba=c.corner?s.x+16+R*.5:A-(i.others.length-1)*ta/2;i.others.forEach((ja,ca)=>Fa(n,ja.text,ba+ca*ta,H+R*.45,{size:R,color:c[ja.calendar],language:ja.language,weight:700})),H+=R+8}if(!m)return;const _=Math.min(21,p*.135),I=s.y+p-H-3,q=Math.max(1,Math.floor(I/(_*1.12)));n.font=bt("english",_,600);const ea=f.length>1?Math.max(1,Math.floor(q/f.length)):Math.min(q,3);f.slice(0,q).forEach(R=>{for(const ta of B6(n,R.name,s.w-(c.corner?24:10),ea))Fa(n,ta,c.corner?s.x+14:A,H+_*.5,{size:_,color:R.kind==="holiday"?c.holiday:R.kind==="event"?c.event:c.quiet,align:c.corner?"left":"center"}),H+=_*1.12,n.font=bt("english",_,600)})}function Hf(n,r,i,s,c,d=27,f="center",g=1/0){if(!r.spans.length)return;const m=40,p=r.spans.map(b=>(n.font=bt(b.language,d),n.measureText(b.text).width)),v=p.reduce((b,M)=>b+M,0)+m*(p.length-1);if(v>g){r.spans.forEach((b,M)=>Fa(n,b.text,f==="left"?i+p[M]/2:i-p[M]/2,s+(M-(r.spans.length-1)/2)*d*1.7,{size:d,color:c[b.calendar],language:b.language}));return}let A=f==="center"?i-v/2:f==="left"?i:i-v;r.spans.forEach((b,M)=>{Fa(n,b.text,A+p[M]/2,s,{size:d,color:c[b.calendar],language:b.language}),A+=p[M]+m})}const jr=[{name:"White",paper:"#ffffff",dark:!1},{name:"Cream",paper:"#fbf6ea",dark:!1},{name:"Night",paper:"#12161f",dark:!0}],K6={hijri:"#0b6b4f",panchang:"#7a3a9a",gregorian:"#1b5aa0",event:"#1f3f73",holiday:"#c21f2c",saturday:"#1a1a1a",sunday:"#c21f2c",ink:"#1a1a1a",quiet:"#555555"},P6={hijri:"#7fd8b4",panchang:"#dcb0f2",gregorian:"#a9cdf5",event:"#ffe0a3",holiday:"#ff9c94",saturday:"#ffffff",sunday:"#ff9c94",ink:"#ffffff",quiet:"#c5cede"},yi=n=>n.dark?P6:K6,Tt=(n,r,i)=>`#${[1,3,5].map(s=>Math.round(parseInt(n.slice(s,s+2),16)*(1-i)+parseInt(r.slice(s,s+2),16)*i).toString(16).padStart(2,"0")).join("")}`,U6=(n,r)=>r.dark?Tt(n.photo.accent,"#ffffff",.55):n.photo.accent,xe=n=>{const r=Math.sin(n*127.1)*43758.5453;return r-Math.floor(r)},di=n=>{const r=Math.floor(n),i=n-r,s=i*i*(3-2*i);return xe(r)*(1-s)+xe(r+1)*s},uu=n=>di(n)*.55+di(n*2.7+40)*.28+di(n*7.1+90)*.17,At=wa+40;function Ct(n,r,i=12){const s=new Path2D;s.moveTo(-40,r);for(let c=-40;c<=At;c+=i)s.lineTo(c,n(c));return s.lineTo(At,n(At)),s.lineTo(At,r),s.closePath(),s}const Un=n=>n.month.title,wh=n=>n.month.title.toUpperCase(),ot=(n,r,i)=>yu(n,r,{x:-40,y:-40,w:wa+80,h:i+40}),Nt=(n,r,i,s=88)=>{n.save(),zt(n,22,3,"rgb(0 0 0 / 0.55)"),Fa(n,r.month.year,wa-56,i,{size:s,color:"#ffffff",language:r.month.language,weight:700,align:"right",max:340}),n.restore()},Bt=(n,r,i,s,c="center",d=0)=>Hf(n,r.month,c==="center"?wa/2:c==="left"?60:wa-60,s,yi(i),28,c,d?wa-160-d:1/0),ct=(n,r)=>n+Math.round(Math.min(1,Math.max(0,r))*255).toString(16).padStart(2,"0"),ih=(n,r,i,s,c)=>(Fa(n,Un(r),600,s+98,{size:124,color:Tt(c,i.dark?"#ffffff":"#141414",.2),language:r.month.language,serif:!0,max:1e3}),Bt(n,r,i,s+208),s+231),rh=(n,r,i,s,c)=>{const d=Fa(n,Un(r),60,s+102,{size:116,color:c,language:r.month.language,weight:700,align:"left",max:760});return Bt(n,r,i,s+112,"right",d),s+176},Q0=(n,r,i,s)=>Ct(c=>n(c)+(uu(c/95+r)-.5)*i+(xe(Math.round(c/3)+r*9)-.5)*7,s,3);function sh(n,r,i,s,c,d){const f=r.height+80;n.save(),zt(n,30,-8,"rgb(0 0 0 / 0.5)"),n.fillStyle=i.dark?"#5b6270":"#ffffff",n.fill(Q0(g=>s(g)-24,d,74,f)),n.restore(),n.save(),zt(n,5,-2,"rgb(0 0 0 / 0.28)"),n.fillStyle=c,n.fill(Q0(s,d+.35,70,f)),n.restore()}const Lf=[{id:"straight",name:"Clean edge",at:.56,draw(n,r,i,s,c){return ot(n,r,s),Nt(n,r,s-72,96),Fa(n,wh(r),600,s+82,{size:100,color:i.dark?"#fff":Tt(c,"#1a1a1a",.55),language:r.month.language,weight:500,max:1e3}),Bt(n,r,i,s+158),s+184}},{id:"mist",name:"Mist",at:.58,draw(n,r,i,s,c){ot(n,r,s+30);const d=n.createLinearGradient(0,s-420,0,s+10);for(let f=0;f<=12;f++){const g=f/12,m=g*g*(3-2*g);d.addColorStop(g,i.paper+Math.round(m*255).toString(16).padStart(2,"0"))}return n.fillStyle=d,n.fillRect(-40,s-420,wa+80,462),Fa(n,Un(r),600,s-62,{size:188,color:i.dark?"#fff":Tt(c,"#141414",.35),language:r.month.language,serif:!0,max:1060}),Fa(n,r.month.year,600,s+72,{size:56,color:c,language:r.month.language,weight:500}),Bt(n,r,i,s+134),s+158}},{id:"waves",name:"Waves",at:.56,draw(n,r,i,s,c){ot(n,r,s+60);const d=(g,m,p)=>Ct(v=>s+28-g+m*Math.sin(v/wa*4.4+p)+m*.3*Math.sin(v/wa*9+p*2),r.height+80);n.save(),n.beginPath(),n.rect(-40,0,wa+80,s+70),n.clip(),n.globalAlpha=.5,n.fillStyle=c,n.fill(d(96,52,.4)),n.globalAlpha=.72,n.fill(d(54,46,1.1)),n.restore(),n.save(),zt(n,18,-5,"rgb(0 0 0 / 0.25)"),n.fillStyle=i.paper,n.fill(d(8,40,1.9)),n.restore(),Nt(n,r,s-190,92);const f=Fa(n,Un(r),60,s+102,{size:116,color:c,language:r.month.language,weight:700,align:"left",max:760});return Bt(n,r,i,s+112,"right",f),s+176}},{id:"slope",name:"Slope",at:.57,draw(n,r,i,s,c){ot(n,r,s+60);const d=g=>Ct(m=>s-262+m/wa*290-g,r.height+80,400);n.save(),n.globalAlpha=.55,n.fillStyle="#ffffff",n.fill(d(44)),n.restore(),n.fillStyle=c,n.fill(d(30)),n.save(),zt(n,26,-4,"rgb(0 0 0 / 0.35)"),n.fillStyle=i.paper,n.fill(d(0)),n.restore();const f=Fa(n,wh(r),60,s-30,{size:122,color:c,language:r.month.language,weight:700,align:"left",max:600});return Fa(n,r.month.year,62,s+68,{size:64,color:yi(i).ink,language:r.month.language,weight:500,align:"left"}),Bt(n,r,i,s+74,"right",f),s+126}},{id:"torn",name:"Torn paper",at:.56,draw(n,r,i,s,c){ot(n,r,s+60);const d=(g,m,p)=>Ct(v=>s+20-m+(uu(v/95+g)-.5)*p+(xe(Math.round(v/3)+g*9)-.5)*7,r.height+80,3);n.save(),zt(n,30,-8,"rgb(0 0 0 / 0.5)"),n.fillStyle=i.dark?"#5b6270":"#ffffff",n.fill(d(3,24,74)),n.restore(),n.save(),zt(n,5,-2,"rgb(0 0 0 / 0.28)");const f=n.createLinearGradient(0,s,0,s+130);return f.addColorStop(0,i.dark?i.paper:Tt(i.paper,"#e9e3d6",.6)),f.addColorStop(1,i.paper),n.fillStyle=f,n.fill(d(3.35,2,70)),n.restore(),Nt(n,r,s-118,92),Fa(n,Un(r),600,s+98,{size:124,color:Tt(c,i.dark?"#ffffff":"#141414",.2),language:r.month.language,serif:!0,max:1e3}),Bt(n,r,i,s+208),s+231}},{id:"brush",name:"Brush",at:.57,draw(n,r,i,s,c){const d=new Path2D;d.rect(-40,-40,wa+80,s-150),[[-60,1260,0],[-60,1130,46],[70,1260,92],[-60,940,138],[210,1075,180]].forEach(([g,m,p],v)=>{for(let A=0;A<17;A++){const b=s-192+p+A*4,M=k=>(uu(A/3.1+v*31+k)-.35)*150+(xe(A*3+v*17+k)-.5)*34,N=g<0?-40:g+M(0),E=m>wa?At:m+M(60);d.rect(N,b,E-N,4.8),m<=wa&&xe(A+v*40)>.45&&d.rect(E+8+xe(A+v)*26,b,14+xe(A*5+v)*60,2.6),g>=0&&xe(A+v*53)>.45&&d.rect(N-76+xe(A+v*3)*20,b,20+xe(A*7+v)*34,2.6)}}),yu(n,r,{x:-40,y:-40,w:wa+80,h:s+130},d),Nt(n,r,s-236,92);const f=Fa(n,Un(r),60,s+122,{size:128,color:c,language:r.month.language,weight:700,align:"left",max:740});return Bt(n,r,i,s+124,"right",f),s+188}},{id:"soft",name:"Soft wave",at:.57,draw(n,r,i,s,c){ot(n,r,s+60);const d=44;for(let f=0;f<d;f++){const g=f/(d-1),m=Ct(p=>s-236+g*214+(92-44*g)*Math.sin(p/wa*4.6+.5+g*.5)+14*Math.sin(p/wa*10+g),r.height+80);n.fillStyle=f===d-1?i.paper:ct(i.paper,.02+g*g*.36),n.fill(m)}return Nt(n,r,s-330,92),ih(n,r,i,s+2,c)}},{id:"wash",name:"Watercolour",at:.57,draw(n,r,i,s,c){const d=f=>g=>s-112+f*30+(di(g/210+f*1.3)-.5)*150+(di(g/74+f*9)-.5)*58+(di(g/23+f*5)-.5)*13;return[[4,.2],[3,.26],[2,.36],[1,.55],[0,1]].forEach(([f,g])=>{const m=d(f),p=new Path2D;p.moveTo(-40,-40);for(let v=-40;v<=At;v+=4)p.lineTo(v,m(v));p.lineTo(At,-40),p.closePath(),n.save(),n.globalAlpha=g,yu(n,r,{x:-40,y:-40,w:wa+80,h:s+150},p),n.globalAlpha=.16,n.strokeStyle=c,n.lineWidth=3,n.lineJoin="round",n.beginPath();for(let v=-40;v<=At;v+=6)n.lineTo(v,m(v));n.stroke(),n.restore()}),Nt(n,r,s-288,92),ih(n,r,i,s+6,c)}},{id:"layers",name:"Paper hills",at:.56,draw(n,r,i,s,c){ot(n,r,s+60);const d=[70,58,52,40,30],f=[.2,2.3,4.2,5.6,1.5];return d.forEach((g,m)=>{const p=m/4,v=Ct(A=>s-150+m*42+g*Math.sin(A/wa*(3.6+m*.5)+f[m])+g*.34*Math.sin(A/wa*7.4+f[m]*1.7),r.height+80);n.save(),zt(n,20,-6,"rgb(0 0 0 / 0.3)"),n.fillStyle=m===4?i.paper:Tt(c,i.paper,.06+p*.88),n.fill(v),n.restore()}),Nt(n,r,s-292,92),rh(n,r,i,s+6,c)}},{id:"tide",name:"Tide",at:.56,draw(n,r,i,s,c){ot(n,r,s+60);const d=(g,m)=>p=>s+10-g+34*Math.sin(p/wa*5+m)+(uu(p/120+m*3)-.5)*84;n.fillStyle=ct(i.paper,.3),n.fill(Ct(d(128,.6),r.height+80,6)),n.fillStyle=ct(i.paper,.45),n.fill(Ct(d(66,1.4),r.height+80,6));const f=new Path2D;return[[128,.6,420],[66,1.4,620],[0,2.1,900]].forEach(([g,m,p],v)=>{const A=d(g,m);for(let b=0;b<p;b++){const M=-20+xe(b*3.1+v*401)*(wa+40),N=xe(b*7.7+v*211)**2.6*58,E=1.2+xe(b*1.9+v*97)**2*(7-N/12),k=A(M)-N+4;f.moveTo(M+E,k),f.arc(M,k,E,0,7)}}),n.fillStyle=ct(i.paper,.86),n.fill(f),n.fillStyle=i.paper,n.fill(Ct(d(0,2.1),r.height+80,6)),Nt(n,r,s-262,92),rh(n,r,i,s+14,c)}},{id:"sheets",name:"Two torn sheets",at:.565,draw(n,r,i,s,c){return ot(n,r,s+60),sh(n,r,i,d=>s-78+20*Math.sin(d/wa*3.4+.5),Tt(c,i.paper,i.dark?.35:.5),11),sh(n,r,i,d=>s+22+18*Math.sin(d/wa*2.7+3),i.paper,23),Nt(n,r,s-196,92),ih(n,r,i,s+8,c)}},{id:"corner",name:"Torn slope",at:.57,draw(n,r,i,s,c){ot(n,r,s+90),sh(n,r,i,f=>s-208+f/wa*222,i.paper,41);const d=Fa(n,Un(r),60,s-22,{size:128,color:c,language:r.month.language,serif:!0,align:"left",max:560});return Fa(n,r.month.year,64,s+90,{size:58,color:yi(i).ink,language:r.month.language,weight:500,align:"left"}),Bt(n,r,i,s+94,"right",d),s+146}},{id:"haze",name:"Drifting mist",at:.58,draw(n,r,i,s,c){ot(n,r,s+40),n.save(),n.beginPath(),n.rect(-40,0,wa+80,s+60),n.clip();const d=n.createLinearGradient(420,s-520,600-420*.34,s+40);for(let m=0;m<=12;m++){const p=m/12,v=p*p*(3-2*p);d.addColorStop(.16+p*.72,ct(i.paper,v))}n.fillStyle=d,n.fillRect(-40,0,wa+80,s+60);for(let m=0;m<26;m++){const p=xe(m*9+1)*wa*1.1-60,v=s-60-xe(m*5+3)*250*(1-p/wa*.7),A=150+xe(m*3)*190;n.save(),n.translate(p,v),n.scale(1,.3);const b=n.createRadialGradient(0,0,0,0,0,A);b.addColorStop(0,ct(i.paper,.46)),b.addColorStop(.5,ct(i.paper,.2)),b.addColorStop(1,ct(i.paper,0)),n.fillStyle=b,n.fillRect(-A,-A,A*2,A*2),n.restore()}const f=n.createLinearGradient(0,s-110,0,s+26);f.addColorStop(0,ct(i.paper,0)),f.addColorStop(.6,ct(i.paper,.75)),f.addColorStop(1,i.paper),n.fillStyle=f,n.fillRect(-40,s-110,wa+80,180),n.restore(),Fa(n,Un(r),56,s-58,{size:168,color:i.dark?"#fff":Tt(c,"#141414",.35),language:r.month.language,serif:!0,align:"left",max:880});const g=Fa(n,r.month.year,64,s+66,{size:62,color:c,language:r.month.language,weight:500,align:"left"});return Bt(n,r,i,s+72,"right",g),s+122}},{id:"silk",name:"Silk",at:.56,draw(n,r,i,s,c){ot(n,r,s+60);const d=v=>s-118+74*Math.sin(v/wa*4.1+.2),f=v=>s+4+46*Math.sin(v/wa*3.2+2.5),g=Ct(v=>Math.max(d(v),f(v))-2,r.height+80,6);n.save(),zt(n,22,-6,"rgb(0 0 0 / 0.28)"),n.fillStyle=i.paper,n.fill(g),n.restore();const m=new Path2D;for(let v=-40;v<=At;v+=6)m.lineTo(v,d(v));for(let v=At;v>=-40;v-=6)m.lineTo(v,f(v));m.closePath();const p=n.createLinearGradient(0,0,wa,0);[0,.22,.45,.68,.86,1].forEach((v,A)=>p.addColorStop(v,ct(Tt(c,"#ffffff",A%2?.42:.04),.86))),n.fillStyle=p,n.fill(m),n.lineWidth=1.3;for(let v=0;v<=46;v++){const A=v/46;n.strokeStyle=ct("#ffffff",.12+.3*Math.abs(Math.sin(A*9))),n.beginPath();for(let b=-40;b<=At;b+=10)n.lineTo(b,d(b)*(1-A)+f(b)*A);n.stroke()}return Nt(n,r,s-262,92),rh(n,r,i,s+22,c)}}],Yh=n=>[n.owner.phone,n.owner.address,n.owner.web].filter(Boolean),Qf=n=>!!(n.owner.name||n.owner.logo||Yh(n).length);function Yf(n,r,i,s,c,d){const{logo:f}=r.owner;if(!f)return 0;const g=Math.min(c/f.height,d/f.width);return n.drawImage(f,i,s-f.height*g/2,f.width*g,f.height*g),f.width*g}function R6(n,r,i,s){if(!Qf(r))return 0;const c=r.height-46,d=yi(i);n.fillStyle=s,n.fillRect(48,c-34,wa-96,2);const f=Yf(n,r,48,c,50,160);return r.owner.name&&Fa(n,r.owner.name,48+(f?f+16:0),c,{size:30,color:d.ink,weight:700,align:"left",max:420}),Fa(n,Yh(r).join("   "),wa-48,c,{size:23,color:d.quiet,weight:500,align:"right",max:600}),64}const Jf=(n,r,i,s)=>{r.fillStyle=s.paper,r.fillRect(-40,-40,wa+80,i.height+80);const c=U6(i,s),d=n.draw(r,i,s,i.height*n.at,c),f=R6(r,i,s,c);Gf(r,i,{x:48,y:d,w:wa-96,h:i.height-d-34-f},yi(s))};function qf(n,r,i,s){const c=r.height,d=yi(i),f=c*.585,g=i.dark?"rgb(12 16 26 / 0.80)":i.name==="Cream"?"rgb(253 248 236 / 0.90)":"rgb(255 255 255 / 0.90)";s();const m={x:44,y:f,w:wa-88,h:c-f-44},p={x:240,y:-40,w:720,h:208};for(const A of[m,p])n.save(),zt(n,40,8,"rgb(0 0 0 / 0.28)"),n.beginPath(),n.rect(-40,-40,wa+80,c+80),n.rect(A.x+A.w,A.y,-A.w,A.h),n.clip("evenodd"),n.fillStyle="#000",n.fillRect(A.x,A.y,A.w,A.h),n.restore(),n.fillStyle=g,n.fillRect(A.x,A.y,A.w,A.h);Fa(n,`${wh(r)}${r.month.language==="english"?"  ":" "}${r.month.year}`,600,78,{size:84,color:d.ink,language:r.month.language,weight:700,max:660}),Hf(n,r.month,600,138,d,25);let v=0;if(Qf(r)){v=56;const A=Yf(n,r,m.x+28,c-78,44,140);Fa(n,[r.owner.name,...Yh(r)].filter(Boolean).join("   "),A?m.x+44+A:600,c-78,{size:25,color:d.ink,weight:600,align:A?"left":"center",max:m.w-60-A})}Gf(n,r,{x:m.x+18,y:m.y+20,w:m.w-36,h:m.h-34-v},d)}const O6={id:"whole",name:"Full page",photo:!0,draw:(n,r,i)=>qf(n,r,i,()=>yu(n,r,{x:-40,y:-40,w:wa+80,h:r.height+80}))},G6=[["#1f3a5f","#7fb2d9","#f3efe4","#d9735b","#a9d2cf"],["#5a2a4f","#e79ab0","#fbeee6","#f2c14e","#a3c6a4"],["#3b5b3a","#f2a7b5","#fff6e8","#8fc1a0","#f5cf6b"],["#7a3b1f","#f0b35a","#fdf1dc","#5da39b","#d9694a"],["#0f5a66","#59c3c3","#fff3dd","#f68e5f","#f9d56e"],["#2c3e66","#6c8ed0","#eaf2ee","#58b09c","#c7d36f"],["#23523d","#7dbb6e","#f5f3dc","#e8a94c","#4f9d94"],["#5b2b2b","#e0694f","#fdeedd","#f3bf5a","#6ba89a"],["#4a3275","#b18be0","#f7eef7","#f09bb0","#8ed0c0"],["#4b2e1b","#6278c9","#ecd9b0","#e49b83","#8bc0b8"],["#4b3a63","#a79ad8","#ecdccb","#c7de8a","#cda293"],["#7a1f2b","#2f7a58","#fbf0e0","#d8a93f","#c9485b"]];function H6(n,r){const i=r.month.index%12,[s,c,d,f,g]=G6[i],m=r.height,p=600,v=m*.35,A=[24,20,28,18,24,32,20,26,22,30,24,28][i];n.fillStyle=c,n.fillRect(-40,-40,wa+80,m+80),n.save(),n.translate(p,v),n.lineJoin="round",n.strokeStyle=s;const b=(k,S,O)=>{for(let w=0;w<k;w++)n.save(),n.rotate((w+S)/k*Math.PI*2),O(),n.restore()},M=(k,S,O)=>{const w=new Path2D;O(w),n.fillStyle=k,n.fill(w),n.lineWidth=S,n.stroke(w)},N=(k,S,O,w)=>W=>{W.moveTo(-O*.45,-k),W.bezierCurveTo(-O*1.25,-k-S*.45,-O*w,-k-S*.8,0,-k-S),W.bezierCurveTo(O*w,-k-S*.8,O*1.25,-k-S*.45,O*.45,-k),W.closePath()};for(let k=0,S=1240;S>190;k++,S*=.765){const O=(k+i)%4,w=Math.max(1.4,S/260),W=S*.3,T=Math.PI*S/A,H=[c,g,f,d][(k+i)%4],_=[f,d,g,c][(k+i)%4];n.fillStyle=_,n.lineWidth=w;const I=hi(0,0,S);if(n.fill(I),n.stroke(I),O===0)b(A,.5,()=>M(s,w,N(S*.74,W*.92,T*.7,.5))),b(A,0,()=>{M(H,w,N(S*.72,W,T*.82,.55)),M(d,w,N(S*.75,W*.66,T*.5,.5)),M(f,w*.8,q=>q.arc(0,-S*.83,T*.2,0,7))});else if(O===1)b(A,0,()=>{M(H,w,N(S*.73,W*.94,T*.72,.8));const q=new Path2D;q.moveTo(0,-S*.75),q.lineTo(0,-S*.98);for(let ea=0;ea<5;ea++){const R=-S*(.79+ea*.036),ta=T*(.52-ea*.075);q.moveTo(-ta,R-T*.22),q.lineTo(0,R),q.lineTo(ta,R-T*.22)}n.lineWidth=w*.8,n.stroke(q)}),b(A,.5,()=>{M(d,w,q=>q.arc(0,-S*.93,T*.27,0,7)),M(_,w,q=>q.arc(0,-S*.93,T*.12,0,7))});else if(O===2){b(A,0,()=>{M(H,w,ea=>ea.ellipse(0,-S*.88,T*.98,S*.1,0,Math.PI,0)),M(d,w,ea=>ea.ellipse(0,-S*.88,T*.66,S*.066,0,Math.PI,0)),M(s,w,ea=>ea.ellipse(0,-S*.88,T*.3,S*.03,0,Math.PI,0))}),n.lineWidth=w,n.fillStyle=g;const q=hi(0,0,S*.88);n.fill(q),n.stroke(q),b(A*2,.5,()=>M(d,w*.8,ea=>ea.arc(0,-S*.82,T*.3,0,7)))}else b(A,0,()=>M(H,w,q=>{q.moveTo(-T*.8,-S*.74),q.lineTo(-T*.55,-S*.88),q.lineTo(-T*.2,-S*.9),q.lineTo(0,-S*.985),q.lineTo(T*.2,-S*.9),q.lineTo(T*.55,-S*.88),q.lineTo(T*.8,-S*.74),q.closePath()})),b(A,0,()=>M(d,w,N(S*.75,W*.4,T*.34,.5))),b(A,.5,()=>M(f,w,N(S*.8,W*.56,T*.3,.7)))}n.lineWidth=3,n.fillStyle=d;const E=hi(0,0,176);n.fill(E),n.stroke(E),b(A,0,()=>M(f,1.6,k=>k.arc(0,-152,7,0,7))),n.restore(),Of(n,r,p,v,124,180)}const L6={id:"mandala",name:"Mandala",photo:!1,draw:(n,r,i)=>qf(n,r,i,()=>H6(n,r))},Q6=["mist","layers","haze","torn","waves","soft","corner","tide","wash","silk","sheets","slope"],Y6={id:"mixed",name:"All twelve",photo:!0,draw:(n,r,i)=>Jf(Lf.find(s=>s.id===Q6[r.month.index%12]),n,r,i)},ou=[Y6,...Lf.map(n=>({id:n.id,name:n.name,photo:!0,draw:(r,i,s)=>Jf(n,r,i,s)})),O6,L6],nu=17,J6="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348Q348g348w349A349Q349g349w349/34+P34+f34+v4I+14I614I613o+13ZC2358A358Q358g358w359A359Q359g359w359/35+P35+f35+v35+/4J7A4J6/356/3p7A368A368Q368g368w369A369Q369g369w369/36+P36+f36+v36+/36/L4K7K4K7K367K378A378Q378g378w379A379Q379g379w379/37+P37+f37+v37+/37/P37/W4L7V373V388A388Q388g388w389A389Q389g389w389/38+P38+f38+v38+/38/P38/f387h4M3g398A398Q398g398w399A399Q399g399w399/39+P39+f39+v39+/39/P39/f39/t4d7s3t4I3t4U3t4h3t8v3t8+3uBN3uBc3+Fr3+J73+OK3+Wa3+ar3+i73+rM3+zd3+7u4O743t4P3t4Y3t4i3t8v3t883t9K3uBY3uFn3uJ13+OE3+ST3+Wi3+ey3+nC4OvS4O3j4PD05A8G5Q8U5Q4i5g0x5gxB5gtQ5wpg5wlw5wiA5wuB5w6B5xGB5xSC5xyD6CSE6CuG6TKH5RkG5RgU5hgi5hcx5hdB5xZQ5xVg5xVw5xSA5xaC5xiC5xmC5xuD6CKE6CmF6S+H6TWI5iQG5iQU5iQi5yQx5yNB6CNQ6CJg6CJw6CKA6COE6COE6CSE6CWF6CqG6TCH6TWJ6jqK5zIF5zIT6DIi6DEx6DFB6TFQ6TFg6TFw6TGA6TGH6TGH6TGH6TGI6TWI6jmK6j6L60KN6UAE6UAT6UAh6kAx6kBA60BQ60Bg60Bw60CA60CM60CM6j+M6j+M60GN60WO7EmP7EyR61AD61AS61Ah7FAw7FBA7VBQ7VBg7VBw7VCA7VCP7E+S7E+S7E6R7U+S7VGT7VWU7ViW7mAB7mAR7mAg7mAw72BA72BQ72Bg72Bw72B/72CP71+Z716Z7l6Y7l6Y71+Z72Ga7WSc73AA73AQ73Ag73Aw73BA73BQ73Bg73Bw73B/73CP73Cf8G+h8W6g8W2g8W6g8G+h7nGi738A74AQ738g74Aw74BA74BQ739g739w739/73+P74Cf73+q8H6p8n2p8X2p8H6p73+q748A748Q748g748w749A749Q749g749w749/74+P74+f74+v8I+z8Y2y8Y2y8Y2y746z758A758Q758g758w759A759Q759g759w759/75+P75+f75+v75++8Z698Z288Z288J28768A768Q768g768w769A769Q769g769w769/76+P76+f76+v76+/8K/I8a3H8a3H8azG778A778Q778g778w779A779Q779g779w77+A77+P77+f77+v77+/77/P8L7T8b3S8bzR788A788Q788g788w789A789Q789g789w789/78+P78+f78+v78+/78/P78/f8M7e8c3d798A798Q798g798w799A799Q799g799w799/79+P79+f79+v79+/79/P79/f8N/q8d3p7uQF7uUT7uUh7uUv7uU/7uZO7udd7uht7+l97+qN7+ue7+2u7++/7+/P7+/f7+/v8O717eQN7eQW7eQi7eUv7eU97eZL7eZa7edo7uh37umH7uqW7uym7u627/DG7/LX7/Tn7/b55RwP5hwZ5hsm5ho05xlD5xhS5xdh6BVx5xSA6BaC6BiC6BmD6BuD6B6D6CSF6SqG6TCH5iIP5iIZ5iEm5yE05yBD5x9S6B5h6B1x6ByA6B2D6B6D6B+E6CCE6COE6SiF6S6H6jOI5ysP5yoZ5yom5yo06ClD6ChS6Chh6Sdx6SaA6SaF6SeF6SiF6SmG6SqG6S+H6jSI6jmK6DYP6DYZ6DUm6DU06TVC6TRS6jRh6jNx6jOA6TOI6jOI6jOI6jOI6jSJ6jiK6jyL60CM6UIP6UIZ6kIl6kI06kJC60FS60Fh60Fw60CA60CM60CM60CM60CM60CM60ON7EaO7EqQ61AO61AZ7FAl7FAz7FBC7VBR7U9h7U9w7U+A7U+Q7E6R7E6R7E2R7E2R7U+S7VGT7VWU7l8O7l8Y7l8l7l8z715C715R715h715w716A716Q7l2Y7l2Y7lyX7luX7lyX7l6Y72CZ8G4N8G4Y8W4l8W4z8W5C8m5R8m5h8m5w8m2A8W2P8W2f8Gyf8Guf8Gqe8Gqe8Guf8W2g830L830X9H0k9H4y9H1B9H1R9H1g9H1w9H2A9H2P832f83yo8nun8nqm8nmm8nqm8nun9o4J9o4W944j944y945B945R945g945w942A942P9o2f9Y2v9Yyx9Yqw9Imv9Imv9Imv+Z4H+Z4U+p4i+p4x+p5B+p5Q+p5g+p5w+p6A+p6P+Z6f+J2v952795u695m59pi49pi5/K8D/a8S/a8h/a8w/a9A/a9Q/a9g/a9w/a+A/a+P/K6f+66v+q6/+azF+arE+KnD+KjD/78A/78Q/78g/78w/79A/79Q/79g/79w/79//7+P/7+f/r+v/b6/+77P+7zP+rrO+rnN/88A/88Q/88g/88w/89A/89Q/89g/89w/8+A/8+P/8+f/8+v/8+//s/P/M7c/Mva/MrZ/98A/98Q/98g/98w/99A/99Q/99g/99w/9+A/9+P/9+f/9+v/9+//9/P/t/f/d3m/dvl/usC/usR/+sg/+ww/+w//+1P/+5f/+9v/+9//++P/++f/++v/++//+/P/+/f/u/v/Ozw/eoK/eoV/esh/esv/es9/exM/e1b/e5q/e96/vCJ/vGZ/vOp/vW6/vfK//nb//vt////",q6=n=>Uint8Array.from(atob(n),r=>r.charCodeAt(0));let V6;function _6(n,r,i,s,c){const d=nu-1,f=nu*nu*s,g=nu*s,m=s;let p=-1;for(let v=0,A=0;v<n.length;v+=4,A+=c){const b=n[v]<<16|n[v+1]<<8|n[v+2];if(b===p){for(let ba=0;ba<s;ba++)r[A+ba]=r[A-c+ba];continue}p=b;const M=n[v]*d/255,N=n[v+1]*d/255,E=n[v+2]*d/255,k=Math.min(d-1,M|0),S=Math.min(d-1,N|0),O=Math.min(d-1,E|0),w=M-k,W=N-S,T=E-O,H=k*f+S*g+O*m;let _,I,q,ea,R;w>=W?W>=T?(_=f,I=f+g,q=w,ea=W,R=T):w>=T?(_=f,I=f+m,q=w,ea=T,R=W):(_=m,I=f+m,q=T,ea=w,R=W):T>W?(_=m,I=g+m,q=T,ea=W,R=w):T>w?(_=g,I=g+m,q=W,ea=T,R=w):(_=g,I=f+g,q=W,ea=w,R=T);const ta=H+f+g+m;for(let ba=0;ba<s;ba++)r[A+ba]=i[H+ba]*(1-q)+i[H+_+ba]*(q-ea)+i[H+I+ba]*(ea-R)+i[ta+ba]*R+.5}}function W6(n){_6(Uint8Array.from(n),n,V6??=q6(J6),3,4)}const si=72/25.4,Pn=n=>(Math.round(n*1e3)/1e3).toString();class Z6{at=0;places=[];pages=[];sink;size;title;constructor(r,i,s){this.sink=r,this.size=i,this.title=s}async write(r){const i=typeof r=="string"?Uint8Array.from(r,s=>s.charCodeAt(0)&255):r;this.at+=i.length,await this.sink.write(i)}async object(r,i,s=this.places.length+5){if(s>4?this.places.push(this.at):this.fixed[s]=this.at,await this.write(`${s} 0 obj
${r}
`),i){await this.write(`stream
`);for(const c of i)await this.write(c);await this.write(`
endstream
`)}return await this.write(`endobj
`),s}fixed=[];async begin(){await this.write(`%PDF-1.6
%âãÏÓ
`)}async page(r,i,s){const{bleed:c}=this.size,d=(this.size.width+c*2)*si,f=(this.size.height+c*2)*si,g=r.reduce((M,N)=>M+N.length,0),m=await this.object(`<< /Type /XObject /Subtype /Image /Width ${i} /Height ${s} /ColorSpace /DeviceCMYK /BitsPerComponent 8 /Filter /DCTDecode /DecodeParms << /ColorTransform 0 >> /Length ${g} >>`,r),p=Uint8Array.from(`q ${Pn(d)} 0 0 ${Pn(f)} 0 0 cm /P Do Q`,M=>M.charCodeAt(0)),v=await this.object(`<< /Length ${p.length} >>`,[p]),A=`[0 0 ${Pn(d)} ${Pn(f)}]`,b=`[${Pn(c*si)} ${Pn(c*si)} ${Pn(d-c*si)} ${Pn(f-c*si)}]`;this.pages.push(await this.object(`<< /Type /Page /Parent 2 0 R /MediaBox ${A} /BleedBox ${A} /TrimBox ${b} /Resources << /XObject << /P ${m} 0 R >> >> /Contents ${v} 0 R >>`))}async end(){await this.object("<< /Type /Catalog /Pages 2 0 R /OutputIntents [3 0 R] >>",void 0,1),await this.object(`<< /Type /Pages /Count ${this.pages.length} /Kids [${this.pages.map(s=>`${s} 0 R`).join(" ")}] >>`,void 0,2),await this.object("<< /Type /OutputIntent /S /GTS_PDFX /OutputConditionIdentifier (FOGRA39) /RegistryName (http://www.color.org) /Info (Offset printing on coated paper, ISO 12647-2) >>",void 0,3),await this.object(`<< /Title (${this.title.replace(/[^\x20-\x7e]|[()\\]/g,"")}) /Producer (Celestial Calendar) /Trapped /False >>`,void 0,4);const r=[...this.fixed.slice(1),...this.places],i=this.at;await this.write(`xref
0 ${r.length+1}
0000000000 65535 f 
${r.map(s=>`${String(s).padStart(10,"0")} 00000 n 
`).join("")}trailer
<< /Size ${r.length+1} /Root 1 0 R /Info 4 0 R >>
startxref
${i}
%%EOF
`)}}const lu=[{id:"a4",name:"A4",note:"21 × 29.7 cm",width:210,height:297},{id:"wall",name:"Wall",note:"12 × 18 inches",width:304.8,height:457.2}],Y0=300,X6=n=>wa*n.height/n.width;function xu(n,r,i,s,c,d,f=0){const g=Math.max(c/wa,d/s.height);n.setTransform(g,0,0,g,(c-wa*g)/2,(d-s.height*g)/2-f),r.draw(n,s,i),n.setTransform(1,0,0,1,0,0)}const J0=n=>new Promise((r,i)=>{n.onmessage=s=>r(s.data),n.onerror=s=>i(new Error(s.message||"the colours could not be prepared"))});class Jh extends Error{}async function F6(n){const{paper:r,design:i,tone:s}=n,c=n.bleed?3:0,d=Math.round((r.width+c*2)/25.4*Y0),f=Math.round((r.height+c*2)/25.4*Y0),g=512,m=new Worker(new URL("/assets/worker-ZwlIb31G.js",import.meta.url),{type:"module"}),p=Bf(n.name,"application/pdf");try{const v=new Z6(p,{width:r.width,height:r.height,bleed:c},n.title);await v.begin();for(let A=0;A<n.pages.length;A++){const b=await n.pages[A](),M=document.createElement("canvas");M.width=d,M.height=g;const N=M.getContext("2d",{willReadFrequently:!0});m.postMessage({start:{width:d,height:f,quality:93}});for(let k=0;k<f;k+=g){if(n.stopped())throw new Jh;const S=Math.min(g,f-k);xu(N,i,s,b,d,f,k);const O=N.getImageData(0,0,d,S).data.buffer,w=J0(m);m.postMessage({band:O,rows:S},[O]),await w,n.step((A+(k+S)/f)/n.pages.length)}const E=J0(m);m.postMessage({end:!0}),await v.page((await E).parts,d,f),M.width=0}return await v.end(),p.finish()}catch(v){throw p.drop(),v}finally{m.terminate()}}async function I6(n){let r="";const i=Math.round(n.paper.width/25.4*200),s=Math.round(n.paper.height/25.4*200);for(let c=0;c<n.pages.length;c++){if(n.stopped())throw new Jh;const d=await n.pages[c](),f=document.createElement("canvas");f.width=i,f.height=s,xu(f.getContext("2d"),n.design,n.tone,d,i,s);const g=await new Promise((p,v)=>f.toBlob(A=>A?p(A):v(new Error("the picture was too large")),"image/jpeg",.93)),m=Bf(`${n.name.replace(/\.pdf$/,"")}-${d.month.key}.jpg`,"image/jpeg");try{m.write(new Uint8Array(await g.arrayBuffer())),r=m.finish()}catch(p){throw m.drop(),p}f.width=0,n.step((c+1)/n.pages.length)}return r}const $6=[[/new year/i,"🎉"],[/republic|independence|liberation|statehood/i,"🇮🇳"],[/diwali|deepavali|dhanteras/i,"🪔"],[/holi\b|holika/i,"🎨"],[/raksha/i,"🎀"],[/janmashtami/i,"🦚"],[/ganesh/i,"🐘"],[/navratri|durga|dussehra|vijaya/i,"🔱"],[/shivaratri/i,"🕉️"],[/ram navami/i,"🏹"],[/sankranti|pongal|lohri/i,"🪁"],[/onam/i,"🌼"],[/christmas/i,"🎄"],[/easter/i,"🐣"],[/good friday/i,"✝️"],[/ramadan|eid al-fitr|eid ul|laylat/i,"🌙"],[/adha/i,"🕋"],[/mawlid|milad|isra|islamic new year|ashura|muharram/i,"🕌"],[/buddha/i,"🪷"],[/guru nanak|gurpurab/i,"🪯"],[/mahavir/i,"🙏"],[/gandhi/i,"🕊️"],[/teachers/i,"📚"],[/children/i,"🎈"],[/valentine/i,"❤️"],[/mother/i,"💐"],[/father/i,"👔"],[/women/i,"🌷"],[/yoga/i,"🧘"],[/environment|earth/i,"🌍"],[/labour/i,"🛠️"],[/eclipse/i,"🌘"],[/karva/i,"🌕"],[/chhath/i,"🌅"],[/ambedkar/i,"📘"]],q0=n=>$6.find(([r])=>r.test(n))?.[1];function V0(n,r,i,s,c){const d=i.primaryCalendar,f=i[`${d}Settings`],g=i,m=c.others?i.enabledCalendars.filter(M=>M!==d):[],{first:p,last:v,days:A}=pf(n,d,i.firstDayOfWeek,c.mine?s:[],g),b=Qn({first:p,last:v},d,f.language,"full",g);return{title:b.months,year:b.year,language:f.language,index:r,spans:m.map(M=>{const{language:N}=i[`${M}Settings`],E=Qn({first:p,last:v},M,N,"full",g);return{text:`${E.months} ${E.year}`,calendar:M,language:N}}),weekdays:A.slice(0,7).map(M=>({name:bu.english.short[M.dayOfWeek],day:M.dayOfWeek})),days:A.map(M=>a4(M,i,m,c)),rows:A.length/7,south:i.userLocation.latitude<0,key:`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}`}}function a4(n,r,i,s){const c=r.primaryCalendar,{language:d}=r[`${c}Settings`],f=n.events.map(p=>({name:p.title,icon:p.emoji??(p.imageUrl?void 0:q0(p.title)),image:p.imageUrl,kind:p.holiday?"holiday":"event",color:p.color})),g=new Set(f.map(p=>p.name.toLowerCase())),m=s.known?Ut(n,[c,...r.enabledCalendars.filter(p=>p!==c)],r).filter(p=>!wr.has(p.name)&&!g.has(p.name.toLowerCase())).map(p=>({name:p.name.replace(/ \(.*\)$/,""),icon:q0(p.name),kind:"known"})):[];return m.sort((p,v)=>+!p.icon-+!v.icon),{inside:n.isCurrentMonth,weekday:n.dayOfWeek,number:mt(n,c,d),language:d,others:i.map(p=>{const v=r[`${p}Settings`];return{text:mt(n,p,v.language),calendar:p,language:v.language}}),marks:[...f.sort((p,v)=>+(p.kind==="event")-+(v.kind==="event")),...m],holiday:f.some(p=>p.kind==="holiday"),angle:Yn(n.date,r.userLocation).angle}}function e4(n,r){const i=n.primaryCalendar,s=[gf(i,r,1,n)];for(;s.length<13;){const c=mf(s[s.length-1],i,1,n);if(s.length>=12&&!(i==="panchang"&&kr(Aa(c,20),i,n)===r))break;s.push(c)}return s}function t4(n,r){return kr(Aa(r,75),n.primaryCalendar,n)}const n4="/assets/01-DH6kfsD6.webp",l4="/assets/02-BjwUZ8Bc.webp",i4="/assets/03-CqcleIcr.webp",r4="/assets/04-BxNM3eaM.webp",s4="/assets/05-CAYYxG8_.webp",u4="/assets/06-5XAK1Hde.webp",o4="/assets/07-yOmEstYw.webp",c4="/assets/08-Ce1Cvu-q.webp",h4="/assets/09-CXUMx6Hv.webp",d4="/assets/10-C4jmeKfD.webp",f4="/assets/11-kE6VfycC.webp",m4="/assets/12-BPY6KCRD.webp",g4=()=>new Promise((n,r)=>{const i=indexedDB.open("print-photos",1);i.onupgradeneeded=()=>i.result.createObjectStore("photos"),i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error)});async function vu(n,r){const i=await g4();try{return await new Promise((s,c)=>{const d=i.transaction("photos",n),f=r(d.objectStore("photos"));d.oncomplete=()=>s(f.result),d.onabort=d.onerror=()=>c(d.error)})}finally{i.close()}}const iu=(n,r)=>vu("readwrite",i=>i.put(r,n)),_0=n=>vu("readwrite",r=>r.delete(n));async function p4(){const n=new Map,r=await vu("readonly",s=>s.getAllKeys()),i=await vu("readonly",s=>s.getAll());return r.forEach((s,c)=>n.set(Number(s),i[c])),n}async function y4(n){const r=await createImageBitmap(n,{imageOrientation:"from-image"}),i=Math.min(1,3800/Math.max(r.width,r.height)),s=new OffscreenCanvas(Math.round(r.width*i),Math.round(r.height*i)),c=s.getContext("2d");return c.imageSmoothingQuality="high",c.fillStyle="#fff",c.fillRect(0,0,s.width,s.height),c.drawImage(r,0,0,s.width,s.height),r.close(),s.convertToBlob({type:"image/jpeg",quality:.93})}async function v4(n){const r=await createImageBitmap(n),i=Math.min(1,1e3/Math.max(r.width,r.height)),s=new OffscreenCanvas(Math.round(r.width*i),Math.round(r.height*i));return s.getContext("2d").drawImage(r,0,0,s.width,s.height),r.close(),s.convertToBlob({type:"image/png"})}const A4=Object.assign({"../assets/months/01.webp":n4,"../assets/months/02.webp":l4,"../assets/months/03.webp":i4,"../assets/months/04.webp":r4,"../assets/months/05.webp":s4,"../assets/months/06.webp":u4,"../assets/months/07.webp":o4,"../assets/months/08.webp":c4,"../assets/months/09.webp":h4,"../assets/months/10.webp":d4,"../assets/months/11.webp":f4,"../assets/months/12.webp":m4}),b4=n=>A4[`../assets/months/${String(n).padStart(2,"0")}.webp`],j4=n=>b4(new Date(n.getFullYear(),n.getMonth(),n.getDate()+14).getMonth()+1);async function M4(n){const r=await createImageBitmap(typeof n=="string"?await(await fetch(n)).blob():n);let i=r;for(const s of[256,64,24,48,96,192,384]){const c=document.createElement("canvas");c.width=s,c.height=Math.max(1,Math.round(s*r.height/r.width));const d=c.getContext("2d");d.imageSmoothingQuality="high",d.drawImage(i,0,0,c.width,c.height),i=c}return{image:r,soft:i,accent:S4(i)}}function S4(n){const r=n.getContext("2d").getImageData(0,0,n.width,n.height).data,i=new Float64Array(24),s=new Float64Array(24);for(let p=0;p<r.length;p+=16){const{h:v,s:A,v:b}=vh(w4([r[p],r[p+1],r[p+2]])),M=A*A*Math.min(b,.9),N=Math.floor(v/15)%24;i[N]+=M,s[N]+=M*A}const c=i.map((p,v)=>p+.5*(i[(v+1)%24]+i[(v+23)%24])),d=c.indexOf(Math.max(...c)),f=Math.min(.88,Math.max(.35,s[d]/(i[d]||1)*1.35));let g=.72,m=gu({h:d*15+7,s:f,v:g});for(;k4(m)>.15;)m=gu({h:d*15+7,s:f,v:g-=.02});return m}const w4=n=>`#${n.map(r=>r.toString(16).padStart(2,"0")).join("")}`,k4=n=>[.2126,.7152,.0722].reduce((r,i,s)=>r+i*(parseInt(n.slice(1+s*2,3+s*2),16)/255)**2.2,0),x4="/assets/moon-large-D9_3NQR8.webp",W0={paper:"wall",design:"mixed",tone:0,bleed:!1,mine:!0,known:!0,others:!0,moon:!1,name:"",phone:"",address:"",web:""},cl=100,Z0=n=>new Promise((r,i)=>{const s=new Image;s.onload=()=>r(s),s.onerror=()=>i(new Error("a picture could not be read")),s.src=n}),N4=()=>Promise.all([...[500,600,700].map(n=>document.fonts.load(bt("english",40,n),"Ag 09")),document.fonts.load(bt("english",40,400,!0),"Ag"),...[400,700].flatMap(n=>[document.fonts.load(bt("urdu",40,n),"رجب ۱"),document.fonts.load(bt("arabic",40,n),"رجب")]),document.fonts.load(bt("hindi",40),"पौष"),document.fonts.load("400 40px 'Noto Serif Devanagari'","१")]);function C4(){const{settings:n}=pe(),{events:r}=Fe(),[i,s]=cu("calendar-print-v2",W0),c=z.useMemo(()=>({...W0,...i}),[i]),[d,f]=z.useState("all"),[g,m]=z.useState(()=>t4(n,new Date)),[p,v]=z.useState(0),[A,b]=z.useState(new Map),[M,N]=z.useState(null),[E,k]=z.useState(null),[S,O]=z.useState(null),w=z.useRef(!1),W=z.useRef(null),T=z.useRef(null),H=z.useRef(null),_=z.useRef(null),I=X=>{O(null),s({...c,...X})},q=lu.find(X=>X.id===c.paper)??lu[1],ea=ou.find(X=>X.id===c.design)??ou[0],R=jr[c.tone]??jr[0],{mine:ta,known:ba,others:ja,moon:ca,name:G,phone:$,address:ia,web:ha}=c,fa=z.useMemo(()=>e4(n,g),[n,g]),C=Math.min(p,fa.length-1),Q=z.useMemo(()=>V0(fa[C],C,n,r,{mine:ta,known:ba,others:ja}),[fa,C,n,r,ta,ba,ja,ca]);z.useEffect(()=>{let X=!0;const va=[...new Set(r.map(Ta=>Ta.imageUrl).filter(Ta=>!!Ta))];return Promise.all([Z0(x4),p4().catch(()=>new Map),Promise.allSettled(va.map(Z0)),N4()]).then(([Ta,Ba,Pa])=>{X&&(b(Ba),N({moon:Ta,pictures:new Map(va.flatMap((Wa,Ot)=>{const Be=Pa[Ot];return Be.status==="fulfilled"?[[Wa,Be.value]]:[]}))}))}),()=>{X=!1,w.current=!0}},[r]);const[aa]=z.useState(!!(G||$||ia||ha)),na=z.useRef(null),ma=z.useRef(new Map),ua=z.useCallback(async X=>{const va=A.get(X.index),Ta=va?.blob??j4(fa[X.index]),Ba=ma.current;if(!Ba.has(Ta)){for(;Ba.size>1;)Ba.delete(Ba.keys().next().value);Ba.set(Ta,M4(Ta))}const Pa=A.get(cl)?.blob;Pa&&na.current?.blob!==Pa&&(na.current={blob:Pa,image:createImageBitmap(Pa)});const Wa={...await Ba.get(Ta),zoom:va?.zoom??1,x:va?.x??.5,y:va?.y??.5};return{owner:{name:G.trim(),phone:$.trim(),address:ia.trim(),web:ha.trim(),logo:Pa?await na.current.image:null},month:X,photo:Wa,height:X6(q),moonFace:M.moon,showMoon:ca,pictures:M.pictures}},[A,q,M,ca,fa,G,$,ia,ha]);z.useEffect(()=>{const X=W.current;if(!X||!M||E!==null)return;let va=!0;return ua(Q).then(Ta=>requestAnimationFrame(()=>{if(!va)return;const Ba=Math.round(Math.min(1100,X.clientWidth*Math.max(2,window.devicePixelRatio))),Pa=Math.round(Ba*q.height/q.width);X.width=Ba,X.height=Pa;const Wa=X.getContext("2d",{willReadFrequently:!0});xu(Wa,ea,R,Ta,Ba,Pa);const Ot=Wa.getImageData(0,0,Ba,Pa);W6(Ot.data),Wa.putImageData(Ot,0,0)})),()=>{va=!1}},[Q,ua,ea,R,q,M,E]);const xa=(X,va=!0)=>{b(Ta=>new Map(Ta).set(C,X)),va&&iu(C,X).catch(()=>{})},ya=async X=>{const va=[...X??[]];O(null);for(let Ta=0;Ta<va.length;Ta++){const Ba=(C+Ta)%fa.length;try{const Pa={blob:await y4(va[Ta]),zoom:1,x:.5,y:.4};b(Wa=>new Map(Wa).set(Ba,Pa)),await iu(Ba,Pa)}catch{O({ok:!1,text:`${va[Ta].name} could not be used. Try a JPG or PNG picture.`})}if(Ta+1>=fa.length)break}},Ma=A.get(C),le=X=>{const va=_.current;if(!va)return;const Ta=W.current.clientWidth,Ba=(Pa,Wa)=>Math.min(1,Math.max(0,Pa-Wa/(Ta*.6)));xa({...va.from,x:Ba(va.from.x,X.clientX-va.x),y:Ba(va.from.y,X.clientY-va.y)},!1)},He=()=>{_.current&&Ma&&iu(C,Ma).catch(()=>{}),_.current=null},Le=async X=>{w.current=!1,O(null),k(0);const va=d==="all"?fa.map((Pa,Wa)=>Wa):[C],Ta=d==="all"?`${g}`:Q.key,Ba=`calendar-${Ta}-${q.id==="a4"?"A4":"12x18"}.pdf`;try{const Pa=await(X==="pdf"?F6:I6)({name:Ba,title:`Calendar ${Ta}`,paper:q,bleed:c.bleed,design:ea,tone:R,step:k,stopped:()=>w.current,pages:va.map(Wa=>()=>ua(V0(fa[Wa],Wa,n,r,{mine:ta,known:ba,others:ja,moon:ca})))});O({ok:!0,text:X==="pdf"?`${Ba} saved to ${Pa}`:`${va.length===1?"The picture was":`${va.length} pictures were`} saved to ${Pa}`})}catch(Pa){Pa instanceof Jh||O({ok:!1,text:`Nothing was saved: ${Pa.message}`})}k(null)},F=n.primaryCalendar,{language:oa}=n[`${F}Settings`],La=E!==null;return o.jsxs("div",{className:"settings-card print-page",children:[o.jsx($a,{label:"Paper",children:o.jsx(ge,{options:lu.map(X=>X.id),value:q.id,onChange:X=>I({paper:X}),labels:Object.fromEntries(lu.map(X=>[X.id,`${X.name}, ${X.note}`]))})}),o.jsx("div",{className:"design-row",role:"radiogroup","aria-label":"Design",children:ou.map(X=>o.jsxs("button",{type:"button",role:"radio","aria-checked":X.id===ea.id,onClick:()=>I({design:X.id}),children:[M&&o.jsx(T4,{design:X.id,tone:c.tone,make:ua,month:Q}),o.jsx("span",{children:X.name})]},X.id))}),o.jsx("div",{className:"tone-row",role:"radiogroup","aria-label":"Paper colour",children:jr.map((X,va)=>o.jsxs("button",{type:"button",role:"radio","aria-checked":X===R,onClick:()=>I({tone:va}),children:[o.jsx("i",{style:{background:X.paper}}),X.name]},X.name))}),o.jsxs("div",{className:"sheet-head",children:[o.jsx("button",{type:"button",onClick:()=>v((C+fa.length-1)%fa.length),"aria-label":"Page before",children:o.jsx(Ra,{name:"back",size:20})}),o.jsxs("b",{className:oa,children:[Q.title," ",Q.year]}),o.jsx("button",{type:"button",onClick:()=>v((C+1)%fa.length),"aria-label":"Next page",children:o.jsx(Ra,{name:"next",size:20})})]}),o.jsx("canvas",{ref:W,className:`print-sheet ${Ma&&ea.photo?"movable":""}`,style:{aspectRatio:`${q.width} / ${q.height}`},"aria-label":`Preview of ${Q.title} ${Q.year}`,onPointerDown:X=>{Ma&&ea.photo&&!La&&X.nativeEvent.offsetY<X.currentTarget.clientHeight*.56&&(_.current={x:X.clientX,y:X.clientY,from:Ma},X.currentTarget.setPointerCapture(X.pointerId))},onPointerMove:le,onPointerUp:He,onPointerCancel:He}),o.jsx("p",{className:"form-hint",children:"Colours are shown about as they will print."}),ea.photo&&o.jsxs("div",{className:"photo-tools",children:[o.jsx("input",{ref:H,type:"file",accept:"image/*",multiple:!0,hidden:!0,onChange:X=>{ya(X.target.files),X.target.value=""}}),o.jsx("button",{type:"button",className:"soft-button",disabled:La,onClick:()=>H.current?.click(),children:Ma?"Change picture":"Add pictures"}),Ma&&o.jsx("button",{type:"button",className:"soft-button",disabled:La,onClick:()=>{b(X=>{const va=new Map(X);return va.delete(C),va}),_0(C).catch(()=>{})},children:"Remove"}),Ma?o.jsxs("label",{className:"zoom",children:[o.jsx("span",{children:"Size"}),o.jsx("input",{type:"range",min:1,max:3,step:.01,value:Ma.zoom,onChange:X=>xa({...Ma,zoom:Number(X.target.value)})})]}):o.jsxs("p",{className:"form-hint",children:["Pick up to ",fa.length," at once. They fill the months from this one on."]}),Ma&&o.jsx("p",{className:"form-hint",children:"Drag the picture on the page to move it."})]}),o.jsx($a,{label:"Year",children:o.jsxs("div",{className:"stepped",children:[o.jsx("button",{type:"button","aria-label":"Year before",onClick:()=>m(g-1),children:"−"}),o.jsx("output",{children:g}),o.jsx("button",{type:"button","aria-label":"Next year",onClick:()=>m(g+1),children:"+"})]})}),o.jsx(ht,{label:"My events and holidays",checked:ta,onChange:X=>I({mine:X})}),o.jsx(ht,{label:"Festivals and public days",checked:ba,onChange:X=>I({known:X})}),o.jsx(ht,{label:"Dates of my other calendars",checked:ja,onChange:X=>I({others:X})}),o.jsx(ht,{label:"Moon on every date",checked:ca,onChange:X=>I({moon:X})}),o.jsx(ht,{label:"3 mm extra edge for the print shop",description:"They trim it off, so colour reaches the edge",checked:c.bleed,onChange:X=>I({bleed:X})}),o.jsxs("details",{className:"owner",open:aa,children:[o.jsx("summary",{children:"Name, logo and contact on every page"}),o.jsx("input",{className:"field w-full",placeholder:"Your name or business","aria-label":"Your name or business",value:G,maxLength:60,onChange:X=>I({name:X.target.value})}),o.jsx("input",{className:"field w-full",placeholder:"Phone","aria-label":"Phone",type:"tel",value:$,maxLength:40,onChange:X=>I({phone:X.target.value})}),o.jsx("input",{className:"field w-full",placeholder:"Address","aria-label":"Address",value:ia,maxLength:80,onChange:X=>I({address:X.target.value})}),o.jsx("input",{className:"field w-full",placeholder:"Website","aria-label":"Website",value:ha,maxLength:60,onChange:X=>I({web:X.target.value})}),o.jsx("input",{ref:T,type:"file",accept:"image/*",hidden:!0,onChange:X=>{const va=X.target.files?.[0];X.target.value="",va&&v4(va).then(Ta=>{const Ba={blob:Ta,zoom:1,x:.5,y:.5};return b(Pa=>new Map(Pa).set(cl,Ba)),iu(cl,Ba)}).catch(()=>O({ok:!1,text:"That logo could not be used. Try a JPG or PNG picture."}))}}),o.jsxs("div",{className:"photo-tools",children:[o.jsx("button",{type:"button",className:"soft-button",onClick:()=>T.current?.click(),children:A.has(cl)?"Change logo":"Add a logo"}),A.has(cl)&&o.jsx("button",{type:"button",className:"soft-button",onClick:()=>{b(X=>{const va=new Map(X);return va.delete(cl),va}),_0(cl).catch(()=>{})},children:"Remove logo"})]})]}),o.jsx($a,{label:"Print",children:o.jsx(ge,{options:["one","all"],value:d,onChange:f,labels:{one:`Only ${F==="gregorian"?vr("gregorian",C+1,"english"):"this month"}`,all:`All ${fa.length} months`}})}),La?o.jsxs("div",{className:"print-progress",children:[o.jsx("progress",{max:1,value:E,"aria-label":"Preparing"}),o.jsxs("span",{children:[Math.round(E*100),"%"]}),o.jsx("button",{type:"button",className:"soft-button",onClick:()=>{w.current=!0},children:"Stop"})]}):o.jsxs(o.Fragment,{children:[o.jsx("button",{type:"button",className:"main-button w-full",disabled:!M,onClick:()=>Le("pdf"),children:"Save PDF for printing"}),o.jsxs("button",{type:"button",className:"soft-button w-full",disabled:!M,onClick:()=>Le("pictures"),children:["Save as ",d==="all"?"pictures":"a picture"]}),o.jsx("p",{className:"form-hint",children:"The PDF is full size at 300 dpi, in CMYK colours for a printing press."})]}),o.jsx("div",{role:"status",children:S&&o.jsx("p",{className:`save-result ${S.ok?"":"failed"}`,children:S.text})})]})}function T4({design:n,tone:r,make:i,month:s}){const c=z.useRef(null);return z.useEffect(()=>{let d=!0;return i(s).then(f=>requestAnimationFrame(()=>{const g=c.current,m=ou.find(p=>p.id===n);!d||!g||(g.width=200,g.height=Math.round(200*f.height/1200),xu(g.getContext("2d"),m,jr[r]??jr[0],f,g.width,g.height))})),()=>{d=!1}},[n,r,i,s]),o.jsx("canvas",{ref:c})}const kh=["light","normal","semibold","bold"],xh={light:"Light",normal:"Regular",semibold:"Semi-bold",bold:"Bold"},Vf={english:"English",arabic:"العربية",urdu:"اردو",hindi:"हिन्दी"},B4={gregorian:["english","urdu","hindi"],hijri:["english","arabic","urdu"],panchang:["english","hindi"]},z4={gregorian:"Changes at midnight",hijri:"Changes at sunset, months by the moon",panchang:"Changes with the lunar day"},D4=["full","short","short-year","month-only","numeric"],E4={gregorian:{full:"January 2026",short:"Jan 2026","short-year":"Jan 26","month-only":"January",numeric:"01 2026"},hijri:{full:"Muharram 1448",short:"Muharram 1448","short-year":"Muharram 48","month-only":"Muharram",numeric:"01 1448"},panchang:{full:"Pausha 2083",short:"Pausha 2083","short-year":"Pausha 83","month-only":"Pausha",numeric:"10 2083"}},Nh=n=>n>0?`+${n}`:String(n);function _f({page:n,onPage:r,phone:i=!1}){const{settings:s,updateSettings:c,resetSettings:d}=pe(),{events:f}=Fe(),g=z.useMemo(()=>Xe(new Date,[],s),[s]);if(n)return o.jsxs("div",{className:"settings",children:[o.jsxs("div",{className:"page-head",children:[o.jsx("button",{type:"button",className:"round",onClick:()=>r(null),"aria-label":"Back to settings",children:o.jsx(Ra,{name:"back"})}),o.jsx("h2",{children:lh[n].title}),i&&o.jsx(xr,{})]}),o.jsx(K4,{page:n,phone:i})]});const m=M=>M===s.primaryCalendar?"Main":s.enabledCalendars.includes(M)?"Alongside":"Hidden",p=M=>s.englishOnly?"":`, ${Vf[s[`${M}Settings`].language]}`,v=f.filter(M=>M.holiday).length,A={gregorian:`${m("gregorian")}${p("gregorian")}`,hijri:`${m("hijri")}${p("hijri")}${s.hijriAdjustment?`, ${Nh(s.hijriAdjustment)} days`:""}`,panchang:`${m("panchang")}${p("panchang")}${s.panchangAdjustment?`, ${Nh(s.panchangAdjustment)} days`:""}`,look:`Colours, moon and ${s.cellShape} days`,place:s.userLocation.name,holidays:v?`${v} added`:"None added yet",alerts:"Notifications and alarms",save:"One month or the whole year"},b=M=>o.jsx("div",{className:"settings-list",children:M.map(N=>o.jsxs("button",{type:"button",onClick:()=>r(N),children:[N==="gregorian"||N==="hijri"||N==="panchang"?o.jsx("i",{className:`calendar-chip ${N} ${m(N)==="Hidden"?"off":""}`,"aria-hidden":!0,children:mt(g,N,s[`${N}Settings`].language)}):o.jsx(Ra,{name:lh[N].icon,size:20}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{children:lh[N].title}),A[N]&&o.jsx("small",{children:A[N]})]}),o.jsx(Ra,{name:"next",size:16})]},N))});return o.jsxs("div",{className:"settings",children:[i&&o.jsxs("div",{className:"page-head",children:[o.jsx("h2",{children:"Settings"}),o.jsx(xr,{})]}),o.jsx(ge,{label:"Theme",options:["light","dark"],value:s.theme,onChange:M=>c({theme:M}),labels:{light:"Light",dark:"Dark"}}),o.jsxs("section",{children:[o.jsx("h3",{children:"Calendars"}),b(["gregorian","hijri","panchang"]),o.jsx(ht,{checked:s.englishOnly,onChange:M=>c({englishOnly:M}),label:"Everything in English",description:"English month names and 0 to 9 in every calendar"})]}),o.jsxs("section",{children:[o.jsx("h3",{children:"Month and place"}),b(i?["look","place"]:["look","picture","place"])]}),o.jsxs("section",{children:[o.jsx("h3",{children:"Events and printing"}),b(["holidays","alerts","save"])]}),o.jsx("button",{type:"button",className:"reset",onClick:()=>{window.confirm("Put every setting back to how it came? Your events stay.")&&d()},children:"Reset all settings"})]})}function K4({page:n,phone:r}){switch(n){case"gregorian":case"hijri":case"panchang":return o.jsx(R4,{calendar:n,phone:r});case"look":return o.jsx(U4,{phone:r});case"place":return o.jsx(O4,{});case"alerts":return o.jsx(M6,{});case"holidays":return o.jsx(x6,{});case"picture":return o.jsx(G4,{});case"save":return o.jsx(C4,{})}}const uh={default:"every day",friday:"Fridays",saturday:"Saturdays",sunday:"Sundays"},P4=n=>n===5?"friday":n===6?"saturday":n===0?"sunday":"default";function U4({phone:n}){const{settings:r,updateSettings:i,updateWeekdayColors:s,updateWeekdayHeader:c,updateHeaderTypography:d}=pe(),[f,g]=z.useState("default"),{weekdayColors:m,theme:p,primaryCalendar:v,userLocation:A}=r,b=r[`${v}Settings`],M=z.useMemo(()=>{const k=new Date,S=Aa(k,-((k.getDay()-r.firstDayOfWeek+7)%7));return Array.from({length:7},(O,w)=>Xe(Aa(S,w),[],r))},[r]),N=Yn(M[3].date,A),E=k=>o.jsx(Mt,{phase:N.phase,angle:N.angle,style:k,size:26,south:A.latitude<0});return o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"settings-card",children:o.jsxs($a,{label:"Colour of the dates",hint:"Tap a day in this week, then a colour. Your holidays always stay red.",children:[o.jsx("div",{className:"sample-week",children:M.map(k=>{const S=P4(k.dayOfWeek),O=Yn(k.date,A),w=un(m[S]||m.default||b.textColor,p)||void 0,W=r.weekdayColorMode==="grid"&&!n&&w;return o.jsxs("button",{type:"button","aria-pressed":S===f||f==="default"&&!m[S],"aria-label":`Colour ${uh[S]}`,onClick:()=>g(S),children:[o.jsx("small",{children:bu.english.short[k.dayOfWeek]}),o.jsx(Mt,{phase:O.phase,angle:O.angle,style:r.moonIconStyle,size:18,south:A.latitude<0}),o.jsx("b",{className:b.language,style:W?{background:`color-mix(in srgb, ${w} 24%, transparent)`}:{color:w},children:mt(k,v,b.language)})]},k.dayOfWeek)})}),o.jsxs("p",{className:"now-colouring",children:["Colouring ",o.jsx("b",{children:uh[f]}),f!=="default"&&o.jsx("button",{type:"button",onClick:()=>g("default"),children:"Colour every day"})]}),o.jsx(Hh,{label:`Colour for ${uh[f]}`,value:m[f]??"",onChange:k=>s({[f]:k}),plain:f==="default"?"Follow the theme":"Same as every day",shown:k=>un(k,p)},f),!n&&o.jsx(ge,{label:"Colour how",options:["text","grid"],value:r.weekdayColorMode,onChange:k=>i({weekdayColorMode:k}),labels:{text:"Colour the numbers",grid:"Colour the background"}})]})}),o.jsxs("div",{className:"settings-card",children:[o.jsx($a,{label:"Moon",children:o.jsx(b0,{label:"Moon",value:r.moonIconStyle,onChange:k=>i({moonIconStyle:k}),options:[{value:"realistic",name:"Realistic",picture:E("realistic")},{value:"bw",name:"Outline",picture:E("bw")},{value:"emoji",name:"Emoji",picture:E("emoji")}]})}),o.jsx($a,{label:"Shape of each day",hint:n?"Tall days give the other calendars more room.":void 0,children:o.jsx(b0,{label:"Shape of each day",value:r.cellShape,onChange:k=>i({cellShape:k}),options:[{value:"square",name:"Square",picture:o.jsx("i",{className:"shape"})},{value:"tall",name:"Tall",picture:o.jsx("i",{className:"shape tall"})}]})}),o.jsx($a,{label:"Week starts on",children:o.jsx(ge,{options:["6","0","1"],value:String(r.firstDayOfWeek),onChange:k=>i({firstDayOfWeek:Number(k)}),labels:{0:"Sunday",1:"Monday",6:"Saturday"}})}),!n&&o.jsxs(o.Fragment,{children:[o.jsx($a,{label:"Weeks run",children:o.jsx(ge,{options:["horizontal","vertical"],value:r.layout,onChange:k=>i({layout:k}),labels:{horizontal:"Across",vertical:"Down"}})}),o.jsx(ht,{checked:r.showSunTimes,onChange:k=>i({showSunTimes:k}),label:"Sunrise and sunset in each day"})]})]}),!n&&o.jsxs("div",{className:"settings-card",children:[o.jsx($a,{label:"Weekday names",children:o.jsx(ge,{options:["short-cap","short-upper","full-cap","full-upper"],value:r.weekdayHeader.format,onChange:k=>c({format:k}),labels:{"short-cap":"Sun","short-upper":"SUN","full-cap":"Sunday","full-upper":"SUNDAY"}})}),o.jsx($a,{label:"Size of the names",children:o.jsx(yh,{label:"Size of the weekday names",value:r.weekdayHeader.fontSize,onChange:k=>c({fontSize:k}),min:10,max:72})}),o.jsx($a,{label:"Weight of the names",children:o.jsx(ge,{options:kh,value:r.weekdayHeader.fontWeight,onChange:k=>c({fontWeight:k}),labels:xh})}),o.jsx($a,{label:"Size of the month title",children:o.jsx(yh,{label:"Size of the month title",value:r.headerTypography.fontSize,onChange:k=>d({fontSize:k}),min:14,max:48})}),o.jsx($a,{label:"Weight of the month title",children:o.jsx(ge,{options:kh,value:r.headerTypography.fontWeight,onChange:k=>d({fontWeight:k}),labels:xh})})]})]})}function R4({calendar:n,phone:r}){const{settings:i,updateSettings:s,updateCalendarSettings:c,setMain:d,setBeside:f}=pe(),g=i[`${n}Settings`],m=i.primaryCalendar===n,p=m?"main":i.enabledCalendars.includes(n)?"beside":"hidden",v=z.useMemo(()=>I5(new Date,n,i),[n,i]),A=b=>b===0?"Not moved":`${Nh(b)} ${Math.abs(b)===1?"day":"days"}`;return o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:`reads-now ${n}`,children:[o.jsx("small",{children:"Now reads"}),o.jsxs("b",{className:g.language,children:[v.number," ",v.month]}),o.jsx("small",{children:z4[n]})]}),o.jsxs("div",{className:"settings-card",children:[o.jsx($a,{label:"On the month",hint:m?"The main calendar makes the grid. To hide this one, make another calendar the main one first.":void 0,children:o.jsx(ge,{label:"On the month",options:["main","beside","hidden"],value:p,off:m?["beside","hidden"]:[],labels:{main:"Main",beside:"Alongside",hidden:"Hidden"},onChange:b=>b==="main"?d(n):f(n,b==="beside")})}),r&&o.jsx(ht,{checked:i.quickCalendars.includes(n),label:"Quick button above the month",description:"With all three off, the row goes away",onChange:b=>s({quickCalendars:Nr.filter(M=>M===n?b:i.quickCalendars.includes(M))})})]}),o.jsxs("div",{className:"settings-card",children:[i.englishOnly?o.jsxs("div",{className:"form-row",children:[o.jsx("p",{className:"form-label",children:"Language"}),o.jsx("p",{className:"form-hint",children:"English, because “Everything in English” is on."}),o.jsx("button",{type:"button",className:"plain-button !px-0",onClick:()=>s({englishOnly:!1}),children:"Turn that off"})]}):o.jsx($a,{label:"Language",children:o.jsx(ge,{options:B4[n],value:g.language,onChange:b=>c(n,{language:b}),labels:Vf})}),n==="hijri"&&o.jsxs(o.Fragment,{children:[o.jsx($a,{label:"A month begins",hint:i.hijriRule==="local"?`When the new moon can be seen by eye from ${i.userLocation.name}`:"By the printed Saudi calendar",children:o.jsx(ge,{options:["local","umalqura"],value:i.hijriRule,onChange:b=>s({hijriRule:b}),labels:{local:"Local moon",umalqura:"Umm al-Qura"}})}),o.jsx($a,{label:"Move the dates",hint:"If your area announced a different day",children:o.jsx(j0,{label:"Move the dates",value:i.hijriAdjustment,min:-3,max:3,text:A(i.hijriAdjustment),onChange:b=>s({hijriAdjustment:b})})})]}),n==="panchang"&&o.jsxs(o.Fragment,{children:[o.jsx($a,{label:"A month ends at",hint:i.monthSystem==="purnimanta"?"Purnimanta, used in the north":"Amanta, used in the south and west",children:o.jsx(ge,{options:["purnimanta","amanta"],value:i.monthSystem,onChange:b=>s({monthSystem:b}),labels:{purnimanta:"Full moon",amanta:"New moon"}})}),o.jsx($a,{label:"Move the lunar day",hint:"If your printed panchang differs",children:o.jsx(j0,{label:"Move the lunar day",value:i.panchangAdjustment,min:-2,max:2,text:A(i.panchangAdjustment),onChange:b=>s({panchangAdjustment:b})})})]}),o.jsx($a,{label:"Month title",children:o.jsx(ge,{label:"Month title",options:D4.filter(b=>b!=="short"||n==="gregorian"),value:n!=="gregorian"&&g.headerFormat==="short"?"full":g.headerFormat,onChange:b=>c(n,{headerFormat:b}),labels:E4[n]})})]}),o.jsxs("div",{className:"settings-card",children:[o.jsx($a,{label:"Colour of its dates",hint:"When this is the main calendar. Colours for weekdays come first.",children:o.jsx(Hh,{label:"Colour of its dates",value:g.textColor,onChange:b=>c(n,{textColor:b}),plain:"Follow the theme",shown:b=>un(b,i.theme)})}),!r&&o.jsxs(o.Fragment,{children:[o.jsx($a,{label:"Size of the dates",hint:"When this is the main calendar",children:o.jsx(yh,{label:"Size of the dates",value:g.fontSize,onChange:b=>c(n,{fontSize:b}),min:16,max:64})}),o.jsx($a,{label:"Weight",children:o.jsx(ge,{options:kh,value:g.fontWeight,onChange:b=>c(n,{fontWeight:b}),labels:xh})})]})]})]})}function O4(){const{settings:n,updateLocation:r}=pe(),[i,s]=z.useState(""),c=i.trim().length>=2?[x3(i)??[],k3(i)].flat():[],{name:d,latitude:f,longitude:g}=n.userLocation;return o.jsxs("div",{className:"settings-card",children:[o.jsx("p",{className:"form-label",children:d}),o.jsxs("p",{className:"form-hint",children:[C3(f,g),". Sun, moon, Hijri and Panchang are all worked out for here."]}),o.jsx("input",{className:"field mt-3",type:"search",value:i,onChange:m=>s(m.target.value),placeholder:"Find your city or town","aria-label":"Find your city or town"}),i.trim().length>=2&&c.length===0&&o.jsx("p",{className:"form-hint mt-3",children:"No place by that name. Try the nearest town, or type its latitude and longitude, such as 15.49, 73.83."}),c.length>0&&o.jsx("div",{className:"settings-list mt-3",children:c.map(m=>o.jsxs("button",{type:"button",onClick:()=>{r({name:m.name,latitude:m.latitude,longitude:m.longitude,timezone:m.timezone,timezoneOffset:m.timezoneOffset}),s("")},children:[o.jsx("span",{className:"flex-1",children:m.name}),o.jsx("small",{children:m.country})]},m.id))}),d!==fi.name&&!i&&o.jsx("button",{type:"button",className:"plain-button !px-0",onClick:()=>r(fi),children:"Back to New Delhi"}),o.jsx("p",{className:"form-hint mt-3",children:"2,500 Indian towns and the main cities of every country, all kept in the app. Indian places from GeoNames, CC BY 4.0."})]})}function G4(){const{settings:{pictureHeader:n},updatePictureHeader:r}=pe(),i=z.useRef(null),[s,c]=z.useState(""),d=f=>{const g=f.target.files?.[0];if(f.target.value="",!g)return;const m=new FileReader;m.onloadend=()=>c(m.result),m.readAsDataURL(g)};return o.jsxs("div",{className:"settings-card",children:[o.jsx(ht,{checked:n.enabled,onChange:f=>r({enabled:f}),label:"Show a picture"}),n.enabled&&o.jsxs(o.Fragment,{children:[o.jsxs($a,{label:"Picture",children:[o.jsxs("div",{className:"flex gap-2",children:[o.jsx("button",{type:"button",className:"main-button",onClick:()=>i.current?.click(),children:n.imageData?"Change":"Choose"}),n.imageData&&o.jsx("button",{type:"button",className:"plain-button",onClick:()=>r({imageData:"",enabled:!1}),children:"Remove"})]}),o.jsx("input",{ref:i,type:"file",accept:"image/*",onChange:d,className:"hidden"})]}),o.jsx($a,{label:"Height",children:o.jsx(ge,{options:["small","medium","large","xlarge"],value:n.height,onChange:f=>r({height:f}),labels:{small:"Small",medium:"Medium",large:"Large",xlarge:"Extra large"}})})]}),o.jsx(Cf,{isOpen:s!=="",imageSource:s,aspectRatio:16/9,onCancel:()=>c(""),onComplete:f=>{r({imageData:f,enabled:!0}),c("")}})]})}const Ch=49,X0=64,H4=34,L4=108;function Q4(n,r,i){const s=i?1/0:X0+22,c=Math.round(Math.min(L4,Math.max(H4,n-X0*r)));return{arc:c,week:Math.max(Ch,Math.min(s,Math.floor((n-c)/r)))}}function Y4(){const{settings:n,setMain:r,setBeside:i}=pe(),s=Nr.filter(c=>n.quickCalendars.includes(c));return s.length?o.jsx("div",{style:{"--of":s.length},className:"calendar-switch no-print",role:"group","aria-label":"Calendars",children:s.map(c=>{const d=c===n.primaryCalendar,f=n.enabledCalendars.includes(c),g=ml[c];return o.jsxs("div",{className:`${c} ${d?"main":f?"on":""}`,children:[o.jsxs("button",{type:"button","aria-pressed":d,"aria-label":d?`${g} is the main calendar`:`Make ${g} the main calendar`,onClick:()=>r(c),children:[o.jsx("b",{children:g}),o.jsx("small",{children:d?"Main":f?"Alongside":"Hidden"})]}),!d&&o.jsx("button",{type:"button",role:"checkbox","aria-checked":f,"aria-label":`Show ${g} alongside`,onClick:()=>i(c,!f),children:o.jsx("i",{children:f&&o.jsx(Ra,{name:"tick",size:14})})})]},c)})}):null}function J4({date:n,onClose:r,onOpen:i,onAdd:s,onEdit:c}){const{settings:d}=pe(),{events:f}=Fe(),g=d.userLocation,m=d.primaryCalendar,p=[m,...d.enabledCalendars.filter(S=>S!==m)],v=z.useMemo(()=>Xe(n,f,d),[n,f,d]),{sun:A,moon:b,moonTimes:M}=z.useMemo(()=>{const S=vi(n,g);return{sun:S,moonTimes:Br(S.start,g),moon:zr(S.sunset??S.start+18*36e5)}},[n,g]),N=Ut(v,p,d),E=n.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),k=z.useRef(null);return z.useEffect(()=>{const S=document.activeElement;k.current?.focus();const O=w=>{w.key==="Escape"&&r()};return window.addEventListener("keydown",O),()=>{window.removeEventListener("keydown",O),S?.focus?.({preventScroll:!0})}},[r]),o.jsx("div",{className:"modal-overlay day-card-overlay",onClick:r,children:o.jsxs("div",{ref:k,className:"day-card",role:"dialog","aria-modal":"true","aria-label":E,tabIndex:-1,onClick:S=>S.stopPropagation(),children:[o.jsxs("header",{className:"day-card-sky",children:[o.jsx("button",{type:"button",onClick:r,"aria-label":"Close",children:o.jsx(Ra,{name:"close",size:20})}),o.jsx("span",{className:"day-card-moon",children:o.jsx(Mt,{phase:b.phase,angle:b.angle,style:d.moonIconStyle==="emoji"?"emoji":"realistic",size:76,south:g.latitude<0})}),o.jsx("h3",{children:n.toLocaleDateString("en-US",{weekday:"long"})}),o.jsx("p",{className:"day-card-dates",children:p.map(S=>{const{language:O}=d[`${S}Settings`];return o.jsxs("span",{className:O,children:[mt(v,S,O)," ",jt(v,S,O)]},S)})}),o.jsxs("small",{children:[b.name,", ",b.illumination,"% lit"]})]}),o.jsxs("div",{className:"day-card-body",children:[o.jsx(wf,{sun:A,moon:b,moonTimes:M,settings:d}),(v.events.length>0||N.length>0)&&o.jsxs("ul",{className:"day-card-list",children:[v.events.map(S=>o.jsx("li",{children:o.jsxs("button",{type:"button",onClick:()=>c(S),style:{"--own":S.holiday?"var(--holiday)":S.color||"var(--gold-primary)"},children:[o.jsx("i",{}),o.jsxs("b",{children:[S.emoji&&`${S.emoji} `,S.title]}),S.time&&o.jsx("span",{children:Rt(S.time)}),S.alerts&&o.jsx(Ra,{name:"bell",size:16}),S.holiday&&o.jsx("small",{children:"Holiday"}),o.jsx(Ra,{name:"next",size:16})]})},S.id)),N.map(S=>o.jsxs("li",{style:{"--own":`var(--${S.calendar})`},children:[o.jsx("i",{}),o.jsx("b",{children:S.name})]},S.name))]}),o.jsxs("div",{className:"day-card-do",children:[o.jsxs("button",{type:"button",className:"main-button",onClick:s,children:[o.jsx(Ra,{name:"add",size:18}),"Add event"]}),o.jsx("button",{type:"button",className:"day-card-full",onClick:i,children:"Full day"})]})]})]})})}const q4=new Set(["new","first-quarter","full","last-quarter"]);function V4({today:n,date:r,days:i,calendars:s,onOpen:c,onPick:d,onEdit:f}){const{settings:g,updateSettings:m}=pe(),{events:p}=Fe(),v=g.userLocation,A=z.useMemo(()=>Xe(r,p,g),[r,p,g]),b=z.useMemo(()=>{const w=vi(r,v);return zr(w.sunset??w.start+18*36e5)},[r,v]),{hijri:M,panchang:N}=A,E=s.includes("hijri")?Gh(A,g):null,k=Ut(A,s,g),S=z.useMemo(()=>i.filter(w=>w.isCurrentMonth&&be(w.date)!==be(r)).flatMap(w=>[...Ut(w,[g.primaryCalendar],g).map(W=>({date:w.date,name:W.name,mark:W.calendar,color:void 0})),...w.events.map(W=>({date:w.date,name:W.title,mark:"event",color:W.color||"var(--gold-primary)"}))]),[i,r,g]),O=z.useMemo(()=>i.filter(w=>w.isCurrentMonth).map(w=>({date:w.date,moon:Yn(w.date,v)})).filter(w=>q4.has(w.moon.phase)),[i,v]);return o.jsxs("section",{className:"glance","aria-label":"Chosen day",children:[o.jsx(ge,{options:["day","trackers"],value:g.glance,onChange:w=>m({glance:w}),labels:{day:"Day",trackers:"My trackers"}}),g.glance==="trackers"?o.jsx(Uf,{today:n}):o.jsxs(o.Fragment,{children:[o.jsxs("button",{className:"glance-day",onClick:c,children:[o.jsx(Mt,{phase:b.phase,angle:b.angle,style:g.moonIconStyle,size:44,south:v.latitude<0}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsxs("strong",{children:[r.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"short"}),A.isToday&&o.jsx("span",{className:"today-pill",children:"Today"})]}),s.includes("hijri")&&o.jsxs("span",{className:"also hijri",children:[M.day," ",M.monthName," ",M.year]}),s.includes("panchang")&&o.jsxs("span",{className:"also panchang",children:[N.masa.isAdhik&&"Adhik ",N.masa.name," ",N.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",N.tithi.name]}),o.jsxs("small",{children:[b.name,", ",b.illumination,"% lit"]})]}),o.jsxs("span",{className:"glance-more",children:["Full day ",o.jsx(Ra,{name:"next",size:16})]})]}),E&&o.jsx("p",{className:`sighting ${E.band}`,children:mu[E.band].long}),k.length+A.events.length>0&&o.jsxs("div",{className:"glance-list",children:[k.map(w=>o.jsx("span",{className:`key-day big ${w.calendar}`,children:w.name},w.name)),A.events.map(w=>o.jsxs("button",{onClick:()=>f(w),className:`glance-event ${w.holiday?"holiday":""}`,style:{"--own":w.color||"var(--gold-primary)"},children:[w.emoji," ",w.title,w.time&&`, ${Rt(w.time)}`]},w.id))]}),o.jsx("div",{className:"glance-moons",children:O.map(w=>o.jsxs("button",{onClick:()=>d(w.date),children:[o.jsx(Mt,{phase:w.moon.phase,angle:w.moon.angle,style:g.moonIconStyle,size:26,south:v.latitude<0}),o.jsx("span",{children:w.moon.name}),o.jsx("small",{children:w.date.toLocaleDateString("en-US",{day:"numeric",month:"short"})})]},be(w.date)))}),S.length>0&&o.jsxs("div",{className:"glance-ahead",children:[o.jsx("h4",{children:"Also this month"}),S.map(w=>o.jsxs("button",{onClick:()=>d(w.date),children:[o.jsx("i",{className:w.mark,style:{background:w.color}}),o.jsx("span",{className:"flex-1 truncate",children:w.name}),o.jsx("small",{children:w.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"})})]},`${be(w.date)}-${w.name}`))]})]})]})}const F0={month:"Month",day:"Day",events:"Events",settings:"Settings"};function _4(){const{settings:n,updateSettings:r}=pe(),i=Mf(),{days:s,basis:c,first:d,last:f,go:g,jump:m,hasToday:p,today:v}=i,[A,b]=z.useState("month"),[M,N]=z.useState(null),[E,k]=z.useState(v),[S,O]=z.useState(!1),[w,W]=z.useState(null),[T,H]=z.useState(0),[_,I]=z.useState(null),q=n.primaryCalendar,ea=n[`${q}Settings`],R=n.enabledCalendars.filter(Z=>Z!==q),ta=Qn({first:d,last:f},q,ea.language,ea.headerFormat,c),ba=s.filter(Z=>Z.isCurrentMonth),ja=ba.find(Z=>ra(Z.date)===ra(E))??ba.find(Z=>Z.isToday)??ba[0],ca=s.indexOf(ja),G=Math.floor(ca/7),$=ca%7,ia=Array.from({length:s.length/7},(Z,ga)=>s.slice(ga*7,ga*7+7)),ha=n.monthView==="week",fa=ia.map(Z=>R.flatMap(ga=>Z.flatMap((Na,re)=>Ai(Na,ga,n)?[{calendar:ga,column:re,name:jt(Na,ga,n[`${ga}Settings`].language)}]:[]))),C=fa.map(Z=>Z.length>1&&Math.abs(Z[0].column-Z[1].column)<3?2:Math.min(1,Z.length)),Q=fa.map(Z=>Og(Z.map(ga=>ga.column))),aa=C.map((Z,ga)=>Z*17+Q[ga].above),na=aa.map((Z,ga)=>Z+Q[ga].below),ma=na.slice(0,G).reduce((Z,ga)=>Z+ga,0)+aa[G],ua=!ha&&n.cellShape==="tall",xa=z.useRef(null),[ya,Ma]=z.useState({week:66,arc:60}),[le,He]=z.useState(!1),Le=na.reduce((Z,ga)=>Z+ga,0);z.useLayoutEffect(()=>{const Z=xa.current;if(!Z)return;const ga=()=>{const re=qn=>Z.querySelector(qn)?.offsetHeight??0,ze=re("header")-re(".sky-arc")+re(".track-names")+(le&&!ua?0:re(".planned")+8)+Le+10;He(Z.clientHeight<413+55*ia.length);const ji=Q4(Z.clientHeight-ze,ia.length,ua);Ma(qn=>qn.week===ji.week&&qn.arc===ji.arc?qn:ji)};ga();const Na=new ResizeObserver(ga);return[Z,...Z.querySelectorAll("header, .planned")].forEach(re=>Na.observe(re)),()=>Na.disconnect()},[ua,le,Le,ia.length]);const F=ua&&ya.week>=58+21*R.length+(q==="panchang"?16:0)?"tall":"square",oa=z.useCallback(Z=>{k(Z),(ra(Z)<ra(d)||ra(Z)>ra(f))&&m(Z)},[d,f,m]),La=Z=>{oa(Z),b("day")};Kf(La);const X=()=>{oa(new Date),H(Z=>Z+1)},va=Z=>ha?oa(Aa(ja.date,7*Z)):g(Z),Ta=z.useRef(0);z.useEffect(()=>{Ta.current=ra(ja.date)},[ja]);const Ba=z.useCallback(Z=>{ua||ra(Z)===Ta.current?(oa(Z),b("day")):oa(Z)},[oa,ua]),Pa=z.useCallback(Z=>{L5(),W(Z)},[]),Wa=z.useCallback(()=>W(null),[]),{events:Ot}=Fe(),Be=z.useMemo(()=>h5(Ot,v,n),[Ot,v,n]),ie=[...ja.events.map(Z=>({when:Z.time?Rt(Z.time):Z.holiday?"Holiday":"All day",name:`${Z.emoji?`${Z.emoji} `:""}${Z.title}`,color:Z.holiday?"var(--holiday)":Z.color||"var(--gold-primary)"})),...Ut(ja,[q,...R],n).map(Z=>({when:"",name:Z.name,color:`var(--${Z.calendar})`}))],Jn=z.useRef(null),bi=Z=>({onTouchStart:ga=>{Jn.current={x:ga.touches[0].clientX,y:ga.touches[0].clientY}},onTouchEnd:ga=>{if(!Jn.current)return;const Na=ga.changedTouches[0].clientX-Jn.current.x,re=ga.changedTouches[0].clientY-Jn.current.y;Jn.current=null,Math.abs(Na)>56&&Math.abs(Na)>Math.abs(re)*1.8&&Z(Na<0?1:-1)}});z.useEffect(()=>{const Z=window;return Z.__closeTopLayer=()=>{const ga=document.querySelector("[data-back]");if(_)I(null);else if(w)W(null);else if(S)O(!1);else if(ga)ga.click();else if(A==="settings"&&M)N(null);else if(A!=="month")b("month");else return!1;return!0},()=>{delete Z.__closeTopLayer}},[_,w,S,M,A]);const[yl,vl]=z.useState(!1),Dr=z.useRef(null),Al=z.useCallback(Z=>{if(!Z)return;const ga=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--status-bar"))||0,Na=Z.querySelector(".sky-air");vl(Z.scrollTop>(Na?Na.clientHeight-ga:4))},[]);z.useEffect(()=>{const Z=requestAnimationFrame(()=>Al(Dr.current?.querySelector(A==="month"?".month-page":".phone-page")));return()=>cancelAnimationFrame(Z)},[Al,A,M]),z.useEffect(()=>Tf(n.theme==="light"&&(yl||A!=="month"&&A!=="day")),[A,n.theme,yl]);const Nu=ra(E)===ra(v);return o.jsxs("div",{className:"phone-app",children:[o.jsxs("div",{ref:Dr,className:"phone-stage",onScrollCapture:Z=>{const ga=Z.target;ga.matches(".month-page, .phone-page")&&Al(ga)},children:[o.jsx("div",{className:`under-clock ${yl?"on":""}`,"aria-hidden":"true"}),o.jsxs("div",{ref:xa,className:`month-page ${ua?"roomy":""} ${le&&!ha?"tight":""}`,inert:A!=="month",children:[o.jsxs("header",{children:[o.jsx(Sh,{date:ja.date,settings:n,arc:ha?96:ya.arc,corner:o.jsx(xr,{})},T),o.jsx(Y4,{}),o.jsxs("div",{className:"page-tools",children:[o.jsx("div",{className:`view-switch ${ha?"":"second"}`,role:"radiogroup","aria-label":"Show",children:["week","month"].map(Z=>o.jsx("button",{type:"button",role:"radio","aria-checked":n.monthView===Z,onClick:()=>{k(ja.date),r({monthView:Z})},children:Z==="week"?"Week":"Month"},Z))}),o.jsx(I0,{of:ha?"week":"month",here:p&&ja.isToday,onStep:va,onToday:X})]}),o.jsxs("button",{type:"button",onClick:()=>O(!0),className:`month-title ${ea.language}`,"aria-label":`${ta.months} ${ta.year}, choose a month`,children:[ta.months," ",ta.year,o.jsx(Ra,{name:"open",size:18})]}),R.length>0&&o.jsx("p",{className:"month-spans",children:R.map(Z=>{const ga=n[`${Z}Settings`],Na=Qn({first:d,last:f},Z,ga.language,ga.headerFormat,c);return o.jsxs("span",{className:`${Z} ${ga.language}`,children:[Na.months," ",Na.year]},Z)})})]}),o.jsxs("main",{className:"track",style:{"--fit":`${ya.week}px`},...bi(va),children:[o.jsx("div",{className:"track-names",children:bf(n.firstDayOfWeek).map(Z=>o.jsx("span",{children:bu.english.short[Z]},Z))}),o.jsxs("div",{className:`track-days ${ha?"week":F} ${ha||ya.week>=Ch+21?"":ya.week<Ch+8?"snug least":"snug"}`,children:[o.jsx("i",{className:"puck","aria-hidden":!0,style:{transform:`translate(${$*100}%, calc(${ha?0:G*100}% + ${ha?aa[G]:ma}px))`}}),o.jsxs("div",{className:`track-weeks ${i.direction>0?"from-right":"from-left"}`,children:[o.jsx(yf,{days:s,others:R,basis:c,firsts:W4,roomy:!0}),ia.map((Z,ga)=>o.jsxs("div",{style:{"--head":`${aa[ga]}px`,"--foot":`${Q[ga].below}px`},className:`track-week ${ha&&ga!==G?"folded":""}`,inert:ha&&ga!==G,children:[fa[ga].map((Na,re)=>o.jsx("span",{className:`opening ${Na.calendar} ${n[`${Na.calendar}Settings`].language} ${Na.column>3?"left":""}`,style:{"--at":Na.column,top:C[ga]===2?re*17:0},children:Na.name},Na.calendar+Na.column)),Z.map(Na=>o.jsx(I4,{day:Na,settings:n,others:R,onSelect:Ba,onHold:Pa,chosen:Na===ja},be(Na.date)))]},be(Z[0].date)))]},d.getTime())]})]}),o.jsxs("div",{className:"planned",children:[ie.length>0||!Be?o.jsxs("button",{type:"button",className:`planned-text ${ie.length?"":"none"}`,style:{"--own":ie[0]?.color},onClick:()=>La(ja.date),children:[o.jsx("b",{children:ie[0]?.name??"Nothing planned"}),o.jsx("small",{children:[ja.isToday?"Today":ja.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"}),ie[0]?.when,ie.length>1&&`${ie.length-1} more`].filter(Boolean).join(", ")})]}):o.jsxs("button",{type:"button",className:"planned-text",style:{"--own":Be.event.holiday?"var(--holiday)":Be.event.color||"var(--gold-primary)"},onClick:()=>oa(Be.date),children:[o.jsxs("b",{children:[Be.event.emoji," ",Be.event.title]}),o.jsx("small",{children:`${f5(Be.days)}${Be.event.time?` at ${Rt(Be.event.time)}`:""}, ${Be.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"})}`})]}),o.jsxs("button",{type:"button",className:"planned-add","aria-label":`Add an event on ${ja.date.toLocaleDateString("en-US",{day:"numeric",month:"long"})}`,onClick:()=>{k(ja.date),I("new")},children:[o.jsx(Ra,{name:"add",size:18}),"Add event"]})]}),o.jsx(V4,{date:ja.date,days:s,calendars:n.enabledCalendars,today:v,onOpen:()=>La(ja.date),onPick:oa,onEdit:I})]}),A!=="month"&&o.jsxs("div",{className:"phone-page",children:[A==="day"&&o.jsxs("div",{...bi(Z=>oa(Aa(E,Z))),className:"day-page min-h-full",children:[o.jsx(Sh,{date:E,settings:n,legend:!1,corner:o.jsx(xr,{})},T),o.jsxs("div",{className:"page-tools",children:[o.jsxs("button",{type:"button",className:"place-button",onClick:()=>{N("place"),b("settings")},children:[o.jsx(Ra,{name:"place",size:18}),o.jsx("span",{children:n.userLocation.name})]}),o.jsx(I0,{of:"day",here:Nu,onStep:Z=>oa(Aa(E,Z)),onToday:X})]}),o.jsx(xf,{date:E,onAddEvent:()=>I("new"),onEditEvent:I})]}),A==="events"&&o.jsx(Rf,{phone:!0,today:v,onDay:La,onAdd:()=>I("new"),onEdit:I,onHolidays:()=>{N("holidays"),b("settings")}}),A==="settings"&&o.jsx(_f,{phone:!0,page:M,onPage:N})]},A==="settings"?`settings-${M}`:A)]}),o.jsx("nav",{className:"tab-bar","aria-label":"Main",children:Object.keys(F0).map(Z=>o.jsxs("button",{type:"button","aria-current":A===Z?"page":void 0,onClick:()=>{N(null),Z==="day"&&A==="month"&&k(ja.date),b(Z)},children:[o.jsx("span",{children:o.jsx(Ra,{name:Z})}),F0[Z]]},Z))}),w&&o.jsx(J4,{date:w,onClose:Wa,onOpen:()=>{W(null),La(w)},onAdd:()=>{W(null),k(w),I("new")},onEdit:Z=>{W(null),k(w),I(Z)}}),S&&o.jsx(Af,{settings:n,basis:c,span:{first:d,last:f},onPick:m,onClose:()=>O(!1)}),o.jsx(Pf,{isOpen:_!==null,onClose:()=>I(null),selectedDate:E,editEvent:_==="new"?null:_})]})}function I0({of:n,here:r,onStep:i,onToday:s}){return o.jsxs("div",{className:"stepper",children:[o.jsx("button",{type:"button",onClick:()=>i(-1),"aria-label":`Previous ${n}`,children:o.jsx(Ra,{name:"back",size:18})}),o.jsx("button",{type:"button",onClick:s,className:r?"here":"",children:"Today"}),o.jsx("button",{type:"button",onClick:()=>i(1),"aria-label":`Next ${n}`,children:o.jsx(Ra,{name:"next",size:18})})]})}const W4=n=>[...n.querySelectorAll(".track-week")],Z4=new Set(["new","first-quarter","full","last-quarter"]),X4=(n,r)=>r==="hindi"?n==="shukla"?"शु":"कृ":n==="shukla"?"S":"K";function F4(n,r){const i=z.useRef(null),s=z.useRef(!1),c=()=>{i.current&&clearTimeout(i.current.timer),i.current=null},d=()=>{c(),s.current||(s.current=!0,r())};return z.useEffect(()=>c,[]),{onPointerDown:f=>{c(),s.current=!1,f.button===0&&(i.current={x:f.clientX,y:f.clientY,timer:window.setTimeout(d,420)})},onPointerMove:f=>{i.current&&Math.hypot(f.clientX-i.current.x,f.clientY-i.current.y)>10&&c()},onPointerUp:c,onPointerCancel:c,onPointerLeave:c,onContextMenu:f=>{f.preventDefault(),d()},onClick:()=>{c(),s.current?s.current=!1:n()}}}const I4=z.memo(function({day:r,settings:i,others:s,onSelect:c,onHold:d,chosen:f}){const g=i.primaryCalendar,m=i[`${g}Settings`],p=i.userLocation,v=Yn(r.date,p),A=F4(()=>c(r.date),()=>d(r.date)),b=Ut(r,[g,...s],i),N=r.events.filter(S=>S.holiday).length?"var(--holiday)":un(Lh(r.dayOfWeek,i.weekdayColors)||m.textColor,i.theme)||void 0,E=r.events.slice(0,3),k=r.events.find(S=>S.emoji||S.imageUrl);return o.jsxs("button",{...A,"aria-current":r.isToday?"date":void 0,"aria-label":[r.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),...r.events.map(S=>S.time?`${S.title}, ${Rt(S.time)}`:S.title),...b.map(S=>S.name)].join(", "),className:`phone-day ${f?"chosen":""} ${r.isToday?"today":""} ${r.isCurrentMonth?"":"other-month"} ${E.length?"marked":""}`,style:E.length?{"--own":E[0].holiday?"var(--holiday)":E[0].color||"var(--gold-primary)"}:void 0,children:[E.length>0&&o.jsx("span",{className:"phone-bars","aria-hidden":!0,children:E.map(S=>o.jsx("i",{style:{background:S.holiday?"var(--holiday)":S.color||"var(--gold-primary)"}},S.id))}),k&&o.jsx("span",{className:"phone-icon","aria-hidden":!0,children:k.emoji??o.jsx("img",{src:k.imageUrl,alt:""})}),o.jsx("span",{className:`phone-moon ${Z4.has(v.phase)?"main":""}`,children:o.jsx(Mt,{phase:v.phase,angle:v.angle,style:i.moonIconStyle,size:18,south:p.latitude<0})}),o.jsx("span",{className:`phone-main ${m.language}`,style:{color:N},children:mt(r,g,m.language)}),g==="panchang"&&o.jsx("span",{className:"phone-half",children:rn(r.panchang.tithi.paksha,m.language)}),o.jsx("span",{className:"phone-others",children:s.map(S=>{const O=i[`${S}Settings`],w=Ai(r,S,i);return o.jsxs("span",{className:`phone-other ${S} ${O.language} ${w?"opens":""}`,children:[mt(r,S,O.language),S==="panchang"&&o.jsxs("small",{children:[" ",X4(r.panchang.tithi.paksha,O.language)]})]},S)})}),o.jsx("span",{className:"phone-dots",children:b.map(S=>o.jsx("i",{className:S.calendar},S.name))})]})}),oh={day:"Day",events:"Events",settings:"Settings"};function $4(){const{settings:n,toggleTheme:r}=pe(),i=jf(),[s,c]=z.useState("day"),[d,f]=z.useState(null),[g,m]=z.useState(i),[p,v]=z.useState(null);z.useEffect(()=>Tf(n.theme==="light"),[n.theme]),Kf(b=>{m(b),c("day")});const A=b=>{m(new Date(b)),c("day")};return o.jsxs("div",{className:"h-screen flex flex-col relative z-10",children:[o.jsxs("header",{className:"top-bar no-print",children:[o.jsx("h1",{children:"Celestial Calendar"}),o.jsx("nav",{"aria-label":"Panels",children:Object.keys(oh).map(b=>o.jsxs("button",{type:"button","aria-pressed":s===b,onClick:()=>{f(null),c(s===b&&!(b==="settings"&&d)?null:b)},children:[o.jsx(Ra,{name:b,size:18}),oh[b]]},b))}),o.jsx("button",{type:"button",className:"round",onClick:r,"aria-label":n.theme==="dark"?"Use the light theme":"Use the dark theme",children:o.jsx(Ra,{name:n.theme==="dark"?"light":"dark",size:20})})]}),o.jsxs("main",{className:"flex flex-1 min-h-0",children:[s&&o.jsxs("aside",{className:"side-panel no-print","aria-label":oh[s],children:[s==="day"&&o.jsx(xf,{date:g,onAddEvent:()=>v("new"),onEditEvent:v}),s==="events"&&o.jsx(Rf,{today:i,onDay:A,onAdd:()=>v("new"),onEdit:v,onHolidays:()=>{c("settings"),f("holidays")}}),s==="settings"&&o.jsx(_f,{page:d,onPage:f})]}),o.jsxs("div",{className:"flex-1 min-w-0 overflow-y-auto p-5",children:[o.jsx("div",{className:"max-w-6xl mx-auto no-print wide-sky",children:o.jsx(Sh,{date:g,settings:n,short:!0,legend:s!=="day"})}),o.jsx("div",{className:"max-w-6xl mx-auto",children:o.jsx(l5,{onDaySelect:A,selectedDate:g,onCalendars:()=>{c("settings"),f(null)}})})]})]}),o.jsx(Pf,{isOpen:p!==null,onClose:()=>v(null),selectedDate:g,editEvent:p==="new"?null:p})]})}function a9(){const n="(max-width: 1023px)",[r,i]=z.useState(()=>window.matchMedia(n).matches);return z.useEffect(()=>{const s=window.matchMedia(n),c=d=>i(d.matches);return s.addEventListener("change",c),()=>s.removeEventListener("change",c)},[]),r}function e9(){return a6(),a9()?o.jsx(_4,{}):o.jsx($4,{})}function t9(){return o.jsx(K3,{children:o.jsx(U3,{children:o.jsx(e9,{})})})}v3.createRoot(document.getElementById("root")).render(o.jsx(z.StrictMode,{children:o.jsx(t9,{})}));
