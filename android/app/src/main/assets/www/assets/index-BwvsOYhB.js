(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))s(h);new MutationObserver(h=>{for(const d of h)if(d.type==="childList")for(const g of d.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&s(g)}).observe(document,{childList:!0,subtree:!0});function i(h){const d={};return h.integrity&&(d.integrity=h.integrity),h.referrerPolicy&&(d.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?d.credentials="include":h.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(h){if(h.ep)return;h.ep=!0;const d=i(h);fetch(h.href,d)}})();var q5=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function T0(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Eo={exports:{}},gi={};var T2;function k0(){if(T2)return gi;T2=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function i(s,h,d){var g=null;if(d!==void 0&&(g=""+d),h.key!==void 0&&(g=""+h.key),"key"in h){d={};for(var m in h)m!=="key"&&(d[m]=h[m])}else d=h;return h=d.ref,{$$typeof:r,type:s,key:g,ref:h!==void 0?h:null,props:d}}return gi.Fragment=o,gi.jsx=i,gi.jsxs=i,gi}var k2;function C0(){return k2||(k2=1,Eo.exports=k0()),Eo.exports}var c=C0(),Ro={exports:{}},ca={};var C2;function D0(){if(C2)return ca;C2=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),g=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),j=Symbol.for("react.activity"),A=Symbol.iterator;function k(N){return N===null||typeof N!="object"?null:(N=A&&N[A]||N["@@iterator"],typeof N=="function"?N:null)}var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,w={};function z(N,E,X){this.props=N,this.context=E,this.refs=w,this.updater=X||B}z.prototype.isReactComponent={},z.prototype.setState=function(N,E){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,E,"setState")},z.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function Y(){}Y.prototype=z.prototype;function G(N,E,X){this.props=N,this.context=E,this.refs=w,this.updater=X||B}var aa=G.prototype=new Y;aa.constructor=G,L(aa,z.prototype),aa.isPureReactComponent=!0;var S=Array.isArray;function q(){}var I={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function J(N,E,X){var Q=X.ref;return{$$typeof:r,type:N,key:E,ref:Q!==void 0?Q:null,props:X}}function la(N,E){return J(N.type,E,N.props)}function sa(N){return typeof N=="object"&&N!==null&&N.$$typeof===r}function ra(N){var E={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(X){return E[X]})}var oa=/\/+/g;function Fa(N,E){return typeof N=="object"&&N!==null&&N.key!=null?ra(""+N.key):E.toString(36)}function $a(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(q,q):(N.status="pending",N.then(function(E){N.status==="pending"&&(N.status="fulfilled",N.value=E)},function(E){N.status==="pending"&&(N.status="rejected",N.reason=E)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function U(N,E,X,Q,ua){var ha=typeof N;(ha==="undefined"||ha==="boolean")&&(N=null);var Sa=!1;if(N===null)Sa=!0;else switch(ha){case"bigint":case"string":case"number":Sa=!0;break;case"object":switch(N.$$typeof){case r:case o:Sa=!0;break;case b:return Sa=N._init,U(Sa(N._payload),E,X,Q,ua)}}if(Sa)return ua=ua(N),Sa=Q===""?"."+Fa(N,0):Q,S(ua)?(X="",Sa!=null&&(X=Sa.replace(oa,"$&/")+"/"),U(ua,E,X,"",function(Ea){return Ea})):ua!=null&&(sa(ua)&&(ua=la(ua,X+(ua.key==null||N&&N.key===ua.key?"":(""+ua.key).replace(oa,"$&/")+"/")+Sa)),E.push(ua)),1;Sa=0;var te=Q===""?".":Q+":";if(S(N))for(var V=0;V<N.length;V++)Q=N[V],ha=te+Fa(Q,V),Sa+=U(Q,E,X,ha,ua);else if(V=k(N),typeof V=="function")for(N=V.call(N),V=0;!(Q=N.next()).done;)Q=Q.value,ha=te+Fa(Q,V++),Sa+=U(Q,E,X,ha,ua);else if(ha==="object"){if(typeof N.then=="function")return U($a(N),E,X,Q,ua);throw E=String(N),Error("Objects are not valid as a React child (found: "+(E==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":E)+"). If you meant to render a collection of children, use an array instead.")}return Sa}function Z(N,E,X){if(N==null)return N;var Q=[],ua=0;return U(N,Q,"","",function(ha){return E.call(X,ha,ua++)}),Q}function na(N){if(N._status===-1){var E=N._result;E=E(),E.then(function(X){(N._status===0||N._status===-1)&&(N._status=1,N._result=X)},function(X){(N._status===0||N._status===-1)&&(N._status=2,N._result=X)}),N._status===-1&&(N._status=0,N._result=E)}if(N._status===1)return N._result.default;throw N._result}var ma=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var E=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(E))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)},Ma={map:Z,forEach:function(N,E,X){Z(N,function(){E.apply(this,arguments)},X)},count:function(N){var E=0;return Z(N,function(){E++}),E},toArray:function(N){return Z(N,function(E){return E})||[]},only:function(N){if(!sa(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return ca.Activity=j,ca.Children=Ma,ca.Component=z,ca.Fragment=i,ca.Profiler=h,ca.PureComponent=G,ca.StrictMode=s,ca.Suspense=p,ca.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,ca.__COMPILER_RUNTIME={__proto__:null,c:function(N){return I.H.useMemoCache(N)}},ca.cache=function(N){return function(){return N.apply(null,arguments)}},ca.cacheSignal=function(){return null},ca.cloneElement=function(N,E,X){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var Q=L({},N.props),ua=N.key;if(E!=null)for(ha in E.key!==void 0&&(ua=""+E.key),E)!W.call(E,ha)||ha==="key"||ha==="__self"||ha==="__source"||ha==="ref"&&E.ref===void 0||(Q[ha]=E[ha]);var ha=arguments.length-2;if(ha===1)Q.children=X;else if(1<ha){for(var Sa=Array(ha),te=0;te<ha;te++)Sa[te]=arguments[te+2];Q.children=Sa}return J(N.type,ua,Q)},ca.createContext=function(N){return N={$$typeof:g,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:d,_context:N},N},ca.createElement=function(N,E,X){var Q,ua={},ha=null;if(E!=null)for(Q in E.key!==void 0&&(ha=""+E.key),E)W.call(E,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(ua[Q]=E[Q]);var Sa=arguments.length-2;if(Sa===1)ua.children=X;else if(1<Sa){for(var te=Array(Sa),V=0;V<Sa;V++)te[V]=arguments[V+2];ua.children=te}if(N&&N.defaultProps)for(Q in Sa=N.defaultProps,Sa)ua[Q]===void 0&&(ua[Q]=Sa[Q]);return J(N,ha,ua)},ca.createRef=function(){return{current:null}},ca.forwardRef=function(N){return{$$typeof:m,render:N}},ca.isValidElement=sa,ca.lazy=function(N){return{$$typeof:b,_payload:{_status:-1,_result:N},_init:na}},ca.memo=function(N,E){return{$$typeof:y,type:N,compare:E===void 0?null:E}},ca.startTransition=function(N){var E=I.T,X={};I.T=X;try{var Q=N(),ua=I.S;ua!==null&&ua(X,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(q,ma)}catch(ha){ma(ha)}finally{E!==null&&X.types!==null&&(E.types=X.types),I.T=E}},ca.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},ca.use=function(N){return I.H.use(N)},ca.useActionState=function(N,E,X){return I.H.useActionState(N,E,X)},ca.useCallback=function(N,E){return I.H.useCallback(N,E)},ca.useContext=function(N){return I.H.useContext(N)},ca.useDebugValue=function(){},ca.useDeferredValue=function(N,E){return I.H.useDeferredValue(N,E)},ca.useEffect=function(N,E){return I.H.useEffect(N,E)},ca.useEffectEvent=function(N){return I.H.useEffectEvent(N)},ca.useId=function(){return I.H.useId()},ca.useImperativeHandle=function(N,E,X){return I.H.useImperativeHandle(N,E,X)},ca.useInsertionEffect=function(N,E){return I.H.useInsertionEffect(N,E)},ca.useLayoutEffect=function(N,E){return I.H.useLayoutEffect(N,E)},ca.useMemo=function(N,E){return I.H.useMemo(N,E)},ca.useOptimistic=function(N,E){return I.H.useOptimistic(N,E)},ca.useReducer=function(N,E,X){return I.H.useReducer(N,E,X)},ca.useRef=function(N){return I.H.useRef(N)},ca.useState=function(N){return I.H.useState(N)},ca.useSyncExternalStore=function(N,E,X){return I.H.useSyncExternalStore(N,E,X)},ca.useTransition=function(){return I.H.useTransition()},ca.version="19.2.3",ca}var D2;function hc(){return D2||(D2=1,Ro.exports=D0()),Ro.exports}var O=hc(),wo={exports:{}},yi={},Uo={exports:{}},Po={};var B2;function B0(){return B2||(B2=1,(function(r){function o(U,Z){var na=U.length;U.push(Z);a:for(;0<na;){var ma=na-1>>>1,Ma=U[ma];if(0<h(Ma,Z))U[ma]=Z,U[na]=Ma,na=ma;else break a}}function i(U){return U.length===0?null:U[0]}function s(U){if(U.length===0)return null;var Z=U[0],na=U.pop();if(na!==Z){U[0]=na;a:for(var ma=0,Ma=U.length,N=Ma>>>1;ma<N;){var E=2*(ma+1)-1,X=U[E],Q=E+1,ua=U[Q];if(0>h(X,na))Q<Ma&&0>h(ua,X)?(U[ma]=ua,U[Q]=na,ma=Q):(U[ma]=X,U[E]=na,ma=E);else if(Q<Ma&&0>h(ua,na))U[ma]=ua,U[Q]=na,ma=Q;else break a}}return Z}function h(U,Z){var na=U.sortIndex-Z.sortIndex;return na!==0?na:U.id-Z.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;r.unstable_now=function(){return d.now()}}else{var g=Date,m=g.now();r.unstable_now=function(){return g.now()-m}}var p=[],y=[],b=1,j=null,A=3,k=!1,B=!1,L=!1,w=!1,z=typeof setTimeout=="function"?setTimeout:null,Y=typeof clearTimeout=="function"?clearTimeout:null,G=typeof setImmediate<"u"?setImmediate:null;function aa(U){for(var Z=i(y);Z!==null;){if(Z.callback===null)s(y);else if(Z.startTime<=U)s(y),Z.sortIndex=Z.expirationTime,o(p,Z);else break;Z=i(y)}}function S(U){if(L=!1,aa(U),!B)if(i(p)!==null)B=!0,q||(q=!0,ra());else{var Z=i(y);Z!==null&&$a(S,Z.startTime-U)}}var q=!1,I=-1,W=5,J=-1;function la(){return w?!0:!(r.unstable_now()-J<W)}function sa(){if(w=!1,q){var U=r.unstable_now();J=U;var Z=!0;try{a:{B=!1,L&&(L=!1,Y(I),I=-1),k=!0;var na=A;try{e:{for(aa(U),j=i(p);j!==null&&!(j.expirationTime>U&&la());){var ma=j.callback;if(typeof ma=="function"){j.callback=null,A=j.priorityLevel;var Ma=ma(j.expirationTime<=U);if(U=r.unstable_now(),typeof Ma=="function"){j.callback=Ma,aa(U),Z=!0;break e}j===i(p)&&s(p),aa(U)}else s(p);j=i(p)}if(j!==null)Z=!0;else{var N=i(y);N!==null&&$a(S,N.startTime-U),Z=!1}}break a}finally{j=null,A=na,k=!1}Z=void 0}}finally{Z?ra():q=!1}}}var ra;if(typeof G=="function")ra=function(){G(sa)};else if(typeof MessageChannel<"u"){var oa=new MessageChannel,Fa=oa.port2;oa.port1.onmessage=sa,ra=function(){Fa.postMessage(null)}}else ra=function(){z(sa,0)};function $a(U,Z){I=z(function(){U(r.unstable_now())},Z)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(U){U.callback=null},r.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<U?Math.floor(1e3/U):5},r.unstable_getCurrentPriorityLevel=function(){return A},r.unstable_next=function(U){switch(A){case 1:case 2:case 3:var Z=3;break;default:Z=A}var na=A;A=Z;try{return U()}finally{A=na}},r.unstable_requestPaint=function(){w=!0},r.unstable_runWithPriority=function(U,Z){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var na=A;A=U;try{return Z()}finally{A=na}},r.unstable_scheduleCallback=function(U,Z,na){var ma=r.unstable_now();switch(typeof na=="object"&&na!==null?(na=na.delay,na=typeof na=="number"&&0<na?ma+na:ma):na=ma,U){case 1:var Ma=-1;break;case 2:Ma=250;break;case 5:Ma=1073741823;break;case 4:Ma=1e4;break;default:Ma=5e3}return Ma=na+Ma,U={id:b++,callback:Z,priorityLevel:U,startTime:na,expirationTime:Ma,sortIndex:-1},na>ma?(U.sortIndex=na,o(y,U),i(p)===null&&U===i(y)&&(L?(Y(I),I=-1):L=!0,$a(S,na-ma))):(U.sortIndex=Ma,o(p,U),B||k||(B=!0,q||(q=!0,ra()))),U},r.unstable_shouldYield=la,r.unstable_wrapCallback=function(U){var Z=A;return function(){var na=A;A=Z;try{return U.apply(this,arguments)}finally{A=na}}}})(Po)),Po}var K2;function K0(){return K2||(K2=1,Uo.exports=B0()),Uo.exports}var Oo={exports:{}},oe={};var z2;function z0(){if(z2)return oe;z2=1;var r=hc();function o(p){var y="https://react.dev/errors/"+p;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)y+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+p+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(o(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},h=Symbol.for("react.portal");function d(p,y,b){var j=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:j==null?null:""+j,children:p,containerInfo:y,implementation:b}}var g=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(p,y){if(p==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,oe.createPortal=function(p,y){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(o(299));return d(p,y,null,b)},oe.flushSync=function(p){var y=g.T,b=s.p;try{if(g.T=null,s.p=2,p)return p()}finally{g.T=y,s.p=b,s.d.f()}},oe.preconnect=function(p,y){typeof p=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,s.d.C(p,y))},oe.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},oe.preinit=function(p,y){if(typeof p=="string"&&y&&typeof y.as=="string"){var b=y.as,j=m(b,y.crossOrigin),A=typeof y.integrity=="string"?y.integrity:void 0,k=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;b==="style"?s.d.S(p,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:j,integrity:A,fetchPriority:k}):b==="script"&&s.d.X(p,{crossOrigin:j,integrity:A,fetchPriority:k,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},oe.preinitModule=function(p,y){if(typeof p=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var b=m(y.as,y.crossOrigin);s.d.M(p,{crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&s.d.M(p)},oe.preload=function(p,y){if(typeof p=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var b=y.as,j=m(b,y.crossOrigin);s.d.L(p,b,{crossOrigin:j,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},oe.preloadModule=function(p,y){if(typeof p=="string")if(y){var b=m(y.as,y.crossOrigin);s.d.m(p,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else s.d.m(p)},oe.requestFormReset=function(p){s.d.r(p)},oe.unstable_batchedUpdates=function(p,y){return p(y)},oe.useFormState=function(p,y,b){return g.H.useFormState(p,y,b)},oe.useFormStatus=function(){return g.H.useHostTransitionStatus()},oe.version="19.2.3",oe}var E2;function E0(){if(E2)return Oo.exports;E2=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),Oo.exports=z0(),Oo.exports}var R2;function R0(){if(R2)return yi;R2=1;var r=K0(),o=hc(),i=E0();function s(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function d(a){var e=a,t=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;while(a)}return e.tag===3?t:null}function g(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function m(a){if(a.tag===31){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function p(a){if(d(a)!==a)throw Error(s(188))}function y(a){var e=a.alternate;if(!e){if(e=d(a),e===null)throw Error(s(188));return e!==a?null:a}for(var t=a,n=e;;){var l=t.return;if(l===null)break;var u=l.alternate;if(u===null){if(n=l.return,n!==null){t=n;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===t)return p(l),a;if(u===n)return p(l),e;u=u.sibling}throw Error(s(188))}if(t.return!==n.return)t=l,n=u;else{for(var f=!1,v=l.child;v;){if(v===t){f=!0,t=l,n=u;break}if(v===n){f=!0,n=l,t=u;break}v=v.sibling}if(!f){for(v=u.child;v;){if(v===t){f=!0,t=u,n=l;break}if(v===n){f=!0,n=u,t=l;break}v=v.sibling}if(!f)throw Error(s(189))}}if(t.alternate!==n)throw Error(s(190))}if(t.tag!==3)throw Error(s(188));return t.stateNode.current===t?a:e}function b(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=b(a),e!==null)return e;a=a.sibling}return null}var j=Object.assign,A=Symbol.for("react.element"),k=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),w=Symbol.for("react.strict_mode"),z=Symbol.for("react.profiler"),Y=Symbol.for("react.consumer"),G=Symbol.for("react.context"),aa=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),J=Symbol.for("react.activity"),la=Symbol.for("react.memo_cache_sentinel"),sa=Symbol.iterator;function ra(a){return a===null||typeof a!="object"?null:(a=sa&&a[sa]||a["@@iterator"],typeof a=="function"?a:null)}var oa=Symbol.for("react.client.reference");function Fa(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===oa?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case L:return"Fragment";case z:return"Profiler";case w:return"StrictMode";case S:return"Suspense";case q:return"SuspenseList";case J:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case B:return"Portal";case G:return a.displayName||"Context";case Y:return(a._context.displayName||"Context")+".Consumer";case aa:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case I:return e=a.displayName||null,e!==null?e:Fa(a.type)||"Memo";case W:e=a._payload,a=a._init;try{return Fa(a(e))}catch{}}return null}var $a=Array.isArray,U=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,na={pending:!1,data:null,method:null,action:null},ma=[],Ma=-1;function N(a){return{current:a}}function E(a){0>Ma||(a.current=ma[Ma],ma[Ma]=null,Ma--)}function X(a,e){Ma++,ma[Ma]=a.current,a.current=e}var Q=N(null),ua=N(null),ha=N(null),Sa=N(null);function te(a,e){switch(X(ha,e),X(ua,a),X(Q,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?Q1(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=Q1(e),a=W1(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}E(Q),X(Q,a)}function V(){E(Q),E(ua),E(ha)}function Ea(a){a.memoizedState!==null&&X(Sa,a);var e=Q.current,t=W1(e,a.type);e!==t&&(X(ua,a),X(Q,t))}function ze(a){ua.current===a&&(E(Q),E(ua)),Sa.current===a&&(E(Sa),hi._currentValue=na)}var Sl,Nc;function an(a){if(Sl===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Sl=e&&e[1]||"",Nc=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Sl+a+Nc}var gu=!1;function yu(a,e){if(!a||gu)return"";gu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var _=function(){throw Error()};if(Object.defineProperty(_.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_,[])}catch(R){var K=R}Reflect.construct(a,[],_)}else{try{_.call()}catch(R){K=R}a.call(_.prototype)}}else{try{throw Error()}catch(R){K=R}(_=a())&&typeof _.catch=="function"&&_.catch(function(){})}}catch(R){if(R&&K&&typeof R.stack=="string")return[R.stack,K.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=n.DetermineComponentFrameRoot(),f=u[0],v=u[1];if(f&&v){var M=f.split(`
`),D=v.split(`
`);for(l=n=0;n<M.length&&!M[n].includes("DetermineComponentFrameRoot");)n++;for(;l<D.length&&!D[l].includes("DetermineComponentFrameRoot");)l++;if(n===M.length||l===D.length)for(n=M.length-1,l=D.length-1;1<=n&&0<=l&&M[n]!==D[l];)l--;for(;1<=n&&0<=l;n--,l--)if(M[n]!==D[l]){if(n!==1||l!==1)do if(n--,l--,0>l||M[n]!==D[l]){var P=`
`+M[n].replace(" at new "," at ");return a.displayName&&P.includes("<anonymous>")&&(P=P.replace("<anonymous>",a.displayName)),P}while(1<=n&&0<=l);break}}}finally{gu=!1,Error.prepareStackTrace=t}return(t=a?a.displayName||a.name:"")?an(t):""}function tf(a,e){switch(a.tag){case 26:case 27:case 5:return an(a.type);case 16:return an("Lazy");case 13:return a.child!==e&&e!==null?an("Suspense Fallback"):an("Suspense");case 19:return an("SuspenseList");case 0:case 15:return yu(a.type,!1);case 11:return yu(a.type.render,!1);case 1:return yu(a.type,!0);case 31:return an("Activity");default:return""}}function Tc(a){try{var e="",t=null;do e+=tf(a,t),t=a,a=a.return;while(a);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var pu=Object.prototype.hasOwnProperty,vu=r.unstable_scheduleCallback,bu=r.unstable_cancelCallback,nf=r.unstable_shouldYield,lf=r.unstable_requestPaint,Me=r.unstable_now,rf=r.unstable_getCurrentPriorityLevel,kc=r.unstable_ImmediatePriority,Cc=r.unstable_UserBlockingPriority,Bi=r.unstable_NormalPriority,uf=r.unstable_LowPriority,Dc=r.unstable_IdlePriority,sf=r.log,of=r.unstable_setDisableYieldValue,Al=null,Se=null;function Nt(a){if(typeof sf=="function"&&of(a),Se&&typeof Se.setStrictMode=="function")try{Se.setStrictMode(Al,a)}catch{}}var Ae=Math.clz32?Math.clz32:df,cf=Math.log,hf=Math.LN2;function df(a){return a>>>=0,a===0?32:31-(cf(a)/hf|0)|0}var Ki=256,zi=262144,Ei=4194304;function en(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return a&261888;case 262144:case 524288:case 1048576:case 2097152:return a&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function Ri(a,e,t){var n=a.pendingLanes;if(n===0)return 0;var l=0,u=a.suspendedLanes,f=a.pingedLanes;a=a.warmLanes;var v=n&134217727;return v!==0?(n=v&~u,n!==0?l=en(n):(f&=v,f!==0?l=en(f):t||(t=v&~a,t!==0&&(l=en(t))))):(v=n&~u,v!==0?l=en(v):f!==0?l=en(f):t||(t=n&~a,t!==0&&(l=en(t)))),l===0?0:e!==0&&e!==l&&(e&u)===0&&(u=l&-l,t=e&-e,u>=t||u===32&&(t&4194048)!==0)?e:l}function xl(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function ff(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bc(){var a=Ei;return Ei<<=1,(Ei&62914560)===0&&(Ei=4194304),a}function ju(a){for(var e=[],t=0;31>t;t++)e.push(a);return e}function Nl(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function mf(a,e,t,n,l,u){var f=a.pendingLanes;a.pendingLanes=t,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=t,a.entangledLanes&=t,a.errorRecoveryDisabledLanes&=t,a.shellSuspendCounter=0;var v=a.entanglements,M=a.expirationTimes,D=a.hiddenUpdates;for(t=f&~t;0<t;){var P=31-Ae(t),_=1<<P;v[P]=0,M[P]=-1;var K=D[P];if(K!==null)for(D[P]=null,P=0;P<K.length;P++){var R=K[P];R!==null&&(R.lane&=-536870913)}t&=~_}n!==0&&Kc(a,n,0),u!==0&&l===0&&a.tag!==0&&(a.suspendedLanes|=u&~(f&~e))}function Kc(a,e,t){a.pendingLanes|=e,a.suspendedLanes&=~e;var n=31-Ae(e);a.entangledLanes|=e,a.entanglements[n]=a.entanglements[n]|1073741824|t&261930}function zc(a,e){var t=a.entangledLanes|=e;for(a=a.entanglements;t;){var n=31-Ae(t),l=1<<n;l&e|a[n]&e&&(a[n]|=e),t&=~l}}function Ec(a,e){var t=e&-e;return t=(t&42)!==0?1:Mu(t),(t&(a.suspendedLanes|e))!==0?0:t}function Mu(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Su(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function Rc(){var a=Z.p;return a!==0?a:(a=window.event,a===void 0?32:b2(a.type))}function wc(a,e){var t=Z.p;try{return Z.p=a,e()}finally{Z.p=t}}var Tt=Math.random().toString(36).slice(2),ne="__reactFiber$"+Tt,me="__reactProps$"+Tt,Cn="__reactContainer$"+Tt,Au="__reactEvents$"+Tt,gf="__reactListeners$"+Tt,yf="__reactHandles$"+Tt,Uc="__reactResources$"+Tt,Tl="__reactMarker$"+Tt;function xu(a){delete a[ne],delete a[me],delete a[Au],delete a[gf],delete a[yf]}function Dn(a){var e=a[ne];if(e)return e;for(var t=a.parentNode;t;){if(e=t[Cn]||t[ne]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(a=n2(a);a!==null;){if(t=a[ne])return t;a=n2(a)}return e}a=t,t=a.parentNode}return null}function Bn(a){if(a=a[ne]||a[Cn]){var e=a.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return a}return null}function kl(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(s(33))}function Kn(a){var e=a[Uc];return e||(e=a[Uc]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ia(a){a[Tl]=!0}var Pc=new Set,Oc={};function tn(a,e){zn(a,e),zn(a+"Capture",e)}function zn(a,e){for(Oc[a]=e,a=0;a<e.length;a++)Pc.add(e[a])}var pf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Gc={},Hc={};function vf(a){return pu.call(Hc,a)?!0:pu.call(Gc,a)?!1:pf.test(a)?Hc[a]=!0:(Gc[a]=!0,!1)}function wi(a,e,t){if(vf(e))if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+t)}}function Ui(a,e,t){if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+t)}}function lt(a,e,t,n){if(n===null)a.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(t);return}a.setAttributeNS(e,t,""+n)}}function Ee(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function Lc(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function bf(a,e,t){var n=Object.getOwnPropertyDescriptor(a.constructor.prototype,e);if(!a.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,u=n.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return l.call(this)},set:function(f){t=""+f,u.call(this,f)}}),Object.defineProperty(a,e,{enumerable:n.enumerable}),{getValue:function(){return t},setValue:function(f){t=""+f},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function Nu(a){if(!a._valueTracker){var e=Lc(a)?"checked":"value";a._valueTracker=bf(a,e,""+a[e])}}function _c(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var t=e.getValue(),n="";return a&&(n=Lc(a)?a.checked?"true":"false":a.value),a=n,a!==t?(e.setValue(a),!0):!1}function Pi(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var jf=/[\n"\\]/g;function Re(a){return a.replace(jf,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Tu(a,e,t,n,l,u,f,v){a.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?a.type=f:a.removeAttribute("type"),e!=null?f==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+Ee(e)):a.value!==""+Ee(e)&&(a.value=""+Ee(e)):f!=="submit"&&f!=="reset"||a.removeAttribute("value"),e!=null?ku(a,f,Ee(e)):t!=null?ku(a,f,Ee(t)):n!=null&&a.removeAttribute("value"),l==null&&u!=null&&(a.defaultChecked=!!u),l!=null&&(a.checked=l&&typeof l!="function"&&typeof l!="symbol"),v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?a.name=""+Ee(v):a.removeAttribute("name")}function Jc(a,e,t,n,l,u,f,v){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(a.type=u),e!=null||t!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){Nu(a);return}t=t!=null?""+Ee(t):"",e=e!=null?""+Ee(e):t,v||e===a.value||(a.value=e),a.defaultValue=e}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,a.checked=v?a.checked:!!n,a.defaultChecked=!!n,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(a.name=f),Nu(a)}function ku(a,e,t){e==="number"&&Pi(a.ownerDocument)===a||a.defaultValue===""+t||(a.defaultValue=""+t)}function En(a,e,t,n){if(a=a.options,e){e={};for(var l=0;l<t.length;l++)e["$"+t[l]]=!0;for(t=0;t<a.length;t++)l=e.hasOwnProperty("$"+a[t].value),a[t].selected!==l&&(a[t].selected=l),l&&n&&(a[t].defaultSelected=!0)}else{for(t=""+Ee(t),e=null,l=0;l<a.length;l++){if(a[l].value===t){a[l].selected=!0,n&&(a[l].defaultSelected=!0);return}e!==null||a[l].disabled||(e=a[l])}e!==null&&(e.selected=!0)}}function Yc(a,e,t){if(e!=null&&(e=""+Ee(e),e!==a.value&&(a.value=e),t==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=t!=null?""+Ee(t):""}function qc(a,e,t,n){if(e==null){if(n!=null){if(t!=null)throw Error(s(92));if($a(n)){if(1<n.length)throw Error(s(93));n=n[0]}t=n}t==null&&(t=""),e=t}t=Ee(e),a.defaultValue=t,n=a.textContent,n===t&&n!==""&&n!==null&&(a.value=n),Nu(a)}function Rn(a,e){if(e){var t=a.firstChild;if(t&&t===a.lastChild&&t.nodeType===3){t.nodeValue=e;return}}a.textContent=e}var Mf=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Vc(a,e,t){var n=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?n?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":n?a.setProperty(e,t):typeof t!="number"||t===0||Mf.has(e)?e==="float"?a.cssFloat=t:a[e]=(""+t).trim():a[e]=t+"px"}function Zc(a,e,t){if(e!=null&&typeof e!="object")throw Error(s(62));if(a=a.style,t!=null){for(var n in t)!t.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?a.setProperty(n,""):n==="float"?a.cssFloat="":a[n]="");for(var l in e)n=e[l],e.hasOwnProperty(l)&&t[l]!==n&&Vc(a,l,n)}else for(var u in e)e.hasOwnProperty(u)&&Vc(a,u,e[u])}function Cu(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sf=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Af=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Oi(a){return Af.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}function it(){}var Du=null;function Bu(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var wn=null,Un=null;function Xc(a){var e=Bn(a);if(e&&(a=e.stateNode)){var t=a[me]||null;a:switch(a=e.stateNode,e.type){case"input":if(Tu(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=a;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Re(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var n=t[e];if(n!==a&&n.form===a.form){var l=n[me]||null;if(!l)throw Error(s(90));Tu(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<t.length;e++)n=t[e],n.form===a.form&&_c(n)}break a;case"textarea":Yc(a,t.value,t.defaultValue);break a;case"select":e=t.value,e!=null&&En(a,!!t.multiple,e,!1)}}}var Ku=!1;function Qc(a,e,t){if(Ku)return a(e,t);Ku=!0;try{var n=a(e);return n}finally{if(Ku=!1,(wn!==null||Un!==null)&&(Nr(),wn&&(e=wn,a=Un,Un=wn=null,Xc(e),a)))for(e=0;e<a.length;e++)Xc(a[e])}}function Cl(a,e){var t=a.stateNode;if(t===null)return null;var n=t[me]||null;if(n===null)return null;t=n[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(a=a.type,n=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!n;break a;default:a=!1}if(a)return null;if(t&&typeof t!="function")throw Error(s(231,e,typeof t));return t}var rt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zu=!1;if(rt)try{var Dl={};Object.defineProperty(Dl,"passive",{get:function(){zu=!0}}),window.addEventListener("test",Dl,Dl),window.removeEventListener("test",Dl,Dl)}catch{zu=!1}var kt=null,Eu=null,Gi=null;function Wc(){if(Gi)return Gi;var a,e=Eu,t=e.length,n,l="value"in kt?kt.value:kt.textContent,u=l.length;for(a=0;a<t&&e[a]===l[a];a++);var f=t-a;for(n=1;n<=f&&e[t-n]===l[u-n];n++);return Gi=l.slice(a,1<n?1-n:void 0)}function Hi(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function Li(){return!0}function Fc(){return!1}function ge(a){function e(t,n,l,u,f){this._reactName=t,this._targetInst=l,this.type=n,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var v in a)a.hasOwnProperty(v)&&(t=a[v],this[v]=t?t(u):u[v]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Li:Fc,this.isPropagationStopped=Fc,this}return j(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Li)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Li)},persist:function(){},isPersistent:Li}),e}var nn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_i=ge(nn),Bl=j({},nn,{view:0,detail:0}),xf=ge(Bl),Ru,wu,Kl,Ji=j({},Bl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pu,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==Kl&&(Kl&&a.type==="mousemove"?(Ru=a.screenX-Kl.screenX,wu=a.screenY-Kl.screenY):wu=Ru=0,Kl=a),Ru)},movementY:function(a){return"movementY"in a?a.movementY:wu}}),$c=ge(Ji),Nf=j({},Ji,{dataTransfer:0}),Tf=ge(Nf),kf=j({},Bl,{relatedTarget:0}),Uu=ge(kf),Cf=j({},nn,{animationName:0,elapsedTime:0,pseudoElement:0}),Df=ge(Cf),Bf=j({},nn,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),Kf=ge(Bf),zf=j({},nn,{data:0}),Ic=ge(zf),Ef={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Uf(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=wf[a])?!!e[a]:!1}function Pu(){return Uf}var Pf=j({},Bl,{key:function(a){if(a.key){var e=Ef[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=Hi(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?Rf[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pu,charCode:function(a){return a.type==="keypress"?Hi(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?Hi(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),Of=ge(Pf),Gf=j({},Ji,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ah=ge(Gf),Hf=j({},Bl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pu}),Lf=ge(Hf),_f=j({},nn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jf=ge(_f),Yf=j({},Ji,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),qf=ge(Yf),Vf=j({},nn,{newState:0,oldState:0}),Zf=ge(Vf),Xf=[9,13,27,32],Ou=rt&&"CompositionEvent"in window,zl=null;rt&&"documentMode"in document&&(zl=document.documentMode);var Qf=rt&&"TextEvent"in window&&!zl,eh=rt&&(!Ou||zl&&8<zl&&11>=zl),th=" ",nh=!1;function lh(a,e){switch(a){case"keyup":return Xf.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ih(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var Pn=!1;function Wf(a,e){switch(a){case"compositionend":return ih(e);case"keypress":return e.which!==32?null:(nh=!0,th);case"textInput":return a=e.data,a===th&&nh?null:a;default:return null}}function Ff(a,e){if(Pn)return a==="compositionend"||!Ou&&lh(a,e)?(a=Wc(),Gi=Eu=kt=null,Pn=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return eh&&e.locale!=="ko"?null:e.data;default:return null}}var $f={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rh(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!$f[a.type]:e==="textarea"}function uh(a,e,t,n){wn?Un?Un.push(n):Un=[n]:wn=n,e=zr(e,"onChange"),0<e.length&&(t=new _i("onChange","change",null,t,n),a.push({event:t,listeners:e}))}var El=null,Rl=null;function If(a){J1(a,0)}function Yi(a){var e=kl(a);if(_c(e))return a}function sh(a,e){if(a==="change")return e}var oh=!1;if(rt){var Gu;if(rt){var Hu="oninput"in document;if(!Hu){var ch=document.createElement("div");ch.setAttribute("oninput","return;"),Hu=typeof ch.oninput=="function"}Gu=Hu}else Gu=!1;oh=Gu&&(!document.documentMode||9<document.documentMode)}function hh(){El&&(El.detachEvent("onpropertychange",dh),Rl=El=null)}function dh(a){if(a.propertyName==="value"&&Yi(Rl)){var e=[];uh(e,Rl,a,Bu(a)),Qc(If,e)}}function am(a,e,t){a==="focusin"?(hh(),El=e,Rl=t,El.attachEvent("onpropertychange",dh)):a==="focusout"&&hh()}function em(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return Yi(Rl)}function tm(a,e){if(a==="click")return Yi(e)}function nm(a,e){if(a==="input"||a==="change")return Yi(e)}function lm(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var xe=typeof Object.is=="function"?Object.is:lm;function wl(a,e){if(xe(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var t=Object.keys(a),n=Object.keys(e);if(t.length!==n.length)return!1;for(n=0;n<t.length;n++){var l=t[n];if(!pu.call(e,l)||!xe(a[l],e[l]))return!1}return!0}function fh(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function mh(a,e){var t=fh(a);a=0;for(var n;t;){if(t.nodeType===3){if(n=a+t.textContent.length,a<=e&&n>=e)return{node:t,offset:e-a};a=n}a:{for(;t;){if(t.nextSibling){t=t.nextSibling;break a}t=t.parentNode}t=void 0}t=fh(t)}}function gh(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?gh(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function yh(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=Pi(a.document);e instanceof a.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)a=e.contentWindow;else break;e=Pi(a.document)}return e}function Lu(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var im=rt&&"documentMode"in document&&11>=document.documentMode,On=null,_u=null,Ul=null,Ju=!1;function ph(a,e,t){var n=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ju||On==null||On!==Pi(n)||(n=On,"selectionStart"in n&&Lu(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Ul&&wl(Ul,n)||(Ul=n,n=zr(_u,"onSelect"),0<n.length&&(e=new _i("onSelect","select",null,e,t),a.push({event:e,listeners:n}),e.target=On)))}function ln(a,e){var t={};return t[a.toLowerCase()]=e.toLowerCase(),t["Webkit"+a]="webkit"+e,t["Moz"+a]="moz"+e,t}var Gn={animationend:ln("Animation","AnimationEnd"),animationiteration:ln("Animation","AnimationIteration"),animationstart:ln("Animation","AnimationStart"),transitionrun:ln("Transition","TransitionRun"),transitionstart:ln("Transition","TransitionStart"),transitioncancel:ln("Transition","TransitionCancel"),transitionend:ln("Transition","TransitionEnd")},Yu={},vh={};rt&&(vh=document.createElement("div").style,"AnimationEvent"in window||(delete Gn.animationend.animation,delete Gn.animationiteration.animation,delete Gn.animationstart.animation),"TransitionEvent"in window||delete Gn.transitionend.transition);function rn(a){if(Yu[a])return Yu[a];if(!Gn[a])return a;var e=Gn[a],t;for(t in e)if(e.hasOwnProperty(t)&&t in vh)return Yu[a]=e[t];return a}var bh=rn("animationend"),jh=rn("animationiteration"),Mh=rn("animationstart"),rm=rn("transitionrun"),um=rn("transitionstart"),sm=rn("transitioncancel"),Sh=rn("transitionend"),Ah=new Map,qu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qu.push("scrollEnd");function Ve(a,e){Ah.set(a,e),tn(e,[a])}var qi=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},we=[],Hn=0,Vu=0;function Vi(){for(var a=Hn,e=Vu=Hn=0;e<a;){var t=we[e];we[e++]=null;var n=we[e];we[e++]=null;var l=we[e];we[e++]=null;var u=we[e];if(we[e++]=null,n!==null&&l!==null){var f=n.pending;f===null?l.next=l:(l.next=f.next,f.next=l),n.pending=l}u!==0&&xh(t,l,u)}}function Zi(a,e,t,n){we[Hn++]=a,we[Hn++]=e,we[Hn++]=t,we[Hn++]=n,Vu|=n,a.lanes|=n,a=a.alternate,a!==null&&(a.lanes|=n)}function Zu(a,e,t,n){return Zi(a,e,t,n),Xi(a)}function un(a,e){return Zi(a,null,null,e),Xi(a)}function xh(a,e,t){a.lanes|=t;var n=a.alternate;n!==null&&(n.lanes|=t);for(var l=!1,u=a.return;u!==null;)u.childLanes|=t,n=u.alternate,n!==null&&(n.childLanes|=t),u.tag===22&&(a=u.stateNode,a===null||a._visibility&1||(l=!0)),a=u,u=u.return;return a.tag===3?(u=a.stateNode,l&&e!==null&&(l=31-Ae(t),a=u.hiddenUpdates,n=a[l],n===null?a[l]=[e]:n.push(e),e.lane=t|536870912),u):null}function Xi(a){if(50<li)throw li=0,to=null,Error(s(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var Ln={};function om(a,e,t,n){this.tag=a,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ne(a,e,t,n){return new om(a,e,t,n)}function Xu(a){return a=a.prototype,!(!a||!a.isReactComponent)}function ut(a,e){var t=a.alternate;return t===null?(t=Ne(a.tag,e,a.key,a.mode),t.elementType=a.elementType,t.type=a.type,t.stateNode=a.stateNode,t.alternate=a,a.alternate=t):(t.pendingProps=e,t.type=a.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=a.flags&65011712,t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=a.sibling,t.index=a.index,t.ref=a.ref,t.refCleanup=a.refCleanup,t}function Nh(a,e){a.flags&=65011714;var t=a.alternate;return t===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,a.type=t.type,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function Qi(a,e,t,n,l,u){var f=0;if(n=a,typeof a=="function")Xu(a)&&(f=1);else if(typeof a=="string")f=m0(a,t,Q.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case J:return a=Ne(31,t,e,l),a.elementType=J,a.lanes=u,a;case L:return sn(t.children,l,u,e);case w:f=8,l|=24;break;case z:return a=Ne(12,t,e,l|2),a.elementType=z,a.lanes=u,a;case S:return a=Ne(13,t,e,l),a.elementType=S,a.lanes=u,a;case q:return a=Ne(19,t,e,l),a.elementType=q,a.lanes=u,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case G:f=10;break a;case Y:f=9;break a;case aa:f=11;break a;case I:f=14;break a;case W:f=16,n=null;break a}f=29,t=Error(s(130,a===null?"null":typeof a,"")),n=null}return e=Ne(f,t,e,l),e.elementType=a,e.type=n,e.lanes=u,e}function sn(a,e,t,n){return a=Ne(7,a,n,e),a.lanes=t,a}function Qu(a,e,t){return a=Ne(6,a,null,e),a.lanes=t,a}function Th(a){var e=Ne(18,null,null,0);return e.stateNode=a,e}function Wu(a,e,t){return e=Ne(4,a.children!==null?a.children:[],a.key,e),e.lanes=t,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var kh=new WeakMap;function Ue(a,e){if(typeof a=="object"&&a!==null){var t=kh.get(a);return t!==void 0?t:(e={value:a,source:e,stack:Tc(e)},kh.set(a,e),e)}return{value:a,source:e,stack:Tc(e)}}var _n=[],Jn=0,Wi=null,Pl=0,Pe=[],Oe=0,Ct=null,We=1,Fe="";function st(a,e){_n[Jn++]=Pl,_n[Jn++]=Wi,Wi=a,Pl=e}function Ch(a,e,t){Pe[Oe++]=We,Pe[Oe++]=Fe,Pe[Oe++]=Ct,Ct=a;var n=We;a=Fe;var l=32-Ae(n)-1;n&=~(1<<l),t+=1;var u=32-Ae(e)+l;if(30<u){var f=l-l%5;u=(n&(1<<f)-1).toString(32),n>>=f,l-=f,We=1<<32-Ae(e)+l|t<<l|n,Fe=u+a}else We=1<<u|t<<l|n,Fe=a}function Fu(a){a.return!==null&&(st(a,1),Ch(a,1,0))}function $u(a){for(;a===Wi;)Wi=_n[--Jn],_n[Jn]=null,Pl=_n[--Jn],_n[Jn]=null;for(;a===Ct;)Ct=Pe[--Oe],Pe[Oe]=null,Fe=Pe[--Oe],Pe[Oe]=null,We=Pe[--Oe],Pe[Oe]=null}function Dh(a,e){Pe[Oe++]=We,Pe[Oe++]=Fe,Pe[Oe++]=Ct,We=e.id,Fe=e.overflow,Ct=a}var le=null,Ra=null,ja=!1,Dt=null,Ge=!1,Iu=Error(s(519));function Bt(a){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ol(Ue(e,a)),Iu}function Bh(a){var e=a.stateNode,t=a.type,n=a.memoizedProps;switch(e[ne]=a,e[me]=n,t){case"dialog":ya("cancel",e),ya("close",e);break;case"iframe":case"object":case"embed":ya("load",e);break;case"video":case"audio":for(t=0;t<ri.length;t++)ya(ri[t],e);break;case"source":ya("error",e);break;case"img":case"image":case"link":ya("error",e),ya("load",e);break;case"details":ya("toggle",e);break;case"input":ya("invalid",e),Jc(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ya("invalid",e);break;case"textarea":ya("invalid",e),qc(e,n.value,n.defaultValue,n.children)}t=n.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||n.suppressHydrationWarning===!0||Z1(e.textContent,t)?(n.popover!=null&&(ya("beforetoggle",e),ya("toggle",e)),n.onScroll!=null&&ya("scroll",e),n.onScrollEnd!=null&&ya("scrollend",e),n.onClick!=null&&(e.onclick=it),e=!0):e=!1,e||Bt(a,!0)}function Kh(a){for(le=a.return;le;)switch(le.tag){case 5:case 31:case 13:Ge=!1;return;case 27:case 3:Ge=!0;return;default:le=le.return}}function Yn(a){if(a!==le)return!1;if(!ja)return Kh(a),ja=!0,!1;var e=a.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=a.type,t=!(t!=="form"&&t!=="button")||vo(a.type,a.memoizedProps)),t=!t),t&&Ra&&Bt(a),Kh(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));Ra=t2(a)}else if(e===31){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));Ra=t2(a)}else e===27?(e=Ra,Yt(a.type)?(a=Ao,Ao=null,Ra=a):Ra=e):Ra=le?Le(a.stateNode.nextSibling):null;return!0}function on(){Ra=le=null,ja=!1}function as(){var a=Dt;return a!==null&&(be===null?be=a:be.push.apply(be,a),Dt=null),a}function Ol(a){Dt===null?Dt=[a]:Dt.push(a)}var es=N(null),cn=null,ot=null;function Kt(a,e,t){X(es,e._currentValue),e._currentValue=t}function ct(a){a._currentValue=es.current,E(es)}function ts(a,e,t){for(;a!==null;){var n=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),a===t)break;a=a.return}}function ns(a,e,t,n){var l=a.child;for(l!==null&&(l.return=a);l!==null;){var u=l.dependencies;if(u!==null){var f=l.child;u=u.firstContext;a:for(;u!==null;){var v=u;u=l;for(var M=0;M<e.length;M++)if(v.context===e[M]){u.lanes|=t,v=u.alternate,v!==null&&(v.lanes|=t),ts(u.return,t,a),n||(f=null);break a}u=v.next}}else if(l.tag===18){if(f=l.return,f===null)throw Error(s(341));f.lanes|=t,u=f.alternate,u!==null&&(u.lanes|=t),ts(f,t,a),f=null}else f=l.child;if(f!==null)f.return=l;else for(f=l;f!==null;){if(f===a){f=null;break}if(l=f.sibling,l!==null){l.return=f.return,f=l;break}f=f.return}l=f}}function qn(a,e,t,n){a=null;for(var l=e,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var f=l.alternate;if(f===null)throw Error(s(387));if(f=f.memoizedProps,f!==null){var v=l.type;xe(l.pendingProps.value,f.value)||(a!==null?a.push(v):a=[v])}}else if(l===Sa.current){if(f=l.alternate,f===null)throw Error(s(387));f.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(a!==null?a.push(hi):a=[hi])}l=l.return}a!==null&&ns(e,a,t,n),e.flags|=262144}function Fi(a){for(a=a.firstContext;a!==null;){if(!xe(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function hn(a){cn=a,ot=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function ie(a){return zh(cn,a)}function $i(a,e){return cn===null&&hn(a),zh(a,e)}function zh(a,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},ot===null){if(a===null)throw Error(s(308));ot=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else ot=ot.next=e;return t}var cm=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(t,n){a.push(n)}};this.abort=function(){e.aborted=!0,a.forEach(function(t){return t()})}},hm=r.unstable_scheduleCallback,dm=r.unstable_NormalPriority,qa={$$typeof:G,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ls(){return{controller:new cm,data:new Map,refCount:0}}function Gl(a){a.refCount--,a.refCount===0&&hm(dm,function(){a.controller.abort()})}var Hl=null,is=0,Vn=0,Zn=null;function fm(a,e){if(Hl===null){var t=Hl=[];is=0,Vn=so(),Zn={status:"pending",value:void 0,then:function(n){t.push(n)}}}return is++,e.then(Eh,Eh),e}function Eh(){if(--is===0&&Hl!==null){Zn!==null&&(Zn.status="fulfilled");var a=Hl;Hl=null,Vn=0,Zn=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function mm(a,e){var t=[],n={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return a.then(function(){n.status="fulfilled",n.value=e;for(var l=0;l<t.length;l++)(0,t[l])(e)},function(l){for(n.status="rejected",n.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),n}var Rh=U.S;U.S=function(a,e){p1=Me(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&fm(a,e),Rh!==null&&Rh(a,e)};var dn=N(null);function rs(){var a=dn.current;return a!==null?a:Ka.pooledCache}function Ii(a,e){e===null?X(dn,dn.current):X(dn,e.pool)}function wh(){var a=rs();return a===null?null:{parent:qa._currentValue,pool:a}}var Xn=Error(s(460)),us=Error(s(474)),ar=Error(s(542)),er={then:function(){}};function Uh(a){return a=a.status,a==="fulfilled"||a==="rejected"}function Ph(a,e,t){switch(t=a[t],t===void 0?a.push(e):t!==e&&(e.then(it,it),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,Gh(a),a;default:if(typeof e.status=="string")e.then(it,it);else{if(a=Ka,a!==null&&100<a.shellSuspendCounter)throw Error(s(482));a=e,a.status="pending",a.then(function(n){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=n}},function(n){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,Gh(a),a}throw mn=e,Xn}}function fn(a){try{var e=a._init;return e(a._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(mn=t,Xn):t}}var mn=null;function Oh(){if(mn===null)throw Error(s(459));var a=mn;return mn=null,a}function Gh(a){if(a===Xn||a===ar)throw Error(s(483))}var Qn=null,Ll=0;function tr(a){var e=Ll;return Ll+=1,Qn===null&&(Qn=[]),Ph(Qn,a,e)}function _l(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function nr(a,e){throw e.$$typeof===A?Error(s(525)):(a=Object.prototype.toString.call(e),Error(s(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function Hh(a){function e(T,x){if(a){var C=T.deletions;C===null?(T.deletions=[x],T.flags|=16):C.push(x)}}function t(T,x){if(!a)return null;for(;x!==null;)e(T,x),x=x.sibling;return null}function n(T){for(var x=new Map;T!==null;)T.key!==null?x.set(T.key,T):x.set(T.index,T),T=T.sibling;return x}function l(T,x){return T=ut(T,x),T.index=0,T.sibling=null,T}function u(T,x,C){return T.index=C,a?(C=T.alternate,C!==null?(C=C.index,C<x?(T.flags|=67108866,x):C):(T.flags|=67108866,x)):(T.flags|=1048576,x)}function f(T){return a&&T.alternate===null&&(T.flags|=67108866),T}function v(T,x,C,H){return x===null||x.tag!==6?(x=Qu(C,T.mode,H),x.return=T,x):(x=l(x,C),x.return=T,x)}function M(T,x,C,H){var ta=C.type;return ta===L?P(T,x,C.props.children,H,C.key):x!==null&&(x.elementType===ta||typeof ta=="object"&&ta!==null&&ta.$$typeof===W&&fn(ta)===x.type)?(x=l(x,C.props),_l(x,C),x.return=T,x):(x=Qi(C.type,C.key,C.props,null,T.mode,H),_l(x,C),x.return=T,x)}function D(T,x,C,H){return x===null||x.tag!==4||x.stateNode.containerInfo!==C.containerInfo||x.stateNode.implementation!==C.implementation?(x=Wu(C,T.mode,H),x.return=T,x):(x=l(x,C.children||[]),x.return=T,x)}function P(T,x,C,H,ta){return x===null||x.tag!==7?(x=sn(C,T.mode,H,ta),x.return=T,x):(x=l(x,C),x.return=T,x)}function _(T,x,C){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return x=Qu(""+x,T.mode,C),x.return=T,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case k:return C=Qi(x.type,x.key,x.props,null,T.mode,C),_l(C,x),C.return=T,C;case B:return x=Wu(x,T.mode,C),x.return=T,x;case W:return x=fn(x),_(T,x,C)}if($a(x)||ra(x))return x=sn(x,T.mode,C,null),x.return=T,x;if(typeof x.then=="function")return _(T,tr(x),C);if(x.$$typeof===G)return _(T,$i(T,x),C);nr(T,x)}return null}function K(T,x,C,H){var ta=x!==null?x.key:null;if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return ta!==null?null:v(T,x,""+C,H);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case k:return C.key===ta?M(T,x,C,H):null;case B:return C.key===ta?D(T,x,C,H):null;case W:return C=fn(C),K(T,x,C,H)}if($a(C)||ra(C))return ta!==null?null:P(T,x,C,H,null);if(typeof C.then=="function")return K(T,x,tr(C),H);if(C.$$typeof===G)return K(T,x,$i(T,C),H);nr(T,C)}return null}function R(T,x,C,H,ta){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return T=T.get(C)||null,v(x,T,""+H,ta);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case k:return T=T.get(H.key===null?C:H.key)||null,M(x,T,H,ta);case B:return T=T.get(H.key===null?C:H.key)||null,D(x,T,H,ta);case W:return H=fn(H),R(T,x,C,H,ta)}if($a(H)||ra(H))return T=T.get(C)||null,P(x,T,H,ta,null);if(typeof H.then=="function")return R(T,x,C,tr(H),ta);if(H.$$typeof===G)return R(T,x,C,$i(x,H),ta);nr(x,H)}return null}function F(T,x,C,H){for(var ta=null,Aa=null,$=x,fa=x=0,ba=null;$!==null&&fa<C.length;fa++){$.index>fa?(ba=$,$=null):ba=$.sibling;var xa=K(T,$,C[fa],H);if(xa===null){$===null&&($=ba);break}a&&$&&xa.alternate===null&&e(T,$),x=u(xa,x,fa),Aa===null?ta=xa:Aa.sibling=xa,Aa=xa,$=ba}if(fa===C.length)return t(T,$),ja&&st(T,fa),ta;if($===null){for(;fa<C.length;fa++)$=_(T,C[fa],H),$!==null&&(x=u($,x,fa),Aa===null?ta=$:Aa.sibling=$,Aa=$);return ja&&st(T,fa),ta}for($=n($);fa<C.length;fa++)ba=R($,T,fa,C[fa],H),ba!==null&&(a&&ba.alternate!==null&&$.delete(ba.key===null?fa:ba.key),x=u(ba,x,fa),Aa===null?ta=ba:Aa.sibling=ba,Aa=ba);return a&&$.forEach(function(Qt){return e(T,Qt)}),ja&&st(T,fa),ta}function ia(T,x,C,H){if(C==null)throw Error(s(151));for(var ta=null,Aa=null,$=x,fa=x=0,ba=null,xa=C.next();$!==null&&!xa.done;fa++,xa=C.next()){$.index>fa?(ba=$,$=null):ba=$.sibling;var Qt=K(T,$,xa.value,H);if(Qt===null){$===null&&($=ba);break}a&&$&&Qt.alternate===null&&e(T,$),x=u(Qt,x,fa),Aa===null?ta=Qt:Aa.sibling=Qt,Aa=Qt,$=ba}if(xa.done)return t(T,$),ja&&st(T,fa),ta;if($===null){for(;!xa.done;fa++,xa=C.next())xa=_(T,xa.value,H),xa!==null&&(x=u(xa,x,fa),Aa===null?ta=xa:Aa.sibling=xa,Aa=xa);return ja&&st(T,fa),ta}for($=n($);!xa.done;fa++,xa=C.next())xa=R($,T,fa,xa.value,H),xa!==null&&(a&&xa.alternate!==null&&$.delete(xa.key===null?fa:xa.key),x=u(xa,x,fa),Aa===null?ta=xa:Aa.sibling=xa,Aa=xa);return a&&$.forEach(function(N0){return e(T,N0)}),ja&&st(T,fa),ta}function Ba(T,x,C,H){if(typeof C=="object"&&C!==null&&C.type===L&&C.key===null&&(C=C.props.children),typeof C=="object"&&C!==null){switch(C.$$typeof){case k:a:{for(var ta=C.key;x!==null;){if(x.key===ta){if(ta=C.type,ta===L){if(x.tag===7){t(T,x.sibling),H=l(x,C.props.children),H.return=T,T=H;break a}}else if(x.elementType===ta||typeof ta=="object"&&ta!==null&&ta.$$typeof===W&&fn(ta)===x.type){t(T,x.sibling),H=l(x,C.props),_l(H,C),H.return=T,T=H;break a}t(T,x);break}else e(T,x);x=x.sibling}C.type===L?(H=sn(C.props.children,T.mode,H,C.key),H.return=T,T=H):(H=Qi(C.type,C.key,C.props,null,T.mode,H),_l(H,C),H.return=T,T=H)}return f(T);case B:a:{for(ta=C.key;x!==null;){if(x.key===ta)if(x.tag===4&&x.stateNode.containerInfo===C.containerInfo&&x.stateNode.implementation===C.implementation){t(T,x.sibling),H=l(x,C.children||[]),H.return=T,T=H;break a}else{t(T,x);break}else e(T,x);x=x.sibling}H=Wu(C,T.mode,H),H.return=T,T=H}return f(T);case W:return C=fn(C),Ba(T,x,C,H)}if($a(C))return F(T,x,C,H);if(ra(C)){if(ta=ra(C),typeof ta!="function")throw Error(s(150));return C=ta.call(C),ia(T,x,C,H)}if(typeof C.then=="function")return Ba(T,x,tr(C),H);if(C.$$typeof===G)return Ba(T,x,$i(T,C),H);nr(T,C)}return typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint"?(C=""+C,x!==null&&x.tag===6?(t(T,x.sibling),H=l(x,C),H.return=T,T=H):(t(T,x),H=Qu(C,T.mode,H),H.return=T,T=H),f(T)):t(T,x)}return function(T,x,C,H){try{Ll=0;var ta=Ba(T,x,C,H);return Qn=null,ta}catch($){if($===Xn||$===ar)throw $;var Aa=Ne(29,$,null,T.mode);return Aa.lanes=H,Aa.return=T,Aa}}}var gn=Hh(!0),Lh=Hh(!1),zt=!1;function ss(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function os(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function Et(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function Rt(a,e,t){var n=a.updateQueue;if(n===null)return null;if(n=n.shared,(Na&2)!==0){var l=n.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),n.pending=e,e=Xi(a),xh(a,null,t),e}return Zi(a,n,e,t),Xi(a)}function Jl(a,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var n=e.lanes;n&=a.pendingLanes,t|=n,e.lanes=t,zc(a,t)}}function cs(a,e){var t=a.updateQueue,n=a.alternate;if(n!==null&&(n=n.updateQueue,t===n)){var l=null,u=null;if(t=t.firstBaseUpdate,t!==null){do{var f={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};u===null?l=u=f:u=u.next=f,t=t.next}while(t!==null);u===null?l=u=e:u=u.next=e}else l=u=e;t={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:n.shared,callbacks:n.callbacks},a.updateQueue=t;return}a=t.lastBaseUpdate,a===null?t.firstBaseUpdate=e:a.next=e,t.lastBaseUpdate=e}var hs=!1;function Yl(){if(hs){var a=Zn;if(a!==null)throw a}}function ql(a,e,t,n){hs=!1;var l=a.updateQueue;zt=!1;var u=l.firstBaseUpdate,f=l.lastBaseUpdate,v=l.shared.pending;if(v!==null){l.shared.pending=null;var M=v,D=M.next;M.next=null,f===null?u=D:f.next=D,f=M;var P=a.alternate;P!==null&&(P=P.updateQueue,v=P.lastBaseUpdate,v!==f&&(v===null?P.firstBaseUpdate=D:v.next=D,P.lastBaseUpdate=M))}if(u!==null){var _=l.baseState;f=0,P=D=M=null,v=u;do{var K=v.lane&-536870913,R=K!==v.lane;if(R?(va&K)===K:(n&K)===K){K!==0&&K===Vn&&(hs=!0),P!==null&&(P=P.next={lane:0,tag:v.tag,payload:v.payload,callback:null,next:null});a:{var F=a,ia=v;K=e;var Ba=t;switch(ia.tag){case 1:if(F=ia.payload,typeof F=="function"){_=F.call(Ba,_,K);break a}_=F;break a;case 3:F.flags=F.flags&-65537|128;case 0:if(F=ia.payload,K=typeof F=="function"?F.call(Ba,_,K):F,K==null)break a;_=j({},_,K);break a;case 2:zt=!0}}K=v.callback,K!==null&&(a.flags|=64,R&&(a.flags|=8192),R=l.callbacks,R===null?l.callbacks=[K]:R.push(K))}else R={lane:K,tag:v.tag,payload:v.payload,callback:v.callback,next:null},P===null?(D=P=R,M=_):P=P.next=R,f|=K;if(v=v.next,v===null){if(v=l.shared.pending,v===null)break;R=v,v=R.next,R.next=null,l.lastBaseUpdate=R,l.shared.pending=null}}while(!0);P===null&&(M=_),l.baseState=M,l.firstBaseUpdate=D,l.lastBaseUpdate=P,u===null&&(l.shared.lanes=0),Gt|=f,a.lanes=f,a.memoizedState=_}}function _h(a,e){if(typeof a!="function")throw Error(s(191,a));a.call(e)}function Jh(a,e){var t=a.callbacks;if(t!==null)for(a.callbacks=null,a=0;a<t.length;a++)_h(t[a],e)}var Wn=N(null),lr=N(0);function Yh(a,e){a=bt,X(lr,a),X(Wn,e),bt=a|e.baseLanes}function ds(){X(lr,bt),X(Wn,Wn.current)}function fs(){bt=lr.current,E(Wn),E(lr)}var Te=N(null),He=null;function wt(a){var e=a.alternate;X(La,La.current&1),X(Te,a),He===null&&(e===null||Wn.current!==null||e.memoizedState!==null)&&(He=a)}function ms(a){X(La,La.current),X(Te,a),He===null&&(He=a)}function qh(a){a.tag===22?(X(La,La.current),X(Te,a),He===null&&(He=a)):Ut()}function Ut(){X(La,La.current),X(Te,Te.current)}function ke(a){E(Te),He===a&&(He=null),E(La)}var La=N(0);function ir(a){for(var e=a;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Mo(t)||So(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ht=0,da=null,Ca=null,Va=null,rr=!1,Fn=!1,yn=!1,ur=0,Vl=0,$n=null,gm=0;function Ga(){throw Error(s(321))}function gs(a,e){if(e===null)return!1;for(var t=0;t<e.length&&t<a.length;t++)if(!xe(a[t],e[t]))return!1;return!0}function ys(a,e,t,n,l,u){return ht=u,da=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,U.H=a===null||a.memoizedState===null?Cd:Ks,yn=!1,u=t(n,l),yn=!1,Fn&&(u=Zh(e,t,n,l)),Vh(a),u}function Vh(a){U.H=Ql;var e=Ca!==null&&Ca.next!==null;if(ht=0,Va=Ca=da=null,rr=!1,Vl=0,$n=null,e)throw Error(s(300));a===null||Za||(a=a.dependencies,a!==null&&Fi(a)&&(Za=!0))}function Zh(a,e,t,n){da=a;var l=0;do{if(Fn&&($n=null),Vl=0,Fn=!1,25<=l)throw Error(s(301));if(l+=1,Va=Ca=null,a.updateQueue!=null){var u=a.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}U.H=Dd,u=e(t,n)}while(Fn);return u}function ym(){var a=U.H,e=a.useState()[0];return e=typeof e.then=="function"?Zl(e):e,a=a.useState()[0],(Ca!==null?Ca.memoizedState:null)!==a&&(da.flags|=1024),e}function ps(){var a=ur!==0;return ur=0,a}function vs(a,e,t){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~t}function bs(a){if(rr){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}rr=!1}ht=0,Va=Ca=da=null,Fn=!1,Vl=ur=0,$n=null}function fe(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Va===null?da.memoizedState=Va=a:Va=Va.next=a,Va}function _a(){if(Ca===null){var a=da.alternate;a=a!==null?a.memoizedState:null}else a=Ca.next;var e=Va===null?da.memoizedState:Va.next;if(e!==null)Va=e,Ca=a;else{if(a===null)throw da.alternate===null?Error(s(467)):Error(s(310));Ca=a,a={memoizedState:Ca.memoizedState,baseState:Ca.baseState,baseQueue:Ca.baseQueue,queue:Ca.queue,next:null},Va===null?da.memoizedState=Va=a:Va=Va.next=a}return Va}function sr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zl(a){var e=Vl;return Vl+=1,$n===null&&($n=[]),a=Ph($n,a,e),e=da,(Va===null?e.memoizedState:Va.next)===null&&(e=e.alternate,U.H=e===null||e.memoizedState===null?Cd:Ks),a}function or(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return Zl(a);if(a.$$typeof===G)return ie(a)}throw Error(s(438,String(a)))}function js(a){var e=null,t=da.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var n=da.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=sr(),da.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(a),n=0;n<a;n++)t[n]=la;return e.index++,t}function dt(a,e){return typeof e=="function"?e(a):e}function cr(a){var e=_a();return Ms(e,Ca,a)}function Ms(a,e,t){var n=a.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=t;var l=a.baseQueue,u=n.pending;if(u!==null){if(l!==null){var f=l.next;l.next=u.next,u.next=f}e.baseQueue=l=u,n.pending=null}if(u=a.baseState,l===null)a.memoizedState=u;else{e=l.next;var v=f=null,M=null,D=e,P=!1;do{var _=D.lane&-536870913;if(_!==D.lane?(va&_)===_:(ht&_)===_){var K=D.revertLane;if(K===0)M!==null&&(M=M.next={lane:0,revertLane:0,gesture:null,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null}),_===Vn&&(P=!0);else if((ht&K)===K){D=D.next,K===Vn&&(P=!0);continue}else _={lane:0,revertLane:D.revertLane,gesture:null,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},M===null?(v=M=_,f=u):M=M.next=_,da.lanes|=K,Gt|=K;_=D.action,yn&&t(u,_),u=D.hasEagerState?D.eagerState:t(u,_)}else K={lane:_,revertLane:D.revertLane,gesture:D.gesture,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},M===null?(v=M=K,f=u):M=M.next=K,da.lanes|=_,Gt|=_;D=D.next}while(D!==null&&D!==e);if(M===null?f=u:M.next=v,!xe(u,a.memoizedState)&&(Za=!0,P&&(t=Zn,t!==null)))throw t;a.memoizedState=u,a.baseState=f,a.baseQueue=M,n.lastRenderedState=u}return l===null&&(n.lanes=0),[a.memoizedState,n.dispatch]}function Ss(a){var e=_a(),t=e.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=a;var n=t.dispatch,l=t.pending,u=e.memoizedState;if(l!==null){t.pending=null;var f=l=l.next;do u=a(u,f.action),f=f.next;while(f!==l);xe(u,e.memoizedState)||(Za=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),t.lastRenderedState=u}return[u,n]}function Xh(a,e,t){var n=da,l=_a(),u=ja;if(u){if(t===void 0)throw Error(s(407));t=t()}else t=e();var f=!xe((Ca||l).memoizedState,t);if(f&&(l.memoizedState=t,Za=!0),l=l.queue,Ns(Fh.bind(null,n,l,a),[a]),l.getSnapshot!==e||f||Va!==null&&Va.memoizedState.tag&1){if(n.flags|=2048,In(9,{destroy:void 0},Wh.bind(null,n,l,t,e),null),Ka===null)throw Error(s(349));u||(ht&127)!==0||Qh(n,e,t)}return t}function Qh(a,e,t){a.flags|=16384,a={getSnapshot:e,value:t},e=da.updateQueue,e===null?(e=sr(),da.updateQueue=e,e.stores=[a]):(t=e.stores,t===null?e.stores=[a]:t.push(a))}function Wh(a,e,t,n){e.value=t,e.getSnapshot=n,$h(e)&&Ih(a)}function Fh(a,e,t){return t(function(){$h(e)&&Ih(a)})}function $h(a){var e=a.getSnapshot;a=a.value;try{var t=e();return!xe(a,t)}catch{return!0}}function Ih(a){var e=un(a,2);e!==null&&je(e,a,2)}function As(a){var e=fe();if(typeof a=="function"){var t=a;if(a=t(),yn){Nt(!0);try{t()}finally{Nt(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dt,lastRenderedState:a},e}function ad(a,e,t,n){return a.baseState=t,Ms(a,Ca,typeof n=="function"?n:dt)}function pm(a,e,t,n,l){if(fr(a))throw Error(s(485));if(a=e.action,a!==null){var u={payload:l,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){u.listeners.push(f)}};U.T!==null?t(!0):u.isTransition=!1,n(u),t=e.pending,t===null?(u.next=e.pending=u,ed(e,u)):(u.next=t.next,e.pending=t.next=u)}}function ed(a,e){var t=e.action,n=e.payload,l=a.state;if(e.isTransition){var u=U.T,f={};U.T=f;try{var v=t(l,n),M=U.S;M!==null&&M(f,v),td(a,e,v)}catch(D){xs(a,e,D)}finally{u!==null&&f.types!==null&&(u.types=f.types),U.T=u}}else try{u=t(l,n),td(a,e,u)}catch(D){xs(a,e,D)}}function td(a,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(n){nd(a,e,n)},function(n){return xs(a,e,n)}):nd(a,e,t)}function nd(a,e,t){e.status="fulfilled",e.value=t,ld(e),a.state=t,e=a.pending,e!==null&&(t=e.next,t===e?a.pending=null:(t=t.next,e.next=t,ed(a,t)))}function xs(a,e,t){var n=a.pending;if(a.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=t,ld(e),e=e.next;while(e!==n)}a.action=null}function ld(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function id(a,e){return e}function rd(a,e){if(ja){var t=Ka.formState;if(t!==null){a:{var n=da;if(ja){if(Ra){e:{for(var l=Ra,u=Ge;l.nodeType!==8;){if(!u){l=null;break e}if(l=Le(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Ra=Le(l.nextSibling),n=l.data==="F!";break a}}Bt(n)}n=!1}n&&(e=t[0])}}return t=fe(),t.memoizedState=t.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:id,lastRenderedState:e},t.queue=n,t=Nd.bind(null,da,n),n.dispatch=t,n=As(!1),u=Bs.bind(null,da,!1,n.queue),n=fe(),l={state:e,dispatch:null,action:a,pending:null},n.queue=l,t=pm.bind(null,da,l,u,t),l.dispatch=t,n.memoizedState=a,[e,t,!1]}function ud(a){var e=_a();return sd(e,Ca,a)}function sd(a,e,t){if(e=Ms(a,e,id)[0],a=cr(dt)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=Zl(e)}catch(f){throw f===Xn?ar:f}else n=e;e=_a();var l=e.queue,u=l.dispatch;return t!==e.memoizedState&&(da.flags|=2048,In(9,{destroy:void 0},vm.bind(null,l,t),null)),[n,u,a]}function vm(a,e){a.action=e}function od(a){var e=_a(),t=Ca;if(t!==null)return sd(e,t,a);_a(),e=e.memoizedState,t=_a();var n=t.queue.dispatch;return t.memoizedState=a,[e,n,!1]}function In(a,e,t,n){return a={tag:a,create:t,deps:n,inst:e,next:null},e=da.updateQueue,e===null&&(e=sr(),da.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=a.next=a:(n=t.next,t.next=a,a.next=n,e.lastEffect=a),a}function cd(){return _a().memoizedState}function hr(a,e,t,n){var l=fe();da.flags|=a,l.memoizedState=In(1|e,{destroy:void 0},t,n===void 0?null:n)}function dr(a,e,t,n){var l=_a();n=n===void 0?null:n;var u=l.memoizedState.inst;Ca!==null&&n!==null&&gs(n,Ca.memoizedState.deps)?l.memoizedState=In(e,u,t,n):(da.flags|=a,l.memoizedState=In(1|e,u,t,n))}function hd(a,e){hr(8390656,8,a,e)}function Ns(a,e){dr(2048,8,a,e)}function bm(a){da.flags|=4;var e=da.updateQueue;if(e===null)e=sr(),da.updateQueue=e,e.events=[a];else{var t=e.events;t===null?e.events=[a]:t.push(a)}}function dd(a){var e=_a().memoizedState;return bm({ref:e,nextImpl:a}),function(){if((Na&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function fd(a,e){return dr(4,2,a,e)}function md(a,e){return dr(4,4,a,e)}function gd(a,e){if(typeof e=="function"){a=a();var t=e(a);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function yd(a,e,t){t=t!=null?t.concat([a]):null,dr(4,4,gd.bind(null,e,a),t)}function Ts(){}function pd(a,e){var t=_a();e=e===void 0?null:e;var n=t.memoizedState;return e!==null&&gs(e,n[1])?n[0]:(t.memoizedState=[a,e],a)}function vd(a,e){var t=_a();e=e===void 0?null:e;var n=t.memoizedState;if(e!==null&&gs(e,n[1]))return n[0];if(n=a(),yn){Nt(!0);try{a()}finally{Nt(!1)}}return t.memoizedState=[n,e],n}function ks(a,e,t){return t===void 0||(ht&1073741824)!==0&&(va&261930)===0?a.memoizedState=e:(a.memoizedState=t,a=b1(),da.lanes|=a,Gt|=a,t)}function bd(a,e,t,n){return xe(t,e)?t:Wn.current!==null?(a=ks(a,t,n),xe(a,e)||(Za=!0),a):(ht&42)===0||(ht&1073741824)!==0&&(va&261930)===0?(Za=!0,a.memoizedState=t):(a=b1(),da.lanes|=a,Gt|=a,e)}function jd(a,e,t,n,l){var u=Z.p;Z.p=u!==0&&8>u?u:8;var f=U.T,v={};U.T=v,Bs(a,!1,e,t);try{var M=l(),D=U.S;if(D!==null&&D(v,M),M!==null&&typeof M=="object"&&typeof M.then=="function"){var P=mm(M,n);Xl(a,e,P,Be(a))}else Xl(a,e,n,Be(a))}catch(_){Xl(a,e,{then:function(){},status:"rejected",reason:_},Be())}finally{Z.p=u,f!==null&&v.types!==null&&(f.types=v.types),U.T=f}}function jm(){}function Cs(a,e,t,n){if(a.tag!==5)throw Error(s(476));var l=Md(a).queue;jd(a,l,e,na,t===null?jm:function(){return Sd(a),t(n)})}function Md(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:na,baseState:na,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:dt,lastRenderedState:na},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:dt,lastRenderedState:t},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function Sd(a){var e=Md(a);e.next===null&&(e=a.alternate.memoizedState),Xl(a,e.next.queue,{},Be())}function Ds(){return ie(hi)}function Ad(){return _a().memoizedState}function xd(){return _a().memoizedState}function Mm(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var t=Be();a=Et(t);var n=Rt(e,a,t);n!==null&&(je(n,e,t),Jl(n,e,t)),e={cache:ls()},a.payload=e;return}e=e.return}}function Sm(a,e,t){var n=Be();t={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},fr(a)?Td(e,t):(t=Zu(a,e,t,n),t!==null&&(je(t,a,n),kd(t,e,n)))}function Nd(a,e,t){var n=Be();Xl(a,e,t,n)}function Xl(a,e,t,n){var l={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(fr(a))Td(e,l);else{var u=a.alternate;if(a.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var f=e.lastRenderedState,v=u(f,t);if(l.hasEagerState=!0,l.eagerState=v,xe(v,f))return Zi(a,e,l,0),Ka===null&&Vi(),!1}catch{}if(t=Zu(a,e,l,n),t!==null)return je(t,a,n),kd(t,e,n),!0}return!1}function Bs(a,e,t,n){if(n={lane:2,revertLane:so(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fr(a)){if(e)throw Error(s(479))}else e=Zu(a,t,n,2),e!==null&&je(e,a,2)}function fr(a){var e=a.alternate;return a===da||e!==null&&e===da}function Td(a,e){Fn=rr=!0;var t=a.pending;t===null?e.next=e:(e.next=t.next,t.next=e),a.pending=e}function kd(a,e,t){if((t&4194048)!==0){var n=e.lanes;n&=a.pendingLanes,t|=n,e.lanes=t,zc(a,t)}}var Ql={readContext:ie,use:or,useCallback:Ga,useContext:Ga,useEffect:Ga,useImperativeHandle:Ga,useLayoutEffect:Ga,useInsertionEffect:Ga,useMemo:Ga,useReducer:Ga,useRef:Ga,useState:Ga,useDebugValue:Ga,useDeferredValue:Ga,useTransition:Ga,useSyncExternalStore:Ga,useId:Ga,useHostTransitionStatus:Ga,useFormState:Ga,useActionState:Ga,useOptimistic:Ga,useMemoCache:Ga,useCacheRefresh:Ga};Ql.useEffectEvent=Ga;var Cd={readContext:ie,use:or,useCallback:function(a,e){return fe().memoizedState=[a,e===void 0?null:e],a},useContext:ie,useEffect:hd,useImperativeHandle:function(a,e,t){t=t!=null?t.concat([a]):null,hr(4194308,4,gd.bind(null,e,a),t)},useLayoutEffect:function(a,e){return hr(4194308,4,a,e)},useInsertionEffect:function(a,e){hr(4,2,a,e)},useMemo:function(a,e){var t=fe();e=e===void 0?null:e;var n=a();if(yn){Nt(!0);try{a()}finally{Nt(!1)}}return t.memoizedState=[n,e],n},useReducer:function(a,e,t){var n=fe();if(t!==void 0){var l=t(e);if(yn){Nt(!0);try{t(e)}finally{Nt(!1)}}}else l=e;return n.memoizedState=n.baseState=l,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:l},n.queue=a,a=a.dispatch=Sm.bind(null,da,a),[n.memoizedState,a]},useRef:function(a){var e=fe();return a={current:a},e.memoizedState=a},useState:function(a){a=As(a);var e=a.queue,t=Nd.bind(null,da,e);return e.dispatch=t,[a.memoizedState,t]},useDebugValue:Ts,useDeferredValue:function(a,e){var t=fe();return ks(t,a,e)},useTransition:function(){var a=As(!1);return a=jd.bind(null,da,a.queue,!0,!1),fe().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,t){var n=da,l=fe();if(ja){if(t===void 0)throw Error(s(407));t=t()}else{if(t=e(),Ka===null)throw Error(s(349));(va&127)!==0||Qh(n,e,t)}l.memoizedState=t;var u={value:t,getSnapshot:e};return l.queue=u,hd(Fh.bind(null,n,u,a),[a]),n.flags|=2048,In(9,{destroy:void 0},Wh.bind(null,n,u,t,e),null),t},useId:function(){var a=fe(),e=Ka.identifierPrefix;if(ja){var t=Fe,n=We;t=(n&~(1<<32-Ae(n)-1)).toString(32)+t,e="_"+e+"R_"+t,t=ur++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=gm++,e="_"+e+"r_"+t.toString(32)+"_";return a.memoizedState=e},useHostTransitionStatus:Ds,useFormState:rd,useActionState:rd,useOptimistic:function(a){var e=fe();e.memoizedState=e.baseState=a;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=Bs.bind(null,da,!0,t),t.dispatch=e,[a,e]},useMemoCache:js,useCacheRefresh:function(){return fe().memoizedState=Mm.bind(null,da)},useEffectEvent:function(a){var e=fe(),t={impl:a};return e.memoizedState=t,function(){if((Na&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}},Ks={readContext:ie,use:or,useCallback:pd,useContext:ie,useEffect:Ns,useImperativeHandle:yd,useInsertionEffect:fd,useLayoutEffect:md,useMemo:vd,useReducer:cr,useRef:cd,useState:function(){return cr(dt)},useDebugValue:Ts,useDeferredValue:function(a,e){var t=_a();return bd(t,Ca.memoizedState,a,e)},useTransition:function(){var a=cr(dt)[0],e=_a().memoizedState;return[typeof a=="boolean"?a:Zl(a),e]},useSyncExternalStore:Xh,useId:Ad,useHostTransitionStatus:Ds,useFormState:ud,useActionState:ud,useOptimistic:function(a,e){var t=_a();return ad(t,Ca,a,e)},useMemoCache:js,useCacheRefresh:xd};Ks.useEffectEvent=dd;var Dd={readContext:ie,use:or,useCallback:pd,useContext:ie,useEffect:Ns,useImperativeHandle:yd,useInsertionEffect:fd,useLayoutEffect:md,useMemo:vd,useReducer:Ss,useRef:cd,useState:function(){return Ss(dt)},useDebugValue:Ts,useDeferredValue:function(a,e){var t=_a();return Ca===null?ks(t,a,e):bd(t,Ca.memoizedState,a,e)},useTransition:function(){var a=Ss(dt)[0],e=_a().memoizedState;return[typeof a=="boolean"?a:Zl(a),e]},useSyncExternalStore:Xh,useId:Ad,useHostTransitionStatus:Ds,useFormState:od,useActionState:od,useOptimistic:function(a,e){var t=_a();return Ca!==null?ad(t,Ca,a,e):(t.baseState=a,[a,t.queue.dispatch])},useMemoCache:js,useCacheRefresh:xd};Dd.useEffectEvent=dd;function zs(a,e,t,n){e=a.memoizedState,t=t(n,e),t=t==null?e:j({},e,t),a.memoizedState=t,a.lanes===0&&(a.updateQueue.baseState=t)}var Es={enqueueSetState:function(a,e,t){a=a._reactInternals;var n=Be(),l=Et(n);l.payload=e,t!=null&&(l.callback=t),e=Rt(a,l,n),e!==null&&(je(e,a,n),Jl(e,a,n))},enqueueReplaceState:function(a,e,t){a=a._reactInternals;var n=Be(),l=Et(n);l.tag=1,l.payload=e,t!=null&&(l.callback=t),e=Rt(a,l,n),e!==null&&(je(e,a,n),Jl(e,a,n))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var t=Be(),n=Et(t);n.tag=2,e!=null&&(n.callback=e),e=Rt(a,n,t),e!==null&&(je(e,a,t),Jl(e,a,t))}};function Bd(a,e,t,n,l,u,f){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(n,u,f):e.prototype&&e.prototype.isPureReactComponent?!wl(t,n)||!wl(l,u):!0}function Kd(a,e,t,n){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,n),e.state!==a&&Es.enqueueReplaceState(e,e.state,null)}function pn(a,e){var t=e;if("ref"in e){t={};for(var n in e)n!=="ref"&&(t[n]=e[n])}if(a=a.defaultProps){t===e&&(t=j({},t));for(var l in a)t[l]===void 0&&(t[l]=a[l])}return t}function zd(a){qi(a)}function Ed(a){console.error(a)}function Rd(a){qi(a)}function mr(a,e){try{var t=a.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function wd(a,e,t){try{var n=a.onCaughtError;n(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Rs(a,e,t){return t=Et(t),t.tag=3,t.payload={element:null},t.callback=function(){mr(a,e)},t}function Ud(a){return a=Et(a),a.tag=3,a}function Pd(a,e,t,n){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var u=n.value;a.payload=function(){return l(u)},a.callback=function(){wd(e,t,n)}}var f=t.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(a.callback=function(){wd(e,t,n),typeof l!="function"&&(Ht===null?Ht=new Set([this]):Ht.add(this));var v=n.stack;this.componentDidCatch(n.value,{componentStack:v!==null?v:""})})}function Am(a,e,t,n,l){if(t.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=t.alternate,e!==null&&qn(e,t,l,!0),t=Te.current,t!==null){switch(t.tag){case 31:case 13:return He===null?Tr():t.alternate===null&&Ha===0&&(Ha=3),t.flags&=-257,t.flags|=65536,t.lanes=l,n===er?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([n]):e.add(n),io(a,n,l)),!1;case 22:return t.flags|=65536,n===er?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([n]):t.add(n)),io(a,n,l)),!1}throw Error(s(435,t.tag))}return io(a,n,l),Tr(),!1}if(ja)return e=Te.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,n!==Iu&&(a=Error(s(422),{cause:n}),Ol(Ue(a,t)))):(n!==Iu&&(e=Error(s(423),{cause:n}),Ol(Ue(e,t))),a=a.current.alternate,a.flags|=65536,l&=-l,a.lanes|=l,n=Ue(n,t),l=Rs(a.stateNode,n,l),cs(a,l),Ha!==4&&(Ha=2)),!1;var u=Error(s(520),{cause:n});if(u=Ue(u,t),ni===null?ni=[u]:ni.push(u),Ha!==4&&(Ha=2),e===null)return!0;n=Ue(n,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,a=l&-l,t.lanes|=a,a=Rs(t.stateNode,n,a),cs(t,a),!1;case 1:if(e=t.type,u=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ht===null||!Ht.has(u))))return t.flags|=65536,l&=-l,t.lanes|=l,l=Ud(l),Pd(l,a,t,n),cs(t,l),!1}t=t.return}while(t!==null);return!1}var ws=Error(s(461)),Za=!1;function re(a,e,t,n){e.child=a===null?Lh(e,null,t,n):gn(e,a.child,t,n)}function Od(a,e,t,n,l){t=t.render;var u=e.ref;if("ref"in n){var f={};for(var v in n)v!=="ref"&&(f[v]=n[v])}else f=n;return hn(e),n=ys(a,e,t,f,u,l),v=ps(),a!==null&&!Za?(vs(a,e,l),ft(a,e,l)):(ja&&v&&Fu(e),e.flags|=1,re(a,e,n,l),e.child)}function Gd(a,e,t,n,l){if(a===null){var u=t.type;return typeof u=="function"&&!Xu(u)&&u.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=u,Hd(a,e,u,n,l)):(a=Qi(t.type,null,n,e,e.mode,l),a.ref=e.ref,a.return=e,e.child=a)}if(u=a.child,!Js(a,l)){var f=u.memoizedProps;if(t=t.compare,t=t!==null?t:wl,t(f,n)&&a.ref===e.ref)return ft(a,e,l)}return e.flags|=1,a=ut(u,n),a.ref=e.ref,a.return=e,e.child=a}function Hd(a,e,t,n,l){if(a!==null){var u=a.memoizedProps;if(wl(u,n)&&a.ref===e.ref)if(Za=!1,e.pendingProps=n=u,Js(a,l))(a.flags&131072)!==0&&(Za=!0);else return e.lanes=a.lanes,ft(a,e,l)}return Us(a,e,t,n,l)}function Ld(a,e,t,n){var l=n.children,u=a!==null?a.memoizedState:null;if(a===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|t:t,a!==null){for(n=e.child=a.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~u}else n=0,e.child=null;return _d(a,e,u,t,n)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&Ii(e,u!==null?u.cachePool:null),u!==null?Yh(e,u):ds(),qh(e);else return n=e.lanes=536870912,_d(a,e,u!==null?u.baseLanes|t:t,t,n)}else u!==null?(Ii(e,u.cachePool),Yh(e,u),Ut(),e.memoizedState=null):(a!==null&&Ii(e,null),ds(),Ut());return re(a,e,l,t),e.child}function Wl(a,e){return a!==null&&a.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function _d(a,e,t,n,l){var u=rs();return u=u===null?null:{parent:qa._currentValue,pool:u},e.memoizedState={baseLanes:t,cachePool:u},a!==null&&Ii(e,null),ds(),qh(e),a!==null&&qn(a,e,n,!0),e.childLanes=l,null}function gr(a,e){return e=pr({mode:e.mode,children:e.children},a.mode),e.ref=a.ref,a.child=e,e.return=a,e}function Jd(a,e,t){return gn(e,a.child,null,t),a=gr(e,e.pendingProps),a.flags|=2,ke(e),e.memoizedState=null,a}function xm(a,e,t){var n=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,a===null){if(ja){if(n.mode==="hidden")return a=gr(e,n),e.lanes=536870912,Wl(null,a);if(ms(e),(a=Ra)?(a=e2(a,Ge),a=a!==null&&a.data==="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:Ct!==null?{id:We,overflow:Fe}:null,retryLane:536870912,hydrationErrors:null},t=Th(a),t.return=e,e.child=t,le=e,Ra=null)):a=null,a===null)throw Bt(e);return e.lanes=536870912,null}return gr(e,n)}var u=a.memoizedState;if(u!==null){var f=u.dehydrated;if(ms(e),l)if(e.flags&256)e.flags&=-257,e=Jd(a,e,t);else if(e.memoizedState!==null)e.child=a.child,e.flags|=128,e=null;else throw Error(s(558));else if(Za||qn(a,e,t,!1),l=(t&a.childLanes)!==0,Za||l){if(n=Ka,n!==null&&(f=Ec(n,t),f!==0&&f!==u.retryLane))throw u.retryLane=f,un(a,f),je(n,a,f),ws;Tr(),e=Jd(a,e,t)}else a=u.treeContext,Ra=Le(f.nextSibling),le=e,ja=!0,Dt=null,Ge=!1,a!==null&&Dh(e,a),e=gr(e,n),e.flags|=4096;return e}return a=ut(a.child,{mode:n.mode,children:n.children}),a.ref=e.ref,e.child=a,a.return=e,a}function yr(a,e){var t=e.ref;if(t===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(s(284));(a===null||a.ref!==t)&&(e.flags|=4194816)}}function Us(a,e,t,n,l){return hn(e),t=ys(a,e,t,n,void 0,l),n=ps(),a!==null&&!Za?(vs(a,e,l),ft(a,e,l)):(ja&&n&&Fu(e),e.flags|=1,re(a,e,t,l),e.child)}function Yd(a,e,t,n,l,u){return hn(e),e.updateQueue=null,t=Zh(e,n,t,l),Vh(a),n=ps(),a!==null&&!Za?(vs(a,e,u),ft(a,e,u)):(ja&&n&&Fu(e),e.flags|=1,re(a,e,t,u),e.child)}function qd(a,e,t,n,l){if(hn(e),e.stateNode===null){var u=Ln,f=t.contextType;typeof f=="object"&&f!==null&&(u=ie(f)),u=new t(n,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Es,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=n,u.state=e.memoizedState,u.refs={},ss(e),f=t.contextType,u.context=typeof f=="object"&&f!==null?ie(f):Ln,u.state=e.memoizedState,f=t.getDerivedStateFromProps,typeof f=="function"&&(zs(e,t,f,n),u.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(f=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),f!==u.state&&Es.enqueueReplaceState(u,u.state,null),ql(e,n,u,l),Yl(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(a===null){u=e.stateNode;var v=e.memoizedProps,M=pn(t,v);u.props=M;var D=u.context,P=t.contextType;f=Ln,typeof P=="object"&&P!==null&&(f=ie(P));var _=t.getDerivedStateFromProps;P=typeof _=="function"||typeof u.getSnapshotBeforeUpdate=="function",v=e.pendingProps!==v,P||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(v||D!==f)&&Kd(e,u,n,f),zt=!1;var K=e.memoizedState;u.state=K,ql(e,n,u,l),Yl(),D=e.memoizedState,v||K!==D||zt?(typeof _=="function"&&(zs(e,t,_,n),D=e.memoizedState),(M=zt||Bd(e,t,M,n,K,D,f))?(P||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=D),u.props=n,u.state=D,u.context=f,n=M):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{u=e.stateNode,os(a,e),f=e.memoizedProps,P=pn(t,f),u.props=P,_=e.pendingProps,K=u.context,D=t.contextType,M=Ln,typeof D=="object"&&D!==null&&(M=ie(D)),v=t.getDerivedStateFromProps,(D=typeof v=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(f!==_||K!==M)&&Kd(e,u,n,M),zt=!1,K=e.memoizedState,u.state=K,ql(e,n,u,l),Yl();var R=e.memoizedState;f!==_||K!==R||zt||a!==null&&a.dependencies!==null&&Fi(a.dependencies)?(typeof v=="function"&&(zs(e,t,v,n),R=e.memoizedState),(P=zt||Bd(e,t,P,n,K,R,M)||a!==null&&a.dependencies!==null&&Fi(a.dependencies))?(D||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(n,R,M),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(n,R,M)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||f===a.memoizedProps&&K===a.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||f===a.memoizedProps&&K===a.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=R),u.props=n,u.state=R,u.context=M,n=P):(typeof u.componentDidUpdate!="function"||f===a.memoizedProps&&K===a.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||f===a.memoizedProps&&K===a.memoizedState||(e.flags|=1024),n=!1)}return u=n,yr(a,e),n=(e.flags&128)!==0,u||n?(u=e.stateNode,t=n&&typeof t.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,a!==null&&n?(e.child=gn(e,a.child,null,l),e.child=gn(e,null,t,l)):re(a,e,t,l),e.memoizedState=u.state,a=e.child):a=ft(a,e,l),a}function Vd(a,e,t,n){return on(),e.flags|=256,re(a,e,t,n),e.child}var Ps={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Os(a){return{baseLanes:a,cachePool:wh()}}function Gs(a,e,t){return a=a!==null?a.childLanes&~t:0,e&&(a|=De),a}function Zd(a,e,t){var n=e.pendingProps,l=!1,u=(e.flags&128)!==0,f;if((f=u)||(f=a!==null&&a.memoizedState===null?!1:(La.current&2)!==0),f&&(l=!0,e.flags&=-129),f=(e.flags&32)!==0,e.flags&=-33,a===null){if(ja){if(l?wt(e):Ut(),(a=Ra)?(a=e2(a,Ge),a=a!==null&&a.data!=="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:Ct!==null?{id:We,overflow:Fe}:null,retryLane:536870912,hydrationErrors:null},t=Th(a),t.return=e,e.child=t,le=e,Ra=null)):a=null,a===null)throw Bt(e);return So(a)?e.lanes=32:e.lanes=536870912,null}var v=n.children;return n=n.fallback,l?(Ut(),l=e.mode,v=pr({mode:"hidden",children:v},l),n=sn(n,l,t,null),v.return=e,n.return=e,v.sibling=n,e.child=v,n=e.child,n.memoizedState=Os(t),n.childLanes=Gs(a,f,t),e.memoizedState=Ps,Wl(null,n)):(wt(e),Hs(e,v))}var M=a.memoizedState;if(M!==null&&(v=M.dehydrated,v!==null)){if(u)e.flags&256?(wt(e),e.flags&=-257,e=Ls(a,e,t)):e.memoizedState!==null?(Ut(),e.child=a.child,e.flags|=128,e=null):(Ut(),v=n.fallback,l=e.mode,n=pr({mode:"visible",children:n.children},l),v=sn(v,l,t,null),v.flags|=2,n.return=e,v.return=e,n.sibling=v,e.child=n,gn(e,a.child,null,t),n=e.child,n.memoizedState=Os(t),n.childLanes=Gs(a,f,t),e.memoizedState=Ps,e=Wl(null,n));else if(wt(e),So(v)){if(f=v.nextSibling&&v.nextSibling.dataset,f)var D=f.dgst;f=D,n=Error(s(419)),n.stack="",n.digest=f,Ol({value:n,source:null,stack:null}),e=Ls(a,e,t)}else if(Za||qn(a,e,t,!1),f=(t&a.childLanes)!==0,Za||f){if(f=Ka,f!==null&&(n=Ec(f,t),n!==0&&n!==M.retryLane))throw M.retryLane=n,un(a,n),je(f,a,n),ws;Mo(v)||Tr(),e=Ls(a,e,t)}else Mo(v)?(e.flags|=192,e.child=a.child,e=null):(a=M.treeContext,Ra=Le(v.nextSibling),le=e,ja=!0,Dt=null,Ge=!1,a!==null&&Dh(e,a),e=Hs(e,n.children),e.flags|=4096);return e}return l?(Ut(),v=n.fallback,l=e.mode,M=a.child,D=M.sibling,n=ut(M,{mode:"hidden",children:n.children}),n.subtreeFlags=M.subtreeFlags&65011712,D!==null?v=ut(D,v):(v=sn(v,l,t,null),v.flags|=2),v.return=e,n.return=e,n.sibling=v,e.child=n,Wl(null,n),n=e.child,v=a.child.memoizedState,v===null?v=Os(t):(l=v.cachePool,l!==null?(M=qa._currentValue,l=l.parent!==M?{parent:M,pool:M}:l):l=wh(),v={baseLanes:v.baseLanes|t,cachePool:l}),n.memoizedState=v,n.childLanes=Gs(a,f,t),e.memoizedState=Ps,Wl(a.child,n)):(wt(e),t=a.child,a=t.sibling,t=ut(t,{mode:"visible",children:n.children}),t.return=e,t.sibling=null,a!==null&&(f=e.deletions,f===null?(e.deletions=[a],e.flags|=16):f.push(a)),e.child=t,e.memoizedState=null,t)}function Hs(a,e){return e=pr({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function pr(a,e){return a=Ne(22,a,null,e),a.lanes=0,a}function Ls(a,e,t){return gn(e,a.child,null,t),a=Hs(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function Xd(a,e,t){a.lanes|=e;var n=a.alternate;n!==null&&(n.lanes|=e),ts(a.return,e,t)}function _s(a,e,t,n,l,u){var f=a.memoizedState;f===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:t,tailMode:l,treeForkCount:u}:(f.isBackwards=e,f.rendering=null,f.renderingStartTime=0,f.last=n,f.tail=t,f.tailMode=l,f.treeForkCount=u)}function Qd(a,e,t){var n=e.pendingProps,l=n.revealOrder,u=n.tail;n=n.children;var f=La.current,v=(f&2)!==0;if(v?(f=f&1|2,e.flags|=128):f&=1,X(La,f),re(a,e,n,t),n=ja?Pl:0,!v&&a!==null&&(a.flags&128)!==0)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&Xd(a,t,e);else if(a.tag===19)Xd(a,t,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(l){case"forwards":for(t=e.child,l=null;t!==null;)a=t.alternate,a!==null&&ir(a)===null&&(l=t),t=t.sibling;t=l,t===null?(l=e.child,e.child=null):(l=t.sibling,t.sibling=null),_s(e,!1,l,t,u,n);break;case"backwards":case"unstable_legacy-backwards":for(t=null,l=e.child,e.child=null;l!==null;){if(a=l.alternate,a!==null&&ir(a)===null){e.child=l;break}a=l.sibling,l.sibling=t,t=l,l=a}_s(e,!0,t,null,u,n);break;case"together":_s(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function ft(a,e,t){if(a!==null&&(e.dependencies=a.dependencies),Gt|=e.lanes,(t&e.childLanes)===0)if(a!==null){if(qn(a,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(s(153));if(e.child!==null){for(a=e.child,t=ut(a,a.pendingProps),e.child=t,t.return=e;a.sibling!==null;)a=a.sibling,t=t.sibling=ut(a,a.pendingProps),t.return=e;t.sibling=null}return e.child}function Js(a,e){return(a.lanes&e)!==0?!0:(a=a.dependencies,!!(a!==null&&Fi(a)))}function Nm(a,e,t){switch(e.tag){case 3:te(e,e.stateNode.containerInfo),Kt(e,qa,a.memoizedState.cache),on();break;case 27:case 5:Ea(e);break;case 4:te(e,e.stateNode.containerInfo);break;case 10:Kt(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,ms(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(wt(e),e.flags|=128,null):(t&e.child.childLanes)!==0?Zd(a,e,t):(wt(e),a=ft(a,e,t),a!==null?a.sibling:null);wt(e);break;case 19:var l=(a.flags&128)!==0;if(n=(t&e.childLanes)!==0,n||(qn(a,e,t,!1),n=(t&e.childLanes)!==0),l){if(n)return Qd(a,e,t);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),X(La,La.current),n)break;return null;case 22:return e.lanes=0,Ld(a,e,t,e.pendingProps);case 24:Kt(e,qa,a.memoizedState.cache)}return ft(a,e,t)}function Wd(a,e,t){if(a!==null)if(a.memoizedProps!==e.pendingProps)Za=!0;else{if(!Js(a,t)&&(e.flags&128)===0)return Za=!1,Nm(a,e,t);Za=(a.flags&131072)!==0}else Za=!1,ja&&(e.flags&1048576)!==0&&Ch(e,Pl,e.index);switch(e.lanes=0,e.tag){case 16:a:{var n=e.pendingProps;if(a=fn(e.elementType),e.type=a,typeof a=="function")Xu(a)?(n=pn(a,n),e.tag=1,e=qd(null,e,a,n,t)):(e.tag=0,e=Us(null,e,a,n,t));else{if(a!=null){var l=a.$$typeof;if(l===aa){e.tag=11,e=Od(null,e,a,n,t);break a}else if(l===I){e.tag=14,e=Gd(null,e,a,n,t);break a}}throw e=Fa(a)||a,Error(s(306,e,""))}}return e;case 0:return Us(a,e,e.type,e.pendingProps,t);case 1:return n=e.type,l=pn(n,e.pendingProps),qd(a,e,n,l,t);case 3:a:{if(te(e,e.stateNode.containerInfo),a===null)throw Error(s(387));n=e.pendingProps;var u=e.memoizedState;l=u.element,os(a,e),ql(e,n,null,t);var f=e.memoizedState;if(n=f.cache,Kt(e,qa,n),n!==u.cache&&ns(e,[qa],t,!0),Yl(),n=f.element,u.isDehydrated)if(u={element:n,isDehydrated:!1,cache:f.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=Vd(a,e,n,t);break a}else if(n!==l){l=Ue(Error(s(424)),e),Ol(l),e=Vd(a,e,n,t);break a}else for(a=e.stateNode.containerInfo,a.nodeType===9?a=a.body:a=a.nodeName==="HTML"?a.ownerDocument.body:a,Ra=Le(a.firstChild),le=e,ja=!0,Dt=null,Ge=!0,t=Lh(e,null,n,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(on(),n===l){e=ft(a,e,t);break a}re(a,e,n,t)}e=e.child}return e;case 26:return yr(a,e),a===null?(t=u2(e.type,null,e.pendingProps,null))?e.memoizedState=t:ja||(t=e.type,a=e.pendingProps,n=Er(ha.current).createElement(t),n[ne]=e,n[me]=a,ue(n,t,a),Ia(n),e.stateNode=n):e.memoizedState=u2(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return Ea(e),a===null&&ja&&(n=e.stateNode=l2(e.type,e.pendingProps,ha.current),le=e,Ge=!0,l=Ra,Yt(e.type)?(Ao=l,Ra=Le(n.firstChild)):Ra=l),re(a,e,e.pendingProps.children,t),yr(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&ja&&((l=n=Ra)&&(n=e0(n,e.type,e.pendingProps,Ge),n!==null?(e.stateNode=n,le=e,Ra=Le(n.firstChild),Ge=!1,l=!0):l=!1),l||Bt(e)),Ea(e),l=e.type,u=e.pendingProps,f=a!==null?a.memoizedProps:null,n=u.children,vo(l,u)?n=null:f!==null&&vo(l,f)&&(e.flags|=32),e.memoizedState!==null&&(l=ys(a,e,ym,null,null,t),hi._currentValue=l),yr(a,e),re(a,e,n,t),e.child;case 6:return a===null&&ja&&((a=t=Ra)&&(t=t0(t,e.pendingProps,Ge),t!==null?(e.stateNode=t,le=e,Ra=null,a=!0):a=!1),a||Bt(e)),null;case 13:return Zd(a,e,t);case 4:return te(e,e.stateNode.containerInfo),n=e.pendingProps,a===null?e.child=gn(e,null,n,t):re(a,e,n,t),e.child;case 11:return Od(a,e,e.type,e.pendingProps,t);case 7:return re(a,e,e.pendingProps,t),e.child;case 8:return re(a,e,e.pendingProps.children,t),e.child;case 12:return re(a,e,e.pendingProps.children,t),e.child;case 10:return n=e.pendingProps,Kt(e,e.type,n.value),re(a,e,n.children,t),e.child;case 9:return l=e.type._context,n=e.pendingProps.children,hn(e),l=ie(l),n=n(l),e.flags|=1,re(a,e,n,t),e.child;case 14:return Gd(a,e,e.type,e.pendingProps,t);case 15:return Hd(a,e,e.type,e.pendingProps,t);case 19:return Qd(a,e,t);case 31:return xm(a,e,t);case 22:return Ld(a,e,t,e.pendingProps);case 24:return hn(e),n=ie(qa),a===null?(l=rs(),l===null&&(l=Ka,u=ls(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=t),l=u),e.memoizedState={parent:n,cache:l},ss(e),Kt(e,qa,l)):((a.lanes&t)!==0&&(os(a,e),ql(e,null,null,t),Yl()),l=a.memoizedState,u=e.memoizedState,l.parent!==n?(l={parent:n,cache:n},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Kt(e,qa,n)):(n=u.cache,Kt(e,qa,n),n!==l.cache&&ns(e,[qa],t,!0))),re(a,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function mt(a){a.flags|=4}function Ys(a,e,t,n,l){if((e=(a.mode&32)!==0)&&(e=!1),e){if(a.flags|=16777216,(l&335544128)===l)if(a.stateNode.complete)a.flags|=8192;else if(A1())a.flags|=8192;else throw mn=er,us}else a.flags&=-16777217}function Fd(a,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!d2(e))if(A1())a.flags|=8192;else throw mn=er,us}function vr(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?Bc():536870912,a.lanes|=e,nl|=e)}function Fl(a,e){if(!ja)switch(a.tailMode){case"hidden":e=a.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?a.tail=null:t.sibling=null;break;case"collapsed":t=a.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:n.sibling=null}}function wa(a){var e=a.alternate!==null&&a.alternate.child===a.child,t=0,n=0;if(e)for(var l=a.child;l!==null;)t|=l.lanes|l.childLanes,n|=l.subtreeFlags&65011712,n|=l.flags&65011712,l.return=a,l=l.sibling;else for(l=a.child;l!==null;)t|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=a,l=l.sibling;return a.subtreeFlags|=n,a.childLanes=t,e}function Tm(a,e,t){var n=e.pendingProps;switch($u(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wa(e),null;case 1:return wa(e),null;case 3:return t=e.stateNode,n=null,a!==null&&(n=a.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),ct(qa),V(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(a===null||a.child===null)&&(Yn(e)?mt(e):a===null||a.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,as())),wa(e),null;case 26:var l=e.type,u=e.memoizedState;return a===null?(mt(e),u!==null?(wa(e),Fd(e,u)):(wa(e),Ys(e,l,null,n,t))):u?u!==a.memoizedState?(mt(e),wa(e),Fd(e,u)):(wa(e),e.flags&=-16777217):(a=a.memoizedProps,a!==n&&mt(e),wa(e),Ys(e,l,a,n,t)),null;case 27:if(ze(e),t=ha.current,l=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==n&&mt(e);else{if(!n){if(e.stateNode===null)throw Error(s(166));return wa(e),null}a=Q.current,Yn(e)?Bh(e):(a=l2(l,n,t),e.stateNode=a,mt(e))}return wa(e),null;case 5:if(ze(e),l=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==n&&mt(e);else{if(!n){if(e.stateNode===null)throw Error(s(166));return wa(e),null}if(u=Q.current,Yn(e))Bh(e);else{var f=Er(ha.current);switch(u){case 1:u=f.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=f.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=f.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=f.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=f.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof n.is=="string"?f.createElement("select",{is:n.is}):f.createElement("select"),n.multiple?u.multiple=!0:n.size&&(u.size=n.size);break;default:u=typeof n.is=="string"?f.createElement(l,{is:n.is}):f.createElement(l)}}u[ne]=e,u[me]=n;a:for(f=e.child;f!==null;){if(f.tag===5||f.tag===6)u.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break a;for(;f.sibling===null;){if(f.return===null||f.return===e)break a;f=f.return}f.sibling.return=f.return,f=f.sibling}e.stateNode=u;a:switch(ue(u,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break a;case"img":n=!0;break a;default:n=!1}n&&mt(e)}}return wa(e),Ys(e,e.type,a===null?null:a.memoizedProps,e.pendingProps,t),null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==n&&mt(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(s(166));if(a=ha.current,Yn(e)){if(a=e.stateNode,t=e.memoizedProps,n=null,l=le,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}a[ne]=e,a=!!(a.nodeValue===t||n!==null&&n.suppressHydrationWarning===!0||Z1(a.nodeValue,t)),a||Bt(e,!0)}else a=Er(a).createTextNode(n),a[ne]=e,e.stateNode=a}return wa(e),null;case 31:if(t=e.memoizedState,a===null||a.memoizedState!==null){if(n=Yn(e),t!==null){if(a===null){if(!n)throw Error(s(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(557));a[ne]=e}else on(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;wa(e),a=!1}else t=as(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=t),a=!0;if(!a)return e.flags&256?(ke(e),e):(ke(e),null);if((e.flags&128)!==0)throw Error(s(558))}return wa(e),null;case 13:if(n=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(l=Yn(e),n!==null&&n.dehydrated!==null){if(a===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[ne]=e}else on(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;wa(e),l=!1}else l=as(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ke(e),e):(ke(e),null)}return ke(e),(e.flags&128)!==0?(e.lanes=t,e):(t=n!==null,a=a!==null&&a.memoizedState!==null,t&&(n=e.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),u=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(u=n.memoizedState.cachePool.pool),u!==l&&(n.flags|=2048)),t!==a&&t&&(e.child.flags|=8192),vr(e,e.updateQueue),wa(e),null);case 4:return V(),a===null&&fo(e.stateNode.containerInfo),wa(e),null;case 10:return ct(e.type),wa(e),null;case 19:if(E(La),n=e.memoizedState,n===null)return wa(e),null;if(l=(e.flags&128)!==0,u=n.rendering,u===null)if(l)Fl(n,!1);else{if(Ha!==0||a!==null&&(a.flags&128)!==0)for(a=e.child;a!==null;){if(u=ir(a),u!==null){for(e.flags|=128,Fl(n,!1),a=u.updateQueue,e.updateQueue=a,vr(e,a),e.subtreeFlags=0,a=t,t=e.child;t!==null;)Nh(t,a),t=t.sibling;return X(La,La.current&1|2),ja&&st(e,n.treeForkCount),e.child}a=a.sibling}n.tail!==null&&Me()>Ar&&(e.flags|=128,l=!0,Fl(n,!1),e.lanes=4194304)}else{if(!l)if(a=ir(u),a!==null){if(e.flags|=128,l=!0,a=a.updateQueue,e.updateQueue=a,vr(e,a),Fl(n,!0),n.tail===null&&n.tailMode==="hidden"&&!u.alternate&&!ja)return wa(e),null}else 2*Me()-n.renderingStartTime>Ar&&t!==536870912&&(e.flags|=128,l=!0,Fl(n,!1),e.lanes=4194304);n.isBackwards?(u.sibling=e.child,e.child=u):(a=n.last,a!==null?a.sibling=u:e.child=u,n.last=u)}return n.tail!==null?(a=n.tail,n.rendering=a,n.tail=a.sibling,n.renderingStartTime=Me(),a.sibling=null,t=La.current,X(La,l?t&1|2:t&1),ja&&st(e,n.treeForkCount),a):(wa(e),null);case 22:case 23:return ke(e),fs(),n=e.memoizedState!==null,a!==null?a.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(t&536870912)!==0&&(e.flags&128)===0&&(wa(e),e.subtreeFlags&6&&(e.flags|=8192)):wa(e),t=e.updateQueue,t!==null&&vr(e,t.retryQueue),t=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(e.flags|=2048),a!==null&&E(dn),null;case 24:return t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),ct(qa),wa(e),null;case 25:return null;case 30:return null}throw Error(s(156,e.tag))}function km(a,e){switch($u(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return ct(qa),V(),a=e.flags,(a&65536)!==0&&(a&128)===0?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return ze(e),null;case 31:if(e.memoizedState!==null){if(ke(e),e.alternate===null)throw Error(s(340));on()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 13:if(ke(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(s(340));on()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return E(La),null;case 4:return V(),null;case 10:return ct(e.type),null;case 22:case 23:return ke(e),fs(),a!==null&&E(dn),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return ct(qa),null;case 25:return null;default:return null}}function $d(a,e){switch($u(e),e.tag){case 3:ct(qa),V();break;case 26:case 27:case 5:ze(e);break;case 4:V();break;case 31:e.memoizedState!==null&&ke(e);break;case 13:ke(e);break;case 19:E(La);break;case 10:ct(e.type);break;case 22:case 23:ke(e),fs(),a!==null&&E(dn);break;case 24:ct(qa)}}function $l(a,e){try{var t=e.updateQueue,n=t!==null?t.lastEffect:null;if(n!==null){var l=n.next;t=l;do{if((t.tag&a)===a){n=void 0;var u=t.create,f=t.inst;n=u(),f.destroy=n}t=t.next}while(t!==l)}}catch(v){ka(e,e.return,v)}}function Pt(a,e,t){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var u=l.next;n=u;do{if((n.tag&a)===a){var f=n.inst,v=f.destroy;if(v!==void 0){f.destroy=void 0,l=e;var M=t,D=v;try{D()}catch(P){ka(l,M,P)}}}n=n.next}while(n!==u)}}catch(P){ka(e,e.return,P)}}function Id(a){var e=a.updateQueue;if(e!==null){var t=a.stateNode;try{Jh(e,t)}catch(n){ka(a,a.return,n)}}}function a1(a,e,t){t.props=pn(a.type,a.memoizedProps),t.state=a.memoizedState;try{t.componentWillUnmount()}catch(n){ka(a,e,n)}}function Il(a,e){try{var t=a.ref;if(t!==null){switch(a.tag){case 26:case 27:case 5:var n=a.stateNode;break;case 30:n=a.stateNode;break;default:n=a.stateNode}typeof t=="function"?a.refCleanup=t(n):t.current=n}}catch(l){ka(a,e,l)}}function $e(a,e){var t=a.ref,n=a.refCleanup;if(t!==null)if(typeof n=="function")try{n()}catch(l){ka(a,e,l)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){ka(a,e,l)}else t.current=null}function e1(a){var e=a.type,t=a.memoizedProps,n=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&n.focus();break a;case"img":t.src?n.src=t.src:t.srcSet&&(n.srcset=t.srcSet)}}catch(l){ka(a,a.return,l)}}function qs(a,e,t){try{var n=a.stateNode;Qm(n,a.type,t,e),n[me]=e}catch(l){ka(a,a.return,l)}}function t1(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&Yt(a.type)||a.tag===4}function Vs(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||t1(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&Yt(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function Zs(a,e,t){var n=a.tag;if(n===5||n===6)a=a.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(a,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(a),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=it));else if(n!==4&&(n===27&&Yt(a.type)&&(t=a.stateNode,e=null),a=a.child,a!==null))for(Zs(a,e,t),a=a.sibling;a!==null;)Zs(a,e,t),a=a.sibling}function br(a,e,t){var n=a.tag;if(n===5||n===6)a=a.stateNode,e?t.insertBefore(a,e):t.appendChild(a);else if(n!==4&&(n===27&&Yt(a.type)&&(t=a.stateNode),a=a.child,a!==null))for(br(a,e,t),a=a.sibling;a!==null;)br(a,e,t),a=a.sibling}function n1(a){var e=a.stateNode,t=a.memoizedProps;try{for(var n=a.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);ue(e,n,t),e[ne]=a,e[me]=t}catch(u){ka(a,a.return,u)}}var gt=!1,Xa=!1,Xs=!1,l1=typeof WeakSet=="function"?WeakSet:Set,ae=null;function Cm(a,e){if(a=a.containerInfo,yo=Hr,a=yh(a),Lu(a)){if("selectionStart"in a)var t={start:a.selectionStart,end:a.selectionEnd};else a:{t=(t=a.ownerDocument)&&t.defaultView||window;var n=t.getSelection&&t.getSelection();if(n&&n.rangeCount!==0){t=n.anchorNode;var l=n.anchorOffset,u=n.focusNode;n=n.focusOffset;try{t.nodeType,u.nodeType}catch{t=null;break a}var f=0,v=-1,M=-1,D=0,P=0,_=a,K=null;e:for(;;){for(var R;_!==t||l!==0&&_.nodeType!==3||(v=f+l),_!==u||n!==0&&_.nodeType!==3||(M=f+n),_.nodeType===3&&(f+=_.nodeValue.length),(R=_.firstChild)!==null;)K=_,_=R;for(;;){if(_===a)break e;if(K===t&&++D===l&&(v=f),K===u&&++P===n&&(M=f),(R=_.nextSibling)!==null)break;_=K,K=_.parentNode}_=R}t=v===-1||M===-1?null:{start:v,end:M}}else t=null}t=t||{start:0,end:0}}else t=null;for(po={focusedElem:a,selectionRange:t},Hr=!1,ae=e;ae!==null;)if(e=ae,a=e.child,(e.subtreeFlags&1028)!==0&&a!==null)a.return=e,ae=a;else for(;ae!==null;){switch(e=ae,u=e.alternate,a=e.flags,e.tag){case 0:if((a&4)!==0&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(t=0;t<a.length;t++)l=a[t],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((a&1024)!==0&&u!==null){a=void 0,t=e,l=u.memoizedProps,u=u.memoizedState,n=t.stateNode;try{var F=pn(t.type,l);a=n.getSnapshotBeforeUpdate(F,u),n.__reactInternalSnapshotBeforeUpdate=a}catch(ia){ka(t,t.return,ia)}}break;case 3:if((a&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)jo(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":jo(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(s(163))}if(a=e.sibling,a!==null){a.return=e.return,ae=a;break}ae=e.return}}function i1(a,e,t){var n=t.flags;switch(t.tag){case 0:case 11:case 15:pt(a,t),n&4&&$l(5,t);break;case 1:if(pt(a,t),n&4)if(a=t.stateNode,e===null)try{a.componentDidMount()}catch(f){ka(t,t.return,f)}else{var l=pn(t.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(l,e,a.__reactInternalSnapshotBeforeUpdate)}catch(f){ka(t,t.return,f)}}n&64&&Id(t),n&512&&Il(t,t.return);break;case 3:if(pt(a,t),n&64&&(a=t.updateQueue,a!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{Jh(a,e)}catch(f){ka(t,t.return,f)}}break;case 27:e===null&&n&4&&n1(t);case 26:case 5:pt(a,t),e===null&&n&4&&e1(t),n&512&&Il(t,t.return);break;case 12:pt(a,t);break;case 31:pt(a,t),n&4&&s1(a,t);break;case 13:pt(a,t),n&4&&o1(a,t),n&64&&(a=t.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(t=Pm.bind(null,t),n0(a,t))));break;case 22:if(n=t.memoizedState!==null||gt,!n){e=e!==null&&e.memoizedState!==null||Xa,l=gt;var u=Xa;gt=n,(Xa=e)&&!u?vt(a,t,(t.subtreeFlags&8772)!==0):pt(a,t),gt=l,Xa=u}break;case 30:break;default:pt(a,t)}}function r1(a){var e=a.alternate;e!==null&&(a.alternate=null,r1(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&xu(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var Ua=null,ye=!1;function yt(a,e,t){for(t=t.child;t!==null;)u1(a,e,t),t=t.sibling}function u1(a,e,t){if(Se&&typeof Se.onCommitFiberUnmount=="function")try{Se.onCommitFiberUnmount(Al,t)}catch{}switch(t.tag){case 26:Xa||$e(t,e),yt(a,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Xa||$e(t,e);var n=Ua,l=ye;Yt(t.type)&&(Ua=t.stateNode,ye=!1),yt(a,e,t),si(t.stateNode),Ua=n,ye=l;break;case 5:Xa||$e(t,e);case 6:if(n=Ua,l=ye,Ua=null,yt(a,e,t),Ua=n,ye=l,Ua!==null)if(ye)try{(Ua.nodeType===9?Ua.body:Ua.nodeName==="HTML"?Ua.ownerDocument.body:Ua).removeChild(t.stateNode)}catch(u){ka(t,e,u)}else try{Ua.removeChild(t.stateNode)}catch(u){ka(t,e,u)}break;case 18:Ua!==null&&(ye?(a=Ua,I1(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.stateNode),hl(a)):I1(Ua,t.stateNode));break;case 4:n=Ua,l=ye,Ua=t.stateNode.containerInfo,ye=!0,yt(a,e,t),Ua=n,ye=l;break;case 0:case 11:case 14:case 15:Pt(2,t,e),Xa||Pt(4,t,e),yt(a,e,t);break;case 1:Xa||($e(t,e),n=t.stateNode,typeof n.componentWillUnmount=="function"&&a1(t,e,n)),yt(a,e,t);break;case 21:yt(a,e,t);break;case 22:Xa=(n=Xa)||t.memoizedState!==null,yt(a,e,t),Xa=n;break;default:yt(a,e,t)}}function s1(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null))){a=a.dehydrated;try{hl(a)}catch(t){ka(e,e.return,t)}}}function o1(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{hl(a)}catch(t){ka(e,e.return,t)}}function Dm(a){switch(a.tag){case 31:case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new l1),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new l1),e;default:throw Error(s(435,a.tag))}}function jr(a,e){var t=Dm(a);e.forEach(function(n){if(!t.has(n)){t.add(n);var l=Om.bind(null,a,n);n.then(l,l)}})}function pe(a,e){var t=e.deletions;if(t!==null)for(var n=0;n<t.length;n++){var l=t[n],u=a,f=e,v=f;a:for(;v!==null;){switch(v.tag){case 27:if(Yt(v.type)){Ua=v.stateNode,ye=!1;break a}break;case 5:Ua=v.stateNode,ye=!1;break a;case 3:case 4:Ua=v.stateNode.containerInfo,ye=!0;break a}v=v.return}if(Ua===null)throw Error(s(160));u1(u,f,l),Ua=null,ye=!1,u=l.alternate,u!==null&&(u.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)c1(e,a),e=e.sibling}var Ze=null;function c1(a,e){var t=a.alternate,n=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:pe(e,a),ve(a),n&4&&(Pt(3,a,a.return),$l(3,a),Pt(5,a,a.return));break;case 1:pe(e,a),ve(a),n&512&&(Xa||t===null||$e(t,t.return)),n&64&&gt&&(a=a.updateQueue,a!==null&&(n=a.callbacks,n!==null&&(t=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:var l=Ze;if(pe(e,a),ve(a),n&512&&(Xa||t===null||$e(t,t.return)),n&4){var u=t!==null?t.memoizedState:null;if(n=a.memoizedState,t===null)if(n===null)if(a.stateNode===null){a:{n=a.type,t=a.memoizedProps,l=l.ownerDocument||l;e:switch(n){case"title":u=l.getElementsByTagName("title")[0],(!u||u[Tl]||u[ne]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=l.createElement(n),l.head.insertBefore(u,l.querySelector("head > title"))),ue(u,n,t),u[ne]=a,Ia(u),n=u;break a;case"link":var f=c2("link","href",l).get(n+(t.href||""));if(f){for(var v=0;v<f.length;v++)if(u=f[v],u.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&u.getAttribute("rel")===(t.rel==null?null:t.rel)&&u.getAttribute("title")===(t.title==null?null:t.title)&&u.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){f.splice(v,1);break e}}u=l.createElement(n),ue(u,n,t),l.head.appendChild(u);break;case"meta":if(f=c2("meta","content",l).get(n+(t.content||""))){for(v=0;v<f.length;v++)if(u=f[v],u.getAttribute("content")===(t.content==null?null:""+t.content)&&u.getAttribute("name")===(t.name==null?null:t.name)&&u.getAttribute("property")===(t.property==null?null:t.property)&&u.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&u.getAttribute("charset")===(t.charSet==null?null:t.charSet)){f.splice(v,1);break e}}u=l.createElement(n),ue(u,n,t),l.head.appendChild(u);break;default:throw Error(s(468,n))}u[ne]=a,Ia(u),n=u}a.stateNode=n}else h2(l,a.type,a.stateNode);else a.stateNode=o2(l,n,a.memoizedProps);else u!==n?(u===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):u.count--,n===null?h2(l,a.type,a.stateNode):o2(l,n,a.memoizedProps)):n===null&&a.stateNode!==null&&qs(a,a.memoizedProps,t.memoizedProps)}break;case 27:pe(e,a),ve(a),n&512&&(Xa||t===null||$e(t,t.return)),t!==null&&n&4&&qs(a,a.memoizedProps,t.memoizedProps);break;case 5:if(pe(e,a),ve(a),n&512&&(Xa||t===null||$e(t,t.return)),a.flags&32){l=a.stateNode;try{Rn(l,"")}catch(F){ka(a,a.return,F)}}n&4&&a.stateNode!=null&&(l=a.memoizedProps,qs(a,l,t!==null?t.memoizedProps:l)),n&1024&&(Xs=!0);break;case 6:if(pe(e,a),ve(a),n&4){if(a.stateNode===null)throw Error(s(162));n=a.memoizedProps,t=a.stateNode;try{t.nodeValue=n}catch(F){ka(a,a.return,F)}}break;case 3:if(Ur=null,l=Ze,Ze=Rr(e.containerInfo),pe(e,a),Ze=l,ve(a),n&4&&t!==null&&t.memoizedState.isDehydrated)try{hl(e.containerInfo)}catch(F){ka(a,a.return,F)}Xs&&(Xs=!1,h1(a));break;case 4:n=Ze,Ze=Rr(a.stateNode.containerInfo),pe(e,a),ve(a),Ze=n;break;case 12:pe(e,a),ve(a);break;case 31:pe(e,a),ve(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,jr(a,n)));break;case 13:pe(e,a),ve(a),a.child.flags&8192&&a.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Sr=Me()),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,jr(a,n)));break;case 22:l=a.memoizedState!==null;var M=t!==null&&t.memoizedState!==null,D=gt,P=Xa;if(gt=D||l,Xa=P||M,pe(e,a),Xa=P,gt=D,ve(a),n&8192)a:for(e=a.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(t===null||M||gt||Xa||vn(a)),t=null,e=a;;){if(e.tag===5||e.tag===26){if(t===null){M=t=e;try{if(u=M.stateNode,l)f=u.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none";else{v=M.stateNode;var _=M.memoizedProps.style,K=_!=null&&_.hasOwnProperty("display")?_.display:null;v.style.display=K==null||typeof K=="boolean"?"":(""+K).trim()}}catch(F){ka(M,M.return,F)}}}else if(e.tag===6){if(t===null){M=e;try{M.stateNode.nodeValue=l?"":M.memoizedProps}catch(F){ka(M,M.return,F)}}}else if(e.tag===18){if(t===null){M=e;try{var R=M.stateNode;l?a2(R,!0):a2(M.stateNode,!1)}catch(F){ka(M,M.return,F)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=a.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,jr(a,t))));break;case 19:pe(e,a),ve(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,jr(a,n)));break;case 30:break;case 21:break;default:pe(e,a),ve(a)}}function ve(a){var e=a.flags;if(e&2){try{for(var t,n=a.return;n!==null;){if(t1(n)){t=n;break}n=n.return}if(t==null)throw Error(s(160));switch(t.tag){case 27:var l=t.stateNode,u=Vs(a);br(a,u,l);break;case 5:var f=t.stateNode;t.flags&32&&(Rn(f,""),t.flags&=-33);var v=Vs(a);br(a,v,f);break;case 3:case 4:var M=t.stateNode.containerInfo,D=Vs(a);Zs(a,D,M);break;default:throw Error(s(161))}}catch(P){ka(a,a.return,P)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function h1(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;h1(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function pt(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)i1(a,e.alternate,e),e=e.sibling}function vn(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:Pt(4,e,e.return),vn(e);break;case 1:$e(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&a1(e,e.return,t),vn(e);break;case 27:si(e.stateNode);case 26:case 5:$e(e,e.return),vn(e);break;case 22:e.memoizedState===null&&vn(e);break;case 30:vn(e);break;default:vn(e)}a=a.sibling}}function vt(a,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,l=a,u=e,f=u.flags;switch(u.tag){case 0:case 11:case 15:vt(l,u,t),$l(4,u);break;case 1:if(vt(l,u,t),n=u,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(D){ka(n,n.return,D)}if(n=u,l=n.updateQueue,l!==null){var v=n.stateNode;try{var M=l.shared.hiddenCallbacks;if(M!==null)for(l.shared.hiddenCallbacks=null,l=0;l<M.length;l++)_h(M[l],v)}catch(D){ka(n,n.return,D)}}t&&f&64&&Id(u),Il(u,u.return);break;case 27:n1(u);case 26:case 5:vt(l,u,t),t&&n===null&&f&4&&e1(u),Il(u,u.return);break;case 12:vt(l,u,t);break;case 31:vt(l,u,t),t&&f&4&&s1(l,u);break;case 13:vt(l,u,t),t&&f&4&&o1(l,u);break;case 22:u.memoizedState===null&&vt(l,u,t),Il(u,u.return);break;case 30:break;default:vt(l,u,t)}e=e.sibling}}function Qs(a,e){var t=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(a!=null&&a.refCount++,t!=null&&Gl(t))}function Ws(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&Gl(a))}function Xe(a,e,t,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)d1(a,e,t,n),e=e.sibling}function d1(a,e,t,n){var l=e.flags;switch(e.tag){case 0:case 11:case 15:Xe(a,e,t,n),l&2048&&$l(9,e);break;case 1:Xe(a,e,t,n);break;case 3:Xe(a,e,t,n),l&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&Gl(a)));break;case 12:if(l&2048){Xe(a,e,t,n),a=e.stateNode;try{var u=e.memoizedProps,f=u.id,v=u.onPostCommit;typeof v=="function"&&v(f,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(M){ka(e,e.return,M)}}else Xe(a,e,t,n);break;case 31:Xe(a,e,t,n);break;case 13:Xe(a,e,t,n);break;case 23:break;case 22:u=e.stateNode,f=e.alternate,e.memoizedState!==null?u._visibility&2?Xe(a,e,t,n):ai(a,e):u._visibility&2?Xe(a,e,t,n):(u._visibility|=2,al(a,e,t,n,(e.subtreeFlags&10256)!==0||!1)),l&2048&&Qs(f,e);break;case 24:Xe(a,e,t,n),l&2048&&Ws(e.alternate,e);break;default:Xe(a,e,t,n)}}function al(a,e,t,n,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=a,f=e,v=t,M=n,D=f.flags;switch(f.tag){case 0:case 11:case 15:al(u,f,v,M,l),$l(8,f);break;case 23:break;case 22:var P=f.stateNode;f.memoizedState!==null?P._visibility&2?al(u,f,v,M,l):ai(u,f):(P._visibility|=2,al(u,f,v,M,l)),l&&D&2048&&Qs(f.alternate,f);break;case 24:al(u,f,v,M,l),l&&D&2048&&Ws(f.alternate,f);break;default:al(u,f,v,M,l)}e=e.sibling}}function ai(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=a,n=e,l=n.flags;switch(n.tag){case 22:ai(t,n),l&2048&&Qs(n.alternate,n);break;case 24:ai(t,n),l&2048&&Ws(n.alternate,n);break;default:ai(t,n)}e=e.sibling}}var ei=8192;function el(a,e,t){if(a.subtreeFlags&ei)for(a=a.child;a!==null;)f1(a,e,t),a=a.sibling}function f1(a,e,t){switch(a.tag){case 26:el(a,e,t),a.flags&ei&&a.memoizedState!==null&&g0(t,Ze,a.memoizedState,a.memoizedProps);break;case 5:el(a,e,t);break;case 3:case 4:var n=Ze;Ze=Rr(a.stateNode.containerInfo),el(a,e,t),Ze=n;break;case 22:a.memoizedState===null&&(n=a.alternate,n!==null&&n.memoizedState!==null?(n=ei,ei=16777216,el(a,e,t),ei=n):el(a,e,t));break;default:el(a,e,t)}}function m1(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function ti(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var n=e[t];ae=n,y1(n,a)}m1(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)g1(a),a=a.sibling}function g1(a){switch(a.tag){case 0:case 11:case 15:ti(a),a.flags&2048&&Pt(9,a,a.return);break;case 3:ti(a);break;case 12:ti(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,Mr(a)):ti(a);break;default:ti(a)}}function Mr(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var n=e[t];ae=n,y1(n,a)}m1(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:Pt(8,e,e.return),Mr(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,Mr(e));break;default:Mr(e)}a=a.sibling}}function y1(a,e){for(;ae!==null;){var t=ae;switch(t.tag){case 0:case 11:case 15:Pt(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var n=t.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Gl(t.memoizedState.cache)}if(n=t.child,n!==null)n.return=t,ae=n;else a:for(t=a;ae!==null;){n=ae;var l=n.sibling,u=n.return;if(r1(n),n===t){ae=null;break a}if(l!==null){l.return=u,ae=l;break a}ae=u}}}var Bm={getCacheForType:function(a){var e=ie(qa),t=e.data.get(a);return t===void 0&&(t=a(),e.data.set(a,t)),t},cacheSignal:function(){return ie(qa).controller.signal}},Km=typeof WeakMap=="function"?WeakMap:Map,Na=0,Ka=null,ga=null,va=0,Ta=0,Ce=null,Ot=!1,tl=!1,Fs=!1,bt=0,Ha=0,Gt=0,bn=0,$s=0,De=0,nl=0,ni=null,be=null,Is=!1,Sr=0,p1=0,Ar=1/0,xr=null,Ht=null,Qa=0,Lt=null,ll=null,jt=0,ao=0,eo=null,v1=null,li=0,to=null;function Be(){return(Na&2)!==0&&va!==0?va&-va:U.T!==null?so():Rc()}function b1(){if(De===0)if((va&536870912)===0||ja){var a=zi;zi<<=1,(zi&3932160)===0&&(zi=262144),De=a}else De=536870912;return a=Te.current,a!==null&&(a.flags|=32),De}function je(a,e,t){(a===Ka&&(Ta===2||Ta===9)||a.cancelPendingCommit!==null)&&(il(a,0),_t(a,va,De,!1)),Nl(a,t),((Na&2)===0||a!==Ka)&&(a===Ka&&((Na&2)===0&&(bn|=t),Ha===4&&_t(a,va,De,!1)),Ie(a))}function j1(a,e,t){if((Na&6)!==0)throw Error(s(327));var n=!t&&(e&127)===0&&(e&a.expiredLanes)===0||xl(a,e),l=n?Rm(a,e):lo(a,e,!0),u=n;do{if(l===0){tl&&!n&&_t(a,e,0,!1);break}else{if(t=a.current.alternate,u&&!zm(t)){l=lo(a,e,!1),u=!1;continue}if(l===2){if(u=e,a.errorRecoveryDisabledLanes&u)var f=0;else f=a.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){e=f;a:{var v=a;l=ni;var M=v.current.memoizedState.isDehydrated;if(M&&(il(v,f).flags|=256),f=lo(v,f,!1),f!==2){if(Fs&&!M){v.errorRecoveryDisabledLanes|=u,bn|=u,l=4;break a}u=be,be=l,u!==null&&(be===null?be=u:be.push.apply(be,u))}l=f}if(u=!1,l!==2)continue}}if(l===1){il(a,0),_t(a,e,0,!0);break}a:{switch(n=a,u=l,u){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e)break;case 6:_t(n,e,De,!Ot);break a;case 2:be=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Sr+300-Me(),10<l)){if(_t(n,e,De,!Ot),Ri(n,0,!0)!==0)break a;jt=e,n.timeoutHandle=F1(M1.bind(null,n,t,be,xr,Is,e,De,bn,nl,Ot,u,"Throttled",-0,0),l);break a}M1(n,t,be,xr,Is,e,De,bn,nl,Ot,u,null,-0,0)}}break}while(!0);Ie(a)}function M1(a,e,t,n,l,u,f,v,M,D,P,_,K,R){if(a.timeoutHandle=-1,_=e.subtreeFlags,_&8192||(_&16785408)===16785408){_={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:it},f1(e,u,_);var F=(u&62914560)===u?Sr-Me():(u&4194048)===u?p1-Me():0;if(F=y0(_,F),F!==null){jt=u,a.cancelPendingCommit=F(D1.bind(null,a,e,u,t,n,l,f,v,M,P,_,null,K,R)),_t(a,u,f,!D);return}}D1(a,e,u,t,n,l,f,v,M)}function zm(a){for(var e=a;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var n=0;n<t.length;n++){var l=t[n],u=l.getSnapshot;l=l.value;try{if(!xe(u(),l))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function _t(a,e,t,n){e&=~$s,e&=~bn,a.suspendedLanes|=e,a.pingedLanes&=~e,n&&(a.warmLanes|=e),n=a.expirationTimes;for(var l=e;0<l;){var u=31-Ae(l),f=1<<u;n[u]=-1,l&=~f}t!==0&&Kc(a,t,e)}function Nr(){return(Na&6)===0?(ii(0),!1):!0}function no(){if(ga!==null){if(Ta===0)var a=ga.return;else a=ga,ot=cn=null,bs(a),Qn=null,Ll=0,a=ga;for(;a!==null;)$d(a.alternate,a),a=a.return;ga=null}}function il(a,e){var t=a.timeoutHandle;t!==-1&&(a.timeoutHandle=-1,$m(t)),t=a.cancelPendingCommit,t!==null&&(a.cancelPendingCommit=null,t()),jt=0,no(),Ka=a,ga=t=ut(a.current,null),va=e,Ta=0,Ce=null,Ot=!1,tl=xl(a,e),Fs=!1,nl=De=$s=bn=Gt=Ha=0,be=ni=null,Is=!1,(e&8)!==0&&(e|=e&32);var n=a.entangledLanes;if(n!==0)for(a=a.entanglements,n&=e;0<n;){var l=31-Ae(n),u=1<<l;e|=a[l],n&=~u}return bt=e,Vi(),t}function S1(a,e){da=null,U.H=Ql,e===Xn||e===ar?(e=Oh(),Ta=3):e===us?(e=Oh(),Ta=4):Ta=e===ws?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ce=e,ga===null&&(Ha=1,mr(a,Ue(e,a.current)))}function A1(){var a=Te.current;return a===null?!0:(va&4194048)===va?He===null:(va&62914560)===va||(va&536870912)!==0?a===He:!1}function x1(){var a=U.H;return U.H=Ql,a===null?Ql:a}function N1(){var a=U.A;return U.A=Bm,a}function Tr(){Ha=4,Ot||(va&4194048)!==va&&Te.current!==null||(tl=!0),(Gt&134217727)===0&&(bn&134217727)===0||Ka===null||_t(Ka,va,De,!1)}function lo(a,e,t){var n=Na;Na|=2;var l=x1(),u=N1();(Ka!==a||va!==e)&&(xr=null,il(a,e)),e=!1;var f=Ha;a:do try{if(Ta!==0&&ga!==null){var v=ga,M=Ce;switch(Ta){case 8:no(),f=6;break a;case 3:case 2:case 9:case 6:Te.current===null&&(e=!0);var D=Ta;if(Ta=0,Ce=null,rl(a,v,M,D),t&&tl){f=0;break a}break;default:D=Ta,Ta=0,Ce=null,rl(a,v,M,D)}}Em(),f=Ha;break}catch(P){S1(a,P)}while(!0);return e&&a.shellSuspendCounter++,ot=cn=null,Na=n,U.H=l,U.A=u,ga===null&&(Ka=null,va=0,Vi()),f}function Em(){for(;ga!==null;)T1(ga)}function Rm(a,e){var t=Na;Na|=2;var n=x1(),l=N1();Ka!==a||va!==e?(xr=null,Ar=Me()+500,il(a,e)):tl=xl(a,e);a:do try{if(Ta!==0&&ga!==null){e=ga;var u=Ce;e:switch(Ta){case 1:Ta=0,Ce=null,rl(a,e,u,1);break;case 2:case 9:if(Uh(u)){Ta=0,Ce=null,k1(e);break}e=function(){Ta!==2&&Ta!==9||Ka!==a||(Ta=7),Ie(a)},u.then(e,e);break a;case 3:Ta=7;break a;case 4:Ta=5;break a;case 7:Uh(u)?(Ta=0,Ce=null,k1(e)):(Ta=0,Ce=null,rl(a,e,u,7));break;case 5:var f=null;switch(ga.tag){case 26:f=ga.memoizedState;case 5:case 27:var v=ga;if(f?d2(f):v.stateNode.complete){Ta=0,Ce=null;var M=v.sibling;if(M!==null)ga=M;else{var D=v.return;D!==null?(ga=D,kr(D)):ga=null}break e}}Ta=0,Ce=null,rl(a,e,u,5);break;case 6:Ta=0,Ce=null,rl(a,e,u,6);break;case 8:no(),Ha=6;break a;default:throw Error(s(462))}}wm();break}catch(P){S1(a,P)}while(!0);return ot=cn=null,U.H=n,U.A=l,Na=t,ga!==null?0:(Ka=null,va=0,Vi(),Ha)}function wm(){for(;ga!==null&&!nf();)T1(ga)}function T1(a){var e=Wd(a.alternate,a,bt);a.memoizedProps=a.pendingProps,e===null?kr(a):ga=e}function k1(a){var e=a,t=e.alternate;switch(e.tag){case 15:case 0:e=Yd(t,e,e.pendingProps,e.type,void 0,va);break;case 11:e=Yd(t,e,e.pendingProps,e.type.render,e.ref,va);break;case 5:bs(e);default:$d(t,e),e=ga=Nh(e,bt),e=Wd(t,e,bt)}a.memoizedProps=a.pendingProps,e===null?kr(a):ga=e}function rl(a,e,t,n){ot=cn=null,bs(e),Qn=null,Ll=0;var l=e.return;try{if(Am(a,l,e,t,va)){Ha=1,mr(a,Ue(t,a.current)),ga=null;return}}catch(u){if(l!==null)throw ga=l,u;Ha=1,mr(a,Ue(t,a.current)),ga=null;return}e.flags&32768?(ja||n===1?a=!0:tl||(va&536870912)!==0?a=!1:(Ot=a=!0,(n===2||n===9||n===3||n===6)&&(n=Te.current,n!==null&&n.tag===13&&(n.flags|=16384))),C1(e,a)):kr(e)}function kr(a){var e=a;do{if((e.flags&32768)!==0){C1(e,Ot);return}a=e.return;var t=Tm(e.alternate,e,bt);if(t!==null){ga=t;return}if(e=e.sibling,e!==null){ga=e;return}ga=e=a}while(e!==null);Ha===0&&(Ha=5)}function C1(a,e){do{var t=km(a.alternate,a);if(t!==null){t.flags&=32767,ga=t;return}if(t=a.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(a=a.sibling,a!==null)){ga=a;return}ga=a=t}while(a!==null);Ha=6,ga=null}function D1(a,e,t,n,l,u,f,v,M){a.cancelPendingCommit=null;do Cr();while(Qa!==0);if((Na&6)!==0)throw Error(s(327));if(e!==null){if(e===a.current)throw Error(s(177));if(u=e.lanes|e.childLanes,u|=Vu,mf(a,t,u,f,v,M),a===Ka&&(ga=Ka=null,va=0),ll=e,Lt=a,jt=t,ao=u,eo=l,v1=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,Gm(Bi,function(){return R1(),null})):(a.callbackNode=null,a.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=U.T,U.T=null,l=Z.p,Z.p=2,f=Na,Na|=4;try{Cm(a,e,t)}finally{Na=f,Z.p=l,U.T=n}}Qa=1,B1(),K1(),z1()}}function B1(){if(Qa===1){Qa=0;var a=Lt,e=ll,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=U.T,U.T=null;var n=Z.p;Z.p=2;var l=Na;Na|=4;try{c1(e,a);var u=po,f=yh(a.containerInfo),v=u.focusedElem,M=u.selectionRange;if(f!==v&&v&&v.ownerDocument&&gh(v.ownerDocument.documentElement,v)){if(M!==null&&Lu(v)){var D=M.start,P=M.end;if(P===void 0&&(P=D),"selectionStart"in v)v.selectionStart=D,v.selectionEnd=Math.min(P,v.value.length);else{var _=v.ownerDocument||document,K=_&&_.defaultView||window;if(K.getSelection){var R=K.getSelection(),F=v.textContent.length,ia=Math.min(M.start,F),Ba=M.end===void 0?ia:Math.min(M.end,F);!R.extend&&ia>Ba&&(f=Ba,Ba=ia,ia=f);var T=mh(v,ia),x=mh(v,Ba);if(T&&x&&(R.rangeCount!==1||R.anchorNode!==T.node||R.anchorOffset!==T.offset||R.focusNode!==x.node||R.focusOffset!==x.offset)){var C=_.createRange();C.setStart(T.node,T.offset),R.removeAllRanges(),ia>Ba?(R.addRange(C),R.extend(x.node,x.offset)):(C.setEnd(x.node,x.offset),R.addRange(C))}}}}for(_=[],R=v;R=R.parentNode;)R.nodeType===1&&_.push({element:R,left:R.scrollLeft,top:R.scrollTop});for(typeof v.focus=="function"&&v.focus(),v=0;v<_.length;v++){var H=_[v];H.element.scrollLeft=H.left,H.element.scrollTop=H.top}}Hr=!!yo,po=yo=null}finally{Na=l,Z.p=n,U.T=t}}a.current=e,Qa=2}}function K1(){if(Qa===2){Qa=0;var a=Lt,e=ll,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=U.T,U.T=null;var n=Z.p;Z.p=2;var l=Na;Na|=4;try{i1(a,e.alternate,e)}finally{Na=l,Z.p=n,U.T=t}}Qa=3}}function z1(){if(Qa===4||Qa===3){Qa=0,lf();var a=Lt,e=ll,t=jt,n=v1;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Qa=5:(Qa=0,ll=Lt=null,E1(a,a.pendingLanes));var l=a.pendingLanes;if(l===0&&(Ht=null),Su(t),e=e.stateNode,Se&&typeof Se.onCommitFiberRoot=="function")try{Se.onCommitFiberRoot(Al,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=U.T,l=Z.p,Z.p=2,U.T=null;try{for(var u=a.onRecoverableError,f=0;f<n.length;f++){var v=n[f];u(v.value,{componentStack:v.stack})}}finally{U.T=e,Z.p=l}}(jt&3)!==0&&Cr(),Ie(a),l=a.pendingLanes,(t&261930)!==0&&(l&42)!==0?a===to?li++:(li=0,to=a):li=0,ii(0)}}function E1(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,Gl(e)))}function Cr(){return B1(),K1(),z1(),R1()}function R1(){if(Qa!==5)return!1;var a=Lt,e=ao;ao=0;var t=Su(jt),n=U.T,l=Z.p;try{Z.p=32>t?32:t,U.T=null,t=eo,eo=null;var u=Lt,f=jt;if(Qa=0,ll=Lt=null,jt=0,(Na&6)!==0)throw Error(s(331));var v=Na;if(Na|=4,g1(u.current),d1(u,u.current,f,t),Na=v,ii(0,!1),Se&&typeof Se.onPostCommitFiberRoot=="function")try{Se.onPostCommitFiberRoot(Al,u)}catch{}return!0}finally{Z.p=l,U.T=n,E1(a,e)}}function w1(a,e,t){e=Ue(t,e),e=Rs(a.stateNode,e,2),a=Rt(a,e,2),a!==null&&(Nl(a,2),Ie(a))}function ka(a,e,t){if(a.tag===3)w1(a,a,t);else for(;e!==null;){if(e.tag===3){w1(e,a,t);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ht===null||!Ht.has(n))){a=Ue(t,a),t=Ud(2),n=Rt(e,t,2),n!==null&&(Pd(t,n,e,a),Nl(n,2),Ie(n));break}}e=e.return}}function io(a,e,t){var n=a.pingCache;if(n===null){n=a.pingCache=new Km;var l=new Set;n.set(e,l)}else l=n.get(e),l===void 0&&(l=new Set,n.set(e,l));l.has(t)||(Fs=!0,l.add(t),a=Um.bind(null,a,e,t),e.then(a,a))}function Um(a,e,t){var n=a.pingCache;n!==null&&n.delete(e),a.pingedLanes|=a.suspendedLanes&t,a.warmLanes&=~t,Ka===a&&(va&t)===t&&(Ha===4||Ha===3&&(va&62914560)===va&&300>Me()-Sr?(Na&2)===0&&il(a,0):$s|=t,nl===va&&(nl=0)),Ie(a)}function U1(a,e){e===0&&(e=Bc()),a=un(a,e),a!==null&&(Nl(a,e),Ie(a))}function Pm(a){var e=a.memoizedState,t=0;e!==null&&(t=e.retryLane),U1(a,t)}function Om(a,e){var t=0;switch(a.tag){case 31:case 13:var n=a.stateNode,l=a.memoizedState;l!==null&&(t=l.retryLane);break;case 19:n=a.stateNode;break;case 22:n=a.stateNode._retryCache;break;default:throw Error(s(314))}n!==null&&n.delete(e),U1(a,t)}function Gm(a,e){return vu(a,e)}var Dr=null,ul=null,ro=!1,Br=!1,uo=!1,Jt=0;function Ie(a){a!==ul&&a.next===null&&(ul===null?Dr=ul=a:ul=ul.next=a),Br=!0,ro||(ro=!0,Lm())}function ii(a,e){if(!uo&&Br){uo=!0;do for(var t=!1,n=Dr;n!==null;){if(a!==0){var l=n.pendingLanes;if(l===0)var u=0;else{var f=n.suspendedLanes,v=n.pingedLanes;u=(1<<31-Ae(42|a)+1)-1,u&=l&~(f&~v),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(t=!0,H1(n,u))}else u=va,u=Ri(n,n===Ka?u:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(u&3)===0||xl(n,u)||(t=!0,H1(n,u));n=n.next}while(t);uo=!1}}function Hm(){P1()}function P1(){Br=ro=!1;var a=0;Jt!==0&&Fm()&&(a=Jt);for(var e=Me(),t=null,n=Dr;n!==null;){var l=n.next,u=O1(n,e);u===0?(n.next=null,t===null?Dr=l:t.next=l,l===null&&(ul=t)):(t=n,(a!==0||(u&3)!==0)&&(Br=!0)),n=l}Qa!==0&&Qa!==5||ii(a),Jt!==0&&(Jt=0)}function O1(a,e){for(var t=a.suspendedLanes,n=a.pingedLanes,l=a.expirationTimes,u=a.pendingLanes&-62914561;0<u;){var f=31-Ae(u),v=1<<f,M=l[f];M===-1?((v&t)===0||(v&n)!==0)&&(l[f]=ff(v,e)):M<=e&&(a.expiredLanes|=v),u&=~v}if(e=Ka,t=va,t=Ri(a,a===e?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n=a.callbackNode,t===0||a===e&&(Ta===2||Ta===9)||a.cancelPendingCommit!==null)return n!==null&&n!==null&&bu(n),a.callbackNode=null,a.callbackPriority=0;if((t&3)===0||xl(a,t)){if(e=t&-t,e===a.callbackPriority)return e;switch(n!==null&&bu(n),Su(t)){case 2:case 8:t=Cc;break;case 32:t=Bi;break;case 268435456:t=Dc;break;default:t=Bi}return n=G1.bind(null,a),t=vu(t,n),a.callbackPriority=e,a.callbackNode=t,e}return n!==null&&n!==null&&bu(n),a.callbackPriority=2,a.callbackNode=null,2}function G1(a,e){if(Qa!==0&&Qa!==5)return a.callbackNode=null,a.callbackPriority=0,null;var t=a.callbackNode;if(Cr()&&a.callbackNode!==t)return null;var n=va;return n=Ri(a,a===Ka?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n===0?null:(j1(a,n,e),O1(a,Me()),a.callbackNode!=null&&a.callbackNode===t?G1.bind(null,a):null)}function H1(a,e){if(Cr())return null;j1(a,e,!0)}function Lm(){Im(function(){(Na&6)!==0?vu(kc,Hm):P1()})}function so(){if(Jt===0){var a=Vn;a===0&&(a=Ki,Ki<<=1,(Ki&261888)===0&&(Ki=256)),Jt=a}return Jt}function L1(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:Oi(""+a)}function _1(a,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,a.id&&t.setAttribute("form",a.id),e.parentNode.insertBefore(t,e),a=new FormData(a),t.parentNode.removeChild(t),a}function _m(a,e,t,n,l){if(e==="submit"&&t&&t.stateNode===l){var u=L1((l[me]||null).action),f=n.submitter;f&&(e=(e=f[me]||null)?L1(e.formAction):f.getAttribute("formAction"),e!==null&&(u=e,f=null));var v=new _i("action","action",null,n,l);a.push({event:v,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Jt!==0){var M=f?_1(l,f):new FormData(l);Cs(t,{pending:!0,data:M,method:l.method,action:u},null,M)}}else typeof u=="function"&&(v.preventDefault(),M=f?_1(l,f):new FormData(l),Cs(t,{pending:!0,data:M,method:l.method,action:u},u,M))},currentTarget:l}]})}}for(var oo=0;oo<qu.length;oo++){var co=qu[oo],Jm=co.toLowerCase(),Ym=co[0].toUpperCase()+co.slice(1);Ve(Jm,"on"+Ym)}Ve(bh,"onAnimationEnd"),Ve(jh,"onAnimationIteration"),Ve(Mh,"onAnimationStart"),Ve("dblclick","onDoubleClick"),Ve("focusin","onFocus"),Ve("focusout","onBlur"),Ve(rm,"onTransitionRun"),Ve(um,"onTransitionStart"),Ve(sm,"onTransitionCancel"),Ve(Sh,"onTransitionEnd"),zn("onMouseEnter",["mouseout","mouseover"]),zn("onMouseLeave",["mouseout","mouseover"]),zn("onPointerEnter",["pointerout","pointerover"]),zn("onPointerLeave",["pointerout","pointerover"]),tn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),tn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),tn("onBeforeInput",["compositionend","keypress","textInput","paste"]),tn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),tn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),tn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ri="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ri));function J1(a,e){e=(e&4)!==0;for(var t=0;t<a.length;t++){var n=a[t],l=n.event;n=n.listeners;a:{var u=void 0;if(e)for(var f=n.length-1;0<=f;f--){var v=n[f],M=v.instance,D=v.currentTarget;if(v=v.listener,M!==u&&l.isPropagationStopped())break a;u=v,l.currentTarget=D;try{u(l)}catch(P){qi(P)}l.currentTarget=null,u=M}else for(f=0;f<n.length;f++){if(v=n[f],M=v.instance,D=v.currentTarget,v=v.listener,M!==u&&l.isPropagationStopped())break a;u=v,l.currentTarget=D;try{u(l)}catch(P){qi(P)}l.currentTarget=null,u=M}}}}function ya(a,e){var t=e[Au];t===void 0&&(t=e[Au]=new Set);var n=a+"__bubble";t.has(n)||(Y1(e,a,2,!1),t.add(n))}function ho(a,e,t){var n=0;e&&(n|=4),Y1(t,a,n,e)}var Kr="_reactListening"+Math.random().toString(36).slice(2);function fo(a){if(!a[Kr]){a[Kr]=!0,Pc.forEach(function(t){t!=="selectionchange"&&(qm.has(t)||ho(t,!1,a),ho(t,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[Kr]||(e[Kr]=!0,ho("selectionchange",!1,e))}}function Y1(a,e,t,n){switch(b2(e)){case 2:var l=b0;break;case 8:l=j0;break;default:l=Co}t=l.bind(null,e,t,a),l=void 0,!zu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),n?l!==void 0?a.addEventListener(e,t,{capture:!0,passive:l}):a.addEventListener(e,t,!0):l!==void 0?a.addEventListener(e,t,{passive:l}):a.addEventListener(e,t,!1)}function mo(a,e,t,n,l){var u=n;if((e&1)===0&&(e&2)===0&&n!==null)a:for(;;){if(n===null)return;var f=n.tag;if(f===3||f===4){var v=n.stateNode.containerInfo;if(v===l)break;if(f===4)for(f=n.return;f!==null;){var M=f.tag;if((M===3||M===4)&&f.stateNode.containerInfo===l)return;f=f.return}for(;v!==null;){if(f=Dn(v),f===null)return;if(M=f.tag,M===5||M===6||M===26||M===27){n=u=f;continue a}v=v.parentNode}}n=n.return}Qc(function(){var D=u,P=Bu(t),_=[];a:{var K=Ah.get(a);if(K!==void 0){var R=_i,F=a;switch(a){case"keypress":if(Hi(t)===0)break a;case"keydown":case"keyup":R=Of;break;case"focusin":F="focus",R=Uu;break;case"focusout":F="blur",R=Uu;break;case"beforeblur":case"afterblur":R=Uu;break;case"click":if(t.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":R=$c;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":R=Tf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":R=Lf;break;case bh:case jh:case Mh:R=Df;break;case Sh:R=Jf;break;case"scroll":case"scrollend":R=xf;break;case"wheel":R=qf;break;case"copy":case"cut":case"paste":R=Kf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":R=ah;break;case"toggle":case"beforetoggle":R=Zf}var ia=(e&4)!==0,Ba=!ia&&(a==="scroll"||a==="scrollend"),T=ia?K!==null?K+"Capture":null:K;ia=[];for(var x=D,C;x!==null;){var H=x;if(C=H.stateNode,H=H.tag,H!==5&&H!==26&&H!==27||C===null||T===null||(H=Cl(x,T),H!=null&&ia.push(ui(x,H,C))),Ba)break;x=x.return}0<ia.length&&(K=new R(K,F,null,t,P),_.push({event:K,listeners:ia}))}}if((e&7)===0){a:{if(K=a==="mouseover"||a==="pointerover",R=a==="mouseout"||a==="pointerout",K&&t!==Du&&(F=t.relatedTarget||t.fromElement)&&(Dn(F)||F[Cn]))break a;if((R||K)&&(K=P.window===P?P:(K=P.ownerDocument)?K.defaultView||K.parentWindow:window,R?(F=t.relatedTarget||t.toElement,R=D,F=F?Dn(F):null,F!==null&&(Ba=d(F),ia=F.tag,F!==Ba||ia!==5&&ia!==27&&ia!==6)&&(F=null)):(R=null,F=D),R!==F)){if(ia=$c,H="onMouseLeave",T="onMouseEnter",x="mouse",(a==="pointerout"||a==="pointerover")&&(ia=ah,H="onPointerLeave",T="onPointerEnter",x="pointer"),Ba=R==null?K:kl(R),C=F==null?K:kl(F),K=new ia(H,x+"leave",R,t,P),K.target=Ba,K.relatedTarget=C,H=null,Dn(P)===D&&(ia=new ia(T,x+"enter",F,t,P),ia.target=C,ia.relatedTarget=Ba,H=ia),Ba=H,R&&F)e:{for(ia=Vm,T=R,x=F,C=0,H=T;H;H=ia(H))C++;H=0;for(var ta=x;ta;ta=ia(ta))H++;for(;0<C-H;)T=ia(T),C--;for(;0<H-C;)x=ia(x),H--;for(;C--;){if(T===x||x!==null&&T===x.alternate){ia=T;break e}T=ia(T),x=ia(x)}ia=null}else ia=null;R!==null&&q1(_,K,R,ia,!1),F!==null&&Ba!==null&&q1(_,Ba,F,ia,!0)}}a:{if(K=D?kl(D):window,R=K.nodeName&&K.nodeName.toLowerCase(),R==="select"||R==="input"&&K.type==="file")var Aa=sh;else if(rh(K))if(oh)Aa=nm;else{Aa=em;var $=am}else R=K.nodeName,!R||R.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?D&&Cu(D.elementType)&&(Aa=sh):Aa=tm;if(Aa&&(Aa=Aa(a,D))){uh(_,Aa,t,P);break a}$&&$(a,K,D),a==="focusout"&&D&&K.type==="number"&&D.memoizedProps.value!=null&&ku(K,"number",K.value)}switch($=D?kl(D):window,a){case"focusin":(rh($)||$.contentEditable==="true")&&(On=$,_u=D,Ul=null);break;case"focusout":Ul=_u=On=null;break;case"mousedown":Ju=!0;break;case"contextmenu":case"mouseup":case"dragend":Ju=!1,ph(_,t,P);break;case"selectionchange":if(im)break;case"keydown":case"keyup":ph(_,t,P)}var fa;if(Ou)a:{switch(a){case"compositionstart":var ba="onCompositionStart";break a;case"compositionend":ba="onCompositionEnd";break a;case"compositionupdate":ba="onCompositionUpdate";break a}ba=void 0}else Pn?lh(a,t)&&(ba="onCompositionEnd"):a==="keydown"&&t.keyCode===229&&(ba="onCompositionStart");ba&&(eh&&t.locale!=="ko"&&(Pn||ba!=="onCompositionStart"?ba==="onCompositionEnd"&&Pn&&(fa=Wc()):(kt=P,Eu="value"in kt?kt.value:kt.textContent,Pn=!0)),$=zr(D,ba),0<$.length&&(ba=new Ic(ba,a,null,t,P),_.push({event:ba,listeners:$}),fa?ba.data=fa:(fa=ih(t),fa!==null&&(ba.data=fa)))),(fa=Qf?Wf(a,t):Ff(a,t))&&(ba=zr(D,"onBeforeInput"),0<ba.length&&($=new Ic("onBeforeInput","beforeinput",null,t,P),_.push({event:$,listeners:ba}),$.data=fa)),_m(_,a,D,t,P)}J1(_,e)})}function ui(a,e,t){return{instance:a,listener:e,currentTarget:t}}function zr(a,e){for(var t=e+"Capture",n=[];a!==null;){var l=a,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=Cl(a,t),l!=null&&n.unshift(ui(a,l,u)),l=Cl(a,e),l!=null&&n.push(ui(a,l,u))),a.tag===3)return n;a=a.return}return[]}function Vm(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function q1(a,e,t,n,l){for(var u=e._reactName,f=[];t!==null&&t!==n;){var v=t,M=v.alternate,D=v.stateNode;if(v=v.tag,M!==null&&M===n)break;v!==5&&v!==26&&v!==27||D===null||(M=D,l?(D=Cl(t,u),D!=null&&f.unshift(ui(t,D,M))):l||(D=Cl(t,u),D!=null&&f.push(ui(t,D,M)))),t=t.return}f.length!==0&&a.push({event:e,listeners:f})}var Zm=/\r\n?/g,Xm=/\u0000|\uFFFD/g;function V1(a){return(typeof a=="string"?a:""+a).replace(Zm,`
`).replace(Xm,"")}function Z1(a,e){return e=V1(e),V1(a)===e}function Da(a,e,t,n,l,u){switch(t){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||Rn(a,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&Rn(a,""+n);break;case"className":Ui(a,"class",n);break;case"tabIndex":Ui(a,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Ui(a,t,n);break;case"style":Zc(a,n,u);break;case"data":if(e!=="object"){Ui(a,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||t!=="href")){a.removeAttribute(t);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(t);break}n=Oi(""+n),a.setAttribute(t,n);break;case"action":case"formAction":if(typeof n=="function"){a.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(t==="formAction"?(e!=="input"&&Da(a,e,"name",l.name,l,null),Da(a,e,"formEncType",l.formEncType,l,null),Da(a,e,"formMethod",l.formMethod,l,null),Da(a,e,"formTarget",l.formTarget,l,null)):(Da(a,e,"encType",l.encType,l,null),Da(a,e,"method",l.method,l,null),Da(a,e,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(t);break}n=Oi(""+n),a.setAttribute(t,n);break;case"onClick":n!=null&&(a.onclick=it);break;case"onScroll":n!=null&&ya("scroll",a);break;case"onScrollEnd":n!=null&&ya("scrollend",a);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(s(61));if(t=n.__html,t!=null){if(l.children!=null)throw Error(s(60));a.innerHTML=t}}break;case"multiple":a.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":a.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){a.removeAttribute("xlink:href");break}t=Oi(""+n),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,""+n):a.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,""):a.removeAttribute(t);break;case"capture":case"download":n===!0?a.setAttribute(t,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,n):a.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?a.setAttribute(t,n):a.removeAttribute(t);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?a.removeAttribute(t):a.setAttribute(t,n);break;case"popover":ya("beforetoggle",a),ya("toggle",a),wi(a,"popover",n);break;case"xlinkActuate":lt(a,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":lt(a,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":lt(a,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":lt(a,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":lt(a,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":lt(a,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":lt(a,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":lt(a,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":lt(a,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":wi(a,"is",n);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=Sf.get(t)||t,wi(a,t,n))}}function go(a,e,t,n,l,u){switch(t){case"style":Zc(a,n,u);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(s(61));if(t=n.__html,t!=null){if(l.children!=null)throw Error(s(60));a.innerHTML=t}}break;case"children":typeof n=="string"?Rn(a,n):(typeof n=="number"||typeof n=="bigint")&&Rn(a,""+n);break;case"onScroll":n!=null&&ya("scroll",a);break;case"onScrollEnd":n!=null&&ya("scrollend",a);break;case"onClick":n!=null&&(a.onclick=it);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Oc.hasOwnProperty(t))a:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),e=t.slice(2,l?t.length-7:void 0),u=a[me]||null,u=u!=null?u[t]:null,typeof u=="function"&&a.removeEventListener(e,u,l),typeof n=="function")){typeof u!="function"&&u!==null&&(t in a?a[t]=null:a.hasAttribute(t)&&a.removeAttribute(t)),a.addEventListener(e,n,l);break a}t in a?a[t]=n:n===!0?a.setAttribute(t,""):wi(a,t,n)}}}function ue(a,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ya("error",a),ya("load",a);var n=!1,l=!1,u;for(u in t)if(t.hasOwnProperty(u)){var f=t[u];if(f!=null)switch(u){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Da(a,e,u,f,t,null)}}l&&Da(a,e,"srcSet",t.srcSet,t,null),n&&Da(a,e,"src",t.src,t,null);return;case"input":ya("invalid",a);var v=u=f=l=null,M=null,D=null;for(n in t)if(t.hasOwnProperty(n)){var P=t[n];if(P!=null)switch(n){case"name":l=P;break;case"type":f=P;break;case"checked":M=P;break;case"defaultChecked":D=P;break;case"value":u=P;break;case"defaultValue":v=P;break;case"children":case"dangerouslySetInnerHTML":if(P!=null)throw Error(s(137,e));break;default:Da(a,e,n,P,t,null)}}Jc(a,u,v,M,D,f,l,!1);return;case"select":ya("invalid",a),n=f=u=null;for(l in t)if(t.hasOwnProperty(l)&&(v=t[l],v!=null))switch(l){case"value":u=v;break;case"defaultValue":f=v;break;case"multiple":n=v;default:Da(a,e,l,v,t,null)}e=u,t=f,a.multiple=!!n,e!=null?En(a,!!n,e,!1):t!=null&&En(a,!!n,t,!0);return;case"textarea":ya("invalid",a),u=l=n=null;for(f in t)if(t.hasOwnProperty(f)&&(v=t[f],v!=null))switch(f){case"value":n=v;break;case"defaultValue":l=v;break;case"children":u=v;break;case"dangerouslySetInnerHTML":if(v!=null)throw Error(s(91));break;default:Da(a,e,f,v,t,null)}qc(a,n,l,u);return;case"option":for(M in t)t.hasOwnProperty(M)&&(n=t[M],n!=null)&&(M==="selected"?a.selected=n&&typeof n!="function"&&typeof n!="symbol":Da(a,e,M,n,t,null));return;case"dialog":ya("beforetoggle",a),ya("toggle",a),ya("cancel",a),ya("close",a);break;case"iframe":case"object":ya("load",a);break;case"video":case"audio":for(n=0;n<ri.length;n++)ya(ri[n],a);break;case"image":ya("error",a),ya("load",a);break;case"details":ya("toggle",a);break;case"embed":case"source":case"link":ya("error",a),ya("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(D in t)if(t.hasOwnProperty(D)&&(n=t[D],n!=null))switch(D){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Da(a,e,D,n,t,null)}return;default:if(Cu(e)){for(P in t)t.hasOwnProperty(P)&&(n=t[P],n!==void 0&&go(a,e,P,n,t,void 0));return}}for(v in t)t.hasOwnProperty(v)&&(n=t[v],n!=null&&Da(a,e,v,n,t,null))}function Qm(a,e,t,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,f=null,v=null,M=null,D=null,P=null;for(R in t){var _=t[R];if(t.hasOwnProperty(R)&&_!=null)switch(R){case"checked":break;case"value":break;case"defaultValue":M=_;default:n.hasOwnProperty(R)||Da(a,e,R,null,n,_)}}for(var K in n){var R=n[K];if(_=t[K],n.hasOwnProperty(K)&&(R!=null||_!=null))switch(K){case"type":u=R;break;case"name":l=R;break;case"checked":D=R;break;case"defaultChecked":P=R;break;case"value":f=R;break;case"defaultValue":v=R;break;case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(137,e));break;default:R!==_&&Da(a,e,K,R,n,_)}}Tu(a,f,v,M,D,P,u,l);return;case"select":R=f=v=K=null;for(u in t)if(M=t[u],t.hasOwnProperty(u)&&M!=null)switch(u){case"value":break;case"multiple":R=M;default:n.hasOwnProperty(u)||Da(a,e,u,null,n,M)}for(l in n)if(u=n[l],M=t[l],n.hasOwnProperty(l)&&(u!=null||M!=null))switch(l){case"value":K=u;break;case"defaultValue":v=u;break;case"multiple":f=u;default:u!==M&&Da(a,e,l,u,n,M)}e=v,t=f,n=R,K!=null?En(a,!!t,K,!1):!!n!=!!t&&(e!=null?En(a,!!t,e,!0):En(a,!!t,t?[]:"",!1));return;case"textarea":R=K=null;for(v in t)if(l=t[v],t.hasOwnProperty(v)&&l!=null&&!n.hasOwnProperty(v))switch(v){case"value":break;case"children":break;default:Da(a,e,v,null,n,l)}for(f in n)if(l=n[f],u=t[f],n.hasOwnProperty(f)&&(l!=null||u!=null))switch(f){case"value":K=l;break;case"defaultValue":R=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==u&&Da(a,e,f,l,n,u)}Yc(a,K,R);return;case"option":for(var F in t)K=t[F],t.hasOwnProperty(F)&&K!=null&&!n.hasOwnProperty(F)&&(F==="selected"?a.selected=!1:Da(a,e,F,null,n,K));for(M in n)K=n[M],R=t[M],n.hasOwnProperty(M)&&K!==R&&(K!=null||R!=null)&&(M==="selected"?a.selected=K&&typeof K!="function"&&typeof K!="symbol":Da(a,e,M,K,n,R));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ia in t)K=t[ia],t.hasOwnProperty(ia)&&K!=null&&!n.hasOwnProperty(ia)&&Da(a,e,ia,null,n,K);for(D in n)if(K=n[D],R=t[D],n.hasOwnProperty(D)&&K!==R&&(K!=null||R!=null))switch(D){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(s(137,e));break;default:Da(a,e,D,K,n,R)}return;default:if(Cu(e)){for(var Ba in t)K=t[Ba],t.hasOwnProperty(Ba)&&K!==void 0&&!n.hasOwnProperty(Ba)&&go(a,e,Ba,void 0,n,K);for(P in n)K=n[P],R=t[P],!n.hasOwnProperty(P)||K===R||K===void 0&&R===void 0||go(a,e,P,K,n,R);return}}for(var T in t)K=t[T],t.hasOwnProperty(T)&&K!=null&&!n.hasOwnProperty(T)&&Da(a,e,T,null,n,K);for(_ in n)K=n[_],R=t[_],!n.hasOwnProperty(_)||K===R||K==null&&R==null||Da(a,e,_,K,n,R)}function X1(a){switch(a){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Wm(){if(typeof performance.getEntriesByType=="function"){for(var a=0,e=0,t=performance.getEntriesByType("resource"),n=0;n<t.length;n++){var l=t[n],u=l.transferSize,f=l.initiatorType,v=l.duration;if(u&&v&&X1(f)){for(f=0,v=l.responseEnd,n+=1;n<t.length;n++){var M=t[n],D=M.startTime;if(D>v)break;var P=M.transferSize,_=M.initiatorType;P&&X1(_)&&(M=M.responseEnd,f+=P*(M<v?1:(v-D)/(M-D)))}if(--n,e+=8*(u+f)/(l.duration/1e3),a++,10<a)break}}if(0<a)return e/a/1e6}return navigator.connection&&(a=navigator.connection.downlink,typeof a=="number")?a:5}var yo=null,po=null;function Er(a){return a.nodeType===9?a:a.ownerDocument}function Q1(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function W1(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function vo(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bo=null;function Fm(){var a=window.event;return a&&a.type==="popstate"?a===bo?!1:(bo=a,!0):(bo=null,!1)}var F1=typeof setTimeout=="function"?setTimeout:void 0,$m=typeof clearTimeout=="function"?clearTimeout:void 0,$1=typeof Promise=="function"?Promise:void 0,Im=typeof queueMicrotask=="function"?queueMicrotask:typeof $1<"u"?function(a){return $1.resolve(null).then(a).catch(a0)}:F1;function a0(a){setTimeout(function(){throw a})}function Yt(a){return a==="head"}function I1(a,e){var t=e,n=0;do{var l=t.nextSibling;if(a.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(n===0){a.removeChild(l),hl(e);return}n--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")n++;else if(t==="html")si(a.ownerDocument.documentElement);else if(t==="head"){t=a.ownerDocument.head,si(t);for(var u=t.firstChild;u;){var f=u.nextSibling,v=u.nodeName;u[Tl]||v==="SCRIPT"||v==="STYLE"||v==="LINK"&&u.rel.toLowerCase()==="stylesheet"||t.removeChild(u),u=f}}else t==="body"&&si(a.ownerDocument.body);t=l}while(t);hl(e)}function a2(a,e){var t=a;a=0;do{var n=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),n&&n.nodeType===8)if(t=n.data,t==="/$"){if(a===0)break;a--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||a++;t=n}while(t)}function jo(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":jo(t),xu(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}a.removeChild(t)}}function e0(a,e,t,n){for(;a.nodeType===1;){var l=t;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(n){if(!a[Tl])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(u=a.getAttribute("rel"),u==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(u!==l.rel||a.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||a.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||a.getAttribute("title")!==(l.title==null?null:l.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(u=a.getAttribute("src"),(u!==(l.src==null?null:l.src)||a.getAttribute("type")!==(l.type==null?null:l.type)||a.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&a.getAttribute("name")===u)return a}else return a;if(a=Le(a.nextSibling),a===null)break}return null}function t0(a,e,t){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!t||(a=Le(a.nextSibling),a===null))return null;return a}function e2(a,e){for(;a.nodeType!==8;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!e||(a=Le(a.nextSibling),a===null))return null;return a}function Mo(a){return a.data==="$?"||a.data==="$~"}function So(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState!=="loading"}function n0(a,e){var t=a.ownerDocument;if(a.data==="$~")a._reactRetry=e;else if(a.data!=="$?"||t.readyState!=="loading")e();else{var n=function(){e(),t.removeEventListener("DOMContentLoaded",n)};t.addEventListener("DOMContentLoaded",n),a._reactRetry=n}}function Le(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return a}var Ao=null;function t2(a){a=a.nextSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="/$"||t==="/&"){if(e===0)return Le(a.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}a=a.nextSibling}return null}function n2(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return a;e--}else t!=="/$"&&t!=="/&"||e++}a=a.previousSibling}return null}function l2(a,e,t){switch(e=Er(t),a){case"html":if(a=e.documentElement,!a)throw Error(s(452));return a;case"head":if(a=e.head,!a)throw Error(s(453));return a;case"body":if(a=e.body,!a)throw Error(s(454));return a;default:throw Error(s(451))}}function si(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);xu(a)}var _e=new Map,i2=new Set;function Rr(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var Mt=Z.d;Z.d={f:l0,r:i0,D:r0,C:u0,L:s0,m:o0,X:h0,S:c0,M:d0};function l0(){var a=Mt.f(),e=Nr();return a||e}function i0(a){var e=Bn(a);e!==null&&e.tag===5&&e.type==="form"?Sd(e):Mt.r(a)}var sl=typeof document>"u"?null:document;function r2(a,e,t){var n=sl;if(n&&typeof e=="string"&&e){var l=Re(e);l='link[rel="'+a+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),i2.has(l)||(i2.add(l),a={rel:a,crossOrigin:t,href:e},n.querySelector(l)===null&&(e=n.createElement("link"),ue(e,"link",a),Ia(e),n.head.appendChild(e)))}}function r0(a){Mt.D(a),r2("dns-prefetch",a,null)}function u0(a,e){Mt.C(a,e),r2("preconnect",a,e)}function s0(a,e,t){Mt.L(a,e,t);var n=sl;if(n&&a&&e){var l='link[rel="preload"][as="'+Re(e)+'"]';e==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+Re(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+Re(t.imageSizes)+'"]')):l+='[href="'+Re(a)+'"]';var u=l;switch(e){case"style":u=ol(a);break;case"script":u=cl(a)}_e.has(u)||(a=j({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:a,as:e},t),_e.set(u,a),n.querySelector(l)!==null||e==="style"&&n.querySelector(oi(u))||e==="script"&&n.querySelector(ci(u))||(e=n.createElement("link"),ue(e,"link",a),Ia(e),n.head.appendChild(e)))}}function o0(a,e){Mt.m(a,e);var t=sl;if(t&&a){var n=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Re(n)+'"][href="'+Re(a)+'"]',u=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=cl(a)}if(!_e.has(u)&&(a=j({rel:"modulepreload",href:a},e),_e.set(u,a),t.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(ci(u)))return}n=t.createElement("link"),ue(n,"link",a),Ia(n),t.head.appendChild(n)}}}function c0(a,e,t){Mt.S(a,e,t);var n=sl;if(n&&a){var l=Kn(n).hoistableStyles,u=ol(a);e=e||"default";var f=l.get(u);if(!f){var v={loading:0,preload:null};if(f=n.querySelector(oi(u)))v.loading=5;else{a=j({rel:"stylesheet",href:a,"data-precedence":e},t),(t=_e.get(u))&&xo(a,t);var M=f=n.createElement("link");Ia(M),ue(M,"link",a),M._p=new Promise(function(D,P){M.onload=D,M.onerror=P}),M.addEventListener("load",function(){v.loading|=1}),M.addEventListener("error",function(){v.loading|=2}),v.loading|=4,wr(f,e,n)}f={type:"stylesheet",instance:f,count:1,state:v},l.set(u,f)}}}function h0(a,e){Mt.X(a,e);var t=sl;if(t&&a){var n=Kn(t).hoistableScripts,l=cl(a),u=n.get(l);u||(u=t.querySelector(ci(l)),u||(a=j({src:a,async:!0},e),(e=_e.get(l))&&No(a,e),u=t.createElement("script"),Ia(u),ue(u,"link",a),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},n.set(l,u))}}function d0(a,e){Mt.M(a,e);var t=sl;if(t&&a){var n=Kn(t).hoistableScripts,l=cl(a),u=n.get(l);u||(u=t.querySelector(ci(l)),u||(a=j({src:a,async:!0,type:"module"},e),(e=_e.get(l))&&No(a,e),u=t.createElement("script"),Ia(u),ue(u,"link",a),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},n.set(l,u))}}function u2(a,e,t,n){var l=(l=ha.current)?Rr(l):null;if(!l)throw Error(s(446));switch(a){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=ol(t.href),t=Kn(l).hoistableStyles,n=t.get(e),n||(n={type:"style",instance:null,count:0,state:null},t.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){a=ol(t.href);var u=Kn(l).hoistableStyles,f=u.get(a);if(f||(l=l.ownerDocument||l,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(a,f),(u=l.querySelector(oi(a)))&&!u._p&&(f.instance=u,f.state.loading=5),_e.has(a)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},_e.set(a,t),u||f0(l,a,t,f.state))),e&&n===null)throw Error(s(528,""));return f}if(e&&n!==null)throw Error(s(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=cl(t),t=Kn(l).hoistableScripts,n=t.get(e),n||(n={type:"script",instance:null,count:0,state:null},t.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,a))}}function ol(a){return'href="'+Re(a)+'"'}function oi(a){return'link[rel="stylesheet"]['+a+"]"}function s2(a){return j({},a,{"data-precedence":a.precedence,precedence:null})}function f0(a,e,t,n){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=a.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),ue(e,"link",t),Ia(e),a.head.appendChild(e))}function cl(a){return'[src="'+Re(a)+'"]'}function ci(a){return"script[async]"+a}function o2(a,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var n=a.querySelector('style[data-href~="'+Re(t.href)+'"]');if(n)return e.instance=n,Ia(n),n;var l=j({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return n=(a.ownerDocument||a).createElement("style"),Ia(n),ue(n,"style",l),wr(n,t.precedence,a),e.instance=n;case"stylesheet":l=ol(t.href);var u=a.querySelector(oi(l));if(u)return e.state.loading|=4,e.instance=u,Ia(u),u;n=s2(t),(l=_e.get(l))&&xo(n,l),u=(a.ownerDocument||a).createElement("link"),Ia(u);var f=u;return f._p=new Promise(function(v,M){f.onload=v,f.onerror=M}),ue(u,"link",n),e.state.loading|=4,wr(u,t.precedence,a),e.instance=u;case"script":return u=cl(t.src),(l=a.querySelector(ci(u)))?(e.instance=l,Ia(l),l):(n=t,(l=_e.get(u))&&(n=j({},t),No(n,l)),a=a.ownerDocument||a,l=a.createElement("script"),Ia(l),ue(l,"link",n),a.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,wr(n,t.precedence,a));return e.instance}function wr(a,e,t){for(var n=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,u=l,f=0;f<n.length;f++){var v=n[f];if(v.dataset.precedence===e)u=v;else if(u!==l)break}u?u.parentNode.insertBefore(a,u.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(a,e.firstChild))}function xo(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function No(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var Ur=null;function c2(a,e,t){if(Ur===null){var n=new Map,l=Ur=new Map;l.set(t,n)}else l=Ur,n=l.get(t),n||(n=new Map,l.set(t,n));if(n.has(a))return n;for(n.set(a,null),t=t.getElementsByTagName(a),l=0;l<t.length;l++){var u=t[l];if(!(u[Tl]||u[ne]||a==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var f=u.getAttribute(e)||"";f=a+f;var v=n.get(f);v?v.push(u):n.set(f,[u])}}return n}function h2(a,e,t){a=a.ownerDocument||a,a.head.insertBefore(t,e==="title"?a.querySelector("head > title"):null)}function m0(a,e,t){if(t===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(a=e.disabled,typeof e.precedence=="string"&&a==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function d2(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}function g0(a,e,t,n){if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=ol(n.href),u=e.querySelector(oi(l));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=Pr.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=u,Ia(u);return}u=e.ownerDocument||e,n=s2(n),(l=_e.get(l))&&xo(n,l),u=u.createElement("link"),Ia(u);var f=u;f._p=new Promise(function(v,M){f.onload=v,f.onerror=M}),ue(u,"link",n),t.instance=u}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=Pr.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}var To=0;function y0(a,e){return a.stylesheets&&a.count===0&&Gr(a,a.stylesheets),0<a.count||0<a.imgCount?function(t){var n=setTimeout(function(){if(a.stylesheets&&Gr(a,a.stylesheets),a.unsuspend){var u=a.unsuspend;a.unsuspend=null,u()}},6e4+e);0<a.imgBytes&&To===0&&(To=62500*Wm());var l=setTimeout(function(){if(a.waitingForImages=!1,a.count===0&&(a.stylesheets&&Gr(a,a.stylesheets),a.unsuspend)){var u=a.unsuspend;a.unsuspend=null,u()}},(a.imgBytes>To?50:800)+e);return a.unsuspend=t,function(){a.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function Pr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Gr(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var Or=null;function Gr(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,Or=new Map,e.forEach(p0,a),Or=null,Pr.call(a))}function p0(a,e){if(!(e.state.loading&4)){var t=Or.get(a);if(t)var n=t.get(null);else{t=new Map,Or.set(a,t);for(var l=a.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var f=l[u];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(t.set(f.dataset.precedence,f),n=f)}n&&t.set(null,n)}l=e.instance,f=l.getAttribute("data-precedence"),u=t.get(f)||n,u===n&&t.set(null,l),t.set(f,l),this.count++,n=Pr.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),u?u.parentNode.insertBefore(l,u.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(l,a.firstChild)),e.state.loading|=4}}var hi={$$typeof:G,Provider:null,Consumer:null,_currentValue:na,_currentValue2:na,_threadCount:0};function v0(a,e,t,n,l,u,f,v,M){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ju(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ju(0),this.hiddenUpdates=ju(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=M,this.incompleteTransitions=new Map}function f2(a,e,t,n,l,u,f,v,M,D,P,_){return a=new v0(a,e,t,f,M,D,P,_,v),e=1,u===!0&&(e|=24),u=Ne(3,null,null,e),a.current=u,u.stateNode=a,e=ls(),e.refCount++,a.pooledCache=e,e.refCount++,u.memoizedState={element:n,isDehydrated:t,cache:e},ss(u),a}function m2(a){return a?(a=Ln,a):Ln}function g2(a,e,t,n,l,u){l=m2(l),n.context===null?n.context=l:n.pendingContext=l,n=Et(e),n.payload={element:t},u=u===void 0?null:u,u!==null&&(n.callback=u),t=Rt(a,n,e),t!==null&&(je(t,a,e),Jl(t,a,e))}function y2(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var t=a.retryLane;a.retryLane=t!==0&&t<e?t:e}}function ko(a,e){y2(a,e),(a=a.alternate)&&y2(a,e)}function p2(a){if(a.tag===13||a.tag===31){var e=un(a,67108864);e!==null&&je(e,a,67108864),ko(a,67108864)}}function v2(a){if(a.tag===13||a.tag===31){var e=Be();e=Mu(e);var t=un(a,e);t!==null&&je(t,a,e),ko(a,e)}}var Hr=!0;function b0(a,e,t,n){var l=U.T;U.T=null;var u=Z.p;try{Z.p=2,Co(a,e,t,n)}finally{Z.p=u,U.T=l}}function j0(a,e,t,n){var l=U.T;U.T=null;var u=Z.p;try{Z.p=8,Co(a,e,t,n)}finally{Z.p=u,U.T=l}}function Co(a,e,t,n){if(Hr){var l=Do(n);if(l===null)mo(a,e,n,Lr,t),j2(a,n);else if(S0(l,a,e,t,n))n.stopPropagation();else if(j2(a,n),e&4&&-1<M0.indexOf(a)){for(;l!==null;){var u=Bn(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var f=en(u.pendingLanes);if(f!==0){var v=u;for(v.pendingLanes|=2,v.entangledLanes|=2;f;){var M=1<<31-Ae(f);v.entanglements[1]|=M,f&=~M}Ie(u),(Na&6)===0&&(Ar=Me()+500,ii(0))}}break;case 31:case 13:v=un(u,2),v!==null&&je(v,u,2),Nr(),ko(u,2)}if(u=Do(n),u===null&&mo(a,e,n,Lr,t),u===l)break;l=u}l!==null&&n.stopPropagation()}else mo(a,e,n,null,t)}}function Do(a){return a=Bu(a),Bo(a)}var Lr=null;function Bo(a){if(Lr=null,a=Dn(a),a!==null){var e=d(a);if(e===null)a=null;else{var t=e.tag;if(t===13){if(a=g(e),a!==null)return a;a=null}else if(t===31){if(a=m(e),a!==null)return a;a=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return Lr=a,null}function b2(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(rf()){case kc:return 2;case Cc:return 8;case Bi:case uf:return 32;case Dc:return 268435456;default:return 32}default:return 32}}var Ko=!1,qt=null,Vt=null,Zt=null,di=new Map,fi=new Map,Xt=[],M0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function j2(a,e){switch(a){case"focusin":case"focusout":qt=null;break;case"dragenter":case"dragleave":Vt=null;break;case"mouseover":case"mouseout":Zt=null;break;case"pointerover":case"pointerout":di.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":fi.delete(e.pointerId)}}function mi(a,e,t,n,l,u){return a===null||a.nativeEvent!==u?(a={blockedOn:e,domEventName:t,eventSystemFlags:n,nativeEvent:u,targetContainers:[l]},e!==null&&(e=Bn(e),e!==null&&p2(e)),a):(a.eventSystemFlags|=n,e=a.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),a)}function S0(a,e,t,n,l){switch(e){case"focusin":return qt=mi(qt,a,e,t,n,l),!0;case"dragenter":return Vt=mi(Vt,a,e,t,n,l),!0;case"mouseover":return Zt=mi(Zt,a,e,t,n,l),!0;case"pointerover":var u=l.pointerId;return di.set(u,mi(di.get(u)||null,a,e,t,n,l)),!0;case"gotpointercapture":return u=l.pointerId,fi.set(u,mi(fi.get(u)||null,a,e,t,n,l)),!0}return!1}function M2(a){var e=Dn(a.target);if(e!==null){var t=d(e);if(t!==null){if(e=t.tag,e===13){if(e=g(t),e!==null){a.blockedOn=e,wc(a.priority,function(){v2(t)});return}}else if(e===31){if(e=m(t),e!==null){a.blockedOn=e,wc(a.priority,function(){v2(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){a.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}a.blockedOn=null}function _r(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var t=Do(a.nativeEvent);if(t===null){t=a.nativeEvent;var n=new t.constructor(t.type,t);Du=n,t.target.dispatchEvent(n),Du=null}else return e=Bn(t),e!==null&&p2(e),a.blockedOn=t,!1;e.shift()}return!0}function S2(a,e,t){_r(a)&&t.delete(e)}function A0(){Ko=!1,qt!==null&&_r(qt)&&(qt=null),Vt!==null&&_r(Vt)&&(Vt=null),Zt!==null&&_r(Zt)&&(Zt=null),di.forEach(S2),fi.forEach(S2)}function Jr(a,e){a.blockedOn===e&&(a.blockedOn=null,Ko||(Ko=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,A0)))}var Yr=null;function A2(a){Yr!==a&&(Yr=a,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Yr===a&&(Yr=null);for(var e=0;e<a.length;e+=3){var t=a[e],n=a[e+1],l=a[e+2];if(typeof n!="function"){if(Bo(n||t)===null)continue;break}var u=Bn(t);u!==null&&(a.splice(e,3),e-=3,Cs(u,{pending:!0,data:l,method:t.method,action:n},n,l))}}))}function hl(a){function e(M){return Jr(M,a)}qt!==null&&Jr(qt,a),Vt!==null&&Jr(Vt,a),Zt!==null&&Jr(Zt,a),di.forEach(e),fi.forEach(e);for(var t=0;t<Xt.length;t++){var n=Xt[t];n.blockedOn===a&&(n.blockedOn=null)}for(;0<Xt.length&&(t=Xt[0],t.blockedOn===null);)M2(t),t.blockedOn===null&&Xt.shift();if(t=(a.ownerDocument||a).$$reactFormReplay,t!=null)for(n=0;n<t.length;n+=3){var l=t[n],u=t[n+1],f=l[me]||null;if(typeof u=="function")f||A2(t);else if(f){var v=null;if(u&&u.hasAttribute("formAction")){if(l=u,f=u[me]||null)v=f.formAction;else if(Bo(l)!==null)continue}else v=f.action;typeof v=="function"?t[n+1]=v:(t.splice(n,3),n-=3),A2(t)}}}function x2(){function a(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(f){return l=f})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),n||setTimeout(t,20)}function t(){if(!n&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",a),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){n=!0,navigation.removeEventListener("navigate",a),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function zo(a){this._internalRoot=a}qr.prototype.render=zo.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(s(409));var t=e.current,n=Be();g2(t,n,a,e,null,null)},qr.prototype.unmount=zo.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;g2(a.current,2,null,a,null,null),Nr(),e[Cn]=null}};function qr(a){this._internalRoot=a}qr.prototype.unstable_scheduleHydration=function(a){if(a){var e=Rc();a={blockedOn:null,target:a,priority:e};for(var t=0;t<Xt.length&&e!==0&&e<Xt[t].priority;t++);Xt.splice(t,0,a),t===0&&M2(a)}};var N2=o.version;if(N2!=="19.2.3")throw Error(s(527,N2,"19.2.3"));Z.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(s(188)):(a=Object.keys(a).join(","),Error(s(268,a)));return a=y(e),a=a!==null?b(a):null,a=a===null?null:a.stateNode,a};var x0={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:U,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vr.isDisabled&&Vr.supportsFiber)try{Al=Vr.inject(x0),Se=Vr}catch{}}return yi.createRoot=function(a,e){if(!h(a))throw Error(s(299));var t=!1,n="",l=zd,u=Ed,f=Rd;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(f=e.onRecoverableError)),e=f2(a,1,!1,null,null,t,n,null,l,u,f,x2),a[Cn]=e.current,fo(a),new zo(e)},yi.hydrateRoot=function(a,e,t){if(!h(a))throw Error(s(299));var n=!1,l="",u=zd,f=Ed,v=Rd,M=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(u=t.onUncaughtError),t.onCaughtError!==void 0&&(f=t.onCaughtError),t.onRecoverableError!==void 0&&(v=t.onRecoverableError),t.formState!==void 0&&(M=t.formState)),e=f2(a,1,!0,e,t??null,n,l,M,u,f,v,x2),e.context=m2(null),t=e.current,n=Be(),n=Mu(n),l=Et(n),l.callback=null,Rt(t,l,n),t=n,e.current.lanes=t,Nl(e,t),Ie(e),a[Cn]=e.current,fo(a),new qr(e)},yi.version="19.2.3",yi}var w2;function w0(){if(w2)return wo.exports;w2=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),wo.exports=R0(),wo.exports}var U0=w0();function U2(r,o){try{const i=window.localStorage.getItem(r);return i?JSON.parse(i):o}catch(i){return console.warn(`Could not read "${r}":`,i),o}}function Fo(r,o){const[i,s]=O.useState(()=>U2(r,o)),h=O.useRef(i),d=O.useRef(o),g=O.useCallback(m=>{const p=m instanceof Function?m(h.current):m;h.current=p,s(p);try{window.localStorage.setItem(r,JSON.stringify(p))}catch(y){console.warn(`Could not save "${r}":`,y)}},[r]);return O.useEffect(()=>{const m=p=>{p.key!==r&&p.key!==null||(h.current=U2(r,d.current),s(h.current))};return window.addEventListener("storage",m),()=>window.removeEventListener("storage",m)},[r]),[i,g]}const P0=`Mumbai|Maharashtra|19.073|72.883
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
Chiknayakanhalli|Karnataka|13.416|76.621`,O0=`Andorra|Andorra|42.5|1.517|Europe/Andorra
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
Harare|Zimbabwe|-17.833|31.05|Africa/Harare`,yl={name:"New Delhi",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},G0=[{id:"new-delhi",name:"New Delhi",country:"India",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"mumbai",name:"Mumbai",country:"India",latitude:19.076,longitude:72.8777,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"kolkata",name:"Kolkata",country:"India",latitude:22.5726,longitude:88.3639,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"chennai",name:"Chennai",country:"India",latitude:13.0827,longitude:80.2707,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"bangalore",name:"Bangalore",country:"India",latitude:12.9716,longitude:77.5946,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"hyderabad",name:"Hyderabad",country:"India",latitude:17.385,longitude:78.4867,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ahmedabad",name:"Ahmedabad",country:"India",latitude:23.0225,longitude:72.5714,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"pune",name:"Pune",country:"India",latitude:18.5204,longitude:73.8567,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"jaipur",name:"Jaipur",country:"India",latitude:26.9124,longitude:75.7873,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"lucknow",name:"Lucknow",country:"India",latitude:26.8467,longitude:80.9462,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"varanasi",name:"Varanasi",country:"India",latitude:25.3176,longitude:82.9739,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ujjain",name:"Ujjain",country:"India",latitude:23.1765,longitude:75.7885,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"patna",name:"Patna",country:"India",latitude:25.5941,longitude:85.1376,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"karachi",name:"Karachi",country:"Pakistan",latitude:24.8607,longitude:67.0011,timezone:"Asia/Karachi",timezoneOffset:5},{id:"lahore",name:"Lahore",country:"Pakistan",latitude:31.5497,longitude:74.3436,timezone:"Asia/Karachi",timezoneOffset:5},{id:"islamabad",name:"Islamabad",country:"Pakistan",latitude:33.6844,longitude:73.0479,timezone:"Asia/Karachi",timezoneOffset:5},{id:"dhaka",name:"Dhaka",country:"Bangladesh",latitude:23.8103,longitude:90.4125,timezone:"Asia/Dhaka",timezoneOffset:6},{id:"kathmandu",name:"Kathmandu",country:"Nepal",latitude:27.7172,longitude:85.324,timezone:"Asia/Kathmandu",timezoneOffset:5.75},{id:"colombo",name:"Colombo",country:"Sri Lanka",latitude:6.9271,longitude:79.8612,timezone:"Asia/Colombo",timezoneOffset:5.5},{id:"dubai",name:"Dubai",country:"UAE",latitude:25.2048,longitude:55.2708,timezone:"Asia/Dubai",timezoneOffset:4},{id:"riyadh",name:"Riyadh",country:"Saudi Arabia",latitude:24.7136,longitude:46.6753,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"mecca",name:"Mecca",country:"Saudi Arabia",latitude:21.4225,longitude:39.8262,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"singapore",name:"Singapore",country:"Singapore",latitude:1.3521,longitude:103.8198,timezone:"Asia/Singapore",timezoneOffset:8},{id:"kuala-lumpur",name:"Kuala Lumpur",country:"Malaysia",latitude:3.139,longitude:101.6869,timezone:"Asia/Kuala_Lumpur",timezoneOffset:8},{id:"jakarta",name:"Jakarta",country:"Indonesia",latitude:-6.2088,longitude:106.8456,timezone:"Asia/Jakarta",timezoneOffset:7},{id:"london",name:"London",country:"UK",latitude:51.5074,longitude:-.1278,timezone:"Europe/London",timezoneOffset:0},{id:"new-york",name:"New York",country:"USA",latitude:40.7128,longitude:-74.006,timezone:"America/New_York",timezoneOffset:-5},{id:"los-angeles",name:"Los Angeles",country:"USA",latitude:34.0522,longitude:-118.2437,timezone:"America/Los_Angeles",timezoneOffset:-8},{id:"toronto",name:"Toronto",country:"Canada",latitude:43.6532,longitude:-79.3832,timezone:"America/Toronto",timezoneOffset:-5},{id:"sydney",name:"Sydney",country:"Australia",latitude:-33.8688,longitude:151.2093,timezone:"Australia/Sydney",timezoneOffset:11},{id:"melbourne",name:"Melbourne",country:"Australia",latitude:-37.8136,longitude:144.9631,timezone:"Australia/Melbourne",timezoneOffset:11},{id:"johannesburg",name:"Johannesburg",country:"South Africa",latitude:-26.2041,longitude:28.0473,timezone:"Africa/Johannesburg",timezoneOffset:2},{id:"nairobi",name:"Nairobi",country:"Kenya",latitude:-1.2921,longitude:36.8219,timezone:"Africa/Nairobi",timezoneOffset:3}],P2={bengaluru:"bangalore",bangalore:"bengaluru",bombay:"mumbai",calcutta:"kolkata",madras:"chennai",gurgaon:"gurugram",gurugram:"gurgaon",allahabad:"prayagraj",prayagraj:"allahabad",baroda:"vadodara",mysore:"mysuru",mysuru:"mysore",panjim:"panaji",madgaon:"margao",trivandrum:"thiruvananthapuram",poona:"pune",benares:"varanasi",banaras:"varanasi",kashi:"varanasi",cochin:"kochi",kochi:"cochin",calicut:"kozhikode",mangalore:"mangaluru",mangaluru:"mangalore",pondicherry:"puducherry",simla:"shimla",vizag:"visakhapatnam",makkah:"mecca",madinah:"medina"},H0=`Panaji|Goa|15.499|73.828
Margao|Goa|15.273|73.958
Ponda|Goa|15.403|74.015
Bicholim|Goa|15.589|73.947
Canacona|Goa|15.01|74.05
Curchorem|Goa|15.263|74.109`,L0=`Medina|Saudi Arabia|24.469|39.611|Asia/Riyadh
Jeddah|Saudi Arabia|21.543|39.173|Asia/Riyadh
Abu Dhabi|United Arab Emirates|24.454|54.377|Asia/Dubai
Sharjah|United Arab Emirates|25.346|55.421|Asia/Dubai
Birmingham|Britain (UK)|52.486|-1.89|Europe/London
Manchester|Britain (UK)|53.481|-2.242|Europe/London
San Francisco|United States|37.775|-122.419|America/Los_Angeles
Houston|United States|29.76|-95.37|America/Chicago
Washington|United States|38.907|-77.037|America/New_York`,Ir=r=>r.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function x7(r,o=new Date){try{const i=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:r,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(o).map(s=>[s.type,Number(s.value)]));return Math.round((Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute)-o.getTime())/9e5)/4}catch{return 0}}let Go=null;function _0(){if(Go)return Go;const r=new Set,o=[],i=h=>{const d=`${Ir(h.name)}|${Math.round(h.latitude)}|${Math.round(h.longitude)}`;r.has(d)||(r.add(d),o.push({place:h,name:Ir(h.name),region:Ir(h.country)}))};G0.forEach(i);const s=(h,d)=>h.split(`
`).forEach(g=>{const[m,p,y,b,j=d??"UTC"]=g.split("|");i({id:`${m}-${y}-${b}`,name:m,country:d?`${p}, India`:p,latitude:Number(y),longitude:Number(b),timezone:j,timezoneOffset:d?5.5:NaN})});return s(H0,"Asia/Kolkata"),s(P0,"Asia/Kolkata"),s(L0),s(O0),Go=o}function J0(r,o=12){const i=Ir(r);if(!i)return[];const s=[i,...P2[i]?[P2[i]]:[]],h=d=>Math.min(...s.map(g=>d.name===g?0:d.name.startsWith(g)?1:` ${d.name}`.includes(` ${g}`)?2:d.region.startsWith(g)?3:d.name.includes(g)?4:` ${d.region}`.includes(` ${g}`)?5:9));return _0().map((d,g)=>({f:d,i:g,s:h(d)})).filter(d=>d.s<9).sort((d,g)=>d.s-g.s||d.i-g.i).slice(0,o).map(({f:{place:d}})=>Number.isNaN(d.timezoneOffset)?{...d,timezoneOffset:x7(d.timezone)}:d)}function Y0(r){const o=r.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);if(!o||!q0(Number(o[1]),Number(o[2])))return null;const i=Intl.DateTimeFormat().resolvedOptions().timeZone;return{id:"typed",name:`${o[1]}, ${o[2]}`,country:"These coordinates",latitude:Number(o[1]),longitude:Number(o[2]),timezone:i,timezoneOffset:x7(i)}}function q0(r,o){return r>=-90&&r<=90&&o>=-180&&o<=180}function V0(r,o){const i=r>=0?"N":"S",s=o>=0?"E":"W";return`${Math.abs(r).toFixed(4)}°${i}, ${Math.abs(o).toFixed(4)}°${s}`}const Ho=r=>({fontSize:34,fontWeight:"semibold",textColor:"",language:"english",headerFormat:"full",...r}),gl={theme:"light",layout:"horizontal",cellShape:"square",monthView:"month",primaryCalendar:"gregorian",enabledCalendars:["gregorian","hijri"],firstDayOfWeek:1,showSunTimes:!0,weekdayColors:{default:"",friday:"",saturday:"",sunday:""},weekdayColorMode:"text",weekdayHeader:{fontSize:12,fontWeight:"semibold",format:"short-cap"},headerTypography:{fontSize:32,fontWeight:"normal"},pictureHeader:{enabled:!1,imageData:"",height:"medium",fit:"cover",position:"center",borderRadius:"medium",showCaption:!1,caption:"",captionPosition:"below"},gregorianSettings:Ho({}),hijriSettings:Ho({language:"urdu"}),panchangSettings:Ho({language:"hindi"}),hijriAdjustment:0,hijriRule:"local",monthSystem:"purnimanta",panchangAdjustment:0,moonIconStyle:"realistic",userLocation:yl,englishOnly:!1,glance:"day"};function Z0(r){if(!r.englishOnly)return r;const o=i=>({...i,language:"english"});return{...r,gregorianSettings:o(r.gregorianSettings),hijriSettings:o(r.hijriSettings),panchangSettings:o(r.panchangSettings)}}const Mi=["gregorian","hijri","panchang"];function X0(r,o){const i=r.enabledCalendars.includes(o)?r.enabledCalendars:r.enabledCalendars.map(s=>s===r.primaryCalendar?o:s);return{primaryCalendar:o,enabledCalendars:Mi.filter(s=>i.includes(s))}}function Q0(r,o,i){return{enabledCalendars:Mi.filter(s=>s===r.primaryCalendar||(s===o?i:r.enabledCalendars.includes(s)))}}const Zr=r=>typeof r=="object"&&r!==null&&!Array.isArray(r),W0=new Set(["#000000","#1f2937","#059669","#7c3aed","#dc2626","#374151"]);function O2(r){if(!Zr(r))return gl;const o=!("hijriRule"in r),i=Object.keys(r).length>0?{cellShape:"tall",theme:"dark"}:{},s={...gl,...i};for(const[m,p]of Object.entries(gl)){const y=r[m];if(y!=null)if(Zr(p)){if(!Zr(y))continue;const b=Object.fromEntries(Object.entries(y).filter(([j,A])=>j in p&&A!==void 0));if(o&&m!=="pictureHeader"&&m!=="userLocation")for(const[j,A]of Object.entries(b))(typeof A=="string"&&W0.has(A)||j==="fontSize"&&(A===70||A===24)||m==="weekdayHeader"&&j==="format")&&delete b[j];s[m]={...p,...b}}else typeof y==typeof p&&Array.isArray(y)===Array.isArray(p)&&(s[m]=y)}Zr(r.calendars)&&(s.enabledCalendars=Object.keys(r.calendars).filter(m=>r.calendars[m]));const h=s,d=Mi,g=d.filter(m=>h.enabledCalendars.includes(m));return d.includes(h.primaryCalendar)||(h.primaryCalendar="gregorian"),r.displayMode==="single"?h.enabledCalendars=[h.primaryCalendar]:h.enabledCalendars=g.includes(h.primaryCalendar)?g:[h.primaryCalendar,...g],h}const F0=r=>r?{...gl,theme:"dark",cellShape:"tall"}:gl,G2="calendar-settings-v4",H2=()=>window.AndroidBridge,N7=O.createContext(void 0);function $0({children:r}){const[o,i]=Fo(G2,F0(H2()?.wasUpdated?.()??!1));O.useEffect(()=>{window.localStorage.getItem(G2)===null&&i(m=>m)},[i]);const s=O.useMemo(()=>Z0(O2(o)),[o]),h=O.useCallback(m=>{i(p=>{const y=O2(p);return{...y,...m(y)}})},[i]),d=O.useMemo(()=>({updateSettings:m=>h(()=>m),updateWeekdayColors:m=>h(p=>({weekdayColors:{...p.weekdayColors,...m}})),updatePictureHeader:m=>h(p=>({pictureHeader:{...p.pictureHeader,...m}})),updateCalendarSettings:(m,p)=>h(y=>{const b=`${m}Settings`;return{[b]:{...y[b],...p}}}),updateHeaderTypography:m=>h(p=>({headerTypography:{...p.headerTypography,...m}})),updateWeekdayHeader:m=>h(p=>({weekdayHeader:{...p.weekdayHeader,...m}})),updateLocation:m=>h(()=>({userLocation:m})),setMain:m=>h(p=>X0(p,m)),setBeside:(m,p)=>h(y=>Q0(y,m,p)),toggleTheme:()=>h(m=>({theme:m.theme==="dark"?"light":"dark"})),resetSettings:()=>i(gl)}),[h,i]);O.useEffect(()=>{document.documentElement.setAttribute("data-theme",s.theme),H2()?.setTheme?.(s.theme==="light")},[s.theme]);const g=O.useMemo(()=>({settings:s,...d}),[s,d]);return c.jsx(N7.Provider,{value:g,children:r})}function de(){const r=O.useContext(N7);if(!r)throw new Error("useSettings must be used within a SettingsProvider");return r}const I0=[{id:"1",title:"New Year",date:"2026-01-01",emoji:"🎉",recurring:"yearly",calendarType:"gregorian"}],Lo=()=>`${Date.now()}-${Math.random().toString(36).slice(2,11)}`,T7=O.createContext(void 0);function a8({children:r}){const[o,i]=Fo("calendar-events",I0),[s,h]=Fo("calendar-trackers",[]),d=O.useCallback(A=>{const k={...A,id:Lo()};i(B=>[...B,k])},[i]),g=O.useCallback((A,k)=>{i(B=>B.map(L=>L.id===A?{...L,...k}:L))},[i]),m=O.useCallback(A=>{i(k=>k.filter(B=>B.id!==A))},[i]),p=O.useCallback(A=>{i(k=>[...k,...A.map(B=>({...B,id:Lo()}))])},[i]),y=O.useCallback(A=>{h(k=>A.id?k.map(B=>B.id===A.id?{...A,id:B.id}:B):[...k,{...A,id:Lo()}])},[h]),b=O.useCallback(A=>h(k=>k.filter(B=>B.id!==A)),[h]),j=O.useMemo(()=>({events:o,addEvent:d,addEvents:p,updateEvent:g,deleteEvent:m,trackers:s,saveTracker:y,deleteTracker:b}),[o,d,p,g,m,s,y,b]);return c.jsx(T7.Provider,{value:j,children:r})}function It(){const r=O.useContext(T7);if(r===void 0)throw new Error("useEvents must be used within an EventsProvider");return r}const su={light:300,normal:400,semibold:600,bold:700},e8={small:"80px",medium:"120px",large:"160px",xlarge:"200px"},t8={none:"0",small:"0.375rem",medium:"0.5rem",large:"0.75rem"},n8={western:["0","1","2","3","4","5","6","7","8","9"],arabic:["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"],urdu:["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"],hindi:["०","१","२","३","४","५","६","७","८","९"]};function Mn(r,o){const i=n8[o];return String(r).split("").map(s=>{if(s==="-")return"-";if(s===".")return".";const h=parseInt(s,10);return isNaN(h)?s:i[h]}).join("")}const k7={english:{full:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],short:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],letter:["S","M","T","W","T","F","S"]},arabic:{full:["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],short:["أحد","إثن","ثلا","أرب","خمي","جمع","سبت"],letter:["ح","ن","ث","ر","خ","ج","س"]},urdu:{full:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],short:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],letter:["ا","پ","م","ب","ج","ج","ہ"]},hindi:{full:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"],short:["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"],letter:["र","सो","मं","बु","गु","शु","श"]}},l8={english:["January","February","March","April","May","June","July","August","September","October","November","December"],urdu:["جنوری","فروری","مارچ","اپریل","مئی","جون","جولائی","اگست","ستمبر","اکتوبر","نومبر","دسمبر"],hindi:["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"]},$o={english:["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Shaban","Ramadan","Shawwal","Dhul Qadah","Dhul Hijjah"],arabic:["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"],urdu:["محرم","صفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب","شعبان","رمضان","شوال","ذوالقعدہ","ذوالحجہ"]},i8={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]};function au(r,o,i){const s=r==="hijri"?$o:r==="panchang"?i8:l8;return(s[i]??s.english)[o-1]}const Ni=r=>r==="english"?"western":r,r8=[[175347046,0,0],[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,.067],[317,5.849,11790.629],[284,1.899,796.298],[271,.315,10977.079],[243,.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,.645,.98],[103,.636,4694.003],[102,.976,15720.839],[102,4.267,7.114],[99,6.21,2146.17],[98,.68,155.42],[86,5.98,161000.69],[85,1.3,6275.96],[85,3.67,71430.7],[80,1.81,17260.15],[79,3.04,12036.46],[75,1.76,5088.63],[74,3.5,3154.69],[74,4.68,801.82],[70,.83,9437.76],[62,3.98,8827.39],[61,1.82,7084.9],[57,2.78,6286.6],[56,4.39,14143.5],[56,3.47,6279.55],[52,.19,12139.55],[52,1.33,1748.02],[51,.28,5856.48],[49,.49,1194.45],[41,5.37,8429.24],[41,2.4,19651.05],[39,6.17,10447.39],[37,6.04,10213.29],[37,2.57,1059.38],[36,1.71,2352.87],[36,1.78,6812.77],[33,.59,17789.85],[30,.44,83996.85],[30,2.74,1349.87],[25,3.16,4690.48]],u8=[[628331966747,0,0],[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42],[45,.4,796.3],[36,.47,775.52],[29,2.65,7.11],[21,5.34,.98],[19,1.85,5486.78],[19,4.97,213.3],[17,2.99,6275.96],[16,.03,2544.31],[16,1.43,2146.17],[15,1.21,10977.08],[12,2.83,1748.02],[12,3.26,5088.63],[12,5.27,1194.45],[12,2.08,4694],[11,.77,553.57],[10,1.3,6286.6],[10,4.24,1349.87],[9,2.7,242.73],[9,5.64,951.72],[8,5.3,2352.87],[6,2.65,9437.76],[6,4.67,4690.48]],s8=[[52919,0,0],[8720,1.0721,6283.0758],[309,.867,12566.152],[27,.05,3.52],[16,5.19,26.3],[16,3.68,155.42],[10,.76,18849.23],[9,2.06,77713.77],[7,.83,775.52],[5,4.66,1577.34],[4,1.03,7.11],[4,3.44,5573.14],[3,5.14,796.3],[3,6.05,5507.55],[3,1.19,242.73],[3,6.12,529.69],[3,.31,398.15],[3,2.28,553.57],[2,4.38,5223.69],[2,3.75,.98]],o8=[[289,5.844,6283.076],[35,0,0],[17,5.49,12566.15],[3,5.2,155.42],[1,4.72,3.52],[1,5.3,18849.23],[1,5.97,242.73]],c8=[[114,3.142,0],[8,4.13,6283.08],[1,3.84,12566.15]],h8=[[1,3.14,0]],d8=[[280,3.199,84334.662],[102,5.422,5507.553],[80,3.88,5223.69],[44,3.7,2352.87],[32,4,1577.34]],f8=[[9,3.9,5507.55],[6,1.73,5223.69]],m8=[[100013989,0,0],[1670700,3.0984635,6283.07585],[13956,3.05525,12566.1517],[3084,5.1985,77713.7715],[1628,1.1739,5753.3849],[1576,2.8469,7860.4194],[925,5.453,11506.77],[542,4.564,3930.21],[472,3.661,5884.927],[346,.964,5507.553],[329,5.9,5223.694],[307,.299,5573.143],[243,4.273,11790.629],[212,5.847,1577.344],[186,5.022,10977.079],[175,3.012,18849.228],[110,5.055,5486.778],[98,.89,6069.78],[86,5.69,15720.84],[86,1.27,161000.69],[65,.27,17260.15],[63,.92,529.69],[57,2.01,83996.85],[56,5.24,71430.7],[49,3.25,2544.31],[47,2.58,775.52],[45,5.54,9437.76],[43,6.01,6275.96],[39,5.36,4694],[38,2.39,8827.39],[37,.83,19651.05],[37,4.9,12139.55],[36,1.67,12036.46],[35,1.84,2942.46],[33,.24,7084.9],[32,.18,5088.63],[32,1.78,398.15],[28,1.21,6286.6],[28,1.9,6279.55],[26,4.59,10447.39]],g8=[[103019,1.10749,6283.07585],[1721,1.0644,12566.1517],[702,3.142,0],[32,1.02,18849.23],[31,2.84,5507.55],[25,1.32,5223.69],[18,1.42,1577.34],[10,5.91,10977.08],[9,1.42,6275.96],[9,.27,5486.78]],y8=[[4359,5.7846,6283.0758],[124,5.579,12566.152],[12,3.14,0],[9,3.63,77713.77],[6,1.87,5573.14],[3,5.47,18849.23]],p8=[[145,4.273,6283.076],[7,3.92,12566.15]],v8=[[4,2.56,6283.08]];function Ke(r,o){let i=0;for(const[s,h,d]of r)i+=s*Math.cos(h+d*o);return i}function b8(r){const o=(r-2451545)/365250,i=Ke(r8,o),s=Ke(u8,o),h=Ke(s8,o),d=Ke(o8,o),g=Ke(c8,o),m=Ke(h8,o);let p=(i+s*o+h*o*o+d*o*o*o+g*o*o*o*o+m*o*o*o*o*o)/1e8;return p=p%(2*Math.PI),p<0&&(p+=2*Math.PI),p}function j8(r){const o=(r-2451545)/365250,i=Ke(d8,o),s=Ke(f8,o);return(i+s*o)/1e8}function M8(r){const o=(r-2451545)/365250,i=Ke(m8,o),s=Ke(g8,o),h=Ke(y8,o),d=Ke(p8,o),g=Ke(v8,o);return(i+s*o+h*o*o+d*o*o*o+g*o*o*o*o)/1e8}function S8(r,o){let i=r+Math.PI;i>=2*Math.PI&&(i-=2*Math.PI);const s=-o;return{longitude:i,latitude:s}}function A8(r,o,i){const s=(i-2451545)/36525,h=r-(1.397+31e-5*s)*Math.PI/180*s,d=-.09033/3600*Math.PI/180,g=.03916/3600*Math.PI/180*(Math.cos(h)-Math.sin(h));return{longitude:r+d,latitude:o+g}}function ou(r){const o=(r-2451545)/36525,i=(297.85036+445267.11148*o-.0019142*o*o)*Math.PI/180,s=(93.27191+483202.017538*o-.0036825*o*o)*Math.PI/180,h=(125.04452-1934.136261*o+.0020708*o*o)*Math.PI/180,d=(-17.2*Math.sin(h)-1.32*Math.sin(2*(s-i+h))-.23*Math.sin(2*(s+h))+.21*Math.sin(2*h))/3600*Math.PI/180,g=(9.2*Math.cos(h)+.57*Math.cos(2*(s-i+h))+.1*Math.cos(2*(s+h))-.09*Math.cos(2*h))/3600*Math.PI/180,p=(23.439291-.0130042*o-16e-8*o*o+g*180/Math.PI)*Math.PI/180;return{deltaPsi:d,deltaEpsilon:g,epsilon:p}}function x8(r){const o=b8(r),i=j8(r);let{longitude:s,latitude:h}=S8(o,i);({longitude:s,latitude:h}=A8(s,h,r));const{deltaPsi:d}=ou(r);s+=d;let g=s*180/Math.PI;return g=g%360,g<0&&(g+=360),g}function C7(r){return M8(r)}function D7(r){const{epsilon:o}=ou(r);return o*180/Math.PI}function dc(r){const o=r*r,i=o*r,s=i*r,h=218.3164477+481267.88123421*r-.0015786*o+i/538841-s/65194e3,d=297.8501921+445267.1114034*r-.0018819*o+i/545868-s/113065e3,g=357.5291092+35999.0502909*r-1536e-7*o+i/2449e4,m=134.9633964+477198.8675055*r+.0087414*o+i/69699-s/14712e3,p=93.272095+483202.0175233*r-.0036539*o-i/3526e3+s/86331e4,y=119.75+131.849*r,b=53.09+479264.29*r,j=313.45+481266.484*r,A=1-.002516*r-74e-7*o;return{Lp:h,D:d,M:g,Mp:m,F:p,A1:y,A2:b,A3:j,E:A}}function ce(r){return r*Math.PI/180}function B7(r){let o=r%360;return o<0&&(o+=360),o}const N8=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]],T8=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833]],k8=[[0,0,1,0,-20905355],[2,0,-1,0,-3699111],[2,0,0,0,-2955968],[0,0,2,0,-569925],[0,1,0,0,48888],[0,0,0,2,-3149],[2,0,-2,0,246158],[2,-1,-1,0,-152138],[2,0,1,0,-170733],[2,-1,0,0,-204586],[0,1,-1,0,-129620],[1,0,0,0,108743],[0,1,1,0,104755],[2,0,0,-2,10321],[0,0,1,2,0],[0,0,1,-2,79661],[4,0,-1,0,-34782],[0,0,3,0,-23210],[4,0,-2,0,-21636],[2,1,-1,0,24208],[2,1,0,0,30824],[1,0,-1,0,-8379],[1,1,0,0,-16675],[2,-1,1,0,-12831],[2,0,2,0,-10445],[4,0,0,0,-11650],[2,0,-3,0,14403],[0,1,-2,0,-7003],[2,0,-1,2,0],[2,-1,-2,0,10056],[1,0,1,0,6322],[2,-2,0,0,-9884],[0,1,2,0,5751]];function C8(r){const o=(r-2451545)/36525,i=dc(o);let s=i.Lp;for(const[h,d,g,m,p]of N8){const y=h*i.D+d*i.M+g*i.Mp+m*i.F;let b=p*Math.sin(ce(y));Math.abs(d)===1?b*=i.E:Math.abs(d)===2&&(b*=i.E*i.E),s+=b/1e6}return s+=3958*Math.sin(ce(i.A1))/1e6,s+=1962*Math.sin(ce(i.Lp-i.F))/1e6,s+=318*Math.sin(ce(i.A2))/1e6,B7(s)}function D8(r){const o=(r-2451545)/36525,i=dc(o);let s=0;for(const[h,d,g,m,p]of T8){const y=h*i.D+d*i.M+g*i.Mp+m*i.F;let b=p*Math.sin(ce(y));Math.abs(d)===1?b*=i.E:Math.abs(d)===2&&(b*=i.E*i.E),s+=b/1e6}return s-=2235*Math.sin(ce(i.Lp))/1e6,s+=382*Math.sin(ce(i.A3))/1e6,s+=175*Math.sin(ce(i.A1-i.F))/1e6,s+=175*Math.sin(ce(i.A1+i.F))/1e6,s+=127*Math.sin(ce(i.Lp-i.Mp))/1e6,s-=115*Math.sin(ce(i.Lp+i.Mp))/1e6,s}function B8(r){const o=(r-2451545)/36525,i=dc(o);let s=385000.56;for(const[h,d,g,m,p]of k8){const y=h*i.D+d*i.M+g*i.Mp+m*i.F;let b=p*Math.cos(ce(y));Math.abs(d)===1?b*=i.E:Math.abs(d)===2&&(b*=i.E*i.E),s+=b/1e3}return s}function K8(r){const o=(r-2451545)/36525;let i=C8(r);const s=297.85036+445267.11148*o,h=93.27191+483202.017538*o,d=125.04452-1934.136261*o,g=(-17.2*Math.sin(ce(d))-1.32*Math.sin(ce(2*(h-s+d)))-.23*Math.sin(ce(2*(h+d)))+.21*Math.sin(ce(2*d)))/3600;return i+=g,B7(i)}const et=864e5,he=Math.PI/180,Ya=r=>Math.sin(r*he),Pa=r=>Math.cos(r*he),tt=r=>(r%360+360)%360,Si=r=>tt(r+180)-180,Ye=r=>r/et+24405875e-1,z8=r=>(r-24405875e-1)*et;function fc(r){const o=2e3+(r-2451545)/365.25,i=o-2e3,s=(o-1820)/100;let h;if(o>=2005&&o<2050)h=62.92+.32217*i+.005589*i*i;else if(o>=1986&&o<2005)h=63.86+.3345*i-.060374*i*i+.0017275*i**3;else if(o>=1950&&o<1986){const d=o-1975;h=45.45+1.067*d-d*d/260-d**3/718}else h=-20+32*s*s-(o>=2050&&o<2150?.5628*(2150-o):0);return h/86400}function pl(r){const o=Ye(r)+fc(Ye(r));return tt(x8(o)-20.4898/3600/C7(o))}function mc(r){return K8(Ye(r)+fc(Ye(r)))}const St=r=>tt(mc(r)-pl(r));function K7(r){const o=Ye(r),i=(o-2451545)/36525;return 23.857092+1.396971*i+3086e-7*i*i+ou(o).deltaPsi/he}const L2=new Map;function vl(r,o){let i=L2.get(r.timezone);if(i===void 0){try{i=new Intl.DateTimeFormat("en-US",{timeZone:r.timezone,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"})}catch{i=null}L2.set(r.timezone,i)}if(!i)return r.timezoneOffset;const s={};for(const{type:d,value:g}of i.formatToParts(o))s[d]=Number(g);const h=Date.UTC(s.year,s.month-1,s.day,s.hour,s.minute);return Math.round((h-Math.floor(o/6e4)*6e4)/6e4)/60}function nu(r,o){const i=Date.UTC(r.getFullYear(),r.getMonth(),r.getDate()),s=i-vl(o,i)*36e5;return i-vl(o,s)*36e5}function Oa(r,o,i=!1){if(r===null)return"—";const s=new Date(Math.round(r/6e4)*6e4+vl(o,r)*36e5),h=s.getUTCHours(),d=String(s.getUTCMinutes()).padStart(2,"0");return`${h%12||12}:${d}${i?"":h<12?" AM":" PM"}`}function z7(r,o,i,s){const h=Math.asin(Ya(o)*Pa(i)+Pa(o)*Ya(i)*Ya(r))/he;return{ra:tt(Math.atan2(Ya(r)*Pa(i)-Ya(o)/Pa(o)*Ya(i),Pa(r))/he),dec:h,km:s}}function Ti(r){const o=Ye(r);return z7(pl(r),0,D7(o),C7(o)*1495978707e-1)}function gc(r){const o=Ye(r)+fc(Ye(r));return z7(mc(r),D8(o),D7(o),B8(o))}function yc(r,o){const i=Ye(r)-2451545,{deltaPsi:s,epsilon:h}=ou(Ye(r));return tt(280.46061837+360.98564736629*i+s/he*Math.cos(h)+o)}function Sn(r,o,i){const s=yc(o,i.longitude),h=Math.atan(.99664719*Math.tan(i.latitude*he)),d=6378.14,g=d*Math.cos(h)*Pa(s),m=d*Math.cos(h)*Ya(s),p=d*.99664719*Math.sin(h),y=r.km*Pa(r.dec)*Pa(r.ra)-g,b=r.km*Pa(r.dec)*Ya(r.ra)-m,j=r.km*Ya(r.dec)-p,A=Math.hypot(y,b,j),k=tt(Math.atan2(b,y)/he),B=Math.asin(j/A)/he,L=s-k,w=Math.asin(Ya(i.latitude)*Ya(B)+Pa(i.latitude)*Pa(B)*Pa(L))/he,z=tt(Math.atan2(-Pa(B)*Ya(L),Ya(B)*Pa(i.latitude)-Pa(B)*Pa(L)*Ya(i.latitude))/he);return{alt:w,az:z,ra:k,dec:B,km:A}}function lu(r,o,i,s){let h=r+et/2;for(let d=0;d<5;d++){const{ra:g,dec:m}=Ti(h),p=(Ya(i)-Ya(o.latitude)*Ya(m))/(Pa(o.latitude)*Pa(m));if(Math.abs(p)>1)return null;const y=s*Math.acos(p)/he,b=Si(yc(h,o.longitude)-g);h+=Si(y-b)/360.985647*et}return h}function Tn(r){const o=new Map;return(i,s)=>{const h=o.get(i);if(h!==void 0)return h;o.size>=r&&o.clear();const d=s();return o.set(i,d),d}}const ki=r=>`${r.getFullYear()}-${r.getMonth()+1}-${r.getDate()}`,kn=r=>`${r.latitude},${r.longitude},${r.timezone},${r.timezoneOffset}`,E8=Tn(1500);function qe(r,o){return E8(`${ki(r)}|${kn(o)}`,()=>{const i=nu(r,o);return{start:i,sunrise:lu(i,o,-.833,-1),sunset:lu(i,o,-.833,1)}})}function E7(r,o){const{start:i,sunrise:s,sunset:h}=qe(r,o);let d=i+et/2;for(let m=0;m<3;m++)d-=Si(yc(d,o.longitude)-Ti(d).ra)/360.985647*et;const g=m=>[lu(i,o,m,-1),lu(i,o,m,1)];return{start:i,sunrise:s,sunset:h,noon:d,civil:g(-6),nautical:g(-12),astronomical:g(-18),golden:g(6)}}const cu=29.530588861;function R7(r,o){let i=r;for(let s=0;s<12;s++){const h=Si(o-St(i))/12.1907*et;if(i+=h,Math.abs(h)<1e3)break}return i}const _2=new Map;function $t(r){let o=_2.get(r);return o===void 0&&(o=R7(z8(245155009766e-5+cu*r),0),_2.set(r,o)),o}function pc(r){let o=Math.round((Ye(r)-245155009766e-5)/cu);for(;$t(o)>r;)o--;for(;$t(o+1)<=r;)o++;return o}function At(r,o){const i=tt(o-St(r));return R7(r+i/360*cu*et,o)}const ji=(r,o)=>Sn(gc(r),r,o).alt;function vc(r,o,i=24){let h=null,d=null,g=r,m=ji(g,o)- -.833;for(let p=1;p<=i&&(h===null||d===null);p++){const y=r+p*36e5,b=ji(y,o)- -.833;if(m<0!=b<0){let j=g,A=y;for(let k=0;k<12;k++){const B=(j+A)/2;ji(B,o)- -.833<0==m<0?j=B:A=B}m<0?h??=(j+A)/2:d??=(j+A)/2}g=y,m=b}return{rise:h,set:d}}const R8=Tn(600);function Io(r,o){return R8(`${ki(r)}|${kn(o)}`,()=>{const{sunset:i}=qe(r,o);if(i===null)return null;const s=$t(Math.round((Ye(i)-245155009766e-5)/cu)),h=ji(i,o)>-.833,d=h?vc(i,o,14).set:null,g=d===null?0:(d-i)/6e4,m=i+g*6e4*4/9,p=Sn(Ti(m),m,o),y=Sn(gc(m),m,o),b=Math.acos(Math.min(1,Ya(p.dec)*Ya(y.dec)+Pa(p.dec)*Pa(y.dec)*Pa(p.ra-y.ra)))/he,j=Math.asin(1737.4/y.km)/he*60*(1-Pa(b)),A=y.alt-p.alt-(-.1018*j**3+.7319*j**2-6.3226*j+7.1651);return{band:!h||s>i||A<-.96?"none":A<2?"optical":A<5.65?"likely":"eye",v:A,sunset:i,bestTime:m,ageHours:(i-s)/36e5,altitude:ji(i,o),elongation:b,lagMinutes:g}})}const J2=(r,o)=>Sn(Ti(r),r,o).alt;function w8(r,o){let i=r+tt(o-pl(r))/.98565*et;for(let s=0;s<6;s++)i+=Si(o-pl(i))/.98565*et;return i}function w7(r,o){const i=new Date(r+vl(o,r)*36e5);return new Date(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())}const Xr=696e3,Qr=1737.4,Wr=6378.14,Je=(r,o)=>Math.asin(r/o)/he,Fr=(r,o)=>2*Math.asin(Math.sqrt(Ya((r.dec-o.dec)/2)**2+Pa(r.dec)*Pa(o.dec)*Ya((r.ra-o.ra)/2)**2))/he;function U8(r,o,i){let s=1/0,h=r,d=!1,g=!1;for(let m=r-3.5*36e5;m<=r+3.5*36e5;m+=3e5){const p=Ti(m),y=gc(m);if(o==="moon"){const b={ra:tt(p.ra+180),dec:-p.dec},j=1.02*(.99834*Je(Wr,y.km)+Je(Wr,p.km)-Je(Xr,p.km)),A=Fr(b,y),k=Je(Qr,y.km);A-j-k<s&&(s=A-j-k,h=m,g=A+k<j),A<j+k&&Sn(y,m,i).alt>0&&(d=!0)}else{const b=Fr(p,y)-Je(Wr,y.km)+Je(Wr,p.km)-Je(Xr,p.km)-Je(Qr,y.km);b<s&&(s=b,h=m);const j=Sn(p,m,i),A=Sn(y,m,i),k=Je(Xr,j.km)+Je(Qr,A.km);j.alt>0&&Fr(j,A)<k&&(d=!0,Fr(j,A)<Je(Qr,A.km)-Je(Xr,j.km)&&(g=!0))}}return s<0?{at:h,body:o,total:g,seen:d}:null}const pa=(r,o)=>new Date(r.getFullYear(),r.getMonth(),r.getDate()+o),ea=r=>Math.round(Date.UTC(r.getFullYear(),r.getMonth(),r.getDate())/864e5),U7=r=>{const o=new Date(r*864e5);return new Date(o.getUTCFullYear(),o.getUTCMonth(),o.getUTCDate())},P8=(r,o)=>Math.ceil(29.5*(o-1))+(r-1)*354+Math.floor((3+11*r)/30)-492148,ac=(r,o,i)=>{const s=r*12+(o-1)+i;return{year:Math.floor(s/12),month:s%12+1}};let pi;function O8(r){if(pi===void 0)try{const i=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{timeZone:"UTC",year:"numeric",month:"numeric",day:"numeric"});pi=i.resolvedOptions().calendar==="islamic-umalqura"?i:null}catch{pi=null}if(!pi)return null;const o={};for(const{type:i,value:s}of pi.formatToParts(r*864e5))o[i]=parseInt(s,10);return{year:o.year,month:o.month,day:o.day}}const G8=Tn(2e3);function ec(r,o,i,s){return G8(`${r}/${o}/${i==="local"?kn(s):""}`,()=>{const h=P8(r,o);if(i==="umalqura"){for(let p=h-4;p<=h+4;p++){const y=O8(p);if(y&&y.year===r&&y.month===o&&y.day===1)return p}return h}const d=Math.round(((h-1.5)*864e5-$t(0))/(29.530588861*864e5)),g=$t(d),m=Math.floor((g+s.longitude/15*36e5)/864e5);for(let p=m;p<m+4;p++){const y=Io(U7(p),s);if(y&&(y.band==="eye"||y.band==="likely"))return p+1}return m+2})}function tc(r,o,i,s={}){return U7(ec(r,o,s.rule??"local",s.place??yl)+i-1-(s.adjustment??0))}const H8=Tn(3e3);function L8(r,o={}){const i=o.rule??"local",s=o.place??yl,h=o.adjustment??0;return H8(`${ki(r)}/${h}/${i}/${kn(s)}`,()=>{const d=ea(r)+h,g=Math.floor((d+492148)/29.530588861);let m=ac(1,1,g+1);for(;ec(m.year,m.month,i,s)>d;)m=ac(m.year,m.month,-1);return{...m,day:d-ec(m.year,m.month,i,s)+1,monthName:$o.english[m.month-1],monthNameArabic:$o.arabic[m.month-1]}})}function P7(r,o,i={}){const s=ac(r,o,1);return ea(tc(s.year,s.month,1,i))-ea(tc(r,o,1,i))}const _8={"1-1":"Islamic new year","1-10":"Ashura","3-12":"Mawlid","7-27":"Shab-e-Miraj (traditional date)","8-15":"Shab-e-Barat (mid-Shaban)","9-1":"Ramadan begins","9-20":"Last ten nights begin at sunset","10-1":"Eid al-Fitr","12-1":"First ten days of Dhul Hijjah","12-8":"Hajj begins","12-9":"Day of Arafah","12-10":"Eid al-Adha","12-11":"Days of Tashriq begin"},J8=r=>_8[`${r.month}-${r.day}`]??null,ml={english:["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima","Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Amavasya"],hindi:["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा","प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","अमावस्या"]},Y2={english:["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"],hindi:["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वाफाल्गुनी","उत्तराफाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वाभाद्रपद","उत्तराभाद्रपद","रेवती"]},q2={english:["Vishkumbha","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma","Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata","Variyan","Parigha","Shiva","Siddha","Sadhya","Shubha","Shukla","Brahma","Indra","Vaidhriti"],hindi:["विष्कुम्भ","प्रीति","आयुष्मान","सौभाग्य","शोभन","अतिगण्ड","सुकर्मा","धृति","शूल","गण्ड","वृद्धि","ध्रुव","व्याघात","हर्षण","वज्र","सिद्धि","व्यतीपात","वरीयान","परिघ","शिव","सिद्ध","साध्य","शुभ","शुक्ल","ब्रह्म","इन्द्र","वैधृति"]},V2={english:["Bava","Balava","Kaulava","Taitila","Garija","Vanija","Vishti","Shakuni","Chatushpada","Naga","Kimstughna"],hindi:["बव","बालव","कौलव","तैतिल","गरज","वणिज","विष्टि","शकुनि","चतुष्पद","नाग","किंस्तुघ्न"]},Z2={english:["Ravivara","Somavara","Mangalavara","Budhavara","Guruvara","Shukravara","Shanivara"],hindi:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"]},X2={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]},Q2=360/27,nc=r=>(r%360+360)%360;function Y8(r){const o=Math.floor(r/6);return o===0?10:o>=57?o-50:(o-1)%7}const iu=r=>Math.floor(nc(pl(r)-K7(r))/30),W2=new Map;function bc(r){let o=W2.get(r);if(!o){const i=$t(r),s=iu(i),h=(s+1)%12,d=new Date(i),g=d.getUTCFullYear()-(h>=8&&d.getUTCMonth()<6?1:0);o={index:h,isAdhik:iu($t(r+1))===s,samvat:g+57},W2.set(r,o)}return o}function F2(r,o){const{start:i,sunrise:s}=qe(r,o);return Math.floor(St(s??i+6*36e5)/12)}const q8=Tn(3e3);function O7(r,o="purnimanta",i=yl,s=0){return q8(`${ki(r)}/${o}/${s}/${kn(i)}`,()=>{const h=pa(r,s),{start:d,sunrise:g}=qe(h,i),m=g??d+6*36e5,p=St(m),y=K7(m),b=Math.floor(p/12),j=nc(mc(m)-y),A=Math.floor(j/Q2),k=Math.floor(nc(j+pl(m)-y)/Q2),B=Y8(p),L=b>=15,w=bc(pc(m)),z=o==="purnimanta"&&L&&!w.isAdhik?(w.index+1)%12:w.index,Y=r.getDay(),G=(F2(pa(h,1),i)-b+30)%30===2?(b+1)%30:-1;return{tithi:{name:ml.english[b],nameHindi:ml.hindi[b],number:b%15+1,paksha:L?"krishna":"shukla"},nakshatra:{name:Y2.english[A],nameHindi:Y2.hindi[A],number:A+1},yoga:{name:q2.english[k],nameHindi:q2.hindi[k],number:k+1},karana:{name:V2.english[B],nameHindi:V2.hindi[B],number:B+1},vara:{name:Z2.english[Y],nameHindi:Z2.hindi[Y]},masa:{name:X2.english[z],nameHindi:X2.hindi[z],isAdhik:w.isAdhik,month:z+1},samvat:w.samvat,skipped:G<0?null:{name:ml.english[G],nameHindi:ml.hindi[G],number:G%15+1,paksha:G>=15?"krishna":"shukla"},repeated:F2(pa(h,-1),i)===b}})}function G7(r,o){const i=[];let s=Math.floor(St(r)/12),h=At(r-1.3*864e5,s*12);for(;h<o;){const d=At(h+432e5,(s+1)%30*12);i.push({index:s,from:h,to:d,number:s%15+1,paksha:s>=15?"krishna":"shukla",name:ml.english[s],nameHindi:ml.hindi[s]}),s=(s+1)%30,h=d}return i}const $2=(r,o)=>{const{sunset:i}=qe(r,o);return i!==null&&Math.floor(St(i)/12)===29?i:null};function V8(r,o,i,s="purnimanta"){const h=$2(o,i);if(h!==null&&$2(pa(o,-1),i)===null){const g=bc(pc(h));if(g.index===6&&!g.isAdhik)return"Diwali"}if([r.repeated?null:r.tithi,r.skipped].some(g=>g?.paksha==="shukla"&&g.number===1)){const g=O7(pa(o,1),s,i);if(g.masa.month===1&&!g.masa.isAdhik&&g.tithi.paksha==="shukla")return"Hindu new year"}for(const g of[r.tithi,r.skipped]){if(g?.number===11)return"Ekadashi";if(g?.number===15)return g.paksha==="shukla"?"Purnima":"Amavasya"}return null}const Z8=[["Ram Navami",0,8,"midday"],["Hanuman Jayanti",0,14,"sunrise"],["Buddha Purnima",1,14,"sunrise"],["Guru Purnima",3,14,"sunrise"],["Raksha Bandhan",4,14,"sunrise"],["Janmashtami",4,22,"midnight"],["Ganesh Chaturthi",5,3,"midday"],["Navratri begins",6,0,"sunrise"],["Dussehra",6,9,"afternoon"],["Karwa Chauth",6,18,"dusk"],["Dhanteras",6,27,"dusk"],["Govardhan Puja",7,0,"sunrise"],["Bhai Dooj",7,1,"midday"],["Chhath Puja",7,5,"sunrise"],["Guru Nanak Jayanti",7,14,"sunrise"],["Vasant Panchami",10,4,"morning"],["Maha Shivaratri",10,28,"midnight"]];function jc(r,o,i){const{start:s,sunrise:h,sunset:d}=qe(r,i),g=h??s+6*36e5,m=d??s+18*36e5,p={sunrise:0,morning:.25,midday:.5,afternoon:.66,dusk:1,midnight:0}[o];return o==="midnight"?m+(864e5-(m-g))/2:g+(m-g)*p}function I2(r,o,i,s){const h=w7(r,s);for(let d=-1;d<3;d++){const g=pa(h,d),m=jc(g,i,s);if(m>=r&&m<o)return g}return h}const X8=Tn(200);function Q8(r,o){return X8(`${r}|${kn(o)}`,()=>{const i=new Map,s=bc(r),h=$t(r),d=(m,p)=>i.set(ea(m),[...i.get(ea(m))??[],p]);if(s.isAdhik)return i;const g=m=>{const p=m===0?h:At(h+(m-1.5)*.984*864e5,m*12);return[p,At(p+432e5,(m+1)*12%360)]};for(const[m,p,y,b]of Z8)p===s.index&&d(I2(...g(y),b,o),m);if(s.index===11){const[m,p]=g(14),y=I2(m,p,"dusk",o),b=qe(pa(y,1),o),j=At(m+36e5,174)>jc(y,"midnight",o)&&b.sunrise!==null&&b.sunset!==null&&p>b.sunrise+(b.sunset-b.sunrise)*7/8,A=pa(y,j?1:0);d(A,"Holika Dahan"),d(pa(A,1),"Holi")}return i})}function W8(r,o){const i=qe(r,o).start,s=pc(i+432e5),h=[];for(const d of[s-1,s,s+1])h.push(...Q8(d,o).get(ea(r))??[]);if(r.getMonth()===0&&r.getDate()>10&&r.getDate()<20){const d=g=>jc(g,"dusk",o);iu(d(r))===9&&iu(d(pa(r,-1)))===8&&h.push("Makar Sankranti")}return h}function F8(r,o,i){const s=[8,2,7,5,6,4,3][r],h=(i-o)/8;return[o+(s-1)*h,o+s*h]}const a7={"1-1":"New Year's Day","3-8":"Women's Day","4-22":"Earth Day","5-1":"Labour Day","12-25":"Christmas"},e7={"1-26":"Republic Day","4-14":"Ambedkar Jayanti","8-15":"Independence Day","9-5":"Teachers' Day","10-2":"Gandhi Jayanti","11-14":"Children's Day"};function $8(r){const o=r%19,i=Math.floor(r/100),s=r%100,h=(19*o+i-Math.floor(i/4)-Math.floor((i-Math.floor((i+8)/25)+1)/3)+15)%30,d=(32+2*(i%4)+2*Math.floor(s/4)-h-s%4)%7,g=h+d-7*Math.floor((o+11*h+22*d)/451)+114;return new Date(r,Math.floor(g/31)-1,g%31+1)}function I8(r,o){const i=`${r.getMonth()+1}-${r.getDate()}`,s=[];if(a7[i]&&s.push(a7[i]),e7[i]&&/^Asia\/(Kolkata|Calcutta)$/.test(o.timezone)&&s.push(e7[i]),r.getMonth()===2||r.getMonth()===3){const h=$8(r.getFullYear()),d=Math.round((h.getTime()-r.getTime())/864e5);d===2&&s.push("Good Friday"),d===0&&s.push("Easter")}return s}const t7={"2-14":"Valentine's Day","3-20":"Day of Happiness","3-22":"Water Day","4-7":"World Health Day","4-23":"Book Day","5-31":"No Tobacco Day","6-5":"Environment Day","6-21":"Yoga Day","7-11":"Population Day","8-19":"Photography Day","9-21":"Day of Peace","10-5":"World Teachers' Day","10-10":"Mental Health Day","10-31":"Halloween","11-19":"Men's Day","12-1":"AIDS Day","12-3":"Day of Persons with Disabilities","12-10":"Human Rights Day","12-24":"Christmas Eve","12-31":"New Year's Eve"},n7={"1-12":"National Youth Day","1-15":"Army Day","1-23":"Netaji Jayanti","1-25":"Voters' Day","1-30":"Martyrs' Day","2-28":"Science Day","4-24":"Panchayati Raj Day","5-11":"Technology Day","7-1":"Doctors' Day","7-26":"Kargil Victory Day","8-7":"Handloom Day","8-29":"Sports Day","9-14":"Hindi Diwas","9-15":"Engineers' Day","10-8":"Air Force Day","10-31":"National Unity Day","11-26":"Constitution Day","12-4":"Navy Day","12-16":"Victory Day","12-23":"Farmers' Day"};function a3(r,o){const i=r.getMonth()+1,s=r.getDate(),h=`${i}-${s}`,d=[];if(t7[h]&&d.push(t7[h]),n7[h]&&/^Asia\/(Kolkata|Calcutta)$/.test(o.timezone)&&d.push(n7[h]),r.getDay()===0){const g=Math.ceil(s/7);i===5&&g===2&&d.push("Mother's Day"),i===6&&g===3&&d.push("Father's Day"),i===8&&g===1&&d.push("Friendship Day")}return d}const hu=r=>({adjustment:r.hijriAdjustment,rule:r.hijriRule,place:r.userLocation}),nt=(r,o)=>L8(r,hu(o)),xt=(r,o)=>O7(r,o.monthSystem,o.userLocation,o.panchangAdjustment),se=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`;function Ai(r){const[o,i,s]=r.split("-").map(Number);return new Date(o,i-1,s)}const H7=(r,o)=>ea(r)===ea(o);function e3(r,o,i){const s=Ai(r.date);if(H7(s,o))return!0;if(r.recurring==="none"||ea(o)<ea(s))return!1;if(r.recurring==="weekly")return s.getDay()===o.getDay();const h=r.recurring==="yearly";if(r.calendarType==="hijri"){const g=nt(s,i),m=nt(o,i);return h&&g.month!==m.month?!1:m.day===g.day||g.day===30&&m.day===29&&P7(m.year,m.month,hu(i))===29}if(r.calendarType==="panchang"){const g=xt(s,i),m=xt(o,i);return h&&(g.masa.month!==m.masa.month||m.masa.isAdhik)?!1:[m.repeated?null:m.tithi,m.skipped].some(y=>y?.number===g.tithi.number&&y.paksha===g.tithi.paksha)}if(h&&s.getMonth()!==o.getMonth())return!1;const d=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();return o.getDate()===Math.min(s.getDate(),d)}function Ci(r,o,i,s=!0){return{date:r,gregorian:{day:r.getDate(),month:r.getMonth(),year:r.getFullYear()},hijri:nt(r,i),panchang:xt(r,i),events:o.filter(h=>e3(h,r,i)),isToday:H7(r,new Date),isCurrentMonth:s,dayOfWeek:r.getDay()}}function xn(r,o,i){const s=[];if(o.includes("gregorian"))for(const d of I8(r.date,i.userLocation))s.push({calendar:"gregorian",name:d});const h=o.includes("hijri")&&J8(r.hijri);if(h&&s.push({calendar:"hijri",name:h}),o.includes("panchang")){const d=W8(r.date,i.userLocation),g=V8(r.panchang,r.date,i.userLocation,i.monthSystem);g&&(!d.length||!lc.has(g))&&d.push(g);for(const m of d)s.push({calendar:"panchang",name:m})}return s}const lc=new Set(["Ekadashi","Purnima","Amavasya"]);function Mc(r,o){if(r.hijri.day>3&&r.hijri.day<27)return null;const i=Io(r.date,o.userLocation);if(!i||i.ageHours<-12||i.ageHours>72)return null;const s=Io(pa(r.date,-1),o.userLocation);return s&&s.ageHours>0&&(s.band==="eye"||s.band==="likely")?null:i}const ru={none:{short:"No moon",long:"The new crescent cannot be seen this evening, even with a telescope."},optical:{short:"Telescope",long:"The new crescent may be found with binoculars or a telescope, not by eye."},likely:{short:"Faint moon",long:"The new crescent may be seen by eye if the sky is very clear."},eye:{short:"Crescent",long:"The new crescent should be easy to see by eye in a clear sky."}},An=(r,o,i)=>{if(o==="gregorian")return`${r.getFullYear()}-${r.getMonth()}`;if(o==="hijri"){const h=nt(r,i);return`${h.year}-${h.month}`}const s=xt(r,i);return`${s.masa.month}-${s.masa.isAdhik}`};function bl(r,o,i){if(o==="gregorian")return{first:new Date(r.getFullYear(),r.getMonth(),1),last:new Date(r.getFullYear(),r.getMonth()+1,0)};if(o==="hijri"){const g=nt(r,i),m=pa(r,1-g.day);return{first:m,last:pa(m,P7(g.year,g.month,hu(i))-1)}}const s=An(r,o,i);let h=pa(r,0),d=h;for(;An(pa(h,-1),o,i)===s;)h=pa(h,-1);for(;An(pa(d,1),o,i)===s;)d=pa(d,1);return{first:h,last:d}}function t3(r,o,i,s){const{first:h,last:d}=bl(r,o,s);return i>0?pa(d,1):bl(pa(h,-1),o,s).first}function ic(r,o,i){return o==="gregorian"?r.getFullYear():o==="hijri"?nt(r,i).year:xt(r,i).samvat}function n3(r,o,i,s){if(r==="gregorian")return new Date(o,i-1,1);if(r==="hijri")return tc(o,i,1,hu(s));let h=new Date(o-57,2+i-1,1);for(let d=0;d<80;d++,h=pa(h,1)){const g=xt(h,s);if(g.masa.month===i&&!g.masa.isAdhik&&g.samvat===o)return bl(h,r,s).first}return new Date(o-57,2+i-1,15)}function l3(r,o,i,s,h){const{first:d,last:g}=bl(r,o,h),m=(d.getDay()-i+7)%7,p=ea(g)-ea(d)+1,y=Math.ceil((m+p)/7)*7,b=Array.from({length:y},(j,A)=>Ci(pa(d,A-m),s,h,A>=m&&A<m+p));return{first:d,last:g,days:b}}function jl(r,o,i){const s=o==="gregorian"?r.gregorian.day:o==="hijri"?r.hijri.day:r.panchang.tithi.number;return Mn(s,Ni(i))}const Di=(r,o)=>o==="hindi"?r==="shukla"?"शुक्ल":"कृष्ण":r==="shukla"?"Shukla":"Krishna";function du(r,o,i){if(o==="gregorian")return au(o,r.gregorian.month+1,i);if(o==="hijri")return au(o,r.hijri.month,i);const{month:s,isAdhik:h}=r.panchang.masa;return`${h?i==="hindi"?"अधिक ":"Adhik ":""}${au(o,s,i)}`}const Sc=(r,o,i)=>An(r.date,o,i)!==An(pa(r.date,-1),o,i);function uu(r,o,i,s,h){const d=[];for(let j=r.first;ea(j)<=ea(r.last);j=pa(j,1))(!d.length||An(j,o,h)!==An(d[d.length-1].date,o,h))&&d.push(Ci(j,[],h));const g=Ni(i),m=j=>{if(s==="numeric"){const k=o==="gregorian"?j.gregorian.month+1:o==="hijri"?j.hijri.month:j.panchang.masa.month;return Mn(k,g).padStart(2,Mn(0,g))}const A=du(j,o,i);return o==="gregorian"&&i==="english"&&(s.startsWith("short")||d.length>1)?A.slice(0,3):A},p=j=>{const A=ic(j,o,h);return Mn(s==="short-year"?A%100:A,g)},y=p(r.first),b=p(r.last);return{months:[...new Set(d.map(m))].join(" – "),year:s==="month-only"?"":y===b?b:`${y} – ${b}`}}const i3=(r,o)=>qe(r.date,o.userLocation),at={gregorian:"Gregorian",hijri:"Hijri",panchang:"Panchang"};function Ja({options:r,value:o,onChange:i,labels:s}){return c.jsx("div",{className:"choices",role:"radiogroup",children:r.map(h=>c.jsx("button",{type:"button",role:"radio","aria-checked":o===h,onClick:()=>i(h),children:s?.[h]??h},h))})}function za({label:r,hint:o,children:i}){return c.jsxs("div",{className:"form-row",children:[c.jsx("p",{className:"form-label",children:r}),o&&c.jsx("p",{className:"form-hint",children:o}),i]})}function bi({label:r,value:o,onChange:i}){return c.jsxs("div",{className:"color-row",children:[c.jsxs("label",{children:[c.jsx("input",{type:"color",value:o||"#8795aa",onChange:s=>i(s.target.value)}),c.jsx("span",{children:r})]}),o?c.jsx("button",{type:"button",onClick:()=>i(""),children:"Reset"}):c.jsx("small",{children:"Follows the theme"})]})}function Nn({checked:r,onChange:o,label:i,description:s}){return c.jsxs("label",{className:"toggle",children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{className:"form-label",children:i}),s&&c.jsx("span",{className:"form-hint",children:s})]}),c.jsx("input",{type:"checkbox",role:"switch",checked:r,onChange:h=>o(h.target.checked)}),c.jsx("i",{"aria-hidden":!0})]})}function r3({value:r,onChange:o,options:i,labels:s,label:h}){return c.jsx("select",{className:"field","aria-label":h,value:r,onChange:d=>o(d.target.value),children:i.map(d=>c.jsx("option",{value:d,children:s?.[d]??d},d))})}function rc({value:r,onChange:o,min:i,max:s,label:h}){const[d,g]=O.useState(null);return c.jsxs("span",{className:"flex items-center gap-2",children:[c.jsx("input",{className:"field !w-24",type:"number","aria-label":h,min:i,max:s,value:d??r,onChange:m=>g(m.target.value),onBlur:()=>{d!==null&&o(Math.max(i,Math.min(s,parseInt(d)||r))),g(null)},onKeyDown:m=>m.key==="Enter"&&m.currentTarget.blur()}),c.jsxs("span",{className:"form-hint",children:["pixels, ",i," to ",s]})]})}const u3={month:"M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z",day:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",events:"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",settings:"M4 7h9m5 0h2M4 17h2m5 0h9M15.5 9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8.5 19.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",calendars:"M8 4h10a2 2 0 012 2v10M6 8h8a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2z",look:"M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1.300-1-1.500-1-2.700 0-.9.8-1.500 1.800-1.500H17a4 4 0 004-4c0-4.400-4-8-9-8zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01",week:"M4 5h16v14H4zM9.300 5v14M14.700 5v14",title:"M5 6h14M12 6v13M9 19h6",picture:"M4 5h16v14H4zM4 16l4.500-4.500 4 4L15 13l5 5M15.500 9h.01",place:"M12 21s7-6.100 7-11.500a7 7 0 10-14 0C5 14.900 12 21 12 21zM12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z",save:"M12 4v11m0 0l-4-4m4 4l4-4M5 19h14",back:"M15 19l-7-7 7-7",next:"M9 5l7 7-7 7",add:"M12 5v14M5 12h14",close:"M6 18L18 6M6 6l12 12",light:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",dark:"M20.400 15.400A9 9 0 018.600 3.600 9 9 0 1020.400 15.400z"};function Wa({name:r,size:o=22}){return c.jsx("svg",{width:o,height:o,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:"shrink-0",children:c.jsx("path",{d:u3[r]})})}const s3={gregorian:"CE",hijri:"AH",panchang:"Vikram Samvat"};function L7({settings:r,basis:o,span:i,onPick:s,onClose:h}){const d=r.primaryCalendar,g=r[`${d}Settings`].language,m=w=>d==="gregorian"?w.getMonth()+1:d==="hijri"?nt(w,o).month:xt(w,o).masa.month,p={year:ic(i.last,d,o),month:m(i.last)},y=new Date,b={year:ic(y,d,o),month:m(y)},[j,A]=O.useState(p.year),k=Number.isInteger(j)&&j>=1&&j<=9999,B=O.useMemo(()=>k?Array.from({length:12},(w,z)=>n3(d,j,z+1,o)):[],[k,d,j,o]),L=w=>{s(w),h()};return c.jsx("div",{className:"modal-overlay",onClick:h,onKeyDown:w=>w.key==="Escape"&&h(),children:c.jsxs("div",{className:"month-picker",role:"dialog","aria-label":"Choose a month",onClick:w=>w.stopPropagation(),children:[c.jsxs("div",{className:"picker-head",children:[c.jsx("h3",{children:"Choose a month"}),c.jsx("button",{type:"button",className:"round",onClick:h,"aria-label":"Close",children:c.jsx(Wa,{name:"close",size:20})})]}),c.jsxs("div",{className:"picker-year",children:[c.jsx("button",{type:"button",className:"round",onClick:()=>A(j-1),"aria-label":"Previous year",children:c.jsx(Wa,{name:"back"})}),c.jsxs("label",{children:[c.jsx("input",{type:"number",inputMode:"numeric",value:j,"aria-label":"Year",onChange:w=>A(Number(w.target.value)),className:"year-input"}),c.jsxs("small",{children:[at[d],", ",s3[d]]})]}),c.jsx("button",{type:"button",className:"round",onClick:()=>A(j+1),"aria-label":"Next year",children:c.jsx(Wa,{name:"next"})})]}),c.jsx("div",{className:"picker-grid",children:Array.from({length:12},(w,z)=>z+1).map(w=>{const z=j===p.year&&w===p.month,Y=j===b.year&&w===b.month;return c.jsxs("button",{type:"button",disabled:!k,"aria-pressed":z,className:`month-choice ${z?"on":""} ${Y?"now":""}`,onClick:()=>L(B[w-1]),children:[c.jsxs("small",{children:[Mn(w,Ni(g)),Y&&c.jsx("em",{children:"Now"})]}),c.jsx("span",{className:g,children:au(d,w,g)}),d!=="gregorian"&&c.jsx("small",{children:B[w-1]?.toLocaleDateString("en-US",{day:"numeric",month:"short",year:"2-digit"})})]},w)})}),c.jsx("button",{type:"button",className:"main-button w-full mt-3",onClick:()=>L(y),children:"Go to this month"})]})})}function l7({back:r=!1}){return c.jsx("svg",{className:"w-5 h-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,"aria-hidden":!0,children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:r?"M15 19l-7-7 7-7":"M9 5l7 7-7 7"})})}function o3({settings:r,basis:o,span:i,hasToday:s,onGo:h,onJump:d,onToday:g,onLead:m,onCalendars:p}){const[y,b]=O.useState(!1),j=r.primaryCalendar,A=r[`${j}Settings`],k=uu(i,j,A.language,A.headerFormat,o),B=r.enabledCalendars.filter(L=>L!==j);return c.jsxs("div",{className:"month-header",children:[c.jsx("button",{onClick:()=>h(-1),className:"nav-button","aria-label":"Previous month",children:c.jsx(l7,{back:!0})}),c.jsxs("div",{className:"min-w-0 flex-1 text-center",children:[c.jsxs("button",{className:`month-title ${A.language}`,onClick:()=>b(!0),title:"Choose a month",style:{fontSize:r.headerTypography.fontSize,fontWeight:su[r.headerTypography.fontWeight]},children:[k.months," ",c.jsx("span",{className:"month-year",children:k.year})]}),c.jsxs("div",{className:"flex flex-wrap justify-center gap-2 mt-2",children:[B.map(L=>{const w=r[`${L}Settings`],z=uu(i,L,w.language,w.headerFormat,o);return c.jsxs("button",{onClick:()=>m(L),className:`calendar-tag ${L}`,title:`Make ${at[L]} the main calendar`,children:[c.jsxs("span",{className:w.language,children:[z.months," ",z.year]}),c.jsx("svg",{className:"w-3 h-3 opacity-60",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,"aria-hidden":!0,children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M7 16V5m0 0L3.5 8.5M7 5l3.5 3.5M17 8v11m0 0l3.5-3.5M17 19l-3.5-3.5"})})]},L)}),c.jsxs("button",{type:"button",onClick:p,className:"calendars-button no-print",children:[c.jsx(Wa,{name:"calendars",size:16}),"Calendars"]})]})]}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("button",{onClick:g,className:`today-button ${s?"here":""}`,children:"Today"}),c.jsx("button",{onClick:()=>h(1),className:"nav-button","aria-label":"Next month",children:c.jsx(l7,{})})]}),y&&c.jsx(L7,{settings:r,basis:o,span:i,onPick:d,onClose:()=>b(!1)})]})}function _7(r,o){return r===5&&o.friday||r===6&&o.saturday||r===0&&o.sunday||o.default}const J7=r=>Array.from({length:7},(o,i)=>(r+i)%7);function c3(r,o,i){const s=i.startsWith("full")?o:r;return i.endsWith("upper")?s.toUpperCase():s}function h3({firstDayOfWeek:r,vertical:o,weekdayHeader:i,language:s}){const h=k7[s];return c.jsx("div",{className:o?"weekday-header vertical":"weekday-header",children:J7(r).map(d=>c.jsx("div",{className:`weekday-cell ${s}`,style:{fontSize:i.fontSize,fontWeight:su[i.fontWeight]},children:c3(h.short[d],h.full[d],i.format)},d))})}const d3={new:"New Moon","waxing-crescent":"Waxing Crescent","first-quarter":"First Quarter","waxing-gibbous":"Waxing Gibbous",full:"Full Moon","waning-gibbous":"Waning Gibbous","last-quarter":"Last Quarter","waning-crescent":"Waning Crescent"};function Ac(r){const o=St(r),i=St(r-432e5),s=(St(r+432e5)-i+360)%360,h=g=>(g-i+360)%360<s,d=h(0)?"new":h(90)?"first-quarter":h(180)?"full":h(270)?"last-quarter":o<90?"waxing-crescent":o<180?"waxing-gibbous":o<270?"waning-gibbous":"waning-crescent";return{phase:d,name:d3[d],angle:o,waxing:o<180,illumination:Math.round((1-Math.cos(o*Math.PI/180))*50)}}const f3=Tn(1500);function xc(r,o){return f3(`${ki(r)}|${kn(o)}`,()=>{const{start:i,sunset:s}=qe(r,o);return Ac(s??i+18*36e5)})}const i7=.145,m3=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;function fu(r,o){if(!/^#[0-9a-f]{6}$/i.test(r))return r;const[i,s,h]=[1,3,5].map(B=>m3(parseInt(r.slice(B,B+2),16)/255)),d=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*h),g=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*h),m=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*h),p=.2104542553*d+.793617785*g-.0040720468*m,y=1.9779984951*d-2.428592205*g+.4505937099*m,b=.0259040371*d+.7827717662*g-.808675766*m;if(Math.hypot(y,b)<=i7)return r;const[j,A]=o==="dark"?[.72,.82]:[.46,.54],k=(Math.atan2(b,y)*180/Math.PI+360)%360;return`oklch(${Math.min(A,Math.max(j,p)).toFixed(3)} ${i7} ${k.toFixed(1)})`}const g3="data:image/webp;base64,UklGRt4gAABXRUJQVlA4WAoAAAAQAAAAxwAAxwAAQUxQSHcFAAABziCbtEn+/7tk7BgRyRL5wE73KShr+2dGlJJqjW376ArG1srm2sZdGGvbM8vji9DYtqf7dFLP06lWOvmPZ37/+lf9ExEQJMmN22ABg1gvgNyhvuA4km1VyfN7hg5k9KLAnVWz/P4jQm3AtI39RAoCZlQJaautcLDz7hdGRbXbb+GSiwOewrbfqn69cPeQOGhrTEEQ2GgEgM7uZ9381Oovv7I/7Fc+IJ61eycB0FLDtDBRAWDH4259dvMP1kF2fNrzuxnWp4U4iP7ZW5sdnTWtlBSmt+TmF7+wBYZbguYsPyyzhqBSAC/GJT0qCOMwx9+1qV98aULIWEoCIwQWkf4mPd4hTM317DJ2hDDMpXSwBhnBJdLI9T0BWHrzJmduxrIgMJyxm+LSBGildZ3dPWVl32FkwXCI/krfreNoicC21xf6cWbxRCFXnyCaus054q7Xi18slopg7FN4/a6mTmO4DTT3/WRlmEnFABXh0IzG1OMQgf3DT87sCgKhOOyfINZgicBf/8HolEtFwaOD121hpPpdl74+fqry4XWteFMEVqwaP1X9sApVblJsc/PPNoPUAID4uE2ilZ154gYrQ6kJVCQGGKmm7K5pXXVo0gqqUoPla6Z01aRJlyeGqyUDrvQ2SO0QxEfAVGvbI1Nn1mhkrNIyxcEbJMullmBIbCrjLVz84SRZHVUfXoxYkTv1lRNlNVXFKty9TcTDVjOpNaASFv84JMCjk2R1VjWL3ijY+jE7sARgYLmBWfTKICQgOBsXGe8UQYW/szg3Y0GJL+hNkUOcIMXZyEJCXy+CFn9dF+BpC48VQY1z+f+IWd3/V/R4Ay3ZO8nDMrAEYWADOiUvvKoImryBlhrnj56caTIOcj60zIWfZbBEAYhspLTpndftUMiCyuuIXBb38OTpFA1/uCQqoimCNm8QS7nNLRkMc9qMdbAEpoR/vHH9uIgyzfrY5vlFd7kcdZTOrYk4bhhy+oyDNohz7tpqs2RCICA+zreqjZtdjkIqzkUZXvLLpInUDQxLUjPP+2utCpFQQRLniIuKoNN5Zk/jth/mGZ0GDn7WljauHu+hsgUzthjZ96MMlBqg0chs+aEi05oemikZPuinSSuo3PBTTM3Mmf5k+JCfs5xaY/hDUlPK/Zri+zabbd7JM3oNHLYx6bR8TZEpTjwtme7bNqPYIL47+Y0WTsiGlmQoTkjiRDNrLdUmMJNMcGjf4Uim2Cdm7sdPgh9I095blu4XeavHE9RHu2qqxT6JM90hiL5LTKlJLyfXxJcTa+LLiTX9pcGhv+WWdHDjYYr6tqKmvfRFqeY1+u01o0ix3WeW+kJiQNrCkVuGQjw0NIht3FnU1JcNVPHc74Ep2rzNZsmoN4jfhpM9fi6U1At9AM7MRjX5JXyCm+X3wCQCT/8+GKO7yg7pN5VVfudvCyX9QoTdv/x9ML/7haz2dwDKiCbDTFGumK1UzHJQzLhXzFApZgvTWTDDFCbG5r8f8bc5/roa5DgPOc6njvuC4/7muE873jcc702O9z/He6zjfdzxX8H4P3L850H+Vx3/3Q79gUMP4tDnOPRSDv0aQ0/o0Hc69LYM/bNDj+7gAxi8hoOfcfBMDL7Mwfs5+EsGD+vgkxm8uIPfd/gpMPwtHH4jDP8Xhx8Pwx/J4VfF8A9z+Lkx/PUYfocO/0mGH6jDn5Xhl8vwL3b4STP8vRl+6wz/e0ceASMfgpHXwchPYeTZOPKFGHlPjPwtRh4aI5+OkRfIyG9k5Gky8k0ZebOM/F9FHjMjH5uRV87Ij2fk+Sv6FTD6Lij6RzD6YDD6eSj6kij6qzD6xCj63Sj69ij6Dyn6KCn6QSH6Win6cyH6jP0X/dIYfd8AAFZQOCBAGwAAEHEAnQEqyADIAD5dJo5FI6IhGUo2+DgFxLOTgN+U1MYisZMdHdIW3Q53znZusN9AD9Zusg/cv0Yc0r/mf4V/pn8S/F7FN0x4VeVxEvsS8rmAjiz2ZoBt23xAOIaoCfqT1cO/l+weoP+s3ph9RZ+pjCFIGYeAcPRoztdfnyuZiVsMhFduLE+tqIIuLg9Pqxq0qyAv8KBBLtjxKJ7b7+5TG0TkcrSpiG4qXQG93Z0C5IvtbnxCX+IMwqrH073vX5JMrjVtUE0S+cMWAms1N/35ixc++nsnSiNnptcpCBp9gqErQYNx+eCw3Vkk7VGFZKBQOlBghHhRFb/UtbJCn/jis7AvIA1KMGILoA03G8y9AmzNbRcnImR4cwzwEJdpPppih+4Aj8vylYwnIrKJNNgaAouel3Y/RW2eLG+cqIKPOuZKDXDXfLvAnVXWEiWoBgq0w5wUZVWAam0G1AMqeP8TkX49+1c0SsePH3w0UQw82+TGJKn0BZQB3Xii/E6G/l3eAlSZbx7M6EoIZwy9PoByQXZ+8Gw7+YANQGGpsRSuCHJ/BgJ3MUeX/STxkaTuIgsHsVzxOCZTkw1P0gKfm82Y5/M1adZTupr3WhpAEuVwTpPLfQXyS+k3MfVmZXuK0SebiFaRnYtLQqPHb4vkgMvnFuXWkUfPR1dNEN9HQAThn2IAHqo8xS28ndGZw5AahGG5q7QLD/xbsSek51zV7BtrdQwKXOBg0qJmdc9LQeUkOIsCJOiB2jATBufywXPJBdayBHEuWhlVIuAgOzD5VFy6cC932mVJhvpqydzkyZpWCxrdN2RSn7OUZ0uuu2NN3XBYYu9heRlQJTi3sMscQkNp9f51WYZCEwAFPhjRKp5vGKZmbLyt9y6XZmai8pdkhTUidiI7lWU73vvFHeqbFkj+F3a5PMpcSPPnDHuhdkKxjcBKz0ydHsr+1J+EQnOWKOt0tYtbKXamMfYpL5xcGBqbtihKivKqRpAHSznuPRwKHgBjCfO9Ez4ukDfkZsEZyZxo1ottTTb+K18Ou5obyNcw0ZMN/bV+PuRA0vxVYkI4qn5RmpgP8/au/QbQWeraJ1Fl1elrs6dArTl9Mf5aySxb9Q7QUg8zyTQW83y8tTJBekYQhj5ILeGhuTc11SGSL6+c367AvjmVOINvv3p4AqZ43yZyEP6AH9vfumZEJZkUvl2YKcC6RFKwSwc+6FxkUuYwAAD+6C+NllU1D/ZwP+IFISfEmPbKN2UHdSTqvc8XcivWsf0/2J+0d185M+y+7pvuNytvZB//x5E/dD4gI8e6LUXVlPhd6+B3s6rHYTXjgSC5J0GFoUMx0eO5oVnqMJbI2ZFST+IMzKgFnr7tL0RiAnj7tK4V9QkgnurRe5hzsGFmTVej0S17u7yXpMIPy/23BITxZMW5YwjeQPf3wIQE8O/ta5nOHNvdITPvb0Cg58CLon8d4ynfHLAUI8IwvEtKKjQSXLbxI0wFXt7kx9TzCF9dC1Gpvcx59F74QtQSS39NT1wZpK7HXKOE39b7lrRutRmasrBWzQLqH4HC85AuZVduYnjxHB5ykmyfmFTCrXkHI6m1SZZhUGoGekoYlx+UjFQhR4OVMHH9cTgTVkkSFmvu2GorzjL/6oPEJ1pOuaBk7AGti1lBkgeDp/+m2e32J36vkifKUKF+xFZIHch1o4qsBHyI5lrDBgiQMwk974ZjFXmHNmDR1uf93K6NxeQhROrPtQjnzckUpcdpcSA0XAgM5dMwp3CHM/eB+ufBicJ4e5S7+3ShiSQpxalEudPMJilxySZSrN+zi/XVdlFfcAJA946mov7KzXLDeavn/8KMAIRHmPDm9Sm0PNquWk+ONsWX+OJhV7+CtP55WZcL4OqN2LANSV34fABaN17BKLwkYiWRWy8LcvMDS8VW31SdzmlSb+um2XanZ1uq2xwYMgLRGq2mYJlmQFp/NCPtYYPC2x6OBu9YwQvwfUinUbjsNKjYQZZcQHQZ4oB1YFtnvJ4GsS5yT3d0q8o+MHsu+AS48emkqi8CdVZFJYYmorcYbeNAOyKTFevuLvcNmR8PJMvf+H9vZrxuyWLsYICKrLIpVieWgW40CgYbx9AMvi4VbwFUnboI6NTP1akerlhkULbWoU+r52DG2fZ34GfH3SkLuFkYcTbUS1GUQ/FVIipryqn8bap1+YnrCrqyU9LixVtsKYpWsezVdN6StFwL/FBfFIMVjGGN71F+a/ccj3xSa1VD3AFDpjN78C6CHmNqSFXx9Cs7umP2pu/iQ0Gbk0wkLTzvB4/RQvRPo2EE0djqrgseizQGLbkRwf//k4asfMzgmvIMIkCI8R5md0/0N+e6RN7v+KZTJs77l5rHBEJQ+UBisrUoT1gz49kT8GOY8P/i+LnFFYjX6oKEdnKBWF0fy+MLQi5Pgj6QwMPNIgffAkHac0lUyWuqWdisMrNx4XJod9yMsteHx7EpfQ+vhchgNiyN4QxL0jIXSQhBuxegXCs7JiqEni2EyLWVNReKXN6k5zad+IqiP358siN5p4XWxVEyk9q6uzFI6/RYqqtrptdYn6NaFiKkPOAmP4HZzaheQ4EMnnuA82MjE4ZyUPm4XlvnOU83izaFpHaY6DJiybjxdM//kYo1Tpoh9vfr7CQulR6M88Xj+6sRfiS6fJwKo+9UtcwG6VCJRN9qD586DC+knSaecI0EgiLicgOuQDsN1p5WXX8E3OQNstn4pAZ4fowPOv7IglOYG3axGDRiESbmYEgLnx7Dgbex6JD9B8UBuqhlgcl1hUT0EXXbEx+HWwNYAhzvEn/PTL/jaY+pPv07Ohcb6xYAo+kyoG1XFhurNzKKP14v29ts+u2SG8+KPLG6Iryt/9PMYWfssg7y+3mucTFOp/9isPotXPBWAUrguZJXXZ4yweFNH+Rlm1azZZXBzPN7EvAHK2Y0gt4xxnxNzUqbjTVgUetT1hxXRPTkFD24t/9e3CmfvSp7hW2vt+33sqChOeUJ9msWM5R+npYoKknVEA1TV3GSsuAllccb9pw5oyguP7HFJdQLIr1b7cl/0MtSMLcsfiRHyynGqFcyaOhitwAiEwcFIbjtOb1LfjmaGlL5zs/pNmxjnS1TUYdRmLe8C8vAg6W7Dw/F/WS/MUe2AAZe2MAxIDM18KZT3pWWGgS3jZCo09zxGPSaATYn2VYrrLmJHNjdt8ZqWYjWyukLkGDLdj3E9tMBBEAQVAlkdU8277IbLVBRSFZCUhxdWOOxucYFXDflb6GFIlmUXFSS0Go4IiWnBKuneFRN0KQuz1GzFwexfuAF595Ojl3fu04ySfwP2eR5VoiSqoy2wz+JSqCldBQplJiJ/yRJRuLO23BkcqbsLIflpQBKLO1kIq2RohvIMuUg7tRhki9bnmjvI0o5CRnIlrJWgs9uEeTIoSzk2HjGsFto/fWKE8AGFHxSZjFFdTnFJpRBvapJ4dIQF5YdyZdaiJdTICeYgaC2uH0wBYbl89U4URUxRK05qfqigD7Su8uemT0B7hUU8TonyqZhx94LXCfO551uys+Yi3cIkGiqv4ccGR37OMRqc4a/lDT63nFmL2V+WRf/TjBfYkKl1iMAwWrIW1ofK259gKdNQ2NV/VuThMScV1xwv2KXwYNXq5dL2wnFnagns/sFN5rOzQ8ZsIdhdyXiL+ytTKEhz+U1ChLgo5jVgNUCJ311Hq7l0xQqFRtkhV3D4as4IErCE1HwBFtXyVqofNdbqLecfdBW+6Y/0fSBh/lLN5SdiaZEdjq2LdjJHCUYVQyWFh2VSSKD2URIuUcYHAdCg516c7Pjc9iUeMgHqydxty34OdhvfXqzAvyjGdE1h1D5i5u/o5y4FAZveBlNBhcj5yOmZu9EghvUAsCP+dfsS0/ptn12lU9lmPtDr5Qg5q3teRbokpiHtVLRbJAJrcah89RfWzaymd2XHcS4DDOQ6DKTyBM4/6ZWaZb7InuvPiJVvsfJ7KRwqtY5e2obyRFYOJy+7ITSxL5PgB17WYGH8MswlzzAJyxxlxRostDtaRhHDhcLUKClbp6aiJ4UfaZdOcvDP3OfxFXja8crJtdkEtiP7ApvuW154e9v0ehd4YY9RfaOUj/dC+3P8gx0bKEYFKA9S6YaRlh+nTUyZO33odUuJ8Q4aHfeMYAHty/Y8zPHimeuAEi5//CeBc6TUYEG1tNazwUXnWjBhhA+d1++rJzhIZBN8hjpSK6uw2OakyLKZBgqQ37w169k/tkrfBC18LJk4WeDS+vHznoD1ZCGE6MHwYVskV3shYkEpTFeB7/7hfLErfSem2f3KRV/cxI+Tlv3prZ69UccSu/HMRLjr/gSYLrBM+YbZ5HK1LHjWX3snRee4BLbww7Mi0i9smRCTqazb557kSXyEN2gF6JSkNMa373/XzQRSJzr7Gddu1aexcmI7uMJyIjx9uF394FfKUZrnIi9WFfN6mRlRIzB0M0jBsXET7ykRCX381eqlR+IbmpABlQb2wx3TbhRVlXEqCQushpDXC4etSGKIW7WxAFV/zLbxtAOhCOjxNAKP7/mJS8wtzb5KU7wap72/3ovTozEIV9X4zvOR9M82LWx0D1x/5ziSuIV13sORBHVCNumH6TksP6ns4Lf7exUY2h+ASwpnVUWdAnpF8aBYHMcpi2kBvNG4OL4AEirsGhCwLYi4415k1jy/dkw8Kw8BCRn5feWY+73mc/UZ5Q5TuUY4+ItMRdZ9p+++TjAGDvkmErN6o0zXzfhb4kzqHC9njJPrppLLcAjeblJz8xi4Zk+S174ch7Zvk2lDnyzAmzFcbULYrQV+YQcpWqD3LRsdCFi8gFGlUHqcBrZ0Y5UdTyhTo/DK8yKYY8T3kCwAJZNfRqLuXd/EZVt+uOZRHDs+SsoDK1QB7NGQqYQvvB9W6gerxmw7aE/wRhGdkL/uR3SCIsmXVMPncuDbT6qIzFfEbz3hiN7VZb0waXu9rEwKfJ3mV+BfTnbJxn8/qy22Xs02ID2zzmwsWHwjq8j8I52yx/IfXVu6or/srcCCbi3Zwe9+hAK6EH/JDi7fxxRyq+vMhBBLtFaYAcslj9KZE0YeQ62QGVMtoo2htOZiJx42kYRNN0YJLsgJq4KK1GQZeDDP0G0F3QzVP1iCsvjbxVQhB7UQFOwvwaDxb5YVTW8A0ijlB0FLI7/eMgzB7gLcGbBELBVBZFwXUuhD0cU7XfSYjm7svgMJ/NuOpSf7gfhi8Zfsnv+44GLBrciabfUU6vkbY/o8vH65CkRcX1qdB0IOBTVDp3UArS2vSOmDr5LgmbH6XEsQzzOpAcxRfSgUOsl/Dp44oW5VBd+YSMWAjsUqzqagwolBXl0QB39+dLHrl/3DyvbImQgc66nizY0e5x7VUwu75ISJMhTXSf8Ijbo+KFoenDOjr5I3WrsF9z+EQkkLhIRKHYgET76nov8jSD1yLylPa2It2s0iUTJ+QUWWDoVV6zlazGb85mVpOx7V85LAFuCd9b1sHk4JQcol+bsPzRP+bYifGXr2liu+ZbEwVHDGzljeHreY8VVWFzmCOH8sD8j1uUcs5Sqq0Cays/geaL0uDlhog06xuSUH0xQ2pHrbHi35i/1HxQNsw5kYUKzvc2tFM0osh/9GOovJ6Jyg+jUBO+WNprPpO2K4OGBCD2fDNgGwTwb5JN2O0+PdXH1y1gCLKtN4wzyMUVA0uUD4vp2TbKPWLiYOFVvR7NfwXdxbcdjEURprwjoGeWhQmU166CicZTX1+PyOfRc5Ndw50nTLU2Zwbj1Ap769bhDz6e2EjtbkTmTAMfv8YFXOsrlYPSz+QWp4p1fj7fauJqDmc5J/AxDYf5ZMwlDGHx0vG2Pc43T9YXofuxRAAvxhz9frXQvq6BDAV3+BEq6qSGDcvZDEIp8teUXiKfB8up+V1FJb2r1n3PJ8hnlsRENi7XqN5mFwx3L8nMklTyJG0P/gjpOFiTUA9hun3lJIaDIMz9eYkViFD4DnbdpxS9ZHU6nTK+PucPj0pIWTlu5IG6ziESTYLac7vtBsZX1NuhGMgJOyhVhA9RFp60dlEu+dYyFGCz+8l4YvmB8sG72++1lbdYqggdw7Ub8sKio4CYpryq9Uj0PizPl+iDCxYwHsEYXDPCAh1LzmOCb3j7gEtFF7LTDyTfKh9Sc0zAcHyF/19McPhAyqNjwKb1X8/u3l4cEl6iWBFPEvrZpL1YDY5gaSwqv+rhxoLW8A1xWMJkijVk1Ig3e4y6DqU+ZBgdJ30UxcUoILR9sB+J9AvuQf0Gu6C1gSPBLtIqNVJ6uUAOy9EpEJNxtxaBZYRwwoOwg2UFJ8BsjasAdJ0LHZ9MzIJ2RqnzhhyGtB7VsFV0vLKDRdrMkYB0PEYrjLXy8gmMkZWnj1X9Bl3HCfA6ClzaeNjOKM5TzOX+i7jyQtcPvQiUpe5enxrEPOOim/i2HEusRNWu9sLBtBeIKPXqMvGGNUxNyOjtK+goxohRBQNXEwVhSA04FJoDKJsFIwlHI2p7bjUh0QDPEyp3K8Ig2gfVulQJTSsYU/0YiGGd9ANTMY3mqhyfeTc/ilbjfu7M0dKDkmv6WYPuRPvoWQ+kPtIMABiFmlGqNusLToO6hZtl/gYzp39K1IVf8Q1EbhBrmtR8nMZ3o6uPrtKmoGcPL7rzzMbW8F+73lt2N7+Jwng26ddEqizYvGBRvMhIUfJX9NgWROkQXBBFSOxfvwFMwHDfFDjSPy+ooVgvRPcj4KxM/a2NiEaFsy7QtGWEsuvzRZ+dKQngH/trStMlF7xSNj8GUkdL/PnnmOkCv3k2owYSQG61FnFV15nTfWoBe7sPu+VZf2ZopKa09g2NUIHVXQ3oJQ0liiDCD6Grwxe1mg7iS7wJWhvnx9Umsimx8Jnd5+l4vXl/GLoKODOtmcVTwgiJc80y8a18jsOVXVSh7NJpjMyivXrGQMEIjWGsdDsbXQPw6Wbqa9wp90W+5Mii0lgMOZ2Z4Mo7vUyywufxOQyX/llcGHaKft3hnmINFG/QHXs1sYUXL3rm5MjeZ4//0Q150eesRkS6DYMHsX+ldjzpHKDEWab1MWDkHT1wwG+wpu7qbYRknSduc1slmeMVTOKuKeia6H+EUPW13FuYOLOnFwH7pW73nQboEG6BgsJtyZyN1yryXKC5YkrqhwZTkIzje302fBexPO5/jbUSHGAjrUjBO5kIrY6Mo8yD17gPvhIfCiGTfwN2T0WPERzhMll5/FaW8ZuBp5ZvNmxG+wZ8yF7UBLmC84Httl/fWTUtu/zAP5FCt8JQMqgsKF8O+TAfgp355x1IK/N+ySWpOYozr1jsopLVzKvg6VqwPSpT2PI3OPkyb49HAsnGMLn3pJqtiPo0+Wrb/HL1IQ8XH7C2d6pwQiHKekVwd0iPWNWXo4OxXJFfN3ddE67LvKjAykTy82RYJgoMOtz49CnHiBgpE26rLJ1LQWjJqPbuRqGKYSbGEu3unWej/rmtt/kkTgWROwpAnLWZ4gEE3VBPlOX1UUyklP5N3cCXpbWymgqY/ykGBldUsxkShRE7/ZMaDGmcKKXgTznhKZ5hGG38h2f5iiXOowwOC+3UpsYrzSj13WTyycN4CR3WmJyRfGbtUcfZ1zNAUanNyOe37DKCqbPQJ6h5AZ3F0HmpkPXJ652/S4pF9SEVBAsaIOGLVu1dPXt0anobPSGB3JbDXCPiTtuB8kl/RxxxbJ1jjkIm8KdZPn/GDnfCl0Tfie4v4oMvHYfLPVuIXeikPbR6hN7LlMP7C0GxdeEsWqODIWiV4d/C5VFOabfJ7NyP6olqfPXjDL3yhguCjIH+n7ODHi2yJxMqStO51MQIL9nW9R+W2E1ic96Bn0YfAMfKYFmdvYHuWWF1MiOZuPwUj1YyQuj9QClL9SnbSz5Ssn1HOc5IOnPoMOAjKtfO+5SiV2jaLFPFzqS9RrS8dL/fW7HCyYqwUvXtYt7vWQoHvnPC8Mg4dzeMdfU4xlsjZOhGApIhjcJpbcz6Ahy+NzoZOVmqRI4ztwNapJv6eFqQz4sS/UpFBf+vyY251hjhnA/cWdAMk8s5guBNuuLcgiwq3zzFLUnN4FwYuYRbQaxIAgsSOGy/PpUouBAkJFj7zCblRtan9Txf/k2JyMyJDFDuSqoe4DjObCewC/f+t7BZqnP4Q7/qI/6HLNrwf0+hB/iglCQYxl7903ru2r3kv0U2TARDPyEVijcgEskSvJ9SRyKdE6VlgFafXnGb3Pzu4+Z/m2URwGu/YWh6SjSMxWcutT5V0AkXocJYvC4hSZ47lhMsCMw5aXnHt8xFMI7EM4e7LS9iRW2tIeWkm2hJfRFlaKPVs8gLIgCsMSAyvWQM6tk7Z/nMNxsht5NmaSadz57idzF95kN7RmQ7yI/jL5sr0FwDGbc10oP/L/cLiZln8z8fS3wJ+nxhZRO2p9ABVxCgdxMMjbbKxTg/gDeaS+jbJU1etiKiBK4J1rVJ5SejHfSjGjnCcMUmx7LJTW5sM0ZPRmIlalqYtUOBjzoup/xxjSgtLCnRvxS+NWBX9mEp3OdjDPhnmBIEkOgBa8INL1Fz5CbvRENyxf2gf1zNQeUgLqWPMPzP3pS9yQqBKgmGh8SuV6arxnwHU4oCKdFV+tu8Xw05qsfVK4xdIp/KFQJSXbUC9u1L3q7RZlS5ZGRBVjsRBy0aVX+BkLDH/2BKzsJe2yvjisRqUZG9oc1XhZz+H43YAbQ8Rb4XsJD8CRJBuj+DwLG6PyUZ+XBh2+FuFqKzTX2pC0Vivkq4egL/1hSPrB0LFDsa0TPN+xiu8jeCX8B+oGumkZWmZ3ETq+6GCYzsgEeHM+9BScR1jLuPSy2K4b7iYgwZFDgABupGznCKx8sDPojx2JXAXPhiTAh0rLx7784dIOV+IesC7PD2QGslH0wAAxheiQ4haieenl7078aO72353djcTxz/Xo0LAROVVvQMDyhRsXGa7aESo25o4iYuqpk06M/u+cEd7FU97VCRO+fQCZ6Wh2yrLrP5pI1+wu8RZzyGfiMh7ih/tXuF+//+WB7/DKlUaOEyS9Z3jnOIL0E1jxAXnQMw//QgvvfWDAAaaiHXSPRim4aTQHA+EUfR31M2W/RQfPndldcT0fTzg8S0LNI6Sh1hCkAeYSDsfCEI2aRqzEBIZO+YjKLfQp5ZfsJA840/hx+DuDkZtyQcAK8dlIFj3SkW8yky+RIyKGJtkVsoDjwVNlpjryJ/1UMwzlCQl/7IApeRqMQGMaH1aWy06+Al9b4xRP4J9Pd/OOacV3h0axv/D1L+3RYb/7sIbO1MwAAAAAA==",y3="data:image/webp;base64,UklGRvoEAABXRUJQVlA4WAoAAAAQAAAANwAANwAAQUxQSH0BAAABgFxbe9rol+VdmNdDJaSHpIHhXoJdDBQQaIRqGGbexrK+hSGJvikgIhi4baRoOrPMdL0vyDooX0TyreFo9gdr8TcbDVt5EfGVpGOjUO58fIM1uBmf57YMaJFG9xGANSa0AGBDYyyAx25DRG+c6km9+wpEI1wDawzw2q2Lt1miJ3L8BAQWG8EGwNOxiLdRsfxFMrR54CIvegM7mCVCWwVmB2tVS/MLAbZGgK+m6HX2DQMHMPhOV092YuZId1IaUzozj8yVzjNaJdOuEcAZAlyLTtghVnCIFQ5jqrzKWxi6lDB8q3gq8rvxNJdJXdGiVPXTWrdi7WdVKV96MHAMg574KvMe+a6994yS08h3752KTBG4lwBTKd7DuheL+2I7Moa2OzAMMeiMWTJeImRIiOUfK/kPNFia8QQ08IrwGuKdN9755t0n3v3lvRe894n2HhLfX957T/u+8L5ntO8n7XvN4wc0PkLjPzS+ReN3ND5J4680vszi5//jf4D2/yEAVlA4IFYDAABwEACdASo4ADgAPmkskUWkIqGYDAZ8QAaEs4BmNP/7Jcn0fQGFAWJP4XQyurvR1Bv1f3xT9ay2889OSvnZfnTMRg9SrMhf9f2QbCU3ufuqO/dsjQit6mbzH/sRL0wq20aSVks8AkqaQovdu/y+MmHN6EZA6HZFbsnlwxCxoH5ZtSJSvko8YDiaGZhQAAD+6ntuewKilFSd+7fBk4L2mVm/6Z3lWgAkm6KT8lRI1cx24d2Ur0kx2wwc1PhTbD8jnWUQRJboEQ5h9GOGtb9+lD6lzrl3XiLVAGp9guHK5w0wQY8QO4moBdhRqIBsfV3yXNUUkHXsXSnULbnAeBzeLXzRvXEzFpogyd6PLQIczeqDyVMNDLsbuJXdpRPXfh6fd+hUnexGmSbVCci4dzmP1FSp/wDvD+fD0Hm2bb+YBIXbhk+78HJbwss25hCU5Q87HJeWJJbdh/7dKuP0eLzW91YxsgU3e0Vwm6P4Tre0aon65gaA/r7yWc5jprquyOLEJwHZxB6laPNVu1EX2v0OB55oExRJslobd31hEg8iJnnDWN28n828auG/Ly72e6wccVmR/ziNNP3lgpqI0oYgitGHOembC29z9eJajBtaKPorIvXaAxlZO7CIuRTsHuUGVKnWXbVpa9bsgAa5SFs8KjRqkUei9DwveFrV28+iOD01aWarKM0VdZD+0n0lc3JJxAGfPUO6cgqVrhFR6vZpmKrytYWXm4gEIw51HjtYNIgk4G/NER4qJYuf/lDcSd4dd4BOfwcP50TsLGuz7JYz9P6ZDNBrbMVLeQlvccFVgeZMmg4Wd2XlpJ0qDhS87GbR0/g28nIxCbug7VTyuKld4uOHDqxLxW3jvR8RIB/VPfAIipxhA76AXdYkPWuu8JTtq6x5MHf9Le/EYryv/uEkxTfgy5CEzs8aHAZopSnA+oiReI8z2d5RCVDXhyOfLcKAcyNHn43sQk4/whT4enlqa4mCFVWnHdrDmp4Vku01uILzUUi7bmH4JmVCTd/M26BkeiVW/EGh0VIZmgD8n2h7d4RcmeIK/2bntYJ2EkR86KyeH7dIBTewY1CyAmxUAhyZAALAu8TOB7aA0Q9TIBZiPxLgMtWWtv8IDsgWsDo9/N29CaRyXrgAAA==",p3={new:"🌑","waxing-crescent":"🌒","first-quarter":"🌓","waxing-gibbous":"🌔",full:"🌕","waning-gibbous":"🌖","last-quarter":"🌗","waning-crescent":"🌘"},xi=O.memo(function({phase:o,angle:i,style:s,size:h=16,south:d=!1}){if(s==="emoji")return c.jsx("span",{"aria-hidden":!0,style:{fontSize:h*.9,lineHeight:1},children:p3[o]});const g=s==="realistic"?48:46,m=(i%360+360)%360,p=m<180,y=Math.abs(Math.cos(m*Math.PI/180))*g,b=m<90||m>270,j=`M50 ${50-g}A${g} ${g} 0 0 1 50 ${50+g}A${y} ${g} 0 0 ${b?0:1} 50 ${50-g}Z`,A=d?{transform:"rotate(180deg)"}:void 0,k=p?void 0:"matrix(-1 0 0 1 100 0)";if(s!=="realistic")return c.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:A,children:[c.jsx("circle",{cx:"50",cy:"50",r:g,fill:"none",stroke:"var(--moon-rim)",strokeWidth:5}),c.jsx("path",{d:j,transform:k,fill:"currentColor"})]});const B=h>=24,L=`moon-${Math.round(m*10)}-${B?"l":"s"}`,w=B?g3:y3;return c.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:A,children:[c.jsxs("defs",{children:[c.jsx("clipPath",{id:`${L}-disc`,children:c.jsx("circle",{cx:"50",cy:"50",r:g})}),B&&c.jsx("filter",{id:`${L}-soft`,x:"-20%",y:"-20%",width:"140%",height:"140%",children:c.jsx("feGaussianBlur",{stdDeviation:b?1.1:2.4})}),c.jsx("mask",{id:`${L}-lit`,children:c.jsx("path",{d:j,transform:k,fill:"#fff",stroke:"#fff",strokeWidth:B?1:3,filter:B?`url(#${L}-soft)`:void 0})})]}),c.jsx("circle",{cx:"50",cy:"50",r:g,fill:"#10151f"}),c.jsxs("g",{clipPath:`url(#${L}-disc)`,children:[c.jsx("image",{href:w,width:"100",height:"100",opacity:B?.2:.3}),c.jsx("image",{href:w,width:"100",height:"100",mask:`url(#${L}-lit)`})]}),c.jsx("circle",{cx:"50",cy:"50",r:g,fill:"none",stroke:"var(--moon-rim)",strokeWidth:B?.8:3})]})}),v3=(r,o)=>({fontWeight:su[r.fontWeight],color:fu(r.textColor,o)||void 0});function b3({day:r,calendar:o,settings:i,first:s}){const h=i[`${o}Settings`],d=Sc(r,o,i),g=du(r,o,h.language),m=o==="panchang"&&!d&&!s?Di(r.panchang.tithi.paksha,h.language):g;return c.jsxs("div",{className:`other-date ${o} ${d?"opens":""}`,style:{color:fu(h.textColor,i.theme)||void 0},children:[c.jsx("span",{className:`other-day ${h.language}`,style:{fontWeight:su[h.fontWeight]},children:jl(r,o,h.language)}),c.jsx("span",{className:`other-word ${h.language}`,children:m})]})}const j3=O.memo(function({day:o,settings:i,isSelected:s,first:h,tabIndex:d,onSelect:g}){const{primaryCalendar:m,userLocation:p}=i,y=i.enabledCalendars,b=i[`${m}Settings`],j=xc(o.date,p),A=y.includes("hijri")?Mc(o,i):null,k=xn(o,y,i),{sunrise:B,sunset:L}=i3(o,i),w=fu(_7(o.dayOfWeek,i.weekdayColors),i.theme),z=o.events.some(G=>G.holiday),Y=o.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});return c.jsxs("button",{type:"button",onClick:()=>g(o),tabIndex:d,"data-day":o.date.getTime(),"aria-label":[Y,...o.events.filter(G=>G.holiday).map(G=>G.title),...k.map(G=>G.name)].join(", "),"aria-current":o.isToday?"date":void 0,"aria-pressed":s,className:`day-cell ${o.isToday?"today":""} ${s?"selected":""} ${o.isCurrentMonth?"":"other-month"}`,style:w&&i.weekdayColorMode==="grid"?{background:`color-mix(in srgb, ${w} 16%, var(--bg-surface))`}:void 0,children:[c.jsxs("span",{className:"day-top",children:[c.jsx("span",{className:`day-main ${b.language}`,style:{...v3(b,i.theme),fontSize:Math.min(b.fontSize,64),...w&&i.weekdayColorMode==="text"?{color:w}:null,...z?{color:"var(--holiday)"}:null},children:jl(o,m,b.language)}),m==="panchang"&&c.jsx("span",{className:"day-half",children:Di(o.panchang.tithi.paksha,b.language)}),c.jsx("span",{className:"day-moon",title:`${j.name}, ${j.illumination}% lit at sunset`,children:c.jsx(xi,{phase:j.phase,angle:j.angle,style:i.moonIconStyle,size:18,south:p.latitude<0})})]}),c.jsxs("span",{className:"day-notes",children:[k.map(G=>c.jsx("span",{className:`key-day ${G.calendar}`,children:G.name},G.name)),A&&c.jsx("span",{className:`sighting ${A.band}`,title:ru[A.band].long,children:ru[A.band].short}),o.events.slice(0,2).map(G=>c.jsxs("span",{className:`event-badge ${G.holiday?"holiday":""}`,style:{borderLeftColor:G.color||"var(--gold-primary)"},children:[G.emoji&&c.jsx("span",{children:G.emoji}),G.imageUrl&&c.jsx("img",{src:G.imageUrl,alt:"",className:"w-3 h-3 rounded-full object-cover"}),c.jsx("span",{className:"truncate",children:G.title})]},G.id)),o.events.length>2&&c.jsxs("span",{className:"more",children:["+",o.events.length-2," more"]})]}),c.jsxs("span",{className:"day-others",children:[y.filter(G=>G!==m).map(G=>c.jsx(b3,{day:o,calendar:G,settings:i,first:h},G)),i.showSunTimes&&c.jsxs("span",{className:"day-sun",title:"Sunrise and sunset",children:[c.jsxs("span",{children:["↑",Oa(B,p,!0)]}),c.jsxs("span",{children:["↓",Oa(L,p,!0)]})]})]})]})});function M3({pictureHeader:r}){if(!r.enabled||!r.imageData)return null;const o=e8[r.height],i=t8[r.borderRadius],s={width:"100%",height:o,objectFit:r.fit,objectPosition:r.position,borderRadius:r.borderRadius!=="none"?`${i} ${i} 0 0`:void 0},h={position:"relative",overflow:"hidden"},d={textAlign:"center",padding:"0.5rem 1rem",fontSize:"0.875rem",fontWeight:500},g={...d,position:"absolute",bottom:0,left:0,right:0,backgroundColor:"rgba(0, 0, 0, 0.6)",color:"white"},m={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"},p={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"};return c.jsxs("div",{style:h,children:[r.showCaption&&r.caption&&r.captionPosition==="above"&&c.jsx("div",{style:p,children:r.caption}),c.jsxs("div",{style:{position:"relative"},children:[c.jsx("img",{src:r.imageData,alt:r.caption||"Calendar header",style:s}),r.showCaption&&r.caption&&r.captionPosition==="overlay"&&c.jsx("div",{style:g,children:r.caption})]}),r.showCaption&&r.caption&&r.captionPosition==="below"&&c.jsx("div",{style:m,children:r.caption})]})}function Y7(){const[r,o]=O.useState(()=>new Date);return O.useEffect(()=>{const i=()=>o(h=>ea(h)===ea(new Date)?h:new Date),s=setInterval(i,3e4);return document.addEventListener("visibilitychange",i),()=>{clearInterval(s),document.removeEventListener("visibilitychange",i)}},[]),r}function q7(){const{settings:r,setMain:o}=de(),{events:i}=It(),s=Y7(),[h,d]=O.useState(s),[g,m]=O.useState(1),{primaryCalendar:p,firstDayOfWeek:y,hijriAdjustment:b,hijriRule:j,monthSystem:A,panchangAdjustment:k,userLocation:B}=r,L=O.useMemo(()=>({hijriAdjustment:b,hijriRule:j,monthSystem:A,panchangAdjustment:k,userLocation:B}),[b,j,A,k,B]),w=O.useMemo(()=>l3(h,p,y,i,L),[h,p,y,i,L,s]),z=O.useCallback(S=>{m(S),d(q=>t3(q,p,S,L))},[p,L]),Y=O.useCallback(S=>{d(q=>(m(S<q?-1:1),S))},[]),G=ea(s)>=ea(w.first)&&ea(s)<=ea(w.last),aa=O.useCallback(S=>{G&&d(new Date),o(S)},[G,o]);return{...w,basis:L,today:s,hasToday:G,direction:g,go:z,jump:Y,lead:aa,anchor:h}}function S3({onDaySelect:r,selectedDate:o,onCalendars:i}){const{settings:s}=de(),h=q7(),{days:d,basis:g,first:m,last:p,go:y,jump:b}=h,j=O.useRef(null),A=O.useRef(null),k=s.layout==="vertical",B=d.length/7,L=O.useCallback(S=>{r(S.date),S.isCurrentMonth||b(S.date)},[r,b]);O.useEffect(()=>{A.current!==null&&(j.current?.querySelector(`[data-day="${A.current}"]`)?.focus(),A.current=null)},[d]);const w=S=>{const q=Number(S.target.dataset.day);if(!q)return;const I=k?{ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}:{ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};if(S.key==="PageUp"||S.key==="PageDown"){S.preventDefault(),y(S.key==="PageUp"?-1:1);return}const W=I[S.key];if(!W)return;S.preventDefault();const J=pa(new Date(q),W),la=j.current?.querySelector(`[data-day="${J.getTime()}"]:not(.other-month)`);la?la.focus():(A.current=J.getTime(),b(J))},z=o?ea(o):null,Y=d.filter(S=>S.isCurrentMonth),G=(Y.find(S=>ea(S.date)===z)??Y.find(S=>S.isToday)??Y[0]).date,aa=k?Array.from({length:d.length},(S,q)=>d[q%B*7+Math.floor(q/B)]):d;return c.jsxs("div",{className:"calendar-container","data-export-name":A3(m,p),children:[c.jsx(M3,{pictureHeader:s.pictureHeader}),c.jsx(o3,{settings:s,basis:g,span:{first:m,last:p},hasToday:h.hasToday,onGo:y,onJump:b,onToday:()=>{const S=new Date;r(S),b(S)},onLead:h.lead,onCalendars:i}),c.jsxs("div",{className:`month-well ${k?"flex gap-1":""}`,children:[c.jsx(h3,{firstDayOfWeek:s.firstDayOfWeek,vertical:k,weekdayHeader:s.weekdayHeader,language:s.enabledCalendars.length===1?s[`${s.primaryCalendar}Settings`].language:"english"}),c.jsx("div",{ref:j,onKeyDown:w,className:`day-grid ${s.cellShape} ${h.direction>0?"from-right":"from-left"}`,style:{gridTemplateColumns:`repeat(${k?B:7}, minmax(0, 1fr))`},children:aa.map(S=>c.jsx(j3,{day:S,settings:s,first:S===d[0],isSelected:ea(S.date)===z,tabIndex:S.date===G?0:-1,onSelect:L},se(S.date)))},m.getTime())]})]})}function A3(r,o){return r.getDate()===1&&o.getMonth()===r.getMonth()?se(r).slice(0,7):`${se(r)}-to-${se(o)}`}const x3={gregorian:"Always at midnight.",hijri:"The Islamic day starts at sunset, so this time follows the sun.",panchang:"The Hindu date follows the moon. Every hour the moon moves a little further from the sun in the sky. Each time the gap grows by one thirtieth of a circle, a new date starts. That takes 19 to 26 hours, so the time is different every day."};function V7({day:r,settings:o,basis:i,calendars:s}){const h=i.userLocation,d=s.includes(o.primaryCalendar)?o.primaryCalendar:s[0],g=z=>nu(pa(r.date,z),h),m=z=>qe(pa(r.date,z),h).sunset??g(z+1),p=z=>qe(pa(r.date,z),h).sunrise??g(z),[y,b]=d==="hijri"?[m(-1),m(0)]:d==="panchang"?[p(0),p(1)]:[g(0),g(1)],j=z=>Math.min(100,Math.max(0,(z-y)/(b-y)*100)),A=(z,Y)=>Mn(Y,Ni(o[`${z}Settings`].language)),k=z=>new Date(z+vl(h,z)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",weekday:"short",day:"numeric",month:"short"}),B=[d,...s.filter(z=>z!==d)].map(z=>{const Y=z==="panchang"?G7(y,b+1).map(W=>({from:W.from,to:W.to,number:A(z,W.number)})):[-1,0,1,2].map(W=>z==="hijri"?{from:m(W-1),to:m(W),number:A(z,nt(pa(r.date,W),i).day)}:{from:g(W),to:g(W+1),number:A(z,pa(r.date,W).getDate())}),G=Y.filter(W=>W.to>y+6e4&&W.from<b-6e4),aa=G.slice(1).map(W=>W.from),S=G[G.length-1],q=aa[0]??S.to,I=Y.find(W=>Math.abs(W.from-q)<6e4);return{calendar:z,pieces:G,turns:aa,next:q,was:G[0].number,will:I?.number}}),L=B.flatMap(z=>z.turns.map(Y=>({ms:Y,calendar:z.calendar}))).sort((z,Y)=>z.ms-Y.ms),w=d==="hijri"?["Sunset","Next sunset"]:d==="panchang"?["Sunrise","Next sunrise"]:["Midnight","Midnight"];return c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"When does the date change?"}),c.jsxs("p",{className:"quiet",children:["The bars show one ",at[d]," day. Each line marks the moment another calendar moves to its next date."]}),c.jsxs("div",{className:"turns",children:[c.jsxs("div",{className:"turns-scale",children:[c.jsxs("span",{children:[w[0],c.jsx("b",{children:Oa(y,h)}),c.jsx("small",{children:k(y)})]}),c.jsxs("span",{children:[w[1],c.jsx("b",{children:Oa(b,h)}),c.jsx("small",{children:k(b)})]})]}),c.jsxs("div",{className:"turns-stage",style:{paddingTop:L.length*28+4},children:[B.map(z=>{const{language:Y}=o[`${z.calendar}Settings`];return c.jsxs(O.Fragment,{children:[c.jsx("span",{className:`turn-name ${z.calendar}`,children:at[z.calendar]}),c.jsx("div",{className:`turn-bar ${z.calendar}`,children:z.pieces.map((G,aa)=>c.jsx("span",{className:aa%2?"next":"",style:{left:`${j(G.from)}%`,width:`${j(G.to)-j(G.from)}%`},children:j(G.to)-j(G.from)>7&&c.jsx("b",{className:Y,children:G.number})},G.from))})]},z.calendar)}),L.map(({ms:z,calendar:Y},G)=>{const aa=j(z);return c.jsx("div",{className:`turn-line ${Y}`,style:{left:`${aa}%`,top:G*28},children:c.jsx("b",{style:{transform:`translateX(-${aa<18?8:aa>82?92:50}%)`},children:Oa(z,h)})},`${Y}${z}`)})]}),c.jsx("ul",{className:"turn-list",children:B.map(z=>{const{language:Y}=o[`${z.calendar}Settings`];return c.jsxs("li",{className:z.calendar,children:[c.jsxs("p",{children:[c.jsx("b",{children:at[z.calendar]})," ",c.jsxs("span",{className:Y,children:[du(r,z.calendar,Y),z.calendar==="panchang"&&` ${Di(r.panchang.tithi.paksha,Y)}`]})]}),c.jsxs("p",{className:"turn-when",children:[c.jsx("span",{className:Y,children:z.was}),z.will&&c.jsxs(c.Fragment,{children:[" → ",c.jsx("span",{className:Y,children:z.will})]})," at ",Oa(z.next,h),", ",k(z.next)]}),z.turns[1]!==void 0&&c.jsxs("p",{className:"turn-when",children:["and again at ",Oa(z.turns[1],h),", ",k(z.turns[1])]}),c.jsx("small",{children:x3[z.calendar]})]},z.calendar)})})]})]})}const dl=[[-18,12,19,38],[-12,24,36,76],[-7,53,67,120],[-3,137,99,131],[0,216,138,99],[4,232,184,125],[10,137,182,215],[35,88,150,206]];function r7(r){const o=dl.findIndex(d=>d[0]>=r);if(o===0)return`rgb(${dl[0].slice(1).join(",")})`;if(o<0)return`rgb(${dl[dl.length-1].slice(1).join(",")})`;const i=dl[o-1],s=dl[o],h=(r-i[0])/(s[0]-i[0]);return`rgb(${[1,2,3].map(d=>Math.round(i[d]+(s[d]-i[d])*h)).join(",")})`}const eu={day:{name:"Daylight",looks:"Full, clear light",scene:["#5694ce","#c1def0"],land:"#447153",stars:0,sun:11},golden:{name:"Golden hour",looks:"Low sun, long shadows",scene:["#84afd0","#f7cd8e"],land:"#695a37",stars:0,sun:27},civil:{name:"Civil twilight",looks:"Sun is down, still easy to see",scene:["#5265a0","#e59970"],land:"#34344e",stars:1,sun:null},nautical:{name:"Nautical twilight",looks:"Only outlines are left",scene:["#223063","#86648c"],land:"#161b33",stars:4,sun:null},astronomical:{name:"Astronomical twilight",looks:"A last trace of glow",scene:["#121c3c","#2e3a6a"],land:"#0c1124",stars:6,sun:null},night:{name:"Night",looks:"Fully dark, all stars out",scene:["#080d1c","#131b35"],land:"#05080e",stars:8,sun:null}},N3=r=>r>=6?"day":r>=-.833?"golden":r>=-6?"civil":r>=-12?"nautical":r>=-18?"astronomical":"night",Qe=360,Wt=190,u7=22,s7=24,fl=36e5;function T3({sun:r,place:o,isToday:i}){const s=O.useId().replace(/:/g,""),[h]=O.useState(()=>Date.now()),[d,g]=O.useState(null),m=r.start+24*fl,p=d??(i&&h>=r.start&&h<m?h:r.noon),{path:y,stops:b,ground:j,y:A}=O.useMemo(()=>{const S=Array.from({length:97},(sa,ra)=>{const oa=r.start+ra*fl/4;return{t:oa,alt:J2(oa,o)}}),q=sa=>Math.sin(sa*Math.PI/180),I=Math.max(...S.map(sa=>q(sa.alt)),.12),W=Math.min(...S.map(sa=>q(sa.alt)),-.12),J=sa=>u7+(I-q(sa))/(I-W)*(Wt-u7-s7-12),la=sa=>(sa-r.start)/(24*fl)*Qe;return{y:J,ground:J(0),path:S.map((sa,ra)=>`${ra?"L":"M"}${la(sa.t).toFixed(1)} ${J(sa.alt).toFixed(1)}`).join(""),stops:S.filter((sa,ra)=>ra%2===0).map(sa=>({at:(sa.t-r.start)/(24*fl),color:r7(sa.alt)}))}},[r,o]),k=S=>(S-r.start)/(24*fl)*Qe,B=J2(p,o),L=N3(B),w=S=>{const q=S.currentTarget.getBoundingClientRect();g(r.start+Math.min(.9999,Math.max(0,(S.clientX-q.left)/q.width))*24*fl)},z=[["↑",r.sunrise],["↓",r.sunset]].filter(S=>S[1]!==null),Y=(S,q)=>S===null||q===null?"—":`${Oa(S,o,!0)} – ${Oa(q,o,!0)}`,G={night:`until ${Oa(r.astronomical[0],o,!0)}`,astronomical:Y(r.astronomical[0],r.nautical[0]),nautical:Y(r.nautical[0],r.civil[0]),civil:Y(r.civil[0],r.sunrise),golden:Y(r.sunrise,r.golden[0]),day:`from ${Oa(r.golden[0],o,!0)}`},aa={night:`from ${Oa(r.astronomical[1],o,!0)}`,astronomical:Y(r.nautical[1],r.astronomical[1]),nautical:Y(r.civil[1],r.nautical[1]),civil:Y(r.sunset,r.civil[1]),golden:Y(r.golden[1],r.sunset),day:`until ${Oa(r.golden[1],o,!0)}`};return c.jsxs(c.Fragment,{children:[c.jsxs("p",{className:"sun-now","aria-live":"polite",children:[c.jsx("i",{style:{background:r7(B)}}),c.jsxs("span",{children:[c.jsx("b",{children:Oa(p,o)})," ",eu[L].name]}),c.jsxs("small",{children:["Sun ",Math.abs(B).toFixed(0),"° ",B>=0?"up":"below horizon"]})]}),c.jsxs("svg",{className:"sun-chart",viewBox:`0 0 ${Qe} ${Wt}`,role:"img","aria-label":`The sun from midnight to midnight. Sunrise ${Oa(r.sunrise,o)}, sunset ${Oa(r.sunset,o)}.`,onPointerDown:S=>{S.currentTarget.setPointerCapture(S.pointerId),w(S)},onPointerMove:S=>S.buttons>0&&w(S),children:[c.jsxs("defs",{children:[c.jsx("linearGradient",{id:`${s}s`,children:b.map(S=>c.jsx("stop",{offset:S.at,stopColor:S.color},S.at))}),c.jsxs("radialGradient",{id:`${s}g`,children:[c.jsx("stop",{offset:"0",stopColor:"#f9d791",stopOpacity:"0.75"}),c.jsx("stop",{offset:"1",stopColor:"#f2b053",stopOpacity:"0"})]}),c.jsx("clipPath",{id:`${s}a`,children:c.jsx("rect",{width:Qe,height:j})}),c.jsx("clipPath",{id:`${s}b`,children:c.jsx("rect",{y:j,width:Qe,height:Wt-j})})]}),c.jsx("rect",{width:Qe,height:Wt,fill:`url(#${s}s)`}),c.jsx("path",{d:`M0 ${j}C50 ${j-9} 90 ${j-2} 140 ${j-6}S230 ${j-11} 280 ${j-4}S340 ${j-8} ${Qe} ${j-3}V${Wt}H0Z`,fill:"#0c1320",opacity:"0.42"}),c.jsx("rect",{y:j,width:Qe,height:Wt-j,fill:"#0c1320",opacity:"0.5"}),c.jsx("path",{d:y,clipPath:`url(#${s}b)`,fill:"none",stroke:"#fff",strokeOpacity:"0.45",strokeWidth:"1.5",strokeDasharray:"3 4"}),c.jsx("path",{d:y,clipPath:`url(#${s}a)`,fill:"none",stroke:"#fff",strokeOpacity:"0.95",strokeWidth:"2.2"}),c.jsx("line",{x2:Qe,y1:j,y2:j,stroke:"#fff",strokeOpacity:"0.5"}),z.map(([S,q])=>c.jsxs("g",{children:[c.jsx("circle",{cx:k(q),cy:j,r:"3.4",fill:"#fff"}),c.jsxs("text",{x:k(q),y:j+15,textAnchor:"middle",className:"sun-mark",children:[S," ",Oa(q,o)]})]},S)),c.jsx("line",{x1:k(p),x2:k(p),y1:0,y2:Wt-s7+6,stroke:"#fff",strokeOpacity:"0.55"}),B>-1&&c.jsx("circle",{cx:k(p),cy:A(B),r:"26",fill:`url(#${s}g)`}),c.jsx("circle",{cx:k(p),cy:A(B),r:"8",fill:B>-1?"#fae1a6":"none",stroke:B>-1?"#fff":"#fae1a6",strokeWidth:"1.6",strokeDasharray:B>-1?void 0:"3 2.4"}),["12 AM","6 AM","12 PM","6 PM","12 AM"].map((S,q)=>c.jsx("text",{x:q===0?8:q===4?Qe-8:q*Qe/4,y:Wt-8,textAnchor:q===0?"start":q===4?"end":"middle",className:"sun-hour",children:S},q))]}),c.jsx("p",{className:"quiet sun-hint",children:"Drag across the picture to see any moment of the day."}),c.jsxs("div",{className:"stages",children:[c.jsxs("div",{className:"stages-head",children:[c.jsx("span",{}),c.jsx("b",{children:"Morning"}),c.jsx("b",{children:"Evening"})]}),["day","golden","civil","nautical","astronomical","night"].map(S=>c.jsxs("div",{className:`stage ${S===L?"on":""}`,children:[c.jsx(k3,{stage:S}),c.jsxs("p",{children:[c.jsx("b",{children:eu[S].name}),c.jsx("small",{children:eu[S].looks})]}),c.jsx("span",{children:G[S]}),c.jsx("span",{children:aa[S]})]},S))]})]})}function k3({stage:r}){const{scene:[o,i],land:s,stars:h,sun:d}=eu[r],g=`scene-${r}`;return c.jsxs("svg",{viewBox:"0 0 56 44",className:"scene","aria-hidden":!0,children:[c.jsx("defs",{children:c.jsxs("linearGradient",{id:g,x2:"0",y2:"1",children:[c.jsx("stop",{stopColor:o}),c.jsx("stop",{offset:"0.85",stopColor:i})]})}),c.jsx("rect",{width:"56",height:"44",fill:`url(#${g})`}),[[9,7],[31,5],[46,12],[20,14],[39,19],[5,20],[27,23],[50,25]].slice(0,h).map(([m,p])=>c.jsx("circle",{cx:m,cy:p,r:"0.9",fill:"#fff"},m)),d!==null&&c.jsx("circle",{cx:"38",cy:d,r:"5",fill:"#fcf1d1"}),c.jsx("path",{d:"M0 35Q14 29 28 34T56 32V44H0Z",fill:s}),c.jsx("path",{d:"M12 36V27M12 28c-5 0-5-7 0-8 5 1 5 8 0 8Z",fill:s,stroke:s,strokeWidth:"1.6"})]})}function Ft({label:r,children:o}){return c.jsxs("div",{className:"details-row",children:[c.jsx("span",{children:r}),c.jsx("span",{children:o})]})}function Z7({date:r,onAddEvent:o,onEditEvent:i}){const{settings:s}=de(),{events:h}=It(),d=s.userLocation,g=s.enabledCalendars,m=s.panchangSettings.language==="hindi",p=O.useMemo(()=>Ci(r,h,s),[r,h,s]),y=O.useMemo(()=>{const S=E7(r,d),q=S.sunset??S.start+18*36e5;return{sun:S,moon:Ac(q),rise:vc(S.start,d),nextNew:At(q,0),nextFull:At(q,180),tithi:G7(S.sunrise??q,(S.sunrise??q)+1)[0]}},[r,d]),{sun:b,moon:j}=y,{hijri:A,panchang:k}=p,B=S=>Oa(S,d),L=S=>new Date(S+vl(d,S)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",day:"numeric",month:"short"}),w=S=>m?S.nameHindi:S.name,z=g.includes("hijri")?Mc(p,s):null,Y=xn(p,g,s),G=b.sunrise&&b.sunset?Math.round((b.sunset-b.sunrise)/6e4):null,aa=b.sunrise&&b.sunset?F8(r.getDay(),b.sunrise,b.sunset):null;return c.jsxs("div",{className:"day-details",children:[c.jsxs("header",{children:[c.jsxs("div",{className:"min-w-0 flex-1",children:[c.jsxs("p",{children:[r.toLocaleDateString("en-US",{weekday:"long"}),p.isToday&&c.jsx("span",{className:"today-pill",children:"Today"})]}),c.jsx("h3",{children:r.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}),g.includes("hijri")&&c.jsxs("div",{className:"also hijri",children:[A.day," ",A.monthName," ",A.year," ",!s.englishOnly&&c.jsx("span",{dir:"rtl",className:"arabic",children:A.monthNameArabic})]}),g.includes("panchang")&&c.jsxs("div",{className:"also panchang",children:[k.masa.isAdhik&&"Adhik ",k.masa.name," ",k.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",k.tithi.name,", ",k.samvat," ",!s.englishOnly&&c.jsx("span",{className:"hindi",children:k.masa.nameHindi})]}),Y.length>0&&c.jsx("div",{className:"flex flex-wrap gap-1.5 mt-3",children:Y.map(S=>c.jsx("span",{className:`key-day big ${S.calendar}`,children:S.name},S.name))})]}),c.jsxs("figure",{children:[c.jsx(xi,{phase:j.phase,angle:j.angle,style:s.moonIconStyle,size:72,south:d.latitude<0}),c.jsxs("figcaption",{children:[j.illumination,"% lit"]})]})]}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:"Events"}),c.jsx("button",{onClick:o,className:"add-event",children:"+ Add"})]}),p.events.length===0?c.jsx("p",{className:"quiet",children:"Nothing planned"}):p.events.map(S=>c.jsxs("button",{onClick:()=>i(S),className:`event-row ${S.holiday?"holiday":""}`,style:{borderLeftColor:S.color||"var(--gold-primary)"},children:[S.emoji&&c.jsx("span",{className:"text-lg",children:S.emoji}),S.imageUrl&&c.jsx("img",{src:S.imageUrl,alt:"",className:"w-7 h-7 rounded-full object-cover"}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{className:"block truncate",children:S.title}),(S.holiday||S.recurring!=="none"||S.description)&&c.jsx("small",{className:"block truncate",children:[S.holiday&&"Holiday",S.recurring!=="none"&&`Repeats ${S.recurring}`,S.description].filter(Boolean).join(" · ")})]})]},S.id))]}),c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"Rise and set"}),c.jsxs("div",{className:"tiles mt-2",children:[c.jsxs("span",{children:[c.jsx("small",{children:"Sunrise"}),B(b.sunrise)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Sunset"}),B(b.sunset)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Moonrise"}),B(y.rise.rise)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Moonset"}),B(y.rise.set)]})]})]}),g.length>1&&c.jsx(V7,{day:p,settings:s,basis:s,calendars:g}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:j.name}),c.jsx("span",{className:"quiet",children:j.waxing?"Growing":"Shrinking"})]}),z&&c.jsxs("div",{className:`sighting-box ${z.band}`,children:[c.jsx("strong",{children:ru[z.band].long}),z.band!=="none"&&c.jsxs("span",{children:["Best at ",B(z.bestTime),", ",z.altitude.toFixed(1),"° up at sunset, ",Math.round(z.ageHours)," hours old."]}),c.jsxs("span",{children:["Calculated for ",d.name,". The local announcement decides the month."]})]}),c.jsxs("div",{className:"tiles",children:[c.jsxs("span",{children:[c.jsx("small",{children:"Next full moon"}),L(y.nextFull),c.jsx("em",{children:B(y.nextFull)})]}),c.jsxs("span",{children:[c.jsx("small",{children:"Next new moon"}),L(y.nextNew),c.jsx("em",{children:B(y.nextNew)})]})]})]}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsxs("h4",{children:["Sun in ",d.name]}),G!==null&&c.jsxs("span",{className:"quiet",children:[Math.floor(G/60)," h ",G%60," min of daylight"]})]}),c.jsx(T3,{sun:b,place:d,isToday:p.isToday},b.start)]}),g.includes("panchang")&&c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"Panchang at sunrise"}),c.jsx(Ft,{label:"Tithi",children:w(k.tithi)}),s.panchangAdjustment===0&&c.jsxs(Ft,{label:"Tithi ends",children:[L(y.tithi.to),", ",B(y.tithi.to)]}),k.skipped&&c.jsx(Ft,{label:"Skipped today",children:w(k.skipped)}),c.jsx(Ft,{label:"Nakshatra",children:w(k.nakshatra)}),c.jsx(Ft,{label:"Yoga",children:w(k.yoga)}),c.jsx(Ft,{label:"Karana",children:w(k.karana)}),aa&&c.jsxs(Ft,{label:"Rahu Kaal",children:[B(aa[0])," – ",B(aa[1])]}),c.jsxs(Ft,{label:"Samvat",children:["Vikram ",k.samvat,", Shaka ",k.samvat-135]})]})]})}var uc=function(r,o){return uc=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(i,s){i.__proto__=s}||function(i,s){for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(i[h]=s[h])},uc(r,o)};function C3(r,o){if(typeof o!="function"&&o!==null)throw new TypeError("Class extends value "+String(o)+" is not a constructor or null");uc(r,o);function i(){this.constructor=r}r.prototype=o===null?Object.create(o):(i.prototype=o.prototype,new i)}var ee=function(){return ee=Object.assign||function(o){for(var i,s=1,h=arguments.length;s<h;s++){i=arguments[s];for(var d in i)Object.prototype.hasOwnProperty.call(i,d)&&(o[d]=i[d])}return o},ee.apply(this,arguments)};var _o,o7;function D3(){if(o7)return _o;o7=1;var r=!1,o,i,s,h,d,g,m,p,y,b,j,A,k,B,L;function w(){if(!r){r=!0;var Y=navigator.userAgent,G=/(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:Opera(?:.+Version.|.)(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(Y),aa=/(Mac OS X)|(Windows)|(Linux)/.exec(Y);if(A=/\b(iPhone|iP[ao]d)/.exec(Y),k=/\b(iP[ao]d)/.exec(Y),b=/Android/i.exec(Y),B=/FBAN\/\w+;/i.exec(Y),L=/Mobile/i.exec(Y),j=!!/Win64/.exec(Y),G){o=G[1]?parseFloat(G[1]):G[5]?parseFloat(G[5]):NaN,o&&document&&document.documentMode&&(o=document.documentMode);var S=/(?:Trident\/(\d+.\d+))/.exec(Y);g=S?parseFloat(S[1])+4:o,i=G[2]?parseFloat(G[2]):NaN,s=G[3]?parseFloat(G[3]):NaN,h=G[4]?parseFloat(G[4]):NaN,h?(G=/(?:Chrome\/(\d+\.\d+))/.exec(Y),d=G&&G[1]?parseFloat(G[1]):NaN):d=NaN}else o=i=s=d=h=NaN;if(aa){if(aa[1]){var q=/(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(Y);m=q?parseFloat(q[1].replace("_",".")):!0}else m=!1;p=!!aa[2],y=!!aa[3]}else m=p=y=!1}}var z={ie:function(){return w()||o},ieCompatibilityMode:function(){return w()||g>o},ie64:function(){return z.ie()&&j},firefox:function(){return w()||i},opera:function(){return w()||s},webkit:function(){return w()||h},safari:function(){return z.webkit()},chrome:function(){return w()||d},windows:function(){return w()||p},osx:function(){return w()||m},linux:function(){return w()||y},iphone:function(){return w()||A},mobile:function(){return w()||A||k||b||L},nativeApp:function(){return w()||B},android:function(){return w()||b},ipad:function(){return w()||k}};return _o=z,_o}var Jo,c7;function B3(){if(c7)return Jo;c7=1;var r=!!(typeof window<"u"&&window.document&&window.document.createElement),o={canUseDOM:r,canUseWorkers:typeof Worker<"u",canUseEventListeners:r&&!!(window.addEventListener||window.attachEvent),canUseViewport:r&&!!window.screen,isInWorker:!r};return Jo=o,Jo}var Yo,h7;function K3(){if(h7)return Yo;h7=1;var r=B3(),o;r.canUseDOM&&(o=document.implementation&&document.implementation.hasFeature&&document.implementation.hasFeature("","")!==!0);function i(s,h){if(!r.canUseDOM||h&&!("addEventListener"in document))return!1;var d="on"+s,g=d in document;if(!g){var m=document.createElement("div");m.setAttribute(d,"return;"),g=typeof m[d]=="function"}return!g&&o&&s==="wheel"&&(g=document.implementation.hasFeature("Events.wheel","3.0")),g}return Yo=i,Yo}var qo,d7;function z3(){if(d7)return qo;d7=1;var r=D3(),o=K3(),i=10,s=40,h=800;function d(g){var m=0,p=0,y=0,b=0;return"detail"in g&&(p=g.detail),"wheelDelta"in g&&(p=-g.wheelDelta/120),"wheelDeltaY"in g&&(p=-g.wheelDeltaY/120),"wheelDeltaX"in g&&(m=-g.wheelDeltaX/120),"axis"in g&&g.axis===g.HORIZONTAL_AXIS&&(m=p,p=0),y=m*i,b=p*i,"deltaY"in g&&(b=g.deltaY),"deltaX"in g&&(y=g.deltaX),(y||b)&&g.deltaMode&&(g.deltaMode==1?(y*=s,b*=s):(y*=h,b*=h)),y&&!m&&(m=y<1?-1:1),b&&!p&&(p=b<1?-1:1),{spinX:m,spinY:p,pixelX:y,pixelY:b}}return d.getEventType=function(){return r.firefox()?"DOMMouseScroll":o("wheel")?"wheel":"mousewheel"},qo=d,qo}var Vo,f7;function E3(){return f7||(f7=1,Vo=z3()),Vo}var R3=E3();const w3=T0(R3);function U3(r,o,i,s,h,d){d===void 0&&(d=0);var g=Ml(r,o,d),m=g.width,p=g.height,y=Math.min(m,i),b=Math.min(p,s);return y>b*h?{width:b*h,height:b}:{width:y,height:y/h}}function P3(r){return r.width>r.height?r.width/r.naturalWidth:r.height/r.naturalHeight}function vi(r,o,i,s,h){h===void 0&&(h=0);var d=Ml(o.width,o.height,h),g=d.width,m=d.height;return{x:m7(r.x,g,i.width,s),y:m7(r.y,m,i.height,s)}}function m7(r,o,i,s){var h=o*s/2-i/2;return mu(r,-h,h)}function g7(r,o){return Math.sqrt(Math.pow(r.y-o.y,2)+Math.pow(r.x-o.x,2))}function y7(r,o){return Math.atan2(o.y-r.y,o.x-r.x)*180/Math.PI}function O3(r,o,i,s,h,d,g){d===void 0&&(d=0),g===void 0&&(g=!0);var m=g?G3:H3,p=Ml(o.width,o.height,d),y=Ml(o.naturalWidth,o.naturalHeight,d),b={x:m(100,((p.width-i.width/h)/2-r.x/h)/p.width*100),y:m(100,((p.height-i.height/h)/2-r.y/h)/p.height*100),width:m(100,i.width/p.width*100/h),height:m(100,i.height/p.height*100/h)},j=Math.round(m(y.width,b.width*y.width/100)),A=Math.round(m(y.height,b.height*y.height/100)),k=y.width>=y.height*s,B=k?{width:Math.round(A*s),height:A}:{width:j,height:Math.round(j/s)},L=ee(ee({},B),{x:Math.round(m(y.width-B.width,b.x*y.width/100)),y:Math.round(m(y.height-B.height,b.y*y.height/100))});return{croppedAreaPercentages:b,croppedAreaPixels:L}}function G3(r,o){return Math.min(r,Math.max(0,o))}function H3(r,o){return o}function L3(r,o,i,s,h,d){var g=Ml(o.width,o.height,i),m=mu(s.width/g.width*(100/r.width),h,d),p={x:m*g.width/2-s.width/2-g.width*m*(r.x/100),y:m*g.height/2-s.height/2-g.height*m*(r.y/100)};return{crop:p,zoom:m}}function _3(r,o,i){var s=P3(o);return i.height>i.width?i.height/(r.height*s):i.width/(r.width*s)}function J3(r,o,i,s,h,d){i===void 0&&(i=0);var g=Ml(o.naturalWidth,o.naturalHeight,i),m=mu(_3(r,o,s),h,d),p=s.height>s.width?s.height/r.height:s.width/r.width,y={x:((g.width-r.width)/2-r.x)*p,y:((g.height-r.height)/2-r.y)*p};return{crop:y,zoom:m}}function p7(r,o){return{x:(o.x+r.x)/2,y:(o.y+r.y)/2}}function Y3(r){return r*Math.PI/180}function Ml(r,o,i){var s=Y3(i);return{width:Math.abs(Math.cos(s)*r)+Math.abs(Math.sin(s)*o),height:Math.abs(Math.sin(s)*r)+Math.abs(Math.cos(s)*o)}}function mu(r,o,i){return Math.min(Math.max(r,o),i)}function $r(){for(var r=[],o=0;o<arguments.length;o++)r[o]=arguments[o];return r.filter(function(i){return typeof i=="string"&&i.length>0}).join(" ").trim()}var q3=`.reactEasyCrop_Container {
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
`,V3=1,Z3=3,X3=1,Q3=(function(r){C3(o,r);function o(){var i=r!==null&&r.apply(this,arguments)||this;return i.cropperRef=O.createRef(),i.imageRef=O.createRef(),i.videoRef=O.createRef(),i.containerPosition={x:0,y:0},i.containerRef=null,i.styleRef=null,i.containerRect=null,i.mediaSize={width:0,height:0,naturalWidth:0,naturalHeight:0},i.dragStartPosition={x:0,y:0},i.dragStartCrop={x:0,y:0},i.gestureZoomStart=0,i.gestureRotationStart=0,i.isTouching=!1,i.lastPinchDistance=0,i.lastPinchRotation=0,i.rafDragTimeout=null,i.rafPinchTimeout=null,i.wheelTimer=null,i.currentDoc=typeof document<"u"?document:null,i.currentWindow=typeof window<"u"?window:null,i.resizeObserver=null,i.previousCropSize=null,i.isInitialized=!1,i.state={cropSize:null,hasWheelJustStarted:!1,mediaObjectFit:void 0},i.initResizeObserver=function(){if(!(typeof window.ResizeObserver>"u"||!i.containerRef)){var s=!0;i.resizeObserver=new window.ResizeObserver(function(h){if(s){s=!1;return}i.computeSizes()}),i.resizeObserver.observe(i.containerRef)}},i.preventZoomSafari=function(s){return s.preventDefault()},i.cleanEvents=function(){i.currentDoc&&(i.currentDoc.removeEventListener("mousemove",i.onMouseMove),i.currentDoc.removeEventListener("mouseup",i.onDragStopped),i.currentDoc.removeEventListener("touchmove",i.onTouchMove),i.currentDoc.removeEventListener("touchend",i.onDragStopped),i.currentDoc.removeEventListener("gesturechange",i.onGestureChange),i.currentDoc.removeEventListener("gestureend",i.onGestureEnd),i.currentDoc.removeEventListener("scroll",i.onScroll))},i.clearScrollEvent=function(){i.containerRef&&i.containerRef.removeEventListener("wheel",i.onWheel),i.wheelTimer&&clearTimeout(i.wheelTimer)},i.onMediaLoad=function(){var s=i.computeSizes();s&&(i.previousCropSize=s,i.emitCropData(),i.setInitialCrop(s),i.isInitialized=!0),i.props.onMediaLoaded&&i.props.onMediaLoaded(i.mediaSize)},i.setInitialCrop=function(s){if(i.props.initialCroppedAreaPercentages){var h=L3(i.props.initialCroppedAreaPercentages,i.mediaSize,i.props.rotation,s,i.props.minZoom,i.props.maxZoom),d=h.crop,g=h.zoom;i.props.onCropChange(d),i.props.onZoomChange&&i.props.onZoomChange(g)}else if(i.props.initialCroppedAreaPixels){var m=J3(i.props.initialCroppedAreaPixels,i.mediaSize,i.props.rotation,s,i.props.minZoom,i.props.maxZoom),d=m.crop,g=m.zoom;i.props.onCropChange(d),i.props.onZoomChange&&i.props.onZoomChange(g)}},i.computeSizes=function(){var s,h,d,g,m,p,y=i.imageRef.current||i.videoRef.current;if(y&&i.containerRef){i.containerRect=i.containerRef.getBoundingClientRect(),i.saveContainerPosition();var b=i.containerRect.width/i.containerRect.height,j=((s=i.imageRef.current)===null||s===void 0?void 0:s.naturalWidth)||((h=i.videoRef.current)===null||h===void 0?void 0:h.videoWidth)||0,A=((d=i.imageRef.current)===null||d===void 0?void 0:d.naturalHeight)||((g=i.videoRef.current)===null||g===void 0?void 0:g.videoHeight)||0,k=y.offsetWidth<j||y.offsetHeight<A,B=j/A,L=void 0;if(k)switch(i.state.mediaObjectFit){default:case"contain":L=b>B?{width:i.containerRect.height*B,height:i.containerRect.height}:{width:i.containerRect.width,height:i.containerRect.width/B};break;case"horizontal-cover":L={width:i.containerRect.width,height:i.containerRect.width/B};break;case"vertical-cover":L={width:i.containerRect.height*B,height:i.containerRect.height};break}else L={width:y.offsetWidth,height:y.offsetHeight};i.mediaSize=ee(ee({},L),{naturalWidth:j,naturalHeight:A}),i.props.setMediaSize&&i.props.setMediaSize(i.mediaSize);var w=i.props.cropSize?i.props.cropSize:U3(i.mediaSize.width,i.mediaSize.height,i.containerRect.width,i.containerRect.height,i.props.aspect,i.props.rotation);return(((m=i.state.cropSize)===null||m===void 0?void 0:m.height)!==w.height||((p=i.state.cropSize)===null||p===void 0?void 0:p.width)!==w.width)&&i.props.onCropSizeChange&&i.props.onCropSizeChange(w),i.setState({cropSize:w},i.recomputeCropPosition),i.props.setCropSize&&i.props.setCropSize(w),w}},i.saveContainerPosition=function(){if(i.containerRef){var s=i.containerRef.getBoundingClientRect();i.containerPosition={x:s.left,y:s.top}}},i.onMouseDown=function(s){i.currentDoc&&(s.preventDefault(),i.currentDoc.addEventListener("mousemove",i.onMouseMove),i.currentDoc.addEventListener("mouseup",i.onDragStopped),i.saveContainerPosition(),i.onDragStart(o.getMousePoint(s)))},i.onMouseMove=function(s){return i.onDrag(o.getMousePoint(s))},i.onScroll=function(s){i.currentDoc&&(s.preventDefault(),i.saveContainerPosition())},i.onTouchStart=function(s){i.currentDoc&&(i.isTouching=!0,!(i.props.onTouchRequest&&!i.props.onTouchRequest(s))&&(i.currentDoc.addEventListener("touchmove",i.onTouchMove,{passive:!1}),i.currentDoc.addEventListener("touchend",i.onDragStopped),i.saveContainerPosition(),s.touches.length===2?i.onPinchStart(s):s.touches.length===1&&i.onDragStart(o.getTouchPoint(s.touches[0]))))},i.onTouchMove=function(s){s.preventDefault(),s.touches.length===2?i.onPinchMove(s):s.touches.length===1&&i.onDrag(o.getTouchPoint(s.touches[0]))},i.onGestureStart=function(s){i.currentDoc&&(s.preventDefault(),i.currentDoc.addEventListener("gesturechange",i.onGestureChange),i.currentDoc.addEventListener("gestureend",i.onGestureEnd),i.gestureZoomStart=i.props.zoom,i.gestureRotationStart=i.props.rotation)},i.onGestureChange=function(s){if(s.preventDefault(),!i.isTouching){var h=o.getMousePoint(s),d=i.gestureZoomStart-1+s.scale;if(i.setNewZoom(d,h,{shouldUpdatePosition:!0}),i.props.onRotationChange){var g=i.gestureRotationStart+s.rotation;i.props.onRotationChange(g)}}},i.onGestureEnd=function(s){i.cleanEvents()},i.onDragStart=function(s){var h,d,g=s.x,m=s.y;i.dragStartPosition={x:g,y:m},i.dragStartCrop=ee({},i.props.crop),(d=(h=i.props).onInteractionStart)===null||d===void 0||d.call(h)},i.onDrag=function(s){var h=s.x,d=s.y;i.currentWindow&&(i.rafDragTimeout&&i.currentWindow.cancelAnimationFrame(i.rafDragTimeout),i.rafDragTimeout=i.currentWindow.requestAnimationFrame(function(){if(i.state.cropSize&&!(h===void 0||d===void 0)){var g=h-i.dragStartPosition.x,m=d-i.dragStartPosition.y,p={x:i.dragStartCrop.x+g,y:i.dragStartCrop.y+m},y=i.props.restrictPosition?vi(p,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):p;i.props.onCropChange(y)}}))},i.onDragStopped=function(){var s,h;i.isTouching=!1,i.cleanEvents(),i.emitCropData(),(h=(s=i.props).onInteractionEnd)===null||h===void 0||h.call(s)},i.onWheel=function(s){if(i.currentWindow&&!(i.props.onWheelRequest&&!i.props.onWheelRequest(s))){s.preventDefault();var h=o.getMousePoint(s),d=w3(s).pixelY,g=i.props.zoom-d*i.props.zoomSpeed/200;i.setNewZoom(g,h,{shouldUpdatePosition:!0}),i.state.hasWheelJustStarted||i.setState({hasWheelJustStarted:!0},function(){var m,p;return(p=(m=i.props).onInteractionStart)===null||p===void 0?void 0:p.call(m)}),i.wheelTimer&&clearTimeout(i.wheelTimer),i.wheelTimer=i.currentWindow.setTimeout(function(){return i.setState({hasWheelJustStarted:!1},function(){var m,p;return(p=(m=i.props).onInteractionEnd)===null||p===void 0?void 0:p.call(m)})},250)}},i.getPointOnContainer=function(s,h){var d=s.x,g=s.y;if(!i.containerRect)throw new Error("The Cropper is not mounted");return{x:i.containerRect.width/2-(d-h.x),y:i.containerRect.height/2-(g-h.y)}},i.getPointOnMedia=function(s){var h=s.x,d=s.y,g=i.props,m=g.crop,p=g.zoom;return{x:(h+m.x)/p,y:(d+m.y)/p}},i.setNewZoom=function(s,h,d){var g=d===void 0?{}:d,m=g.shouldUpdatePosition,p=m===void 0?!0:m;if(!(!i.state.cropSize||!i.props.onZoomChange)){var y=mu(s,i.props.minZoom,i.props.maxZoom);if(p){var b=i.getPointOnContainer(h,i.containerPosition),j=i.getPointOnMedia(b),A={x:j.x*y-b.x,y:j.y*y-b.y},k=i.props.restrictPosition?vi(A,i.mediaSize,i.state.cropSize,y,i.props.rotation):A;i.props.onCropChange(k)}i.props.onZoomChange(y)}},i.getCropData=function(){if(!i.state.cropSize)return null;var s=i.props.restrictPosition?vi(i.props.crop,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):i.props.crop;return O3(s,i.mediaSize,i.state.cropSize,i.getAspect(),i.props.zoom,i.props.rotation,i.props.restrictPosition)},i.emitCropData=function(){var s=i.getCropData();if(s){var h=s.croppedAreaPercentages,d=s.croppedAreaPixels;i.props.onCropComplete&&i.props.onCropComplete(h,d),i.props.onCropAreaChange&&i.props.onCropAreaChange(h,d)}},i.emitCropAreaChange=function(){var s=i.getCropData();if(s){var h=s.croppedAreaPercentages,d=s.croppedAreaPixels;i.props.onCropAreaChange&&i.props.onCropAreaChange(h,d)}},i.recomputeCropPosition=function(){var s,h;if(i.state.cropSize){var d=i.props.crop;if(i.isInitialized&&(!((s=i.previousCropSize)===null||s===void 0)&&s.width)&&(!((h=i.previousCropSize)===null||h===void 0)&&h.height)){var g=Math.abs(i.previousCropSize.width-i.state.cropSize.width)>1e-6||Math.abs(i.previousCropSize.height-i.state.cropSize.height)>1e-6;if(g){var m=i.state.cropSize.width/i.previousCropSize.width,p=i.state.cropSize.height/i.previousCropSize.height;d={x:i.props.crop.x*m,y:i.props.crop.y*p}}}var y=i.props.restrictPosition?vi(d,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):d;i.previousCropSize=i.state.cropSize,i.props.onCropChange(y),i.emitCropData()}},i.onKeyDown=function(s){var h,d,g=i.props,m=g.crop,p=g.onCropChange,y=g.keyboardStep,b=g.zoom,j=g.rotation,A=y;if(i.state.cropSize){s.shiftKey&&(A*=.2);var k=ee({},m);switch(s.key){case"ArrowUp":k.y-=A,s.preventDefault();break;case"ArrowDown":k.y+=A,s.preventDefault();break;case"ArrowLeft":k.x-=A,s.preventDefault();break;case"ArrowRight":k.x+=A,s.preventDefault();break;default:return}i.props.restrictPosition&&(k=vi(k,i.mediaSize,i.state.cropSize,b,j)),s.repeat||(d=(h=i.props).onInteractionStart)===null||d===void 0||d.call(h),p(k)}},i.onKeyUp=function(s){var h,d;switch(s.key){case"ArrowUp":case"ArrowDown":case"ArrowLeft":case"ArrowRight":s.preventDefault();break;default:return}i.emitCropData(),(d=(h=i.props).onInteractionEnd)===null||d===void 0||d.call(h)},i}return o.prototype.componentDidMount=function(){!this.currentDoc||!this.currentWindow||(this.containerRef&&(this.containerRef.ownerDocument&&(this.currentDoc=this.containerRef.ownerDocument),this.currentDoc.defaultView&&(this.currentWindow=this.currentDoc.defaultView),this.initResizeObserver(),typeof window.ResizeObserver>"u"&&this.currentWindow.addEventListener("resize",this.computeSizes),this.props.zoomWithScroll&&this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}),this.containerRef.addEventListener("gesturestart",this.onGestureStart)),this.currentDoc.addEventListener("scroll",this.onScroll),this.props.disableAutomaticStylesInjection||(this.styleRef=this.currentDoc.createElement("style"),this.styleRef.setAttribute("type","text/css"),this.props.nonce&&this.styleRef.setAttribute("nonce",this.props.nonce),this.styleRef.innerHTML=q3,this.currentDoc.head.appendChild(this.styleRef)),this.imageRef.current&&this.imageRef.current.complete&&this.onMediaLoad(),this.props.setImageRef&&this.props.setImageRef(this.imageRef),this.props.setVideoRef&&this.props.setVideoRef(this.videoRef),this.props.setCropperRef&&this.props.setCropperRef(this.cropperRef))},o.prototype.componentWillUnmount=function(){var i,s;!this.currentDoc||!this.currentWindow||(typeof window.ResizeObserver>"u"&&this.currentWindow.removeEventListener("resize",this.computeSizes),(i=this.resizeObserver)===null||i===void 0||i.disconnect(),this.containerRef&&this.containerRef.removeEventListener("gesturestart",this.preventZoomSafari),this.styleRef&&((s=this.styleRef.parentNode)===null||s===void 0||s.removeChild(this.styleRef)),this.cleanEvents(),this.props.zoomWithScroll&&this.clearScrollEvent())},o.prototype.componentDidUpdate=function(i){var s,h,d,g,m,p,y,b,j;i.rotation!==this.props.rotation?(this.computeSizes(),this.recomputeCropPosition()):i.aspect!==this.props.aspect?this.computeSizes():i.objectFit!==this.props.objectFit?this.computeSizes():i.zoom!==this.props.zoom?this.recomputeCropPosition():((s=i.cropSize)===null||s===void 0?void 0:s.height)!==((h=this.props.cropSize)===null||h===void 0?void 0:h.height)||((d=i.cropSize)===null||d===void 0?void 0:d.width)!==((g=this.props.cropSize)===null||g===void 0?void 0:g.width)?this.computeSizes():(((m=i.crop)===null||m===void 0?void 0:m.x)!==((p=this.props.crop)===null||p===void 0?void 0:p.x)||((y=i.crop)===null||y===void 0?void 0:y.y)!==((b=this.props.crop)===null||b===void 0?void 0:b.y))&&this.emitCropAreaChange(),i.zoomWithScroll!==this.props.zoomWithScroll&&this.containerRef&&(this.props.zoomWithScroll?this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}):this.clearScrollEvent()),i.video!==this.props.video&&((j=this.videoRef.current)===null||j===void 0||j.load());var A=this.getObjectFit();A!==this.state.mediaObjectFit&&this.setState({mediaObjectFit:A},this.computeSizes)},o.prototype.getAspect=function(){var i=this.props,s=i.cropSize,h=i.aspect;return s?s.width/s.height:h},o.prototype.getObjectFit=function(){var i,s,h,d;if(this.props.objectFit==="cover"){var g=this.imageRef.current||this.videoRef.current;if(g&&this.containerRef){this.containerRect=this.containerRef.getBoundingClientRect();var m=this.containerRect.width/this.containerRect.height,p=((i=this.imageRef.current)===null||i===void 0?void 0:i.naturalWidth)||((s=this.videoRef.current)===null||s===void 0?void 0:s.videoWidth)||0,y=((h=this.imageRef.current)===null||h===void 0?void 0:h.naturalHeight)||((d=this.videoRef.current)===null||d===void 0?void 0:d.videoHeight)||0,b=p/y;return b<m?"horizontal-cover":"vertical-cover"}return"horizontal-cover"}return this.props.objectFit},o.prototype.onPinchStart=function(i){var s=o.getTouchPoint(i.touches[0]),h=o.getTouchPoint(i.touches[1]);this.lastPinchDistance=g7(s,h),this.lastPinchRotation=y7(s,h),this.onDragStart(p7(s,h))},o.prototype.onPinchMove=function(i){var s=this;if(!(!this.currentDoc||!this.currentWindow)){var h=o.getTouchPoint(i.touches[0]),d=o.getTouchPoint(i.touches[1]),g=p7(h,d);this.onDrag(g),this.rafPinchTimeout&&this.currentWindow.cancelAnimationFrame(this.rafPinchTimeout),this.rafPinchTimeout=this.currentWindow.requestAnimationFrame(function(){var m=g7(h,d),p=s.props.zoom*(m/s.lastPinchDistance);s.setNewZoom(p,g,{shouldUpdatePosition:!1}),s.lastPinchDistance=m;var y=y7(h,d),b=s.props.rotation+(y-s.lastPinchRotation);s.props.onRotationChange&&s.props.onRotationChange(b),s.lastPinchRotation=y})}},o.prototype.render=function(){var i=this,s,h=this.props,d=h.image,g=h.video,m=h.mediaProps,p=h.cropperProps,y=h.transform,b=h.crop,j=b.x,A=b.y,k=h.rotation,B=h.zoom,L=h.cropShape,w=h.showGrid,z=h.roundCropAreaPixels,Y=h.style,G=Y.containerStyle,aa=Y.cropAreaStyle,S=Y.mediaStyle,q=h.classes,I=q.containerClassName,W=q.cropAreaClassName,J=q.mediaClassName,la=(s=this.state.mediaObjectFit)!==null&&s!==void 0?s:this.getObjectFit();return O.createElement("div",{onMouseDown:this.onMouseDown,onTouchStart:this.onTouchStart,ref:function(ra){return i.containerRef=ra},"data-testid":"container",style:G,className:$r("reactEasyCrop_Container",I)},d?O.createElement("img",ee({alt:"",className:$r("reactEasyCrop_Image",la==="contain"&&"reactEasyCrop_Contain",la==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",la==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",J)},m,{src:d,ref:this.imageRef,style:ee(ee({},S),{transform:y||"translate(".concat(j,"px, ").concat(A,"px) rotate(").concat(k,"deg) scale(").concat(B,")")}),onLoad:this.onMediaLoad})):g&&O.createElement("video",ee({autoPlay:!0,playsInline:!0,loop:!0,muted:!0,className:$r("reactEasyCrop_Video",la==="contain"&&"reactEasyCrop_Contain",la==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",la==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",J)},m,{ref:this.videoRef,onLoadedMetadata:this.onMediaLoad,style:ee(ee({},S),{transform:y||"translate(".concat(j,"px, ").concat(A,"px) rotate(").concat(k,"deg) scale(").concat(B,")")}),controls:!1}),(Array.isArray(g)?g:[{src:g}]).map(function(sa){return O.createElement("source",ee({key:sa.src},sa))})),this.state.cropSize&&O.createElement("div",ee({ref:this.cropperRef,style:ee(ee({},aa),{width:z?Math.round(this.state.cropSize.width):this.state.cropSize.width,height:z?Math.round(this.state.cropSize.height):this.state.cropSize.height}),tabIndex:0,onKeyDown:this.onKeyDown,onKeyUp:this.onKeyUp,"data-testid":"cropper",className:$r("reactEasyCrop_CropArea",L==="round"&&"reactEasyCrop_CropAreaRound",w&&"reactEasyCrop_CropAreaGrid",W)},p)))},o.defaultProps={zoom:1,rotation:0,aspect:4/3,maxZoom:Z3,minZoom:V3,cropShape:"rect",objectFit:"contain",showGrid:!0,style:{},classes:{},mediaProps:{},cropperProps:{},zoomSpeed:1,restrictPosition:!0,zoomWithScroll:!0,keyboardStep:X3},o.getMousePoint=function(i){return{x:Number(i.clientX),y:Number(i.clientY)}},o.getTouchPoint=function(i){return{x:Number(i.clientX),y:Number(i.clientY)}},o})(O.Component);async function W3(r,o,i=0){const s=await F3(r),h=document.createElement("canvas"),d=h.getContext("2d");if(!d)throw new Error("Could not get canvas context");const g=X7(i),{width:m,height:p}=$3(s.width,s.height,i);h.width=m,h.height=p,d.translate(m/2,p/2),d.rotate(g),d.translate(-s.width/2,-s.height/2),d.drawImage(s,0,0);const y=document.createElement("canvas"),b=y.getContext("2d");if(!b)throw new Error("Could not get cropped canvas context");return y.width=o.width,y.height=o.height,b.drawImage(h,o.x,o.y,o.width,o.height,0,0,o.width,o.height),y.toDataURL("image/jpeg",.9)}function F3(r){return new Promise((o,i)=>{const s=new Image;s.addEventListener("load",()=>o(s)),s.addEventListener("error",h=>i(h)),s.setAttribute("crossOrigin","anonymous"),s.src=r})}function X7(r){return r*Math.PI/180}function $3(r,o,i){const s=X7(i);return{width:Math.abs(Math.cos(s)*r)+Math.abs(Math.sin(s)*o),height:Math.abs(Math.sin(s)*r)+Math.abs(Math.cos(s)*o)}}function Q7({isOpen:r,imageSource:o,onComplete:i,onCancel:s,aspectRatio:h}){const[d,g]=O.useState({x:0,y:0}),[m,p]=O.useState(1),[y,b]=O.useState(0),[j,A]=O.useState(null),[k,B]=O.useState(!1),L=O.useCallback((G,aa)=>{A(aa)},[]),w=async()=>{if(j){B(!0);try{const G=await W3(o,j,y);i(G)}catch(G){console.error("Error cropping image:",G)}finally{B(!1)}}},z=()=>{g({x:0,y:0}),p(1),b(0)},Y=G=>{switch(G){case"top":g({x:0,y:-50});break;case"center":g({x:0,y:0});break;case"bottom":g({x:0,y:50});break}};return r?c.jsx("div",{className:"fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4",children:c.jsxs("div",{className:"bg-[var(--bg-surface)] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col",children:[c.jsxs("div",{className:"flex items-center justify-between p-4 border-b",children:[c.jsx("h2",{className:"text-lg font-semibold text-[var(--text-primary)]",children:"Edit Image"}),c.jsx("button",{onClick:s,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:c.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),c.jsx("div",{className:"relative h-80 bg-gray-900",children:c.jsx(Q3,{image:o,crop:d,zoom:m,rotation:y,aspect:h,onCropChange:g,onCropComplete:L,onZoomChange:p,onRotationChange:b})}),c.jsxs("div",{className:"p-4 space-y-4 overflow-y-auto",children:[c.jsxs("div",{className:"space-y-2",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Zoom"}),c.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[m.toFixed(1),"x"]})]}),c.jsx("input",{type:"range",min:1,max:3,step:.1,value:m,onChange:G=>p(Number(G.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Rotation"}),c.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[y,"°"]})]}),c.jsx("input",{type:"range",min:0,max:360,step:1,value:y,onChange:G=>b(Number(G.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Position Presets"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsx("button",{onClick:()=>Y("top"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Top"}),c.jsx("button",{onClick:()=>Y("center"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Center"}),c.jsx("button",{onClick:()=>Y("bottom"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Bottom"})]})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Quick Rotate"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsxs("button",{onClick:()=>b(G=>(G-90+360)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[c.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"-90°"]}),c.jsxs("button",{onClick:()=>b(G=>(G+90)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[c.jsx("svg",{className:"w-4 h-4 transform scale-x-[-1]",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"+90°"]}),c.jsx("button",{onClick:z,className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Reset"})]})]})]}),c.jsxs("div",{className:"flex gap-3 p-4 border-t bg-gray-50",children:[c.jsx("button",{onClick:s,className:"flex-1 px-4 py-2 text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-accent)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors",children:"Cancel"}),c.jsx("button",{onClick:w,disabled:k,className:"flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-[var(--gold-light)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed",children:k?"Processing...":"Apply"})]})]})}):null}const I3=["🎂","🎉","🎊","🎁","💝","❤️","💕","🌹","🌸","🌺","⭐","🌟","✨","🔔","📅","📌","🏠","🏢","✈️","🚗","🎓","📚","💼","💰","🏆","🎖️","🎯","🎪","🎭","🎬","🍰","🎂","🥂","🍾","🎈","🪅","🎇","🎆","🕯️","💐","👶","👧","👦","👨","👩","👴","👵","👪","💑","💏","🌙","☀️","🕌","🕉️","☪️","✝️","☸️","🛕","⛪","🕍","🤲","📿","🪔","🎑","🏮","🧧","🎋","🎍","🎎","🎏"];function W7(r){return r.isOpen?c.jsx(a5,{...r},r.editEvent?.id??"new"):null}function a5({onClose:r,selectedDate:o,editEvent:i}){const{settings:s}=de(),{addEvent:h,updateEvent:d,deleteEvent:g}=It(),m=O.useRef(null),[p,y]=O.useState(i?.title??""),[b,j]=O.useState(i?.date??se(o??new Date)),[A,k]=O.useState(i?.holiday??!1),[B,L]=O.useState(i?.emoji),[w,z]=O.useState(i?.imageUrl),[Y,G]=O.useState(i?.color||"#dcae58"),[aa,S]=O.useState(i?.recurring??"none"),[q,I]=O.useState(i?.calendarType??s.primaryCalendar),[W,J]=O.useState(i?.description??""),[la,sa]=O.useState(!1),[ra,oa]=O.useState(!1),[Fa,$a]=O.useState(""),U=E=>{if(E.preventDefault(),!p.trim()||!b)return;const X={title:p.trim(),date:b,holiday:A||void 0,emoji:B,imageUrl:w,color:Y,recurring:aa,calendarType:q,description:W.trim()||void 0};i?d(i.id,X):h(X),r()},Z=()=>{i&&window.confirm("Delete this event?")&&(g(i.id),r())},na=E=>{const X=E.target.files?.[0];if(X){const Q=new FileReader;Q.onloadend=()=>{$a(Q.result),oa(!0)},Q.readAsDataURL(X)}E.target.value=""},ma=E=>{z(E),L(void 0),oa(!1),$a("")},Ma=()=>{w&&($a(w),oa(!0))},N=E=>{L(E),z(void 0),sa(!1)};return c.jsxs("div",{className:"fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-4",children:[c.jsxs("div",{className:"event-form bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto",children:[c.jsxs("div",{className:"sticky top-0 z-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-4 flex items-center justify-between",children:[c.jsx("h2",{className:"text-lg font-bold text-[var(--text-primary)]",children:i?"Edit Event":"Add Event"}),c.jsx("button",{onClick:r,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors","aria-label":"Close",children:c.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),c.jsxs("form",{onSubmit:U,className:"p-4 space-y-4",children:[c.jsxs("label",{className:"block",children:[c.jsx("span",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:i&&i.recurring!=="none"?"First date":"Date"}),c.jsx("input",{type:"date",className:"field",value:b,onChange:E=>j(E.target.value),required:!0})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Title *"}),c.jsx("input",{type:"text",value:p,onChange:E=>y(E.target.value),className:"field",placeholder:"Enter event title",required:!0})]}),c.jsx(Nn,{checked:A,onChange:k,label:"Holiday",description:"Shows the date in red"}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Icon (Emoji or Image)"}),c.jsxs("div",{className:"flex gap-2 items-center",children:[c.jsxs("div",{className:"icon-well",children:[B&&c.jsx("span",{className:"text-2xl",children:B}),w&&c.jsx("img",{src:w,alt:"Event icon",className:"w-10 h-10 object-cover rounded"}),!B&&!w&&c.jsx("span",{className:"text-[var(--text-muted)] text-xs",children:"No icon"})]}),c.jsx("button",{type:"button",onClick:()=>sa(!la),className:"soft-button",children:"Pick Emoji"}),c.jsx("button",{type:"button",onClick:()=>m.current?.click(),className:"soft-button",children:"Upload Image"}),c.jsx("input",{ref:m,type:"file",accept:"image/*",onChange:na,className:"hidden"}),w&&c.jsx("button",{type:"button",onClick:Ma,className:"soft-button",children:"Edit"}),(B||w)&&c.jsx("button",{type:"button",onClick:()=>{L(void 0),z(void 0)},className:"text-red-500 text-sm hover:underline",children:"Clear"})]}),la&&c.jsx("div",{className:"mt-2 p-2 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-surface)] shadow-lg max-h-48 overflow-y-auto",children:c.jsx("div",{className:"grid grid-cols-10 gap-1",children:I3.map(E=>c.jsx("button",{type:"button",onClick:()=>N(E),className:"text-xl p-1 hover:bg-[var(--bg-elevated)] rounded transition-colors",children:E},E))})})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Color"}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("input",{type:"color",value:Y,onChange:E=>G(E.target.value),className:"w-10 h-10 rounded cursor-pointer"}),c.jsxs("div",{className:"flex-1 p-2 rounded text-sm",style:{borderLeft:`4px solid ${Y}`,background:"var(--bg-elevated)"},children:["Preview: ",p||"Event Title"]})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeat"}),c.jsxs("select",{value:aa,onChange:E=>S(E.target.value),className:"field",children:[c.jsx("option",{value:"none",children:"Does not repeat"}),c.jsx("option",{value:"weekly",children:"Every week"}),c.jsx("option",{value:"monthly",children:"Every month"}),c.jsx("option",{value:"yearly",children:"Every year"})]})]}),aa!=="none"&&c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeats by"}),c.jsxs("select",{value:q,onChange:E=>I(E.target.value),className:"field",children:[c.jsx("option",{value:"gregorian",children:"Gregorian"}),c.jsx("option",{value:"hijri",children:"Hijri (Islamic)"}),c.jsx("option",{value:"panchang",children:"Panchang (Hindu)"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Description (Optional)"}),c.jsx("textarea",{value:W,onChange:E=>J(E.target.value),className:"field",rows:3,placeholder:"Add notes or details..."})]}),c.jsxs("div",{className:"flex gap-2 pt-2",children:[i&&c.jsx("button",{type:"button",onClick:Z,className:"px-4 py-2 text-red-400 border border-red-400/40 rounded-lg hover:bg-red-500/10 transition-colors",children:"Delete"}),c.jsx("button",{type:"button",onClick:r,className:"soft-button flex-1",children:"Cancel"}),c.jsx("button",{type:"submit",className:"save-button flex-1",children:i?"Update":"Add Event"})]})]})]}),c.jsx(Q7,{isOpen:ra,imageSource:Fa,onComplete:ma,onCancel:()=>{oa(!1),$a("")},aspectRatio:1})]})}const sc=(r,o)=>new Date(o,r.getMonth(),Math.min(r.getDate(),new Date(o,r.getMonth()+1,0).getDate()));function e5(r,o){const i=sc(r,o.getFullYear());return ea(i)>=ea(o)?i:sc(r,o.getFullYear()+1)}function t5(r,o){let i=(o.getFullYear()-r.getFullYear())*12+o.getMonth()-r.getMonth();const s=h=>{const d=r.getFullYear(),g=r.getMonth()+h;return new Date(d,g,Math.min(r.getDate(),new Date(d,g+1,0).getDate()))};return ea(s(i))>ea(o)&&i--,{years:Math.floor(i/12),months:i%12,days:ea(o)-ea(s(i))}}const jn=(r,o)=>`${r.toLocaleString("en-IN")} ${o}${r===1?"":"s"}`,n5=r=>r===0?"today":r===1?"tomorrow":`in ${jn(r,"day")}`;function l5(r,o){const i=Ai(r.date),s=ea(i)-ea(o),h=e5(i,o),d=ea(h)-ea(o),g=sc(i,h.getFullYear()-1),m=1-d/Math.max(1,ea(h)-ea(g));if(r.kind==="up"&&s<=0){const{years:k,months:B,days:L}=t5(i,o),w=[k&&jn(k,"year"),B&&jn(B,"month"),(L||!k&&!B)&&jn(L,"day")].filter(Boolean).join(", "),[z,Y]=k?[k,"year"]:B?[B,"month"]:[L,"day"];return{value:String(z),unit:z===1?Y:`${Y}s`,line:w,note:`${jn(-s,"day")} in all. Next anniversary ${n5(d)}`,part:m}}const p=r.yearly?d:s,b=(r.yearly?h:i).toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});if(p===0)return{value:"Today",unit:"",line:b,note:"",part:1};const j=Math.floor(Math.abs(p)/7),A=Math.abs(p)%7;return{value:Math.abs(p).toLocaleString("en-IN"),unit:`${Math.abs(p)===1?"day":"days"} ${p>0?"left":"ago"}`,line:b,note:j?`${jn(j,"week")}${A?` and ${jn(A,"day")}`:""}`:"",part:r.yearly?m:null}}const i5=["🎂","💍","🎓","💼","🏠","✈️","👶","🕌","🛕","⭐"];function F7({today:r}){const{trackers:o}=It(),[i,s]=O.useState(null);return i?c.jsx(r5,{tracker:i==="new"?null:i,today:r,onClose:()=>s(null)},i==="new"?"new":i.id):c.jsxs("div",{className:"trackers",children:[o.length===0&&c.jsx("p",{className:"quiet",children:"Keep the dates that matter to you here: your age, an anniversary, or the days left until a trip."}),o.map(h=>{const d=l5(h,r);return c.jsxs("button",{type:"button",className:"tracker",onClick:()=>s(h),children:[c.jsxs("span",{className:"tracker-count",children:[c.jsx("b",{children:d.value}),c.jsx("small",{children:d.unit})]}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("strong",{children:[h.emoji," ",h.title]}),c.jsx("span",{children:d.line}),d.note&&c.jsx("small",{children:d.note}),d.part!==null&&c.jsx("i",{className:"tracker-bar","aria-hidden":!0,children:c.jsx("i",{style:{width:`${Math.round(d.part*100)}%`}})})]})]},h.id)}),c.jsx("button",{type:"button",className:"main-button w-full",onClick:()=>s("new"),children:"Add a tracker"})]})}function r5({tracker:r,today:o,onClose:i}){const{saveTracker:s,deleteTracker:h}=It(),[d,g]=O.useState(r?.title??""),[m,p]=O.useState(r?.date??se(o)),[y,b]=O.useState(r?.kind??"up"),[j,A]=O.useState(r?.yearly??!1),[k,B]=O.useState(r?.emoji??""),L=y==="up"&&m>se(o),w=z=>{z.preventDefault(),!(!d.trim()||!m||L)&&(s({id:r?.id,title:d.trim(),date:m,kind:y,yearly:y==="down"&&j,emoji:k||void 0}),i())};return c.jsxs("form",{className:"tracker-form",onSubmit:w,children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:r?"Change tracker":"New tracker"}),c.jsx("button",{type:"button",className:"round",onClick:i,"aria-label":"Close","data-back":!0,children:c.jsx(Wa,{name:"close",size:20})})]}),c.jsx(Ja,{options:["up","down"],value:y,onChange:b,labels:{up:"Time since",down:"Days until"}}),c.jsxs("label",{children:[c.jsx("span",{className:"form-label",children:"Name"}),c.jsx("input",{className:"field",value:d,onChange:z=>g(z.target.value),placeholder:y==="up"?"My age":"Trip to Goa",required:!0,maxLength:60})]}),c.jsxs("label",{children:[c.jsx("span",{className:"form-label",children:y==="up"?"Date it began":"Date"}),c.jsx("input",{className:"field",type:"date",value:m,onChange:z=>p(z.target.value),required:!0})]}),L&&c.jsx("p",{className:"form-hint",children:"That date has not come yet. Choose “Days until” to count down to it."}),y==="down"&&c.jsx(Nn,{checked:j,onChange:A,label:"Comes round every year",description:"Starts again after each one"}),c.jsx("div",{className:"emoji-row",role:"group","aria-label":"Icon",children:i5.map(z=>c.jsx("button",{type:"button","aria-pressed":k===z,onClick:()=>B(k===z?"":z),children:z},z))}),c.jsxs("div",{className:"flex gap-2",children:[r&&c.jsx("button",{type:"button",className:"plain-button",onClick:()=>{window.confirm(`Delete “${r.title}”?`)&&(h(r.id),i())},children:"Delete"}),c.jsx("button",{type:"submit",className:"main-button flex-1",disabled:L,children:"Save"})]})]})}const u5=[[0,"March equinox","Day and night are about equal"],[90,"June solstice","Longest day in the north"],[180,"September equinox","Day and night are about equal"],[270,"December solstice","Shortest day in the north"]];function s5(r,o,i){const s=i.userLocation,h=nu(r,s),d=nu(o,s),g=[],m=(p,y,b,j)=>g.push({date:w7(p,s),name:y,family:"sky",regular:b,note:j??Oa(p,s)});for(const[p,y]of[[0,"sun"],[180,"moon"]])for(let b=At(h,p);b<d;b=At(b+20*864e5,p)){if(b<h)continue;m(b,y==="sun"?"New moon":"Full moon",!0);const j=U8(b,y,s);j&&m(j.at,`${y==="sun"?"Solar":"Lunar"} eclipse`,!1,j.seen?`${j.total?"Total":"Partial"}, visible from ${s.name}`:`Not visible from ${s.name}`)}for(const[p,y,b]of u5){const j=w8(h,p);j<d&&m(j,y,!1,`${b}, ${Oa(j,s)}`)}return g}function o5(r,o,i,s){const h=s5(r,o,s),d=s.enabledCalendars,g=["gregorian",...d.filter(m=>m!=="gregorian")];for(let m=r;ea(m)<ea(o);m=pa(m,1)){const p=Ci(m,i,s);for(const y of p.events)h.push({date:m,name:y.title,family:"yours",color:y.color,event:y,regular:y.recurring==="weekly",note:y.description});for(const y of xn(p,g,s))y.name==="New Year's Day"&&p.events.some(b=>b.title.startsWith("New Year"))||lc.has(y.name)&&p.panchang.repeated||h.push({date:m,name:y.name,family:y.calendar,regular:lc.has(y.name)});for(const y of a3(m,s.userLocation))h.push({date:m,name:y,family:"gregorian",regular:!0});d.includes("hijri")&&(Sc(p,"hijri",s)&&![1,9,10,12].includes(p.hijri.month)&&h.push({date:m,name:`${p.hijri.monthName} begins`,family:"hijri",regular:!0}),p.hijri.day===13&&p.hijri.month!==9&&p.hijri.month!==12&&h.push({date:m,name:"White days (13–15)",family:"hijri",regular:!0}))}return h.sort((m,p)=>ea(m.date)-ea(p.date)||Number(m.regular)-Number(p.regular))}const Zo=12,c5={none:"Once",weekly:"Every week",monthly:"Every month",yearly:"Every year"},h5={yours:"Yours",hijri:"Islamic",panchang:"Hindu",gregorian:"General",sky:"Moon and sky"},Xo=r=>r.color||(r.family==="yours"?"var(--gold-primary)":`var(--${r.family})`);function $7(r){const{settings:o}=de();return c.jsx(d5,{...r},o.primaryCalendar)}function d5({today:r,onDay:o,onAdd:i,onEdit:s,onHolidays:h}){const{settings:d}=de(),{events:g}=It(),m=d.primaryCalendar,{language:p}=d[`${m}Settings`],[y,b]=O.useState("main"),[j,A]=O.useState(2);O.useEffect(()=>{if(j>=Zo)return;const J=setTimeout(()=>A(j+1),30);return()=>clearTimeout(J)},[j]);const k=O.useMemo(()=>{const J=[bl(r,m,d)];for(;J.length<Zo;)J.push(bl(pa(J[J.length-1].last,1),m,d));return J},[r,m,d]),B=O.useCallback(J=>o5(k[J].first,pa(k[J].last,1),g,d),[k,g,d]),L=J=>{const la=ea(J)-ea(r);return la<0?la===-1?"Yesterday":`${-la} days ago`:la===0?"Today":la===1?"Tomorrow":la<60?`In ${la} days`:`In ${Math.round(la/30.4)} months`},w=J=>Mn(J,Ni(p)),z=J=>m==="gregorian"?c.jsxs(c.Fragment,{children:[c.jsx("b",{className:p,children:w(J.getDate())}),J.toLocaleDateString("en-US",{weekday:"short"})]}):c.jsxs(c.Fragment,{children:[c.jsx("b",{className:p,children:w(m==="hijri"?nt(J,d).day:xt(J,d).tithi.number)}),J.toLocaleDateString("en-US",{day:"numeric",month:"short"})]}),Y=J=>{if(J.family===m)return m==="gregorian"?null:J.date.toLocaleDateString("en-US",{weekday:"long"});if(J.family==="hijri"){const sa=nt(J.date,d);return`${sa.day} ${sa.monthName} ${sa.year}`}if(J.family!=="panchang")return null;const la=xt(J.date,d);return`${la.masa.name} ${la.tithi.paksha==="shukla"?"Shukla":"Krishna"} ${la.tithi.name}`},G=["yours",...d.enabledCalendars.filter(J=>J!==m),...d.enabledCalendars.includes("gregorian")?[]:["gregorian"],"sky"],aa=y==="all"||y==="main"||G.includes(y)?y:"main",S=J=>aa==="all"?J.name!=="Purnima"&&J.name!=="Amavasya":aa==="main"?J.family===m||J.family==="yours"||m==="gregorian"&&J.family==="sky"&&!J.regular:J.family===aa,I=O.useMemo(()=>Array.from({length:j},(J,la)=>la).map(B),[j,B]).map((J,la)=>({span:k[la],list:J.filter(S)})),W=I.flatMap(J=>J.list).find(J=>!J.regular&&ea(J.date)>=ea(r));return c.jsxs("div",{className:"events",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("h2",{children:"Events"}),c.jsx("button",{type:"button",className:"main-button",onClick:i,children:"Add event"})]}),c.jsx("div",{className:"filters",role:"radiogroup","aria-label":"Show",children:["main","all",...G].map(J=>c.jsxs("button",{type:"button",role:"radio","aria-checked":aa===J,onClick:()=>b(J),children:[J!=="all"&&c.jsx("i",{style:{background:J==="yours"?"var(--gold-primary)":`var(--${J==="main"?m:J})`}}),J==="all"?"All":J==="main"?at[m]:h5[J]]},J))}),W&&c.jsxs("button",{type:"button",className:"next-up",style:{"--own":Xo(W)},onClick:()=>o(W.date),children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("small",{children:"Next up"}),c.jsxs("strong",{children:[W.event?.emoji," ",W.name]}),c.jsx("span",{children:W.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"})})]}),c.jsx("b",{children:L(W.date)})]}),I.map(({span:J,list:la})=>{const sa=la.filter(oa=>!oa.regular),ra=la.filter(oa=>oa.regular);return la.length?c.jsxs("section",{children:[c.jsx(f5,{span:J,settings:d}),sa.length>0&&c.jsx("div",{className:"settings-list",children:sa.map(oa=>{const Fa=[oa.note,Y(oa)].filter(Boolean).join(" · ");return c.jsxs("button",{type:"button",className:`occasion ${ea(oa.date)<ea(r)?"past":""}`,style:{"--own":Xo(oa)},onClick:()=>o(oa.date),children:[c.jsx("span",{className:"date-block",children:z(oa.date)}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("span",{children:[oa.event?.emoji," ",oa.name]}),Fa&&c.jsx("small",{children:Fa})]}),c.jsx("small",{className:"away",children:L(oa.date)})]},`${se(oa.date)}${oa.family}${oa.event?.id??oa.name}`)})}),ra.length>0&&c.jsx("div",{className:"regulars",children:ra.map(oa=>c.jsxs("button",{type:"button",onClick:()=>o(oa.date),children:[c.jsx("i",{style:{background:Xo(oa)}}),c.jsx("b",{children:oa.date.toLocaleDateString("en-US",{day:"numeric",month:m==="gregorian"?void 0:"short"})})," ",oa.name]},`${se(oa.date)}${oa.event?.id??oa.name}`))})]},J.first.getTime()):null}),aa==="yours"&&j>=Zo&&!W&&c.jsx("p",{className:"quiet p-1",children:"Nothing of yours in the next 12 months."}),c.jsxs("p",{className:"quiet px-1 mt-4",children:["Islamic dates are calculated for ",d.userLocation.name,"; your local announcement decides. Festival dates can differ by a day between regions."]}),c.jsxs("section",{children:[c.jsx("h3",{children:"My trackers"}),c.jsx("div",{className:"settings-card",children:c.jsx(F7,{today:r})})]}),c.jsxs("section",{children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h3",{children:"All your events"}),c.jsx("button",{type:"button",className:"add-event",onClick:h,children:"My holidays"})]}),g.length===0?c.jsx("p",{className:"quiet px-1",children:"You have not added any yet"}):c.jsx("div",{className:"settings-list",children:[...g].sort((J,la)=>J.date.localeCompare(la.date)).map(J=>c.jsxs("button",{type:"button",onClick:()=>s(J),children:[c.jsx("i",{className:"mark",style:{background:J.color||"var(--gold-primary)"}}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("span",{children:[J.emoji," ",J.title]}),c.jsxs("small",{children:[J.holiday&&"Holiday. ",c5[J.recurring],", from ",Ai(J.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})]})]}),c.jsx("small",{children:"Edit"})]},J.id))})]})]})}function f5({span:r,settings:o}){const i=o.primaryCalendar,{language:s}=o[`${i}Settings`],h=uu(r,i,s,"full",o),d=g=>g.toLocaleDateString("en-US",{day:"numeric",month:"short"});return c.jsxs("h3",{children:[c.jsx("b",{className:s,children:h.months})," ",c.jsx("span",{className:s,children:h.year}),i!=="gregorian"&&c.jsxs("small",{children:[d(r.first)," to ",d(r.last)]})]})}const v7=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],b7="(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?",m5=[[/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/,r=>[+r[1],+r[2],+r[3]]],[/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})\b/,r=>[r[3].length===2?2e3+ +r[3]:+r[3],+r[2],+r[1]]],[new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s,-]+${b7}(?:[\\s,-]+(\\d{4}))?`,"i"),r=>[r[3]?+r[3]:null,v7.indexOf(r[2].toLowerCase())+1,+r[1]]],[new RegExp(`\\b${b7}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:[\\s,-]+(\\d{4}))?`,"i"),r=>[r[3]?+r[3]:null,v7.indexOf(r[1].toLowerCase())+1,+r[2]]]],g5=/\(?\b(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?\b\.?\)?/gi;function y5(r,o){const i=[],s=[];for(const h of r.split(`
`)){const d=h.replace(/^\s*\d{1,3}(?:[.)]\s+|\t+)/,"").trim();if(!d)continue;const g=m5.map(([A,k])=>{const B=d.match(A);return B&&{text:B[0],date:k(B)}}).find(Boolean),m=g?d.replace(g.text," ").replace(g5," ").replace(/[\s,:;|–—-]+/g,A=>/[-–—]/.test(A)&&!/\s/.test(A)?A:" ").trim().replace(/^[-–—*•\s]+|[-–—\s]+$/g,""):"",[p,y,b]=g?g.date:[null,0,0],j=new Date(p??o,y-1,b);if(!m||j.getMonth()!==y-1||j.getDate()!==b){s.push(h.trim());continue}i.push({title:m,date:`${j.getFullYear()}-${String(y).padStart(2,"0")}-${String(b).padStart(2,"0")}`})}return{found:i,missed:s}}function p5(){const{events:r,addEvents:o,deleteEvent:i}=It(),s=new Date,[h,d]=O.useState(""),[g,m]=O.useState(se(s)),[p,y]=O.useState(!1),[b,j]=O.useState(""),[A,k]=O.useState(s.getMonth()>9?s.getFullYear()+1:s.getFullYear()),[B,L]=O.useState(""),w=r.filter(S=>S.holiday).sort((S,q)=>S.date.localeCompare(q.date)),{found:z,missed:Y}=y5(b,A),G=S=>{const q=new Set(w.map(W=>`${W.date}|${W.title.toLowerCase()}`)),I=S.filter(W=>{const J=`${W.date}|${W.title.toLowerCase()}`;return!q.has(J)&&!!q.add(J)});o(I.map(W=>({...W,holiday:!0,color:"#d9545c",recurring:p?"yearly":"none",calendarType:"gregorian"}))),L(`${I.length} added${I.length<S.length?`, ${S.length-I.length} already there`:""}`)},aa=S=>{S.preventDefault(),!(!h.trim()||!g)&&(G([{title:h.trim(),date:g}]),d(""))};return c.jsxs(c.Fragment,{children:[c.jsxs("form",{className:"settings-card holiday-form",onSubmit:aa,children:[c.jsx("p",{className:"form-label",children:"Add one holiday"}),c.jsx("input",{className:"field",value:h,onChange:S=>d(S.target.value),placeholder:"Goa Liberation Day","aria-label":"Name of the holiday",maxLength:80}),c.jsx("input",{className:"field",type:"date",value:g,onChange:S=>m(S.target.value),"aria-label":"Date of the holiday"}),c.jsx(Nn,{checked:p,onChange:y,label:"Same date every year",description:"Leave off for Eid, Diwali and others that move"}),c.jsx("button",{type:"submit",className:"main-button",disabled:!h.trim()||!g,children:"Add holiday"})]}),c.jsxs("div",{className:"settings-card holiday-form",children:[c.jsx("p",{className:"form-label",children:"Paste a whole list"}),c.jsx("p",{className:"form-hint",children:"One holiday to a line, with its date, such as “26 Jan Republic Day” or “19/12/2027 Goa Liberation Day”."}),c.jsx("textarea",{className:"field",rows:5,value:b,onChange:S=>{j(S.target.value),L("")},"aria-label":"List of holidays",placeholder:`26 Jan Republic Day
19 Dec Goa Liberation Day`}),c.jsxs("label",{className:"flex items-center gap-3",children:[c.jsx("span",{className:"form-hint flex-1",children:"Year, for lines that leave it out"}),c.jsx("input",{className:"field !w-24",type:"number",value:A,min:1900,max:2200,onChange:S=>k(Number(S.target.value))})]}),z.length>0&&c.jsx("ul",{className:"holiday-found",children:z.map((S,q)=>c.jsxs("li",{children:[c.jsx("b",{children:Ai(S.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})})," ",S.title]},q))}),Y.length>0&&c.jsxs("p",{className:"form-hint",children:["No date and name found in: ",Y.join("; ")]}),c.jsx("button",{type:"button",className:"main-button",disabled:!z.length,onClick:()=>{G(z),j("")},children:z.length?`Add ${z.length} holiday${z.length===1?"":"s"}`:"Add holidays"}),B&&c.jsx("p",{className:"form-hint",role:"status",children:B})]}),w.length>0&&c.jsx("div",{className:"settings-list",children:w.map(S=>c.jsxs("div",{className:"holiday-row",children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("b",{children:S.title}),c.jsxs("small",{children:[Ai(S.date).toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),S.recurring==="yearly"&&", every year"]})]}),c.jsx("button",{type:"button",className:"round","aria-label":`Remove ${S.title}`,onClick:()=>{window.confirm(`Remove ${S.title}?`)&&i(S.id)},children:c.jsx(Wa,{name:"close",size:18})})]},S.id))})]})}const Qo={calendars:{title:"Calendars to show",icon:"calendars"},gregorian:{title:"Gregorian",icon:"month"},hijri:{title:"Hijri",icon:"month"},panchang:{title:"Panchang",icon:"month"},look:{title:"Appearance",icon:"look"},week:{title:"Week and weekday colours",icon:"week"},title:{title:"Month title",icon:"title"},picture:{title:"Picture above the month",icon:"picture"},place:{title:"Location",icon:"place"},holidays:{title:"My holidays",icon:"events"},save:{title:"Save as picture or PDF",icon:"save"}},v5="modulepreload",b5=function(r){return"/"+r},j7={},I7=function(o,i,s){let h=Promise.resolve();if(i&&i.length>0){let p=function(y){return Promise.all(y.map(b=>Promise.resolve(b).then(j=>({status:"fulfilled",value:j}),j=>({status:"rejected",reason:j}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),m=g?.nonce||g?.getAttribute("nonce");h=p(i.map(y=>{if(y=b5(y),y in j7)return;j7[y]=!0;const b=y.endsWith(".css"),j=b?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${j}`))return;const A=document.createElement("link");if(A.rel=b?"stylesheet":v5,b||(A.as="script"),A.crossOrigin="",A.href=y,m&&A.setAttribute("nonce",m),document.head.appendChild(A),b)return new Promise((k,B)=>{A.addEventListener("load",k),A.addEventListener("error",()=>B(new Error(`Unable to preload CSS for ${y}`)))})}))}function d(g){const m=new Event("vite:preloadError",{cancelable:!0});if(m.payload=g,window.dispatchEvent(m),!m.defaultPrevented)throw g}return h.then(g=>{for(const m of g||[])m.status==="rejected"&&d(m.reason);return o().catch(d)})};function j5(){return typeof window<"u"&&!!window.AndroidBridge}function M5(r){const o=r.indexOf(",");return o===-1?r:r.slice(o+1)}function M7(r,o,i){if(j5())return window.AndroidBridge.saveFile(r,o,M5(i));const s=document.createElement("a");return s.href=i,s.download=r,document.body.appendChild(s),s.click(),s.remove(),"your downloads folder"}const S5="calendar-export-root",A5=()=>`celestial-calendar-${document.querySelector("[data-export-name]")?.dataset.exportName??"month"}`;async function x5(r){const o=document.getElementById(S5);if(!o)throw new Error("Calendar not found");const i=document.documentElement,s=i.getAttribute("data-theme")??"dark";i.setAttribute("data-theme",r);try{await new Promise(d=>requestAnimationFrame(()=>requestAnimationFrame(d))),await document.fonts?.ready;const{default:h}=await I7(async()=>{const{default:d}=await import("./html2canvas-pro.esm-DK5AoSyl.js");return{default:d}},[]);return await h(o,{scale:2,backgroundColor:r==="dark"?"#22262e":"#e3e7ee",useCORS:!1,logging:!1,windowWidth:o.scrollWidth,windowHeight:o.scrollHeight,onclone:d=>{const g=d.createElement("style");g.textContent="*, *::before, *::after { animation: none !important; transition: none !important; } .other-word { text-overflow: clip !important; } .today-button, .nav-button, .calendars-button { visibility: hidden; } .export-title { display: block !important; } .puck { display: none !important; } .track-week { height: var(--row) !important; opacity: 1 !important; overflow: visible !important; } .track-days.week .phone-other small { display: none; }",d.head.append(g)}})}finally{i.setAttribute("data-theme",s)}}function N5(r,o){const i=r.width/2*.75,s=r.height/2*.75,h=new o({orientation:i>=s?"landscape":"portrait",unit:"pt",format:[i,s],compress:!0});return h.addImage(r.toDataURL("image/png"),"PNG",0,0,i,s),h.output("datauristring")}function T5(){const{settings:r}=de(),[o,i]=O.useState(r.theme),[s,h]=O.useState("png"),[d,g]=O.useState(!1),[m,p]=O.useState([]),y=async()=>{g(!0),p([]);const b=[];try{const j=await x5(o),A=A5();for(const k of s==="both"?["png","pdf"]:[s]){const B=`${A}.${k}`;try{const L=k==="png"?M7(B,"image/png",j.toDataURL("image/png")):M7(B,"application/pdf",N5(j,(await I7(async()=>{const{jsPDF:w}=await import("./jspdf.es.min-Ducm7lEt.js").then(z=>z.j);return{jsPDF:w}},[])).jsPDF));b.push({success:!0,message:`${B} saved to ${L}`})}catch(L){b.push({success:!1,message:`${B} was not saved: ${L.message}`})}}}catch(j){b.push({success:!1,message:`Nothing was saved: ${j.message}`})}p(b),g(!1)};return c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-hint",children:"Saves the month that is open in the calendar, just as it looks there. To save another month, open it first."}),c.jsx(za,{label:"Save as",children:c.jsx(Ja,{options:["png","pdf","both"],value:s,onChange:h,labels:{png:"Picture",pdf:"PDF",both:"Both"}})}),c.jsx(za,{label:"Colours",children:c.jsx(Ja,{options:["light","dark"],value:o,onChange:i,labels:{light:"Light",dark:"Dark"}})}),c.jsx("button",{type:"button",className:"main-button w-full",onClick:y,disabled:d,children:d?"Saving…":"Save this month"}),c.jsx("div",{role:"status",children:m.map(b=>c.jsx("p",{className:`save-result ${b.success?"":"failed"}`,children:b.message},b.message))})]})}const oc=["light","normal","semibold","bold"],cc={light:"Light",normal:"Regular",semibold:"Semi-bold",bold:"Bold"},tu={english:"English",arabic:"العربية",urdu:"اردو",hindi:"हिन्दी"},k5={gregorian:["english","urdu","hindi"],hijri:["english","arabic","urdu"],panchang:["english","hindi"]},S7={gregorian:"Changes at midnight",hijri:"Changes at sunset, months by the moon",panchang:"Changes with the lunar day"},C5=["full","short","short-year","month-only","numeric"],D5={gregorian:{full:"January 2026",short:"Jan 2026","short-year":"Jan 26","month-only":"January",numeric:"01 2026"},hijri:{full:"Muharram 1448",short:"Muharram 1448","short-year":"Muharram 48","month-only":"Muharram",numeric:"01 1448"},panchang:{full:"Pausha 2083",short:"Pausha 2083","short-year":"Pausha 83","month-only":"Pausha",numeric:"10 2083"}},B5=r=>r>0?`+${r}`:String(r);function af({page:r,onPage:o,phone:i=!1}){const{settings:s,updateSettings:h,resetSettings:d}=de();if(r)return c.jsxs("div",{className:"settings",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("button",{type:"button",className:"round",onClick:()=>o(null),"aria-label":"Back to settings",children:c.jsx(Wa,{name:"back"})}),c.jsx("h2",{children:Qo[r].title})]}),c.jsx(K5,{page:r,phone:i})]});const g=s.enabledCalendars.filter(y=>y!==s.primaryCalendar).map(y=>at[y]),m={calendars:`${at[s.primaryCalendar]}${g.length?` with ${g.join(" and ")}`:" only"}`,gregorian:tu[s.gregorianSettings.language],hijri:`${tu[s.hijriSettings.language]}, ${s.hijriRule==="local"?"local moon":"Umm al-Qura"}${s.hijriAdjustment?`, ${B5(s.hijriAdjustment)} days`:""}`,panchang:`${tu[s.panchangSettings.language]}, ${s.monthSystem==="amanta"?"Amanta":"Purnimanta"}`,look:`${s.cellShape==="square"?"Square":"Tall"} days`,week:`Starts on ${{0:"Sunday",1:"Monday",6:"Saturday"}[s.firstDayOfWeek]}`,place:s.userLocation.name},p=[{name:"Calendars",pages:["calendars","gregorian","hijri","panchang"]},{name:"Look",pages:i?["look","week"]:["look","week","title","picture"]},{name:"Place and days",pages:["place","holidays"]},{name:"Share",pages:["save"]}];return c.jsxs("div",{className:"settings",children:[i&&c.jsx("div",{className:"page-head",children:c.jsx("h2",{children:"Settings"})}),c.jsx(Ja,{options:["light","dark"],value:s.theme,onChange:y=>h({theme:y}),labels:{light:"Light",dark:"Dark"}}),p.map(y=>c.jsxs("section",{children:[c.jsx("h3",{children:y.name}),c.jsx("div",{className:"settings-list",children:y.pages.map(b=>c.jsxs("button",{type:"button",onClick:()=>o(b),children:[c.jsx(Wa,{name:Qo[b].icon,size:20}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{children:Qo[b].title}),m[b]&&c.jsx("small",{children:m[b]})]}),c.jsx(Wa,{name:"next",size:16})]},b))})]},y.name)),c.jsx("button",{type:"button",className:"reset",onClick:()=>{window.confirm("Put every setting back to how it came? Your events stay.")&&d()},children:"Reset all settings"})]})}function K5({page:r,phone:o}){const{settings:i,updateSettings:s,updateWeekdayColors:h,updateWeekdayHeader:d,updateHeaderTypography:g}=de();switch(r){case"calendars":return c.jsx(ef,{});case"gregorian":case"hijri":case"panchang":return c.jsx(z5,{calendar:r,phone:o});case"place":return c.jsx(E5,{});case"holidays":return c.jsx(p5,{});case"picture":return c.jsx(R5,{});case"save":return c.jsx(T5,{});case"look":return c.jsxs("div",{className:"settings-card",children:[c.jsx(za,{label:"Theme",children:c.jsx(Ja,{options:["light","dark"],value:i.theme,onChange:m=>s({theme:m}),labels:{light:"Light",dark:"Dark"}})}),c.jsx(za,{label:"Shape of each day",hint:o?"Square leaves room below for the day you tap. Tall fills the screen with the month.":void 0,children:c.jsx(Ja,{options:["tall","square"],value:i.cellShape,onChange:m=>s({cellShape:m}),labels:{tall:"Tall",square:"Square"}})}),!o&&c.jsx(za,{label:"Weeks run",children:c.jsx(Ja,{options:["horizontal","vertical"],value:i.layout,onChange:m=>s({layout:m}),labels:{horizontal:"Across",vertical:"Down"}})}),c.jsx(za,{label:"Moon",children:c.jsx(Ja,{options:["realistic","bw","emoji"],value:i.moonIconStyle,onChange:m=>s({moonIconStyle:m}),labels:{realistic:"Realistic",bw:"Outline",emoji:"Emoji"}})}),!o&&c.jsx(Nn,{checked:i.showSunTimes,onChange:m=>s({showSunTimes:m}),label:"Sunrise and sunset in each day"})]});case"week":return c.jsxs("div",{className:"settings-card",children:[c.jsx(za,{label:"Week starts on",children:c.jsx(Ja,{options:["0","1","6"],value:String(i.firstDayOfWeek),onChange:m=>s({firstDayOfWeek:Number(m)}),labels:{0:"Sunday",1:"Monday",6:"Saturday"}})}),c.jsxs(za,{label:"Colours",hint:"For the date numbers in that column. Holidays of your own stay red. Strong colours are softened to suit the theme.",children:[c.jsx(bi,{label:"Every day",value:i.weekdayColors.default,onChange:m=>h({default:m})}),c.jsx(bi,{label:"Friday",value:i.weekdayColors.friday,onChange:m=>h({friday:m})}),c.jsx(bi,{label:"Saturday",value:i.weekdayColors.saturday,onChange:m=>h({saturday:m})}),c.jsx(bi,{label:"Sunday",value:i.weekdayColors.sunday,onChange:m=>h({sunday:m})})]}),!o&&c.jsxs(c.Fragment,{children:[c.jsx(za,{label:"Colour how",children:c.jsx(Ja,{options:["text","grid"],value:i.weekdayColorMode,onChange:m=>s({weekdayColorMode:m}),labels:{text:"The numbers",grid:"The background"}})}),c.jsx(za,{label:"Weekday names",children:c.jsx(Ja,{options:["short-cap","short-upper","full-cap","full-upper"],value:i.weekdayHeader.format,onChange:m=>d({format:m}),labels:{"short-cap":"Sun","short-upper":"SUN","full-cap":"Sunday","full-upper":"SUNDAY"}})}),c.jsx(za,{label:"Size of the names",children:c.jsx(rc,{label:"Size of the weekday names",value:i.weekdayHeader.fontSize,onChange:m=>d({fontSize:m}),min:10,max:72})}),c.jsx(za,{label:"Weight of the names",children:c.jsx(Ja,{options:oc,value:i.weekdayHeader.fontWeight,onChange:m=>d({fontWeight:m}),labels:cc})})]})]});case"title":return c.jsxs("div",{className:"settings-card",children:[c.jsx(za,{label:"Size",children:c.jsx(rc,{label:"Size of the month title",value:i.headerTypography.fontSize,onChange:m=>g({fontSize:m}),min:14,max:48})}),c.jsx(za,{label:"Weight",children:c.jsx(Ja,{options:oc,value:i.headerTypography.fontWeight,onChange:m=>g({fontWeight:m}),labels:cc})})]})}}function ef(){const{settings:r,updateSettings:o,setMain:i,setBeside:s}=de(),h=r.primaryCalendar;return c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"settings-card",children:c.jsx(za,{label:"Main calendar",hint:"Its months make the grid, and its dates are the large ones",children:c.jsx("div",{className:"calendar-choices",role:"radiogroup","aria-label":"Main calendar",children:Mi.map(d=>c.jsxs("button",{type:"button",role:"radio","aria-checked":d===h,className:d,onClick:()=>i(d),children:[c.jsx("span",{children:at[d]}),c.jsx("small",{children:S7[d]})]},d))})})}),c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-label",children:"Shown alongside"}),c.jsx("p",{className:"form-hint",children:"Turn on one, both or neither"}),Mi.filter(d=>d!==h).map(d=>c.jsx(Nn,{checked:r.enabledCalendars.includes(d),onChange:g=>s(d,g),label:c.jsx("span",{className:`dot ${d}`,children:at[d]}),description:S7[d]},d))]}),c.jsx("div",{className:"settings-card",children:c.jsx(Nn,{checked:r.englishOnly,onChange:d=>o({englishOnly:d}),label:"Everything in English",description:"Month names and numbers in English letters and 0 to 9, for every calendar"})})]})}function z5({calendar:r,phone:o}){const{settings:i,updateSettings:s,updateCalendarSettings:h}=de(),d=i[`${r}Settings`];return c.jsxs("div",{className:"settings-card",children:[i.englishOnly?c.jsx(za,{label:"Language",hint:"“Everything in English” is on. Turn it off under Calendars to show to pick another.",children:c.jsx("span",{})}):c.jsx(za,{label:"Language",children:c.jsx(Ja,{options:k5[r],value:d.language,onChange:g=>h(r,{language:g}),labels:tu})}),r==="hijri"&&c.jsxs(c.Fragment,{children:[c.jsx(za,{label:"A month begins",hint:i.hijriRule==="local"?`When the new moon can be seen by eye from ${i.userLocation.name}`:"By the printed Saudi calendar",children:c.jsx(Ja,{options:["local","umalqura"],value:i.hijriRule,onChange:g=>s({hijriRule:g}),labels:{local:"Local moon",umalqura:"Umm al-Qura"}})}),c.jsx(za,{label:"Move the dates",hint:"In days, if your area announced a different one",children:c.jsx(Ja,{options:["-3","-2","-1","0","1","2","3"],value:String(i.hijriAdjustment),onChange:g=>s({hijriAdjustment:Number(g)}),labels:{"-3":"-3","-2":"-2","-1":"-1",0:"0",1:"+1",2:"+2",3:"+3"}})})]}),r==="panchang"&&c.jsxs(c.Fragment,{children:[c.jsx(za,{label:"A month ends at",hint:i.monthSystem==="purnimanta"?"Purnimanta, used in the north":"Amanta, used in the south and west",children:c.jsx(Ja,{options:["purnimanta","amanta"],value:i.monthSystem,onChange:g=>s({monthSystem:g}),labels:{purnimanta:"Full moon",amanta:"New moon"}})}),c.jsx(za,{label:"Move the lunar day",hint:"If your printed panchang differs",children:c.jsx(Ja,{options:["-2","-1","0","1","2"],value:String(i.panchangAdjustment),onChange:g=>s({panchangAdjustment:Number(g)}),labels:{"-2":"-2","-1":"-1",0:"0",1:"+1",2:"+2"}})})]}),c.jsx(za,{label:"Month title",children:c.jsx(r3,{label:"Month title",value:d.headerFormat,onChange:g=>h(r,{headerFormat:g}),options:C5,labels:D5[r]})}),!o&&c.jsxs(c.Fragment,{children:[c.jsx(za,{label:"Size of the dates",hint:"When this is the main calendar",children:c.jsx(rc,{label:"Size of the dates",value:d.fontSize,onChange:g=>h(r,{fontSize:g}),min:16,max:64})}),c.jsx(za,{label:"Weight",children:c.jsx(Ja,{options:oc,value:d.fontWeight,onChange:g=>h(r,{fontWeight:g}),labels:cc})})]}),c.jsx(za,{label:"Colour",children:c.jsx(bi,{label:"Dates",value:d.textColor,onChange:g=>h(r,{textColor:g})})})]})}function E5(){const{settings:r,updateLocation:o}=de(),[i,s]=O.useState(""),h=i.trim().length>=2?[Y0(i)??[],J0(i)].flat():[],{name:d,latitude:g,longitude:m}=r.userLocation;return c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-label",children:d}),c.jsxs("p",{className:"form-hint",children:[V0(g,m),". Sun, moon, Hijri and Panchang are all worked out for here."]}),c.jsx("input",{className:"field mt-3",type:"search",value:i,onChange:p=>s(p.target.value),placeholder:"Find your city or town","aria-label":"Find your city or town"}),i.trim().length>=2&&h.length===0&&c.jsx("p",{className:"form-hint mt-3",children:"No place by that name. Try the nearest town, or type its latitude and longitude, such as 15.49, 73.83."}),h.length>0&&c.jsx("div",{className:"settings-list mt-3",children:h.map(p=>c.jsxs("button",{type:"button",onClick:()=>{o({name:p.name,latitude:p.latitude,longitude:p.longitude,timezone:p.timezone,timezoneOffset:p.timezoneOffset}),s("")},children:[c.jsx("span",{className:"flex-1",children:p.name}),c.jsx("small",{children:p.country})]},p.id))}),d!==yl.name&&!i&&c.jsx("button",{type:"button",className:"plain-button !px-0",onClick:()=>o(yl),children:"Back to New Delhi"}),c.jsx("p",{className:"form-hint mt-3",children:"2,500 Indian towns and the main cities of every country, all kept in the app. Indian places from GeoNames, CC BY 4.0."})]})}function R5(){const{settings:{pictureHeader:r},updatePictureHeader:o}=de(),i=O.useRef(null),[s,h]=O.useState(""),d=g=>{const m=g.target.files?.[0];if(g.target.value="",!m)return;const p=new FileReader;p.onloadend=()=>h(p.result),p.readAsDataURL(m)};return c.jsxs("div",{className:"settings-card",children:[c.jsx(Nn,{checked:r.enabled,onChange:g=>o({enabled:g}),label:"Show a picture"}),r.enabled&&c.jsxs(c.Fragment,{children:[c.jsxs(za,{label:"Picture",children:[c.jsxs("div",{className:"flex gap-2",children:[c.jsx("button",{type:"button",className:"main-button",onClick:()=>i.current?.click(),children:r.imageData?"Change":"Choose"}),r.imageData&&c.jsx("button",{type:"button",className:"plain-button",onClick:()=>o({imageData:"",enabled:!1}),children:"Remove"})]}),c.jsx("input",{ref:i,type:"file",accept:"image/*",onChange:d,className:"hidden"})]}),c.jsx(za,{label:"Height",children:c.jsx(Ja,{options:["small","medium","large","xlarge"],value:r.height,onChange:g=>o({height:g}),labels:{small:"Small",medium:"Medium",large:"Large",xlarge:"Extra large"}})})]}),c.jsx(Q7,{isOpen:s!=="",imageSource:s,aspectRatio:16/9,onCancel:()=>h(""),onComplete:g=>{o({imageData:g,enabled:!0}),h("")}})]})}const w5=new Set(["new","first-quarter","full","last-quarter"]);function U5({today:r,date:o,days:i,calendars:s,onOpen:h,onPick:d,onEdit:g}){const{settings:m,updateSettings:p}=de(),{events:y}=It(),b=m.userLocation,j=O.useMemo(()=>Ci(o,y,m),[o,y,m]),{sun:A,moon:k,moonTimes:B}=O.useMemo(()=>{const S=E7(o,b);return{sun:S,moonTimes:vc(S.start,b),moon:Ac(S.sunset??S.start+18*36e5)}},[o,b]),{hijri:L,panchang:w}=j,z=s.includes("hijri")?Mc(j,m):null,Y=xn(j,s,m),G=O.useMemo(()=>i.filter(S=>S.isCurrentMonth&&se(S.date)!==se(o)).flatMap(S=>[...xn(S,[m.primaryCalendar],m).map(q=>({date:S.date,name:q.name,mark:q.calendar,color:void 0})),...S.events.map(q=>({date:S.date,name:q.title,mark:"event",color:q.color||"var(--gold-primary)"}))]),[i,o,m]),aa=O.useMemo(()=>i.filter(S=>S.isCurrentMonth).map(S=>({date:S.date,moon:xc(S.date,b)})).filter(S=>w5.has(S.moon.phase)),[i,b]);return c.jsxs("section",{className:"glance","aria-label":"Chosen day",children:[c.jsx(Ja,{options:["day","trackers"],value:m.glance,onChange:S=>p({glance:S}),labels:{day:"Day",trackers:"My trackers"}}),m.glance==="trackers"?c.jsx(F7,{today:r}):c.jsxs(c.Fragment,{children:[c.jsxs("button",{className:"glance-day",onClick:h,children:[c.jsx(xi,{phase:k.phase,angle:k.angle,style:m.moonIconStyle,size:44,south:b.latitude<0}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("strong",{children:k.name}),c.jsxs("small",{children:[k.illumination,"% lit"]}),s.includes("hijri")&&c.jsxs("span",{className:"also hijri",children:[L.day," ",L.monthName," ",L.year]}),s.includes("panchang")&&c.jsxs("span",{className:"also panchang",children:[w.masa.isAdhik&&"Adhik ",w.masa.name," ",w.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",w.tithi.name]})]}),c.jsx("span",{className:"glance-more",children:"Full day ›"})]}),c.jsxs("div",{className:"glance-facts",children:[c.jsxs("span",{children:[c.jsx("small",{children:"Sunrise"}),Oa(A.sunrise,b)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Sunset"}),Oa(A.sunset,b)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Moonrise"}),Oa(B.rise,b)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Moonset"}),Oa(B.set,b)]})]}),z&&c.jsx("p",{className:`sighting ${z.band}`,children:ru[z.band].long}),(Y.length>0||j.events.length>0)&&c.jsxs("div",{className:"glance-list",children:[Y.map(S=>c.jsx("span",{className:`key-day big ${S.calendar}`,children:S.name},S.name)),j.events.map(S=>c.jsxs("button",{onClick:()=>g(S),className:`glance-event ${S.holiday?"holiday":""}`,style:{borderLeftColor:S.color||"var(--gold-primary)"},children:[S.emoji," ",S.title]},S.id))]}),c.jsx("div",{className:"glance-moons",children:aa.map(S=>c.jsxs("button",{onClick:()=>d(S.date),children:[c.jsx(xi,{phase:S.moon.phase,angle:S.moon.angle,style:m.moonIconStyle,size:26,south:b.latitude<0}),c.jsx("span",{children:S.moon.name}),c.jsx("small",{children:S.date.toLocaleDateString("en-US",{day:"numeric",month:"short"})})]},se(S.date)))}),G.length>0&&c.jsxs("div",{className:"glance-ahead",children:[c.jsx("h4",{children:"Also this month"}),G.map(S=>c.jsxs("button",{onClick:()=>d(S.date),children:[c.jsx("i",{className:S.mark,style:{background:S.color}}),c.jsx("span",{className:"flex-1 truncate",children:S.name}),c.jsx("small",{children:S.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"})})]},`${se(S.date)}-${S.name}`))]}),s.length>1&&c.jsx("div",{className:"glance-line",children:c.jsx(V7,{day:j,settings:m,basis:m,calendars:s})})]})]})}const A7={month:"Month",day:"Day",events:"Events",settings:"Settings"};function P5(){const{settings:r,updateSettings:o}=de(),i=q7(),{days:s,basis:h,first:d,last:g,go:m,jump:p,hasToday:y,today:b}=i,[j,A]=O.useState("month"),[k,B]=O.useState(null),[L,w]=O.useState(b),[z,Y]=O.useState(!1),[G,aa]=O.useState(!1),[S,q]=O.useState(null),I=r.primaryCalendar,W=r[`${I}Settings`],J=r.enabledCalendars.filter(V=>V!==I),la=uu({first:d,last:g},I,W.language,W.headerFormat,h),sa=s.filter(V=>V.isCurrentMonth),ra=sa.find(V=>ea(V.date)===ea(L))??sa.find(V=>V.isToday)??sa[0],oa=s.indexOf(ra),Fa=Math.floor(oa/7),$a=oa%7,U=Array.from({length:s.length/7},(V,Ea)=>s.slice(Ea*7,Ea*7+7)),Z=r.monthView==="week",na=!Z&&r.cellShape==="tall",ma=O.useCallback(V=>{w(V),(ea(V)<ea(d)||ea(V)>ea(g))&&p(V)},[d,g,p]),Ma=V=>{ma(V),A("day")},N=()=>ma(new Date),E=V=>Z?ma(pa(ra.date,7*V)):m(V),X=O.useRef(0);O.useEffect(()=>{X.current=ea(ra.date)},[ra]);const Q=O.useCallback(V=>{ea(V)===X.current?(w(V),A("day")):ma(V)},[ma]),ua=[...ra.events.map(V=>({name:`${V.emoji?`${V.emoji} `:""}${V.title}`,color:V.holiday?"var(--holiday)":V.color||"var(--gold-primary)"})),...xn(ra,[I,...J],r).map(V=>({name:V.name,color:`var(--${V.calendar})`}))],ha=O.useRef(null),Sa=V=>({onTouchStart:Ea=>{ha.current={x:Ea.touches[0].clientX,y:Ea.touches[0].clientY}},onTouchEnd:Ea=>{if(!ha.current)return;const ze=Ea.changedTouches[0].clientX-ha.current.x,Sl=Ea.changedTouches[0].clientY-ha.current.y;ha.current=null,Math.abs(ze)>56&&Math.abs(ze)>Math.abs(Sl)*1.8&&V(ze<0?1:-1)}});O.useEffect(()=>{const V=window;return V.__closeTopLayer=()=>{const Ea=document.querySelector("[data-back]");if(S)q(null);else if(z)Y(!1);else if(G)aa(!1);else if(Ea)Ea.click();else if(j==="settings"&&k)B(null);else if(j!=="month")A("month");else return!1;return!0},()=>{delete V.__closeTopLayer}},[S,z,G,k,j]);const te=ea(L)===ea(b);return c.jsxs("div",{className:"phone-app",children:[c.jsxs("div",{className:"phone-stage",children:[c.jsxs("div",{className:`month-page ${na?"roomy":""}`,inert:j!=="month",children:[c.jsxs("header",{className:"soft-head",children:[c.jsxs("div",{className:"soft-bar",children:[c.jsx("div",{className:`view-switch ${Z?"":"second"}`,role:"radiogroup","aria-label":"Show",children:["week","month"].map(V=>c.jsx("button",{type:"button",role:"radio","aria-checked":r.monthView===V,onClick:()=>{w(ra.date),o({monthView:V})},children:V==="week"?"Week":"Month"},V))}),c.jsx("button",{type:"button",onClick:N,className:`today-button ${y&&ra.isToday?"here":""}`,children:"Today"}),c.jsx("button",{type:"button",className:"round",onClick:()=>aa(!0),"aria-label":"Choose calendars",children:c.jsx(Wa,{name:"calendars",size:20})})]}),c.jsxs("div",{className:"soft-date",children:[c.jsx("span",{className:`big-day ${W.language}`,children:jl(ra,I,W.language)},ea(ra.date)),c.jsxs("span",{className:"soft-where",children:[c.jsx("strong",{children:ra.date.toLocaleDateString("en-US",{weekday:"long"})}),c.jsxs("span",{className:"soft-month",children:[c.jsx("button",{type:"button",onClick:()=>E(-1),"aria-label":Z?"Previous week":"Previous month",children:c.jsx(Wa,{name:"back",size:18})}),c.jsxs("button",{type:"button",onClick:()=>Y(!0),className:W.language,"aria-label":`${la.months} ${la.year}, choose a month`,children:[la.months," ",la.year]}),c.jsx("button",{type:"button",onClick:()=>E(1),"aria-label":Z?"Next week":"Next month",children:c.jsx(Wa,{name:"next",size:18})})]})]})]}),J.length>0&&c.jsx("p",{className:"soft-others",children:J.map(V=>{const{language:Ea}=r[`${V}Settings`];return c.jsxs("span",{className:`${V} ${Ea}`,children:[jl(ra,V,Ea)," ",V==="panchang"&&`${Di(ra.panchang.tithi.paksha,Ea)} `,du(ra,V,Ea)]},V)})})]}),c.jsxs("main",{className:"track",id:"calendar-export-root","data-export-name":se(d).slice(0,7),style:{"--rows":U.length,"--least":`${46+21*J.length}px`},...Sa(E),children:[c.jsxs("h2",{className:`export-title ${W.language}`,children:[la.months," ",la.year]}),c.jsx("div",{className:"track-names",children:J7(r.firstDayOfWeek).map(V=>c.jsx("span",{children:k7.english.short[V]},V))}),c.jsxs("div",{className:`track-days ${Z?"week":r.cellShape}`,children:[c.jsx("i",{className:"puck","aria-hidden":!0,style:{transform:`translate(${$a*100}%, ${Z?0:Fa*100}%)`}}),c.jsx("div",{className:i.direction>0?"from-right":"from-left",children:U.map((V,Ea)=>c.jsx("div",{className:`track-week ${Z&&Ea!==Fa?"folded":""}`,inert:Z&&Ea!==Fa,children:V.map(ze=>c.jsx(H5,{day:ze,settings:r,others:J,onSelect:Q,chosen:ze===ra},se(ze.date)))},se(V[0].date)))},d.getTime())]})]}),c.jsxs("div",{className:"planned",children:[c.jsxs("button",{type:"button",className:"planned-text",onClick:()=>Ma(ra.date),children:[ua.length>0&&c.jsx("i",{style:{background:ua[0].color}}),c.jsx("span",{children:ua[0]?.name??"Nothing planned"}),ua.length>1&&c.jsxs("small",{children:["+",ua.length-1," more"]})]}),c.jsx("button",{type:"button",className:"planned-add","aria-label":`Add an event on ${ra.date.toLocaleDateString("en-US",{day:"numeric",month:"long"})}`,onClick:()=>{w(ra.date),q("new")},children:c.jsx(Wa,{name:"add"})})]}),!na&&c.jsx(U5,{date:ra.date,days:s,calendars:r.enabledCalendars,today:b,onOpen:()=>Ma(ra.date),onPick:ma,onEdit:q})]}),j!=="month"&&c.jsxs("div",{className:"phone-page",children:[j==="day"&&c.jsxs("div",{...Sa(V=>ma(pa(L,V))),className:"min-h-full",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("h2",{children:L.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short",year:L.getFullYear()===b.getFullYear()?void 0:"numeric"})}),c.jsx("button",{type:"button",onClick:N,className:`today-button ${te?"here":""}`,children:"Today"}),c.jsx("button",{type:"button",onClick:()=>ma(pa(L,-1)),"aria-label":"Previous day",className:"round",children:c.jsx(Wa,{name:"back"})}),c.jsx("button",{type:"button",onClick:()=>ma(pa(L,1)),"aria-label":"Next day",className:"round",children:c.jsx(Wa,{name:"next"})})]}),c.jsx(Z7,{date:L,onAddEvent:()=>q("new"),onEditEvent:q})]}),j==="events"&&c.jsx($7,{today:b,onDay:Ma,onAdd:()=>q("new"),onEdit:q,onHolidays:()=>{B("holidays"),A("settings")}}),j==="settings"&&c.jsx(af,{phone:!0,page:k,onPage:B})]},j==="settings"?`settings-${k}`:j)]}),c.jsx("nav",{className:"tab-bar","aria-label":"Main",children:Object.keys(A7).map(V=>c.jsxs("button",{type:"button","aria-current":j===V?"page":void 0,onClick:()=>{B(null),V==="day"&&j==="month"&&w(ra.date),A(V)},children:[c.jsx("span",{children:c.jsx(Wa,{name:V})}),A7[V]]},V))}),G&&c.jsx("div",{className:"modal-overlay sheet-overlay",onClick:()=>aa(!1),children:c.jsxs("div",{className:"sheet",role:"dialog","aria-label":"Choose calendars",onClick:V=>V.stopPropagation(),children:[c.jsxs("div",{className:"picker-head",children:[c.jsx("h3",{children:"Calendars"}),c.jsx("button",{type:"button",className:"round",onClick:()=>aa(!1),"aria-label":"Close",children:c.jsx(Wa,{name:"close",size:20})})]}),c.jsx(ef,{})]})}),z&&c.jsx(L7,{settings:r,basis:h,span:{first:d,last:g},onPick:p,onClose:()=>Y(!1)}),c.jsx(W7,{isOpen:S!==null,onClose:()=>q(null),selectedDate:L,editEvent:S==="new"?null:S})]})}const O5=new Set(["new","first-quarter","full","last-quarter"]),G5=(r,o)=>o==="hindi"?r==="shukla"?"शु":"कृ":r==="shukla"?"S":"K",H5=O.memo(function({day:o,settings:i,others:s,onSelect:h,chosen:d}){const g=i.primaryCalendar,m=i[`${g}Settings`],p=i.userLocation,y=xc(o.date,p),b=xn(o,[g,...s],i),j=o.events.filter(k=>k.holiday),A=j.length?"var(--holiday)":fu(_7(o.dayOfWeek,i.weekdayColors)||m.textColor,i.theme)||void 0;return c.jsxs("button",{onClick:()=>h(o.date),"aria-current":o.isToday?"date":void 0,"aria-label":[o.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),...j.map(k=>k.title),...b.map(k=>k.name)].join(", "),className:`phone-day ${d?"chosen":""} ${o.isToday?"today":""} ${o.isCurrentMonth?"":"other-month"}`,children:[O5.has(y.phase)&&c.jsx("span",{className:"phone-moon",children:c.jsx(xi,{phase:y.phase,angle:y.angle,style:i.moonIconStyle,size:11,south:p.latitude<0})}),c.jsx("span",{className:`phone-main ${m.language}`,style:{color:A},children:jl(o,g,m.language)}),g==="panchang"&&c.jsx("span",{className:"phone-half",children:Di(o.panchang.tithi.paksha,m.language)}),c.jsx("span",{className:"phone-others",children:s.map(k=>{const B=i[`${k}Settings`],L=Sc(o,k,i);return c.jsxs("span",{className:`phone-other ${k} ${B.language} ${L?"opens":""}`,children:[jl(o,k,B.language),k==="panchang"&&c.jsxs("small",{children:[" ",G5(o.panchang.tithi.paksha,B.language)]})]},k)})}),c.jsxs("span",{className:"phone-dots",children:[b.map(k=>c.jsx("i",{className:k.calendar},k.name)),o.events.slice(0,3).map(k=>c.jsx("i",{style:{background:k.color||"var(--gold-primary)"}},k.id))]})]})}),Wo={day:"Day",events:"Events",settings:"Settings"};function L5(){const{settings:r,toggleTheme:o}=de(),i=Y7(),[s,h]=O.useState("day"),[d,g]=O.useState(null),[m,p]=O.useState(i),[y,b]=O.useState(null),j=A=>{p(new Date(A)),h("day")};return c.jsxs("div",{className:"h-screen flex flex-col relative z-10",children:[c.jsxs("header",{className:"top-bar no-print",children:[c.jsx("h1",{children:"Celestial Calendar"}),c.jsx("nav",{"aria-label":"Panels",children:Object.keys(Wo).map(A=>c.jsxs("button",{type:"button","aria-pressed":s===A,onClick:()=>{g(null),h(s===A&&!(A==="settings"&&d)?null:A)},children:[c.jsx(Wa,{name:A,size:18}),Wo[A]]},A))}),c.jsx("button",{type:"button",className:"round",onClick:o,"aria-label":r.theme==="dark"?"Use the light theme":"Use the dark theme",children:c.jsx(Wa,{name:r.theme==="dark"?"light":"dark",size:20})})]}),c.jsxs("main",{className:"flex flex-1 min-h-0",children:[s&&c.jsxs("aside",{className:"side-panel no-print","aria-label":Wo[s],children:[s==="day"&&c.jsx(Z7,{date:m,onAddEvent:()=>b("new"),onEditEvent:b}),s==="events"&&c.jsx($7,{today:i,onDay:j,onAdd:()=>b("new"),onEdit:b,onHolidays:()=>{h("settings"),g("holidays")}}),s==="settings"&&c.jsx(af,{page:d,onPage:g})]}),c.jsx("div",{className:"flex-1 min-w-0 overflow-y-auto p-5",children:c.jsx("div",{className:"max-w-6xl mx-auto",id:"calendar-export-root",children:c.jsx(S3,{onDaySelect:j,selectedDate:m,onCalendars:()=>{h("settings"),g("calendars")}})})})]}),c.jsx(W7,{isOpen:y!==null,onClose:()=>b(null),selectedDate:m,editEvent:y==="new"?null:y})]})}function _5(){const r="(max-width: 1023px)",[o,i]=O.useState(()=>window.matchMedia(r).matches);return O.useEffect(()=>{const s=window.matchMedia(r),h=d=>i(d.matches);return s.addEventListener("change",h),()=>s.removeEventListener("change",h)},[]),o}function J5(){return _5()?c.jsx(P5,{}):c.jsx(L5,{})}function Y5(){return c.jsx($0,{children:c.jsx(a8,{children:c.jsx(J5,{})})})}U0.createRoot(document.getElementById("root")).render(c.jsx(O.StrictMode,{children:c.jsx(Y5,{})}));export{I7 as _,q5 as c,T0 as g};
