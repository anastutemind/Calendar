(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))s(h);new MutationObserver(h=>{for(const d of h)if(d.type==="childList")for(const m of d.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&s(m)}).observe(document,{childList:!0,subtree:!0});function l(h){const d={};return h.integrity&&(d.integrity=h.integrity),h.referrerPolicy&&(d.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?d.credentials="include":h.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(h){if(h.ep)return;h.ep=!0;const d=l(h);fetch(h.href,d)}})();var d6=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function _0(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var qo={exports:{}},Bi={};var O2;function Y0(){if(O2)return Bi;O2=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function l(s,h,d){var m=null;if(d!==void 0&&(m=""+d),h.key!==void 0&&(m=""+h.key),"key"in h){d={};for(var g in h)g!=="key"&&(d[g]=h[g])}else d=h;return h=d.ref,{$$typeof:r,type:s,key:m,ref:h!==void 0?h:null,props:d}}return Bi.Fragment=o,Bi.jsx=l,Bi.jsxs=l,Bi}var G2;function J0(){return G2||(G2=1,qo.exports=Y0()),qo.exports}var c=J0(),Vo={exports:{}},ca={};var H2;function q0(){if(H2)return ca;H2=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),m=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),j=Symbol.for("react.activity"),M=Symbol.iterator;function T(x){return x===null||typeof x!="object"?null:(x=M&&x[M]||x["@@iterator"],typeof x=="function"?x:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,G={};function D(x,A,q){this.props=x,this.context=A,this.refs=G,this.updater=q||C}D.prototype.isReactComponent={},D.prototype.setState=function(x,A){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,A,"setState")},D.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function V(){}V.prototype=D.prototype;function O(x,A,q){this.props=x,this.context=A,this.refs=G,this.updater=q||C}var W=O.prototype=new V;W.constructor=O,L(W,D.prototype),W.isPureReactComponent=!0;var z=Array.isArray;function E(){}var $={H:null,A:null,T:null,S:null},I=Object.prototype.hasOwnProperty;function pa(x,A,q){var Z=q.ref;return{$$typeof:r,type:x,key:A,ref:Z!==void 0?Z:null,props:q}}function ma(x,A){return pa(x.type,A,x.props)}function Y(x){return typeof x=="object"&&x!==null&&x.$$typeof===r}function ea(x){var A={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(q){return A[q]})}var Na=/\/+/g;function Aa(x,A){return typeof x=="object"&&x!==null&&x.key!=null?ea(""+x.key):A.toString(36)}function ua(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(E,E):(x.status="pending",x.then(function(A){x.status==="pending"&&(x.status="fulfilled",x.value=A)},function(A){x.status==="pending"&&(x.status="rejected",x.reason=A)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function P(x,A,q,Z,la){var sa=typeof x;(sa==="undefined"||sa==="boolean")&&(x=null);var fa=!1;if(x===null)fa=!0;else switch(sa){case"bigint":case"string":case"number":fa=!0;break;case"object":switch(x.$$typeof){case r:case o:fa=!0;break;case b:return fa=x._init,P(fa(x._payload),A,q,Z,la)}}if(fa)return la=la(x),fa=Z===""?"."+Aa(x,0):Z,z(la)?(q="",fa!=null&&(q=fa.replace(Na,"$&/")+"/"),P(la,A,q,"",function(pe){return pe})):la!=null&&(Y(la)&&(la=ma(la,q+(la.key==null||x&&x.key===la.key?"":(""+la.key).replace(Na,"$&/")+"/")+fa)),A.push(la)),1;fa=0;var Ga=Z===""?".":Z+":";if(z(x))for(var wa=0;wa<x.length;wa++)Z=x[wa],sa=Ga+Aa(Z,wa),fa+=P(Z,A,q,sa,la);else if(wa=T(x),typeof wa=="function")for(x=wa.call(x),wa=0;!(Z=x.next()).done;)Z=Z.value,sa=Ga+Aa(Z,wa++),fa+=P(Z,A,q,sa,la);else if(sa==="object"){if(typeof x.then=="function")return P(ua(x),A,q,Z,la);throw A=String(x),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.")}return fa}function Q(x,A,q){if(x==null)return x;var Z=[],la=0;return P(x,Z,"","",function(sa){return A.call(q,sa,la++)}),Z}function aa(x){if(x._status===-1){var A=x._result;A=A(),A.then(function(q){(x._status===0||x._status===-1)&&(x._status=1,x._result=q)},function(q){(x._status===0||x._status===-1)&&(x._status=2,x._result=q)}),x._status===-1&&(x._status=0,x._result=A)}if(x._status===1)return x._result.default;throw x._result}var oa=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var A=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(A))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)},xa={map:Q,forEach:function(x,A,q){Q(x,function(){A.apply(this,arguments)},q)},count:function(x){var A=0;return Q(x,function(){A++}),A},toArray:function(x){return Q(x,function(A){return A})||[]},only:function(x){if(!Y(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};return ca.Activity=j,ca.Children=xa,ca.Component=D,ca.Fragment=l,ca.Profiler=h,ca.PureComponent=O,ca.StrictMode=s,ca.Suspense=p,ca.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$,ca.__COMPILER_RUNTIME={__proto__:null,c:function(x){return $.H.useMemoCache(x)}},ca.cache=function(x){return function(){return x.apply(null,arguments)}},ca.cacheSignal=function(){return null},ca.cloneElement=function(x,A,q){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var Z=L({},x.props),la=x.key;if(A!=null)for(sa in A.key!==void 0&&(la=""+A.key),A)!I.call(A,sa)||sa==="key"||sa==="__self"||sa==="__source"||sa==="ref"&&A.ref===void 0||(Z[sa]=A[sa]);var sa=arguments.length-2;if(sa===1)Z.children=q;else if(1<sa){for(var fa=Array(sa),Ga=0;Ga<sa;Ga++)fa[Ga]=arguments[Ga+2];Z.children=fa}return pa(x.type,la,Z)},ca.createContext=function(x){return x={$$typeof:m,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:d,_context:x},x},ca.createElement=function(x,A,q){var Z,la={},sa=null;if(A!=null)for(Z in A.key!==void 0&&(sa=""+A.key),A)I.call(A,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(la[Z]=A[Z]);var fa=arguments.length-2;if(fa===1)la.children=q;else if(1<fa){for(var Ga=Array(fa),wa=0;wa<fa;wa++)Ga[wa]=arguments[wa+2];la.children=Ga}if(x&&x.defaultProps)for(Z in fa=x.defaultProps,fa)la[Z]===void 0&&(la[Z]=fa[Z]);return pa(x,sa,la)},ca.createRef=function(){return{current:null}},ca.forwardRef=function(x){return{$$typeof:g,render:x}},ca.isValidElement=Y,ca.lazy=function(x){return{$$typeof:b,_payload:{_status:-1,_result:x},_init:aa}},ca.memo=function(x,A){return{$$typeof:y,type:x,compare:A===void 0?null:A}},ca.startTransition=function(x){var A=$.T,q={};$.T=q;try{var Z=x(),la=$.S;la!==null&&la(q,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(E,oa)}catch(sa){oa(sa)}finally{A!==null&&q.types!==null&&(A.types=q.types),$.T=A}},ca.unstable_useCacheRefresh=function(){return $.H.useCacheRefresh()},ca.use=function(x){return $.H.use(x)},ca.useActionState=function(x,A,q){return $.H.useActionState(x,A,q)},ca.useCallback=function(x,A){return $.H.useCallback(x,A)},ca.useContext=function(x){return $.H.useContext(x)},ca.useDebugValue=function(){},ca.useDeferredValue=function(x,A){return $.H.useDeferredValue(x,A)},ca.useEffect=function(x,A){return $.H.useEffect(x,A)},ca.useEffectEvent=function(x){return $.H.useEffectEvent(x)},ca.useId=function(){return $.H.useId()},ca.useImperativeHandle=function(x,A,q){return $.H.useImperativeHandle(x,A,q)},ca.useInsertionEffect=function(x,A){return $.H.useInsertionEffect(x,A)},ca.useLayoutEffect=function(x,A){return $.H.useLayoutEffect(x,A)},ca.useMemo=function(x,A){return $.H.useMemo(x,A)},ca.useOptimistic=function(x,A){return $.H.useOptimistic(x,A)},ca.useReducer=function(x,A,q){return $.H.useReducer(x,A,q)},ca.useRef=function(x){return $.H.useRef(x)},ca.useState=function(x){return $.H.useState(x)},ca.useSyncExternalStore=function(x,A,q){return $.H.useSyncExternalStore(x,A,q)},ca.useTransition=function(){return $.H.useTransition()},ca.version="19.2.3",ca}var L2;function kc(){return L2||(L2=1,Vo.exports=q0()),Vo.exports}var w=kc(),Zo={exports:{}},Ki={},Xo={exports:{}},Qo={};var _2;function V0(){return _2||(_2=1,(function(r){function o(P,Q){var aa=P.length;P.push(Q);a:for(;0<aa;){var oa=aa-1>>>1,xa=P[oa];if(0<h(xa,Q))P[oa]=Q,P[aa]=xa,aa=oa;else break a}}function l(P){return P.length===0?null:P[0]}function s(P){if(P.length===0)return null;var Q=P[0],aa=P.pop();if(aa!==Q){P[0]=aa;a:for(var oa=0,xa=P.length,x=xa>>>1;oa<x;){var A=2*(oa+1)-1,q=P[A],Z=A+1,la=P[Z];if(0>h(q,aa))Z<xa&&0>h(la,q)?(P[oa]=la,P[Z]=aa,oa=Z):(P[oa]=q,P[A]=aa,oa=A);else if(Z<xa&&0>h(la,aa))P[oa]=la,P[Z]=aa,oa=Z;else break a}}return Q}function h(P,Q){var aa=P.sortIndex-Q.sortIndex;return aa!==0?aa:P.id-Q.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;r.unstable_now=function(){return d.now()}}else{var m=Date,g=m.now();r.unstable_now=function(){return m.now()-g}}var p=[],y=[],b=1,j=null,M=3,T=!1,C=!1,L=!1,G=!1,D=typeof setTimeout=="function"?setTimeout:null,V=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function W(P){for(var Q=l(y);Q!==null;){if(Q.callback===null)s(y);else if(Q.startTime<=P)s(y),Q.sortIndex=Q.expirationTime,o(p,Q);else break;Q=l(y)}}function z(P){if(L=!1,W(P),!C)if(l(p)!==null)C=!0,E||(E=!0,ea());else{var Q=l(y);Q!==null&&ua(z,Q.startTime-P)}}var E=!1,$=-1,I=5,pa=-1;function ma(){return G?!0:!(r.unstable_now()-pa<I)}function Y(){if(G=!1,E){var P=r.unstable_now();pa=P;var Q=!0;try{a:{C=!1,L&&(L=!1,V($),$=-1),T=!0;var aa=M;try{e:{for(W(P),j=l(p);j!==null&&!(j.expirationTime>P&&ma());){var oa=j.callback;if(typeof oa=="function"){j.callback=null,M=j.priorityLevel;var xa=oa(j.expirationTime<=P);if(P=r.unstable_now(),typeof xa=="function"){j.callback=xa,W(P),Q=!0;break e}j===l(p)&&s(p),W(P)}else s(p);j=l(p)}if(j!==null)Q=!0;else{var x=l(y);x!==null&&ua(z,x.startTime-P),Q=!1}}break a}finally{j=null,M=aa,T=!1}Q=void 0}}finally{Q?ea():E=!1}}}var ea;if(typeof O=="function")ea=function(){O(Y)};else if(typeof MessageChannel<"u"){var Na=new MessageChannel,Aa=Na.port2;Na.port1.onmessage=Y,ea=function(){Aa.postMessage(null)}}else ea=function(){D(Y,0)};function ua(P,Q){$=D(function(){P(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(P){P.callback=null},r.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<P?Math.floor(1e3/P):5},r.unstable_getCurrentPriorityLevel=function(){return M},r.unstable_next=function(P){switch(M){case 1:case 2:case 3:var Q=3;break;default:Q=M}var aa=M;M=Q;try{return P()}finally{M=aa}},r.unstable_requestPaint=function(){G=!0},r.unstable_runWithPriority=function(P,Q){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var aa=M;M=P;try{return Q()}finally{M=aa}},r.unstable_scheduleCallback=function(P,Q,aa){var oa=r.unstable_now();switch(typeof aa=="object"&&aa!==null?(aa=aa.delay,aa=typeof aa=="number"&&0<aa?oa+aa:oa):aa=oa,P){case 1:var xa=-1;break;case 2:xa=250;break;case 5:xa=1073741823;break;case 4:xa=1e4;break;default:xa=5e3}return xa=aa+xa,P={id:b++,callback:Q,priorityLevel:P,startTime:aa,expirationTime:xa,sortIndex:-1},aa>oa?(P.sortIndex=aa,o(y,P),l(p)===null&&P===l(y)&&(L?(V($),$=-1):L=!0,ua(z,aa-oa))):(P.sortIndex=xa,o(p,P),C||T||(C=!0,E||(E=!0,ea()))),P},r.unstable_shouldYield=ma,r.unstable_wrapCallback=function(P){var Q=M;return function(){var aa=M;M=Q;try{return P.apply(this,arguments)}finally{M=aa}}}})(Qo)),Qo}var Y2;function Z0(){return Y2||(Y2=1,Xo.exports=V0()),Xo.exports}var Wo={exports:{}},de={};var J2;function X0(){if(J2)return de;J2=1;var r=kc();function o(p){var y="https://react.dev/errors/"+p;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)y+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+p+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(){}var s={d:{f:l,r:function(){throw Error(o(522))},D:l,C:l,L:l,m:l,X:l,S:l,M:l},p:0,findDOMNode:null},h=Symbol.for("react.portal");function d(p,y,b){var j=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:j==null?null:""+j,children:p,containerInfo:y,implementation:b}}var m=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(p,y){if(p==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return de.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,de.createPortal=function(p,y){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(o(299));return d(p,y,null,b)},de.flushSync=function(p){var y=m.T,b=s.p;try{if(m.T=null,s.p=2,p)return p()}finally{m.T=y,s.p=b,s.d.f()}},de.preconnect=function(p,y){typeof p=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,s.d.C(p,y))},de.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},de.preinit=function(p,y){if(typeof p=="string"&&y&&typeof y.as=="string"){var b=y.as,j=g(b,y.crossOrigin),M=typeof y.integrity=="string"?y.integrity:void 0,T=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;b==="style"?s.d.S(p,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:j,integrity:M,fetchPriority:T}):b==="script"&&s.d.X(p,{crossOrigin:j,integrity:M,fetchPriority:T,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},de.preinitModule=function(p,y){if(typeof p=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var b=g(y.as,y.crossOrigin);s.d.M(p,{crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&s.d.M(p)},de.preload=function(p,y){if(typeof p=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var b=y.as,j=g(b,y.crossOrigin);s.d.L(p,b,{crossOrigin:j,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},de.preloadModule=function(p,y){if(typeof p=="string")if(y){var b=g(y.as,y.crossOrigin);s.d.m(p,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else s.d.m(p)},de.requestFormReset=function(p){s.d.r(p)},de.unstable_batchedUpdates=function(p,y){return p(y)},de.useFormState=function(p,y,b){return m.H.useFormState(p,y,b)},de.useFormStatus=function(){return m.H.useHostTransitionStatus()},de.version="19.2.3",de}var q2;function Q0(){if(q2)return Wo.exports;q2=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),Wo.exports=X0(),Wo.exports}var V2;function W0(){if(V2)return Ki;V2=1;var r=Z0(),o=kc(),l=Q0();function s(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function d(a){var e=a,t=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;while(a)}return e.tag===3?t:null}function m(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function g(a){if(a.tag===31){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function p(a){if(d(a)!==a)throw Error(s(188))}function y(a){var e=a.alternate;if(!e){if(e=d(a),e===null)throw Error(s(188));return e!==a?null:a}for(var t=a,n=e;;){var i=t.return;if(i===null)break;var u=i.alternate;if(u===null){if(n=i.return,n!==null){t=n;continue}break}if(i.child===u.child){for(u=i.child;u;){if(u===t)return p(i),a;if(u===n)return p(i),e;u=u.sibling}throw Error(s(188))}if(t.return!==n.return)t=i,n=u;else{for(var f=!1,v=i.child;v;){if(v===t){f=!0,t=i,n=u;break}if(v===n){f=!0,n=i,t=u;break}v=v.sibling}if(!f){for(v=u.child;v;){if(v===t){f=!0,t=u,n=i;break}if(v===n){f=!0,n=u,t=i;break}v=v.sibling}if(!f)throw Error(s(189))}}if(t.alternate!==n)throw Error(s(190))}if(t.tag!==3)throw Error(s(188));return t.stateNode.current===t?a:e}function b(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=b(a),e!==null)return e;a=a.sibling}return null}var j=Object.assign,M=Symbol.for("react.element"),T=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),V=Symbol.for("react.consumer"),O=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),E=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),I=Symbol.for("react.lazy"),pa=Symbol.for("react.activity"),ma=Symbol.for("react.memo_cache_sentinel"),Y=Symbol.iterator;function ea(a){return a===null||typeof a!="object"?null:(a=Y&&a[Y]||a["@@iterator"],typeof a=="function"?a:null)}var Na=Symbol.for("react.client.reference");function Aa(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===Na?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case L:return"Fragment";case D:return"Profiler";case G:return"StrictMode";case z:return"Suspense";case E:return"SuspenseList";case pa:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case C:return"Portal";case O:return a.displayName||"Context";case V:return(a._context.displayName||"Context")+".Consumer";case W:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case $:return e=a.displayName||null,e!==null?e:Aa(a.type)||"Memo";case I:e=a._payload,a=a._init;try{return Aa(a(e))}catch{}}return null}var ua=Array.isArray,P=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,aa={pending:!1,data:null,method:null,action:null},oa=[],xa=-1;function x(a){return{current:a}}function A(a){0>xa||(a.current=oa[xa],oa[xa]=null,xa--)}function q(a,e){xa++,oa[xa]=a.current,a.current=e}var Z=x(null),la=x(null),sa=x(null),fa=x(null);function Ga(a,e){switch(q(sa,e),q(la,a),q(Z,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?u2(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=u2(e),a=s2(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}A(Z),q(Z,a)}function wa(){A(Z),A(la),A(sa)}function pe(a){a.memoizedState!==null&&q(fa,a);var e=Z.current,t=s2(e,a.type);e!==t&&(q(la,a),q(Z,t))}function Ie(a){la.current===a&&(A(Z),A(la)),fa.current===a&&(A(fa),Ti._currentValue=aa)}var Gn,Hn;function ut(a){if(Gn===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Gn=e&&e[1]||"",Hn=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Gn+a+Hn}var Ln=!1;function sn(a,e){if(!a||Ln)return"";Ln=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var J=function(){throw Error()};if(Object.defineProperty(J.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(J,[])}catch(U){var R=U}Reflect.construct(a,[],J)}else{try{J.call()}catch(U){R=U}a.call(J.prototype)}}else{try{throw Error()}catch(U){R=U}(J=a())&&typeof J.catch=="function"&&J.catch(function(){})}}catch(U){if(U&&R&&typeof U.stack=="string")return[U.stack,R.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=n.DetermineComponentFrameRoot(),f=u[0],v=u[1];if(f&&v){var S=f.split(`
`),K=v.split(`
`);for(i=n=0;n<S.length&&!S[n].includes("DetermineComponentFrameRoot");)n++;for(;i<K.length&&!K[i].includes("DetermineComponentFrameRoot");)i++;if(n===S.length||i===K.length)for(n=S.length-1,i=K.length-1;1<=n&&0<=i&&S[n]!==K[i];)i--;for(;1<=n&&0<=i;n--,i--)if(S[n]!==K[i]){if(n!==1||i!==1)do if(n--,i--,0>i||S[n]!==K[i]){var H=`
`+S[n].replace(" at new "," at ");return a.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",a.displayName)),H}while(1<=n&&0<=i);break}}}finally{Ln=!1,Error.prepareStackTrace=t}return(t=a?a.displayName||a.name:"")?ut(t):""}function Ku(a,e){switch(a.tag){case 26:case 27:case 5:return ut(a.type);case 16:return ut("Lazy");case 13:return a.child!==e&&e!==null?ut("Suspense Fallback"):ut("Suspense");case 19:return ut("SuspenseList");case 0:case 15:return sn(a.type,!1);case 11:return sn(a.type.render,!1);case 1:return sn(a.type,!0);case 31:return ut("Activity");default:return""}}function X(a){try{var e="",t=null;do e+=Ku(a,t),t=a,a=a.return;while(a);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var ya=Object.prototype.hasOwnProperty,Ka=r.unstable_scheduleCallback,st=r.unstable_cancelCallback,jf=r.unstable_shouldYield,Mf=r.unstable_requestPaint,xe=r.unstable_now,Sf=r.unstable_getCurrentPriorityLevel,Gc=r.unstable_ImmediatePriority,Hc=r.unstable_UserBlockingPriority,Ji=r.unstable_NormalPriority,Af=r.unstable_LowPriority,Lc=r.unstable_IdlePriority,xf=r.log,Nf=r.unstable_setDisableYieldValue,Ol=null,Ne=null;function Kt(a){if(typeof xf=="function"&&Nf(a),Ne&&typeof Ne.setStrictMode=="function")try{Ne.setStrictMode(Ol,a)}catch{}}var Te=Math.clz32?Math.clz32:Cf,Tf=Math.log,kf=Math.LN2;function Cf(a){return a>>>=0,a===0?32:31-(Tf(a)/kf|0)|0}var qi=256,Vi=262144,Zi=4194304;function on(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return a&261888;case 262144:case 524288:case 1048576:case 2097152:return a&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function Xi(a,e,t){var n=a.pendingLanes;if(n===0)return 0;var i=0,u=a.suspendedLanes,f=a.pingedLanes;a=a.warmLanes;var v=n&134217727;return v!==0?(n=v&~u,n!==0?i=on(n):(f&=v,f!==0?i=on(f):t||(t=v&~a,t!==0&&(i=on(t))))):(v=n&~u,v!==0?i=on(v):f!==0?i=on(f):t||(t=n&~a,t!==0&&(i=on(t)))),i===0?0:e!==0&&e!==i&&(e&u)===0&&(u=i&-i,t=e&-e,u>=t||u===32&&(t&4194048)!==0)?e:i}function Gl(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function Df(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _c(){var a=Zi;return Zi<<=1,(Zi&62914560)===0&&(Zi=4194304),a}function zu(a){for(var e=[],t=0;31>t;t++)e.push(a);return e}function Hl(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function Bf(a,e,t,n,i,u){var f=a.pendingLanes;a.pendingLanes=t,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=t,a.entangledLanes&=t,a.errorRecoveryDisabledLanes&=t,a.shellSuspendCounter=0;var v=a.entanglements,S=a.expirationTimes,K=a.hiddenUpdates;for(t=f&~t;0<t;){var H=31-Te(t),J=1<<H;v[H]=0,S[H]=-1;var R=K[H];if(R!==null)for(K[H]=null,H=0;H<R.length;H++){var U=R[H];U!==null&&(U.lane&=-536870913)}t&=~J}n!==0&&Yc(a,n,0),u!==0&&i===0&&a.tag!==0&&(a.suspendedLanes|=u&~(f&~e))}function Yc(a,e,t){a.pendingLanes|=e,a.suspendedLanes&=~e;var n=31-Te(e);a.entangledLanes|=e,a.entanglements[n]=a.entanglements[n]|1073741824|t&261930}function Jc(a,e){var t=a.entangledLanes|=e;for(a=a.entanglements;t;){var n=31-Te(t),i=1<<n;i&e|a[n]&e&&(a[n]|=e),t&=~i}}function qc(a,e){var t=e&-e;return t=(t&42)!==0?1:Eu(t),(t&(a.suspendedLanes|e))!==0?0:t}function Eu(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Ru(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function Vc(){var a=Q.p;return a!==0?a:(a=window.event,a===void 0?32:K2(a.type))}function Zc(a,e){var t=Q.p;try{return Q.p=a,e()}finally{Q.p=t}}var zt=Math.random().toString(36).slice(2),re="__reactFiber$"+zt,ye="__reactProps$"+zt,_n="__reactContainer$"+zt,wu="__reactEvents$"+zt,Kf="__reactListeners$"+zt,zf="__reactHandles$"+zt,Xc="__reactResources$"+zt,Ll="__reactMarker$"+zt;function Uu(a){delete a[re],delete a[ye],delete a[wu],delete a[Kf],delete a[zf]}function Yn(a){var e=a[re];if(e)return e;for(var t=a.parentNode;t;){if(e=t[_n]||t[re]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(a=g2(a);a!==null;){if(t=a[re])return t;a=g2(a)}return e}a=t,t=a.parentNode}return null}function Jn(a){if(a=a[re]||a[_n]){var e=a.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return a}return null}function _l(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(s(33))}function qn(a){var e=a[Xc];return e||(e=a[Xc]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function te(a){a[Ll]=!0}var Qc=new Set,Wc={};function cn(a,e){Vn(a,e),Vn(a+"Capture",e)}function Vn(a,e){for(Wc[a]=e,a=0;a<e.length;a++)Qc.add(e[a])}var Ef=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$c={},Fc={};function Rf(a){return ya.call(Fc,a)?!0:ya.call($c,a)?!1:Ef.test(a)?Fc[a]=!0:($c[a]=!0,!1)}function Qi(a,e,t){if(Rf(e))if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+t)}}function Wi(a,e,t){if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+t)}}function ot(a,e,t,n){if(n===null)a.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(t);return}a.setAttributeNS(e,t,""+n)}}function we(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function Ic(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function wf(a,e,t){var n=Object.getOwnPropertyDescriptor(a.constructor.prototype,e);if(!a.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,u=n.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return i.call(this)},set:function(f){t=""+f,u.call(this,f)}}),Object.defineProperty(a,e,{enumerable:n.enumerable}),{getValue:function(){return t},setValue:function(f){t=""+f},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function Pu(a){if(!a._valueTracker){var e=Ic(a)?"checked":"value";a._valueTracker=wf(a,e,""+a[e])}}function ah(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var t=e.getValue(),n="";return a&&(n=Ic(a)?a.checked?"true":"false":a.value),a=n,a!==t?(e.setValue(a),!0):!1}function $i(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var Uf=/[\n"\\]/g;function Ue(a){return a.replace(Uf,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Ou(a,e,t,n,i,u,f,v){a.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?a.type=f:a.removeAttribute("type"),e!=null?f==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+we(e)):a.value!==""+we(e)&&(a.value=""+we(e)):f!=="submit"&&f!=="reset"||a.removeAttribute("value"),e!=null?Gu(a,f,we(e)):t!=null?Gu(a,f,we(t)):n!=null&&a.removeAttribute("value"),i==null&&u!=null&&(a.defaultChecked=!!u),i!=null&&(a.checked=i&&typeof i!="function"&&typeof i!="symbol"),v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?a.name=""+we(v):a.removeAttribute("name")}function eh(a,e,t,n,i,u,f,v){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(a.type=u),e!=null||t!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){Pu(a);return}t=t!=null?""+we(t):"",e=e!=null?""+we(e):t,v||e===a.value||(a.value=e),a.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,a.checked=v?a.checked:!!n,a.defaultChecked=!!n,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(a.name=f),Pu(a)}function Gu(a,e,t){e==="number"&&$i(a.ownerDocument)===a||a.defaultValue===""+t||(a.defaultValue=""+t)}function Zn(a,e,t,n){if(a=a.options,e){e={};for(var i=0;i<t.length;i++)e["$"+t[i]]=!0;for(t=0;t<a.length;t++)i=e.hasOwnProperty("$"+a[t].value),a[t].selected!==i&&(a[t].selected=i),i&&n&&(a[t].defaultSelected=!0)}else{for(t=""+we(t),e=null,i=0;i<a.length;i++){if(a[i].value===t){a[i].selected=!0,n&&(a[i].defaultSelected=!0);return}e!==null||a[i].disabled||(e=a[i])}e!==null&&(e.selected=!0)}}function th(a,e,t){if(e!=null&&(e=""+we(e),e!==a.value&&(a.value=e),t==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=t!=null?""+we(t):""}function nh(a,e,t,n){if(e==null){if(n!=null){if(t!=null)throw Error(s(92));if(ua(n)){if(1<n.length)throw Error(s(93));n=n[0]}t=n}t==null&&(t=""),e=t}t=we(e),a.defaultValue=t,n=a.textContent,n===t&&n!==""&&n!==null&&(a.value=n),Pu(a)}function Xn(a,e){if(e){var t=a.firstChild;if(t&&t===a.lastChild&&t.nodeType===3){t.nodeValue=e;return}}a.textContent=e}var Pf=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function lh(a,e,t){var n=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?n?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":n?a.setProperty(e,t):typeof t!="number"||t===0||Pf.has(e)?e==="float"?a.cssFloat=t:a[e]=(""+t).trim():a[e]=t+"px"}function ih(a,e,t){if(e!=null&&typeof e!="object")throw Error(s(62));if(a=a.style,t!=null){for(var n in t)!t.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?a.setProperty(n,""):n==="float"?a.cssFloat="":a[n]="");for(var i in e)n=e[i],e.hasOwnProperty(i)&&t[i]!==n&&lh(a,i,n)}else for(var u in e)e.hasOwnProperty(u)&&lh(a,u,e[u])}function Hu(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Of=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Gf=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fi(a){return Gf.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}function ct(){}var Lu=null;function _u(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Qn=null,Wn=null;function rh(a){var e=Jn(a);if(e&&(a=e.stateNode)){var t=a[ye]||null;a:switch(a=e.stateNode,e.type){case"input":if(Ou(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=a;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Ue(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var n=t[e];if(n!==a&&n.form===a.form){var i=n[ye]||null;if(!i)throw Error(s(90));Ou(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<t.length;e++)n=t[e],n.form===a.form&&ah(n)}break a;case"textarea":th(a,t.value,t.defaultValue);break a;case"select":e=t.value,e!=null&&Zn(a,!!t.multiple,e,!1)}}}var Yu=!1;function uh(a,e,t){if(Yu)return a(e,t);Yu=!0;try{var n=a(e);return n}finally{if(Yu=!1,(Qn!==null||Wn!==null)&&(Gr(),Qn&&(e=Qn,a=Wn,Wn=Qn=null,rh(e),a)))for(e=0;e<a.length;e++)rh(a[e])}}function Yl(a,e){var t=a.stateNode;if(t===null)return null;var n=t[ye]||null;if(n===null)return null;t=n[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(a=a.type,n=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!n;break a;default:a=!1}if(a)return null;if(t&&typeof t!="function")throw Error(s(231,e,typeof t));return t}var ht=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ju=!1;if(ht)try{var Jl={};Object.defineProperty(Jl,"passive",{get:function(){Ju=!0}}),window.addEventListener("test",Jl,Jl),window.removeEventListener("test",Jl,Jl)}catch{Ju=!1}var Et=null,qu=null,Ii=null;function sh(){if(Ii)return Ii;var a,e=qu,t=e.length,n,i="value"in Et?Et.value:Et.textContent,u=i.length;for(a=0;a<t&&e[a]===i[a];a++);var f=t-a;for(n=1;n<=f&&e[t-n]===i[u-n];n++);return Ii=i.slice(a,1<n?1-n:void 0)}function ar(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function er(){return!0}function oh(){return!1}function ve(a){function e(t,n,i,u,f){this._reactName=t,this._targetInst=i,this.type=n,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var v in a)a.hasOwnProperty(v)&&(t=a[v],this[v]=t?t(u):u[v]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?er:oh,this.isPropagationStopped=oh,this}return j(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=er)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=er)},persist:function(){},isPersistent:er}),e}var hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},tr=ve(hn),ql=j({},hn,{view:0,detail:0}),Hf=ve(ql),Vu,Zu,Vl,nr=j({},ql,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qu,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==Vl&&(Vl&&a.type==="mousemove"?(Vu=a.screenX-Vl.screenX,Zu=a.screenY-Vl.screenY):Zu=Vu=0,Vl=a),Vu)},movementY:function(a){return"movementY"in a?a.movementY:Zu}}),ch=ve(nr),Lf=j({},nr,{dataTransfer:0}),_f=ve(Lf),Yf=j({},ql,{relatedTarget:0}),Xu=ve(Yf),Jf=j({},hn,{animationName:0,elapsedTime:0,pseudoElement:0}),qf=ve(Jf),Vf=j({},hn,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),Zf=ve(Vf),Xf=j({},hn,{data:0}),hh=ve(Xf),Qf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$f={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ff(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=$f[a])?!!e[a]:!1}function Qu(){return Ff}var If=j({},ql,{key:function(a){if(a.key){var e=Qf[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=ar(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?Wf[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qu,charCode:function(a){return a.type==="keypress"?ar(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?ar(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),am=ve(If),em=j({},nr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),dh=ve(em),tm=j({},ql,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qu}),nm=ve(tm),lm=j({},hn,{propertyName:0,elapsedTime:0,pseudoElement:0}),im=ve(lm),rm=j({},nr,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),um=ve(rm),sm=j({},hn,{newState:0,oldState:0}),om=ve(sm),cm=[9,13,27,32],Wu=ht&&"CompositionEvent"in window,Zl=null;ht&&"documentMode"in document&&(Zl=document.documentMode);var hm=ht&&"TextEvent"in window&&!Zl,fh=ht&&(!Wu||Zl&&8<Zl&&11>=Zl),mh=" ",gh=!1;function ph(a,e){switch(a){case"keyup":return cm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yh(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var $n=!1;function dm(a,e){switch(a){case"compositionend":return yh(e);case"keypress":return e.which!==32?null:(gh=!0,mh);case"textInput":return a=e.data,a===mh&&gh?null:a;default:return null}}function fm(a,e){if($n)return a==="compositionend"||!Wu&&ph(a,e)?(a=sh(),Ii=qu=Et=null,$n=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return fh&&e.locale!=="ko"?null:e.data;default:return null}}var mm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vh(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!mm[a.type]:e==="textarea"}function bh(a,e,t,n){Qn?Wn?Wn.push(n):Wn=[n]:Qn=n,e=Vr(e,"onChange"),0<e.length&&(t=new tr("onChange","change",null,t,n),a.push({event:t,listeners:e}))}var Xl=null,Ql=null;function gm(a){e2(a,0)}function lr(a){var e=_l(a);if(ah(e))return a}function jh(a,e){if(a==="change")return e}var Mh=!1;if(ht){var $u;if(ht){var Fu="oninput"in document;if(!Fu){var Sh=document.createElement("div");Sh.setAttribute("oninput","return;"),Fu=typeof Sh.oninput=="function"}$u=Fu}else $u=!1;Mh=$u&&(!document.documentMode||9<document.documentMode)}function Ah(){Xl&&(Xl.detachEvent("onpropertychange",xh),Ql=Xl=null)}function xh(a){if(a.propertyName==="value"&&lr(Ql)){var e=[];bh(e,Ql,a,_u(a)),uh(gm,e)}}function pm(a,e,t){a==="focusin"?(Ah(),Xl=e,Ql=t,Xl.attachEvent("onpropertychange",xh)):a==="focusout"&&Ah()}function ym(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return lr(Ql)}function vm(a,e){if(a==="click")return lr(e)}function bm(a,e){if(a==="input"||a==="change")return lr(e)}function jm(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var ke=typeof Object.is=="function"?Object.is:jm;function Wl(a,e){if(ke(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var t=Object.keys(a),n=Object.keys(e);if(t.length!==n.length)return!1;for(n=0;n<t.length;n++){var i=t[n];if(!ya.call(e,i)||!ke(a[i],e[i]))return!1}return!0}function Nh(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function Th(a,e){var t=Nh(a);a=0;for(var n;t;){if(t.nodeType===3){if(n=a+t.textContent.length,a<=e&&n>=e)return{node:t,offset:e-a};a=n}a:{for(;t;){if(t.nextSibling){t=t.nextSibling;break a}t=t.parentNode}t=void 0}t=Nh(t)}}function kh(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?kh(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function Ch(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=$i(a.document);e instanceof a.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)a=e.contentWindow;else break;e=$i(a.document)}return e}function Iu(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var Mm=ht&&"documentMode"in document&&11>=document.documentMode,Fn=null,as=null,$l=null,es=!1;function Dh(a,e,t){var n=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;es||Fn==null||Fn!==$i(n)||(n=Fn,"selectionStart"in n&&Iu(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),$l&&Wl($l,n)||($l=n,n=Vr(as,"onSelect"),0<n.length&&(e=new tr("onSelect","select",null,e,t),a.push({event:e,listeners:n}),e.target=Fn)))}function dn(a,e){var t={};return t[a.toLowerCase()]=e.toLowerCase(),t["Webkit"+a]="webkit"+e,t["Moz"+a]="moz"+e,t}var In={animationend:dn("Animation","AnimationEnd"),animationiteration:dn("Animation","AnimationIteration"),animationstart:dn("Animation","AnimationStart"),transitionrun:dn("Transition","TransitionRun"),transitionstart:dn("Transition","TransitionStart"),transitioncancel:dn("Transition","TransitionCancel"),transitionend:dn("Transition","TransitionEnd")},ts={},Bh={};ht&&(Bh=document.createElement("div").style,"AnimationEvent"in window||(delete In.animationend.animation,delete In.animationiteration.animation,delete In.animationstart.animation),"TransitionEvent"in window||delete In.transitionend.transition);function fn(a){if(ts[a])return ts[a];if(!In[a])return a;var e=In[a],t;for(t in e)if(e.hasOwnProperty(t)&&t in Bh)return ts[a]=e[t];return a}var Kh=fn("animationend"),zh=fn("animationiteration"),Eh=fn("animationstart"),Sm=fn("transitionrun"),Am=fn("transitionstart"),xm=fn("transitioncancel"),Rh=fn("transitionend"),wh=new Map,ns="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ns.push("scrollEnd");function Xe(a,e){wh.set(a,e),cn(e,[a])}var ir=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},Pe=[],al=0,ls=0;function rr(){for(var a=al,e=ls=al=0;e<a;){var t=Pe[e];Pe[e++]=null;var n=Pe[e];Pe[e++]=null;var i=Pe[e];Pe[e++]=null;var u=Pe[e];if(Pe[e++]=null,n!==null&&i!==null){var f=n.pending;f===null?i.next=i:(i.next=f.next,f.next=i),n.pending=i}u!==0&&Uh(t,i,u)}}function ur(a,e,t,n){Pe[al++]=a,Pe[al++]=e,Pe[al++]=t,Pe[al++]=n,ls|=n,a.lanes|=n,a=a.alternate,a!==null&&(a.lanes|=n)}function is(a,e,t,n){return ur(a,e,t,n),sr(a)}function mn(a,e){return ur(a,null,null,e),sr(a)}function Uh(a,e,t){a.lanes|=t;var n=a.alternate;n!==null&&(n.lanes|=t);for(var i=!1,u=a.return;u!==null;)u.childLanes|=t,n=u.alternate,n!==null&&(n.childLanes|=t),u.tag===22&&(a=u.stateNode,a===null||a._visibility&1||(i=!0)),a=u,u=u.return;return a.tag===3?(u=a.stateNode,i&&e!==null&&(i=31-Te(t),a=u.hiddenUpdates,n=a[i],n===null?a[i]=[e]:n.push(e),e.lane=t|536870912),u):null}function sr(a){if(50<bi)throw bi=0,go=null,Error(s(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var el={};function Nm(a,e,t,n){this.tag=a,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ce(a,e,t,n){return new Nm(a,e,t,n)}function rs(a){return a=a.prototype,!(!a||!a.isReactComponent)}function dt(a,e){var t=a.alternate;return t===null?(t=Ce(a.tag,e,a.key,a.mode),t.elementType=a.elementType,t.type=a.type,t.stateNode=a.stateNode,t.alternate=a,a.alternate=t):(t.pendingProps=e,t.type=a.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=a.flags&65011712,t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=a.sibling,t.index=a.index,t.ref=a.ref,t.refCleanup=a.refCleanup,t}function Ph(a,e){a.flags&=65011714;var t=a.alternate;return t===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,a.type=t.type,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function or(a,e,t,n,i,u){var f=0;if(n=a,typeof a=="function")rs(a)&&(f=1);else if(typeof a=="string")f=B0(a,t,Z.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case pa:return a=Ce(31,t,e,i),a.elementType=pa,a.lanes=u,a;case L:return gn(t.children,i,u,e);case G:f=8,i|=24;break;case D:return a=Ce(12,t,e,i|2),a.elementType=D,a.lanes=u,a;case z:return a=Ce(13,t,e,i),a.elementType=z,a.lanes=u,a;case E:return a=Ce(19,t,e,i),a.elementType=E,a.lanes=u,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case O:f=10;break a;case V:f=9;break a;case W:f=11;break a;case $:f=14;break a;case I:f=16,n=null;break a}f=29,t=Error(s(130,a===null?"null":typeof a,"")),n=null}return e=Ce(f,t,e,i),e.elementType=a,e.type=n,e.lanes=u,e}function gn(a,e,t,n){return a=Ce(7,a,n,e),a.lanes=t,a}function us(a,e,t){return a=Ce(6,a,null,e),a.lanes=t,a}function Oh(a){var e=Ce(18,null,null,0);return e.stateNode=a,e}function ss(a,e,t){return e=Ce(4,a.children!==null?a.children:[],a.key,e),e.lanes=t,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var Gh=new WeakMap;function Oe(a,e){if(typeof a=="object"&&a!==null){var t=Gh.get(a);return t!==void 0?t:(e={value:a,source:e,stack:X(e)},Gh.set(a,e),e)}return{value:a,source:e,stack:X(e)}}var tl=[],nl=0,cr=null,Fl=0,Ge=[],He=0,Rt=null,at=1,et="";function ft(a,e){tl[nl++]=Fl,tl[nl++]=cr,cr=a,Fl=e}function Hh(a,e,t){Ge[He++]=at,Ge[He++]=et,Ge[He++]=Rt,Rt=a;var n=at;a=et;var i=32-Te(n)-1;n&=~(1<<i),t+=1;var u=32-Te(e)+i;if(30<u){var f=i-i%5;u=(n&(1<<f)-1).toString(32),n>>=f,i-=f,at=1<<32-Te(e)+i|t<<i|n,et=u+a}else at=1<<u|t<<i|n,et=a}function os(a){a.return!==null&&(ft(a,1),Hh(a,1,0))}function cs(a){for(;a===cr;)cr=tl[--nl],tl[nl]=null,Fl=tl[--nl],tl[nl]=null;for(;a===Rt;)Rt=Ge[--He],Ge[He]=null,et=Ge[--He],Ge[He]=null,at=Ge[--He],Ge[He]=null}function Lh(a,e){Ge[He++]=at,Ge[He++]=et,Ge[He++]=Rt,at=e.id,et=e.overflow,Rt=a}var ue=null,Ha=null,Sa=!1,wt=null,Le=!1,hs=Error(s(519));function Ut(a){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Il(Oe(e,a)),hs}function _h(a){var e=a.stateNode,t=a.type,n=a.memoizedProps;switch(e[re]=a,e[ye]=n,t){case"dialog":ba("cancel",e),ba("close",e);break;case"iframe":case"object":case"embed":ba("load",e);break;case"video":case"audio":for(t=0;t<Mi.length;t++)ba(Mi[t],e);break;case"source":ba("error",e);break;case"img":case"image":case"link":ba("error",e),ba("load",e);break;case"details":ba("toggle",e);break;case"input":ba("invalid",e),eh(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ba("invalid",e);break;case"textarea":ba("invalid",e),nh(e,n.value,n.defaultValue,n.children)}t=n.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||n.suppressHydrationWarning===!0||i2(e.textContent,t)?(n.popover!=null&&(ba("beforetoggle",e),ba("toggle",e)),n.onScroll!=null&&ba("scroll",e),n.onScrollEnd!=null&&ba("scrollend",e),n.onClick!=null&&(e.onclick=ct),e=!0):e=!1,e||Ut(a,!0)}function Yh(a){for(ue=a.return;ue;)switch(ue.tag){case 5:case 31:case 13:Le=!1;return;case 27:case 3:Le=!0;return;default:ue=ue.return}}function ll(a){if(a!==ue)return!1;if(!Sa)return Yh(a),Sa=!0,!1;var e=a.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=a.type,t=!(t!=="form"&&t!=="button")||Bo(a.type,a.memoizedProps)),t=!t),t&&Ha&&Ut(a),Yh(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));Ha=m2(a)}else if(e===31){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));Ha=m2(a)}else e===27?(e=Ha,Wt(a.type)?(a=wo,wo=null,Ha=a):Ha=e):Ha=ue?Ye(a.stateNode.nextSibling):null;return!0}function pn(){Ha=ue=null,Sa=!1}function ds(){var a=wt;return a!==null&&(Se===null?Se=a:Se.push.apply(Se,a),wt=null),a}function Il(a){wt===null?wt=[a]:wt.push(a)}var fs=x(null),yn=null,mt=null;function Pt(a,e,t){q(fs,e._currentValue),e._currentValue=t}function gt(a){a._currentValue=fs.current,A(fs)}function ms(a,e,t){for(;a!==null;){var n=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),a===t)break;a=a.return}}function gs(a,e,t,n){var i=a.child;for(i!==null&&(i.return=a);i!==null;){var u=i.dependencies;if(u!==null){var f=i.child;u=u.firstContext;a:for(;u!==null;){var v=u;u=i;for(var S=0;S<e.length;S++)if(v.context===e[S]){u.lanes|=t,v=u.alternate,v!==null&&(v.lanes|=t),ms(u.return,t,a),n||(f=null);break a}u=v.next}}else if(i.tag===18){if(f=i.return,f===null)throw Error(s(341));f.lanes|=t,u=f.alternate,u!==null&&(u.lanes|=t),ms(f,t,a),f=null}else f=i.child;if(f!==null)f.return=i;else for(f=i;f!==null;){if(f===a){f=null;break}if(i=f.sibling,i!==null){i.return=f.return,f=i;break}f=f.return}i=f}}function il(a,e,t,n){a=null;for(var i=e,u=!1;i!==null;){if(!u){if((i.flags&524288)!==0)u=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var f=i.alternate;if(f===null)throw Error(s(387));if(f=f.memoizedProps,f!==null){var v=i.type;ke(i.pendingProps.value,f.value)||(a!==null?a.push(v):a=[v])}}else if(i===fa.current){if(f=i.alternate,f===null)throw Error(s(387));f.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(a!==null?a.push(Ti):a=[Ti])}i=i.return}a!==null&&gs(e,a,t,n),e.flags|=262144}function hr(a){for(a=a.firstContext;a!==null;){if(!ke(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function vn(a){yn=a,mt=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function se(a){return Jh(yn,a)}function dr(a,e){return yn===null&&vn(a),Jh(a,e)}function Jh(a,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},mt===null){if(a===null)throw Error(s(308));mt=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else mt=mt.next=e;return t}var Tm=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(t,n){a.push(n)}};this.abort=function(){e.aborted=!0,a.forEach(function(t){return t()})}},km=r.unstable_scheduleCallback,Cm=r.unstable_NormalPriority,$a={$$typeof:O,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ps(){return{controller:new Tm,data:new Map,refCount:0}}function ai(a){a.refCount--,a.refCount===0&&km(Cm,function(){a.controller.abort()})}var ei=null,ys=0,rl=0,ul=null;function Dm(a,e){if(ei===null){var t=ei=[];ys=0,rl=Mo(),ul={status:"pending",value:void 0,then:function(n){t.push(n)}}}return ys++,e.then(qh,qh),e}function qh(){if(--ys===0&&ei!==null){ul!==null&&(ul.status="fulfilled");var a=ei;ei=null,rl=0,ul=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function Bm(a,e){var t=[],n={status:"pending",value:null,reason:null,then:function(i){t.push(i)}};return a.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<t.length;i++)(0,t[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<t.length;i++)(0,t[i])(void 0)}),n}var Vh=P.S;P.S=function(a,e){D1=xe(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Dm(a,e),Vh!==null&&Vh(a,e)};var bn=x(null);function vs(){var a=bn.current;return a!==null?a:Ua.pooledCache}function fr(a,e){e===null?q(bn,bn.current):q(bn,e.pool)}function Zh(){var a=vs();return a===null?null:{parent:$a._currentValue,pool:a}}var sl=Error(s(460)),bs=Error(s(474)),mr=Error(s(542)),gr={then:function(){}};function Xh(a){return a=a.status,a==="fulfilled"||a==="rejected"}function Qh(a,e,t){switch(t=a[t],t===void 0?a.push(e):t!==e&&(e.then(ct,ct),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,$h(a),a;default:if(typeof e.status=="string")e.then(ct,ct);else{if(a=Ua,a!==null&&100<a.shellSuspendCounter)throw Error(s(482));a=e,a.status="pending",a.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,$h(a),a}throw Mn=e,sl}}function jn(a){try{var e=a._init;return e(a._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Mn=t,sl):t}}var Mn=null;function Wh(){if(Mn===null)throw Error(s(459));var a=Mn;return Mn=null,a}function $h(a){if(a===sl||a===mr)throw Error(s(483))}var ol=null,ti=0;function pr(a){var e=ti;return ti+=1,ol===null&&(ol=[]),Qh(ol,a,e)}function ni(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function yr(a,e){throw e.$$typeof===M?Error(s(525)):(a=Object.prototype.toString.call(e),Error(s(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function Fh(a){function e(k,N){if(a){var B=k.deletions;B===null?(k.deletions=[N],k.flags|=16):B.push(N)}}function t(k,N){if(!a)return null;for(;N!==null;)e(k,N),N=N.sibling;return null}function n(k){for(var N=new Map;k!==null;)k.key!==null?N.set(k.key,k):N.set(k.index,k),k=k.sibling;return N}function i(k,N){return k=dt(k,N),k.index=0,k.sibling=null,k}function u(k,N,B){return k.index=B,a?(B=k.alternate,B!==null?(B=B.index,B<N?(k.flags|=67108866,N):B):(k.flags|=67108866,N)):(k.flags|=1048576,N)}function f(k){return a&&k.alternate===null&&(k.flags|=67108866),k}function v(k,N,B,_){return N===null||N.tag!==6?(N=us(B,k.mode,_),N.return=k,N):(N=i(N,B),N.return=k,N)}function S(k,N,B,_){var ia=B.type;return ia===L?H(k,N,B.props.children,_,B.key):N!==null&&(N.elementType===ia||typeof ia=="object"&&ia!==null&&ia.$$typeof===I&&jn(ia)===N.type)?(N=i(N,B.props),ni(N,B),N.return=k,N):(N=or(B.type,B.key,B.props,null,k.mode,_),ni(N,B),N.return=k,N)}function K(k,N,B,_){return N===null||N.tag!==4||N.stateNode.containerInfo!==B.containerInfo||N.stateNode.implementation!==B.implementation?(N=ss(B,k.mode,_),N.return=k,N):(N=i(N,B.children||[]),N.return=k,N)}function H(k,N,B,_,ia){return N===null||N.tag!==7?(N=gn(B,k.mode,_,ia),N.return=k,N):(N=i(N,B),N.return=k,N)}function J(k,N,B){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return N=us(""+N,k.mode,B),N.return=k,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case T:return B=or(N.type,N.key,N.props,null,k.mode,B),ni(B,N),B.return=k,B;case C:return N=ss(N,k.mode,B),N.return=k,N;case I:return N=jn(N),J(k,N,B)}if(ua(N)||ea(N))return N=gn(N,k.mode,B,null),N.return=k,N;if(typeof N.then=="function")return J(k,pr(N),B);if(N.$$typeof===O)return J(k,dr(k,N),B);yr(k,N)}return null}function R(k,N,B,_){var ia=N!==null?N.key:null;if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return ia!==null?null:v(k,N,""+B,_);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case T:return B.key===ia?S(k,N,B,_):null;case C:return B.key===ia?K(k,N,B,_):null;case I:return B=jn(B),R(k,N,B,_)}if(ua(B)||ea(B))return ia!==null?null:H(k,N,B,_,null);if(typeof B.then=="function")return R(k,N,pr(B),_);if(B.$$typeof===O)return R(k,N,dr(k,B),_);yr(k,B)}return null}function U(k,N,B,_,ia){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return k=k.get(B)||null,v(N,k,""+_,ia);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case T:return k=k.get(_.key===null?B:_.key)||null,S(N,k,_,ia);case C:return k=k.get(_.key===null?B:_.key)||null,K(N,k,_,ia);case I:return _=jn(_),U(k,N,B,_,ia)}if(ua(_)||ea(_))return k=k.get(B)||null,H(N,k,_,ia,null);if(typeof _.then=="function")return U(k,N,B,pr(_),ia);if(_.$$typeof===O)return U(k,N,B,dr(N,_),ia);yr(N,_)}return null}function F(k,N,B,_){for(var ia=null,Ta=null,ta=N,da=N=0,Ma=null;ta!==null&&da<B.length;da++){ta.index>da?(Ma=ta,ta=null):Ma=ta.sibling;var ka=R(k,ta,B[da],_);if(ka===null){ta===null&&(ta=Ma);break}a&&ta&&ka.alternate===null&&e(k,ta),N=u(ka,N,da),Ta===null?ia=ka:Ta.sibling=ka,Ta=ka,ta=Ma}if(da===B.length)return t(k,ta),Sa&&ft(k,da),ia;if(ta===null){for(;da<B.length;da++)ta=J(k,B[da],_),ta!==null&&(N=u(ta,N,da),Ta===null?ia=ta:Ta.sibling=ta,Ta=ta);return Sa&&ft(k,da),ia}for(ta=n(ta);da<B.length;da++)Ma=U(ta,k,da,B[da],_),Ma!==null&&(a&&Ma.alternate!==null&&ta.delete(Ma.key===null?da:Ma.key),N=u(Ma,N,da),Ta===null?ia=Ma:Ta.sibling=Ma,Ta=Ma);return a&&ta.forEach(function(en){return e(k,en)}),Sa&&ft(k,da),ia}function ra(k,N,B,_){if(B==null)throw Error(s(151));for(var ia=null,Ta=null,ta=N,da=N=0,Ma=null,ka=B.next();ta!==null&&!ka.done;da++,ka=B.next()){ta.index>da?(Ma=ta,ta=null):Ma=ta.sibling;var en=R(k,ta,ka.value,_);if(en===null){ta===null&&(ta=Ma);break}a&&ta&&en.alternate===null&&e(k,ta),N=u(en,N,da),Ta===null?ia=en:Ta.sibling=en,Ta=en,ta=Ma}if(ka.done)return t(k,ta),Sa&&ft(k,da),ia;if(ta===null){for(;!ka.done;da++,ka=B.next())ka=J(k,ka.value,_),ka!==null&&(N=u(ka,N,da),Ta===null?ia=ka:Ta.sibling=ka,Ta=ka);return Sa&&ft(k,da),ia}for(ta=n(ta);!ka.done;da++,ka=B.next())ka=U(ta,k,da,ka.value,_),ka!==null&&(a&&ka.alternate!==null&&ta.delete(ka.key===null?da:ka.key),N=u(ka,N,da),Ta===null?ia=ka:Ta.sibling=ka,Ta=ka);return a&&ta.forEach(function(L0){return e(k,L0)}),Sa&&ft(k,da),ia}function Ra(k,N,B,_){if(typeof B=="object"&&B!==null&&B.type===L&&B.key===null&&(B=B.props.children),typeof B=="object"&&B!==null){switch(B.$$typeof){case T:a:{for(var ia=B.key;N!==null;){if(N.key===ia){if(ia=B.type,ia===L){if(N.tag===7){t(k,N.sibling),_=i(N,B.props.children),_.return=k,k=_;break a}}else if(N.elementType===ia||typeof ia=="object"&&ia!==null&&ia.$$typeof===I&&jn(ia)===N.type){t(k,N.sibling),_=i(N,B.props),ni(_,B),_.return=k,k=_;break a}t(k,N);break}else e(k,N);N=N.sibling}B.type===L?(_=gn(B.props.children,k.mode,_,B.key),_.return=k,k=_):(_=or(B.type,B.key,B.props,null,k.mode,_),ni(_,B),_.return=k,k=_)}return f(k);case C:a:{for(ia=B.key;N!==null;){if(N.key===ia)if(N.tag===4&&N.stateNode.containerInfo===B.containerInfo&&N.stateNode.implementation===B.implementation){t(k,N.sibling),_=i(N,B.children||[]),_.return=k,k=_;break a}else{t(k,N);break}else e(k,N);N=N.sibling}_=ss(B,k.mode,_),_.return=k,k=_}return f(k);case I:return B=jn(B),Ra(k,N,B,_)}if(ua(B))return F(k,N,B,_);if(ea(B)){if(ia=ea(B),typeof ia!="function")throw Error(s(150));return B=ia.call(B),ra(k,N,B,_)}if(typeof B.then=="function")return Ra(k,N,pr(B),_);if(B.$$typeof===O)return Ra(k,N,dr(k,B),_);yr(k,B)}return typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint"?(B=""+B,N!==null&&N.tag===6?(t(k,N.sibling),_=i(N,B),_.return=k,k=_):(t(k,N),_=us(B,k.mode,_),_.return=k,k=_),f(k)):t(k,N)}return function(k,N,B,_){try{ti=0;var ia=Ra(k,N,B,_);return ol=null,ia}catch(ta){if(ta===sl||ta===mr)throw ta;var Ta=Ce(29,ta,null,k.mode);return Ta.lanes=_,Ta.return=k,Ta}}}var Sn=Fh(!0),Ih=Fh(!1),Ot=!1;function js(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ms(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function Gt(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function Ht(a,e,t){var n=a.updateQueue;if(n===null)return null;if(n=n.shared,(Ca&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=sr(a),Uh(a,null,t),e}return ur(a,n,e,t),sr(a)}function li(a,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var n=e.lanes;n&=a.pendingLanes,t|=n,e.lanes=t,Jc(a,t)}}function Ss(a,e){var t=a.updateQueue,n=a.alternate;if(n!==null&&(n=n.updateQueue,t===n)){var i=null,u=null;if(t=t.firstBaseUpdate,t!==null){do{var f={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};u===null?i=u=f:u=u.next=f,t=t.next}while(t!==null);u===null?i=u=e:u=u.next=e}else i=u=e;t={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:u,shared:n.shared,callbacks:n.callbacks},a.updateQueue=t;return}a=t.lastBaseUpdate,a===null?t.firstBaseUpdate=e:a.next=e,t.lastBaseUpdate=e}var As=!1;function ii(){if(As){var a=ul;if(a!==null)throw a}}function ri(a,e,t,n){As=!1;var i=a.updateQueue;Ot=!1;var u=i.firstBaseUpdate,f=i.lastBaseUpdate,v=i.shared.pending;if(v!==null){i.shared.pending=null;var S=v,K=S.next;S.next=null,f===null?u=K:f.next=K,f=S;var H=a.alternate;H!==null&&(H=H.updateQueue,v=H.lastBaseUpdate,v!==f&&(v===null?H.firstBaseUpdate=K:v.next=K,H.lastBaseUpdate=S))}if(u!==null){var J=i.baseState;f=0,H=K=S=null,v=u;do{var R=v.lane&-536870913,U=R!==v.lane;if(U?(ja&R)===R:(n&R)===R){R!==0&&R===rl&&(As=!0),H!==null&&(H=H.next={lane:0,tag:v.tag,payload:v.payload,callback:null,next:null});a:{var F=a,ra=v;R=e;var Ra=t;switch(ra.tag){case 1:if(F=ra.payload,typeof F=="function"){J=F.call(Ra,J,R);break a}J=F;break a;case 3:F.flags=F.flags&-65537|128;case 0:if(F=ra.payload,R=typeof F=="function"?F.call(Ra,J,R):F,R==null)break a;J=j({},J,R);break a;case 2:Ot=!0}}R=v.callback,R!==null&&(a.flags|=64,U&&(a.flags|=8192),U=i.callbacks,U===null?i.callbacks=[R]:U.push(R))}else U={lane:R,tag:v.tag,payload:v.payload,callback:v.callback,next:null},H===null?(K=H=U,S=J):H=H.next=U,f|=R;if(v=v.next,v===null){if(v=i.shared.pending,v===null)break;U=v,v=U.next,U.next=null,i.lastBaseUpdate=U,i.shared.pending=null}}while(!0);H===null&&(S=J),i.baseState=S,i.firstBaseUpdate=K,i.lastBaseUpdate=H,u===null&&(i.shared.lanes=0),qt|=f,a.lanes=f,a.memoizedState=J}}function ad(a,e){if(typeof a!="function")throw Error(s(191,a));a.call(e)}function ed(a,e){var t=a.callbacks;if(t!==null)for(a.callbacks=null,a=0;a<t.length;a++)ad(t[a],e)}var cl=x(null),vr=x(0);function td(a,e){a=xt,q(vr,a),q(cl,e),xt=a|e.baseLanes}function xs(){q(vr,xt),q(cl,cl.current)}function Ns(){xt=vr.current,A(cl),A(vr)}var De=x(null),_e=null;function Lt(a){var e=a.alternate;q(Za,Za.current&1),q(De,a),_e===null&&(e===null||cl.current!==null||e.memoizedState!==null)&&(_e=a)}function Ts(a){q(Za,Za.current),q(De,a),_e===null&&(_e=a)}function nd(a){a.tag===22?(q(Za,Za.current),q(De,a),_e===null&&(_e=a)):_t()}function _t(){q(Za,Za.current),q(De,De.current)}function Be(a){A(De),_e===a&&(_e=null),A(Za)}var Za=x(0);function br(a){for(var e=a;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Eo(t)||Ro(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var pt=0,ha=null,za=null,Fa=null,jr=!1,hl=!1,An=!1,Mr=0,ui=0,dl=null,Km=0;function qa(){throw Error(s(321))}function ks(a,e){if(e===null)return!1;for(var t=0;t<e.length&&t<a.length;t++)if(!ke(a[t],e[t]))return!1;return!0}function Cs(a,e,t,n,i,u){return pt=u,ha=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,P.H=a===null||a.memoizedState===null?Hd:Ys,An=!1,u=t(n,i),An=!1,hl&&(u=id(e,t,n,i)),ld(a),u}function ld(a){P.H=ci;var e=za!==null&&za.next!==null;if(pt=0,Fa=za=ha=null,jr=!1,ui=0,dl=null,e)throw Error(s(300));a===null||Ia||(a=a.dependencies,a!==null&&hr(a)&&(Ia=!0))}function id(a,e,t,n){ha=a;var i=0;do{if(hl&&(dl=null),ui=0,hl=!1,25<=i)throw Error(s(301));if(i+=1,Fa=za=null,a.updateQueue!=null){var u=a.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}P.H=Ld,u=e(t,n)}while(hl);return u}function zm(){var a=P.H,e=a.useState()[0];return e=typeof e.then=="function"?si(e):e,a=a.useState()[0],(za!==null?za.memoizedState:null)!==a&&(ha.flags|=1024),e}function Ds(){var a=Mr!==0;return Mr=0,a}function Bs(a,e,t){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~t}function Ks(a){if(jr){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}jr=!1}pt=0,Fa=za=ha=null,hl=!1,ui=Mr=0,dl=null}function ge(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fa===null?ha.memoizedState=Fa=a:Fa=Fa.next=a,Fa}function Xa(){if(za===null){var a=ha.alternate;a=a!==null?a.memoizedState:null}else a=za.next;var e=Fa===null?ha.memoizedState:Fa.next;if(e!==null)Fa=e,za=a;else{if(a===null)throw ha.alternate===null?Error(s(467)):Error(s(310));za=a,a={memoizedState:za.memoizedState,baseState:za.baseState,baseQueue:za.baseQueue,queue:za.queue,next:null},Fa===null?ha.memoizedState=Fa=a:Fa=Fa.next=a}return Fa}function Sr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function si(a){var e=ui;return ui+=1,dl===null&&(dl=[]),a=Qh(dl,a,e),e=ha,(Fa===null?e.memoizedState:Fa.next)===null&&(e=e.alternate,P.H=e===null||e.memoizedState===null?Hd:Ys),a}function Ar(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return si(a);if(a.$$typeof===O)return se(a)}throw Error(s(438,String(a)))}function zs(a){var e=null,t=ha.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var n=ha.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=Sr(),ha.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(a),n=0;n<a;n++)t[n]=ma;return e.index++,t}function yt(a,e){return typeof e=="function"?e(a):e}function xr(a){var e=Xa();return Es(e,za,a)}function Es(a,e,t){var n=a.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=t;var i=a.baseQueue,u=n.pending;if(u!==null){if(i!==null){var f=i.next;i.next=u.next,u.next=f}e.baseQueue=i=u,n.pending=null}if(u=a.baseState,i===null)a.memoizedState=u;else{e=i.next;var v=f=null,S=null,K=e,H=!1;do{var J=K.lane&-536870913;if(J!==K.lane?(ja&J)===J:(pt&J)===J){var R=K.revertLane;if(R===0)S!==null&&(S=S.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),J===rl&&(H=!0);else if((pt&R)===R){K=K.next,R===rl&&(H=!0);continue}else J={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},S===null?(v=S=J,f=u):S=S.next=J,ha.lanes|=R,qt|=R;J=K.action,An&&t(u,J),u=K.hasEagerState?K.eagerState:t(u,J)}else R={lane:J,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},S===null?(v=S=R,f=u):S=S.next=R,ha.lanes|=J,qt|=J;K=K.next}while(K!==null&&K!==e);if(S===null?f=u:S.next=v,!ke(u,a.memoizedState)&&(Ia=!0,H&&(t=ul,t!==null)))throw t;a.memoizedState=u,a.baseState=f,a.baseQueue=S,n.lastRenderedState=u}return i===null&&(n.lanes=0),[a.memoizedState,n.dispatch]}function Rs(a){var e=Xa(),t=e.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=a;var n=t.dispatch,i=t.pending,u=e.memoizedState;if(i!==null){t.pending=null;var f=i=i.next;do u=a(u,f.action),f=f.next;while(f!==i);ke(u,e.memoizedState)||(Ia=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),t.lastRenderedState=u}return[u,n]}function rd(a,e,t){var n=ha,i=Xa(),u=Sa;if(u){if(t===void 0)throw Error(s(407));t=t()}else t=e();var f=!ke((za||i).memoizedState,t);if(f&&(i.memoizedState=t,Ia=!0),i=i.queue,Ps(od.bind(null,n,i,a),[a]),i.getSnapshot!==e||f||Fa!==null&&Fa.memoizedState.tag&1){if(n.flags|=2048,fl(9,{destroy:void 0},sd.bind(null,n,i,t,e),null),Ua===null)throw Error(s(349));u||(pt&127)!==0||ud(n,e,t)}return t}function ud(a,e,t){a.flags|=16384,a={getSnapshot:e,value:t},e=ha.updateQueue,e===null?(e=Sr(),ha.updateQueue=e,e.stores=[a]):(t=e.stores,t===null?e.stores=[a]:t.push(a))}function sd(a,e,t,n){e.value=t,e.getSnapshot=n,cd(e)&&hd(a)}function od(a,e,t){return t(function(){cd(e)&&hd(a)})}function cd(a){var e=a.getSnapshot;a=a.value;try{var t=e();return!ke(a,t)}catch{return!0}}function hd(a){var e=mn(a,2);e!==null&&Ae(e,a,2)}function ws(a){var e=ge();if(typeof a=="function"){var t=a;if(a=t(),An){Kt(!0);try{t()}finally{Kt(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yt,lastRenderedState:a},e}function dd(a,e,t,n){return a.baseState=t,Es(a,za,typeof n=="function"?n:yt)}function Em(a,e,t,n,i){if(kr(a))throw Error(s(485));if(a=e.action,a!==null){var u={payload:i,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){u.listeners.push(f)}};P.T!==null?t(!0):u.isTransition=!1,n(u),t=e.pending,t===null?(u.next=e.pending=u,fd(e,u)):(u.next=t.next,e.pending=t.next=u)}}function fd(a,e){var t=e.action,n=e.payload,i=a.state;if(e.isTransition){var u=P.T,f={};P.T=f;try{var v=t(i,n),S=P.S;S!==null&&S(f,v),md(a,e,v)}catch(K){Us(a,e,K)}finally{u!==null&&f.types!==null&&(u.types=f.types),P.T=u}}else try{u=t(i,n),md(a,e,u)}catch(K){Us(a,e,K)}}function md(a,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(n){gd(a,e,n)},function(n){return Us(a,e,n)}):gd(a,e,t)}function gd(a,e,t){e.status="fulfilled",e.value=t,pd(e),a.state=t,e=a.pending,e!==null&&(t=e.next,t===e?a.pending=null:(t=t.next,e.next=t,fd(a,t)))}function Us(a,e,t){var n=a.pending;if(a.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=t,pd(e),e=e.next;while(e!==n)}a.action=null}function pd(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function yd(a,e){return e}function vd(a,e){if(Sa){var t=Ua.formState;if(t!==null){a:{var n=ha;if(Sa){if(Ha){e:{for(var i=Ha,u=Le;i.nodeType!==8;){if(!u){i=null;break e}if(i=Ye(i.nextSibling),i===null){i=null;break e}}u=i.data,i=u==="F!"||u==="F"?i:null}if(i){Ha=Ye(i.nextSibling),n=i.data==="F!";break a}}Ut(n)}n=!1}n&&(e=t[0])}}return t=ge(),t.memoizedState=t.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yd,lastRenderedState:e},t.queue=n,t=Pd.bind(null,ha,n),n.dispatch=t,n=ws(!1),u=_s.bind(null,ha,!1,n.queue),n=ge(),i={state:e,dispatch:null,action:a,pending:null},n.queue=i,t=Em.bind(null,ha,i,u,t),i.dispatch=t,n.memoizedState=a,[e,t,!1]}function bd(a){var e=Xa();return jd(e,za,a)}function jd(a,e,t){if(e=Es(a,e,yd)[0],a=xr(yt)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=si(e)}catch(f){throw f===sl?mr:f}else n=e;e=Xa();var i=e.queue,u=i.dispatch;return t!==e.memoizedState&&(ha.flags|=2048,fl(9,{destroy:void 0},Rm.bind(null,i,t),null)),[n,u,a]}function Rm(a,e){a.action=e}function Md(a){var e=Xa(),t=za;if(t!==null)return jd(e,t,a);Xa(),e=e.memoizedState,t=Xa();var n=t.queue.dispatch;return t.memoizedState=a,[e,n,!1]}function fl(a,e,t,n){return a={tag:a,create:t,deps:n,inst:e,next:null},e=ha.updateQueue,e===null&&(e=Sr(),ha.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=a.next=a:(n=t.next,t.next=a,a.next=n,e.lastEffect=a),a}function Sd(){return Xa().memoizedState}function Nr(a,e,t,n){var i=ge();ha.flags|=a,i.memoizedState=fl(1|e,{destroy:void 0},t,n===void 0?null:n)}function Tr(a,e,t,n){var i=Xa();n=n===void 0?null:n;var u=i.memoizedState.inst;za!==null&&n!==null&&ks(n,za.memoizedState.deps)?i.memoizedState=fl(e,u,t,n):(ha.flags|=a,i.memoizedState=fl(1|e,u,t,n))}function Ad(a,e){Nr(8390656,8,a,e)}function Ps(a,e){Tr(2048,8,a,e)}function wm(a){ha.flags|=4;var e=ha.updateQueue;if(e===null)e=Sr(),ha.updateQueue=e,e.events=[a];else{var t=e.events;t===null?e.events=[a]:t.push(a)}}function xd(a){var e=Xa().memoizedState;return wm({ref:e,nextImpl:a}),function(){if((Ca&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function Nd(a,e){return Tr(4,2,a,e)}function Td(a,e){return Tr(4,4,a,e)}function kd(a,e){if(typeof e=="function"){a=a();var t=e(a);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function Cd(a,e,t){t=t!=null?t.concat([a]):null,Tr(4,4,kd.bind(null,e,a),t)}function Os(){}function Dd(a,e){var t=Xa();e=e===void 0?null:e;var n=t.memoizedState;return e!==null&&ks(e,n[1])?n[0]:(t.memoizedState=[a,e],a)}function Bd(a,e){var t=Xa();e=e===void 0?null:e;var n=t.memoizedState;if(e!==null&&ks(e,n[1]))return n[0];if(n=a(),An){Kt(!0);try{a()}finally{Kt(!1)}}return t.memoizedState=[n,e],n}function Gs(a,e,t){return t===void 0||(pt&1073741824)!==0&&(ja&261930)===0?a.memoizedState=e:(a.memoizedState=t,a=K1(),ha.lanes|=a,qt|=a,t)}function Kd(a,e,t,n){return ke(t,e)?t:cl.current!==null?(a=Gs(a,t,n),ke(a,e)||(Ia=!0),a):(pt&42)===0||(pt&1073741824)!==0&&(ja&261930)===0?(Ia=!0,a.memoizedState=t):(a=K1(),ha.lanes|=a,qt|=a,e)}function zd(a,e,t,n,i){var u=Q.p;Q.p=u!==0&&8>u?u:8;var f=P.T,v={};P.T=v,_s(a,!1,e,t);try{var S=i(),K=P.S;if(K!==null&&K(v,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var H=Bm(S,n);oi(a,e,H,Ee(a))}else oi(a,e,n,Ee(a))}catch(J){oi(a,e,{then:function(){},status:"rejected",reason:J},Ee())}finally{Q.p=u,f!==null&&v.types!==null&&(f.types=v.types),P.T=f}}function Um(){}function Hs(a,e,t,n){if(a.tag!==5)throw Error(s(476));var i=Ed(a).queue;zd(a,i,e,aa,t===null?Um:function(){return Rd(a),t(n)})}function Ed(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:aa,baseState:aa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:yt,lastRenderedState:aa},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:yt,lastRenderedState:t},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function Rd(a){var e=Ed(a);e.next===null&&(e=a.alternate.memoizedState),oi(a,e.next.queue,{},Ee())}function Ls(){return se(Ti)}function wd(){return Xa().memoizedState}function Ud(){return Xa().memoizedState}function Pm(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var t=Ee();a=Gt(t);var n=Ht(e,a,t);n!==null&&(Ae(n,e,t),li(n,e,t)),e={cache:ps()},a.payload=e;return}e=e.return}}function Om(a,e,t){var n=Ee();t={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},kr(a)?Od(e,t):(t=is(a,e,t,n),t!==null&&(Ae(t,a,n),Gd(t,e,n)))}function Pd(a,e,t){var n=Ee();oi(a,e,t,n)}function oi(a,e,t,n){var i={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(kr(a))Od(e,i);else{var u=a.alternate;if(a.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var f=e.lastRenderedState,v=u(f,t);if(i.hasEagerState=!0,i.eagerState=v,ke(v,f))return ur(a,e,i,0),Ua===null&&rr(),!1}catch{}if(t=is(a,e,i,n),t!==null)return Ae(t,a,n),Gd(t,e,n),!0}return!1}function _s(a,e,t,n){if(n={lane:2,revertLane:Mo(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},kr(a)){if(e)throw Error(s(479))}else e=is(a,t,n,2),e!==null&&Ae(e,a,2)}function kr(a){var e=a.alternate;return a===ha||e!==null&&e===ha}function Od(a,e){hl=jr=!0;var t=a.pending;t===null?e.next=e:(e.next=t.next,t.next=e),a.pending=e}function Gd(a,e,t){if((t&4194048)!==0){var n=e.lanes;n&=a.pendingLanes,t|=n,e.lanes=t,Jc(a,t)}}var ci={readContext:se,use:Ar,useCallback:qa,useContext:qa,useEffect:qa,useImperativeHandle:qa,useLayoutEffect:qa,useInsertionEffect:qa,useMemo:qa,useReducer:qa,useRef:qa,useState:qa,useDebugValue:qa,useDeferredValue:qa,useTransition:qa,useSyncExternalStore:qa,useId:qa,useHostTransitionStatus:qa,useFormState:qa,useActionState:qa,useOptimistic:qa,useMemoCache:qa,useCacheRefresh:qa};ci.useEffectEvent=qa;var Hd={readContext:se,use:Ar,useCallback:function(a,e){return ge().memoizedState=[a,e===void 0?null:e],a},useContext:se,useEffect:Ad,useImperativeHandle:function(a,e,t){t=t!=null?t.concat([a]):null,Nr(4194308,4,kd.bind(null,e,a),t)},useLayoutEffect:function(a,e){return Nr(4194308,4,a,e)},useInsertionEffect:function(a,e){Nr(4,2,a,e)},useMemo:function(a,e){var t=ge();e=e===void 0?null:e;var n=a();if(An){Kt(!0);try{a()}finally{Kt(!1)}}return t.memoizedState=[n,e],n},useReducer:function(a,e,t){var n=ge();if(t!==void 0){var i=t(e);if(An){Kt(!0);try{t(e)}finally{Kt(!1)}}}else i=e;return n.memoizedState=n.baseState=i,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:i},n.queue=a,a=a.dispatch=Om.bind(null,ha,a),[n.memoizedState,a]},useRef:function(a){var e=ge();return a={current:a},e.memoizedState=a},useState:function(a){a=ws(a);var e=a.queue,t=Pd.bind(null,ha,e);return e.dispatch=t,[a.memoizedState,t]},useDebugValue:Os,useDeferredValue:function(a,e){var t=ge();return Gs(t,a,e)},useTransition:function(){var a=ws(!1);return a=zd.bind(null,ha,a.queue,!0,!1),ge().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,t){var n=ha,i=ge();if(Sa){if(t===void 0)throw Error(s(407));t=t()}else{if(t=e(),Ua===null)throw Error(s(349));(ja&127)!==0||ud(n,e,t)}i.memoizedState=t;var u={value:t,getSnapshot:e};return i.queue=u,Ad(od.bind(null,n,u,a),[a]),n.flags|=2048,fl(9,{destroy:void 0},sd.bind(null,n,u,t,e),null),t},useId:function(){var a=ge(),e=Ua.identifierPrefix;if(Sa){var t=et,n=at;t=(n&~(1<<32-Te(n)-1)).toString(32)+t,e="_"+e+"R_"+t,t=Mr++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=Km++,e="_"+e+"r_"+t.toString(32)+"_";return a.memoizedState=e},useHostTransitionStatus:Ls,useFormState:vd,useActionState:vd,useOptimistic:function(a){var e=ge();e.memoizedState=e.baseState=a;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=_s.bind(null,ha,!0,t),t.dispatch=e,[a,e]},useMemoCache:zs,useCacheRefresh:function(){return ge().memoizedState=Pm.bind(null,ha)},useEffectEvent:function(a){var e=ge(),t={impl:a};return e.memoizedState=t,function(){if((Ca&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}},Ys={readContext:se,use:Ar,useCallback:Dd,useContext:se,useEffect:Ps,useImperativeHandle:Cd,useInsertionEffect:Nd,useLayoutEffect:Td,useMemo:Bd,useReducer:xr,useRef:Sd,useState:function(){return xr(yt)},useDebugValue:Os,useDeferredValue:function(a,e){var t=Xa();return Kd(t,za.memoizedState,a,e)},useTransition:function(){var a=xr(yt)[0],e=Xa().memoizedState;return[typeof a=="boolean"?a:si(a),e]},useSyncExternalStore:rd,useId:wd,useHostTransitionStatus:Ls,useFormState:bd,useActionState:bd,useOptimistic:function(a,e){var t=Xa();return dd(t,za,a,e)},useMemoCache:zs,useCacheRefresh:Ud};Ys.useEffectEvent=xd;var Ld={readContext:se,use:Ar,useCallback:Dd,useContext:se,useEffect:Ps,useImperativeHandle:Cd,useInsertionEffect:Nd,useLayoutEffect:Td,useMemo:Bd,useReducer:Rs,useRef:Sd,useState:function(){return Rs(yt)},useDebugValue:Os,useDeferredValue:function(a,e){var t=Xa();return za===null?Gs(t,a,e):Kd(t,za.memoizedState,a,e)},useTransition:function(){var a=Rs(yt)[0],e=Xa().memoizedState;return[typeof a=="boolean"?a:si(a),e]},useSyncExternalStore:rd,useId:wd,useHostTransitionStatus:Ls,useFormState:Md,useActionState:Md,useOptimistic:function(a,e){var t=Xa();return za!==null?dd(t,za,a,e):(t.baseState=a,[a,t.queue.dispatch])},useMemoCache:zs,useCacheRefresh:Ud};Ld.useEffectEvent=xd;function Js(a,e,t,n){e=a.memoizedState,t=t(n,e),t=t==null?e:j({},e,t),a.memoizedState=t,a.lanes===0&&(a.updateQueue.baseState=t)}var qs={enqueueSetState:function(a,e,t){a=a._reactInternals;var n=Ee(),i=Gt(n);i.payload=e,t!=null&&(i.callback=t),e=Ht(a,i,n),e!==null&&(Ae(e,a,n),li(e,a,n))},enqueueReplaceState:function(a,e,t){a=a._reactInternals;var n=Ee(),i=Gt(n);i.tag=1,i.payload=e,t!=null&&(i.callback=t),e=Ht(a,i,n),e!==null&&(Ae(e,a,n),li(e,a,n))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var t=Ee(),n=Gt(t);n.tag=2,e!=null&&(n.callback=e),e=Ht(a,n,t),e!==null&&(Ae(e,a,t),li(e,a,t))}};function _d(a,e,t,n,i,u,f){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(n,u,f):e.prototype&&e.prototype.isPureReactComponent?!Wl(t,n)||!Wl(i,u):!0}function Yd(a,e,t,n){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,n),e.state!==a&&qs.enqueueReplaceState(e,e.state,null)}function xn(a,e){var t=e;if("ref"in e){t={};for(var n in e)n!=="ref"&&(t[n]=e[n])}if(a=a.defaultProps){t===e&&(t=j({},t));for(var i in a)t[i]===void 0&&(t[i]=a[i])}return t}function Jd(a){ir(a)}function qd(a){console.error(a)}function Vd(a){ir(a)}function Cr(a,e){try{var t=a.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Zd(a,e,t){try{var n=a.onCaughtError;n(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Vs(a,e,t){return t=Gt(t),t.tag=3,t.payload={element:null},t.callback=function(){Cr(a,e)},t}function Xd(a){return a=Gt(a),a.tag=3,a}function Qd(a,e,t,n){var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var u=n.value;a.payload=function(){return i(u)},a.callback=function(){Zd(e,t,n)}}var f=t.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(a.callback=function(){Zd(e,t,n),typeof i!="function"&&(Vt===null?Vt=new Set([this]):Vt.add(this));var v=n.stack;this.componentDidCatch(n.value,{componentStack:v!==null?v:""})})}function Gm(a,e,t,n,i){if(t.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=t.alternate,e!==null&&il(e,t,i,!0),t=De.current,t!==null){switch(t.tag){case 31:case 13:return _e===null?Hr():t.alternate===null&&Va===0&&(Va=3),t.flags&=-257,t.flags|=65536,t.lanes=i,n===gr?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([n]):e.add(n),vo(a,n,i)),!1;case 22:return t.flags|=65536,n===gr?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([n]):t.add(n)),vo(a,n,i)),!1}throw Error(s(435,t.tag))}return vo(a,n,i),Hr(),!1}if(Sa)return e=De.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==hs&&(a=Error(s(422),{cause:n}),Il(Oe(a,t)))):(n!==hs&&(e=Error(s(423),{cause:n}),Il(Oe(e,t))),a=a.current.alternate,a.flags|=65536,i&=-i,a.lanes|=i,n=Oe(n,t),i=Vs(a.stateNode,n,i),Ss(a,i),Va!==4&&(Va=2)),!1;var u=Error(s(520),{cause:n});if(u=Oe(u,t),vi===null?vi=[u]:vi.push(u),Va!==4&&(Va=2),e===null)return!0;n=Oe(n,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,a=i&-i,t.lanes|=a,a=Vs(t.stateNode,n,a),Ss(t,a),!1;case 1:if(e=t.type,u=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Vt===null||!Vt.has(u))))return t.flags|=65536,i&=-i,t.lanes|=i,i=Xd(i),Qd(i,a,t,n),Ss(t,i),!1}t=t.return}while(t!==null);return!1}var Zs=Error(s(461)),Ia=!1;function oe(a,e,t,n){e.child=a===null?Ih(e,null,t,n):Sn(e,a.child,t,n)}function Wd(a,e,t,n,i){t=t.render;var u=e.ref;if("ref"in n){var f={};for(var v in n)v!=="ref"&&(f[v]=n[v])}else f=n;return vn(e),n=Cs(a,e,t,f,u,i),v=Ds(),a!==null&&!Ia?(Bs(a,e,i),vt(a,e,i)):(Sa&&v&&os(e),e.flags|=1,oe(a,e,n,i),e.child)}function $d(a,e,t,n,i){if(a===null){var u=t.type;return typeof u=="function"&&!rs(u)&&u.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=u,Fd(a,e,u,n,i)):(a=or(t.type,null,n,e,e.mode,i),a.ref=e.ref,a.return=e,e.child=a)}if(u=a.child,!eo(a,i)){var f=u.memoizedProps;if(t=t.compare,t=t!==null?t:Wl,t(f,n)&&a.ref===e.ref)return vt(a,e,i)}return e.flags|=1,a=dt(u,n),a.ref=e.ref,a.return=e,e.child=a}function Fd(a,e,t,n,i){if(a!==null){var u=a.memoizedProps;if(Wl(u,n)&&a.ref===e.ref)if(Ia=!1,e.pendingProps=n=u,eo(a,i))(a.flags&131072)!==0&&(Ia=!0);else return e.lanes=a.lanes,vt(a,e,i)}return Xs(a,e,t,n,i)}function Id(a,e,t,n){var i=n.children,u=a!==null?a.memoizedState:null;if(a===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|t:t,a!==null){for(n=e.child=a.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~u}else n=0,e.child=null;return a1(a,e,u,t,n)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&fr(e,u!==null?u.cachePool:null),u!==null?td(e,u):xs(),nd(e);else return n=e.lanes=536870912,a1(a,e,u!==null?u.baseLanes|t:t,t,n)}else u!==null?(fr(e,u.cachePool),td(e,u),_t(),e.memoizedState=null):(a!==null&&fr(e,null),xs(),_t());return oe(a,e,i,t),e.child}function hi(a,e){return a!==null&&a.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function a1(a,e,t,n,i){var u=vs();return u=u===null?null:{parent:$a._currentValue,pool:u},e.memoizedState={baseLanes:t,cachePool:u},a!==null&&fr(e,null),xs(),nd(e),a!==null&&il(a,e,n,!0),e.childLanes=i,null}function Dr(a,e){return e=Kr({mode:e.mode,children:e.children},a.mode),e.ref=a.ref,a.child=e,e.return=a,e}function e1(a,e,t){return Sn(e,a.child,null,t),a=Dr(e,e.pendingProps),a.flags|=2,Be(e),e.memoizedState=null,a}function Hm(a,e,t){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,a===null){if(Sa){if(n.mode==="hidden")return a=Dr(e,n),e.lanes=536870912,hi(null,a);if(Ts(e),(a=Ha)?(a=f2(a,Le),a=a!==null&&a.data==="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:Rt!==null?{id:at,overflow:et}:null,retryLane:536870912,hydrationErrors:null},t=Oh(a),t.return=e,e.child=t,ue=e,Ha=null)):a=null,a===null)throw Ut(e);return e.lanes=536870912,null}return Dr(e,n)}var u=a.memoizedState;if(u!==null){var f=u.dehydrated;if(Ts(e),i)if(e.flags&256)e.flags&=-257,e=e1(a,e,t);else if(e.memoizedState!==null)e.child=a.child,e.flags|=128,e=null;else throw Error(s(558));else if(Ia||il(a,e,t,!1),i=(t&a.childLanes)!==0,Ia||i){if(n=Ua,n!==null&&(f=qc(n,t),f!==0&&f!==u.retryLane))throw u.retryLane=f,mn(a,f),Ae(n,a,f),Zs;Hr(),e=e1(a,e,t)}else a=u.treeContext,Ha=Ye(f.nextSibling),ue=e,Sa=!0,wt=null,Le=!1,a!==null&&Lh(e,a),e=Dr(e,n),e.flags|=4096;return e}return a=dt(a.child,{mode:n.mode,children:n.children}),a.ref=e.ref,e.child=a,a.return=e,a}function Br(a,e){var t=e.ref;if(t===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(s(284));(a===null||a.ref!==t)&&(e.flags|=4194816)}}function Xs(a,e,t,n,i){return vn(e),t=Cs(a,e,t,n,void 0,i),n=Ds(),a!==null&&!Ia?(Bs(a,e,i),vt(a,e,i)):(Sa&&n&&os(e),e.flags|=1,oe(a,e,t,i),e.child)}function t1(a,e,t,n,i,u){return vn(e),e.updateQueue=null,t=id(e,n,t,i),ld(a),n=Ds(),a!==null&&!Ia?(Bs(a,e,u),vt(a,e,u)):(Sa&&n&&os(e),e.flags|=1,oe(a,e,t,u),e.child)}function n1(a,e,t,n,i){if(vn(e),e.stateNode===null){var u=el,f=t.contextType;typeof f=="object"&&f!==null&&(u=se(f)),u=new t(n,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=qs,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=n,u.state=e.memoizedState,u.refs={},js(e),f=t.contextType,u.context=typeof f=="object"&&f!==null?se(f):el,u.state=e.memoizedState,f=t.getDerivedStateFromProps,typeof f=="function"&&(Js(e,t,f,n),u.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(f=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),f!==u.state&&qs.enqueueReplaceState(u,u.state,null),ri(e,n,u,i),ii(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(a===null){u=e.stateNode;var v=e.memoizedProps,S=xn(t,v);u.props=S;var K=u.context,H=t.contextType;f=el,typeof H=="object"&&H!==null&&(f=se(H));var J=t.getDerivedStateFromProps;H=typeof J=="function"||typeof u.getSnapshotBeforeUpdate=="function",v=e.pendingProps!==v,H||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(v||K!==f)&&Yd(e,u,n,f),Ot=!1;var R=e.memoizedState;u.state=R,ri(e,n,u,i),ii(),K=e.memoizedState,v||R!==K||Ot?(typeof J=="function"&&(Js(e,t,J,n),K=e.memoizedState),(S=Ot||_d(e,t,S,n,R,K,f))?(H||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=K),u.props=n,u.state=K,u.context=f,n=S):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{u=e.stateNode,Ms(a,e),f=e.memoizedProps,H=xn(t,f),u.props=H,J=e.pendingProps,R=u.context,K=t.contextType,S=el,typeof K=="object"&&K!==null&&(S=se(K)),v=t.getDerivedStateFromProps,(K=typeof v=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(f!==J||R!==S)&&Yd(e,u,n,S),Ot=!1,R=e.memoizedState,u.state=R,ri(e,n,u,i),ii();var U=e.memoizedState;f!==J||R!==U||Ot||a!==null&&a.dependencies!==null&&hr(a.dependencies)?(typeof v=="function"&&(Js(e,t,v,n),U=e.memoizedState),(H=Ot||_d(e,t,H,n,R,U,S)||a!==null&&a.dependencies!==null&&hr(a.dependencies))?(K||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(n,U,S),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(n,U,S)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||f===a.memoizedProps&&R===a.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||f===a.memoizedProps&&R===a.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=U),u.props=n,u.state=U,u.context=S,n=H):(typeof u.componentDidUpdate!="function"||f===a.memoizedProps&&R===a.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||f===a.memoizedProps&&R===a.memoizedState||(e.flags|=1024),n=!1)}return u=n,Br(a,e),n=(e.flags&128)!==0,u||n?(u=e.stateNode,t=n&&typeof t.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,a!==null&&n?(e.child=Sn(e,a.child,null,i),e.child=Sn(e,null,t,i)):oe(a,e,t,i),e.memoizedState=u.state,a=e.child):a=vt(a,e,i),a}function l1(a,e,t,n){return pn(),e.flags|=256,oe(a,e,t,n),e.child}var Qs={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ws(a){return{baseLanes:a,cachePool:Zh()}}function $s(a,e,t){return a=a!==null?a.childLanes&~t:0,e&&(a|=ze),a}function i1(a,e,t){var n=e.pendingProps,i=!1,u=(e.flags&128)!==0,f;if((f=u)||(f=a!==null&&a.memoizedState===null?!1:(Za.current&2)!==0),f&&(i=!0,e.flags&=-129),f=(e.flags&32)!==0,e.flags&=-33,a===null){if(Sa){if(i?Lt(e):_t(),(a=Ha)?(a=f2(a,Le),a=a!==null&&a.data!=="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:Rt!==null?{id:at,overflow:et}:null,retryLane:536870912,hydrationErrors:null},t=Oh(a),t.return=e,e.child=t,ue=e,Ha=null)):a=null,a===null)throw Ut(e);return Ro(a)?e.lanes=32:e.lanes=536870912,null}var v=n.children;return n=n.fallback,i?(_t(),i=e.mode,v=Kr({mode:"hidden",children:v},i),n=gn(n,i,t,null),v.return=e,n.return=e,v.sibling=n,e.child=v,n=e.child,n.memoizedState=Ws(t),n.childLanes=$s(a,f,t),e.memoizedState=Qs,hi(null,n)):(Lt(e),Fs(e,v))}var S=a.memoizedState;if(S!==null&&(v=S.dehydrated,v!==null)){if(u)e.flags&256?(Lt(e),e.flags&=-257,e=Is(a,e,t)):e.memoizedState!==null?(_t(),e.child=a.child,e.flags|=128,e=null):(_t(),v=n.fallback,i=e.mode,n=Kr({mode:"visible",children:n.children},i),v=gn(v,i,t,null),v.flags|=2,n.return=e,v.return=e,n.sibling=v,e.child=n,Sn(e,a.child,null,t),n=e.child,n.memoizedState=Ws(t),n.childLanes=$s(a,f,t),e.memoizedState=Qs,e=hi(null,n));else if(Lt(e),Ro(v)){if(f=v.nextSibling&&v.nextSibling.dataset,f)var K=f.dgst;f=K,n=Error(s(419)),n.stack="",n.digest=f,Il({value:n,source:null,stack:null}),e=Is(a,e,t)}else if(Ia||il(a,e,t,!1),f=(t&a.childLanes)!==0,Ia||f){if(f=Ua,f!==null&&(n=qc(f,t),n!==0&&n!==S.retryLane))throw S.retryLane=n,mn(a,n),Ae(f,a,n),Zs;Eo(v)||Hr(),e=Is(a,e,t)}else Eo(v)?(e.flags|=192,e.child=a.child,e=null):(a=S.treeContext,Ha=Ye(v.nextSibling),ue=e,Sa=!0,wt=null,Le=!1,a!==null&&Lh(e,a),e=Fs(e,n.children),e.flags|=4096);return e}return i?(_t(),v=n.fallback,i=e.mode,S=a.child,K=S.sibling,n=dt(S,{mode:"hidden",children:n.children}),n.subtreeFlags=S.subtreeFlags&65011712,K!==null?v=dt(K,v):(v=gn(v,i,t,null),v.flags|=2),v.return=e,n.return=e,n.sibling=v,e.child=n,hi(null,n),n=e.child,v=a.child.memoizedState,v===null?v=Ws(t):(i=v.cachePool,i!==null?(S=$a._currentValue,i=i.parent!==S?{parent:S,pool:S}:i):i=Zh(),v={baseLanes:v.baseLanes|t,cachePool:i}),n.memoizedState=v,n.childLanes=$s(a,f,t),e.memoizedState=Qs,hi(a.child,n)):(Lt(e),t=a.child,a=t.sibling,t=dt(t,{mode:"visible",children:n.children}),t.return=e,t.sibling=null,a!==null&&(f=e.deletions,f===null?(e.deletions=[a],e.flags|=16):f.push(a)),e.child=t,e.memoizedState=null,t)}function Fs(a,e){return e=Kr({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function Kr(a,e){return a=Ce(22,a,null,e),a.lanes=0,a}function Is(a,e,t){return Sn(e,a.child,null,t),a=Fs(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function r1(a,e,t){a.lanes|=e;var n=a.alternate;n!==null&&(n.lanes|=e),ms(a.return,e,t)}function ao(a,e,t,n,i,u){var f=a.memoizedState;f===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:t,tailMode:i,treeForkCount:u}:(f.isBackwards=e,f.rendering=null,f.renderingStartTime=0,f.last=n,f.tail=t,f.tailMode=i,f.treeForkCount=u)}function u1(a,e,t){var n=e.pendingProps,i=n.revealOrder,u=n.tail;n=n.children;var f=Za.current,v=(f&2)!==0;if(v?(f=f&1|2,e.flags|=128):f&=1,q(Za,f),oe(a,e,n,t),n=Sa?Fl:0,!v&&a!==null&&(a.flags&128)!==0)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&r1(a,t,e);else if(a.tag===19)r1(a,t,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(i){case"forwards":for(t=e.child,i=null;t!==null;)a=t.alternate,a!==null&&br(a)===null&&(i=t),t=t.sibling;t=i,t===null?(i=e.child,e.child=null):(i=t.sibling,t.sibling=null),ao(e,!1,i,t,u,n);break;case"backwards":case"unstable_legacy-backwards":for(t=null,i=e.child,e.child=null;i!==null;){if(a=i.alternate,a!==null&&br(a)===null){e.child=i;break}a=i.sibling,i.sibling=t,t=i,i=a}ao(e,!0,t,null,u,n);break;case"together":ao(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function vt(a,e,t){if(a!==null&&(e.dependencies=a.dependencies),qt|=e.lanes,(t&e.childLanes)===0)if(a!==null){if(il(a,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(s(153));if(e.child!==null){for(a=e.child,t=dt(a,a.pendingProps),e.child=t,t.return=e;a.sibling!==null;)a=a.sibling,t=t.sibling=dt(a,a.pendingProps),t.return=e;t.sibling=null}return e.child}function eo(a,e){return(a.lanes&e)!==0?!0:(a=a.dependencies,!!(a!==null&&hr(a)))}function Lm(a,e,t){switch(e.tag){case 3:Ga(e,e.stateNode.containerInfo),Pt(e,$a,a.memoizedState.cache),pn();break;case 27:case 5:pe(e);break;case 4:Ga(e,e.stateNode.containerInfo);break;case 10:Pt(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Ts(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(Lt(e),e.flags|=128,null):(t&e.child.childLanes)!==0?i1(a,e,t):(Lt(e),a=vt(a,e,t),a!==null?a.sibling:null);Lt(e);break;case 19:var i=(a.flags&128)!==0;if(n=(t&e.childLanes)!==0,n||(il(a,e,t,!1),n=(t&e.childLanes)!==0),i){if(n)return u1(a,e,t);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),q(Za,Za.current),n)break;return null;case 22:return e.lanes=0,Id(a,e,t,e.pendingProps);case 24:Pt(e,$a,a.memoizedState.cache)}return vt(a,e,t)}function s1(a,e,t){if(a!==null)if(a.memoizedProps!==e.pendingProps)Ia=!0;else{if(!eo(a,t)&&(e.flags&128)===0)return Ia=!1,Lm(a,e,t);Ia=(a.flags&131072)!==0}else Ia=!1,Sa&&(e.flags&1048576)!==0&&Hh(e,Fl,e.index);switch(e.lanes=0,e.tag){case 16:a:{var n=e.pendingProps;if(a=jn(e.elementType),e.type=a,typeof a=="function")rs(a)?(n=xn(a,n),e.tag=1,e=n1(null,e,a,n,t)):(e.tag=0,e=Xs(null,e,a,n,t));else{if(a!=null){var i=a.$$typeof;if(i===W){e.tag=11,e=Wd(null,e,a,n,t);break a}else if(i===$){e.tag=14,e=$d(null,e,a,n,t);break a}}throw e=Aa(a)||a,Error(s(306,e,""))}}return e;case 0:return Xs(a,e,e.type,e.pendingProps,t);case 1:return n=e.type,i=xn(n,e.pendingProps),n1(a,e,n,i,t);case 3:a:{if(Ga(e,e.stateNode.containerInfo),a===null)throw Error(s(387));n=e.pendingProps;var u=e.memoizedState;i=u.element,Ms(a,e),ri(e,n,null,t);var f=e.memoizedState;if(n=f.cache,Pt(e,$a,n),n!==u.cache&&gs(e,[$a],t,!0),ii(),n=f.element,u.isDehydrated)if(u={element:n,isDehydrated:!1,cache:f.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=l1(a,e,n,t);break a}else if(n!==i){i=Oe(Error(s(424)),e),Il(i),e=l1(a,e,n,t);break a}else for(a=e.stateNode.containerInfo,a.nodeType===9?a=a.body:a=a.nodeName==="HTML"?a.ownerDocument.body:a,Ha=Ye(a.firstChild),ue=e,Sa=!0,wt=null,Le=!0,t=Ih(e,null,n,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(pn(),n===i){e=vt(a,e,t);break a}oe(a,e,n,t)}e=e.child}return e;case 26:return Br(a,e),a===null?(t=b2(e.type,null,e.pendingProps,null))?e.memoizedState=t:Sa||(t=e.type,a=e.pendingProps,n=Zr(sa.current).createElement(t),n[re]=e,n[ye]=a,ce(n,t,a),te(n),e.stateNode=n):e.memoizedState=b2(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return pe(e),a===null&&Sa&&(n=e.stateNode=p2(e.type,e.pendingProps,sa.current),ue=e,Le=!0,i=Ha,Wt(e.type)?(wo=i,Ha=Ye(n.firstChild)):Ha=i),oe(a,e,e.pendingProps.children,t),Br(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&Sa&&((i=n=Ha)&&(n=y0(n,e.type,e.pendingProps,Le),n!==null?(e.stateNode=n,ue=e,Ha=Ye(n.firstChild),Le=!1,i=!0):i=!1),i||Ut(e)),pe(e),i=e.type,u=e.pendingProps,f=a!==null?a.memoizedProps:null,n=u.children,Bo(i,u)?n=null:f!==null&&Bo(i,f)&&(e.flags|=32),e.memoizedState!==null&&(i=Cs(a,e,zm,null,null,t),Ti._currentValue=i),Br(a,e),oe(a,e,n,t),e.child;case 6:return a===null&&Sa&&((a=t=Ha)&&(t=v0(t,e.pendingProps,Le),t!==null?(e.stateNode=t,ue=e,Ha=null,a=!0):a=!1),a||Ut(e)),null;case 13:return i1(a,e,t);case 4:return Ga(e,e.stateNode.containerInfo),n=e.pendingProps,a===null?e.child=Sn(e,null,n,t):oe(a,e,n,t),e.child;case 11:return Wd(a,e,e.type,e.pendingProps,t);case 7:return oe(a,e,e.pendingProps,t),e.child;case 8:return oe(a,e,e.pendingProps.children,t),e.child;case 12:return oe(a,e,e.pendingProps.children,t),e.child;case 10:return n=e.pendingProps,Pt(e,e.type,n.value),oe(a,e,n.children,t),e.child;case 9:return i=e.type._context,n=e.pendingProps.children,vn(e),i=se(i),n=n(i),e.flags|=1,oe(a,e,n,t),e.child;case 14:return $d(a,e,e.type,e.pendingProps,t);case 15:return Fd(a,e,e.type,e.pendingProps,t);case 19:return u1(a,e,t);case 31:return Hm(a,e,t);case 22:return Id(a,e,t,e.pendingProps);case 24:return vn(e),n=se($a),a===null?(i=vs(),i===null&&(i=Ua,u=ps(),i.pooledCache=u,u.refCount++,u!==null&&(i.pooledCacheLanes|=t),i=u),e.memoizedState={parent:n,cache:i},js(e),Pt(e,$a,i)):((a.lanes&t)!==0&&(Ms(a,e),ri(e,null,null,t),ii()),i=a.memoizedState,u=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Pt(e,$a,n)):(n=u.cache,Pt(e,$a,n),n!==i.cache&&gs(e,[$a],t,!0))),oe(a,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function bt(a){a.flags|=4}function to(a,e,t,n,i){if((e=(a.mode&32)!==0)&&(e=!1),e){if(a.flags|=16777216,(i&335544128)===i)if(a.stateNode.complete)a.flags|=8192;else if(w1())a.flags|=8192;else throw Mn=gr,bs}else a.flags&=-16777217}function o1(a,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!x2(e))if(w1())a.flags|=8192;else throw Mn=gr,bs}function zr(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?_c():536870912,a.lanes|=e,yl|=e)}function di(a,e){if(!Sa)switch(a.tailMode){case"hidden":e=a.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?a.tail=null:t.sibling=null;break;case"collapsed":t=a.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:n.sibling=null}}function La(a){var e=a.alternate!==null&&a.alternate.child===a.child,t=0,n=0;if(e)for(var i=a.child;i!==null;)t|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=a,i=i.sibling;else for(i=a.child;i!==null;)t|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=a,i=i.sibling;return a.subtreeFlags|=n,a.childLanes=t,e}function _m(a,e,t){var n=e.pendingProps;switch(cs(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return La(e),null;case 1:return La(e),null;case 3:return t=e.stateNode,n=null,a!==null&&(n=a.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),gt($a),wa(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(a===null||a.child===null)&&(ll(e)?bt(e):a===null||a.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ds())),La(e),null;case 26:var i=e.type,u=e.memoizedState;return a===null?(bt(e),u!==null?(La(e),o1(e,u)):(La(e),to(e,i,null,n,t))):u?u!==a.memoizedState?(bt(e),La(e),o1(e,u)):(La(e),e.flags&=-16777217):(a=a.memoizedProps,a!==n&&bt(e),La(e),to(e,i,a,n,t)),null;case 27:if(Ie(e),t=sa.current,i=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==n&&bt(e);else{if(!n){if(e.stateNode===null)throw Error(s(166));return La(e),null}a=Z.current,ll(e)?_h(e):(a=p2(i,n,t),e.stateNode=a,bt(e))}return La(e),null;case 5:if(Ie(e),i=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==n&&bt(e);else{if(!n){if(e.stateNode===null)throw Error(s(166));return La(e),null}if(u=Z.current,ll(e))_h(e);else{var f=Zr(sa.current);switch(u){case 1:u=f.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:u=f.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":u=f.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":u=f.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":u=f.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof n.is=="string"?f.createElement("select",{is:n.is}):f.createElement("select"),n.multiple?u.multiple=!0:n.size&&(u.size=n.size);break;default:u=typeof n.is=="string"?f.createElement(i,{is:n.is}):f.createElement(i)}}u[re]=e,u[ye]=n;a:for(f=e.child;f!==null;){if(f.tag===5||f.tag===6)u.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break a;for(;f.sibling===null;){if(f.return===null||f.return===e)break a;f=f.return}f.sibling.return=f.return,f=f.sibling}e.stateNode=u;a:switch(ce(u,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break a;case"img":n=!0;break a;default:n=!1}n&&bt(e)}}return La(e),to(e,e.type,a===null?null:a.memoizedProps,e.pendingProps,t),null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==n&&bt(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(s(166));if(a=sa.current,ll(e)){if(a=e.stateNode,t=e.memoizedProps,n=null,i=ue,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}a[re]=e,a=!!(a.nodeValue===t||n!==null&&n.suppressHydrationWarning===!0||i2(a.nodeValue,t)),a||Ut(e,!0)}else a=Zr(a).createTextNode(n),a[re]=e,e.stateNode=a}return La(e),null;case 31:if(t=e.memoizedState,a===null||a.memoizedState!==null){if(n=ll(e),t!==null){if(a===null){if(!n)throw Error(s(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(557));a[re]=e}else pn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;La(e),a=!1}else t=ds(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=t),a=!0;if(!a)return e.flags&256?(Be(e),e):(Be(e),null);if((e.flags&128)!==0)throw Error(s(558))}return La(e),null;case 13:if(n=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(i=ll(e),n!==null&&n.dehydrated!==null){if(a===null){if(!i)throw Error(s(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(s(317));i[re]=e}else pn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;La(e),i=!1}else i=ds(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(Be(e),e):(Be(e),null)}return Be(e),(e.flags&128)!==0?(e.lanes=t,e):(t=n!==null,a=a!==null&&a.memoizedState!==null,t&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),u=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(u=n.memoizedState.cachePool.pool),u!==i&&(n.flags|=2048)),t!==a&&t&&(e.child.flags|=8192),zr(e,e.updateQueue),La(e),null);case 4:return wa(),a===null&&No(e.stateNode.containerInfo),La(e),null;case 10:return gt(e.type),La(e),null;case 19:if(A(Za),n=e.memoizedState,n===null)return La(e),null;if(i=(e.flags&128)!==0,u=n.rendering,u===null)if(i)di(n,!1);else{if(Va!==0||a!==null&&(a.flags&128)!==0)for(a=e.child;a!==null;){if(u=br(a),u!==null){for(e.flags|=128,di(n,!1),a=u.updateQueue,e.updateQueue=a,zr(e,a),e.subtreeFlags=0,a=t,t=e.child;t!==null;)Ph(t,a),t=t.sibling;return q(Za,Za.current&1|2),Sa&&ft(e,n.treeForkCount),e.child}a=a.sibling}n.tail!==null&&xe()>Pr&&(e.flags|=128,i=!0,di(n,!1),e.lanes=4194304)}else{if(!i)if(a=br(u),a!==null){if(e.flags|=128,i=!0,a=a.updateQueue,e.updateQueue=a,zr(e,a),di(n,!0),n.tail===null&&n.tailMode==="hidden"&&!u.alternate&&!Sa)return La(e),null}else 2*xe()-n.renderingStartTime>Pr&&t!==536870912&&(e.flags|=128,i=!0,di(n,!1),e.lanes=4194304);n.isBackwards?(u.sibling=e.child,e.child=u):(a=n.last,a!==null?a.sibling=u:e.child=u,n.last=u)}return n.tail!==null?(a=n.tail,n.rendering=a,n.tail=a.sibling,n.renderingStartTime=xe(),a.sibling=null,t=Za.current,q(Za,i?t&1|2:t&1),Sa&&ft(e,n.treeForkCount),a):(La(e),null);case 22:case 23:return Be(e),Ns(),n=e.memoizedState!==null,a!==null?a.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(t&536870912)!==0&&(e.flags&128)===0&&(La(e),e.subtreeFlags&6&&(e.flags|=8192)):La(e),t=e.updateQueue,t!==null&&zr(e,t.retryQueue),t=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(e.flags|=2048),a!==null&&A(bn),null;case 24:return t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),gt($a),La(e),null;case 25:return null;case 30:return null}throw Error(s(156,e.tag))}function Ym(a,e){switch(cs(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return gt($a),wa(),a=e.flags,(a&65536)!==0&&(a&128)===0?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return Ie(e),null;case 31:if(e.memoizedState!==null){if(Be(e),e.alternate===null)throw Error(s(340));pn()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 13:if(Be(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(s(340));pn()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return A(Za),null;case 4:return wa(),null;case 10:return gt(e.type),null;case 22:case 23:return Be(e),Ns(),a!==null&&A(bn),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return gt($a),null;case 25:return null;default:return null}}function c1(a,e){switch(cs(e),e.tag){case 3:gt($a),wa();break;case 26:case 27:case 5:Ie(e);break;case 4:wa();break;case 31:e.memoizedState!==null&&Be(e);break;case 13:Be(e);break;case 19:A(Za);break;case 10:gt(e.type);break;case 22:case 23:Be(e),Ns(),a!==null&&A(bn);break;case 24:gt($a)}}function fi(a,e){try{var t=e.updateQueue,n=t!==null?t.lastEffect:null;if(n!==null){var i=n.next;t=i;do{if((t.tag&a)===a){n=void 0;var u=t.create,f=t.inst;n=u(),f.destroy=n}t=t.next}while(t!==i)}}catch(v){Ba(e,e.return,v)}}function Yt(a,e,t){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var u=i.next;n=u;do{if((n.tag&a)===a){var f=n.inst,v=f.destroy;if(v!==void 0){f.destroy=void 0,i=e;var S=t,K=v;try{K()}catch(H){Ba(i,S,H)}}}n=n.next}while(n!==u)}}catch(H){Ba(e,e.return,H)}}function h1(a){var e=a.updateQueue;if(e!==null){var t=a.stateNode;try{ed(e,t)}catch(n){Ba(a,a.return,n)}}}function d1(a,e,t){t.props=xn(a.type,a.memoizedProps),t.state=a.memoizedState;try{t.componentWillUnmount()}catch(n){Ba(a,e,n)}}function mi(a,e){try{var t=a.ref;if(t!==null){switch(a.tag){case 26:case 27:case 5:var n=a.stateNode;break;case 30:n=a.stateNode;break;default:n=a.stateNode}typeof t=="function"?a.refCleanup=t(n):t.current=n}}catch(i){Ba(a,e,i)}}function tt(a,e){var t=a.ref,n=a.refCleanup;if(t!==null)if(typeof n=="function")try{n()}catch(i){Ba(a,e,i)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(i){Ba(a,e,i)}else t.current=null}function f1(a){var e=a.type,t=a.memoizedProps,n=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&n.focus();break a;case"img":t.src?n.src=t.src:t.srcSet&&(n.srcset=t.srcSet)}}catch(i){Ba(a,a.return,i)}}function no(a,e,t){try{var n=a.stateNode;h0(n,a.type,t,e),n[ye]=e}catch(i){Ba(a,a.return,i)}}function m1(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&Wt(a.type)||a.tag===4}function lo(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||m1(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&Wt(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function io(a,e,t){var n=a.tag;if(n===5||n===6)a=a.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(a,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(a),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=ct));else if(n!==4&&(n===27&&Wt(a.type)&&(t=a.stateNode,e=null),a=a.child,a!==null))for(io(a,e,t),a=a.sibling;a!==null;)io(a,e,t),a=a.sibling}function Er(a,e,t){var n=a.tag;if(n===5||n===6)a=a.stateNode,e?t.insertBefore(a,e):t.appendChild(a);else if(n!==4&&(n===27&&Wt(a.type)&&(t=a.stateNode),a=a.child,a!==null))for(Er(a,e,t),a=a.sibling;a!==null;)Er(a,e,t),a=a.sibling}function g1(a){var e=a.stateNode,t=a.memoizedProps;try{for(var n=a.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);ce(e,n,t),e[re]=a,e[ye]=t}catch(u){Ba(a,a.return,u)}}var jt=!1,ae=!1,ro=!1,p1=typeof WeakSet=="function"?WeakSet:Set,ne=null;function Jm(a,e){if(a=a.containerInfo,Co=au,a=Ch(a),Iu(a)){if("selectionStart"in a)var t={start:a.selectionStart,end:a.selectionEnd};else a:{t=(t=a.ownerDocument)&&t.defaultView||window;var n=t.getSelection&&t.getSelection();if(n&&n.rangeCount!==0){t=n.anchorNode;var i=n.anchorOffset,u=n.focusNode;n=n.focusOffset;try{t.nodeType,u.nodeType}catch{t=null;break a}var f=0,v=-1,S=-1,K=0,H=0,J=a,R=null;e:for(;;){for(var U;J!==t||i!==0&&J.nodeType!==3||(v=f+i),J!==u||n!==0&&J.nodeType!==3||(S=f+n),J.nodeType===3&&(f+=J.nodeValue.length),(U=J.firstChild)!==null;)R=J,J=U;for(;;){if(J===a)break e;if(R===t&&++K===i&&(v=f),R===u&&++H===n&&(S=f),(U=J.nextSibling)!==null)break;J=R,R=J.parentNode}J=U}t=v===-1||S===-1?null:{start:v,end:S}}else t=null}t=t||{start:0,end:0}}else t=null;for(Do={focusedElem:a,selectionRange:t},au=!1,ne=e;ne!==null;)if(e=ne,a=e.child,(e.subtreeFlags&1028)!==0&&a!==null)a.return=e,ne=a;else for(;ne!==null;){switch(e=ne,u=e.alternate,a=e.flags,e.tag){case 0:if((a&4)!==0&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(t=0;t<a.length;t++)i=a[t],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((a&1024)!==0&&u!==null){a=void 0,t=e,i=u.memoizedProps,u=u.memoizedState,n=t.stateNode;try{var F=xn(t.type,i);a=n.getSnapshotBeforeUpdate(F,u),n.__reactInternalSnapshotBeforeUpdate=a}catch(ra){Ba(t,t.return,ra)}}break;case 3:if((a&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)zo(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":zo(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(s(163))}if(a=e.sibling,a!==null){a.return=e.return,ne=a;break}ne=e.return}}function y1(a,e,t){var n=t.flags;switch(t.tag){case 0:case 11:case 15:St(a,t),n&4&&fi(5,t);break;case 1:if(St(a,t),n&4)if(a=t.stateNode,e===null)try{a.componentDidMount()}catch(f){Ba(t,t.return,f)}else{var i=xn(t.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(i,e,a.__reactInternalSnapshotBeforeUpdate)}catch(f){Ba(t,t.return,f)}}n&64&&h1(t),n&512&&mi(t,t.return);break;case 3:if(St(a,t),n&64&&(a=t.updateQueue,a!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{ed(a,e)}catch(f){Ba(t,t.return,f)}}break;case 27:e===null&&n&4&&g1(t);case 26:case 5:St(a,t),e===null&&n&4&&f1(t),n&512&&mi(t,t.return);break;case 12:St(a,t);break;case 31:St(a,t),n&4&&j1(a,t);break;case 13:St(a,t),n&4&&M1(a,t),n&64&&(a=t.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(t=Im.bind(null,t),b0(a,t))));break;case 22:if(n=t.memoizedState!==null||jt,!n){e=e!==null&&e.memoizedState!==null||ae,i=jt;var u=ae;jt=n,(ae=e)&&!u?At(a,t,(t.subtreeFlags&8772)!==0):St(a,t),jt=i,ae=u}break;case 30:break;default:St(a,t)}}function v1(a){var e=a.alternate;e!==null&&(a.alternate=null,v1(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&Uu(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var _a=null,be=!1;function Mt(a,e,t){for(t=t.child;t!==null;)b1(a,e,t),t=t.sibling}function b1(a,e,t){if(Ne&&typeof Ne.onCommitFiberUnmount=="function")try{Ne.onCommitFiberUnmount(Ol,t)}catch{}switch(t.tag){case 26:ae||tt(t,e),Mt(a,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:ae||tt(t,e);var n=_a,i=be;Wt(t.type)&&(_a=t.stateNode,be=!1),Mt(a,e,t),Ai(t.stateNode),_a=n,be=i;break;case 5:ae||tt(t,e);case 6:if(n=_a,i=be,_a=null,Mt(a,e,t),_a=n,be=i,_a!==null)if(be)try{(_a.nodeType===9?_a.body:_a.nodeName==="HTML"?_a.ownerDocument.body:_a).removeChild(t.stateNode)}catch(u){Ba(t,e,u)}else try{_a.removeChild(t.stateNode)}catch(u){Ba(t,e,u)}break;case 18:_a!==null&&(be?(a=_a,h2(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.stateNode),Nl(a)):h2(_a,t.stateNode));break;case 4:n=_a,i=be,_a=t.stateNode.containerInfo,be=!0,Mt(a,e,t),_a=n,be=i;break;case 0:case 11:case 14:case 15:Yt(2,t,e),ae||Yt(4,t,e),Mt(a,e,t);break;case 1:ae||(tt(t,e),n=t.stateNode,typeof n.componentWillUnmount=="function"&&d1(t,e,n)),Mt(a,e,t);break;case 21:Mt(a,e,t);break;case 22:ae=(n=ae)||t.memoizedState!==null,Mt(a,e,t),ae=n;break;default:Mt(a,e,t)}}function j1(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null))){a=a.dehydrated;try{Nl(a)}catch(t){Ba(e,e.return,t)}}}function M1(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{Nl(a)}catch(t){Ba(e,e.return,t)}}function qm(a){switch(a.tag){case 31:case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new p1),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new p1),e;default:throw Error(s(435,a.tag))}}function Rr(a,e){var t=qm(a);e.forEach(function(n){if(!t.has(n)){t.add(n);var i=a0.bind(null,a,n);n.then(i,i)}})}function je(a,e){var t=e.deletions;if(t!==null)for(var n=0;n<t.length;n++){var i=t[n],u=a,f=e,v=f;a:for(;v!==null;){switch(v.tag){case 27:if(Wt(v.type)){_a=v.stateNode,be=!1;break a}break;case 5:_a=v.stateNode,be=!1;break a;case 3:case 4:_a=v.stateNode.containerInfo,be=!0;break a}v=v.return}if(_a===null)throw Error(s(160));b1(u,f,i),_a=null,be=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)S1(e,a),e=e.sibling}var Qe=null;function S1(a,e){var t=a.alternate,n=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:je(e,a),Me(a),n&4&&(Yt(3,a,a.return),fi(3,a),Yt(5,a,a.return));break;case 1:je(e,a),Me(a),n&512&&(ae||t===null||tt(t,t.return)),n&64&&jt&&(a=a.updateQueue,a!==null&&(n=a.callbacks,n!==null&&(t=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:var i=Qe;if(je(e,a),Me(a),n&512&&(ae||t===null||tt(t,t.return)),n&4){var u=t!==null?t.memoizedState:null;if(n=a.memoizedState,t===null)if(n===null)if(a.stateNode===null){a:{n=a.type,t=a.memoizedProps,i=i.ownerDocument||i;e:switch(n){case"title":u=i.getElementsByTagName("title")[0],(!u||u[Ll]||u[re]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=i.createElement(n),i.head.insertBefore(u,i.querySelector("head > title"))),ce(u,n,t),u[re]=a,te(u),n=u;break a;case"link":var f=S2("link","href",i).get(n+(t.href||""));if(f){for(var v=0;v<f.length;v++)if(u=f[v],u.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&u.getAttribute("rel")===(t.rel==null?null:t.rel)&&u.getAttribute("title")===(t.title==null?null:t.title)&&u.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){f.splice(v,1);break e}}u=i.createElement(n),ce(u,n,t),i.head.appendChild(u);break;case"meta":if(f=S2("meta","content",i).get(n+(t.content||""))){for(v=0;v<f.length;v++)if(u=f[v],u.getAttribute("content")===(t.content==null?null:""+t.content)&&u.getAttribute("name")===(t.name==null?null:t.name)&&u.getAttribute("property")===(t.property==null?null:t.property)&&u.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&u.getAttribute("charset")===(t.charSet==null?null:t.charSet)){f.splice(v,1);break e}}u=i.createElement(n),ce(u,n,t),i.head.appendChild(u);break;default:throw Error(s(468,n))}u[re]=a,te(u),n=u}a.stateNode=n}else A2(i,a.type,a.stateNode);else a.stateNode=M2(i,n,a.memoizedProps);else u!==n?(u===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):u.count--,n===null?A2(i,a.type,a.stateNode):M2(i,n,a.memoizedProps)):n===null&&a.stateNode!==null&&no(a,a.memoizedProps,t.memoizedProps)}break;case 27:je(e,a),Me(a),n&512&&(ae||t===null||tt(t,t.return)),t!==null&&n&4&&no(a,a.memoizedProps,t.memoizedProps);break;case 5:if(je(e,a),Me(a),n&512&&(ae||t===null||tt(t,t.return)),a.flags&32){i=a.stateNode;try{Xn(i,"")}catch(F){Ba(a,a.return,F)}}n&4&&a.stateNode!=null&&(i=a.memoizedProps,no(a,i,t!==null?t.memoizedProps:i)),n&1024&&(ro=!0);break;case 6:if(je(e,a),Me(a),n&4){if(a.stateNode===null)throw Error(s(162));n=a.memoizedProps,t=a.stateNode;try{t.nodeValue=n}catch(F){Ba(a,a.return,F)}}break;case 3:if(Wr=null,i=Qe,Qe=Xr(e.containerInfo),je(e,a),Qe=i,Me(a),n&4&&t!==null&&t.memoizedState.isDehydrated)try{Nl(e.containerInfo)}catch(F){Ba(a,a.return,F)}ro&&(ro=!1,A1(a));break;case 4:n=Qe,Qe=Xr(a.stateNode.containerInfo),je(e,a),Me(a),Qe=n;break;case 12:je(e,a),Me(a);break;case 31:je(e,a),Me(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Rr(a,n)));break;case 13:je(e,a),Me(a),a.child.flags&8192&&a.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Ur=xe()),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Rr(a,n)));break;case 22:i=a.memoizedState!==null;var S=t!==null&&t.memoizedState!==null,K=jt,H=ae;if(jt=K||i,ae=H||S,je(e,a),ae=H,jt=K,Me(a),n&8192)a:for(e=a.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(t===null||S||jt||ae||Nn(a)),t=null,e=a;;){if(e.tag===5||e.tag===26){if(t===null){S=t=e;try{if(u=S.stateNode,i)f=u.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none";else{v=S.stateNode;var J=S.memoizedProps.style,R=J!=null&&J.hasOwnProperty("display")?J.display:null;v.style.display=R==null||typeof R=="boolean"?"":(""+R).trim()}}catch(F){Ba(S,S.return,F)}}}else if(e.tag===6){if(t===null){S=e;try{S.stateNode.nodeValue=i?"":S.memoizedProps}catch(F){Ba(S,S.return,F)}}}else if(e.tag===18){if(t===null){S=e;try{var U=S.stateNode;i?d2(U,!0):d2(S.stateNode,!1)}catch(F){Ba(S,S.return,F)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=a.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Rr(a,t))));break;case 19:je(e,a),Me(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Rr(a,n)));break;case 30:break;case 21:break;default:je(e,a),Me(a)}}function Me(a){var e=a.flags;if(e&2){try{for(var t,n=a.return;n!==null;){if(m1(n)){t=n;break}n=n.return}if(t==null)throw Error(s(160));switch(t.tag){case 27:var i=t.stateNode,u=lo(a);Er(a,u,i);break;case 5:var f=t.stateNode;t.flags&32&&(Xn(f,""),t.flags&=-33);var v=lo(a);Er(a,v,f);break;case 3:case 4:var S=t.stateNode.containerInfo,K=lo(a);io(a,K,S);break;default:throw Error(s(161))}}catch(H){Ba(a,a.return,H)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function A1(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;A1(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function St(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)y1(a,e.alternate,e),e=e.sibling}function Nn(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:Yt(4,e,e.return),Nn(e);break;case 1:tt(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&d1(e,e.return,t),Nn(e);break;case 27:Ai(e.stateNode);case 26:case 5:tt(e,e.return),Nn(e);break;case 22:e.memoizedState===null&&Nn(e);break;case 30:Nn(e);break;default:Nn(e)}a=a.sibling}}function At(a,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,i=a,u=e,f=u.flags;switch(u.tag){case 0:case 11:case 15:At(i,u,t),fi(4,u);break;case 1:if(At(i,u,t),n=u,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(K){Ba(n,n.return,K)}if(n=u,i=n.updateQueue,i!==null){var v=n.stateNode;try{var S=i.shared.hiddenCallbacks;if(S!==null)for(i.shared.hiddenCallbacks=null,i=0;i<S.length;i++)ad(S[i],v)}catch(K){Ba(n,n.return,K)}}t&&f&64&&h1(u),mi(u,u.return);break;case 27:g1(u);case 26:case 5:At(i,u,t),t&&n===null&&f&4&&f1(u),mi(u,u.return);break;case 12:At(i,u,t);break;case 31:At(i,u,t),t&&f&4&&j1(i,u);break;case 13:At(i,u,t),t&&f&4&&M1(i,u);break;case 22:u.memoizedState===null&&At(i,u,t),mi(u,u.return);break;case 30:break;default:At(i,u,t)}e=e.sibling}}function uo(a,e){var t=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(a!=null&&a.refCount++,t!=null&&ai(t))}function so(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&ai(a))}function We(a,e,t,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)x1(a,e,t,n),e=e.sibling}function x1(a,e,t,n){var i=e.flags;switch(e.tag){case 0:case 11:case 15:We(a,e,t,n),i&2048&&fi(9,e);break;case 1:We(a,e,t,n);break;case 3:We(a,e,t,n),i&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&ai(a)));break;case 12:if(i&2048){We(a,e,t,n),a=e.stateNode;try{var u=e.memoizedProps,f=u.id,v=u.onPostCommit;typeof v=="function"&&v(f,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(S){Ba(e,e.return,S)}}else We(a,e,t,n);break;case 31:We(a,e,t,n);break;case 13:We(a,e,t,n);break;case 23:break;case 22:u=e.stateNode,f=e.alternate,e.memoizedState!==null?u._visibility&2?We(a,e,t,n):gi(a,e):u._visibility&2?We(a,e,t,n):(u._visibility|=2,ml(a,e,t,n,(e.subtreeFlags&10256)!==0||!1)),i&2048&&uo(f,e);break;case 24:We(a,e,t,n),i&2048&&so(e.alternate,e);break;default:We(a,e,t,n)}}function ml(a,e,t,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=a,f=e,v=t,S=n,K=f.flags;switch(f.tag){case 0:case 11:case 15:ml(u,f,v,S,i),fi(8,f);break;case 23:break;case 22:var H=f.stateNode;f.memoizedState!==null?H._visibility&2?ml(u,f,v,S,i):gi(u,f):(H._visibility|=2,ml(u,f,v,S,i)),i&&K&2048&&uo(f.alternate,f);break;case 24:ml(u,f,v,S,i),i&&K&2048&&so(f.alternate,f);break;default:ml(u,f,v,S,i)}e=e.sibling}}function gi(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=a,n=e,i=n.flags;switch(n.tag){case 22:gi(t,n),i&2048&&uo(n.alternate,n);break;case 24:gi(t,n),i&2048&&so(n.alternate,n);break;default:gi(t,n)}e=e.sibling}}var pi=8192;function gl(a,e,t){if(a.subtreeFlags&pi)for(a=a.child;a!==null;)N1(a,e,t),a=a.sibling}function N1(a,e,t){switch(a.tag){case 26:gl(a,e,t),a.flags&pi&&a.memoizedState!==null&&K0(t,Qe,a.memoizedState,a.memoizedProps);break;case 5:gl(a,e,t);break;case 3:case 4:var n=Qe;Qe=Xr(a.stateNode.containerInfo),gl(a,e,t),Qe=n;break;case 22:a.memoizedState===null&&(n=a.alternate,n!==null&&n.memoizedState!==null?(n=pi,pi=16777216,gl(a,e,t),pi=n):gl(a,e,t));break;default:gl(a,e,t)}}function T1(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function yi(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var n=e[t];ne=n,C1(n,a)}T1(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)k1(a),a=a.sibling}function k1(a){switch(a.tag){case 0:case 11:case 15:yi(a),a.flags&2048&&Yt(9,a,a.return);break;case 3:yi(a);break;case 12:yi(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,wr(a)):yi(a);break;default:yi(a)}}function wr(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var n=e[t];ne=n,C1(n,a)}T1(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:Yt(8,e,e.return),wr(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,wr(e));break;default:wr(e)}a=a.sibling}}function C1(a,e){for(;ne!==null;){var t=ne;switch(t.tag){case 0:case 11:case 15:Yt(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var n=t.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:ai(t.memoizedState.cache)}if(n=t.child,n!==null)n.return=t,ne=n;else a:for(t=a;ne!==null;){n=ne;var i=n.sibling,u=n.return;if(v1(n),n===t){ne=null;break a}if(i!==null){i.return=u,ne=i;break a}ne=u}}}var Vm={getCacheForType:function(a){var e=se($a),t=e.data.get(a);return t===void 0&&(t=a(),e.data.set(a,t)),t},cacheSignal:function(){return se($a).controller.signal}},Zm=typeof WeakMap=="function"?WeakMap:Map,Ca=0,Ua=null,va=null,ja=0,Da=0,Ke=null,Jt=!1,pl=!1,oo=!1,xt=0,Va=0,qt=0,Tn=0,co=0,ze=0,yl=0,vi=null,Se=null,ho=!1,Ur=0,D1=0,Pr=1/0,Or=null,Vt=null,ee=0,Zt=null,vl=null,Nt=0,fo=0,mo=null,B1=null,bi=0,go=null;function Ee(){return(Ca&2)!==0&&ja!==0?ja&-ja:P.T!==null?Mo():Vc()}function K1(){if(ze===0)if((ja&536870912)===0||Sa){var a=Vi;Vi<<=1,(Vi&3932160)===0&&(Vi=262144),ze=a}else ze=536870912;return a=De.current,a!==null&&(a.flags|=32),ze}function Ae(a,e,t){(a===Ua&&(Da===2||Da===9)||a.cancelPendingCommit!==null)&&(bl(a,0),Xt(a,ja,ze,!1)),Hl(a,t),((Ca&2)===0||a!==Ua)&&(a===Ua&&((Ca&2)===0&&(Tn|=t),Va===4&&Xt(a,ja,ze,!1)),nt(a))}function z1(a,e,t){if((Ca&6)!==0)throw Error(s(327));var n=!t&&(e&127)===0&&(e&a.expiredLanes)===0||Gl(a,e),i=n?Wm(a,e):yo(a,e,!0),u=n;do{if(i===0){pl&&!n&&Xt(a,e,0,!1);break}else{if(t=a.current.alternate,u&&!Xm(t)){i=yo(a,e,!1),u=!1;continue}if(i===2){if(u=e,a.errorRecoveryDisabledLanes&u)var f=0;else f=a.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){e=f;a:{var v=a;i=vi;var S=v.current.memoizedState.isDehydrated;if(S&&(bl(v,f).flags|=256),f=yo(v,f,!1),f!==2){if(oo&&!S){v.errorRecoveryDisabledLanes|=u,Tn|=u,i=4;break a}u=Se,Se=i,u!==null&&(Se===null?Se=u:Se.push.apply(Se,u))}i=f}if(u=!1,i!==2)continue}}if(i===1){bl(a,0),Xt(a,e,0,!0);break}a:{switch(n=a,u=i,u){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e)break;case 6:Xt(n,e,ze,!Jt);break a;case 2:Se=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(i=Ur+300-xe(),10<i)){if(Xt(n,e,ze,!Jt),Xi(n,0,!0)!==0)break a;Nt=e,n.timeoutHandle=o2(E1.bind(null,n,t,Se,Or,ho,e,ze,Tn,yl,Jt,u,"Throttled",-0,0),i);break a}E1(n,t,Se,Or,ho,e,ze,Tn,yl,Jt,u,null,-0,0)}}break}while(!0);nt(a)}function E1(a,e,t,n,i,u,f,v,S,K,H,J,R,U){if(a.timeoutHandle=-1,J=e.subtreeFlags,J&8192||(J&16785408)===16785408){J={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ct},N1(e,u,J);var F=(u&62914560)===u?Ur-xe():(u&4194048)===u?D1-xe():0;if(F=z0(J,F),F!==null){Nt=u,a.cancelPendingCommit=F(L1.bind(null,a,e,u,t,n,i,f,v,S,H,J,null,R,U)),Xt(a,u,f,!K);return}}L1(a,e,u,t,n,i,f,v,S)}function Xm(a){for(var e=a;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var n=0;n<t.length;n++){var i=t[n],u=i.getSnapshot;i=i.value;try{if(!ke(u(),i))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xt(a,e,t,n){e&=~co,e&=~Tn,a.suspendedLanes|=e,a.pingedLanes&=~e,n&&(a.warmLanes|=e),n=a.expirationTimes;for(var i=e;0<i;){var u=31-Te(i),f=1<<u;n[u]=-1,i&=~f}t!==0&&Yc(a,t,e)}function Gr(){return(Ca&6)===0?(ji(0),!1):!0}function po(){if(va!==null){if(Da===0)var a=va.return;else a=va,mt=yn=null,Ks(a),ol=null,ti=0,a=va;for(;a!==null;)c1(a.alternate,a),a=a.return;va=null}}function bl(a,e){var t=a.timeoutHandle;t!==-1&&(a.timeoutHandle=-1,m0(t)),t=a.cancelPendingCommit,t!==null&&(a.cancelPendingCommit=null,t()),Nt=0,po(),Ua=a,va=t=dt(a.current,null),ja=e,Da=0,Ke=null,Jt=!1,pl=Gl(a,e),oo=!1,yl=ze=co=Tn=qt=Va=0,Se=vi=null,ho=!1,(e&8)!==0&&(e|=e&32);var n=a.entangledLanes;if(n!==0)for(a=a.entanglements,n&=e;0<n;){var i=31-Te(n),u=1<<i;e|=a[i],n&=~u}return xt=e,rr(),t}function R1(a,e){ha=null,P.H=ci,e===sl||e===mr?(e=Wh(),Da=3):e===bs?(e=Wh(),Da=4):Da=e===Zs?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ke=e,va===null&&(Va=1,Cr(a,Oe(e,a.current)))}function w1(){var a=De.current;return a===null?!0:(ja&4194048)===ja?_e===null:(ja&62914560)===ja||(ja&536870912)!==0?a===_e:!1}function U1(){var a=P.H;return P.H=ci,a===null?ci:a}function P1(){var a=P.A;return P.A=Vm,a}function Hr(){Va=4,Jt||(ja&4194048)!==ja&&De.current!==null||(pl=!0),(qt&134217727)===0&&(Tn&134217727)===0||Ua===null||Xt(Ua,ja,ze,!1)}function yo(a,e,t){var n=Ca;Ca|=2;var i=U1(),u=P1();(Ua!==a||ja!==e)&&(Or=null,bl(a,e)),e=!1;var f=Va;a:do try{if(Da!==0&&va!==null){var v=va,S=Ke;switch(Da){case 8:po(),f=6;break a;case 3:case 2:case 9:case 6:De.current===null&&(e=!0);var K=Da;if(Da=0,Ke=null,jl(a,v,S,K),t&&pl){f=0;break a}break;default:K=Da,Da=0,Ke=null,jl(a,v,S,K)}}Qm(),f=Va;break}catch(H){R1(a,H)}while(!0);return e&&a.shellSuspendCounter++,mt=yn=null,Ca=n,P.H=i,P.A=u,va===null&&(Ua=null,ja=0,rr()),f}function Qm(){for(;va!==null;)O1(va)}function Wm(a,e){var t=Ca;Ca|=2;var n=U1(),i=P1();Ua!==a||ja!==e?(Or=null,Pr=xe()+500,bl(a,e)):pl=Gl(a,e);a:do try{if(Da!==0&&va!==null){e=va;var u=Ke;e:switch(Da){case 1:Da=0,Ke=null,jl(a,e,u,1);break;case 2:case 9:if(Xh(u)){Da=0,Ke=null,G1(e);break}e=function(){Da!==2&&Da!==9||Ua!==a||(Da=7),nt(a)},u.then(e,e);break a;case 3:Da=7;break a;case 4:Da=5;break a;case 7:Xh(u)?(Da=0,Ke=null,G1(e)):(Da=0,Ke=null,jl(a,e,u,7));break;case 5:var f=null;switch(va.tag){case 26:f=va.memoizedState;case 5:case 27:var v=va;if(f?x2(f):v.stateNode.complete){Da=0,Ke=null;var S=v.sibling;if(S!==null)va=S;else{var K=v.return;K!==null?(va=K,Lr(K)):va=null}break e}}Da=0,Ke=null,jl(a,e,u,5);break;case 6:Da=0,Ke=null,jl(a,e,u,6);break;case 8:po(),Va=6;break a;default:throw Error(s(462))}}$m();break}catch(H){R1(a,H)}while(!0);return mt=yn=null,P.H=n,P.A=i,Ca=t,va!==null?0:(Ua=null,ja=0,rr(),Va)}function $m(){for(;va!==null&&!jf();)O1(va)}function O1(a){var e=s1(a.alternate,a,xt);a.memoizedProps=a.pendingProps,e===null?Lr(a):va=e}function G1(a){var e=a,t=e.alternate;switch(e.tag){case 15:case 0:e=t1(t,e,e.pendingProps,e.type,void 0,ja);break;case 11:e=t1(t,e,e.pendingProps,e.type.render,e.ref,ja);break;case 5:Ks(e);default:c1(t,e),e=va=Ph(e,xt),e=s1(t,e,xt)}a.memoizedProps=a.pendingProps,e===null?Lr(a):va=e}function jl(a,e,t,n){mt=yn=null,Ks(e),ol=null,ti=0;var i=e.return;try{if(Gm(a,i,e,t,ja)){Va=1,Cr(a,Oe(t,a.current)),va=null;return}}catch(u){if(i!==null)throw va=i,u;Va=1,Cr(a,Oe(t,a.current)),va=null;return}e.flags&32768?(Sa||n===1?a=!0:pl||(ja&536870912)!==0?a=!1:(Jt=a=!0,(n===2||n===9||n===3||n===6)&&(n=De.current,n!==null&&n.tag===13&&(n.flags|=16384))),H1(e,a)):Lr(e)}function Lr(a){var e=a;do{if((e.flags&32768)!==0){H1(e,Jt);return}a=e.return;var t=_m(e.alternate,e,xt);if(t!==null){va=t;return}if(e=e.sibling,e!==null){va=e;return}va=e=a}while(e!==null);Va===0&&(Va=5)}function H1(a,e){do{var t=Ym(a.alternate,a);if(t!==null){t.flags&=32767,va=t;return}if(t=a.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(a=a.sibling,a!==null)){va=a;return}va=a=t}while(a!==null);Va=6,va=null}function L1(a,e,t,n,i,u,f,v,S){a.cancelPendingCommit=null;do _r();while(ee!==0);if((Ca&6)!==0)throw Error(s(327));if(e!==null){if(e===a.current)throw Error(s(177));if(u=e.lanes|e.childLanes,u|=ls,Bf(a,t,u,f,v,S),a===Ua&&(va=Ua=null,ja=0),vl=e,Zt=a,Nt=t,fo=u,mo=i,B1=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,e0(Ji,function(){return V1(),null})):(a.callbackNode=null,a.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=P.T,P.T=null,i=Q.p,Q.p=2,f=Ca,Ca|=4;try{Jm(a,e,t)}finally{Ca=f,Q.p=i,P.T=n}}ee=1,_1(),Y1(),J1()}}function _1(){if(ee===1){ee=0;var a=Zt,e=vl,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=P.T,P.T=null;var n=Q.p;Q.p=2;var i=Ca;Ca|=4;try{S1(e,a);var u=Do,f=Ch(a.containerInfo),v=u.focusedElem,S=u.selectionRange;if(f!==v&&v&&v.ownerDocument&&kh(v.ownerDocument.documentElement,v)){if(S!==null&&Iu(v)){var K=S.start,H=S.end;if(H===void 0&&(H=K),"selectionStart"in v)v.selectionStart=K,v.selectionEnd=Math.min(H,v.value.length);else{var J=v.ownerDocument||document,R=J&&J.defaultView||window;if(R.getSelection){var U=R.getSelection(),F=v.textContent.length,ra=Math.min(S.start,F),Ra=S.end===void 0?ra:Math.min(S.end,F);!U.extend&&ra>Ra&&(f=Ra,Ra=ra,ra=f);var k=Th(v,ra),N=Th(v,Ra);if(k&&N&&(U.rangeCount!==1||U.anchorNode!==k.node||U.anchorOffset!==k.offset||U.focusNode!==N.node||U.focusOffset!==N.offset)){var B=J.createRange();B.setStart(k.node,k.offset),U.removeAllRanges(),ra>Ra?(U.addRange(B),U.extend(N.node,N.offset)):(B.setEnd(N.node,N.offset),U.addRange(B))}}}}for(J=[],U=v;U=U.parentNode;)U.nodeType===1&&J.push({element:U,left:U.scrollLeft,top:U.scrollTop});for(typeof v.focus=="function"&&v.focus(),v=0;v<J.length;v++){var _=J[v];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}au=!!Co,Do=Co=null}finally{Ca=i,Q.p=n,P.T=t}}a.current=e,ee=2}}function Y1(){if(ee===2){ee=0;var a=Zt,e=vl,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=P.T,P.T=null;var n=Q.p;Q.p=2;var i=Ca;Ca|=4;try{y1(a,e.alternate,e)}finally{Ca=i,Q.p=n,P.T=t}}ee=3}}function J1(){if(ee===4||ee===3){ee=0,Mf();var a=Zt,e=vl,t=Nt,n=B1;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?ee=5:(ee=0,vl=Zt=null,q1(a,a.pendingLanes));var i=a.pendingLanes;if(i===0&&(Vt=null),Ru(t),e=e.stateNode,Ne&&typeof Ne.onCommitFiberRoot=="function")try{Ne.onCommitFiberRoot(Ol,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=P.T,i=Q.p,Q.p=2,P.T=null;try{for(var u=a.onRecoverableError,f=0;f<n.length;f++){var v=n[f];u(v.value,{componentStack:v.stack})}}finally{P.T=e,Q.p=i}}(Nt&3)!==0&&_r(),nt(a),i=a.pendingLanes,(t&261930)!==0&&(i&42)!==0?a===go?bi++:(bi=0,go=a):bi=0,ji(0)}}function q1(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,ai(e)))}function _r(){return _1(),Y1(),J1(),V1()}function V1(){if(ee!==5)return!1;var a=Zt,e=fo;fo=0;var t=Ru(Nt),n=P.T,i=Q.p;try{Q.p=32>t?32:t,P.T=null,t=mo,mo=null;var u=Zt,f=Nt;if(ee=0,vl=Zt=null,Nt=0,(Ca&6)!==0)throw Error(s(331));var v=Ca;if(Ca|=4,k1(u.current),x1(u,u.current,f,t),Ca=v,ji(0,!1),Ne&&typeof Ne.onPostCommitFiberRoot=="function")try{Ne.onPostCommitFiberRoot(Ol,u)}catch{}return!0}finally{Q.p=i,P.T=n,q1(a,e)}}function Z1(a,e,t){e=Oe(t,e),e=Vs(a.stateNode,e,2),a=Ht(a,e,2),a!==null&&(Hl(a,2),nt(a))}function Ba(a,e,t){if(a.tag===3)Z1(a,a,t);else for(;e!==null;){if(e.tag===3){Z1(e,a,t);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Vt===null||!Vt.has(n))){a=Oe(t,a),t=Xd(2),n=Ht(e,t,2),n!==null&&(Qd(t,n,e,a),Hl(n,2),nt(n));break}}e=e.return}}function vo(a,e,t){var n=a.pingCache;if(n===null){n=a.pingCache=new Zm;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(t)||(oo=!0,i.add(t),a=Fm.bind(null,a,e,t),e.then(a,a))}function Fm(a,e,t){var n=a.pingCache;n!==null&&n.delete(e),a.pingedLanes|=a.suspendedLanes&t,a.warmLanes&=~t,Ua===a&&(ja&t)===t&&(Va===4||Va===3&&(ja&62914560)===ja&&300>xe()-Ur?(Ca&2)===0&&bl(a,0):co|=t,yl===ja&&(yl=0)),nt(a)}function X1(a,e){e===0&&(e=_c()),a=mn(a,e),a!==null&&(Hl(a,e),nt(a))}function Im(a){var e=a.memoizedState,t=0;e!==null&&(t=e.retryLane),X1(a,t)}function a0(a,e){var t=0;switch(a.tag){case 31:case 13:var n=a.stateNode,i=a.memoizedState;i!==null&&(t=i.retryLane);break;case 19:n=a.stateNode;break;case 22:n=a.stateNode._retryCache;break;default:throw Error(s(314))}n!==null&&n.delete(e),X1(a,t)}function e0(a,e){return Ka(a,e)}var Yr=null,Ml=null,bo=!1,Jr=!1,jo=!1,Qt=0;function nt(a){a!==Ml&&a.next===null&&(Ml===null?Yr=Ml=a:Ml=Ml.next=a),Jr=!0,bo||(bo=!0,n0())}function ji(a,e){if(!jo&&Jr){jo=!0;do for(var t=!1,n=Yr;n!==null;){if(a!==0){var i=n.pendingLanes;if(i===0)var u=0;else{var f=n.suspendedLanes,v=n.pingedLanes;u=(1<<31-Te(42|a)+1)-1,u&=i&~(f&~v),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(t=!0,F1(n,u))}else u=ja,u=Xi(n,n===Ua?u:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(u&3)===0||Gl(n,u)||(t=!0,F1(n,u));n=n.next}while(t);jo=!1}}function t0(){Q1()}function Q1(){Jr=bo=!1;var a=0;Qt!==0&&f0()&&(a=Qt);for(var e=xe(),t=null,n=Yr;n!==null;){var i=n.next,u=W1(n,e);u===0?(n.next=null,t===null?Yr=i:t.next=i,i===null&&(Ml=t)):(t=n,(a!==0||(u&3)!==0)&&(Jr=!0)),n=i}ee!==0&&ee!==5||ji(a),Qt!==0&&(Qt=0)}function W1(a,e){for(var t=a.suspendedLanes,n=a.pingedLanes,i=a.expirationTimes,u=a.pendingLanes&-62914561;0<u;){var f=31-Te(u),v=1<<f,S=i[f];S===-1?((v&t)===0||(v&n)!==0)&&(i[f]=Df(v,e)):S<=e&&(a.expiredLanes|=v),u&=~v}if(e=Ua,t=ja,t=Xi(a,a===e?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n=a.callbackNode,t===0||a===e&&(Da===2||Da===9)||a.cancelPendingCommit!==null)return n!==null&&n!==null&&st(n),a.callbackNode=null,a.callbackPriority=0;if((t&3)===0||Gl(a,t)){if(e=t&-t,e===a.callbackPriority)return e;switch(n!==null&&st(n),Ru(t)){case 2:case 8:t=Hc;break;case 32:t=Ji;break;case 268435456:t=Lc;break;default:t=Ji}return n=$1.bind(null,a),t=Ka(t,n),a.callbackPriority=e,a.callbackNode=t,e}return n!==null&&n!==null&&st(n),a.callbackPriority=2,a.callbackNode=null,2}function $1(a,e){if(ee!==0&&ee!==5)return a.callbackNode=null,a.callbackPriority=0,null;var t=a.callbackNode;if(_r()&&a.callbackNode!==t)return null;var n=ja;return n=Xi(a,a===Ua?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n===0?null:(z1(a,n,e),W1(a,xe()),a.callbackNode!=null&&a.callbackNode===t?$1.bind(null,a):null)}function F1(a,e){if(_r())return null;z1(a,e,!0)}function n0(){g0(function(){(Ca&6)!==0?Ka(Gc,t0):Q1()})}function Mo(){if(Qt===0){var a=rl;a===0&&(a=qi,qi<<=1,(qi&261888)===0&&(qi=256)),Qt=a}return Qt}function I1(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:Fi(""+a)}function a2(a,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,a.id&&t.setAttribute("form",a.id),e.parentNode.insertBefore(t,e),a=new FormData(a),t.parentNode.removeChild(t),a}function l0(a,e,t,n,i){if(e==="submit"&&t&&t.stateNode===i){var u=I1((i[ye]||null).action),f=n.submitter;f&&(e=(e=f[ye]||null)?I1(e.formAction):f.getAttribute("formAction"),e!==null&&(u=e,f=null));var v=new tr("action","action",null,n,i);a.push({event:v,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Qt!==0){var S=f?a2(i,f):new FormData(i);Hs(t,{pending:!0,data:S,method:i.method,action:u},null,S)}}else typeof u=="function"&&(v.preventDefault(),S=f?a2(i,f):new FormData(i),Hs(t,{pending:!0,data:S,method:i.method,action:u},u,S))},currentTarget:i}]})}}for(var So=0;So<ns.length;So++){var Ao=ns[So],i0=Ao.toLowerCase(),r0=Ao[0].toUpperCase()+Ao.slice(1);Xe(i0,"on"+r0)}Xe(Kh,"onAnimationEnd"),Xe(zh,"onAnimationIteration"),Xe(Eh,"onAnimationStart"),Xe("dblclick","onDoubleClick"),Xe("focusin","onFocus"),Xe("focusout","onBlur"),Xe(Sm,"onTransitionRun"),Xe(Am,"onTransitionStart"),Xe(xm,"onTransitionCancel"),Xe(Rh,"onTransitionEnd"),Vn("onMouseEnter",["mouseout","mouseover"]),Vn("onMouseLeave",["mouseout","mouseover"]),Vn("onPointerEnter",["pointerout","pointerover"]),Vn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),u0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Mi));function e2(a,e){e=(e&4)!==0;for(var t=0;t<a.length;t++){var n=a[t],i=n.event;n=n.listeners;a:{var u=void 0;if(e)for(var f=n.length-1;0<=f;f--){var v=n[f],S=v.instance,K=v.currentTarget;if(v=v.listener,S!==u&&i.isPropagationStopped())break a;u=v,i.currentTarget=K;try{u(i)}catch(H){ir(H)}i.currentTarget=null,u=S}else for(f=0;f<n.length;f++){if(v=n[f],S=v.instance,K=v.currentTarget,v=v.listener,S!==u&&i.isPropagationStopped())break a;u=v,i.currentTarget=K;try{u(i)}catch(H){ir(H)}i.currentTarget=null,u=S}}}}function ba(a,e){var t=e[wu];t===void 0&&(t=e[wu]=new Set);var n=a+"__bubble";t.has(n)||(t2(e,a,2,!1),t.add(n))}function xo(a,e,t){var n=0;e&&(n|=4),t2(t,a,n,e)}var qr="_reactListening"+Math.random().toString(36).slice(2);function No(a){if(!a[qr]){a[qr]=!0,Qc.forEach(function(t){t!=="selectionchange"&&(u0.has(t)||xo(t,!1,a),xo(t,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[qr]||(e[qr]=!0,xo("selectionchange",!1,e))}}function t2(a,e,t,n){switch(K2(e)){case 2:var i=w0;break;case 8:i=U0;break;default:i=Ho}t=i.bind(null,e,t,a),i=void 0,!Ju||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?a.addEventListener(e,t,{capture:!0,passive:i}):a.addEventListener(e,t,!0):i!==void 0?a.addEventListener(e,t,{passive:i}):a.addEventListener(e,t,!1)}function To(a,e,t,n,i){var u=n;if((e&1)===0&&(e&2)===0&&n!==null)a:for(;;){if(n===null)return;var f=n.tag;if(f===3||f===4){var v=n.stateNode.containerInfo;if(v===i)break;if(f===4)for(f=n.return;f!==null;){var S=f.tag;if((S===3||S===4)&&f.stateNode.containerInfo===i)return;f=f.return}for(;v!==null;){if(f=Yn(v),f===null)return;if(S=f.tag,S===5||S===6||S===26||S===27){n=u=f;continue a}v=v.parentNode}}n=n.return}uh(function(){var K=u,H=_u(t),J=[];a:{var R=wh.get(a);if(R!==void 0){var U=tr,F=a;switch(a){case"keypress":if(ar(t)===0)break a;case"keydown":case"keyup":U=am;break;case"focusin":F="focus",U=Xu;break;case"focusout":F="blur",U=Xu;break;case"beforeblur":case"afterblur":U=Xu;break;case"click":if(t.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":U=ch;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":U=_f;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":U=nm;break;case Kh:case zh:case Eh:U=qf;break;case Rh:U=im;break;case"scroll":case"scrollend":U=Hf;break;case"wheel":U=um;break;case"copy":case"cut":case"paste":U=Zf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":U=dh;break;case"toggle":case"beforetoggle":U=om}var ra=(e&4)!==0,Ra=!ra&&(a==="scroll"||a==="scrollend"),k=ra?R!==null?R+"Capture":null:R;ra=[];for(var N=K,B;N!==null;){var _=N;if(B=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||B===null||k===null||(_=Yl(N,k),_!=null&&ra.push(Si(N,_,B))),Ra)break;N=N.return}0<ra.length&&(R=new U(R,F,null,t,H),J.push({event:R,listeners:ra}))}}if((e&7)===0){a:{if(R=a==="mouseover"||a==="pointerover",U=a==="mouseout"||a==="pointerout",R&&t!==Lu&&(F=t.relatedTarget||t.fromElement)&&(Yn(F)||F[_n]))break a;if((U||R)&&(R=H.window===H?H:(R=H.ownerDocument)?R.defaultView||R.parentWindow:window,U?(F=t.relatedTarget||t.toElement,U=K,F=F?Yn(F):null,F!==null&&(Ra=d(F),ra=F.tag,F!==Ra||ra!==5&&ra!==27&&ra!==6)&&(F=null)):(U=null,F=K),U!==F)){if(ra=ch,_="onMouseLeave",k="onMouseEnter",N="mouse",(a==="pointerout"||a==="pointerover")&&(ra=dh,_="onPointerLeave",k="onPointerEnter",N="pointer"),Ra=U==null?R:_l(U),B=F==null?R:_l(F),R=new ra(_,N+"leave",U,t,H),R.target=Ra,R.relatedTarget=B,_=null,Yn(H)===K&&(ra=new ra(k,N+"enter",F,t,H),ra.target=B,ra.relatedTarget=Ra,_=ra),Ra=_,U&&F)e:{for(ra=s0,k=U,N=F,B=0,_=k;_;_=ra(_))B++;_=0;for(var ia=N;ia;ia=ra(ia))_++;for(;0<B-_;)k=ra(k),B--;for(;0<_-B;)N=ra(N),_--;for(;B--;){if(k===N||N!==null&&k===N.alternate){ra=k;break e}k=ra(k),N=ra(N)}ra=null}else ra=null;U!==null&&n2(J,R,U,ra,!1),F!==null&&Ra!==null&&n2(J,Ra,F,ra,!0)}}a:{if(R=K?_l(K):window,U=R.nodeName&&R.nodeName.toLowerCase(),U==="select"||U==="input"&&R.type==="file")var Ta=jh;else if(vh(R))if(Mh)Ta=bm;else{Ta=ym;var ta=pm}else U=R.nodeName,!U||U.toLowerCase()!=="input"||R.type!=="checkbox"&&R.type!=="radio"?K&&Hu(K.elementType)&&(Ta=jh):Ta=vm;if(Ta&&(Ta=Ta(a,K))){bh(J,Ta,t,H);break a}ta&&ta(a,R,K),a==="focusout"&&K&&R.type==="number"&&K.memoizedProps.value!=null&&Gu(R,"number",R.value)}switch(ta=K?_l(K):window,a){case"focusin":(vh(ta)||ta.contentEditable==="true")&&(Fn=ta,as=K,$l=null);break;case"focusout":$l=as=Fn=null;break;case"mousedown":es=!0;break;case"contextmenu":case"mouseup":case"dragend":es=!1,Dh(J,t,H);break;case"selectionchange":if(Mm)break;case"keydown":case"keyup":Dh(J,t,H)}var da;if(Wu)a:{switch(a){case"compositionstart":var Ma="onCompositionStart";break a;case"compositionend":Ma="onCompositionEnd";break a;case"compositionupdate":Ma="onCompositionUpdate";break a}Ma=void 0}else $n?ph(a,t)&&(Ma="onCompositionEnd"):a==="keydown"&&t.keyCode===229&&(Ma="onCompositionStart");Ma&&(fh&&t.locale!=="ko"&&($n||Ma!=="onCompositionStart"?Ma==="onCompositionEnd"&&$n&&(da=sh()):(Et=H,qu="value"in Et?Et.value:Et.textContent,$n=!0)),ta=Vr(K,Ma),0<ta.length&&(Ma=new hh(Ma,a,null,t,H),J.push({event:Ma,listeners:ta}),da?Ma.data=da:(da=yh(t),da!==null&&(Ma.data=da)))),(da=hm?dm(a,t):fm(a,t))&&(Ma=Vr(K,"onBeforeInput"),0<Ma.length&&(ta=new hh("onBeforeInput","beforeinput",null,t,H),J.push({event:ta,listeners:Ma}),ta.data=da)),l0(J,a,K,t,H)}e2(J,e)})}function Si(a,e,t){return{instance:a,listener:e,currentTarget:t}}function Vr(a,e){for(var t=e+"Capture",n=[];a!==null;){var i=a,u=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||u===null||(i=Yl(a,t),i!=null&&n.unshift(Si(a,i,u)),i=Yl(a,e),i!=null&&n.push(Si(a,i,u))),a.tag===3)return n;a=a.return}return[]}function s0(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function n2(a,e,t,n,i){for(var u=e._reactName,f=[];t!==null&&t!==n;){var v=t,S=v.alternate,K=v.stateNode;if(v=v.tag,S!==null&&S===n)break;v!==5&&v!==26&&v!==27||K===null||(S=K,i?(K=Yl(t,u),K!=null&&f.unshift(Si(t,K,S))):i||(K=Yl(t,u),K!=null&&f.push(Si(t,K,S)))),t=t.return}f.length!==0&&a.push({event:e,listeners:f})}var o0=/\r\n?/g,c0=/\u0000|\uFFFD/g;function l2(a){return(typeof a=="string"?a:""+a).replace(o0,`
`).replace(c0,"")}function i2(a,e){return e=l2(e),l2(a)===e}function Ea(a,e,t,n,i,u){switch(t){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||Xn(a,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&Xn(a,""+n);break;case"className":Wi(a,"class",n);break;case"tabIndex":Wi(a,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Wi(a,t,n);break;case"style":ih(a,n,u);break;case"data":if(e!=="object"){Wi(a,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||t!=="href")){a.removeAttribute(t);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(t);break}n=Fi(""+n),a.setAttribute(t,n);break;case"action":case"formAction":if(typeof n=="function"){a.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(t==="formAction"?(e!=="input"&&Ea(a,e,"name",i.name,i,null),Ea(a,e,"formEncType",i.formEncType,i,null),Ea(a,e,"formMethod",i.formMethod,i,null),Ea(a,e,"formTarget",i.formTarget,i,null)):(Ea(a,e,"encType",i.encType,i,null),Ea(a,e,"method",i.method,i,null),Ea(a,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(t);break}n=Fi(""+n),a.setAttribute(t,n);break;case"onClick":n!=null&&(a.onclick=ct);break;case"onScroll":n!=null&&ba("scroll",a);break;case"onScrollEnd":n!=null&&ba("scrollend",a);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(s(61));if(t=n.__html,t!=null){if(i.children!=null)throw Error(s(60));a.innerHTML=t}}break;case"multiple":a.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":a.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){a.removeAttribute("xlink:href");break}t=Fi(""+n),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,""+n):a.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,""):a.removeAttribute(t);break;case"capture":case"download":n===!0?a.setAttribute(t,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,n):a.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?a.setAttribute(t,n):a.removeAttribute(t);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?a.removeAttribute(t):a.setAttribute(t,n);break;case"popover":ba("beforetoggle",a),ba("toggle",a),Qi(a,"popover",n);break;case"xlinkActuate":ot(a,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ot(a,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ot(a,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ot(a,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ot(a,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ot(a,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ot(a,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ot(a,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ot(a,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Qi(a,"is",n);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=Of.get(t)||t,Qi(a,t,n))}}function ko(a,e,t,n,i,u){switch(t){case"style":ih(a,n,u);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(s(61));if(t=n.__html,t!=null){if(i.children!=null)throw Error(s(60));a.innerHTML=t}}break;case"children":typeof n=="string"?Xn(a,n):(typeof n=="number"||typeof n=="bigint")&&Xn(a,""+n);break;case"onScroll":n!=null&&ba("scroll",a);break;case"onScrollEnd":n!=null&&ba("scrollend",a);break;case"onClick":n!=null&&(a.onclick=ct);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Wc.hasOwnProperty(t))a:{if(t[0]==="o"&&t[1]==="n"&&(i=t.endsWith("Capture"),e=t.slice(2,i?t.length-7:void 0),u=a[ye]||null,u=u!=null?u[t]:null,typeof u=="function"&&a.removeEventListener(e,u,i),typeof n=="function")){typeof u!="function"&&u!==null&&(t in a?a[t]=null:a.hasAttribute(t)&&a.removeAttribute(t)),a.addEventListener(e,n,i);break a}t in a?a[t]=n:n===!0?a.setAttribute(t,""):Qi(a,t,n)}}}function ce(a,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ba("error",a),ba("load",a);var n=!1,i=!1,u;for(u in t)if(t.hasOwnProperty(u)){var f=t[u];if(f!=null)switch(u){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ea(a,e,u,f,t,null)}}i&&Ea(a,e,"srcSet",t.srcSet,t,null),n&&Ea(a,e,"src",t.src,t,null);return;case"input":ba("invalid",a);var v=u=f=i=null,S=null,K=null;for(n in t)if(t.hasOwnProperty(n)){var H=t[n];if(H!=null)switch(n){case"name":i=H;break;case"type":f=H;break;case"checked":S=H;break;case"defaultChecked":K=H;break;case"value":u=H;break;case"defaultValue":v=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(s(137,e));break;default:Ea(a,e,n,H,t,null)}}eh(a,u,v,S,K,f,i,!1);return;case"select":ba("invalid",a),n=f=u=null;for(i in t)if(t.hasOwnProperty(i)&&(v=t[i],v!=null))switch(i){case"value":u=v;break;case"defaultValue":f=v;break;case"multiple":n=v;default:Ea(a,e,i,v,t,null)}e=u,t=f,a.multiple=!!n,e!=null?Zn(a,!!n,e,!1):t!=null&&Zn(a,!!n,t,!0);return;case"textarea":ba("invalid",a),u=i=n=null;for(f in t)if(t.hasOwnProperty(f)&&(v=t[f],v!=null))switch(f){case"value":n=v;break;case"defaultValue":i=v;break;case"children":u=v;break;case"dangerouslySetInnerHTML":if(v!=null)throw Error(s(91));break;default:Ea(a,e,f,v,t,null)}nh(a,n,i,u);return;case"option":for(S in t)t.hasOwnProperty(S)&&(n=t[S],n!=null)&&(S==="selected"?a.selected=n&&typeof n!="function"&&typeof n!="symbol":Ea(a,e,S,n,t,null));return;case"dialog":ba("beforetoggle",a),ba("toggle",a),ba("cancel",a),ba("close",a);break;case"iframe":case"object":ba("load",a);break;case"video":case"audio":for(n=0;n<Mi.length;n++)ba(Mi[n],a);break;case"image":ba("error",a),ba("load",a);break;case"details":ba("toggle",a);break;case"embed":case"source":case"link":ba("error",a),ba("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in t)if(t.hasOwnProperty(K)&&(n=t[K],n!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ea(a,e,K,n,t,null)}return;default:if(Hu(e)){for(H in t)t.hasOwnProperty(H)&&(n=t[H],n!==void 0&&ko(a,e,H,n,t,void 0));return}}for(v in t)t.hasOwnProperty(v)&&(n=t[v],n!=null&&Ea(a,e,v,n,t,null))}function h0(a,e,t,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,u=null,f=null,v=null,S=null,K=null,H=null;for(U in t){var J=t[U];if(t.hasOwnProperty(U)&&J!=null)switch(U){case"checked":break;case"value":break;case"defaultValue":S=J;default:n.hasOwnProperty(U)||Ea(a,e,U,null,n,J)}}for(var R in n){var U=n[R];if(J=t[R],n.hasOwnProperty(R)&&(U!=null||J!=null))switch(R){case"type":u=U;break;case"name":i=U;break;case"checked":K=U;break;case"defaultChecked":H=U;break;case"value":f=U;break;case"defaultValue":v=U;break;case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(s(137,e));break;default:U!==J&&Ea(a,e,R,U,n,J)}}Ou(a,f,v,S,K,H,u,i);return;case"select":U=f=v=R=null;for(u in t)if(S=t[u],t.hasOwnProperty(u)&&S!=null)switch(u){case"value":break;case"multiple":U=S;default:n.hasOwnProperty(u)||Ea(a,e,u,null,n,S)}for(i in n)if(u=n[i],S=t[i],n.hasOwnProperty(i)&&(u!=null||S!=null))switch(i){case"value":R=u;break;case"defaultValue":v=u;break;case"multiple":f=u;default:u!==S&&Ea(a,e,i,u,n,S)}e=v,t=f,n=U,R!=null?Zn(a,!!t,R,!1):!!n!=!!t&&(e!=null?Zn(a,!!t,e,!0):Zn(a,!!t,t?[]:"",!1));return;case"textarea":U=R=null;for(v in t)if(i=t[v],t.hasOwnProperty(v)&&i!=null&&!n.hasOwnProperty(v))switch(v){case"value":break;case"children":break;default:Ea(a,e,v,null,n,i)}for(f in n)if(i=n[f],u=t[f],n.hasOwnProperty(f)&&(i!=null||u!=null))switch(f){case"value":R=i;break;case"defaultValue":U=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(s(91));break;default:i!==u&&Ea(a,e,f,i,n,u)}th(a,R,U);return;case"option":for(var F in t)R=t[F],t.hasOwnProperty(F)&&R!=null&&!n.hasOwnProperty(F)&&(F==="selected"?a.selected=!1:Ea(a,e,F,null,n,R));for(S in n)R=n[S],U=t[S],n.hasOwnProperty(S)&&R!==U&&(R!=null||U!=null)&&(S==="selected"?a.selected=R&&typeof R!="function"&&typeof R!="symbol":Ea(a,e,S,R,n,U));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ra in t)R=t[ra],t.hasOwnProperty(ra)&&R!=null&&!n.hasOwnProperty(ra)&&Ea(a,e,ra,null,n,R);for(K in n)if(R=n[K],U=t[K],n.hasOwnProperty(K)&&R!==U&&(R!=null||U!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(137,e));break;default:Ea(a,e,K,R,n,U)}return;default:if(Hu(e)){for(var Ra in t)R=t[Ra],t.hasOwnProperty(Ra)&&R!==void 0&&!n.hasOwnProperty(Ra)&&ko(a,e,Ra,void 0,n,R);for(H in n)R=n[H],U=t[H],!n.hasOwnProperty(H)||R===U||R===void 0&&U===void 0||ko(a,e,H,R,n,U);return}}for(var k in t)R=t[k],t.hasOwnProperty(k)&&R!=null&&!n.hasOwnProperty(k)&&Ea(a,e,k,null,n,R);for(J in n)R=n[J],U=t[J],!n.hasOwnProperty(J)||R===U||R==null&&U==null||Ea(a,e,J,R,n,U)}function r2(a){switch(a){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function d0(){if(typeof performance.getEntriesByType=="function"){for(var a=0,e=0,t=performance.getEntriesByType("resource"),n=0;n<t.length;n++){var i=t[n],u=i.transferSize,f=i.initiatorType,v=i.duration;if(u&&v&&r2(f)){for(f=0,v=i.responseEnd,n+=1;n<t.length;n++){var S=t[n],K=S.startTime;if(K>v)break;var H=S.transferSize,J=S.initiatorType;H&&r2(J)&&(S=S.responseEnd,f+=H*(S<v?1:(v-K)/(S-K)))}if(--n,e+=8*(u+f)/(i.duration/1e3),a++,10<a)break}}if(0<a)return e/a/1e6}return navigator.connection&&(a=navigator.connection.downlink,typeof a=="number")?a:5}var Co=null,Do=null;function Zr(a){return a.nodeType===9?a:a.ownerDocument}function u2(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function s2(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function Bo(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ko=null;function f0(){var a=window.event;return a&&a.type==="popstate"?a===Ko?!1:(Ko=a,!0):(Ko=null,!1)}var o2=typeof setTimeout=="function"?setTimeout:void 0,m0=typeof clearTimeout=="function"?clearTimeout:void 0,c2=typeof Promise=="function"?Promise:void 0,g0=typeof queueMicrotask=="function"?queueMicrotask:typeof c2<"u"?function(a){return c2.resolve(null).then(a).catch(p0)}:o2;function p0(a){setTimeout(function(){throw a})}function Wt(a){return a==="head"}function h2(a,e){var t=e,n=0;do{var i=t.nextSibling;if(a.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"||t==="/&"){if(n===0){a.removeChild(i),Nl(e);return}n--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")n++;else if(t==="html")Ai(a.ownerDocument.documentElement);else if(t==="head"){t=a.ownerDocument.head,Ai(t);for(var u=t.firstChild;u;){var f=u.nextSibling,v=u.nodeName;u[Ll]||v==="SCRIPT"||v==="STYLE"||v==="LINK"&&u.rel.toLowerCase()==="stylesheet"||t.removeChild(u),u=f}}else t==="body"&&Ai(a.ownerDocument.body);t=i}while(t);Nl(e)}function d2(a,e){var t=a;a=0;do{var n=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),n&&n.nodeType===8)if(t=n.data,t==="/$"){if(a===0)break;a--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||a++;t=n}while(t)}function zo(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":zo(t),Uu(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}a.removeChild(t)}}function y0(a,e,t,n){for(;a.nodeType===1;){var i=t;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(n){if(!a[Ll])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(u=a.getAttribute("rel"),u==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(u!==i.rel||a.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||a.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||a.getAttribute("title")!==(i.title==null?null:i.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(u=a.getAttribute("src"),(u!==(i.src==null?null:i.src)||a.getAttribute("type")!==(i.type==null?null:i.type)||a.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&u&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var u=i.name==null?null:""+i.name;if(i.type==="hidden"&&a.getAttribute("name")===u)return a}else return a;if(a=Ye(a.nextSibling),a===null)break}return null}function v0(a,e,t){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!t||(a=Ye(a.nextSibling),a===null))return null;return a}function f2(a,e){for(;a.nodeType!==8;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!e||(a=Ye(a.nextSibling),a===null))return null;return a}function Eo(a){return a.data==="$?"||a.data==="$~"}function Ro(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState!=="loading"}function b0(a,e){var t=a.ownerDocument;if(a.data==="$~")a._reactRetry=e;else if(a.data!=="$?"||t.readyState!=="loading")e();else{var n=function(){e(),t.removeEventListener("DOMContentLoaded",n)};t.addEventListener("DOMContentLoaded",n),a._reactRetry=n}}function Ye(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return a}var wo=null;function m2(a){a=a.nextSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="/$"||t==="/&"){if(e===0)return Ye(a.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}a=a.nextSibling}return null}function g2(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return a;e--}else t!=="/$"&&t!=="/&"||e++}a=a.previousSibling}return null}function p2(a,e,t){switch(e=Zr(t),a){case"html":if(a=e.documentElement,!a)throw Error(s(452));return a;case"head":if(a=e.head,!a)throw Error(s(453));return a;case"body":if(a=e.body,!a)throw Error(s(454));return a;default:throw Error(s(451))}}function Ai(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Uu(a)}var Je=new Map,y2=new Set;function Xr(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var Tt=Q.d;Q.d={f:j0,r:M0,D:S0,C:A0,L:x0,m:N0,X:k0,S:T0,M:C0};function j0(){var a=Tt.f(),e=Gr();return a||e}function M0(a){var e=Jn(a);e!==null&&e.tag===5&&e.type==="form"?Rd(e):Tt.r(a)}var Sl=typeof document>"u"?null:document;function v2(a,e,t){var n=Sl;if(n&&typeof e=="string"&&e){var i=Ue(e);i='link[rel="'+a+'"][href="'+i+'"]',typeof t=="string"&&(i+='[crossorigin="'+t+'"]'),y2.has(i)||(y2.add(i),a={rel:a,crossOrigin:t,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),ce(e,"link",a),te(e),n.head.appendChild(e)))}}function S0(a){Tt.D(a),v2("dns-prefetch",a,null)}function A0(a,e){Tt.C(a,e),v2("preconnect",a,e)}function x0(a,e,t){Tt.L(a,e,t);var n=Sl;if(n&&a&&e){var i='link[rel="preload"][as="'+Ue(e)+'"]';e==="image"&&t&&t.imageSrcSet?(i+='[imagesrcset="'+Ue(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(i+='[imagesizes="'+Ue(t.imageSizes)+'"]')):i+='[href="'+Ue(a)+'"]';var u=i;switch(e){case"style":u=Al(a);break;case"script":u=xl(a)}Je.has(u)||(a=j({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:a,as:e},t),Je.set(u,a),n.querySelector(i)!==null||e==="style"&&n.querySelector(xi(u))||e==="script"&&n.querySelector(Ni(u))||(e=n.createElement("link"),ce(e,"link",a),te(e),n.head.appendChild(e)))}}function N0(a,e){Tt.m(a,e);var t=Sl;if(t&&a){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Ue(n)+'"][href="'+Ue(a)+'"]',u=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=xl(a)}if(!Je.has(u)&&(a=j({rel:"modulepreload",href:a},e),Je.set(u,a),t.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Ni(u)))return}n=t.createElement("link"),ce(n,"link",a),te(n),t.head.appendChild(n)}}}function T0(a,e,t){Tt.S(a,e,t);var n=Sl;if(n&&a){var i=qn(n).hoistableStyles,u=Al(a);e=e||"default";var f=i.get(u);if(!f){var v={loading:0,preload:null};if(f=n.querySelector(xi(u)))v.loading=5;else{a=j({rel:"stylesheet",href:a,"data-precedence":e},t),(t=Je.get(u))&&Uo(a,t);var S=f=n.createElement("link");te(S),ce(S,"link",a),S._p=new Promise(function(K,H){S.onload=K,S.onerror=H}),S.addEventListener("load",function(){v.loading|=1}),S.addEventListener("error",function(){v.loading|=2}),v.loading|=4,Qr(f,e,n)}f={type:"stylesheet",instance:f,count:1,state:v},i.set(u,f)}}}function k0(a,e){Tt.X(a,e);var t=Sl;if(t&&a){var n=qn(t).hoistableScripts,i=xl(a),u=n.get(i);u||(u=t.querySelector(Ni(i)),u||(a=j({src:a,async:!0},e),(e=Je.get(i))&&Po(a,e),u=t.createElement("script"),te(u),ce(u,"link",a),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},n.set(i,u))}}function C0(a,e){Tt.M(a,e);var t=Sl;if(t&&a){var n=qn(t).hoistableScripts,i=xl(a),u=n.get(i);u||(u=t.querySelector(Ni(i)),u||(a=j({src:a,async:!0,type:"module"},e),(e=Je.get(i))&&Po(a,e),u=t.createElement("script"),te(u),ce(u,"link",a),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},n.set(i,u))}}function b2(a,e,t,n){var i=(i=sa.current)?Xr(i):null;if(!i)throw Error(s(446));switch(a){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=Al(t.href),t=qn(i).hoistableStyles,n=t.get(e),n||(n={type:"style",instance:null,count:0,state:null},t.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){a=Al(t.href);var u=qn(i).hoistableStyles,f=u.get(a);if(f||(i=i.ownerDocument||i,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(a,f),(u=i.querySelector(xi(a)))&&!u._p&&(f.instance=u,f.state.loading=5),Je.has(a)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Je.set(a,t),u||D0(i,a,t,f.state))),e&&n===null)throw Error(s(528,""));return f}if(e&&n!==null)throw Error(s(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=xl(t),t=qn(i).hoistableScripts,n=t.get(e),n||(n={type:"script",instance:null,count:0,state:null},t.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,a))}}function Al(a){return'href="'+Ue(a)+'"'}function xi(a){return'link[rel="stylesheet"]['+a+"]"}function j2(a){return j({},a,{"data-precedence":a.precedence,precedence:null})}function D0(a,e,t,n){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=a.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),ce(e,"link",t),te(e),a.head.appendChild(e))}function xl(a){return'[src="'+Ue(a)+'"]'}function Ni(a){return"script[async]"+a}function M2(a,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var n=a.querySelector('style[data-href~="'+Ue(t.href)+'"]');if(n)return e.instance=n,te(n),n;var i=j({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return n=(a.ownerDocument||a).createElement("style"),te(n),ce(n,"style",i),Qr(n,t.precedence,a),e.instance=n;case"stylesheet":i=Al(t.href);var u=a.querySelector(xi(i));if(u)return e.state.loading|=4,e.instance=u,te(u),u;n=j2(t),(i=Je.get(i))&&Uo(n,i),u=(a.ownerDocument||a).createElement("link"),te(u);var f=u;return f._p=new Promise(function(v,S){f.onload=v,f.onerror=S}),ce(u,"link",n),e.state.loading|=4,Qr(u,t.precedence,a),e.instance=u;case"script":return u=xl(t.src),(i=a.querySelector(Ni(u)))?(e.instance=i,te(i),i):(n=t,(i=Je.get(u))&&(n=j({},t),Po(n,i)),a=a.ownerDocument||a,i=a.createElement("script"),te(i),ce(i,"link",n),a.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Qr(n,t.precedence,a));return e.instance}function Qr(a,e,t){for(var n=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,u=i,f=0;f<n.length;f++){var v=n[f];if(v.dataset.precedence===e)u=v;else if(u!==i)break}u?u.parentNode.insertBefore(a,u.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(a,e.firstChild))}function Uo(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function Po(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var Wr=null;function S2(a,e,t){if(Wr===null){var n=new Map,i=Wr=new Map;i.set(t,n)}else i=Wr,n=i.get(t),n||(n=new Map,i.set(t,n));if(n.has(a))return n;for(n.set(a,null),t=t.getElementsByTagName(a),i=0;i<t.length;i++){var u=t[i];if(!(u[Ll]||u[re]||a==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var f=u.getAttribute(e)||"";f=a+f;var v=n.get(f);v?v.push(u):n.set(f,[u])}}return n}function A2(a,e,t){a=a.ownerDocument||a,a.head.insertBefore(t,e==="title"?a.querySelector("head > title"):null)}function B0(a,e,t){if(t===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(a=e.disabled,typeof e.precedence=="string"&&a==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function x2(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}function K0(a,e,t,n){if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=Al(n.href),u=e.querySelector(xi(i));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=$r.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=u,te(u);return}u=e.ownerDocument||e,n=j2(n),(i=Je.get(i))&&Uo(n,i),u=u.createElement("link"),te(u);var f=u;f._p=new Promise(function(v,S){f.onload=v,f.onerror=S}),ce(u,"link",n),t.instance=u}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=$r.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}var Oo=0;function z0(a,e){return a.stylesheets&&a.count===0&&Ir(a,a.stylesheets),0<a.count||0<a.imgCount?function(t){var n=setTimeout(function(){if(a.stylesheets&&Ir(a,a.stylesheets),a.unsuspend){var u=a.unsuspend;a.unsuspend=null,u()}},6e4+e);0<a.imgBytes&&Oo===0&&(Oo=62500*d0());var i=setTimeout(function(){if(a.waitingForImages=!1,a.count===0&&(a.stylesheets&&Ir(a,a.stylesheets),a.unsuspend)){var u=a.unsuspend;a.unsuspend=null,u()}},(a.imgBytes>Oo?50:800)+e);return a.unsuspend=t,function(){a.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function $r(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ir(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var Fr=null;function Ir(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,Fr=new Map,e.forEach(E0,a),Fr=null,$r.call(a))}function E0(a,e){if(!(e.state.loading&4)){var t=Fr.get(a);if(t)var n=t.get(null);else{t=new Map,Fr.set(a,t);for(var i=a.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<i.length;u++){var f=i[u];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(t.set(f.dataset.precedence,f),n=f)}n&&t.set(null,n)}i=e.instance,f=i.getAttribute("data-precedence"),u=t.get(f)||n,u===n&&t.set(null,i),t.set(f,i),this.count++,n=$r.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),u?u.parentNode.insertBefore(i,u.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(i,a.firstChild)),e.state.loading|=4}}var Ti={$$typeof:O,Provider:null,Consumer:null,_currentValue:aa,_currentValue2:aa,_threadCount:0};function R0(a,e,t,n,i,u,f,v,S){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=zu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zu(0),this.hiddenUpdates=zu(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=u,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=S,this.incompleteTransitions=new Map}function N2(a,e,t,n,i,u,f,v,S,K,H,J){return a=new R0(a,e,t,f,S,K,H,J,v),e=1,u===!0&&(e|=24),u=Ce(3,null,null,e),a.current=u,u.stateNode=a,e=ps(),e.refCount++,a.pooledCache=e,e.refCount++,u.memoizedState={element:n,isDehydrated:t,cache:e},js(u),a}function T2(a){return a?(a=el,a):el}function k2(a,e,t,n,i,u){i=T2(i),n.context===null?n.context=i:n.pendingContext=i,n=Gt(e),n.payload={element:t},u=u===void 0?null:u,u!==null&&(n.callback=u),t=Ht(a,n,e),t!==null&&(Ae(t,a,e),li(t,a,e))}function C2(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var t=a.retryLane;a.retryLane=t!==0&&t<e?t:e}}function Go(a,e){C2(a,e),(a=a.alternate)&&C2(a,e)}function D2(a){if(a.tag===13||a.tag===31){var e=mn(a,67108864);e!==null&&Ae(e,a,67108864),Go(a,67108864)}}function B2(a){if(a.tag===13||a.tag===31){var e=Ee();e=Eu(e);var t=mn(a,e);t!==null&&Ae(t,a,e),Go(a,e)}}var au=!0;function w0(a,e,t,n){var i=P.T;P.T=null;var u=Q.p;try{Q.p=2,Ho(a,e,t,n)}finally{Q.p=u,P.T=i}}function U0(a,e,t,n){var i=P.T;P.T=null;var u=Q.p;try{Q.p=8,Ho(a,e,t,n)}finally{Q.p=u,P.T=i}}function Ho(a,e,t,n){if(au){var i=Lo(n);if(i===null)To(a,e,n,eu,t),z2(a,n);else if(O0(i,a,e,t,n))n.stopPropagation();else if(z2(a,n),e&4&&-1<P0.indexOf(a)){for(;i!==null;){var u=Jn(i);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var f=on(u.pendingLanes);if(f!==0){var v=u;for(v.pendingLanes|=2,v.entangledLanes|=2;f;){var S=1<<31-Te(f);v.entanglements[1]|=S,f&=~S}nt(u),(Ca&6)===0&&(Pr=xe()+500,ji(0))}}break;case 31:case 13:v=mn(u,2),v!==null&&Ae(v,u,2),Gr(),Go(u,2)}if(u=Lo(n),u===null&&To(a,e,n,eu,t),u===i)break;i=u}i!==null&&n.stopPropagation()}else To(a,e,n,null,t)}}function Lo(a){return a=_u(a),_o(a)}var eu=null;function _o(a){if(eu=null,a=Yn(a),a!==null){var e=d(a);if(e===null)a=null;else{var t=e.tag;if(t===13){if(a=m(e),a!==null)return a;a=null}else if(t===31){if(a=g(e),a!==null)return a;a=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return eu=a,null}function K2(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Sf()){case Gc:return 2;case Hc:return 8;case Ji:case Af:return 32;case Lc:return 268435456;default:return 32}default:return 32}}var Yo=!1,$t=null,Ft=null,It=null,ki=new Map,Ci=new Map,an=[],P0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function z2(a,e){switch(a){case"focusin":case"focusout":$t=null;break;case"dragenter":case"dragleave":Ft=null;break;case"mouseover":case"mouseout":It=null;break;case"pointerover":case"pointerout":ki.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ci.delete(e.pointerId)}}function Di(a,e,t,n,i,u){return a===null||a.nativeEvent!==u?(a={blockedOn:e,domEventName:t,eventSystemFlags:n,nativeEvent:u,targetContainers:[i]},e!==null&&(e=Jn(e),e!==null&&D2(e)),a):(a.eventSystemFlags|=n,e=a.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),a)}function O0(a,e,t,n,i){switch(e){case"focusin":return $t=Di($t,a,e,t,n,i),!0;case"dragenter":return Ft=Di(Ft,a,e,t,n,i),!0;case"mouseover":return It=Di(It,a,e,t,n,i),!0;case"pointerover":var u=i.pointerId;return ki.set(u,Di(ki.get(u)||null,a,e,t,n,i)),!0;case"gotpointercapture":return u=i.pointerId,Ci.set(u,Di(Ci.get(u)||null,a,e,t,n,i)),!0}return!1}function E2(a){var e=Yn(a.target);if(e!==null){var t=d(e);if(t!==null){if(e=t.tag,e===13){if(e=m(t),e!==null){a.blockedOn=e,Zc(a.priority,function(){B2(t)});return}}else if(e===31){if(e=g(t),e!==null){a.blockedOn=e,Zc(a.priority,function(){B2(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){a.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}a.blockedOn=null}function tu(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var t=Lo(a.nativeEvent);if(t===null){t=a.nativeEvent;var n=new t.constructor(t.type,t);Lu=n,t.target.dispatchEvent(n),Lu=null}else return e=Jn(t),e!==null&&D2(e),a.blockedOn=t,!1;e.shift()}return!0}function R2(a,e,t){tu(a)&&t.delete(e)}function G0(){Yo=!1,$t!==null&&tu($t)&&($t=null),Ft!==null&&tu(Ft)&&(Ft=null),It!==null&&tu(It)&&(It=null),ki.forEach(R2),Ci.forEach(R2)}function nu(a,e){a.blockedOn===e&&(a.blockedOn=null,Yo||(Yo=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,G0)))}var lu=null;function w2(a){lu!==a&&(lu=a,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){lu===a&&(lu=null);for(var e=0;e<a.length;e+=3){var t=a[e],n=a[e+1],i=a[e+2];if(typeof n!="function"){if(_o(n||t)===null)continue;break}var u=Jn(t);u!==null&&(a.splice(e,3),e-=3,Hs(u,{pending:!0,data:i,method:t.method,action:n},n,i))}}))}function Nl(a){function e(S){return nu(S,a)}$t!==null&&nu($t,a),Ft!==null&&nu(Ft,a),It!==null&&nu(It,a),ki.forEach(e),Ci.forEach(e);for(var t=0;t<an.length;t++){var n=an[t];n.blockedOn===a&&(n.blockedOn=null)}for(;0<an.length&&(t=an[0],t.blockedOn===null);)E2(t),t.blockedOn===null&&an.shift();if(t=(a.ownerDocument||a).$$reactFormReplay,t!=null)for(n=0;n<t.length;n+=3){var i=t[n],u=t[n+1],f=i[ye]||null;if(typeof u=="function")f||w2(t);else if(f){var v=null;if(u&&u.hasAttribute("formAction")){if(i=u,f=u[ye]||null)v=f.formAction;else if(_o(i)!==null)continue}else v=f.action;typeof v=="function"?t[n+1]=v:(t.splice(n,3),n-=3),w2(t)}}}function U2(){function a(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(f){return i=f})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(t,20)}function t(){if(!n&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",a),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){n=!0,navigation.removeEventListener("navigate",a),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function Jo(a){this._internalRoot=a}iu.prototype.render=Jo.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(s(409));var t=e.current,n=Ee();k2(t,n,a,e,null,null)},iu.prototype.unmount=Jo.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;k2(a.current,2,null,a,null,null),Gr(),e[_n]=null}};function iu(a){this._internalRoot=a}iu.prototype.unstable_scheduleHydration=function(a){if(a){var e=Vc();a={blockedOn:null,target:a,priority:e};for(var t=0;t<an.length&&e!==0&&e<an[t].priority;t++);an.splice(t,0,a),t===0&&E2(a)}};var P2=o.version;if(P2!=="19.2.3")throw Error(s(527,P2,"19.2.3"));Q.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(s(188)):(a=Object.keys(a).join(","),Error(s(268,a)));return a=y(e),a=a!==null?b(a):null,a=a===null?null:a.stateNode,a};var H0={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ru=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ru.isDisabled&&ru.supportsFiber)try{Ol=ru.inject(H0),Ne=ru}catch{}}return Ki.createRoot=function(a,e){if(!h(a))throw Error(s(299));var t=!1,n="",i=Jd,u=qd,f=Vd;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(f=e.onRecoverableError)),e=N2(a,1,!1,null,null,t,n,null,i,u,f,U2),a[_n]=e.current,No(a),new Jo(e)},Ki.hydrateRoot=function(a,e,t){if(!h(a))throw Error(s(299));var n=!1,i="",u=Jd,f=qd,v=Vd,S=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(u=t.onUncaughtError),t.onCaughtError!==void 0&&(f=t.onCaughtError),t.onRecoverableError!==void 0&&(v=t.onRecoverableError),t.formState!==void 0&&(S=t.formState)),e=N2(a,1,!0,e,t??null,n,i,S,u,f,v,U2),e.context=T2(null),t=e.current,n=Ee(),n=Eu(n),i=Gt(n),i.callback=null,Ht(t,i,n),t=n,e.current.lanes=t,Hl(e,t),nt(e),a[_n]=e.current,No(a),new iu(e)},Ki.version="19.2.3",Ki}var Z2;function $0(){if(Z2)return Zo.exports;Z2=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),Zo.exports=W0(),Zo.exports}var F0=$0();function X2(r,o){try{const l=window.localStorage.getItem(r);return l?JSON.parse(l):o}catch(l){return console.warn(`Could not read "${r}":`,l),o}}function cc(r,o){const[l,s]=w.useState(()=>X2(r,o)),h=w.useRef(l),d=w.useRef(o),m=w.useCallback(g=>{const p=g instanceof Function?g(h.current):g;h.current=p,s(p);try{window.localStorage.setItem(r,JSON.stringify(p))}catch(y){console.warn(`Could not save "${r}":`,y)}},[r]);return w.useEffect(()=>{const g=p=>{p.key!==r&&p.key!==null||(h.current=X2(r,d.current),s(h.current))};return window.addEventListener("storage",g),()=>window.removeEventListener("storage",g)},[r]),[l,m]}const I0=`Mumbai|Maharashtra|19.073|72.883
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
Chiknayakanhalli|Karnataka|13.416|76.621`,a8=`Andorra|Andorra|42.5|1.517|Europe/Andorra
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
Harare|Zimbabwe|-17.833|31.05|Africa/Harare`,Kl={name:"New Delhi",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},e8=[{id:"new-delhi",name:"New Delhi",country:"India",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"mumbai",name:"Mumbai",country:"India",latitude:19.076,longitude:72.8777,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"kolkata",name:"Kolkata",country:"India",latitude:22.5726,longitude:88.3639,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"chennai",name:"Chennai",country:"India",latitude:13.0827,longitude:80.2707,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"bangalore",name:"Bangalore",country:"India",latitude:12.9716,longitude:77.5946,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"hyderabad",name:"Hyderabad",country:"India",latitude:17.385,longitude:78.4867,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ahmedabad",name:"Ahmedabad",country:"India",latitude:23.0225,longitude:72.5714,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"pune",name:"Pune",country:"India",latitude:18.5204,longitude:73.8567,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"jaipur",name:"Jaipur",country:"India",latitude:26.9124,longitude:75.7873,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"lucknow",name:"Lucknow",country:"India",latitude:26.8467,longitude:80.9462,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"varanasi",name:"Varanasi",country:"India",latitude:25.3176,longitude:82.9739,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ujjain",name:"Ujjain",country:"India",latitude:23.1765,longitude:75.7885,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"patna",name:"Patna",country:"India",latitude:25.5941,longitude:85.1376,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"karachi",name:"Karachi",country:"Pakistan",latitude:24.8607,longitude:67.0011,timezone:"Asia/Karachi",timezoneOffset:5},{id:"lahore",name:"Lahore",country:"Pakistan",latitude:31.5497,longitude:74.3436,timezone:"Asia/Karachi",timezoneOffset:5},{id:"islamabad",name:"Islamabad",country:"Pakistan",latitude:33.6844,longitude:73.0479,timezone:"Asia/Karachi",timezoneOffset:5},{id:"dhaka",name:"Dhaka",country:"Bangladesh",latitude:23.8103,longitude:90.4125,timezone:"Asia/Dhaka",timezoneOffset:6},{id:"kathmandu",name:"Kathmandu",country:"Nepal",latitude:27.7172,longitude:85.324,timezone:"Asia/Kathmandu",timezoneOffset:5.75},{id:"colombo",name:"Colombo",country:"Sri Lanka",latitude:6.9271,longitude:79.8612,timezone:"Asia/Colombo",timezoneOffset:5.5},{id:"dubai",name:"Dubai",country:"UAE",latitude:25.2048,longitude:55.2708,timezone:"Asia/Dubai",timezoneOffset:4},{id:"riyadh",name:"Riyadh",country:"Saudi Arabia",latitude:24.7136,longitude:46.6753,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"mecca",name:"Mecca",country:"Saudi Arabia",latitude:21.4225,longitude:39.8262,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"singapore",name:"Singapore",country:"Singapore",latitude:1.3521,longitude:103.8198,timezone:"Asia/Singapore",timezoneOffset:8},{id:"kuala-lumpur",name:"Kuala Lumpur",country:"Malaysia",latitude:3.139,longitude:101.6869,timezone:"Asia/Kuala_Lumpur",timezoneOffset:8},{id:"jakarta",name:"Jakarta",country:"Indonesia",latitude:-6.2088,longitude:106.8456,timezone:"Asia/Jakarta",timezoneOffset:7},{id:"london",name:"London",country:"UK",latitude:51.5074,longitude:-.1278,timezone:"Europe/London",timezoneOffset:0},{id:"new-york",name:"New York",country:"USA",latitude:40.7128,longitude:-74.006,timezone:"America/New_York",timezoneOffset:-5},{id:"los-angeles",name:"Los Angeles",country:"USA",latitude:34.0522,longitude:-118.2437,timezone:"America/Los_Angeles",timezoneOffset:-8},{id:"toronto",name:"Toronto",country:"Canada",latitude:43.6532,longitude:-79.3832,timezone:"America/Toronto",timezoneOffset:-5},{id:"sydney",name:"Sydney",country:"Australia",latitude:-33.8688,longitude:151.2093,timezone:"Australia/Sydney",timezoneOffset:11},{id:"melbourne",name:"Melbourne",country:"Australia",latitude:-37.8136,longitude:144.9631,timezone:"Australia/Melbourne",timezoneOffset:11},{id:"johannesburg",name:"Johannesburg",country:"South Africa",latitude:-26.2041,longitude:28.0473,timezone:"Africa/Johannesburg",timezoneOffset:2},{id:"nairobi",name:"Nairobi",country:"Kenya",latitude:-1.2921,longitude:36.8219,timezone:"Africa/Nairobi",timezoneOffset:3}],Q2={bengaluru:"bangalore",bangalore:"bengaluru",bombay:"mumbai",calcutta:"kolkata",madras:"chennai",gurgaon:"gurugram",gurugram:"gurgaon",allahabad:"prayagraj",prayagraj:"allahabad",baroda:"vadodara",mysore:"mysuru",mysuru:"mysore",panjim:"panaji",madgaon:"margao",trivandrum:"thiruvananthapuram",poona:"pune",benares:"varanasi",banaras:"varanasi",kashi:"varanasi",cochin:"kochi",kochi:"cochin",calicut:"kozhikode",mangalore:"mangaluru",mangaluru:"mangalore",pondicherry:"puducherry",simla:"shimla",vizag:"visakhapatnam",makkah:"mecca",madinah:"medina"},t8=`Panaji|Goa|15.499|73.828
Margao|Goa|15.273|73.958
Ponda|Goa|15.403|74.015
Bicholim|Goa|15.589|73.947
Canacona|Goa|15.01|74.05
Curchorem|Goa|15.263|74.109`,n8=`Medina|Saudi Arabia|24.469|39.611|Asia/Riyadh
Jeddah|Saudi Arabia|21.543|39.173|Asia/Riyadh
Abu Dhabi|United Arab Emirates|24.454|54.377|Asia/Dubai
Sharjah|United Arab Emirates|25.346|55.421|Asia/Dubai
Birmingham|Britain (UK)|52.486|-1.89|Europe/London
Manchester|Britain (UK)|53.481|-2.242|Europe/London
San Francisco|United States|37.775|-122.419|America/Los_Angeles
Houston|United States|29.76|-95.37|America/Chicago
Washington|United States|38.907|-77.037|America/New_York`,mu=r=>r.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function O7(r,o=new Date){try{const l=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:r,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(o).map(s=>[s.type,Number(s.value)]));return Math.round((Date.UTC(l.year,l.month-1,l.day,l.hour,l.minute)-o.getTime())/9e5)/4}catch{return 0}}let $o=null;function l8(){if($o)return $o;const r=new Set,o=[],l=h=>{const d=`${mu(h.name)}|${Math.round(h.latitude)}|${Math.round(h.longitude)}`;r.has(d)||(r.add(d),o.push({place:h,name:mu(h.name),region:mu(h.country)}))};e8.forEach(l);const s=(h,d)=>h.split(`
`).forEach(m=>{const[g,p,y,b,j=d??"UTC"]=m.split("|");l({id:`${g}-${y}-${b}`,name:g,country:d?`${p}, India`:p,latitude:Number(y),longitude:Number(b),timezone:j,timezoneOffset:d?5.5:NaN})});return s(t8,"Asia/Kolkata"),s(I0,"Asia/Kolkata"),s(n8),s(a8),$o=o}function i8(r,o=12){const l=mu(r);if(!l)return[];const s=[l,...Q2[l]?[Q2[l]]:[]],h=d=>Math.min(...s.map(m=>d.name===m?0:d.name.startsWith(m)?1:` ${d.name}`.includes(` ${m}`)?2:d.region.startsWith(m)?3:d.name.includes(m)?4:` ${d.region}`.includes(` ${m}`)?5:9));return l8().map((d,m)=>({f:d,i:m,s:h(d)})).filter(d=>d.s<9).sort((d,m)=>d.s-m.s||d.i-m.i).slice(0,o).map(({f:{place:d}})=>Number.isNaN(d.timezoneOffset)?{...d,timezoneOffset:O7(d.timezone)}:d)}function r8(r){const o=r.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);if(!o||!u8(Number(o[1]),Number(o[2])))return null;const l=Intl.DateTimeFormat().resolvedOptions().timeZone;return{id:"typed",name:`${o[1]}, ${o[2]}`,country:"These coordinates",latitude:Number(o[1]),longitude:Number(o[2]),timezone:l,timezoneOffset:O7(l)}}function u8(r,o){return r>=-90&&r<=90&&o>=-180&&o<=180}function s8(r,o){const l=r>=0?"N":"S",s=o>=0?"E":"W";return`${Math.abs(r).toFixed(4)}°${l}, ${Math.abs(o).toFixed(4)}°${s}`}const Fo=r=>({fontSize:34,fontWeight:"semibold",textColor:"",language:"english",headerFormat:"full",...r}),Bl={theme:"light",layout:"horizontal",cellShape:"square",monthView:"month",primaryCalendar:"gregorian",enabledCalendars:["gregorian","hijri"],firstDayOfWeek:1,showSunTimes:!0,weekdayColors:{default:"",friday:"",saturday:"",sunday:""},weekdayColorMode:"text",weekdayHeader:{fontSize:12,fontWeight:"semibold",format:"short-cap"},headerTypography:{fontSize:32,fontWeight:"normal"},pictureHeader:{enabled:!1,imageData:"",height:"medium",fit:"cover",position:"center",borderRadius:"medium",showCaption:!1,caption:"",captionPosition:"below"},gregorianSettings:Fo({}),hijriSettings:Fo({language:"urdu"}),panchangSettings:Fo({language:"hindi"}),hijriAdjustment:0,hijriRule:"local",monthSystem:"purnimanta",panchangAdjustment:0,moonIconStyle:"realistic",userLocation:Kl,englishOnly:!1,glance:"day"};function o8(r){if(!r.englishOnly)return r;const o=l=>({...l,language:"english"});return{...r,gregorianSettings:o(r.gregorianSettings),hijriSettings:o(r.hijriSettings),panchangSettings:o(r.panchangSettings)}}const zl=["gregorian","hijri","panchang"];function c8(r,o){const l=r.enabledCalendars.includes(o)?r.enabledCalendars:r.enabledCalendars.map(s=>s===r.primaryCalendar?o:s);return{primaryCalendar:o,enabledCalendars:zl.filter(s=>l.includes(s))}}function h8(r,o,l){return{enabledCalendars:zl.filter(s=>s===r.primaryCalendar||(s===o?l:r.enabledCalendars.includes(s)))}}const uu=r=>typeof r=="object"&&r!==null&&!Array.isArray(r),d8=new Set(["#000000","#1f2937","#059669","#7c3aed","#dc2626","#374151"]);function W2(r){if(!uu(r))return Bl;const o=!("hijriRule"in r),l=Object.keys(r).length>0?{cellShape:"tall",theme:"dark"}:{},s={...Bl,...l};for(const[g,p]of Object.entries(Bl)){const y=r[g];if(y!=null)if(uu(p)){if(!uu(y))continue;const b=Object.fromEntries(Object.entries(y).filter(([j,M])=>j in p&&M!==void 0));if(o&&g!=="pictureHeader"&&g!=="userLocation")for(const[j,M]of Object.entries(b))(typeof M=="string"&&d8.has(M)||j==="fontSize"&&(M===70||M===24)||g==="weekdayHeader"&&j==="format")&&delete b[j];s[g]={...p,...b}}else typeof y==typeof p&&Array.isArray(y)===Array.isArray(p)&&(s[g]=y)}uu(r.calendars)&&(s.enabledCalendars=Object.keys(r.calendars).filter(g=>r.calendars[g]));const h=s,d=zl,m=d.filter(g=>h.enabledCalendars.includes(g));return d.includes(h.primaryCalendar)||(h.primaryCalendar="gregorian"),r.displayMode==="single"?h.enabledCalendars=[h.primaryCalendar]:h.enabledCalendars=m.includes(h.primaryCalendar)?m:[h.primaryCalendar,...m],h}const f8=r=>r?{...Bl,theme:"dark",cellShape:"tall"}:Bl,$2="calendar-settings-v4",F2=()=>window.AndroidBridge,G7=w.createContext(void 0);function m8({children:r}){const[o,l]=cc($2,f8(F2()?.wasUpdated?.()??!1));w.useEffect(()=>{window.localStorage.getItem($2)===null&&l(g=>g)},[l]);const s=w.useMemo(()=>o8(W2(o)),[o]),h=w.useCallback(g=>{l(p=>{const y=W2(p);return{...y,...g(y)}})},[l]),d=w.useMemo(()=>({updateSettings:g=>h(()=>g),updateWeekdayColors:g=>h(p=>({weekdayColors:{...p.weekdayColors,...g}})),updatePictureHeader:g=>h(p=>({pictureHeader:{...p.pictureHeader,...g}})),updateCalendarSettings:(g,p)=>h(y=>{const b=`${g}Settings`;return{[b]:{...y[b],...p}}}),updateHeaderTypography:g=>h(p=>({headerTypography:{...p.headerTypography,...g}})),updateWeekdayHeader:g=>h(p=>({weekdayHeader:{...p.weekdayHeader,...g}})),updateLocation:g=>h(()=>({userLocation:g})),setMain:g=>h(p=>c8(p,g)),setBeside:(g,p)=>h(y=>h8(y,g,p)),toggleTheme:()=>h(g=>({theme:g.theme==="dark"?"light":"dark"})),resetSettings:()=>l(Bl)}),[h,l]);w.useEffect(()=>{document.documentElement.setAttribute("data-theme",s.theme),F2()?.setTheme?.(s.theme==="light")},[s.theme]);const m=w.useMemo(()=>({settings:s,...d}),[s,d]);return c.jsx(G7.Provider,{value:m,children:r})}function ie(){const r=w.useContext(G7);if(!r)throw new Error("useSettings must be used within a SettingsProvider");return r}const g8=[{id:"1",title:"New Year",date:"2026-01-01",emoji:"🎉",recurring:"yearly",calendarType:"gregorian"}],Io=()=>`${Date.now()}-${Math.random().toString(36).slice(2,11)}`,H7=w.createContext(void 0);function p8({children:r}){const[o,l]=cc("calendar-events",g8),[s,h]=cc("calendar-trackers",[]),d=w.useCallback(M=>{const T={...M,id:Io()};l(C=>[...C,T])},[l]),m=w.useCallback((M,T)=>{l(C=>C.map(L=>L.id===M?{...L,...T}:L))},[l]),g=w.useCallback(M=>{l(T=>T.filter(C=>C.id!==M))},[l]),p=w.useCallback(M=>{l(T=>[...T,...M.map(C=>({...C,id:Io()}))])},[l]),y=w.useCallback(M=>{h(T=>M.id?T.map(C=>C.id===M.id?{...M,id:C.id}:C):[...T,{...M,id:Io()}])},[h]),b=w.useCallback(M=>h(T=>T.filter(C=>C.id!==M)),[h]),j=w.useMemo(()=>({events:o,addEvent:d,addEvents:p,updateEvent:m,deleteEvent:g,trackers:s,saveTracker:y,deleteTracker:b}),[o,d,p,m,g,s,y,b]);return c.jsx(H7.Provider,{value:j,children:r})}function un(){const r=w.useContext(H7);if(r===void 0)throw new Error("useEvents must be used within an EventsProvider");return r}const Su={light:300,normal:400,semibold:600,bold:700},y8={small:"80px",medium:"120px",large:"160px",xlarge:"200px"},v8={none:"0",small:"0.375rem",medium:"0.5rem",large:"0.75rem"},b8={western:["0","1","2","3","4","5","6","7","8","9"],arabic:["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"],urdu:["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"],hindi:["०","१","२","३","४","५","६","७","८","९"]};function kt(r,o){const l=b8[o];return String(r).split("").map(s=>{if(s==="-")return"-";if(s===".")return".";const h=parseInt(s,10);return isNaN(h)?s:l[h]}).join("")}const L7={english:{full:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],short:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],letter:["S","M","T","W","T","F","S"]},arabic:{full:["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],short:["أحد","إثن","ثلا","أرب","خمي","جمع","سبت"],letter:["ح","ن","ث","ر","خ","ج","س"]},urdu:{full:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],short:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],letter:["ا","پ","م","ب","ج","ج","ہ"]},hindi:{full:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"],short:["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"],letter:["र","सो","मं","बु","गु","शु","श"]}},j8={english:["January","February","March","April","May","June","July","August","September","October","November","December"],urdu:["جنوری","فروری","مارچ","اپریل","مئی","جون","جولائی","اگست","ستمبر","اکتوبر","نومبر","دسمبر"],hindi:["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"]},hc={english:["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Shaban","Ramadan","Shawwal","Dhul Qadah","Dhul Hijjah"],arabic:["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"],urdu:["محرم","صفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب","شعبان","رمضان","شوال","ذوالقعدہ","ذوالحجہ"]},M8={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]};function gu(r,o,l){const s=r==="hijri"?hc:r==="panchang"?M8:j8;return(s[l]??s.english)[o-1]}const En=r=>r==="english"?"western":r,S8=[[175347046,0,0],[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,.067],[317,5.849,11790.629],[284,1.899,796.298],[271,.315,10977.079],[243,.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,.645,.98],[103,.636,4694.003],[102,.976,15720.839],[102,4.267,7.114],[99,6.21,2146.17],[98,.68,155.42],[86,5.98,161000.69],[85,1.3,6275.96],[85,3.67,71430.7],[80,1.81,17260.15],[79,3.04,12036.46],[75,1.76,5088.63],[74,3.5,3154.69],[74,4.68,801.82],[70,.83,9437.76],[62,3.98,8827.39],[61,1.82,7084.9],[57,2.78,6286.6],[56,4.39,14143.5],[56,3.47,6279.55],[52,.19,12139.55],[52,1.33,1748.02],[51,.28,5856.48],[49,.49,1194.45],[41,5.37,8429.24],[41,2.4,19651.05],[39,6.17,10447.39],[37,6.04,10213.29],[37,2.57,1059.38],[36,1.71,2352.87],[36,1.78,6812.77],[33,.59,17789.85],[30,.44,83996.85],[30,2.74,1349.87],[25,3.16,4690.48]],A8=[[628331966747,0,0],[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42],[45,.4,796.3],[36,.47,775.52],[29,2.65,7.11],[21,5.34,.98],[19,1.85,5486.78],[19,4.97,213.3],[17,2.99,6275.96],[16,.03,2544.31],[16,1.43,2146.17],[15,1.21,10977.08],[12,2.83,1748.02],[12,3.26,5088.63],[12,5.27,1194.45],[12,2.08,4694],[11,.77,553.57],[10,1.3,6286.6],[10,4.24,1349.87],[9,2.7,242.73],[9,5.64,951.72],[8,5.3,2352.87],[6,2.65,9437.76],[6,4.67,4690.48]],x8=[[52919,0,0],[8720,1.0721,6283.0758],[309,.867,12566.152],[27,.05,3.52],[16,5.19,26.3],[16,3.68,155.42],[10,.76,18849.23],[9,2.06,77713.77],[7,.83,775.52],[5,4.66,1577.34],[4,1.03,7.11],[4,3.44,5573.14],[3,5.14,796.3],[3,6.05,5507.55],[3,1.19,242.73],[3,6.12,529.69],[3,.31,398.15],[3,2.28,553.57],[2,4.38,5223.69],[2,3.75,.98]],N8=[[289,5.844,6283.076],[35,0,0],[17,5.49,12566.15],[3,5.2,155.42],[1,4.72,3.52],[1,5.3,18849.23],[1,5.97,242.73]],T8=[[114,3.142,0],[8,4.13,6283.08],[1,3.84,12566.15]],k8=[[1,3.14,0]],C8=[[280,3.199,84334.662],[102,5.422,5507.553],[80,3.88,5223.69],[44,3.7,2352.87],[32,4,1577.34]],D8=[[9,3.9,5507.55],[6,1.73,5223.69]],B8=[[100013989,0,0],[1670700,3.0984635,6283.07585],[13956,3.05525,12566.1517],[3084,5.1985,77713.7715],[1628,1.1739,5753.3849],[1576,2.8469,7860.4194],[925,5.453,11506.77],[542,4.564,3930.21],[472,3.661,5884.927],[346,.964,5507.553],[329,5.9,5223.694],[307,.299,5573.143],[243,4.273,11790.629],[212,5.847,1577.344],[186,5.022,10977.079],[175,3.012,18849.228],[110,5.055,5486.778],[98,.89,6069.78],[86,5.69,15720.84],[86,1.27,161000.69],[65,.27,17260.15],[63,.92,529.69],[57,2.01,83996.85],[56,5.24,71430.7],[49,3.25,2544.31],[47,2.58,775.52],[45,5.54,9437.76],[43,6.01,6275.96],[39,5.36,4694],[38,2.39,8827.39],[37,.83,19651.05],[37,4.9,12139.55],[36,1.67,12036.46],[35,1.84,2942.46],[33,.24,7084.9],[32,.18,5088.63],[32,1.78,398.15],[28,1.21,6286.6],[28,1.9,6279.55],[26,4.59,10447.39]],K8=[[103019,1.10749,6283.07585],[1721,1.0644,12566.1517],[702,3.142,0],[32,1.02,18849.23],[31,2.84,5507.55],[25,1.32,5223.69],[18,1.42,1577.34],[10,5.91,10977.08],[9,1.42,6275.96],[9,.27,5486.78]],z8=[[4359,5.7846,6283.0758],[124,5.579,12566.152],[12,3.14,0],[9,3.63,77713.77],[6,1.87,5573.14],[3,5.47,18849.23]],E8=[[145,4.273,6283.076],[7,3.92,12566.15]],R8=[[4,2.56,6283.08]];function Re(r,o){let l=0;for(const[s,h,d]of r)l+=s*Math.cos(h+d*o);return l}function w8(r){const o=(r-2451545)/365250,l=Re(S8,o),s=Re(A8,o),h=Re(x8,o),d=Re(N8,o),m=Re(T8,o),g=Re(k8,o);let p=(l+s*o+h*o*o+d*o*o*o+m*o*o*o*o+g*o*o*o*o*o)/1e8;return p=p%(2*Math.PI),p<0&&(p+=2*Math.PI),p}function U8(r){const o=(r-2451545)/365250,l=Re(C8,o),s=Re(D8,o);return(l+s*o)/1e8}function P8(r){const o=(r-2451545)/365250,l=Re(B8,o),s=Re(K8,o),h=Re(z8,o),d=Re(E8,o),m=Re(R8,o);return(l+s*o+h*o*o+d*o*o*o+m*o*o*o*o)/1e8}function O8(r,o){let l=r+Math.PI;l>=2*Math.PI&&(l-=2*Math.PI);const s=-o;return{longitude:l,latitude:s}}function G8(r,o,l){const s=(l-2451545)/36525,h=r-(1.397+31e-5*s)*Math.PI/180*s,d=-.09033/3600*Math.PI/180,m=.03916/3600*Math.PI/180*(Math.cos(h)-Math.sin(h));return{longitude:r+d,latitude:o+m}}function Au(r){const o=(r-2451545)/36525,l=(297.85036+445267.11148*o-.0019142*o*o)*Math.PI/180,s=(93.27191+483202.017538*o-.0036825*o*o)*Math.PI/180,h=(125.04452-1934.136261*o+.0020708*o*o)*Math.PI/180,d=(-17.2*Math.sin(h)-1.32*Math.sin(2*(s-l+h))-.23*Math.sin(2*(s+h))+.21*Math.sin(2*h))/3600*Math.PI/180,m=(9.2*Math.cos(h)+.57*Math.cos(2*(s-l+h))+.1*Math.cos(2*(s+h))-.09*Math.cos(2*h))/3600*Math.PI/180,p=(23.439291-.0130042*o-16e-8*o*o+m*180/Math.PI)*Math.PI/180;return{deltaPsi:d,deltaEpsilon:m,epsilon:p}}function H8(r){const o=w8(r),l=U8(r);let{longitude:s,latitude:h}=O8(o,l);({longitude:s,latitude:h}=G8(s,h,r));const{deltaPsi:d}=Au(r);s+=d;let m=s*180/Math.PI;return m=m%360,m<0&&(m+=360),m}function _7(r){return P8(r)}function Y7(r){const{epsilon:o}=Au(r);return o*180/Math.PI}function Cc(r){const o=r*r,l=o*r,s=l*r,h=218.3164477+481267.88123421*r-.0015786*o+l/538841-s/65194e3,d=297.8501921+445267.1114034*r-.0018819*o+l/545868-s/113065e3,m=357.5291092+35999.0502909*r-1536e-7*o+l/2449e4,g=134.9633964+477198.8675055*r+.0087414*o+l/69699-s/14712e3,p=93.272095+483202.0175233*r-.0036539*o-l/3526e3+s/86331e4,y=119.75+131.849*r,b=53.09+479264.29*r,j=313.45+481266.484*r,M=1-.002516*r-74e-7*o;return{Lp:h,D:d,M:m,Mp:g,F:p,A1:y,A2:b,A3:j,E:M}}function fe(r){return r*Math.PI/180}function J7(r){let o=r%360;return o<0&&(o+=360),o}const L8=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]],_8=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833]],Y8=[[0,0,1,0,-20905355],[2,0,-1,0,-3699111],[2,0,0,0,-2955968],[0,0,2,0,-569925],[0,1,0,0,48888],[0,0,0,2,-3149],[2,0,-2,0,246158],[2,-1,-1,0,-152138],[2,0,1,0,-170733],[2,-1,0,0,-204586],[0,1,-1,0,-129620],[1,0,0,0,108743],[0,1,1,0,104755],[2,0,0,-2,10321],[0,0,1,2,0],[0,0,1,-2,79661],[4,0,-1,0,-34782],[0,0,3,0,-23210],[4,0,-2,0,-21636],[2,1,-1,0,24208],[2,1,0,0,30824],[1,0,-1,0,-8379],[1,1,0,0,-16675],[2,-1,1,0,-12831],[2,0,2,0,-10445],[4,0,0,0,-11650],[2,0,-3,0,14403],[0,1,-2,0,-7003],[2,0,-1,2,0],[2,-1,-2,0,10056],[1,0,1,0,6322],[2,-2,0,0,-9884],[0,1,2,0,5751]];function J8(r){const o=(r-2451545)/36525,l=Cc(o);let s=l.Lp;for(const[h,d,m,g,p]of L8){const y=h*l.D+d*l.M+m*l.Mp+g*l.F;let b=p*Math.sin(fe(y));Math.abs(d)===1?b*=l.E:Math.abs(d)===2&&(b*=l.E*l.E),s+=b/1e6}return s+=3958*Math.sin(fe(l.A1))/1e6,s+=1962*Math.sin(fe(l.Lp-l.F))/1e6,s+=318*Math.sin(fe(l.A2))/1e6,J7(s)}function q8(r){const o=(r-2451545)/36525,l=Cc(o);let s=0;for(const[h,d,m,g,p]of _8){const y=h*l.D+d*l.M+m*l.Mp+g*l.F;let b=p*Math.sin(fe(y));Math.abs(d)===1?b*=l.E:Math.abs(d)===2&&(b*=l.E*l.E),s+=b/1e6}return s-=2235*Math.sin(fe(l.Lp))/1e6,s+=382*Math.sin(fe(l.A3))/1e6,s+=175*Math.sin(fe(l.A1-l.F))/1e6,s+=175*Math.sin(fe(l.A1+l.F))/1e6,s+=127*Math.sin(fe(l.Lp-l.Mp))/1e6,s-=115*Math.sin(fe(l.Lp+l.Mp))/1e6,s}function V8(r){const o=(r-2451545)/36525,l=Cc(o);let s=385000.56;for(const[h,d,m,g,p]of Y8){const y=h*l.D+d*l.M+m*l.Mp+g*l.F;let b=p*Math.cos(fe(y));Math.abs(d)===1?b*=l.E:Math.abs(d)===2&&(b*=l.E*l.E),s+=b/1e3}return s}function Z8(r){const o=(r-2451545)/36525;let l=J8(r);const s=297.85036+445267.11148*o,h=93.27191+483202.017538*o,d=125.04452-1934.136261*o,m=(-17.2*Math.sin(fe(d))-1.32*Math.sin(fe(2*(h-s+d)))-.23*Math.sin(fe(2*(h+d)))+.21*Math.sin(fe(2*d)))/3600;return l+=m,J7(l)}const lt=864e5,me=Math.PI/180,Wa=r=>Math.sin(r*me),Ya=r=>Math.cos(r*me),it=r=>(r%360+360)%360,Pi=r=>it(r+180)-180,Ve=r=>r/lt+24405875e-1,X8=r=>(r-24405875e-1)*lt;function Dc(r){const o=2e3+(r-2451545)/365.25,l=o-2e3,s=(o-1820)/100;let h;if(o>=2005&&o<2050)h=62.92+.32217*l+.005589*l*l;else if(o>=1986&&o<2005)h=63.86+.3345*l-.060374*l*l+.0017275*l**3;else if(o>=1950&&o<1986){const d=o-1975;h=45.45+1.067*d-d*d/260-d**3/718}else h=-20+32*s*s-(o>=2050&&o<2150?.5628*(2150-o):0);return h/86400}function El(r){const o=Ve(r)+Dc(Ve(r));return it(H8(o)-20.4898/3600/_7(o))}function Bc(r){return Z8(Ve(r)+Dc(Ve(r)))}const Ct=r=>it(Bc(r)-El(r));function q7(r){const o=Ve(r),l=(o-2451545)/36525;return 23.857092+1.396971*l+3086e-7*l*l+Au(o).deltaPsi/me}const I2=new Map;function Rl(r,o){let l=I2.get(r.timezone);if(l===void 0){try{l=new Intl.DateTimeFormat("en-US",{timeZone:r.timezone,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"})}catch{l=null}I2.set(r.timezone,l)}if(!l)return r.timezoneOffset;const s={};for(const{type:d,value:m}of l.formatToParts(o))s[d]=Number(m);const h=Date.UTC(s.year,s.month-1,s.day,s.hour,s.minute);return Math.round((h-Math.floor(o/6e4)*6e4)/6e4)/60}function yu(r,o){const l=Date.UTC(r.getFullYear(),r.getMonth(),r.getDate()),s=l-Rl(o,l)*36e5;return l-Rl(o,s)*36e5}function Oa(r,o,l=!1){if(r===null)return"—";const s=new Date(Math.round(r/6e4)*6e4+Rl(o,r)*36e5),h=s.getUTCHours(),d=String(s.getUTCMinutes()).padStart(2,"0");return`${h%12||12}:${d}${l?"":h<12?" AM":" PM"}`}function V7(r,o,l,s){const h=Math.asin(Wa(o)*Ya(l)+Ya(o)*Wa(l)*Wa(r))/me;return{ra:it(Math.atan2(Wa(r)*Ya(l)-Wa(o)/Ya(o)*Wa(l),Ya(r))/me),dec:h,km:s}}function Li(r){const o=Ve(r);return V7(El(r),0,Y7(o),_7(o)*1495978707e-1)}function Kc(r){const o=Ve(r)+Dc(Ve(r));return V7(Bc(r),q8(o),Y7(o),V8(o))}function zc(r,o){const l=Ve(r)-2451545,{deltaPsi:s,epsilon:h}=Au(Ve(r));return it(280.46061837+360.98564736629*l+s/me*Math.cos(h)+o)}function Cn(r,o,l){const s=zc(o,l.longitude),h=Math.atan(.99664719*Math.tan(l.latitude*me)),d=6378.14,m=d*Math.cos(h)*Ya(s),g=d*Math.cos(h)*Wa(s),p=d*.99664719*Math.sin(h),y=r.km*Ya(r.dec)*Ya(r.ra)-m,b=r.km*Ya(r.dec)*Wa(r.ra)-g,j=r.km*Wa(r.dec)-p,M=Math.hypot(y,b,j),T=it(Math.atan2(b,y)/me),C=Math.asin(j/M)/me,L=s-T,G=Math.asin(Wa(l.latitude)*Wa(C)+Ya(l.latitude)*Ya(C)*Ya(L))/me,D=it(Math.atan2(-Ya(C)*Wa(L),Wa(C)*Ya(l.latitude)-Ya(C)*Ya(L)*Wa(l.latitude))/me);return{alt:G,az:D,ra:T,dec:C,km:M}}function vu(r,o,l,s){let h=r+lt/2;for(let d=0;d<5;d++){const{ra:m,dec:g}=Li(h),p=(Wa(l)-Wa(o.latitude)*Wa(g))/(Ya(o.latitude)*Ya(g));if(Math.abs(p)>1)return null;const y=s*Math.acos(p)/me,b=Pi(zc(h,o.longitude)-m);h+=Pi(y-b)/360.985647*lt}return h}function Pn(r){const o=new Map;return(l,s)=>{const h=o.get(l);if(h!==void 0)return h;o.size>=r&&o.clear();const d=s();return o.set(l,d),d}}const _i=r=>`${r.getFullYear()}-${r.getMonth()+1}-${r.getDate()}`,On=r=>`${r.latitude},${r.longitude},${r.timezone},${r.timezoneOffset}`,Q8=Pn(1500);function Ze(r,o){return Q8(`${_i(r)}|${On(o)}`,()=>{const l=yu(r,o);return{start:l,sunrise:vu(l,o,-.833,-1),sunset:vu(l,o,-.833,1)}})}function Ec(r,o){const{start:l,sunrise:s,sunset:h}=Ze(r,o);let d=l+lt/2;for(let g=0;g<3;g++)d-=Pi(zc(d,o.longitude)-Li(d).ra)/360.985647*lt;const m=g=>[vu(l,o,g,-1),vu(l,o,g,1)];return{start:l,sunrise:s,sunset:h,noon:d,civil:m(-6),nautical:m(-12),astronomical:m(-18),golden:m(6)}}const xu=29.530588861;function Z7(r,o){let l=r;for(let s=0;s<12;s++){const h=Pi(o-Ct(l))/12.1907*lt;if(l+=h,Math.abs(h)<1e3)break}return l}const a7=new Map;function ln(r){let o=a7.get(r);return o===void 0&&(o=Z7(X8(245155009766e-5+xu*r),0),a7.set(r,o)),o}function Rc(r){let o=Math.round((Ve(r)-245155009766e-5)/xu);for(;ln(o)>r;)o--;for(;ln(o+1)<=r;)o++;return o}function Dt(r,o){const l=it(o-Ct(r));return Z7(r+l/360*xu*lt,o)}const Dn=(r,o)=>Cn(Kc(r),r,o).alt;function Nu(r,o,l=24){let h=null,d=null,m=r,g=Dn(m,o)- -.833;for(let p=1;p<=l&&(h===null||d===null);p++){const y=r+p*36e5,b=Dn(y,o)- -.833;if(g<0!=b<0){let j=m,M=y;for(let T=0;T<12;T++){const C=(j+M)/2;Dn(C,o)- -.833<0==g<0?j=C:M=C}g<0?h??=(j+M)/2:d??=(j+M)/2}m=y,g=b}return{rise:h,set:d}}const W8=Pn(600);function dc(r,o){return W8(`${_i(r)}|${On(o)}`,()=>{const{sunset:l}=Ze(r,o);if(l===null)return null;const s=ln(Math.round((Ve(l)-245155009766e-5)/xu)),h=Dn(l,o)>-.833,d=h?Nu(l,o,14).set:null,m=d===null?0:(d-l)/6e4,g=l+m*6e4*4/9,p=Cn(Li(g),g,o),y=Cn(Kc(g),g,o),b=Math.acos(Math.min(1,Wa(p.dec)*Wa(y.dec)+Ya(p.dec)*Ya(y.dec)*Ya(p.ra-y.ra)))/me,j=Math.asin(1737.4/y.km)/me*60*(1-Ya(b)),M=y.alt-p.alt-(-.1018*j**3+.7319*j**2-6.3226*j+7.1651);return{band:!h||s>l||M<-.96?"none":M<2?"optical":M<5.65?"likely":"eye",v:M,sunset:l,bestTime:g,ageHours:(l-s)/36e5,altitude:Dn(l,o),elongation:b,lagMinutes:m}})}const bu=(r,o)=>Cn(Li(r),r,o).alt;function $8(r,o){let l=r+it(o-El(r))/.98565*lt;for(let s=0;s<6;s++)l+=Pi(o-El(l))/.98565*lt;return l}function X7(r,o){const l=new Date(r+Rl(o,r)*36e5);return new Date(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate())}const su=696e3,ou=1737.4,cu=6378.14,qe=(r,o)=>Math.asin(r/o)/me,hu=(r,o)=>2*Math.asin(Math.sqrt(Wa((r.dec-o.dec)/2)**2+Ya(r.dec)*Ya(o.dec)*Wa((r.ra-o.ra)/2)**2))/me;function F8(r,o,l){let s=1/0,h=r,d=!1,m=!1;for(let g=r-3.5*36e5;g<=r+3.5*36e5;g+=3e5){const p=Li(g),y=Kc(g);if(o==="moon"){const b={ra:it(p.ra+180),dec:-p.dec},j=1.02*(.99834*qe(cu,y.km)+qe(cu,p.km)-qe(su,p.km)),M=hu(b,y),T=qe(ou,y.km);M-j-T<s&&(s=M-j-T,h=g,m=M+T<j),M<j+T&&Cn(y,g,l).alt>0&&(d=!0)}else{const b=hu(p,y)-qe(cu,y.km)+qe(cu,p.km)-qe(su,p.km)-qe(ou,y.km);b<s&&(s=b,h=g);const j=Cn(p,g,l),M=Cn(y,g,l),T=qe(su,j.km)+qe(ou,M.km);j.alt>0&&hu(j,M)<T&&(d=!0,hu(j,M)<qe(ou,M.km)-qe(su,j.km)&&(m=!0))}}return s<0?{at:h,body:o,total:m,seen:d}:null}const ga=(r,o)=>new Date(r.getFullYear(),r.getMonth(),r.getDate()+o),na=r=>Math.round(Date.UTC(r.getFullYear(),r.getMonth(),r.getDate())/864e5),Q7=r=>{const o=new Date(r*864e5);return new Date(o.getUTCFullYear(),o.getUTCMonth(),o.getUTCDate())},I8=(r,o)=>Math.ceil(29.5*(o-1))+(r-1)*354+Math.floor((3+11*r)/30)-492148,fc=(r,o,l)=>{const s=r*12+(o-1)+l;return{year:Math.floor(s/12),month:s%12+1}};let zi;function a3(r){if(zi===void 0)try{const l=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{timeZone:"UTC",year:"numeric",month:"numeric",day:"numeric"});zi=l.resolvedOptions().calendar==="islamic-umalqura"?l:null}catch{zi=null}if(!zi)return null;const o={};for(const{type:l,value:s}of zi.formatToParts(r*864e5))o[l]=parseInt(s,10);return{year:o.year,month:o.month,day:o.day}}const e3=Pn(2e3);function mc(r,o,l,s){return e3(`${r}/${o}/${l==="local"?On(s):""}`,()=>{const h=I8(r,o);if(l==="umalqura"){for(let p=h-4;p<=h+4;p++){const y=a3(p);if(y&&y.year===r&&y.month===o&&y.day===1)return p}return h}const d=Math.round(((h-1.5)*864e5-ln(0))/(29.530588861*864e5)),m=ln(d),g=Math.floor((m+s.longitude/15*36e5)/864e5);for(let p=g;p<g+4;p++){const y=dc(Q7(p),s);if(y&&(y.band==="eye"||y.band==="likely"))return p+1}return g+2})}function gc(r,o,l,s={}){return Q7(mc(r,o,s.rule??"local",s.place??Kl)+l-1-(s.adjustment??0))}const t3=Pn(3e3);function n3(r,o={}){const l=o.rule??"local",s=o.place??Kl,h=o.adjustment??0;return t3(`${_i(r)}/${h}/${l}/${On(s)}`,()=>{const d=na(r)+h,m=Math.floor((d+492148)/29.530588861);let g=fc(1,1,m+1);for(;mc(g.year,g.month,l,s)>d;)g=fc(g.year,g.month,-1);return{...g,day:d-mc(g.year,g.month,l,s)+1,monthName:hc.english[g.month-1],monthNameArabic:hc.arabic[g.month-1]}})}function W7(r,o,l={}){const s=fc(r,o,1);return na(gc(s.year,s.month,1,l))-na(gc(r,o,1,l))}const l3={"1-1":"Islamic new year","1-10":"Ashura","3-12":"Mawlid","7-27":"Shab-e-Miraj (traditional date)","8-15":"Shab-e-Barat (mid-Shaban)","9-1":"Ramadan begins","9-20":"Last ten nights begin at sunset","10-1":"Eid al-Fitr","12-1":"First ten days of Dhul Hijjah","12-8":"Hajj begins","12-9":"Day of Arafah","12-10":"Eid al-Adha","12-11":"Days of Tashriq begin"},i3=r=>l3[`${r.month}-${r.day}`]??null,Dl={english:["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima","Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Amavasya"],hindi:["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा","प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","अमावस्या"]},e7={english:["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"],hindi:["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वाफाल्गुनी","उत्तराफाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वाभाद्रपद","उत्तराभाद्रपद","रेवती"]},t7={english:["Vishkumbha","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma","Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata","Variyan","Parigha","Shiva","Siddha","Sadhya","Shubha","Shukla","Brahma","Indra","Vaidhriti"],hindi:["विष्कुम्भ","प्रीति","आयुष्मान","सौभाग्य","शोभन","अतिगण्ड","सुकर्मा","धृति","शूल","गण्ड","वृद्धि","ध्रुव","व्याघात","हर्षण","वज्र","सिद्धि","व्यतीपात","वरीयान","परिघ","शिव","सिद्ध","साध्य","शुभ","शुक्ल","ब्रह्म","इन्द्र","वैधृति"]},n7={english:["Bava","Balava","Kaulava","Taitila","Garija","Vanija","Vishti","Shakuni","Chatushpada","Naga","Kimstughna"],hindi:["बव","बालव","कौलव","तैतिल","गरज","वणिज","विष्टि","शकुनि","चतुष्पद","नाग","किंस्तुघ्न"]},l7={english:["Ravivara","Somavara","Mangalavara","Budhavara","Guruvara","Shukravara","Shanivara"],hindi:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"]},i7={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]},r7=360/27,pc=r=>(r%360+360)%360;function r3(r){const o=Math.floor(r/6);return o===0?10:o>=57?o-50:(o-1)%7}const ju=r=>Math.floor(pc(El(r)-q7(r))/30),u7=new Map;function wc(r){let o=u7.get(r);if(!o){const l=ln(r),s=ju(l),h=(s+1)%12,d=new Date(l),m=d.getUTCFullYear()-(h>=8&&d.getUTCMonth()<6?1:0);o={index:h,isAdhik:ju(ln(r+1))===s,samvat:m+57},u7.set(r,o)}return o}function s7(r,o){const{start:l,sunrise:s}=Ze(r,o);return Math.floor(Ct(s??l+6*36e5)/12)}const u3=Pn(3e3);function $7(r,o="purnimanta",l=Kl,s=0){return u3(`${_i(r)}/${o}/${s}/${On(l)}`,()=>{const h=ga(r,s),{start:d,sunrise:m}=Ze(h,l),g=m??d+6*36e5,p=Ct(g),y=q7(g),b=Math.floor(p/12),j=pc(Bc(g)-y),M=Math.floor(j/r7),T=Math.floor(pc(j+El(g)-y)/r7),C=r3(p),L=b>=15,G=wc(Rc(g)),D=o==="purnimanta"&&L&&!G.isAdhik?(G.index+1)%12:G.index,V=r.getDay(),O=(s7(ga(h,1),l)-b+30)%30===2?(b+1)%30:-1;return{tithi:{name:Dl.english[b],nameHindi:Dl.hindi[b],number:b%15+1,paksha:L?"krishna":"shukla"},nakshatra:{name:e7.english[M],nameHindi:e7.hindi[M],number:M+1},yoga:{name:t7.english[T],nameHindi:t7.hindi[T],number:T+1},karana:{name:n7.english[C],nameHindi:n7.hindi[C],number:C+1},vara:{name:l7.english[V],nameHindi:l7.hindi[V]},masa:{name:i7.english[D],nameHindi:i7.hindi[D],isAdhik:G.isAdhik,month:D+1},samvat:G.samvat,skipped:O<0?null:{name:Dl.english[O],nameHindi:Dl.hindi[O],number:O%15+1,paksha:O>=15?"krishna":"shukla"},repeated:s7(ga(h,-1),l)===b}})}function Uc(r,o){const l=[];let s=Math.floor(Ct(r)/12),h=Dt(r-1.3*864e5,s*12);for(;h<o;){const d=Dt(h+432e5,(s+1)%30*12);l.push({index:s,from:h,to:d,number:s%15+1,paksha:s>=15?"krishna":"shukla",name:Dl.english[s],nameHindi:Dl.hindi[s]}),s=(s+1)%30,h=d}return l}const o7=(r,o)=>{const{sunset:l}=Ze(r,o);return l!==null&&Math.floor(Ct(l)/12)===29?l:null};function s3(r,o,l,s="purnimanta"){const h=o7(o,l);if(h!==null&&o7(ga(o,-1),l)===null){const m=wc(Rc(h));if(m.index===6&&!m.isAdhik)return"Diwali"}if([r.repeated?null:r.tithi,r.skipped].some(m=>m?.paksha==="shukla"&&m.number===1)){const m=$7(ga(o,1),s,l);if(m.masa.month===1&&!m.masa.isAdhik&&m.tithi.paksha==="shukla")return"Hindu new year"}for(const m of[r.tithi,r.skipped]){if(m?.number===11)return"Ekadashi";if(m?.number===15)return m.paksha==="shukla"?"Purnima":"Amavasya"}return null}const o3=[["Ram Navami",0,8,"midday"],["Hanuman Jayanti",0,14,"sunrise"],["Buddha Purnima",1,14,"sunrise"],["Guru Purnima",3,14,"sunrise"],["Raksha Bandhan",4,14,"sunrise"],["Janmashtami",4,22,"midnight"],["Ganesh Chaturthi",5,3,"midday"],["Navratri begins",6,0,"sunrise"],["Dussehra",6,9,"afternoon"],["Karwa Chauth",6,18,"dusk"],["Dhanteras",6,27,"dusk"],["Govardhan Puja",7,0,"sunrise"],["Bhai Dooj",7,1,"midday"],["Chhath Puja",7,5,"sunrise"],["Guru Nanak Jayanti",7,14,"sunrise"],["Vasant Panchami",10,4,"morning"],["Maha Shivaratri",10,28,"midnight"]];function Pc(r,o,l){const{start:s,sunrise:h,sunset:d}=Ze(r,l),m=h??s+6*36e5,g=d??s+18*36e5,p={sunrise:0,morning:.25,midday:.5,afternoon:.66,dusk:1,midnight:0}[o];return o==="midnight"?g+(864e5-(g-m))/2:m+(g-m)*p}function c7(r,o,l,s){const h=X7(r,s);for(let d=-1;d<3;d++){const m=ga(h,d),g=Pc(m,l,s);if(g>=r&&g<o)return m}return h}const c3=Pn(200);function h3(r,o){return c3(`${r}|${On(o)}`,()=>{const l=new Map,s=wc(r),h=ln(r),d=(g,p)=>l.set(na(g),[...l.get(na(g))??[],p]);if(s.isAdhik)return l;const m=g=>{const p=g===0?h:Dt(h+(g-1.5)*.984*864e5,g*12);return[p,Dt(p+432e5,(g+1)*12%360)]};for(const[g,p,y,b]of o3)p===s.index&&d(c7(...m(y),b,o),g);if(s.index===11){const[g,p]=m(14),y=c7(g,p,"dusk",o),b=Ze(ga(y,1),o),j=Dt(g+36e5,174)>Pc(y,"midnight",o)&&b.sunrise!==null&&b.sunset!==null&&p>b.sunrise+(b.sunset-b.sunrise)*7/8,M=ga(y,j?1:0);d(M,"Holika Dahan"),d(ga(M,1),"Holi")}return l})}function d3(r,o){const l=Ze(r,o).start,s=Rc(l+432e5),h=[];for(const d of[s-1,s,s+1])h.push(...h3(d,o).get(na(r))??[]);if(r.getMonth()===0&&r.getDate()>10&&r.getDate()<20){const d=m=>Pc(m,"dusk",o);ju(d(r))===9&&ju(d(ga(r,-1)))===8&&h.push("Makar Sankranti")}return h}function f3(r,o,l){const s=[8,2,7,5,6,4,3][r],h=(l-o)/8;return[o+(s-1)*h,o+s*h]}const h7={"1-1":"New Year's Day","3-8":"Women's Day","4-22":"Earth Day","5-1":"Labour Day","12-25":"Christmas"},d7={"1-26":"Republic Day","4-14":"Ambedkar Jayanti","8-15":"Independence Day","9-5":"Teachers' Day","10-2":"Gandhi Jayanti","11-14":"Children's Day"};function m3(r){const o=r%19,l=Math.floor(r/100),s=r%100,h=(19*o+l-Math.floor(l/4)-Math.floor((l-Math.floor((l+8)/25)+1)/3)+15)%30,d=(32+2*(l%4)+2*Math.floor(s/4)-h-s%4)%7,m=h+d-7*Math.floor((o+11*h+22*d)/451)+114;return new Date(r,Math.floor(m/31)-1,m%31+1)}function g3(r,o){const l=`${r.getMonth()+1}-${r.getDate()}`,s=[];if(h7[l]&&s.push(h7[l]),d7[l]&&/^Asia\/(Kolkata|Calcutta)$/.test(o.timezone)&&s.push(d7[l]),r.getMonth()===2||r.getMonth()===3){const h=m3(r.getFullYear()),d=Math.round((h.getTime()-r.getTime())/864e5);d===2&&s.push("Good Friday"),d===0&&s.push("Easter")}return s}const f7={"2-14":"Valentine's Day","3-20":"Day of Happiness","3-22":"Water Day","4-7":"World Health Day","4-23":"Book Day","5-31":"No Tobacco Day","6-5":"Environment Day","6-21":"Yoga Day","7-11":"Population Day","8-19":"Photography Day","9-21":"Day of Peace","10-5":"World Teachers' Day","10-10":"Mental Health Day","10-31":"Halloween","11-19":"Men's Day","12-1":"AIDS Day","12-3":"Day of Persons with Disabilities","12-10":"Human Rights Day","12-24":"Christmas Eve","12-31":"New Year's Eve"},m7={"1-12":"National Youth Day","1-15":"Army Day","1-23":"Netaji Jayanti","1-25":"Voters' Day","1-30":"Martyrs' Day","2-28":"Science Day","4-24":"Panchayati Raj Day","5-11":"Technology Day","7-1":"Doctors' Day","7-26":"Kargil Victory Day","8-7":"Handloom Day","8-29":"Sports Day","9-14":"Hindi Diwas","9-15":"Engineers' Day","10-8":"Air Force Day","10-31":"National Unity Day","11-26":"Constitution Day","12-4":"Navy Day","12-16":"Victory Day","12-23":"Farmers' Day"};function p3(r,o){const l=r.getMonth()+1,s=r.getDate(),h=`${l}-${s}`,d=[];if(f7[h]&&d.push(f7[h]),m7[h]&&/^Asia\/(Kolkata|Calcutta)$/.test(o.timezone)&&d.push(m7[h]),r.getDay()===0){const m=Math.ceil(s/7);l===5&&m===2&&d.push("Mother's Day"),l===6&&m===3&&d.push("Father's Day"),l===8&&m===1&&d.push("Friendship Day")}return d}const Tu=r=>({adjustment:r.hijriAdjustment,rule:r.hijriRule,place:r.userLocation}),rt=(r,o)=>n3(r,Tu(o)),Bt=(r,o)=>$7(r,o.monthSystem,o.userLocation,o.panchangAdjustment),he=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`;function Oi(r){const[o,l,s]=r.split("-").map(Number);return new Date(o,l-1,s)}const F7=(r,o)=>na(r)===na(o);function y3(r,o,l){const s=Oi(r.date);if(F7(s,o))return!0;if(r.recurring==="none"||na(o)<na(s))return!1;if(r.recurring==="weekly")return s.getDay()===o.getDay();const h=r.recurring==="yearly";if(r.calendarType==="hijri"){const m=rt(s,l),g=rt(o,l);return h&&m.month!==g.month?!1:g.day===m.day||m.day===30&&g.day===29&&W7(g.year,g.month,Tu(l))===29}if(r.calendarType==="panchang"){const m=Bt(s,l),g=Bt(o,l);return h&&(m.masa.month!==g.masa.month||g.masa.isAdhik)?!1:[g.repeated?null:g.tithi,g.skipped].some(y=>y?.number===m.tithi.number&&y.paksha===m.tithi.paksha)}if(h&&s.getMonth()!==o.getMonth())return!1;const d=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();return o.getDate()===Math.min(s.getDate(),d)}function Rn(r,o,l,s=!0){return{date:r,gregorian:{day:r.getDate(),month:r.getMonth(),year:r.getFullYear()},hijri:rt(r,l),panchang:Bt(r,l),events:o.filter(h=>y3(h,r,l)),isToday:F7(r,new Date),isCurrentMonth:s,dayOfWeek:r.getDay()}}function wn(r,o,l){const s=[];if(o.includes("gregorian"))for(const d of g3(r.date,l.userLocation))s.push({calendar:"gregorian",name:d});const h=o.includes("hijri")&&i3(r.hijri);if(h&&s.push({calendar:"hijri",name:h}),o.includes("panchang")){const d=d3(r.date,l.userLocation),m=s3(r.panchang,r.date,l.userLocation,l.monthSystem);m&&(!d.length||!yc.has(m))&&d.push(m);for(const g of d)s.push({calendar:"panchang",name:g})}return s}const yc=new Set(["Ekadashi","Purnima","Amavasya"]);function Oc(r,o){if(r.hijri.day>3&&r.hijri.day<27)return null;const l=dc(r.date,o.userLocation);if(!l||l.ageHours<-12||l.ageHours>72)return null;const s=dc(ga(r.date,-1),o.userLocation);return s&&s.ageHours>0&&(s.band==="eye"||s.band==="likely")?null:l}const Mu={none:{short:"No moon",long:"The new crescent cannot be seen this evening, even with a telescope."},optical:{short:"Telescope",long:"The new crescent may be found with binoculars or a telescope, not by eye."},likely:{short:"Faint moon",long:"The new crescent may be seen by eye if the sky is very clear."},eye:{short:"Crescent",long:"The new crescent should be easy to see by eye in a clear sky."}},Bn=(r,o,l)=>{if(o==="gregorian")return`${r.getFullYear()}-${r.getMonth()}`;if(o==="hijri"){const h=rt(r,l);return`${h.year}-${h.month}`}const s=Bt(r,l);return`${s.masa.month}-${s.masa.isAdhik}`};function wl(r,o,l){if(o==="gregorian")return{first:new Date(r.getFullYear(),r.getMonth(),1),last:new Date(r.getFullYear(),r.getMonth()+1,0)};if(o==="hijri"){const m=rt(r,l),g=ga(r,1-m.day);return{first:g,last:ga(g,W7(m.year,m.month,Tu(l))-1)}}const s=Bn(r,o,l);let h=ga(r,0),d=h;for(;Bn(ga(h,-1),o,l)===s;)h=ga(h,-1);for(;Bn(ga(d,1),o,l)===s;)d=ga(d,1);return{first:h,last:d}}function v3(r,o,l,s){const{first:h,last:d}=wl(r,o,s);return l>0?ga(d,1):wl(ga(h,-1),o,s).first}function vc(r,o,l){return o==="gregorian"?r.getFullYear():o==="hijri"?rt(r,l).year:Bt(r,l).samvat}function b3(r,o,l,s){if(r==="gregorian")return new Date(o,l-1,1);if(r==="hijri")return gc(o,l,1,Tu(s));let h=new Date(o-57,2+l-1,1);for(let d=0;d<80;d++,h=ga(h,1)){const m=Bt(h,s);if(m.masa.month===l&&!m.masa.isAdhik&&m.samvat===o)return wl(h,r,s).first}return new Date(o-57,2+l-1,15)}function j3(r,o,l,s,h){const{first:d,last:m}=wl(r,o,h),g=(d.getDay()-l+7)%7,p=na(m)-na(d)+1,y=Math.ceil((g+p)/7)*7,b=Array.from({length:y},(j,M)=>Rn(ga(d,M-g),s,h,M>=g&&M<g+p));return{first:d,last:m,days:b}}function Ul(r,o,l){const s=o==="gregorian"?r.gregorian.day:o==="hijri"?r.hijri.day:r.panchang.tithi.number;return kt(s,En(l))}const Kn=(r,o)=>o==="hindi"?r==="shukla"?"शुक्ल":"कृष्ण":r==="shukla"?"Shukla":"Krishna";function zn(r,o,l){if(o==="gregorian")return gu(o,r.gregorian.month+1,l);if(o==="hijri")return gu(o,r.hijri.month,l);const{month:s,isAdhik:h}=r.panchang.masa;return`${h?l==="hindi"?"अधिक ":"Adhik ":""}${gu(o,s,l)}`}const Yi=(r,o,l)=>Bn(r.date,o,l)!==Bn(ga(r.date,-1),o,l);function Gi(r,o,l,s,h){const d=[];for(let j=r.first;na(j)<=na(r.last);j=ga(j,1))(!d.length||Bn(j,o,h)!==Bn(d[d.length-1].date,o,h))&&d.push(Rn(j,[],h));const m=En(l),g=j=>{if(s==="numeric"){const T=o==="gregorian"?j.gregorian.month+1:o==="hijri"?j.hijri.month:j.panchang.masa.month;return kt(T,m).padStart(2,kt(0,m))}const M=zn(j,o,l);return o==="gregorian"&&l==="english"&&(s.startsWith("short")||d.length>1)?M.slice(0,3):M},p=j=>{const M=vc(j,o,h);return kt(s==="short-year"?M%100:M,m)},y=p(r.first),b=p(r.last);return{months:[...new Set(d.map(g))].join(" – "),year:s==="month-only"?"":y===b?b:`${y} – ${b}`}}const M3=(r,o)=>Ze(r.date,o.userLocation);function bc(r,o,l=0){const s=Math.floor(r/7),h=r%7,d=o.tops[s]+l,m=o.bottoms[s]+l,g=h*o.width/7+l;return h===0?[[0,d],[o.width,d]]:[[0,m],[g,m],[g,d],[o.width,d]]}function jc(r,o,l=!1){const s=r.filter((g,p)=>p===0||Math.hypot(g[0]-r[p-1][0],g[1]-r[p-1][1])>.01),h=g=>String(Math.round(g*100)/100);let d=`M${h(s[0][0])} ${h(s[0][1])}`;for(let g=1;g<s.length-1;g++){const[p,y,b]=[s[g-1],s[g],s[g+1]],j=Math.hypot(y[0]-p[0],y[1]-p[1]),M=Math.hypot(b[0]-y[0],b[1]-y[1]),T=Math.min(o,j/2,M/2);d+=`L${h(y[0]+(p[0]-y[0])/j*T)} ${h(y[1]+(p[1]-y[1])/j*T)}Q${h(y[0])} ${h(y[1])} ${h(y[0]+(b[0]-y[0])/M*T)} ${h(y[1]+(b[1]-y[1])/M*T)}`}const m=s[s.length-1];return`${d}L${h(m[0])} ${h(m[1])}${l?"Z":""}`}function S3(r,o,l){let s="";for(let h=0;h<r.length;h+=2){const d=r[h+1],m=d===void 0?[[o.width,o.height],[0,o.height]]:[...bc(d,o)].reverse(),g=jc(bc(r[h],o),l),p=jc(m,l);s+=`${g}${p.replace("M","L")}Z`}return s}const g7=12;function I7({days:r,others:o,basis:l,firsts:s,vertical:h=!1}){const d=w.useRef(null),m=w.useRef(s),[g,p]=w.useState(null);w.useLayoutEffect(()=>{const b=d.current?.parentElement;if(!b)return;const j=m.current(b),M=()=>{const C=b.getBoundingClientRect(),[L,G]=h?[C.height,C.width]:[C.width,C.height],D=[],V=[];for(const O of j){const W=O.getBoundingClientRect(),z=O.tagName==="BUTTON"?0:parseFloat(getComputedStyle(O).paddingTop);D.push(h?W.left-C.left:W.top-C.top+z),V.push(h?W.right-C.left:W.bottom-C.top)}p(O=>O&&O.width===L&&O.height===G&&O.tops.every((W,z)=>W===D[z])&&O.bottoms.every((W,z)=>W===V[z])?O:{width:L,height:G,tops:D,bottoms:V})};M();const T=new ResizeObserver(M);return T.observe(b),j.forEach(C=>T.observe(C)),()=>T.disconnect()},[r,h]);const y=w.useMemo(()=>o.map(b=>({calendar:b,at:r.flatMap((j,M)=>M>0&&Yi(j,b,l)?[M]:[])})),[r,o,l]);return c.jsx("svg",{ref:d,className:"month-lines","aria-hidden":!0,viewBox:g?h?`0 0 ${g.height} ${g.width}`:`0 0 ${g.width} ${g.height}`:void 0,preserveAspectRatio:"none",children:g&&g.tops.length*7===r.length&&c.jsx("g",{transform:h?"matrix(0 1 1 0 0 0)":void 0,children:y.map(({calendar:b,at:j},M)=>c.jsxs("g",{className:b,children:[M===0&&c.jsx("path",{className:"shade",d:S3(j,g,g7)}),j.filter(T=>g.bottoms[Math.floor(T/7)]-g.tops[Math.floor(T/7)]>8).map(T=>c.jsx("path",{className:"line",d:jc(bc(T,g,M*4),g7)},T))]},b))})})}const Fe={gregorian:"Gregorian",hijri:"Hijri",panchang:"Panchang"};function Qa({options:r,value:o,onChange:l,labels:s}){return c.jsx("div",{className:"choices",role:"radiogroup",children:r.map(h=>c.jsx("button",{type:"button",role:"radio","aria-checked":o===h,onClick:()=>l(h),children:s?.[h]??h},h))})}function Pa({label:r,hint:o,children:l}){return c.jsxs("div",{className:"form-row",children:[c.jsx("p",{className:"form-label",children:r}),o&&c.jsx("p",{className:"form-hint",children:o}),l]})}function wi({label:r,value:o,onChange:l}){return c.jsxs("div",{className:"color-row",children:[c.jsxs("label",{children:[c.jsx("input",{type:"color",value:o||"#8795aa",onChange:s=>l(s.target.value)}),c.jsx("span",{children:r})]}),o?c.jsx("button",{type:"button",onClick:()=>l(""),children:"Reset"}):c.jsx("small",{children:"Follows the theme"})]})}function Un({checked:r,onChange:o,label:l,description:s}){return c.jsxs("label",{className:"toggle",children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{className:"form-label",children:l}),s&&c.jsx("span",{className:"form-hint",children:s})]}),c.jsx("input",{type:"checkbox",role:"switch",checked:r,onChange:h=>o(h.target.checked)}),c.jsx("i",{"aria-hidden":!0})]})}function A3({value:r,onChange:o,options:l,labels:s,label:h}){return c.jsx("select",{className:"field","aria-label":h,value:r,onChange:d=>o(d.target.value),children:l.map(d=>c.jsx("option",{value:d,children:s?.[d]??d},d))})}function Mc({value:r,onChange:o,min:l,max:s,label:h}){const[d,m]=w.useState(null);return c.jsxs("span",{className:"flex items-center gap-2",children:[c.jsx("input",{className:"field !w-24",type:"number","aria-label":h,min:l,max:s,value:d??r,onChange:g=>m(g.target.value),onBlur:()=>{d!==null&&o(Math.max(l,Math.min(s,parseInt(d)||r))),m(null)},onKeyDown:g=>g.key==="Enter"&&g.currentTarget.blur()}),c.jsxs("span",{className:"form-hint",children:["pixels, ",l," to ",s]})]})}const x3={month:"M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z",day:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",events:"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",settings:"M4 7h9m5 0h2M4 17h2m5 0h9M15.5 9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8.5 19.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",calendars:"M8 4h10a2 2 0 012 2v10M6 8h8a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2z",look:"M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1.300-1-1.500-1-2.700 0-.9.8-1.500 1.800-1.500H17a4 4 0 004-4c0-4.400-4-8-9-8zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01",week:"M4 5h16v14H4zM9.300 5v14M14.700 5v14",title:"M5 6h14M12 6v13M9 19h6",picture:"M4 5h16v14H4zM4 16l4.500-4.500 4 4L15 13l5 5M15.500 9h.01",place:"M12 21s7-6.100 7-11.500a7 7 0 10-14 0C5 14.900 12 21 12 21zM12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z",save:"M12 4v11m0 0l-4-4m4 4l4-4M5 19h14",back:"M15 19l-7-7 7-7",next:"M9 5l7 7-7 7",add:"M12 5v14M5 12h14",close:"M6 18L18 6M6 6l12 12",light:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",dark:"M20.400 15.400A9 9 0 018.600 3.600 9 9 0 1020.400 15.400z",tick:"M5 12.500l4.500 4.500L19 7.500",all:"M5 5h5.500v5.500H5zM13.500 5H19v5.500h-5.500zM5 13.500h5.500V19H5zM13.500 13.500H19V19h-5.500z",star:"M12 3.800l2.500 5.200 5.700.800-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.800z",crescent:"M17.500 16.800A8 8 0 1114 4.300a6.600 6.600 0 103.500 12.500z",lamp:"M3.500 13h17c-.600 4-3.900 6-8.500 6s-7.900-2-8.500-6zM12 10.500c-1.600 0-2.600-1-2.600-2.400C9.400 6.300 12 3.500 12 3.500s2.600 2.800 2.600 4.600c0 1.400-1 2.400-2.600 2.400z",moon:"M12 20.500a8.500 8.500 0 100-17 8.500 8.500 0 000 17zM9.500 10a1.800 1.800 0 100-3.600 1.800 1.800 0 000 3.600zM14.800 15.600a2.200 2.200 0 100-4.400 2.200 2.200 0 000 4.400zM9 15.500h.01"};function Ja({name:r,size:o=22}){return c.jsx("svg",{width:o,height:o,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:"shrink-0",children:c.jsx("path",{d:x3[r]})})}function Hi(){const{settings:r,toggleTheme:o}=ie(),l=r.theme==="dark";return c.jsx("button",{type:"button",className:"round theme-button",onClick:o,"aria-label":l?"Use the light theme":"Use the dark theme",children:c.jsx(Ja,{name:l?"light":"dark",size:20})})}const N3={gregorian:"CE",hijri:"AH",panchang:"Vikram Samvat"};function af({settings:r,basis:o,span:l,onPick:s,onClose:h}){const d=r.primaryCalendar,m=r[`${d}Settings`].language,g=G=>d==="gregorian"?G.getMonth()+1:d==="hijri"?rt(G,o).month:Bt(G,o).masa.month,p={year:vc(l.last,d,o),month:g(l.last)},y=new Date,b={year:vc(y,d,o),month:g(y)},[j,M]=w.useState(p.year),T=Number.isInteger(j)&&j>=1&&j<=9999,C=w.useMemo(()=>T?Array.from({length:12},(G,D)=>b3(d,j,D+1,o)):[],[T,d,j,o]),L=G=>{s(G),h()};return c.jsx("div",{className:"modal-overlay",onClick:h,onKeyDown:G=>G.key==="Escape"&&h(),children:c.jsxs("div",{className:"month-picker",role:"dialog","aria-label":"Choose a month",onClick:G=>G.stopPropagation(),children:[c.jsxs("div",{className:"picker-head",children:[c.jsx("h3",{children:"Choose a month"}),c.jsx("button",{type:"button",className:"round",onClick:h,"aria-label":"Close",children:c.jsx(Ja,{name:"close",size:20})})]}),c.jsxs("div",{className:"picker-year",children:[c.jsx("button",{type:"button",className:"round",onClick:()=>M(j-1),"aria-label":"Previous year",children:c.jsx(Ja,{name:"back"})}),c.jsxs("label",{children:[c.jsx("input",{type:"number",inputMode:"numeric",value:j,"aria-label":"Year",onChange:G=>M(Number(G.target.value)),className:"year-input"}),c.jsxs("small",{children:[Fe[d],", ",N3[d]]})]}),c.jsx("button",{type:"button",className:"round",onClick:()=>M(j+1),"aria-label":"Next year",children:c.jsx(Ja,{name:"next"})})]}),c.jsx("div",{className:"picker-grid",children:Array.from({length:12},(G,D)=>D+1).map(G=>{const D=j===p.year&&G===p.month,V=j===b.year&&G===b.month;return c.jsxs("button",{type:"button",disabled:!T,"aria-pressed":D,className:`month-choice ${D?"on":""} ${V?"now":""}`,onClick:()=>L(C[G-1]),children:[c.jsxs("small",{children:[kt(G,En(m)),V&&c.jsx("em",{children:"Now"})]}),c.jsx("span",{className:m,children:gu(d,G,m)}),d!=="gregorian"&&c.jsx("small",{children:C[G-1]?.toLocaleDateString("en-US",{day:"numeric",month:"short",year:"2-digit"})})]},G)})}),c.jsx("button",{type:"button",className:"main-button w-full mt-3",onClick:()=>L(y),children:"Go to this month"})]})})}function p7({back:r=!1}){return c.jsx("svg",{className:"w-5 h-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,"aria-hidden":!0,children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:r?"M15 19l-7-7 7-7":"M9 5l7 7-7 7"})})}function T3({settings:r,basis:o,span:l,hasToday:s,onGo:h,onJump:d,onToday:m,onLead:g,onCalendars:p}){const[y,b]=w.useState(!1),j=r.primaryCalendar,M=r[`${j}Settings`],T=Gi(l,j,M.language,M.headerFormat,o),C=r.enabledCalendars.filter(L=>L!==j);return c.jsxs("div",{className:"month-header",children:[c.jsx("button",{onClick:()=>h(-1),className:"nav-button","aria-label":"Previous month",children:c.jsx(p7,{back:!0})}),c.jsxs("div",{className:"min-w-0 flex-1 text-center",children:[c.jsxs("button",{className:`month-title ${M.language}`,onClick:()=>b(!0),title:"Choose a month",style:{fontSize:r.headerTypography.fontSize,fontWeight:Su[r.headerTypography.fontWeight]},children:[T.months," ",c.jsx("span",{className:"month-year",children:T.year})]}),c.jsxs("div",{className:"flex flex-wrap justify-center gap-2 mt-2",children:[C.map(L=>{const G=r[`${L}Settings`],D=Gi(l,L,G.language,G.headerFormat,o);return c.jsxs("button",{onClick:()=>g(L),className:`calendar-tag ${L}`,title:`Make ${Fe[L]} the main calendar`,children:[c.jsxs("span",{className:G.language,children:[D.months," ",D.year]}),c.jsx("svg",{className:"w-3 h-3 opacity-60",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,"aria-hidden":!0,children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M7 16V5m0 0L3.5 8.5M7 5l3.5 3.5M17 8v11m0 0l3.5-3.5M17 19l-3.5-3.5"})})]},L)}),c.jsxs("button",{type:"button",onClick:p,className:"calendars-button no-print",children:[c.jsx(Ja,{name:"calendars",size:16}),"Calendars"]})]})]}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("button",{onClick:m,className:`today-button ${s?"here":""}`,children:"Today"}),c.jsx("button",{onClick:()=>h(1),className:"nav-button","aria-label":"Next month",children:c.jsx(p7,{})})]}),y&&c.jsx(af,{settings:r,basis:o,span:l,onPick:d,onClose:()=>b(!1)})]})}function ef(r,o){return r===5&&o.friday||r===6&&o.saturday||r===0&&o.sunday||o.default}const tf=r=>Array.from({length:7},(o,l)=>(r+l)%7);function k3(r,o,l){const s=l.startsWith("full")?o:r;return l.endsWith("upper")?s.toUpperCase():s}function C3({firstDayOfWeek:r,vertical:o,weekdayHeader:l,language:s}){const h=L7[s];return c.jsx("div",{className:o?"weekday-header vertical":"weekday-header",children:tf(r).map(d=>c.jsx("div",{className:`weekday-cell ${s}`,style:{fontSize:l.fontSize,fontWeight:Su[l.fontWeight]},children:k3(h.short[d],h.full[d],l.format)},d))})}const D3={new:"New Moon","waxing-crescent":"Waxing Crescent","first-quarter":"First Quarter","waxing-gibbous":"Waxing Gibbous",full:"Full Moon","waning-gibbous":"Waning Gibbous","last-quarter":"Last Quarter","waning-crescent":"Waning Crescent"};function ku(r){const o=Ct(r),l=Ct(r-432e5),s=(Ct(r+432e5)-l+360)%360,h=m=>(m-l+360)%360<s,d=h(0)?"new":h(90)?"first-quarter":h(180)?"full":h(270)?"last-quarter":o<90?"waxing-crescent":o<180?"waxing-gibbous":o<270?"waning-gibbous":"waning-crescent";return{phase:d,name:D3[d],angle:o,waxing:o<180,illumination:Math.round((1-Math.cos(o*Math.PI/180))*50)}}const B3=Pn(1500);function Cu(r,o){return B3(`${_i(r)}|${On(o)}`,()=>{const{start:l,sunset:s}=Ze(r,o);return ku(s??l+18*36e5)})}const y7=.145,K3=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;function Du(r,o){if(!/^#[0-9a-f]{6}$/i.test(r))return r;const[l,s,h]=[1,3,5].map(C=>K3(parseInt(r.slice(C,C+2),16)/255)),d=Math.cbrt(.4122214708*l+.5363325363*s+.0514459929*h),m=Math.cbrt(.2119034982*l+.6806995451*s+.1073969566*h),g=Math.cbrt(.0883024619*l+.2817188376*s+.6299787005*h),p=.2104542553*d+.793617785*m-.0040720468*g,y=1.9779984951*d-2.428592205*m+.4505937099*g,b=.0259040371*d+.7827717662*m-.808675766*g;if(Math.hypot(y,b)<=y7)return r;const[j,M]=o==="dark"?[.72,.82]:[.46,.54],T=(Math.atan2(b,y)*180/Math.PI+360)%360;return`oklch(${Math.min(M,Math.max(j,p)).toFixed(3)} ${y7} ${T.toFixed(1)})`}const z3="data:image/webp;base64,UklGRt4gAABXRUJQVlA4WAoAAAAQAAAAxwAAxwAAQUxQSHcFAAABziCbtEn+/7tk7BgRyRL5wE73KShr+2dGlJJqjW376ArG1srm2sZdGGvbM8vji9DYtqf7dFLP06lWOvmPZ37/+lf9ExEQJMmN22ABg1gvgNyhvuA4km1VyfN7hg5k9KLAnVWz/P4jQm3AtI39RAoCZlQJaautcLDz7hdGRbXbb+GSiwOewrbfqn69cPeQOGhrTEEQ2GgEgM7uZ9381Oovv7I/7Fc+IJ61eycB0FLDtDBRAWDH4259dvMP1kF2fNrzuxnWp4U4iP7ZW5sdnTWtlBSmt+TmF7+wBYZbguYsPyyzhqBSAC/GJT0qCOMwx9+1qV98aULIWEoCIwQWkf4mPd4hTM317DJ2hDDMpXSwBhnBJdLI9T0BWHrzJmduxrIgMJyxm+LSBGildZ3dPWVl32FkwXCI/krfreNoicC21xf6cWbxRCFXnyCaus054q7Xi18slopg7FN4/a6mTmO4DTT3/WRlmEnFABXh0IzG1OMQgf3DT87sCgKhOOyfINZgicBf/8HolEtFwaOD121hpPpdl74+fqry4XWteFMEVqwaP1X9sApVblJsc/PPNoPUAID4uE2ilZ154gYrQ6kJVCQGGKmm7K5pXXVo0gqqUoPla6Z01aRJlyeGqyUDrvQ2SO0QxEfAVGvbI1Nn1mhkrNIyxcEbJMullmBIbCrjLVz84SRZHVUfXoxYkTv1lRNlNVXFKty9TcTDVjOpNaASFv84JMCjk2R1VjWL3ijY+jE7sARgYLmBWfTKICQgOBsXGe8UQYW/szg3Y0GJL+hNkUOcIMXZyEJCXy+CFn9dF+BpC48VQY1z+f+IWd3/V/R4Ay3ZO8nDMrAEYWADOiUvvKoImryBlhrnj56caTIOcj60zIWfZbBEAYhspLTpndftUMiCyuuIXBb38OTpFA1/uCQqoimCNm8QS7nNLRkMc9qMdbAEpoR/vHH9uIgyzfrY5vlFd7kcdZTOrYk4bhhy+oyDNohz7tpqs2RCICA+zreqjZtdjkIqzkUZXvLLpInUDQxLUjPP+2utCpFQQRLniIuKoNN5Zk/jth/mGZ0GDn7WljauHu+hsgUzthjZ96MMlBqg0chs+aEi05oemikZPuinSSuo3PBTTM3Mmf5k+JCfs5xaY/hDUlPK/Zri+zabbd7JM3oNHLYx6bR8TZEpTjwtme7bNqPYIL47+Y0WTsiGlmQoTkjiRDNrLdUmMJNMcGjf4Uim2Cdm7sdPgh9I095blu4XeavHE9RHu2qqxT6JM90hiL5LTKlJLyfXxJcTa+LLiTX9pcGhv+WWdHDjYYr6tqKmvfRFqeY1+u01o0ix3WeW+kJiQNrCkVuGQjw0NIht3FnU1JcNVPHc74Ep2rzNZsmoN4jfhpM9fi6U1At9AM7MRjX5JXyCm+X3wCQCT/8+GKO7yg7pN5VVfudvCyX9QoTdv/x9ML/7haz2dwDKiCbDTFGumK1UzHJQzLhXzFApZgvTWTDDFCbG5r8f8bc5/roa5DgPOc6njvuC4/7muE873jcc702O9z/He6zjfdzxX8H4P3L850H+Vx3/3Q79gUMP4tDnOPRSDv0aQ0/o0Hc69LYM/bNDj+7gAxi8hoOfcfBMDL7Mwfs5+EsGD+vgkxm8uIPfd/gpMPwtHH4jDP8Xhx8Pwx/J4VfF8A9z+Lkx/PUYfocO/0mGH6jDn5Xhl8vwL3b4STP8vRl+6wz/e0ceASMfgpHXwchPYeTZOPKFGHlPjPwtRh4aI5+OkRfIyG9k5Gky8k0ZebOM/F9FHjMjH5uRV87Ij2fk+Sv6FTD6Lij6RzD6YDD6eSj6kij6qzD6xCj63Sj69ij6Dyn6KCn6QSH6Win6cyH6jP0X/dIYfd8AAFZQOCBAGwAAEHEAnQEqyADIAD5dJo5FI6IhGUo2+DgFxLOTgN+U1MYisZMdHdIW3Q53znZusN9AD9Zusg/cv0Yc0r/mf4V/pn8S/F7FN0x4VeVxEvsS8rmAjiz2ZoBt23xAOIaoCfqT1cO/l+weoP+s3ph9RZ+pjCFIGYeAcPRoztdfnyuZiVsMhFduLE+tqIIuLg9Pqxq0qyAv8KBBLtjxKJ7b7+5TG0TkcrSpiG4qXQG93Z0C5IvtbnxCX+IMwqrH073vX5JMrjVtUE0S+cMWAms1N/35ixc++nsnSiNnptcpCBp9gqErQYNx+eCw3Vkk7VGFZKBQOlBghHhRFb/UtbJCn/jis7AvIA1KMGILoA03G8y9AmzNbRcnImR4cwzwEJdpPppih+4Aj8vylYwnIrKJNNgaAouel3Y/RW2eLG+cqIKPOuZKDXDXfLvAnVXWEiWoBgq0w5wUZVWAam0G1AMqeP8TkX49+1c0SsePH3w0UQw82+TGJKn0BZQB3Xii/E6G/l3eAlSZbx7M6EoIZwy9PoByQXZ+8Gw7+YANQGGpsRSuCHJ/BgJ3MUeX/STxkaTuIgsHsVzxOCZTkw1P0gKfm82Y5/M1adZTupr3WhpAEuVwTpPLfQXyS+k3MfVmZXuK0SebiFaRnYtLQqPHb4vkgMvnFuXWkUfPR1dNEN9HQAThn2IAHqo8xS28ndGZw5AahGG5q7QLD/xbsSek51zV7BtrdQwKXOBg0qJmdc9LQeUkOIsCJOiB2jATBufywXPJBdayBHEuWhlVIuAgOzD5VFy6cC932mVJhvpqydzkyZpWCxrdN2RSn7OUZ0uuu2NN3XBYYu9heRlQJTi3sMscQkNp9f51WYZCEwAFPhjRKp5vGKZmbLyt9y6XZmai8pdkhTUidiI7lWU73vvFHeqbFkj+F3a5PMpcSPPnDHuhdkKxjcBKz0ydHsr+1J+EQnOWKOt0tYtbKXamMfYpL5xcGBqbtihKivKqRpAHSznuPRwKHgBjCfO9Ez4ukDfkZsEZyZxo1ottTTb+K18Ou5obyNcw0ZMN/bV+PuRA0vxVYkI4qn5RmpgP8/au/QbQWeraJ1Fl1elrs6dArTl9Mf5aySxb9Q7QUg8zyTQW83y8tTJBekYQhj5ILeGhuTc11SGSL6+c367AvjmVOINvv3p4AqZ43yZyEP6AH9vfumZEJZkUvl2YKcC6RFKwSwc+6FxkUuYwAAD+6C+NllU1D/ZwP+IFISfEmPbKN2UHdSTqvc8XcivWsf0/2J+0d185M+y+7pvuNytvZB//x5E/dD4gI8e6LUXVlPhd6+B3s6rHYTXjgSC5J0GFoUMx0eO5oVnqMJbI2ZFST+IMzKgFnr7tL0RiAnj7tK4V9QkgnurRe5hzsGFmTVej0S17u7yXpMIPy/23BITxZMW5YwjeQPf3wIQE8O/ta5nOHNvdITPvb0Cg58CLon8d4ynfHLAUI8IwvEtKKjQSXLbxI0wFXt7kx9TzCF9dC1Gpvcx59F74QtQSS39NT1wZpK7HXKOE39b7lrRutRmasrBWzQLqH4HC85AuZVduYnjxHB5ykmyfmFTCrXkHI6m1SZZhUGoGekoYlx+UjFQhR4OVMHH9cTgTVkkSFmvu2GorzjL/6oPEJ1pOuaBk7AGti1lBkgeDp/+m2e32J36vkifKUKF+xFZIHch1o4qsBHyI5lrDBgiQMwk974ZjFXmHNmDR1uf93K6NxeQhROrPtQjnzckUpcdpcSA0XAgM5dMwp3CHM/eB+ufBicJ4e5S7+3ShiSQpxalEudPMJilxySZSrN+zi/XVdlFfcAJA946mov7KzXLDeavn/8KMAIRHmPDm9Sm0PNquWk+ONsWX+OJhV7+CtP55WZcL4OqN2LANSV34fABaN17BKLwkYiWRWy8LcvMDS8VW31SdzmlSb+um2XanZ1uq2xwYMgLRGq2mYJlmQFp/NCPtYYPC2x6OBu9YwQvwfUinUbjsNKjYQZZcQHQZ4oB1YFtnvJ4GsS5yT3d0q8o+MHsu+AS48emkqi8CdVZFJYYmorcYbeNAOyKTFevuLvcNmR8PJMvf+H9vZrxuyWLsYICKrLIpVieWgW40CgYbx9AMvi4VbwFUnboI6NTP1akerlhkULbWoU+r52DG2fZ34GfH3SkLuFkYcTbUS1GUQ/FVIipryqn8bap1+YnrCrqyU9LixVtsKYpWsezVdN6StFwL/FBfFIMVjGGN71F+a/ccj3xSa1VD3AFDpjN78C6CHmNqSFXx9Cs7umP2pu/iQ0Gbk0wkLTzvB4/RQvRPo2EE0djqrgseizQGLbkRwf//k4asfMzgmvIMIkCI8R5md0/0N+e6RN7v+KZTJs77l5rHBEJQ+UBisrUoT1gz49kT8GOY8P/i+LnFFYjX6oKEdnKBWF0fy+MLQi5Pgj6QwMPNIgffAkHac0lUyWuqWdisMrNx4XJod9yMsteHx7EpfQ+vhchgNiyN4QxL0jIXSQhBuxegXCs7JiqEni2EyLWVNReKXN6k5zad+IqiP358siN5p4XWxVEyk9q6uzFI6/RYqqtrptdYn6NaFiKkPOAmP4HZzaheQ4EMnnuA82MjE4ZyUPm4XlvnOU83izaFpHaY6DJiybjxdM//kYo1Tpoh9vfr7CQulR6M88Xj+6sRfiS6fJwKo+9UtcwG6VCJRN9qD586DC+knSaecI0EgiLicgOuQDsN1p5WXX8E3OQNstn4pAZ4fowPOv7IglOYG3axGDRiESbmYEgLnx7Dgbex6JD9B8UBuqhlgcl1hUT0EXXbEx+HWwNYAhzvEn/PTL/jaY+pPv07Ohcb6xYAo+kyoG1XFhurNzKKP14v29ts+u2SG8+KPLG6Iryt/9PMYWfssg7y+3mucTFOp/9isPotXPBWAUrguZJXXZ4yweFNH+Rlm1azZZXBzPN7EvAHK2Y0gt4xxnxNzUqbjTVgUetT1hxXRPTkFD24t/9e3CmfvSp7hW2vt+33sqChOeUJ9msWM5R+npYoKknVEA1TV3GSsuAllccb9pw5oyguP7HFJdQLIr1b7cl/0MtSMLcsfiRHyynGqFcyaOhitwAiEwcFIbjtOb1LfjmaGlL5zs/pNmxjnS1TUYdRmLe8C8vAg6W7Dw/F/WS/MUe2AAZe2MAxIDM18KZT3pWWGgS3jZCo09zxGPSaATYn2VYrrLmJHNjdt8ZqWYjWyukLkGDLdj3E9tMBBEAQVAlkdU8277IbLVBRSFZCUhxdWOOxucYFXDflb6GFIlmUXFSS0Go4IiWnBKuneFRN0KQuz1GzFwexfuAF595Ojl3fu04ySfwP2eR5VoiSqoy2wz+JSqCldBQplJiJ/yRJRuLO23BkcqbsLIflpQBKLO1kIq2RohvIMuUg7tRhki9bnmjvI0o5CRnIlrJWgs9uEeTIoSzk2HjGsFto/fWKE8AGFHxSZjFFdTnFJpRBvapJ4dIQF5YdyZdaiJdTICeYgaC2uH0wBYbl89U4URUxRK05qfqigD7Su8uemT0B7hUU8TonyqZhx94LXCfO551uys+Yi3cIkGiqv4ccGR37OMRqc4a/lDT63nFmL2V+WRf/TjBfYkKl1iMAwWrIW1ofK259gKdNQ2NV/VuThMScV1xwv2KXwYNXq5dL2wnFnagns/sFN5rOzQ8ZsIdhdyXiL+ytTKEhz+U1ChLgo5jVgNUCJ311Hq7l0xQqFRtkhV3D4as4IErCE1HwBFtXyVqofNdbqLecfdBW+6Y/0fSBh/lLN5SdiaZEdjq2LdjJHCUYVQyWFh2VSSKD2URIuUcYHAdCg516c7Pjc9iUeMgHqydxty34OdhvfXqzAvyjGdE1h1D5i5u/o5y4FAZveBlNBhcj5yOmZu9EghvUAsCP+dfsS0/ptn12lU9lmPtDr5Qg5q3teRbokpiHtVLRbJAJrcah89RfWzaymd2XHcS4DDOQ6DKTyBM4/6ZWaZb7InuvPiJVvsfJ7KRwqtY5e2obyRFYOJy+7ITSxL5PgB17WYGH8MswlzzAJyxxlxRostDtaRhHDhcLUKClbp6aiJ4UfaZdOcvDP3OfxFXja8crJtdkEtiP7ApvuW154e9v0ehd4YY9RfaOUj/dC+3P8gx0bKEYFKA9S6YaRlh+nTUyZO33odUuJ8Q4aHfeMYAHty/Y8zPHimeuAEi5//CeBc6TUYEG1tNazwUXnWjBhhA+d1++rJzhIZBN8hjpSK6uw2OakyLKZBgqQ37w169k/tkrfBC18LJk4WeDS+vHznoD1ZCGE6MHwYVskV3shYkEpTFeB7/7hfLErfSem2f3KRV/cxI+Tlv3prZ69UccSu/HMRLjr/gSYLrBM+YbZ5HK1LHjWX3snRee4BLbww7Mi0i9smRCTqazb557kSXyEN2gF6JSkNMa373/XzQRSJzr7Gddu1aexcmI7uMJyIjx9uF394FfKUZrnIi9WFfN6mRlRIzB0M0jBsXET7ykRCX381eqlR+IbmpABlQb2wx3TbhRVlXEqCQushpDXC4etSGKIW7WxAFV/zLbxtAOhCOjxNAKP7/mJS8wtzb5KU7wap72/3ovTozEIV9X4zvOR9M82LWx0D1x/5ziSuIV13sORBHVCNumH6TksP6ns4Lf7exUY2h+ASwpnVUWdAnpF8aBYHMcpi2kBvNG4OL4AEirsGhCwLYi4415k1jy/dkw8Kw8BCRn5feWY+73mc/UZ5Q5TuUY4+ItMRdZ9p+++TjAGDvkmErN6o0zXzfhb4kzqHC9njJPrppLLcAjeblJz8xi4Zk+S174ch7Zvk2lDnyzAmzFcbULYrQV+YQcpWqD3LRsdCFi8gFGlUHqcBrZ0Y5UdTyhTo/DK8yKYY8T3kCwAJZNfRqLuXd/EZVt+uOZRHDs+SsoDK1QB7NGQqYQvvB9W6gerxmw7aE/wRhGdkL/uR3SCIsmXVMPncuDbT6qIzFfEbz3hiN7VZb0waXu9rEwKfJ3mV+BfTnbJxn8/qy22Xs02ID2zzmwsWHwjq8j8I52yx/IfXVu6or/srcCCbi3Zwe9+hAK6EH/JDi7fxxRyq+vMhBBLtFaYAcslj9KZE0YeQ62QGVMtoo2htOZiJx42kYRNN0YJLsgJq4KK1GQZeDDP0G0F3QzVP1iCsvjbxVQhB7UQFOwvwaDxb5YVTW8A0ijlB0FLI7/eMgzB7gLcGbBELBVBZFwXUuhD0cU7XfSYjm7svgMJ/NuOpSf7gfhi8Zfsnv+44GLBrciabfUU6vkbY/o8vH65CkRcX1qdB0IOBTVDp3UArS2vSOmDr5LgmbH6XEsQzzOpAcxRfSgUOsl/Dp44oW5VBd+YSMWAjsUqzqagwolBXl0QB39+dLHrl/3DyvbImQgc66nizY0e5x7VUwu75ISJMhTXSf8Ijbo+KFoenDOjr5I3WrsF9z+EQkkLhIRKHYgET76nov8jSD1yLylPa2It2s0iUTJ+QUWWDoVV6zlazGb85mVpOx7V85LAFuCd9b1sHk4JQcol+bsPzRP+bYifGXr2liu+ZbEwVHDGzljeHreY8VVWFzmCOH8sD8j1uUcs5Sqq0Cays/geaL0uDlhog06xuSUH0xQ2pHrbHi35i/1HxQNsw5kYUKzvc2tFM0osh/9GOovJ6Jyg+jUBO+WNprPpO2K4OGBCD2fDNgGwTwb5JN2O0+PdXH1y1gCLKtN4wzyMUVA0uUD4vp2TbKPWLiYOFVvR7NfwXdxbcdjEURprwjoGeWhQmU166CicZTX1+PyOfRc5Ndw50nTLU2Zwbj1Ap769bhDz6e2EjtbkTmTAMfv8YFXOsrlYPSz+QWp4p1fj7fauJqDmc5J/AxDYf5ZMwlDGHx0vG2Pc43T9YXofuxRAAvxhz9frXQvq6BDAV3+BEq6qSGDcvZDEIp8teUXiKfB8up+V1FJb2r1n3PJ8hnlsRENi7XqN5mFwx3L8nMklTyJG0P/gjpOFiTUA9hun3lJIaDIMz9eYkViFD4DnbdpxS9ZHU6nTK+PucPj0pIWTlu5IG6ziESTYLac7vtBsZX1NuhGMgJOyhVhA9RFp60dlEu+dYyFGCz+8l4YvmB8sG72++1lbdYqggdw7Ub8sKio4CYpryq9Uj0PizPl+iDCxYwHsEYXDPCAh1LzmOCb3j7gEtFF7LTDyTfKh9Sc0zAcHyF/19McPhAyqNjwKb1X8/u3l4cEl6iWBFPEvrZpL1YDY5gaSwqv+rhxoLW8A1xWMJkijVk1Ig3e4y6DqU+ZBgdJ30UxcUoILR9sB+J9AvuQf0Gu6C1gSPBLtIqNVJ6uUAOy9EpEJNxtxaBZYRwwoOwg2UFJ8BsjasAdJ0LHZ9MzIJ2RqnzhhyGtB7VsFV0vLKDRdrMkYB0PEYrjLXy8gmMkZWnj1X9Bl3HCfA6ClzaeNjOKM5TzOX+i7jyQtcPvQiUpe5enxrEPOOim/i2HEusRNWu9sLBtBeIKPXqMvGGNUxNyOjtK+goxohRBQNXEwVhSA04FJoDKJsFIwlHI2p7bjUh0QDPEyp3K8Ig2gfVulQJTSsYU/0YiGGd9ANTMY3mqhyfeTc/ilbjfu7M0dKDkmv6WYPuRPvoWQ+kPtIMABiFmlGqNusLToO6hZtl/gYzp39K1IVf8Q1EbhBrmtR8nMZ3o6uPrtKmoGcPL7rzzMbW8F+73lt2N7+Jwng26ddEqizYvGBRvMhIUfJX9NgWROkQXBBFSOxfvwFMwHDfFDjSPy+ooVgvRPcj4KxM/a2NiEaFsy7QtGWEsuvzRZ+dKQngH/trStMlF7xSNj8GUkdL/PnnmOkCv3k2owYSQG61FnFV15nTfWoBe7sPu+VZf2ZopKa09g2NUIHVXQ3oJQ0liiDCD6Grwxe1mg7iS7wJWhvnx9Umsimx8Jnd5+l4vXl/GLoKODOtmcVTwgiJc80y8a18jsOVXVSh7NJpjMyivXrGQMEIjWGsdDsbXQPw6Wbqa9wp90W+5Mii0lgMOZ2Z4Mo7vUyywufxOQyX/llcGHaKft3hnmINFG/QHXs1sYUXL3rm5MjeZ4//0Q150eesRkS6DYMHsX+ldjzpHKDEWab1MWDkHT1wwG+wpu7qbYRknSduc1slmeMVTOKuKeia6H+EUPW13FuYOLOnFwH7pW73nQboEG6BgsJtyZyN1yryXKC5YkrqhwZTkIzje302fBexPO5/jbUSHGAjrUjBO5kIrY6Mo8yD17gPvhIfCiGTfwN2T0WPERzhMll5/FaW8ZuBp5ZvNmxG+wZ8yF7UBLmC84Httl/fWTUtu/zAP5FCt8JQMqgsKF8O+TAfgp355x1IK/N+ySWpOYozr1jsopLVzKvg6VqwPSpT2PI3OPkyb49HAsnGMLn3pJqtiPo0+Wrb/HL1IQ8XH7C2d6pwQiHKekVwd0iPWNWXo4OxXJFfN3ddE67LvKjAykTy82RYJgoMOtz49CnHiBgpE26rLJ1LQWjJqPbuRqGKYSbGEu3unWej/rmtt/kkTgWROwpAnLWZ4gEE3VBPlOX1UUyklP5N3cCXpbWymgqY/ykGBldUsxkShRE7/ZMaDGmcKKXgTznhKZ5hGG38h2f5iiXOowwOC+3UpsYrzSj13WTyycN4CR3WmJyRfGbtUcfZ1zNAUanNyOe37DKCqbPQJ6h5AZ3F0HmpkPXJ652/S4pF9SEVBAsaIOGLVu1dPXt0anobPSGB3JbDXCPiTtuB8kl/RxxxbJ1jjkIm8KdZPn/GDnfCl0Tfie4v4oMvHYfLPVuIXeikPbR6hN7LlMP7C0GxdeEsWqODIWiV4d/C5VFOabfJ7NyP6olqfPXjDL3yhguCjIH+n7ODHi2yJxMqStO51MQIL9nW9R+W2E1ic96Bn0YfAMfKYFmdvYHuWWF1MiOZuPwUj1YyQuj9QClL9SnbSz5Ssn1HOc5IOnPoMOAjKtfO+5SiV2jaLFPFzqS9RrS8dL/fW7HCyYqwUvXtYt7vWQoHvnPC8Mg4dzeMdfU4xlsjZOhGApIhjcJpbcz6Ahy+NzoZOVmqRI4ztwNapJv6eFqQz4sS/UpFBf+vyY251hjhnA/cWdAMk8s5guBNuuLcgiwq3zzFLUnN4FwYuYRbQaxIAgsSOGy/PpUouBAkJFj7zCblRtan9Txf/k2JyMyJDFDuSqoe4DjObCewC/f+t7BZqnP4Q7/qI/6HLNrwf0+hB/iglCQYxl7903ru2r3kv0U2TARDPyEVijcgEskSvJ9SRyKdE6VlgFafXnGb3Pzu4+Z/m2URwGu/YWh6SjSMxWcutT5V0AkXocJYvC4hSZ47lhMsCMw5aXnHt8xFMI7EM4e7LS9iRW2tIeWkm2hJfRFlaKPVs8gLIgCsMSAyvWQM6tk7Z/nMNxsht5NmaSadz57idzF95kN7RmQ7yI/jL5sr0FwDGbc10oP/L/cLiZln8z8fS3wJ+nxhZRO2p9ABVxCgdxMMjbbKxTg/gDeaS+jbJU1etiKiBK4J1rVJ5SejHfSjGjnCcMUmx7LJTW5sM0ZPRmIlalqYtUOBjzoup/xxjSgtLCnRvxS+NWBX9mEp3OdjDPhnmBIEkOgBa8INL1Fz5CbvRENyxf2gf1zNQeUgLqWPMPzP3pS9yQqBKgmGh8SuV6arxnwHU4oCKdFV+tu8Xw05qsfVK4xdIp/KFQJSXbUC9u1L3q7RZlS5ZGRBVjsRBy0aVX+BkLDH/2BKzsJe2yvjisRqUZG9oc1XhZz+H43YAbQ8Rb4XsJD8CRJBuj+DwLG6PyUZ+XBh2+FuFqKzTX2pC0Vivkq4egL/1hSPrB0LFDsa0TPN+xiu8jeCX8B+oGumkZWmZ3ETq+6GCYzsgEeHM+9BScR1jLuPSy2K4b7iYgwZFDgABupGznCKx8sDPojx2JXAXPhiTAh0rLx7784dIOV+IesC7PD2QGslH0wAAxheiQ4haieenl7078aO72353djcTxz/Xo0LAROVVvQMDyhRsXGa7aESo25o4iYuqpk06M/u+cEd7FU97VCRO+fQCZ6Wh2yrLrP5pI1+wu8RZzyGfiMh7ih/tXuF+//+WB7/DKlUaOEyS9Z3jnOIL0E1jxAXnQMw//QgvvfWDAAaaiHXSPRim4aTQHA+EUfR31M2W/RQfPndldcT0fTzg8S0LNI6Sh1hCkAeYSDsfCEI2aRqzEBIZO+YjKLfQp5ZfsJA840/hx+DuDkZtyQcAK8dlIFj3SkW8yky+RIyKGJtkVsoDjwVNlpjryJ/1UMwzlCQl/7IApeRqMQGMaH1aWy06+Al9b4xRP4J9Pd/OOacV3h0axv/D1L+3RYb/7sIbO1MwAAAAAA==",E3="data:image/webp;base64,UklGRvoEAABXRUJQVlA4WAoAAAAQAAAANwAANwAAQUxQSH0BAAABgFxbe9rol+VdmNdDJaSHpIHhXoJdDBQQaIRqGGbexrK+hSGJvikgIhi4baRoOrPMdL0vyDooX0TyreFo9gdr8TcbDVt5EfGVpGOjUO58fIM1uBmf57YMaJFG9xGANSa0AGBDYyyAx25DRG+c6km9+wpEI1wDawzw2q2Lt1miJ3L8BAQWG8EGwNOxiLdRsfxFMrR54CIvegM7mCVCWwVmB2tVS/MLAbZGgK+m6HX2DQMHMPhOV092YuZId1IaUzozj8yVzjNaJdOuEcAZAlyLTtghVnCIFQ5jqrzKWxi6lDB8q3gq8rvxNJdJXdGiVPXTWrdi7WdVKV96MHAMg574KvMe+a6994yS08h3752KTBG4lwBTKd7DuheL+2I7Moa2OzAMMeiMWTJeImRIiOUfK/kPNFia8QQ08IrwGuKdN9755t0n3v3lvRe894n2HhLfX957T/u+8L5ntO8n7XvN4wc0PkLjPzS+ReN3ND5J4680vszi5//jf4D2/yEAVlA4IFYDAABwEACdASo4ADgAPmkskUWkIqGYDAZ8QAaEs4BmNP/7Jcn0fQGFAWJP4XQyurvR1Bv1f3xT9ay2889OSvnZfnTMRg9SrMhf9f2QbCU3ufuqO/dsjQit6mbzH/sRL0wq20aSVks8AkqaQovdu/y+MmHN6EZA6HZFbsnlwxCxoH5ZtSJSvko8YDiaGZhQAAD+6ntuewKilFSd+7fBk4L2mVm/6Z3lWgAkm6KT8lRI1cx24d2Ur0kx2wwc1PhTbD8jnWUQRJboEQ5h9GOGtb9+lD6lzrl3XiLVAGp9guHK5w0wQY8QO4moBdhRqIBsfV3yXNUUkHXsXSnULbnAeBzeLXzRvXEzFpogyd6PLQIczeqDyVMNDLsbuJXdpRPXfh6fd+hUnexGmSbVCci4dzmP1FSp/wDvD+fD0Hm2bb+YBIXbhk+78HJbwss25hCU5Q87HJeWJJbdh/7dKuP0eLzW91YxsgU3e0Vwm6P4Tre0aon65gaA/r7yWc5jprquyOLEJwHZxB6laPNVu1EX2v0OB55oExRJslobd31hEg8iJnnDWN28n828auG/Ly72e6wccVmR/ziNNP3lgpqI0oYgitGHOembC29z9eJajBtaKPorIvXaAxlZO7CIuRTsHuUGVKnWXbVpa9bsgAa5SFs8KjRqkUei9DwveFrV28+iOD01aWarKM0VdZD+0n0lc3JJxAGfPUO6cgqVrhFR6vZpmKrytYWXm4gEIw51HjtYNIgk4G/NER4qJYuf/lDcSd4dd4BOfwcP50TsLGuz7JYz9P6ZDNBrbMVLeQlvccFVgeZMmg4Wd2XlpJ0qDhS87GbR0/g28nIxCbug7VTyuKld4uOHDqxLxW3jvR8RIB/VPfAIipxhA76AXdYkPWuu8JTtq6x5MHf9Le/EYryv/uEkxTfgy5CEzs8aHAZopSnA+oiReI8z2d5RCVDXhyOfLcKAcyNHn43sQk4/whT4enlqa4mCFVWnHdrDmp4Vku01uILzUUi7bmH4JmVCTd/M26BkeiVW/EGh0VIZmgD8n2h7d4RcmeIK/2bntYJ2EkR86KyeH7dIBTewY1CyAmxUAhyZAALAu8TOB7aA0Q9TIBZiPxLgMtWWtv8IDsgWsDo9/N29CaRyXrgAAA==",R3={new:"🌑","waxing-crescent":"🌒","first-quarter":"🌓","waxing-gibbous":"🌔",full:"🌕","waning-gibbous":"🌖","last-quarter":"🌗","waning-crescent":"🌘"},rn=w.memo(function({phase:o,angle:l,style:s,size:h=16,south:d=!1}){if(s==="emoji")return c.jsx("span",{"aria-hidden":!0,style:{fontSize:h*.9,lineHeight:1},children:R3[o]});const m=s==="realistic"?48:46,g=(l%360+360)%360,p=g<180,y=Math.abs(Math.cos(g*Math.PI/180))*m,b=g<90||g>270,j=`M50 ${50-m}A${m} ${m} 0 0 1 50 ${50+m}A${y} ${m} 0 0 ${b?0:1} 50 ${50-m}Z`,M=d?{transform:"rotate(180deg)"}:void 0,T=p?void 0:"matrix(-1 0 0 1 100 0)";if(s!=="realistic")return c.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:M,children:[c.jsx("circle",{cx:"50",cy:"50",r:m,fill:"none",stroke:"var(--moon-rim)",strokeWidth:5}),c.jsx("path",{d:j,transform:T,fill:"currentColor"})]});const C=h>=24,L=`moon-${Math.round(g*10)}-${C?"l":"s"}`,G=C?z3:E3;return c.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:M,children:[c.jsxs("defs",{children:[c.jsx("clipPath",{id:`${L}-disc`,children:c.jsx("circle",{cx:"50",cy:"50",r:m})}),C&&c.jsx("filter",{id:`${L}-soft`,x:"-20%",y:"-20%",width:"140%",height:"140%",children:c.jsx("feGaussianBlur",{stdDeviation:b?1.1:2.4})}),c.jsx("mask",{id:`${L}-lit`,children:c.jsx("path",{d:j,transform:T,fill:"#fff",stroke:"#fff",strokeWidth:C?1:3,filter:C?`url(#${L}-soft)`:void 0})})]}),c.jsx("circle",{cx:"50",cy:"50",r:m,fill:"#10151f"}),c.jsxs("g",{clipPath:`url(#${L}-disc)`,children:[c.jsx("image",{href:G,width:"100",height:"100",opacity:C?.2:.3}),c.jsx("image",{href:G,width:"100",height:"100",mask:`url(#${L}-lit)`})]}),c.jsx("circle",{cx:"50",cy:"50",r:m,fill:"none",stroke:"var(--moon-rim)",strokeWidth:C?.8:3})]})}),w3=(r,o)=>({fontWeight:Su[r.fontWeight],color:Du(r.textColor,o)||void 0});function U3({day:r,calendar:o,settings:l,first:s}){const h=l[`${o}Settings`],d=Yi(r,o,l),m=zn(r,o,h.language),g=o==="panchang"&&!d&&!s?Kn(r.panchang.tithi.paksha,h.language):m;return c.jsxs("div",{className:`other-date ${o} ${d?"opens":""}`,style:{color:Du(h.textColor,l.theme)||void 0},children:[c.jsx("span",{className:`other-day ${h.language}`,style:{fontWeight:Su[h.fontWeight]},children:Ul(r,o,h.language)}),c.jsx("span",{className:`other-word ${h.language}`,children:g})]})}const P3=w.memo(function({day:o,settings:l,isSelected:s,first:h,tabIndex:d,onSelect:m}){const{primaryCalendar:g,userLocation:p}=l,y=l.enabledCalendars,b=l[`${g}Settings`],j=Cu(o.date,p),M=y.includes("hijri")?Oc(o,l):null,T=wn(o,y,l),{sunrise:C,sunset:L}=M3(o,l),G=Du(ef(o.dayOfWeek,l.weekdayColors),l.theme),D=o.events.some(O=>O.holiday),V=o.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});return c.jsxs("button",{type:"button",onClick:()=>m(o),tabIndex:d,"data-day":o.date.getTime(),"aria-label":[V,...o.events.filter(O=>O.holiday).map(O=>O.title),...T.map(O=>O.name)].join(", "),"aria-current":o.isToday?"date":void 0,"aria-pressed":s,className:`day-cell ${o.isToday?"today":""} ${s?"selected":""} ${o.isCurrentMonth?"":"other-month"}`,style:G&&l.weekdayColorMode==="grid"?{background:`color-mix(in srgb, ${G} 16%, var(--bg-surface))`}:void 0,children:[c.jsxs("span",{className:"day-top",children:[c.jsx("span",{className:`day-main ${b.language}`,style:{...w3(b,l.theme),fontSize:Math.min(b.fontSize,64),...G&&l.weekdayColorMode==="text"?{color:G}:null,...D?{color:"var(--holiday)"}:null},children:Ul(o,g,b.language)}),g==="panchang"&&c.jsx("span",{className:"day-half",children:Kn(o.panchang.tithi.paksha,b.language)}),c.jsx("span",{className:"day-moon",title:`${j.name}, ${j.illumination}% lit at sunset`,children:c.jsx(rn,{phase:j.phase,angle:j.angle,style:l.moonIconStyle,size:18,south:p.latitude<0})})]}),c.jsxs("span",{className:"day-notes",children:[T.map(O=>c.jsx("span",{className:`key-day ${O.calendar}`,children:O.name},O.name)),M&&c.jsx("span",{className:`sighting ${M.band}`,title:Mu[M.band].long,children:Mu[M.band].short}),o.events.slice(0,2).map(O=>c.jsxs("span",{className:`event-badge ${O.holiday?"holiday":""}`,style:{"--own":O.color||"var(--gold-primary)"},children:[O.emoji&&c.jsx("span",{children:O.emoji}),O.imageUrl&&c.jsx("img",{src:O.imageUrl,alt:"",className:"w-3 h-3 rounded-full object-cover"}),c.jsx("span",{className:"truncate",children:O.title})]},O.id)),o.events.length>2&&c.jsxs("span",{className:"more",children:["+",o.events.length-2," more"]})]}),c.jsxs("span",{className:"day-others",children:[y.filter(O=>O!==g).map(O=>c.jsx(U3,{day:o,calendar:O,settings:l,first:h},O)),l.showSunTimes&&c.jsxs("span",{className:"day-sun",title:"Sunrise and sunset",children:[c.jsxs("span",{children:["↑",Oa(C,p,!0)]}),c.jsxs("span",{children:["↓",Oa(L,p,!0)]})]})]})]})});function O3({pictureHeader:r}){if(!r.enabled||!r.imageData)return null;const o=y8[r.height],l=v8[r.borderRadius],s={width:"100%",height:o,objectFit:r.fit,objectPosition:r.position,borderRadius:r.borderRadius!=="none"?`${l} ${l} 0 0`:void 0},h={position:"relative",overflow:"hidden"},d={textAlign:"center",padding:"0.5rem 1rem",fontSize:"0.875rem",fontWeight:500},m={...d,position:"absolute",bottom:0,left:0,right:0,backgroundColor:"rgba(0, 0, 0, 0.6)",color:"white"},g={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"},p={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"};return c.jsxs("div",{style:h,children:[r.showCaption&&r.caption&&r.captionPosition==="above"&&c.jsx("div",{style:p,children:r.caption}),c.jsxs("div",{style:{position:"relative"},children:[c.jsx("img",{src:r.imageData,alt:r.caption||"Calendar header",style:s}),r.showCaption&&r.caption&&r.captionPosition==="overlay"&&c.jsx("div",{style:m,children:r.caption})]}),r.showCaption&&r.caption&&r.captionPosition==="below"&&c.jsx("div",{style:g,children:r.caption})]})}function nf(){const[r,o]=w.useState(()=>new Date);return w.useEffect(()=>{const l=()=>o(h=>na(h)===na(new Date)?h:new Date),s=setInterval(l,3e4);return document.addEventListener("visibilitychange",l),()=>{clearInterval(s),document.removeEventListener("visibilitychange",l)}},[]),r}function lf(){const{settings:r,setMain:o}=ie(),{events:l}=un(),s=nf(),[h,d]=w.useState(s),[m,g]=w.useState(1),{primaryCalendar:p,firstDayOfWeek:y,hijriAdjustment:b,hijriRule:j,monthSystem:M,panchangAdjustment:T,userLocation:C}=r,L=w.useMemo(()=>({hijriAdjustment:b,hijriRule:j,monthSystem:M,panchangAdjustment:T,userLocation:C}),[b,j,M,T,C]),G=w.useMemo(()=>j3(h,p,y,l,L),[h,p,y,l,L,s]),D=w.useCallback(z=>{g(z),d(E=>v3(E,p,z,L))},[p,L]),V=w.useCallback(z=>{d(E=>(g(z<E?-1:1),z))},[]),O=na(s)>=na(G.first)&&na(s)<=na(G.last),W=w.useCallback(z=>{O&&d(new Date),o(z)},[O,o]);return{...G,basis:L,today:s,hasToday:O,direction:m,go:D,jump:V,lead:W,anchor:h}}function G3({onDaySelect:r,selectedDate:o,onCalendars:l}){const{settings:s}=ie(),h=lf(),{days:d,basis:m,first:g,last:p,go:y,jump:b}=h,j=w.useRef(null),M=w.useRef(null),T=s.layout==="vertical",C=d.length/7,L=w.useCallback(E=>{r(E.date),E.isCurrentMonth||b(E.date)},[r,b]);w.useEffect(()=>{M.current!==null&&(j.current?.querySelector(`[data-day="${M.current}"]`)?.focus(),M.current=null)},[d]);const G=E=>{const $=Number(E.target.dataset.day);if(!$)return;const I=T?{ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}:{ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};if(E.key==="PageUp"||E.key==="PageDown"){E.preventDefault(),y(E.key==="PageUp"?-1:1);return}const pa=I[E.key];if(!pa)return;E.preventDefault();const ma=ga(new Date($),pa),Y=j.current?.querySelector(`[data-day="${ma.getTime()}"]:not(.other-month)`);Y?Y.focus():(M.current=ma.getTime(),b(ma))},D=o?na(o):null,V=d.filter(E=>E.isCurrentMonth),O=(V.find(E=>na(E.date)===D)??V.find(E=>E.isToday)??V[0]).date,W=s.enabledCalendars.filter(E=>E!==s.primaryCalendar),z=T?Array.from({length:d.length},(E,$)=>d[$%C*7+Math.floor($/C)]):d;return c.jsxs("div",{className:"calendar-container","data-export-name":H3(g,p),children:[c.jsx(O3,{pictureHeader:s.pictureHeader}),c.jsx(T3,{settings:s,basis:m,span:{first:g,last:p},hasToday:h.hasToday,onGo:y,onJump:b,onToday:()=>{const E=new Date;r(E),b(E)},onLead:h.lead,onCalendars:l}),c.jsxs("div",{className:`month-well ${T?"flex gap-1":""}`,children:[c.jsx(C3,{firstDayOfWeek:s.firstDayOfWeek,vertical:T,weekdayHeader:s.weekdayHeader,language:s.enabledCalendars.length===1?s[`${s.primaryCalendar}Settings`].language:"english"}),c.jsxs("div",{ref:j,onKeyDown:G,className:`day-grid ${s.cellShape} ${h.direction>0?"from-right":"from-left"}`,style:{gridTemplateColumns:`repeat(${T?C:7}, minmax(0, 1fr))`},children:[c.jsx(I7,{days:d,others:W,basis:m,vertical:T,firsts:E=>{const $=[...E.querySelectorAll(":scope > button")];return T?$.slice(0,C):$.filter((I,pa)=>pa%7===0)}}),z.map(E=>c.jsx(P3,{day:E,settings:s,first:E===d[0],isSelected:na(E.date)===D,tabIndex:E.date===O?0:-1,onSelect:L},he(E.date)))]},g.getTime())]})]})}function H3(r,o){return r.getDate()===1&&o.getMonth()===r.getMonth()?he(r).slice(0,7):`${he(r)}-to-${he(o)}`}const L3={gregorian:"Always at midnight.",hijri:"The Islamic day starts at sunset, so this time follows the sun.",panchang:"The Hindu date follows the moon. Every hour the moon moves a little further from the sun in the sky. Each time the gap grows by one thirtieth of a circle, a new date starts. That takes 19 to 26 hours, so the time is different every day."};function rf({day:r,settings:o,basis:l,calendars:s}){const h=l.userLocation,d=s.includes(o.primaryCalendar)?o.primaryCalendar:s[0],m=D=>yu(ga(r.date,D),h),g=D=>Ze(ga(r.date,D),h).sunset??m(D+1),p=D=>Ze(ga(r.date,D),h).sunrise??m(D),[y,b]=d==="hijri"?[g(-1),g(0)]:d==="panchang"?[p(0),p(1)]:[m(0),m(1)],j=D=>Math.min(100,Math.max(0,(D-y)/(b-y)*100)),M=(D,V)=>kt(V,En(o[`${D}Settings`].language)),T=D=>new Date(D+Rl(h,D)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",weekday:"short",day:"numeric",month:"short"}),C=[d,...s.filter(D=>D!==d)].map(D=>{const V=D==="panchang"?Uc(y,b+1).map(I=>({from:I.from,to:I.to,number:M(D,I.number)})):[-1,0,1,2].map(I=>D==="hijri"?{from:g(I-1),to:g(I),number:M(D,rt(ga(r.date,I),l).day)}:{from:m(I),to:m(I+1),number:M(D,ga(r.date,I).getDate())}),O=V.filter(I=>I.to>y+6e4&&I.from<b-6e4),W=O.slice(1).map(I=>I.from),z=O[O.length-1],E=W[0]??z.to,$=V.find(I=>Math.abs(I.from-E)<6e4);return{calendar:D,pieces:O,turns:W,next:E,was:O[0].number,will:$?.number}}),L=C.flatMap(D=>D.turns.map(V=>({ms:V,calendar:D.calendar}))).sort((D,V)=>D.ms-V.ms),G=d==="hijri"?["Sunset","Next sunset"]:d==="panchang"?["Sunrise","Next sunrise"]:["Midnight","Midnight"];return c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"When does the date change?"}),c.jsxs("p",{className:"quiet",children:["The bars show one ",Fe[d]," day. Each line marks the moment another calendar moves to its next date."]}),c.jsxs("div",{className:"turns",children:[c.jsxs("div",{className:"turns-scale",children:[c.jsxs("span",{children:[G[0],c.jsx("b",{children:Oa(y,h)}),c.jsx("small",{children:T(y)})]}),c.jsxs("span",{children:[G[1],c.jsx("b",{children:Oa(b,h)}),c.jsx("small",{children:T(b)})]})]}),c.jsxs("div",{className:"turns-stage",style:{paddingTop:L.length*28+4},children:[C.map(D=>{const{language:V}=o[`${D.calendar}Settings`];return c.jsxs(w.Fragment,{children:[c.jsx("span",{className:`turn-name ${D.calendar}`,children:Fe[D.calendar]}),c.jsx("div",{className:`turn-bar ${D.calendar}`,children:D.pieces.map((O,W)=>c.jsx("span",{className:W%2?"next":"",style:{left:`${j(O.from)}%`,width:`${j(O.to)-j(O.from)}%`},children:j(O.to)-j(O.from)>7&&c.jsx("b",{className:V,children:O.number})},O.from))})]},D.calendar)}),L.map(({ms:D,calendar:V},O)=>{const W=j(D);return c.jsx("div",{className:`turn-line ${V}`,style:{left:`${W}%`,top:O*28},children:c.jsx("b",{style:{transform:`translateX(-${W<18?8:W>82?92:50}%)`},children:Oa(D,h)})},`${V}${D}`)})]}),c.jsx("ul",{className:"turn-list",children:C.map(D=>{const{language:V}=o[`${D.calendar}Settings`];return c.jsxs("li",{className:D.calendar,children:[c.jsxs("p",{children:[c.jsx("b",{children:Fe[D.calendar]})," ",c.jsxs("span",{className:V,children:[zn(r,D.calendar,V),D.calendar==="panchang"&&` ${Kn(r.panchang.tithi.paksha,V)}`]})]}),c.jsxs("p",{className:"turn-when",children:[c.jsx("span",{className:V,children:D.was}),D.will&&c.jsxs(c.Fragment,{children:[" to ",c.jsx("span",{className:V,children:D.will})]})," at ",Oa(D.next,h),", ",T(D.next)]}),D.turns[1]!==void 0&&c.jsxs("p",{className:"turn-when",children:["and again at ",Oa(D.turns[1],h),", ",T(D.turns[1])]}),c.jsx("small",{children:L3[D.calendar]})]},D.calendar)})})]})]})}function uf({sun:r,moon:o,moonTimes:l,settings:s}){const h=s.userLocation,d=c.jsx(rn,{phase:o.phase,angle:o.angle,style:s.moonIconStyle,size:34,south:h.latitude<0});return c.jsxs("div",{className:"rise-set",children:[c.jsx(du,{kind:"sun up",name:"Sunrise",at:r.sunrise,none:"No sunrise",settings:s,children:c.jsx("i",{className:"sun-disc"})}),c.jsx(du,{kind:"sun down",name:"Sunset",at:r.sunset,none:"No sunset",settings:s,children:c.jsx("i",{className:"sun-disc"})}),c.jsx(du,{kind:"moon up",name:"Moonrise",at:l.rise,none:"Not on this day",settings:s,children:d}),c.jsx(du,{kind:"moon down",name:"Moonset",at:l.set,none:"Not on this day",settings:s,children:d})]})}function du({kind:r,name:o,at:l,none:s,settings:h,children:d}){return c.jsxs("div",{className:`rise-scene ${r} ${l===null?"none":""}`,children:[c.jsx("span",{className:"rise-glow","aria-hidden":!0}),c.jsx("span",{className:"rise-disc","aria-hidden":!0,children:d}),c.jsxs("svg",{className:"rise-land",viewBox:"0 0 170 26",preserveAspectRatio:"none","aria-hidden":!0,children:[c.jsx("path",{d:"M0 12C22 4 40 6 62 11S104 17 124 10 156 5 170 9V26H0Z"}),c.jsx("path",{d:"M0 19C30 12 58 20 88 18S140 13 170 18V26H0Z"})]}),c.jsxs("span",{className:"rise-text",children:[c.jsx("small",{children:o}),c.jsx("b",{children:l===null?s:Oa(l,h.userLocation)})]})]})}const Tl=[[-18,12,19,38],[-12,24,36,76],[-7,53,67,120],[-3,137,99,131],[0,216,138,99],[4,232,184,125],[10,137,182,215],[35,88,150,206]];function v7(r){const o=Tl.findIndex(d=>d[0]>=r);if(o===0)return`rgb(${Tl[0].slice(1).join(",")})`;if(o<0)return`rgb(${Tl[Tl.length-1].slice(1).join(",")})`;const l=Tl[o-1],s=Tl[o],h=(r-l[0])/(s[0]-l[0]);return`rgb(${[1,2,3].map(d=>Math.round(l[d]+(s[d]-l[d])*h)).join(",")})`}const Ui={day:{name:"Daylight",looks:"Full, clear light",scene:["#5694ce","#c1def0"],land:"#447153",stars:0,sun:11},golden:{name:"Golden hour",looks:"Low sun, long shadows",scene:["#84afd0","#f7cd8e"],land:"#695a37",stars:0,sun:27},civil:{name:"Civil twilight",looks:"Sun is down, still easy to see",scene:["#5265a0","#e59970"],land:"#34344e",stars:1,sun:null},nautical:{name:"Nautical twilight",looks:"Only outlines are left",scene:["#223063","#86648c"],land:"#161b33",stars:4,sun:null},astronomical:{name:"Astronomical twilight",looks:"A last trace of glow",scene:["#121c3c","#2e3a6a"],land:"#0c1124",stars:6,sun:null},night:{name:"Night",looks:"Fully dark, all stars out",scene:["#080d1c","#131b35"],land:"#05080e",stars:8,sun:null}},sf=r=>r>=6?"day":r>=-.833?"golden":r>=-6?"civil":r>=-12?"nautical":r>=-18?"astronomical":"night",kl=[[-18,[6,11,25],[17,27,54]],[-12,[11,20,46],[38,52,98]],[-6,[27,42,88],[142,96,124]],[-1,[44,70,124],[226,140,92]],[4,[48,90,148],[243,190,128]],[12,[38,98,164],[176,208,228]],[40,[26,92,164],[132,182,222]]];function _3(r){const o=kl[kl.length-1],l=Math.min(o[0],Math.max(kl[0][0],r)),s=Math.max(1,kl.findIndex(p=>p[0]>=l)),h=kl[s-1],d=kl[s],m=(l-h[0])/(d[0]-h[0]),g=(p,y)=>`rgb(${p.map((b,j)=>Math.round(b+(y[j]-b)*m)).join(",")})`;return[g(h[1],d[1]),g(h[2],d[2])]}const $e=360,tn=190,b7=22,j7=24,Cl=36e5;function Y3({sun:r,place:o,isToday:l}){const s=w.useId().replace(/:/g,""),[h]=w.useState(()=>Date.now()),[d,m]=w.useState(null),g=r.start+24*Cl,p=d??(l&&h>=r.start&&h<g?h:r.noon),{path:y,stops:b,ground:j,y:M}=w.useMemo(()=>{const z=Array.from({length:97},(Y,ea)=>{const Na=r.start+ea*Cl/4;return{t:Na,alt:bu(Na,o)}}),E=Y=>Math.sin(Y*Math.PI/180),$=Math.max(...z.map(Y=>E(Y.alt)),.12),I=Math.min(...z.map(Y=>E(Y.alt)),-.12),pa=Y=>b7+($-E(Y))/($-I)*(tn-b7-j7-12),ma=Y=>(Y-r.start)/(24*Cl)*$e;return{y:pa,ground:pa(0),path:z.map((Y,ea)=>`${ea?"L":"M"}${ma(Y.t).toFixed(1)} ${pa(Y.alt).toFixed(1)}`).join(""),stops:z.filter((Y,ea)=>ea%2===0).map(Y=>({at:(Y.t-r.start)/(24*Cl),color:v7(Y.alt)}))}},[r,o]),T=z=>(z-r.start)/(24*Cl)*$e,C=bu(p,o),L=sf(C),G=z=>{const E=z.currentTarget.getBoundingClientRect();m(r.start+Math.min(.9999,Math.max(0,(z.clientX-E.left)/E.width))*24*Cl)},D=[["↑",r.sunrise],["↓",r.sunset]].filter(z=>z[1]!==null),V=(z,E)=>z===null||E===null?"—":`${Oa(z,o,!0)} – ${Oa(E,o,!0)}`,O={night:`until ${Oa(r.astronomical[0],o,!0)}`,astronomical:V(r.astronomical[0],r.nautical[0]),nautical:V(r.nautical[0],r.civil[0]),civil:V(r.civil[0],r.sunrise),golden:V(r.sunrise,r.golden[0]),day:`from ${Oa(r.golden[0],o,!0)}`},W={night:`from ${Oa(r.astronomical[1],o,!0)}`,astronomical:V(r.nautical[1],r.astronomical[1]),nautical:V(r.civil[1],r.nautical[1]),civil:V(r.sunset,r.civil[1]),golden:V(r.golden[1],r.sunset),day:`until ${Oa(r.golden[1],o,!0)}`};return c.jsxs(c.Fragment,{children:[c.jsxs("p",{className:"sun-now","aria-live":"polite",children:[c.jsx("i",{style:{background:v7(C)}}),c.jsxs("span",{children:[c.jsx("b",{children:Oa(p,o)})," ",Ui[L].name]}),c.jsxs("small",{children:["Sun ",Math.abs(C).toFixed(0),"° ",C>=0?"up":"below horizon"]})]}),c.jsxs("svg",{className:"sun-chart",viewBox:`0 0 ${$e} ${tn}`,role:"img","aria-label":`The sun from midnight to midnight. Sunrise ${Oa(r.sunrise,o)}, sunset ${Oa(r.sunset,o)}.`,onPointerDown:z=>{z.currentTarget.setPointerCapture(z.pointerId),G(z)},onPointerMove:z=>z.buttons>0&&G(z),children:[c.jsxs("defs",{children:[c.jsx("linearGradient",{id:`${s}s`,children:b.map(z=>c.jsx("stop",{offset:z.at,stopColor:z.color},z.at))}),c.jsxs("radialGradient",{id:`${s}g`,children:[c.jsx("stop",{offset:"0",stopColor:"#f9d791",stopOpacity:"0.75"}),c.jsx("stop",{offset:"1",stopColor:"#f2b053",stopOpacity:"0"})]}),c.jsx("clipPath",{id:`${s}a`,children:c.jsx("rect",{width:$e,height:j})}),c.jsx("clipPath",{id:`${s}b`,children:c.jsx("rect",{y:j,width:$e,height:tn-j})})]}),c.jsx("rect",{width:$e,height:tn,fill:`url(#${s}s)`}),c.jsx("path",{d:`M0 ${j}C50 ${j-9} 90 ${j-2} 140 ${j-6}S230 ${j-11} 280 ${j-4}S340 ${j-8} ${$e} ${j-3}V${tn}H0Z`,fill:"#0c1320",opacity:"0.42"}),c.jsx("rect",{y:j,width:$e,height:tn-j,fill:"#0c1320",opacity:"0.5"}),c.jsx("path",{d:y,clipPath:`url(#${s}b)`,fill:"none",stroke:"#fff",strokeOpacity:"0.45",strokeWidth:"1.5",strokeDasharray:"3 4"}),c.jsx("path",{d:y,clipPath:`url(#${s}a)`,fill:"none",stroke:"#fff",strokeOpacity:"0.95",strokeWidth:"2.2"}),c.jsx("line",{x2:$e,y1:j,y2:j,stroke:"#fff",strokeOpacity:"0.5"}),D.map(([z,E])=>c.jsxs("g",{children:[c.jsx("circle",{cx:T(E),cy:j,r:"3.4",fill:"#fff"}),c.jsxs("text",{x:T(E),y:j+15,textAnchor:"middle",className:"sun-mark",children:[z," ",Oa(E,o)]})]},z)),c.jsx("line",{x1:T(p),x2:T(p),y1:0,y2:tn-j7+6,stroke:"#fff",strokeOpacity:"0.55"}),C>-1&&c.jsx("circle",{cx:T(p),cy:M(C),r:"26",fill:`url(#${s}g)`}),c.jsx("circle",{cx:T(p),cy:M(C),r:"8",fill:C>-1?"#fae1a6":"none",stroke:C>-1?"#fff":"#fae1a6",strokeWidth:"1.6",strokeDasharray:C>-1?void 0:"3 2.4"}),["12 AM","6 AM","12 PM","6 PM","12 AM"].map((z,E)=>c.jsx("text",{x:E===0?8:E===4?$e-8:E*$e/4,y:tn-8,textAnchor:E===0?"start":E===4?"end":"middle",className:"sun-hour",children:z},E))]}),c.jsx("p",{className:"quiet sun-hint",children:"Drag across the picture to see any moment of the day."}),c.jsxs("div",{className:"stages",children:[c.jsxs("div",{className:"stages-head",children:[c.jsx("span",{}),c.jsx("b",{children:"Morning"}),c.jsx("b",{children:"Evening"})]}),["day","golden","civil","nautical","astronomical","night"].map(z=>c.jsxs("div",{className:`stage ${z===L?"on":""}`,children:[c.jsx(J3,{stage:z}),c.jsxs("p",{children:[c.jsx("b",{children:Ui[z].name}),c.jsx("small",{children:Ui[z].looks})]}),c.jsx("span",{children:O[z]}),c.jsx("span",{children:W[z]})]},z))]})]})}function J3({stage:r}){const{scene:[o,l],land:s,stars:h,sun:d}=Ui[r],m=`scene-${r}`;return c.jsxs("svg",{viewBox:"0 0 56 44",className:"scene","aria-hidden":!0,children:[c.jsx("defs",{children:c.jsxs("linearGradient",{id:m,x2:"0",y2:"1",children:[c.jsx("stop",{stopColor:o}),c.jsx("stop",{offset:"0.85",stopColor:l})]})}),c.jsx("rect",{width:"56",height:"44",fill:`url(#${m})`}),[[9,7],[31,5],[46,12],[20,14],[39,19],[5,20],[27,23],[50,25]].slice(0,h).map(([g,p])=>c.jsx("circle",{cx:g,cy:p,r:"0.9",fill:"#fff"},g)),d!==null&&c.jsx("circle",{cx:"38",cy:d,r:"5",fill:"#fcf1d1"}),c.jsx("path",{d:"M0 35Q14 29 28 34T56 32V44H0Z",fill:s}),c.jsx("path",{d:"M12 36V27M12 28c-5 0-5-7 0-8 5 1 5 8 0 8Z",fill:s,stroke:s,strokeWidth:"1.6"})]})}function nn({label:r,children:o}){return c.jsxs("div",{className:"details-row",children:[c.jsx("span",{children:r}),c.jsx("span",{children:o})]})}function of({date:r,onAddEvent:o,onEditEvent:l}){const{settings:s}=ie(),{events:h}=un(),d=s.userLocation,m=s.enabledCalendars,g=s.panchangSettings.language==="hindi",p=w.useMemo(()=>Rn(r,h,s),[r,h,s]),y=w.useMemo(()=>{const z=Ec(r,d),E=z.sunset??z.start+18*36e5;return{sun:z,moon:ku(E),rise:Nu(z.start,d),nextNew:Dt(E,0),nextFull:Dt(E,180),tithi:Uc(z.sunrise??E,(z.sunrise??E)+1)[0]}},[r,d]),{sun:b,moon:j}=y,{hijri:M,panchang:T}=p,C=z=>Oa(z,d),L=z=>new Date(z+Rl(d,z)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",day:"numeric",month:"short"}),G=z=>g?z.nameHindi:z.name,D=m.includes("hijri")?Oc(p,s):null,V=wn(p,m,s),O=b.sunrise&&b.sunset?Math.round((b.sunset-b.sunrise)/6e4):null,W=b.sunrise&&b.sunset?f3(r.getDay(),b.sunrise,b.sunset):null;return c.jsxs("div",{className:"day-details",children:[c.jsxs("header",{children:[c.jsxs("div",{className:"min-w-0 flex-1",children:[c.jsxs("p",{children:[r.toLocaleDateString("en-US",{weekday:"long"}),p.isToday&&c.jsx("span",{className:"today-pill",children:"Today"})]}),c.jsx("h3",{children:r.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}),m.includes("hijri")&&c.jsxs("div",{className:"also hijri",children:[M.day," ",M.monthName," ",M.year," ",!s.englishOnly&&c.jsx("span",{dir:"rtl",className:"arabic",children:M.monthNameArabic})]}),m.includes("panchang")&&c.jsxs("div",{className:"also panchang",children:[T.masa.isAdhik&&"Adhik ",T.masa.name," ",T.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",T.tithi.name,", ",T.samvat," ",!s.englishOnly&&c.jsx("span",{className:"hindi",children:T.masa.nameHindi})]}),V.length>0&&c.jsx("div",{className:"flex flex-wrap gap-1.5 mt-3",children:V.map(z=>c.jsx("span",{className:`key-day big ${z.calendar}`,children:z.name},z.name))})]}),c.jsxs("figure",{children:[c.jsx(rn,{phase:j.phase,angle:j.angle,style:s.moonIconStyle,size:72,south:d.latitude<0}),c.jsxs("figcaption",{children:[j.illumination,"% lit"]})]})]}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:"Events"}),c.jsx("button",{onClick:o,className:"add-event",children:"+ Add"})]}),p.events.length===0?c.jsx("p",{className:"quiet",children:"Nothing planned"}):p.events.map(z=>c.jsxs("button",{onClick:()=>l(z),className:`event-row ${z.holiday?"holiday":""}`,style:{"--own":z.color||"var(--gold-primary)"},children:[z.emoji&&c.jsx("span",{className:"text-lg",children:z.emoji}),z.imageUrl&&c.jsx("img",{src:z.imageUrl,alt:"",className:"w-7 h-7 rounded-full object-cover"}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{className:"block truncate",children:z.title}),(z.holiday||z.recurring!=="none"||z.description)&&c.jsx("small",{className:"block truncate",children:[z.holiday&&"Holiday",z.recurring!=="none"&&`Repeats ${z.recurring}`,z.description].filter(Boolean).join(" · ")})]})]},z.id))]}),c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"Rise and set"}),c.jsx(uf,{sun:b,moon:j,moonTimes:y.rise,settings:s})]}),m.length>1&&c.jsx(rf,{day:p,settings:s,basis:s,calendars:m}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:j.name}),c.jsx("span",{className:"quiet",children:j.waxing?"Growing":"Shrinking"})]}),D&&c.jsxs("div",{className:`sighting-box ${D.band}`,children:[c.jsx("strong",{children:Mu[D.band].long}),D.band!=="none"&&c.jsxs("span",{children:["Best at ",C(D.bestTime),", ",D.altitude.toFixed(1),"° up at sunset, ",Math.round(D.ageHours)," hours old."]}),c.jsxs("span",{children:["Calculated for ",d.name,". The local announcement decides the month."]})]}),c.jsxs("div",{className:"tiles",children:[c.jsxs("span",{children:[c.jsx("small",{children:"Next full moon"}),L(y.nextFull),c.jsx("em",{children:C(y.nextFull)})]}),c.jsxs("span",{children:[c.jsx("small",{children:"Next new moon"}),L(y.nextNew),c.jsx("em",{children:C(y.nextNew)})]})]})]}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsxs("h4",{children:["Sun in ",d.name]}),O!==null&&c.jsxs("span",{className:"quiet",children:[Math.floor(O/60)," h ",O%60," min of daylight"]})]}),c.jsx(Y3,{sun:b,place:d,isToday:p.isToday},b.start)]}),m.includes("panchang")&&c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"Panchang at sunrise"}),c.jsx(nn,{label:"Tithi",children:G(T.tithi)}),s.panchangAdjustment===0&&c.jsxs(nn,{label:"Tithi ends",children:[L(y.tithi.to),", ",C(y.tithi.to)]}),T.skipped&&c.jsx(nn,{label:"Skipped today",children:G(T.skipped)}),c.jsx(nn,{label:"Nakshatra",children:G(T.nakshatra)}),c.jsx(nn,{label:"Yoga",children:G(T.yoga)}),c.jsx(nn,{label:"Karana",children:G(T.karana)}),W&&c.jsxs(nn,{label:"Rahu Kaal",children:[C(W[0])," – ",C(W[1])]}),c.jsxs(nn,{label:"Samvat",children:["Vikram ",T.samvat,", Shaka ",T.samvat-135]})]})]})}var Sc=function(r,o){return Sc=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(l,s){l.__proto__=s}||function(l,s){for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(l[h]=s[h])},Sc(r,o)};function q3(r,o){if(typeof o!="function"&&o!==null)throw new TypeError("Class extends value "+String(o)+" is not a constructor or null");Sc(r,o);function l(){this.constructor=r}r.prototype=o===null?Object.create(o):(l.prototype=o.prototype,new l)}var le=function(){return le=Object.assign||function(o){for(var l,s=1,h=arguments.length;s<h;s++){l=arguments[s];for(var d in l)Object.prototype.hasOwnProperty.call(l,d)&&(o[d]=l[d])}return o},le.apply(this,arguments)};var ac,M7;function V3(){if(M7)return ac;M7=1;var r=!1,o,l,s,h,d,m,g,p,y,b,j,M,T,C,L;function G(){if(!r){r=!0;var V=navigator.userAgent,O=/(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:Opera(?:.+Version.|.)(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(V),W=/(Mac OS X)|(Windows)|(Linux)/.exec(V);if(M=/\b(iPhone|iP[ao]d)/.exec(V),T=/\b(iP[ao]d)/.exec(V),b=/Android/i.exec(V),C=/FBAN\/\w+;/i.exec(V),L=/Mobile/i.exec(V),j=!!/Win64/.exec(V),O){o=O[1]?parseFloat(O[1]):O[5]?parseFloat(O[5]):NaN,o&&document&&document.documentMode&&(o=document.documentMode);var z=/(?:Trident\/(\d+.\d+))/.exec(V);m=z?parseFloat(z[1])+4:o,l=O[2]?parseFloat(O[2]):NaN,s=O[3]?parseFloat(O[3]):NaN,h=O[4]?parseFloat(O[4]):NaN,h?(O=/(?:Chrome\/(\d+\.\d+))/.exec(V),d=O&&O[1]?parseFloat(O[1]):NaN):d=NaN}else o=l=s=d=h=NaN;if(W){if(W[1]){var E=/(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(V);g=E?parseFloat(E[1].replace("_",".")):!0}else g=!1;p=!!W[2],y=!!W[3]}else g=p=y=!1}}var D={ie:function(){return G()||o},ieCompatibilityMode:function(){return G()||m>o},ie64:function(){return D.ie()&&j},firefox:function(){return G()||l},opera:function(){return G()||s},webkit:function(){return G()||h},safari:function(){return D.webkit()},chrome:function(){return G()||d},windows:function(){return G()||p},osx:function(){return G()||g},linux:function(){return G()||y},iphone:function(){return G()||M},mobile:function(){return G()||M||T||b||L},nativeApp:function(){return G()||C},android:function(){return G()||b},ipad:function(){return G()||T}};return ac=D,ac}var ec,S7;function Z3(){if(S7)return ec;S7=1;var r=!!(typeof window<"u"&&window.document&&window.document.createElement),o={canUseDOM:r,canUseWorkers:typeof Worker<"u",canUseEventListeners:r&&!!(window.addEventListener||window.attachEvent),canUseViewport:r&&!!window.screen,isInWorker:!r};return ec=o,ec}var tc,A7;function X3(){if(A7)return tc;A7=1;var r=Z3(),o;r.canUseDOM&&(o=document.implementation&&document.implementation.hasFeature&&document.implementation.hasFeature("","")!==!0);function l(s,h){if(!r.canUseDOM||h&&!("addEventListener"in document))return!1;var d="on"+s,m=d in document;if(!m){var g=document.createElement("div");g.setAttribute(d,"return;"),m=typeof g[d]=="function"}return!m&&o&&s==="wheel"&&(m=document.implementation.hasFeature("Events.wheel","3.0")),m}return tc=l,tc}var nc,x7;function Q3(){if(x7)return nc;x7=1;var r=V3(),o=X3(),l=10,s=40,h=800;function d(m){var g=0,p=0,y=0,b=0;return"detail"in m&&(p=m.detail),"wheelDelta"in m&&(p=-m.wheelDelta/120),"wheelDeltaY"in m&&(p=-m.wheelDeltaY/120),"wheelDeltaX"in m&&(g=-m.wheelDeltaX/120),"axis"in m&&m.axis===m.HORIZONTAL_AXIS&&(g=p,p=0),y=g*l,b=p*l,"deltaY"in m&&(b=m.deltaY),"deltaX"in m&&(y=m.deltaX),(y||b)&&m.deltaMode&&(m.deltaMode==1?(y*=s,b*=s):(y*=h,b*=h)),y&&!g&&(g=y<1?-1:1),b&&!p&&(p=b<1?-1:1),{spinX:g,spinY:p,pixelX:y,pixelY:b}}return d.getEventType=function(){return r.firefox()?"DOMMouseScroll":o("wheel")?"wheel":"mousewheel"},nc=d,nc}var lc,N7;function W3(){return N7||(N7=1,lc=Q3()),lc}var $3=W3();const F3=_0($3);function I3(r,o,l,s,h,d){d===void 0&&(d=0);var m=Pl(r,o,d),g=m.width,p=m.height,y=Math.min(g,l),b=Math.min(p,s);return y>b*h?{width:b*h,height:b}:{width:y,height:y/h}}function a5(r){return r.width>r.height?r.width/r.naturalWidth:r.height/r.naturalHeight}function Ei(r,o,l,s,h){h===void 0&&(h=0);var d=Pl(o.width,o.height,h),m=d.width,g=d.height;return{x:T7(r.x,m,l.width,s),y:T7(r.y,g,l.height,s)}}function T7(r,o,l,s){var h=o*s/2-l/2;return Bu(r,-h,h)}function k7(r,o){return Math.sqrt(Math.pow(r.y-o.y,2)+Math.pow(r.x-o.x,2))}function C7(r,o){return Math.atan2(o.y-r.y,o.x-r.x)*180/Math.PI}function e5(r,o,l,s,h,d,m){d===void 0&&(d=0),m===void 0&&(m=!0);var g=m?t5:n5,p=Pl(o.width,o.height,d),y=Pl(o.naturalWidth,o.naturalHeight,d),b={x:g(100,((p.width-l.width/h)/2-r.x/h)/p.width*100),y:g(100,((p.height-l.height/h)/2-r.y/h)/p.height*100),width:g(100,l.width/p.width*100/h),height:g(100,l.height/p.height*100/h)},j=Math.round(g(y.width,b.width*y.width/100)),M=Math.round(g(y.height,b.height*y.height/100)),T=y.width>=y.height*s,C=T?{width:Math.round(M*s),height:M}:{width:j,height:Math.round(j/s)},L=le(le({},C),{x:Math.round(g(y.width-C.width,b.x*y.width/100)),y:Math.round(g(y.height-C.height,b.y*y.height/100))});return{croppedAreaPercentages:b,croppedAreaPixels:L}}function t5(r,o){return Math.min(r,Math.max(0,o))}function n5(r,o){return o}function l5(r,o,l,s,h,d){var m=Pl(o.width,o.height,l),g=Bu(s.width/m.width*(100/r.width),h,d),p={x:g*m.width/2-s.width/2-m.width*g*(r.x/100),y:g*m.height/2-s.height/2-m.height*g*(r.y/100)};return{crop:p,zoom:g}}function i5(r,o,l){var s=a5(o);return l.height>l.width?l.height/(r.height*s):l.width/(r.width*s)}function r5(r,o,l,s,h,d){l===void 0&&(l=0);var m=Pl(o.naturalWidth,o.naturalHeight,l),g=Bu(i5(r,o,s),h,d),p=s.height>s.width?s.height/r.height:s.width/r.width,y={x:((m.width-r.width)/2-r.x)*p,y:((m.height-r.height)/2-r.y)*p};return{crop:y,zoom:g}}function D7(r,o){return{x:(o.x+r.x)/2,y:(o.y+r.y)/2}}function u5(r){return r*Math.PI/180}function Pl(r,o,l){var s=u5(l);return{width:Math.abs(Math.cos(s)*r)+Math.abs(Math.sin(s)*o),height:Math.abs(Math.sin(s)*r)+Math.abs(Math.cos(s)*o)}}function Bu(r,o,l){return Math.min(Math.max(r,o),l)}function fu(){for(var r=[],o=0;o<arguments.length;o++)r[o]=arguments[o];return r.filter(function(l){return typeof l=="string"&&l.length>0}).join(" ").trim()}var s5=`.reactEasyCrop_Container {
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
`,o5=1,c5=3,h5=1,d5=(function(r){q3(o,r);function o(){var l=r!==null&&r.apply(this,arguments)||this;return l.cropperRef=w.createRef(),l.imageRef=w.createRef(),l.videoRef=w.createRef(),l.containerPosition={x:0,y:0},l.containerRef=null,l.styleRef=null,l.containerRect=null,l.mediaSize={width:0,height:0,naturalWidth:0,naturalHeight:0},l.dragStartPosition={x:0,y:0},l.dragStartCrop={x:0,y:0},l.gestureZoomStart=0,l.gestureRotationStart=0,l.isTouching=!1,l.lastPinchDistance=0,l.lastPinchRotation=0,l.rafDragTimeout=null,l.rafPinchTimeout=null,l.wheelTimer=null,l.currentDoc=typeof document<"u"?document:null,l.currentWindow=typeof window<"u"?window:null,l.resizeObserver=null,l.previousCropSize=null,l.isInitialized=!1,l.state={cropSize:null,hasWheelJustStarted:!1,mediaObjectFit:void 0},l.initResizeObserver=function(){if(!(typeof window.ResizeObserver>"u"||!l.containerRef)){var s=!0;l.resizeObserver=new window.ResizeObserver(function(h){if(s){s=!1;return}l.computeSizes()}),l.resizeObserver.observe(l.containerRef)}},l.preventZoomSafari=function(s){return s.preventDefault()},l.cleanEvents=function(){l.currentDoc&&(l.currentDoc.removeEventListener("mousemove",l.onMouseMove),l.currentDoc.removeEventListener("mouseup",l.onDragStopped),l.currentDoc.removeEventListener("touchmove",l.onTouchMove),l.currentDoc.removeEventListener("touchend",l.onDragStopped),l.currentDoc.removeEventListener("gesturechange",l.onGestureChange),l.currentDoc.removeEventListener("gestureend",l.onGestureEnd),l.currentDoc.removeEventListener("scroll",l.onScroll))},l.clearScrollEvent=function(){l.containerRef&&l.containerRef.removeEventListener("wheel",l.onWheel),l.wheelTimer&&clearTimeout(l.wheelTimer)},l.onMediaLoad=function(){var s=l.computeSizes();s&&(l.previousCropSize=s,l.emitCropData(),l.setInitialCrop(s),l.isInitialized=!0),l.props.onMediaLoaded&&l.props.onMediaLoaded(l.mediaSize)},l.setInitialCrop=function(s){if(l.props.initialCroppedAreaPercentages){var h=l5(l.props.initialCroppedAreaPercentages,l.mediaSize,l.props.rotation,s,l.props.minZoom,l.props.maxZoom),d=h.crop,m=h.zoom;l.props.onCropChange(d),l.props.onZoomChange&&l.props.onZoomChange(m)}else if(l.props.initialCroppedAreaPixels){var g=r5(l.props.initialCroppedAreaPixels,l.mediaSize,l.props.rotation,s,l.props.minZoom,l.props.maxZoom),d=g.crop,m=g.zoom;l.props.onCropChange(d),l.props.onZoomChange&&l.props.onZoomChange(m)}},l.computeSizes=function(){var s,h,d,m,g,p,y=l.imageRef.current||l.videoRef.current;if(y&&l.containerRef){l.containerRect=l.containerRef.getBoundingClientRect(),l.saveContainerPosition();var b=l.containerRect.width/l.containerRect.height,j=((s=l.imageRef.current)===null||s===void 0?void 0:s.naturalWidth)||((h=l.videoRef.current)===null||h===void 0?void 0:h.videoWidth)||0,M=((d=l.imageRef.current)===null||d===void 0?void 0:d.naturalHeight)||((m=l.videoRef.current)===null||m===void 0?void 0:m.videoHeight)||0,T=y.offsetWidth<j||y.offsetHeight<M,C=j/M,L=void 0;if(T)switch(l.state.mediaObjectFit){default:case"contain":L=b>C?{width:l.containerRect.height*C,height:l.containerRect.height}:{width:l.containerRect.width,height:l.containerRect.width/C};break;case"horizontal-cover":L={width:l.containerRect.width,height:l.containerRect.width/C};break;case"vertical-cover":L={width:l.containerRect.height*C,height:l.containerRect.height};break}else L={width:y.offsetWidth,height:y.offsetHeight};l.mediaSize=le(le({},L),{naturalWidth:j,naturalHeight:M}),l.props.setMediaSize&&l.props.setMediaSize(l.mediaSize);var G=l.props.cropSize?l.props.cropSize:I3(l.mediaSize.width,l.mediaSize.height,l.containerRect.width,l.containerRect.height,l.props.aspect,l.props.rotation);return(((g=l.state.cropSize)===null||g===void 0?void 0:g.height)!==G.height||((p=l.state.cropSize)===null||p===void 0?void 0:p.width)!==G.width)&&l.props.onCropSizeChange&&l.props.onCropSizeChange(G),l.setState({cropSize:G},l.recomputeCropPosition),l.props.setCropSize&&l.props.setCropSize(G),G}},l.saveContainerPosition=function(){if(l.containerRef){var s=l.containerRef.getBoundingClientRect();l.containerPosition={x:s.left,y:s.top}}},l.onMouseDown=function(s){l.currentDoc&&(s.preventDefault(),l.currentDoc.addEventListener("mousemove",l.onMouseMove),l.currentDoc.addEventListener("mouseup",l.onDragStopped),l.saveContainerPosition(),l.onDragStart(o.getMousePoint(s)))},l.onMouseMove=function(s){return l.onDrag(o.getMousePoint(s))},l.onScroll=function(s){l.currentDoc&&(s.preventDefault(),l.saveContainerPosition())},l.onTouchStart=function(s){l.currentDoc&&(l.isTouching=!0,!(l.props.onTouchRequest&&!l.props.onTouchRequest(s))&&(l.currentDoc.addEventListener("touchmove",l.onTouchMove,{passive:!1}),l.currentDoc.addEventListener("touchend",l.onDragStopped),l.saveContainerPosition(),s.touches.length===2?l.onPinchStart(s):s.touches.length===1&&l.onDragStart(o.getTouchPoint(s.touches[0]))))},l.onTouchMove=function(s){s.preventDefault(),s.touches.length===2?l.onPinchMove(s):s.touches.length===1&&l.onDrag(o.getTouchPoint(s.touches[0]))},l.onGestureStart=function(s){l.currentDoc&&(s.preventDefault(),l.currentDoc.addEventListener("gesturechange",l.onGestureChange),l.currentDoc.addEventListener("gestureend",l.onGestureEnd),l.gestureZoomStart=l.props.zoom,l.gestureRotationStart=l.props.rotation)},l.onGestureChange=function(s){if(s.preventDefault(),!l.isTouching){var h=o.getMousePoint(s),d=l.gestureZoomStart-1+s.scale;if(l.setNewZoom(d,h,{shouldUpdatePosition:!0}),l.props.onRotationChange){var m=l.gestureRotationStart+s.rotation;l.props.onRotationChange(m)}}},l.onGestureEnd=function(s){l.cleanEvents()},l.onDragStart=function(s){var h,d,m=s.x,g=s.y;l.dragStartPosition={x:m,y:g},l.dragStartCrop=le({},l.props.crop),(d=(h=l.props).onInteractionStart)===null||d===void 0||d.call(h)},l.onDrag=function(s){var h=s.x,d=s.y;l.currentWindow&&(l.rafDragTimeout&&l.currentWindow.cancelAnimationFrame(l.rafDragTimeout),l.rafDragTimeout=l.currentWindow.requestAnimationFrame(function(){if(l.state.cropSize&&!(h===void 0||d===void 0)){var m=h-l.dragStartPosition.x,g=d-l.dragStartPosition.y,p={x:l.dragStartCrop.x+m,y:l.dragStartCrop.y+g},y=l.props.restrictPosition?Ei(p,l.mediaSize,l.state.cropSize,l.props.zoom,l.props.rotation):p;l.props.onCropChange(y)}}))},l.onDragStopped=function(){var s,h;l.isTouching=!1,l.cleanEvents(),l.emitCropData(),(h=(s=l.props).onInteractionEnd)===null||h===void 0||h.call(s)},l.onWheel=function(s){if(l.currentWindow&&!(l.props.onWheelRequest&&!l.props.onWheelRequest(s))){s.preventDefault();var h=o.getMousePoint(s),d=F3(s).pixelY,m=l.props.zoom-d*l.props.zoomSpeed/200;l.setNewZoom(m,h,{shouldUpdatePosition:!0}),l.state.hasWheelJustStarted||l.setState({hasWheelJustStarted:!0},function(){var g,p;return(p=(g=l.props).onInteractionStart)===null||p===void 0?void 0:p.call(g)}),l.wheelTimer&&clearTimeout(l.wheelTimer),l.wheelTimer=l.currentWindow.setTimeout(function(){return l.setState({hasWheelJustStarted:!1},function(){var g,p;return(p=(g=l.props).onInteractionEnd)===null||p===void 0?void 0:p.call(g)})},250)}},l.getPointOnContainer=function(s,h){var d=s.x,m=s.y;if(!l.containerRect)throw new Error("The Cropper is not mounted");return{x:l.containerRect.width/2-(d-h.x),y:l.containerRect.height/2-(m-h.y)}},l.getPointOnMedia=function(s){var h=s.x,d=s.y,m=l.props,g=m.crop,p=m.zoom;return{x:(h+g.x)/p,y:(d+g.y)/p}},l.setNewZoom=function(s,h,d){var m=d===void 0?{}:d,g=m.shouldUpdatePosition,p=g===void 0?!0:g;if(!(!l.state.cropSize||!l.props.onZoomChange)){var y=Bu(s,l.props.minZoom,l.props.maxZoom);if(p){var b=l.getPointOnContainer(h,l.containerPosition),j=l.getPointOnMedia(b),M={x:j.x*y-b.x,y:j.y*y-b.y},T=l.props.restrictPosition?Ei(M,l.mediaSize,l.state.cropSize,y,l.props.rotation):M;l.props.onCropChange(T)}l.props.onZoomChange(y)}},l.getCropData=function(){if(!l.state.cropSize)return null;var s=l.props.restrictPosition?Ei(l.props.crop,l.mediaSize,l.state.cropSize,l.props.zoom,l.props.rotation):l.props.crop;return e5(s,l.mediaSize,l.state.cropSize,l.getAspect(),l.props.zoom,l.props.rotation,l.props.restrictPosition)},l.emitCropData=function(){var s=l.getCropData();if(s){var h=s.croppedAreaPercentages,d=s.croppedAreaPixels;l.props.onCropComplete&&l.props.onCropComplete(h,d),l.props.onCropAreaChange&&l.props.onCropAreaChange(h,d)}},l.emitCropAreaChange=function(){var s=l.getCropData();if(s){var h=s.croppedAreaPercentages,d=s.croppedAreaPixels;l.props.onCropAreaChange&&l.props.onCropAreaChange(h,d)}},l.recomputeCropPosition=function(){var s,h;if(l.state.cropSize){var d=l.props.crop;if(l.isInitialized&&(!((s=l.previousCropSize)===null||s===void 0)&&s.width)&&(!((h=l.previousCropSize)===null||h===void 0)&&h.height)){var m=Math.abs(l.previousCropSize.width-l.state.cropSize.width)>1e-6||Math.abs(l.previousCropSize.height-l.state.cropSize.height)>1e-6;if(m){var g=l.state.cropSize.width/l.previousCropSize.width,p=l.state.cropSize.height/l.previousCropSize.height;d={x:l.props.crop.x*g,y:l.props.crop.y*p}}}var y=l.props.restrictPosition?Ei(d,l.mediaSize,l.state.cropSize,l.props.zoom,l.props.rotation):d;l.previousCropSize=l.state.cropSize,l.props.onCropChange(y),l.emitCropData()}},l.onKeyDown=function(s){var h,d,m=l.props,g=m.crop,p=m.onCropChange,y=m.keyboardStep,b=m.zoom,j=m.rotation,M=y;if(l.state.cropSize){s.shiftKey&&(M*=.2);var T=le({},g);switch(s.key){case"ArrowUp":T.y-=M,s.preventDefault();break;case"ArrowDown":T.y+=M,s.preventDefault();break;case"ArrowLeft":T.x-=M,s.preventDefault();break;case"ArrowRight":T.x+=M,s.preventDefault();break;default:return}l.props.restrictPosition&&(T=Ei(T,l.mediaSize,l.state.cropSize,b,j)),s.repeat||(d=(h=l.props).onInteractionStart)===null||d===void 0||d.call(h),p(T)}},l.onKeyUp=function(s){var h,d;switch(s.key){case"ArrowUp":case"ArrowDown":case"ArrowLeft":case"ArrowRight":s.preventDefault();break;default:return}l.emitCropData(),(d=(h=l.props).onInteractionEnd)===null||d===void 0||d.call(h)},l}return o.prototype.componentDidMount=function(){!this.currentDoc||!this.currentWindow||(this.containerRef&&(this.containerRef.ownerDocument&&(this.currentDoc=this.containerRef.ownerDocument),this.currentDoc.defaultView&&(this.currentWindow=this.currentDoc.defaultView),this.initResizeObserver(),typeof window.ResizeObserver>"u"&&this.currentWindow.addEventListener("resize",this.computeSizes),this.props.zoomWithScroll&&this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}),this.containerRef.addEventListener("gesturestart",this.onGestureStart)),this.currentDoc.addEventListener("scroll",this.onScroll),this.props.disableAutomaticStylesInjection||(this.styleRef=this.currentDoc.createElement("style"),this.styleRef.setAttribute("type","text/css"),this.props.nonce&&this.styleRef.setAttribute("nonce",this.props.nonce),this.styleRef.innerHTML=s5,this.currentDoc.head.appendChild(this.styleRef)),this.imageRef.current&&this.imageRef.current.complete&&this.onMediaLoad(),this.props.setImageRef&&this.props.setImageRef(this.imageRef),this.props.setVideoRef&&this.props.setVideoRef(this.videoRef),this.props.setCropperRef&&this.props.setCropperRef(this.cropperRef))},o.prototype.componentWillUnmount=function(){var l,s;!this.currentDoc||!this.currentWindow||(typeof window.ResizeObserver>"u"&&this.currentWindow.removeEventListener("resize",this.computeSizes),(l=this.resizeObserver)===null||l===void 0||l.disconnect(),this.containerRef&&this.containerRef.removeEventListener("gesturestart",this.preventZoomSafari),this.styleRef&&((s=this.styleRef.parentNode)===null||s===void 0||s.removeChild(this.styleRef)),this.cleanEvents(),this.props.zoomWithScroll&&this.clearScrollEvent())},o.prototype.componentDidUpdate=function(l){var s,h,d,m,g,p,y,b,j;l.rotation!==this.props.rotation?(this.computeSizes(),this.recomputeCropPosition()):l.aspect!==this.props.aspect?this.computeSizes():l.objectFit!==this.props.objectFit?this.computeSizes():l.zoom!==this.props.zoom?this.recomputeCropPosition():((s=l.cropSize)===null||s===void 0?void 0:s.height)!==((h=this.props.cropSize)===null||h===void 0?void 0:h.height)||((d=l.cropSize)===null||d===void 0?void 0:d.width)!==((m=this.props.cropSize)===null||m===void 0?void 0:m.width)?this.computeSizes():(((g=l.crop)===null||g===void 0?void 0:g.x)!==((p=this.props.crop)===null||p===void 0?void 0:p.x)||((y=l.crop)===null||y===void 0?void 0:y.y)!==((b=this.props.crop)===null||b===void 0?void 0:b.y))&&this.emitCropAreaChange(),l.zoomWithScroll!==this.props.zoomWithScroll&&this.containerRef&&(this.props.zoomWithScroll?this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}):this.clearScrollEvent()),l.video!==this.props.video&&((j=this.videoRef.current)===null||j===void 0||j.load());var M=this.getObjectFit();M!==this.state.mediaObjectFit&&this.setState({mediaObjectFit:M},this.computeSizes)},o.prototype.getAspect=function(){var l=this.props,s=l.cropSize,h=l.aspect;return s?s.width/s.height:h},o.prototype.getObjectFit=function(){var l,s,h,d;if(this.props.objectFit==="cover"){var m=this.imageRef.current||this.videoRef.current;if(m&&this.containerRef){this.containerRect=this.containerRef.getBoundingClientRect();var g=this.containerRect.width/this.containerRect.height,p=((l=this.imageRef.current)===null||l===void 0?void 0:l.naturalWidth)||((s=this.videoRef.current)===null||s===void 0?void 0:s.videoWidth)||0,y=((h=this.imageRef.current)===null||h===void 0?void 0:h.naturalHeight)||((d=this.videoRef.current)===null||d===void 0?void 0:d.videoHeight)||0,b=p/y;return b<g?"horizontal-cover":"vertical-cover"}return"horizontal-cover"}return this.props.objectFit},o.prototype.onPinchStart=function(l){var s=o.getTouchPoint(l.touches[0]),h=o.getTouchPoint(l.touches[1]);this.lastPinchDistance=k7(s,h),this.lastPinchRotation=C7(s,h),this.onDragStart(D7(s,h))},o.prototype.onPinchMove=function(l){var s=this;if(!(!this.currentDoc||!this.currentWindow)){var h=o.getTouchPoint(l.touches[0]),d=o.getTouchPoint(l.touches[1]),m=D7(h,d);this.onDrag(m),this.rafPinchTimeout&&this.currentWindow.cancelAnimationFrame(this.rafPinchTimeout),this.rafPinchTimeout=this.currentWindow.requestAnimationFrame(function(){var g=k7(h,d),p=s.props.zoom*(g/s.lastPinchDistance);s.setNewZoom(p,m,{shouldUpdatePosition:!1}),s.lastPinchDistance=g;var y=C7(h,d),b=s.props.rotation+(y-s.lastPinchRotation);s.props.onRotationChange&&s.props.onRotationChange(b),s.lastPinchRotation=y})}},o.prototype.render=function(){var l=this,s,h=this.props,d=h.image,m=h.video,g=h.mediaProps,p=h.cropperProps,y=h.transform,b=h.crop,j=b.x,M=b.y,T=h.rotation,C=h.zoom,L=h.cropShape,G=h.showGrid,D=h.roundCropAreaPixels,V=h.style,O=V.containerStyle,W=V.cropAreaStyle,z=V.mediaStyle,E=h.classes,$=E.containerClassName,I=E.cropAreaClassName,pa=E.mediaClassName,ma=(s=this.state.mediaObjectFit)!==null&&s!==void 0?s:this.getObjectFit();return w.createElement("div",{onMouseDown:this.onMouseDown,onTouchStart:this.onTouchStart,ref:function(ea){return l.containerRef=ea},"data-testid":"container",style:O,className:fu("reactEasyCrop_Container",$)},d?w.createElement("img",le({alt:"",className:fu("reactEasyCrop_Image",ma==="contain"&&"reactEasyCrop_Contain",ma==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",ma==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",pa)},g,{src:d,ref:this.imageRef,style:le(le({},z),{transform:y||"translate(".concat(j,"px, ").concat(M,"px) rotate(").concat(T,"deg) scale(").concat(C,")")}),onLoad:this.onMediaLoad})):m&&w.createElement("video",le({autoPlay:!0,playsInline:!0,loop:!0,muted:!0,className:fu("reactEasyCrop_Video",ma==="contain"&&"reactEasyCrop_Contain",ma==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",ma==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",pa)},g,{ref:this.videoRef,onLoadedMetadata:this.onMediaLoad,style:le(le({},z),{transform:y||"translate(".concat(j,"px, ").concat(M,"px) rotate(").concat(T,"deg) scale(").concat(C,")")}),controls:!1}),(Array.isArray(m)?m:[{src:m}]).map(function(Y){return w.createElement("source",le({key:Y.src},Y))})),this.state.cropSize&&w.createElement("div",le({ref:this.cropperRef,style:le(le({},W),{width:D?Math.round(this.state.cropSize.width):this.state.cropSize.width,height:D?Math.round(this.state.cropSize.height):this.state.cropSize.height}),tabIndex:0,onKeyDown:this.onKeyDown,onKeyUp:this.onKeyUp,"data-testid":"cropper",className:fu("reactEasyCrop_CropArea",L==="round"&&"reactEasyCrop_CropAreaRound",G&&"reactEasyCrop_CropAreaGrid",I)},p)))},o.defaultProps={zoom:1,rotation:0,aspect:4/3,maxZoom:c5,minZoom:o5,cropShape:"rect",objectFit:"contain",showGrid:!0,style:{},classes:{},mediaProps:{},cropperProps:{},zoomSpeed:1,restrictPosition:!0,zoomWithScroll:!0,keyboardStep:h5},o.getMousePoint=function(l){return{x:Number(l.clientX),y:Number(l.clientY)}},o.getTouchPoint=function(l){return{x:Number(l.clientX),y:Number(l.clientY)}},o})(w.Component);async function f5(r,o,l=0){const s=await m5(r),h=document.createElement("canvas"),d=h.getContext("2d");if(!d)throw new Error("Could not get canvas context");const m=cf(l),{width:g,height:p}=g5(s.width,s.height,l);h.width=g,h.height=p,d.translate(g/2,p/2),d.rotate(m),d.translate(-s.width/2,-s.height/2),d.drawImage(s,0,0);const y=document.createElement("canvas"),b=y.getContext("2d");if(!b)throw new Error("Could not get cropped canvas context");return y.width=o.width,y.height=o.height,b.drawImage(h,o.x,o.y,o.width,o.height,0,0,o.width,o.height),y.toDataURL("image/jpeg",.9)}function m5(r){return new Promise((o,l)=>{const s=new Image;s.addEventListener("load",()=>o(s)),s.addEventListener("error",h=>l(h)),s.setAttribute("crossOrigin","anonymous"),s.src=r})}function cf(r){return r*Math.PI/180}function g5(r,o,l){const s=cf(l);return{width:Math.abs(Math.cos(s)*r)+Math.abs(Math.sin(s)*o),height:Math.abs(Math.sin(s)*r)+Math.abs(Math.cos(s)*o)}}function hf({isOpen:r,imageSource:o,onComplete:l,onCancel:s,aspectRatio:h}){const[d,m]=w.useState({x:0,y:0}),[g,p]=w.useState(1),[y,b]=w.useState(0),[j,M]=w.useState(null),[T,C]=w.useState(!1),L=w.useCallback((O,W)=>{M(W)},[]),G=async()=>{if(j){C(!0);try{const O=await f5(o,j,y);l(O)}catch(O){console.error("Error cropping image:",O)}finally{C(!1)}}},D=()=>{m({x:0,y:0}),p(1),b(0)},V=O=>{switch(O){case"top":m({x:0,y:-50});break;case"center":m({x:0,y:0});break;case"bottom":m({x:0,y:50});break}};return r?c.jsx("div",{className:"fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4",children:c.jsxs("div",{className:"bg-[var(--bg-surface)] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col",children:[c.jsxs("div",{className:"flex items-center justify-between p-4 border-b",children:[c.jsx("h2",{className:"text-lg font-semibold text-[var(--text-primary)]",children:"Edit Image"}),c.jsx("button",{onClick:s,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:c.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),c.jsx("div",{className:"relative h-80 bg-gray-900",children:c.jsx(d5,{image:o,crop:d,zoom:g,rotation:y,aspect:h,onCropChange:m,onCropComplete:L,onZoomChange:p,onRotationChange:b})}),c.jsxs("div",{className:"p-4 space-y-4 overflow-y-auto",children:[c.jsxs("div",{className:"space-y-2",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Zoom"}),c.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[g.toFixed(1),"x"]})]}),c.jsx("input",{type:"range",min:1,max:3,step:.1,value:g,onChange:O=>p(Number(O.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Rotation"}),c.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[y,"°"]})]}),c.jsx("input",{type:"range",min:0,max:360,step:1,value:y,onChange:O=>b(Number(O.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Position Presets"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsx("button",{onClick:()=>V("top"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Top"}),c.jsx("button",{onClick:()=>V("center"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Center"}),c.jsx("button",{onClick:()=>V("bottom"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Bottom"})]})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Quick Rotate"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsxs("button",{onClick:()=>b(O=>(O-90+360)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[c.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"-90°"]}),c.jsxs("button",{onClick:()=>b(O=>(O+90)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[c.jsx("svg",{className:"w-4 h-4 transform scale-x-[-1]",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"+90°"]}),c.jsx("button",{onClick:D,className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Reset"})]})]})]}),c.jsxs("div",{className:"flex gap-3 p-4 border-t bg-gray-50",children:[c.jsx("button",{onClick:s,className:"flex-1 px-4 py-2 text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-accent)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors",children:"Cancel"}),c.jsx("button",{onClick:G,disabled:T,className:"flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-[var(--gold-light)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed",children:T?"Processing...":"Apply"})]})]})}):null}const p5=["🎂","🎉","🎊","🎁","💝","❤️","💕","🌹","🌸","🌺","⭐","🌟","✨","🔔","📅","📌","🏠","🏢","✈️","🚗","🎓","📚","💼","💰","🏆","🎖️","🎯","🎪","🎭","🎬","🍰","🎂","🥂","🍾","🎈","🪅","🎇","🎆","🕯️","💐","👶","👧","👦","👨","👩","👴","👵","👪","💑","💏","🌙","☀️","🕌","🕉️","☪️","✝️","☸️","🛕","⛪","🕍","🤲","📿","🪔","🎑","🏮","🧧","🎋","🎍","🎎","🎏"];function df(r){return r.isOpen?c.jsx(y5,{...r},r.editEvent?.id??"new"):null}function y5({onClose:r,selectedDate:o,editEvent:l}){const{settings:s}=ie(),{addEvent:h,updateEvent:d,deleteEvent:m}=un(),g=w.useRef(null),[p,y]=w.useState(l?.title??""),[b,j]=w.useState(l?.date??he(o??new Date)),[M,T]=w.useState(l?.holiday??!1),[C,L]=w.useState(l?.emoji),[G,D]=w.useState(l?.imageUrl),[V,O]=w.useState(l?.color||"#dcae58"),[W,z]=w.useState(l?.recurring??"none"),[E,$]=w.useState(l?.calendarType??s.primaryCalendar),[I,pa]=w.useState(l?.description??""),[ma,Y]=w.useState(!1),[ea,Na]=w.useState(!1),[Aa,ua]=w.useState(""),P=A=>{if(A.preventDefault(),!p.trim()||!b)return;const q={title:p.trim(),date:b,holiday:M||void 0,emoji:C,imageUrl:G,color:V,recurring:W,calendarType:E,description:I.trim()||void 0};l?d(l.id,q):h(q),r()},Q=()=>{l&&window.confirm("Delete this event?")&&(m(l.id),r())},aa=A=>{const q=A.target.files?.[0];if(q){const Z=new FileReader;Z.onloadend=()=>{ua(Z.result),Na(!0)},Z.readAsDataURL(q)}A.target.value=""},oa=A=>{D(A),L(void 0),Na(!1),ua("")},xa=()=>{G&&(ua(G),Na(!0))},x=A=>{L(A),D(void 0),Y(!1)};return c.jsxs("div",{className:"fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-4",children:[c.jsxs("div",{className:"event-form bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto",children:[c.jsxs("div",{className:"sticky top-0 z-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-4 flex items-center justify-between",children:[c.jsx("h2",{className:"text-lg font-bold text-[var(--text-primary)]",children:l?"Edit Event":"Add Event"}),c.jsx("button",{onClick:r,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors","aria-label":"Close",children:c.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),c.jsxs("form",{onSubmit:P,className:"p-4 space-y-4",children:[c.jsxs("label",{className:"block",children:[c.jsx("span",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:l&&l.recurring!=="none"?"First date":"Date"}),c.jsx("input",{type:"date",className:"field",value:b,onChange:A=>j(A.target.value),required:!0})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Title *"}),c.jsx("input",{type:"text",value:p,onChange:A=>y(A.target.value),className:"field",placeholder:"Enter event title",required:!0})]}),c.jsx(Un,{checked:M,onChange:T,label:"Holiday",description:"Shows the date in red"}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Icon (Emoji or Image)"}),c.jsxs("div",{className:"flex gap-2 items-center",children:[c.jsxs("div",{className:"icon-well",children:[C&&c.jsx("span",{className:"text-2xl",children:C}),G&&c.jsx("img",{src:G,alt:"Event icon",className:"w-10 h-10 object-cover rounded"}),!C&&!G&&c.jsx("span",{className:"text-[var(--text-muted)] text-xs",children:"No icon"})]}),c.jsx("button",{type:"button",onClick:()=>Y(!ma),className:"soft-button",children:"Pick Emoji"}),c.jsx("button",{type:"button",onClick:()=>g.current?.click(),className:"soft-button",children:"Upload Image"}),c.jsx("input",{ref:g,type:"file",accept:"image/*",onChange:aa,className:"hidden"}),G&&c.jsx("button",{type:"button",onClick:xa,className:"soft-button",children:"Edit"}),(C||G)&&c.jsx("button",{type:"button",onClick:()=>{L(void 0),D(void 0)},className:"text-red-500 text-sm hover:underline",children:"Clear"})]}),ma&&c.jsx("div",{className:"mt-2 p-2 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-surface)] shadow-lg max-h-48 overflow-y-auto",children:c.jsx("div",{className:"grid grid-cols-10 gap-1",children:p5.map(A=>c.jsx("button",{type:"button",onClick:()=>x(A),className:"text-xl p-1 hover:bg-[var(--bg-elevated)] rounded transition-colors",children:A},A))})})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Color"}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("input",{type:"color",value:V,onChange:A=>O(A.target.value),className:"w-10 h-10 rounded cursor-pointer"}),c.jsxs("div",{className:"flex-1 p-2 rounded text-sm",style:{borderLeft:`4px solid ${V}`,background:"var(--bg-elevated)"},children:["Preview: ",p||"Event Title"]})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeat"}),c.jsxs("select",{value:W,onChange:A=>z(A.target.value),className:"field",children:[c.jsx("option",{value:"none",children:"Does not repeat"}),c.jsx("option",{value:"weekly",children:"Every week"}),c.jsx("option",{value:"monthly",children:"Every month"}),c.jsx("option",{value:"yearly",children:"Every year"})]})]}),W!=="none"&&c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeats by"}),c.jsxs("select",{value:E,onChange:A=>$(A.target.value),className:"field",children:[c.jsx("option",{value:"gregorian",children:"Gregorian"}),c.jsx("option",{value:"hijri",children:"Hijri (Islamic)"}),c.jsx("option",{value:"panchang",children:"Panchang (Hindu)"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Description (Optional)"}),c.jsx("textarea",{value:I,onChange:A=>pa(A.target.value),className:"field",rows:3,placeholder:"Add notes or details..."})]}),c.jsxs("div",{className:"flex gap-2 pt-2",children:[l&&c.jsx("button",{type:"button",onClick:Q,className:"px-4 py-2 text-red-400 border border-red-400/40 rounded-lg hover:bg-red-500/10 transition-colors",children:"Delete"}),c.jsx("button",{type:"button",onClick:r,className:"soft-button flex-1",children:"Cancel"}),c.jsx("button",{type:"submit",className:"save-button flex-1",children:l?"Update":"Add Event"})]})]})]}),c.jsx(hf,{isOpen:ea,imageSource:Aa,onComplete:oa,onCancel:()=>{Na(!1),ua("")},aspectRatio:1})]})}const Ac=(r,o)=>new Date(o,r.getMonth(),Math.min(r.getDate(),new Date(o,r.getMonth()+1,0).getDate()));function v5(r,o){const l=Ac(r,o.getFullYear());return na(l)>=na(o)?l:Ac(r,o.getFullYear()+1)}function b5(r,o){let l=(o.getFullYear()-r.getFullYear())*12+o.getMonth()-r.getMonth();const s=h=>{const d=r.getFullYear(),m=r.getMonth()+h;return new Date(d,m,Math.min(r.getDate(),new Date(d,m+1,0).getDate()))};return na(s(l))>na(o)&&l--,{years:Math.floor(l/12),months:l%12,days:na(o)-na(s(l))}}const kn=(r,o)=>`${r.toLocaleString("en-IN")} ${o}${r===1?"":"s"}`,j5=r=>r===0?"today":r===1?"tomorrow":`in ${kn(r,"day")}`;function M5(r,o){const l=Oi(r.date),s=na(l)-na(o),h=v5(l,o),d=na(h)-na(o),m=Ac(l,h.getFullYear()-1),g=1-d/Math.max(1,na(h)-na(m));if(r.kind==="up"&&s<=0){const{years:T,months:C,days:L}=b5(l,o),G=[T&&kn(T,"year"),C&&kn(C,"month"),(L||!T&&!C)&&kn(L,"day")].filter(Boolean).join(", "),[D,V]=T?[T,"year"]:C?[C,"month"]:[L,"day"];return{value:String(D),unit:D===1?V:`${V}s`,line:G,note:`${kn(-s,"day")} in all. Next anniversary ${j5(d)}`,part:g}}const p=r.yearly?d:s,b=(r.yearly?h:l).toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});if(p===0)return{value:"Today",unit:"",line:b,note:"",part:1};const j=Math.floor(Math.abs(p)/7),M=Math.abs(p)%7;return{value:Math.abs(p).toLocaleString("en-IN"),unit:`${Math.abs(p)===1?"day":"days"} ${p>0?"left":"ago"}`,line:b,note:j?`${kn(j,"week")}${M?` and ${kn(M,"day")}`:""}`:"",part:r.yearly?g:null}}const S5=["🎂","💍","🎓","💼","🏠","✈️","👶","🕌","🛕","⭐"];function ff({today:r}){const{trackers:o}=un(),[l,s]=w.useState(null);return l?c.jsx(A5,{tracker:l==="new"?null:l,today:r,onClose:()=>s(null)},l==="new"?"new":l.id):c.jsxs("div",{className:"trackers",children:[o.length===0&&c.jsx("p",{className:"quiet",children:"Keep the dates that matter to you here: your age, an anniversary, or the days left until a trip."}),o.map(h=>{const d=M5(h,r);return c.jsxs("button",{type:"button",className:"tracker",onClick:()=>s(h),children:[c.jsxs("span",{className:"tracker-count",children:[c.jsx("b",{children:d.value}),c.jsx("small",{children:d.unit})]}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("strong",{children:[h.emoji," ",h.title]}),c.jsx("span",{children:d.line}),d.note&&c.jsx("small",{children:d.note}),d.part!==null&&c.jsx("i",{className:"tracker-bar","aria-hidden":!0,children:c.jsx("i",{style:{width:`${Math.round(d.part*100)}%`}})})]})]},h.id)}),c.jsx("button",{type:"button",className:"main-button w-full",onClick:()=>s("new"),children:"Add a tracker"})]})}function A5({tracker:r,today:o,onClose:l}){const{saveTracker:s,deleteTracker:h}=un(),[d,m]=w.useState(r?.title??""),[g,p]=w.useState(r?.date??he(o)),[y,b]=w.useState(r?.kind??"up"),[j,M]=w.useState(r?.yearly??!1),[T,C]=w.useState(r?.emoji??""),L=y==="up"&&g>he(o),G=D=>{D.preventDefault(),!(!d.trim()||!g||L)&&(s({id:r?.id,title:d.trim(),date:g,kind:y,yearly:y==="down"&&j,emoji:T||void 0}),l())};return c.jsxs("form",{className:"tracker-form",onSubmit:G,children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:r?"Change tracker":"New tracker"}),c.jsx("button",{type:"button",className:"round",onClick:l,"aria-label":"Close","data-back":!0,children:c.jsx(Ja,{name:"close",size:20})})]}),c.jsx(Qa,{options:["up","down"],value:y,onChange:b,labels:{up:"Time since",down:"Days until"}}),c.jsxs("label",{children:[c.jsx("span",{className:"form-label",children:"Name"}),c.jsx("input",{className:"field",value:d,onChange:D=>m(D.target.value),placeholder:y==="up"?"My age":"Trip to Goa",required:!0,maxLength:60})]}),c.jsxs("label",{children:[c.jsx("span",{className:"form-label",children:y==="up"?"Date it began":"Date"}),c.jsx("input",{className:"field",type:"date",value:g,onChange:D=>p(D.target.value),required:!0})]}),L&&c.jsx("p",{className:"form-hint",children:"That date has not come yet. Choose “Days until” to count down to it."}),y==="down"&&c.jsx(Un,{checked:j,onChange:M,label:"Comes round every year",description:"Starts again after each one"}),c.jsx("div",{className:"emoji-row",role:"group","aria-label":"Icon",children:S5.map(D=>c.jsx("button",{type:"button","aria-pressed":T===D,onClick:()=>C(T===D?"":D),children:D},D))}),c.jsxs("div",{className:"flex gap-2",children:[r&&c.jsx("button",{type:"button",className:"plain-button",onClick:()=>{window.confirm(`Delete “${r.title}”?`)&&(h(r.id),l())},children:"Delete"}),c.jsx("button",{type:"submit",className:"main-button flex-1",disabled:L,children:"Save"})]})]})}const x5=[[0,"March equinox","Day and night are about equal"],[90,"June solstice","Longest day in the north"],[180,"September equinox","Day and night are about equal"],[270,"December solstice","Shortest day in the north"]];function N5(r,o,l){const s=l.userLocation,h=yu(r,s),d=yu(o,s),m=[],g=(p,y,b,j)=>m.push({date:X7(p,s),name:y,family:"sky",regular:b,note:j??Oa(p,s)});for(const[p,y]of[[0,"sun"],[180,"moon"]])for(let b=Dt(h,p);b<d;b=Dt(b+20*864e5,p)){if(b<h)continue;g(b,y==="sun"?"New moon":"Full moon",!0);const j=F8(b,y,s);j&&g(j.at,`${y==="sun"?"Solar":"Lunar"} eclipse`,!1,j.seen?`${j.total?"Total":"Partial"}, visible from ${s.name}`:`Not visible from ${s.name}`)}for(const[p,y,b]of x5){const j=$8(h,p);j<d&&g(j,y,!1,`${b}, ${Oa(j,s)}`)}return m}function T5(r,o,l,s){const h=N5(r,o,s),d=s.enabledCalendars,m=["gregorian",...d.filter(g=>g!=="gregorian")];for(let g=r;na(g)<na(o);g=ga(g,1)){const p=Rn(g,l,s);for(const y of p.events)h.push({date:g,name:y.title,family:"yours",color:y.color,event:y,regular:y.recurring==="weekly",note:y.description});for(const y of wn(p,m,s))y.name==="New Year's Day"&&p.events.some(b=>b.title.startsWith("New Year"))||yc.has(y.name)&&p.panchang.repeated||h.push({date:g,name:y.name,family:y.calendar,regular:yc.has(y.name)});for(const y of p3(g,s.userLocation))h.push({date:g,name:y,family:"gregorian",regular:!0});d.includes("hijri")&&(Yi(p,"hijri",s)&&![1,9,10,12].includes(p.hijri.month)&&h.push({date:g,name:`${p.hijri.monthName} begins`,family:"hijri",regular:!0}),p.hijri.day===13&&p.hijri.month!==9&&p.hijri.month!==12&&h.push({date:g,name:"White days (13–15)",family:"hijri",regular:!0}))}return h.sort((g,p)=>na(g.date)-na(p.date)||Number(g.regular)-Number(p.regular))}const ic=12,k5={none:"Once",weekly:"Every week",monthly:"Every month",yearly:"Every year"},B7={all:"All",yours:"Yours",hijri:"Islamic",panchang:"Hindu",gregorian:"General",sky:"Moon"},C5={all:"all",yours:"star",hijri:"crescent",panchang:"lamp",gregorian:"month",sky:"moon"},rc=r=>r.color||(r.family==="yours"?"var(--gold-primary)":`var(--${r.family})`);function mf(r){const{settings:o}=ie();return c.jsx(D5,{...r},o.primaryCalendar)}function D5({today:r,onDay:o,onAdd:l,onEdit:s,onHolidays:h,phone:d=!1}){const{settings:m}=ie(),{events:g}=un(),p=m.primaryCalendar,{language:y}=m[`${p}Settings`],[b,j]=w.useState("main"),[M,T]=w.useState(2);w.useEffect(()=>{if(M>=ic)return;const Y=setTimeout(()=>T(M+1),30);return()=>clearTimeout(Y)},[M]);const C=w.useMemo(()=>{const Y=[wl(r,p,m)];for(;Y.length<ic;)Y.push(wl(ga(Y[Y.length-1].last,1),p,m));return Y},[r,p,m]),L=w.useCallback(Y=>T5(C[Y].first,ga(C[Y].last,1),g,m),[C,g,m]),G=Y=>{const ea=na(Y)-na(r);return ea<0?ea===-1?"Yesterday":`${-ea} days ago`:ea===0?"Today":ea===1?"Tomorrow":ea<60?`In ${ea} days`:`In ${Math.round(ea/30.4)} months`},D=Y=>kt(Y,En(y)),V=Y=>p==="gregorian"?c.jsxs(c.Fragment,{children:[c.jsx("b",{className:y,children:D(Y.getDate())}),Y.toLocaleDateString("en-US",{weekday:"short"})]}):c.jsxs(c.Fragment,{children:[c.jsx("b",{className:y,children:D(p==="hijri"?rt(Y,m).day:Bt(Y,m).tithi.number)}),Y.toLocaleDateString("en-US",{day:"numeric",month:"short"})]}),O=Y=>{if(Y.family===p)return p==="gregorian"?null:Y.date.toLocaleDateString("en-US",{weekday:"long"});if(Y.family==="hijri"){const Na=rt(Y.date,m);return`${Na.day} ${Na.monthName} ${Na.year}`}if(Y.family!=="panchang")return null;const ea=Bt(Y.date,m);return`${ea.masa.name} ${ea.tithi.paksha==="shukla"?"Shukla":"Krishna"} ${ea.tithi.name}`},W=["yours",...m.enabledCalendars.filter(Y=>Y!==p),...m.enabledCalendars.includes("gregorian")?[]:["gregorian"],"sky"],z=b==="all"||b==="main"||W.includes(b)?b:"main",E=["main","all",...W],$=Y=>z==="all"?Y.name!=="Purnima"&&Y.name!=="Amavasya":z==="main"?Y.family===p||Y.family==="yours"||p==="gregorian"&&Y.family==="sky"&&!Y.regular:Y.family===z,pa=w.useMemo(()=>Array.from({length:M},(Y,ea)=>ea).map(L),[M,L]).map((Y,ea)=>({span:C[ea],list:Y.filter($)})),ma=pa.flatMap(Y=>Y.list).find(Y=>!Y.regular&&na(Y.date)>=na(r));return c.jsxs("div",{className:"events",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("h2",{children:"Events"}),c.jsx("button",{type:"button",className:"main-button",onClick:l,children:"Add event"}),d&&c.jsx(Hi,{})]}),c.jsx("div",{className:"family-picker",role:"radiogroup","aria-label":"Show",style:{"--of":E.length,"--at":E.indexOf(z)},children:E.map(Y=>{const ea=Y==="main"?p:Y;return c.jsxs("button",{type:"button",role:"radio","aria-checked":z===Y,"aria-label":Y==="all"?"All events":ea==="sky"?"Moon and sky":B7[ea],className:ea,onClick:()=>j(Y),children:[c.jsx(Ja,{name:C5[ea],size:22}),c.jsx("span",{children:B7[ea]})]},Y)})}),ma&&c.jsxs("button",{type:"button",className:"next-up",style:{"--own":rc(ma)},onClick:()=>o(ma.date),children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("small",{children:"Next up"}),c.jsxs("strong",{children:[ma.event?.emoji," ",ma.name]}),c.jsx("span",{children:ma.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"})})]}),c.jsxs("span",{className:"next-moon",children:[c.jsx(K7,{date:ma.date,settings:m,size:60}),c.jsx("b",{children:G(ma.date)})]})]}),pa.map(({span:Y,list:ea})=>{const Na=ea.filter(ua=>!ua.regular),Aa=ea.filter(ua=>ua.regular);return ea.length?c.jsxs("section",{children:[c.jsx(B5,{span:Y,settings:m}),Na.length>0&&c.jsx("div",{className:"settings-list",children:Na.map(ua=>{const P=[ua.note,O(ua)].filter(Boolean).join(" · ");return c.jsxs("button",{type:"button",className:`occasion ${na(ua.date)<na(r)?"past":""}`,style:{"--own":rc(ua)},onClick:()=>o(ua.date),children:[c.jsx("span",{className:"date-block",children:V(ua.date)}),c.jsx(K7,{date:ua.date,settings:m,size:26}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("span",{children:[ua.event?.emoji," ",ua.name]}),P&&c.jsx("small",{children:P})]}),c.jsx("small",{className:"away",children:G(ua.date)})]},`${he(ua.date)}${ua.family}${ua.event?.id??ua.name}`)})}),Aa.length>0&&c.jsxs("div",{className:"lesser-days",children:[Na.length>0&&c.jsx("h4",{children:"Also this month"}),c.jsx("ul",{children:Aa.map(ua=>{const P=na(ua.date)-na(r);return c.jsx("li",{children:c.jsxs("button",{type:"button",className:P<0?"past":"",style:{"--own":rc(ua)},onClick:()=>o(ua.date),children:[c.jsx("b",{children:ua.date.toLocaleDateString("en-US",{day:"numeric",month:p==="gregorian"?void 0:"short"})}),c.jsxs("span",{children:[ua.name.replace("–","⁠–⁠"),P===0&&c.jsx("em",{children:"Today"})]})]})},`${he(ua.date)}${ua.event?.id??ua.name}`)})})]})]},Y.first.getTime()):null}),z==="yours"&&M>=ic&&!ma&&c.jsx("p",{className:"quiet p-1",children:"Nothing of yours in the next 12 months."}),c.jsxs("p",{className:"quiet px-1 mt-4",children:["Islamic dates are calculated for ",m.userLocation.name,"; your local announcement decides. Festival dates can differ by a day between regions."]}),c.jsxs("section",{children:[c.jsx("h3",{children:"My trackers"}),c.jsx("div",{className:"settings-card",children:c.jsx(ff,{today:r})})]}),c.jsxs("section",{children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h3",{children:"All your events"}),c.jsx("button",{type:"button",className:"add-event",onClick:h,children:"My holidays"})]}),g.length===0?c.jsx("p",{className:"quiet px-1",children:"You have not added any yet"}):c.jsx("div",{className:"settings-list",children:[...g].sort((Y,ea)=>Y.date.localeCompare(ea.date)).map(Y=>c.jsxs("button",{type:"button",onClick:()=>s(Y),children:[c.jsx("i",{className:"mark",style:{background:Y.color||"var(--gold-primary)"}}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("span",{children:[Y.emoji," ",Y.title]}),c.jsxs("small",{children:[Y.holiday&&"Holiday. ",k5[Y.recurring],", from ",Oi(Y.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})]})]}),c.jsx("small",{children:"Edit"})]},Y.id))})]})]})}const K7=w.memo(function({date:o,settings:l,size:s}){const h=Cu(o,l.userLocation);return c.jsx("span",{title:`${h.name}, ${h.illumination}% lit`,children:c.jsx(rn,{phase:h.phase,angle:h.angle,style:l.moonIconStyle,size:s,south:l.userLocation.latitude<0})})});function B5({span:r,settings:o}){const l=o.primaryCalendar,{language:s}=o[`${l}Settings`],h=Gi(r,l,s,"full",o),d=m=>m.toLocaleDateString("en-US",{day:"numeric",month:"short"});return c.jsxs("h3",{children:[c.jsx("b",{className:s,children:h.months})," ",c.jsx("span",{className:s,children:h.year}),l!=="gregorian"&&c.jsxs("small",{children:[d(r.first)," to ",d(r.last)]})]})}const gf=36e5,Ri=24*gf,uc=r=>Math.sin(r*Math.PI/180),K5=Array.from({length:46},(r,o)=>({x:(o*61.8+7)%100,y:(o*37.7+11)%83,r:o%7===0?2:o%3===0?1.5:1})),z5=()=>{const r=new Date;return r.getHours()+r.getMinutes()/60};function xc({date:r,settings:o,short:l=!1,children:s}){const h=l?60:108,d=o.userLocation,m=o.primaryCalendar,[g,p]=w.useState(null),y=w.useRef(null),{sun:b,moonUp:j,sunPath:M,moonPath:T,top:C}=w.useMemo(()=>{const A=Ec(r,d),q=Array.from({length:97},(Ga,wa)=>A.start+wa*Ri/96),Z=q.map(Ga=>uc(bu(Ga,d))),la=q.map(Ga=>uc(Dn(Ga,d))),sa=Math.max(.2,...Z,...la),fa=Ga=>Ga.map((wa,pe)=>`${pe?"L":"M"}${(pe/96*100).toFixed(2)} ${((1-wa/sa)*h).toFixed(1)}`).join("");return{sun:A,moonUp:Nu(A.start,d),sunPath:fa(Z),moonPath:fa(la),top:sa}},[r,d,h]),L=Rn(r,[],o),G=w.useMemo(()=>Rn(ga(r,1),[],o),[r,o]),D=w.useMemo(()=>Uc(b.start,b.start+Ri),[b]),V=b.sunset??b.start+Ri,O=g??z5(),W=b.start+O*gf,z=O/24*100,E=bu(W,d),$=Dn(W,d),I=A=>(1-uc(A)/C)*h,[pa,ma]=_3(E),Y=Math.min(1,Math.max(0,(-E-3)/11)),ea=ku(W),Na=A=>{const{language:q}=o[`${A}Settings`];if(A==="panchang"&&o.panchangAdjustment===0){const la=D.find(fa=>W>=fa.from&&W<fa.to)??D[0],sa=la.name===G.panchang.tithi.name&&la.paksha===G.panchang.tithi.paksha?G:L;return{number:kt(la.number,En(q)),month:`${Kn(la.paksha,q)} ${zn(sa,A,q)}`}}const Z=A==="hijri"&&W>=V?G:L;return{number:Ul(Z,A,q),month:`${A==="panchang"?`${Kn(Z.panchang.tithi.paksha,q)} `:""}${zn(Z,A,q)}`}},Aa=[m,...o.enabledCalendars.filter(A=>A!==m)],ua=o[`${m}Settings`].language,P=[...b.sunrise?[{ms:b.sunrise}]:[],...b.sunset?[o.enabledCalendars.includes("hijri")?{ms:b.sunset,calendar:"hijri",text:`${Ul(G,"hijri",o.hijriSettings.language)} ${zn(G,"hijri",o.hijriSettings.language)}`,language:o.hijriSettings.language}:{ms:b.sunset}]:[],...o.enabledCalendars.includes("panchang")&&o.panchangAdjustment===0?D.slice(1).filter(A=>A.from<b.start+Ri).map(A=>({ms:A.from,calendar:"panchang",language:o.panchangSettings.language,text:`${Kn(A.paksha,o.panchangSettings.language)} ${kt(A.number,En(o.panchangSettings.language))}`})):[]].sort((A,q)=>A.ms-q.ms),Q=21,aa=P.map(A=>Math.min(89,Math.max(11,(A.ms-b.start)/Ri*100)));for(let A=1;A<aa.length;A++)aa[A]=Math.max(aa[A],aa[A-1]+Q);for(let A=aa.length-1;A>=0;A--)aa[A]=Math.min(aa[A],89-Q*(aa.length-1-A));const oa=A=>{const q=y.current.getBoundingClientRect();p(Math.min(23.98,Math.max(0,(A.clientX-q.left)/q.width*24)))},xa=A=>{const q={ArrowLeft:-.25,ArrowRight:.25,PageDown:-1,PageUp:1}[A.key];q&&(A.preventDefault(),p(Math.min(23.98,Math.max(0,O+q))))},x=na(r)===na(new Date);return c.jsxs("div",{className:"sky",children:[c.jsxs("div",{className:"sky-air",style:{"--high":pa,"--low":ma},children:[c.jsx("div",{className:"sky-stars","aria-hidden":!0,style:{opacity:Y},children:K5.map((A,q)=>c.jsx("i",{style:{left:`${A.x}%`,top:`${A.y}%`,width:A.r,height:A.r}},q))}),s,c.jsxs("div",{className:"sky-date","aria-live":"polite",children:[c.jsx("span",{className:`sky-day ${ua}`,children:Na(m).number}),c.jsxs("div",{className:"sky-reads",children:[c.jsx("strong",{children:r.toLocaleDateString("en-US",{weekday:"long"})}),Aa.map((A,q)=>{const Z=Na(A),{language:la}=o[`${A}Settings`];return c.jsxs("span",{className:la,children:[q>0&&`${Z.number} `,Z.month,q===0&&` ${A==="gregorian"?r.getFullYear():""}`]},A)})]})]}),c.jsxs("div",{ref:y,className:"sky-arc",style:{height:h},role:"slider",tabIndex:0,"aria-label":"Time of day","aria-valuemin":0,"aria-valuemax":24,"aria-valuenow":Math.round(O*4)/4,"aria-valuetext":`${Oa(W,d)}, ${Ui[sf(E)].name}. ${Aa.map(A=>`${Fe[A]} ${Na(A).number} ${Na(A).month}`).join(", ")}`,onKeyDown:xa,onTouchStart:A=>A.stopPropagation(),onTouchEnd:A=>A.stopPropagation(),onPointerDown:A=>{A.currentTarget.setPointerCapture(A.pointerId),oa(A)},onPointerMove:A=>A.buttons>0&&oa(A),children:[c.jsxs("svg",{viewBox:`0 0 100 ${h}`,preserveAspectRatio:"none","aria-hidden":!0,children:[c.jsx("path",{d:T,className:"moon-path"}),c.jsx("path",{d:M})]}),c.jsx("i",{className:"sky-now",style:{left:`${z}%`}}),c.jsx("span",{className:"sky-moon",style:{left:`${z}%`,top:I($),opacity:.55+Y*.45},children:c.jsx(rn,{phase:ea.phase,angle:ea.angle,style:o.moonIconStyle==="emoji"?"emoji":"realistic",size:40,south:d.latitude<0})}),c.jsx("span",{className:"sky-sun",style:{left:`${z}%`,top:I(E),background:E<7?"#ffd08a":"#fff6da"}}),c.jsxs("b",{className:"sky-time",style:{left:`${Math.min(88,Math.max(12,z))}%`},children:[g===null&&x?"Now ":"",Oa(W,d)]})]})]}),c.jsx("div",{className:"sky-marks",children:P.map((A,q)=>c.jsxs("span",{className:A.calendar,style:{left:`${aa[q]}%`},children:[c.jsx("i",{className:A.ms===b.sunrise?"up":A.ms===b.sunset?"down":"turn"}),Oa(A.ms,d),A.text&&c.jsx("b",{className:A.language,children:A.text})]},A.ms))}),c.jsxs("p",{className:"sr-only",children:["Moonrise ",Oa(j.rise,d),", moonset ",Oa(j.set,d),"."]})]})}const z7=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],E7="(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?",E5=[[/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/,r=>[+r[1],+r[2],+r[3]]],[/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})\b/,r=>[r[3].length===2?2e3+ +r[3]:+r[3],+r[2],+r[1]]],[new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s,-]+${E7}(?:[\\s,-]+(\\d{4}))?`,"i"),r=>[r[3]?+r[3]:null,z7.indexOf(r[2].toLowerCase())+1,+r[1]]],[new RegExp(`\\b${E7}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:[\\s,-]+(\\d{4}))?`,"i"),r=>[r[3]?+r[3]:null,z7.indexOf(r[1].toLowerCase())+1,+r[2]]]],R5=/\(?\b(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?\b\.?\)?/gi;function w5(r,o){const l=[],s=[];for(const h of r.split(`
`)){const d=h.replace(/^\s*\d{1,3}(?:[.)]\s+|\t+)/,"").trim();if(!d)continue;const m=E5.map(([M,T])=>{const C=d.match(M);return C&&{text:C[0],date:T(C)}}).find(Boolean),g=m?d.replace(m.text," ").replace(R5," ").replace(/[\s,:;|–—-]+/g,M=>/[-–—]/.test(M)&&!/\s/.test(M)?M:" ").trim().replace(/^[-–—*•\s]+|[-–—\s]+$/g,""):"",[p,y,b]=m?m.date:[null,0,0],j=new Date(p??o,y-1,b);if(!g||j.getMonth()!==y-1||j.getDate()!==b){s.push(h.trim());continue}l.push({title:g,date:`${j.getFullYear()}-${String(y).padStart(2,"0")}-${String(b).padStart(2,"0")}`})}return{found:l,missed:s}}function U5(){const{events:r,addEvents:o,deleteEvent:l}=un(),s=new Date,[h,d]=w.useState(""),[m,g]=w.useState(he(s)),[p,y]=w.useState(!1),[b,j]=w.useState(""),[M,T]=w.useState(s.getMonth()>9?s.getFullYear()+1:s.getFullYear()),[C,L]=w.useState(""),G=r.filter(z=>z.holiday).sort((z,E)=>z.date.localeCompare(E.date)),{found:D,missed:V}=w5(b,M),O=z=>{const E=new Set(G.map(I=>`${I.date}|${I.title.toLowerCase()}`)),$=z.filter(I=>{const pa=`${I.date}|${I.title.toLowerCase()}`;return!E.has(pa)&&!!E.add(pa)});o($.map(I=>({...I,holiday:!0,color:"#d9545c",recurring:p?"yearly":"none",calendarType:"gregorian"}))),L(`${$.length} added${$.length<z.length?`, ${z.length-$.length} already there`:""}`)},W=z=>{z.preventDefault(),!(!h.trim()||!m)&&(O([{title:h.trim(),date:m}]),d(""))};return c.jsxs(c.Fragment,{children:[c.jsxs("form",{className:"settings-card holiday-form",onSubmit:W,children:[c.jsx("p",{className:"form-label",children:"Add one holiday"}),c.jsx("input",{className:"field",value:h,onChange:z=>d(z.target.value),placeholder:"Goa Liberation Day","aria-label":"Name of the holiday",maxLength:80}),c.jsx("input",{className:"field",type:"date",value:m,onChange:z=>g(z.target.value),"aria-label":"Date of the holiday"}),c.jsx(Un,{checked:p,onChange:y,label:"Same date every year",description:"Leave off for Eid, Diwali and others that move"}),c.jsx("button",{type:"submit",className:"main-button",disabled:!h.trim()||!m,children:"Add holiday"})]}),c.jsxs("div",{className:"settings-card holiday-form",children:[c.jsx("p",{className:"form-label",children:"Paste a whole list"}),c.jsx("p",{className:"form-hint",children:"One holiday to a line, with its date, such as “26 Jan Republic Day” or “19/12/2027 Goa Liberation Day”."}),c.jsx("textarea",{className:"field",rows:5,value:b,onChange:z=>{j(z.target.value),L("")},"aria-label":"List of holidays",placeholder:`26 Jan Republic Day
19 Dec Goa Liberation Day`}),c.jsxs("label",{className:"flex items-center gap-3",children:[c.jsx("span",{className:"form-hint flex-1",children:"Year, for lines that leave it out"}),c.jsx("input",{className:"field !w-24",type:"number",value:M,min:1900,max:2200,onChange:z=>T(Number(z.target.value))})]}),D.length>0&&c.jsx("ul",{className:"holiday-found",children:D.map((z,E)=>c.jsxs("li",{children:[c.jsx("b",{children:Oi(z.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})})," ",z.title]},E))}),V.length>0&&c.jsxs("p",{className:"form-hint",children:["No date and name found in: ",V.join("; ")]}),c.jsx("button",{type:"button",className:"main-button",disabled:!D.length,onClick:()=>{O(D),j("")},children:D.length?`Add ${D.length} holiday${D.length===1?"":"s"}`:"Add holidays"}),C&&c.jsx("p",{className:"form-hint",role:"status",children:C})]}),G.length>0&&c.jsx("div",{className:"settings-list",children:G.map(z=>c.jsxs("div",{className:"holiday-row",children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("b",{children:z.title}),c.jsxs("small",{children:[Oi(z.date).toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),z.recurring==="yearly"&&", every year"]})]}),c.jsx("button",{type:"button",className:"round","aria-label":`Remove ${z.title}`,onClick:()=>{window.confirm(`Remove ${z.title}?`)&&l(z.id)},children:c.jsx(Ja,{name:"close",size:18})})]},z.id))})]})}const sc={calendars:{title:"Calendars to show",icon:"calendars"},gregorian:{title:"Gregorian",icon:"month"},hijri:{title:"Hijri",icon:"month"},panchang:{title:"Panchang",icon:"month"},look:{title:"Appearance",icon:"look"},week:{title:"Week and weekday colours",icon:"week"},title:{title:"Month title",icon:"title"},picture:{title:"Picture above the month",icon:"picture"},place:{title:"Location",icon:"place"},holidays:{title:"My holidays",icon:"events"},save:{title:"Save as picture or PDF",icon:"save"}},P5="modulepreload",O5=function(r){return"/"+r},R7={},pf=function(o,l,s){let h=Promise.resolve();if(l&&l.length>0){let p=function(y){return Promise.all(y.map(b=>Promise.resolve(b).then(j=>({status:"fulfilled",value:j}),j=>({status:"rejected",reason:j}))))};document.getElementsByTagName("link");const m=document.querySelector("meta[property=csp-nonce]"),g=m?.nonce||m?.getAttribute("nonce");h=p(l.map(y=>{if(y=O5(y),y in R7)return;R7[y]=!0;const b=y.endsWith(".css"),j=b?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${j}`))return;const M=document.createElement("link");if(M.rel=b?"stylesheet":P5,b||(M.as="script"),M.crossOrigin="",M.href=y,g&&M.setAttribute("nonce",g),document.head.appendChild(M),b)return new Promise((T,C)=>{M.addEventListener("load",T),M.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${y}`)))})}))}function d(m){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=m,window.dispatchEvent(g),!g.defaultPrevented)throw m}return h.then(m=>{for(const g of m||[])g.status==="rejected"&&d(g.reason);return o().catch(d)})};function G5(){return typeof window<"u"&&!!window.AndroidBridge}const yf=r=>window.AndroidBridge?.setStatusIcons?.(r);function H5(r){const o=r.indexOf(",");return o===-1?r:r.slice(o+1)}function w7(r,o,l){if(G5())return window.AndroidBridge.saveFile(r,o,H5(l));const s=document.createElement("a");return s.href=l,s.download=r,document.body.appendChild(s),s.click(),s.remove(),"your downloads folder"}const L5="calendar-export-root",_5=()=>`celestial-calendar-${document.querySelector("[data-export-name]")?.dataset.exportName??"month"}`;async function Y5(r){const o=document.getElementById(L5);if(!o)throw new Error("Calendar not found");const l=document.documentElement,s=l.getAttribute("data-theme")??"dark";l.setAttribute("data-theme",r);try{await new Promise(d=>requestAnimationFrame(()=>requestAnimationFrame(d))),await document.fonts?.ready;const{default:h}=await pf(async()=>{const{default:d}=await import("./html2canvas-pro.esm-DK5AoSyl.js");return{default:d}},[]);return await h(o,{scale:2,backgroundColor:r==="dark"?"#22262e":"#e3e7ee",useCORS:!1,logging:!1,windowWidth:o.scrollWidth,windowHeight:o.scrollHeight,onclone:d=>{const m=d.createElement("style");m.textContent="*, *::before, *::after { animation: none !important; transition: none !important; } .other-word { text-overflow: clip !important; } .today-button, .nav-button, .calendars-button { visibility: hidden; } .export-title { display: block !important; } .puck { display: none !important; } .track-week { height: calc(var(--row) + var(--caps) * 17px) !important; padding-top: calc(var(--caps) * 17px) !important; opacity: 1 !important; overflow: visible !important; } .track-days.week .phone-other small, .track-days.week .month-lines { display: none; }",d.head.append(m)}})}finally{l.setAttribute("data-theme",s)}}function J5(r,o){const l=r.width/2*.75,s=r.height/2*.75,h=new o({orientation:l>=s?"landscape":"portrait",unit:"pt",format:[l,s],compress:!0});return h.addImage(r.toDataURL("image/png"),"PNG",0,0,l,s),h.output("datauristring")}function q5(){const{settings:r}=ie(),[o,l]=w.useState(r.theme),[s,h]=w.useState("png"),[d,m]=w.useState(!1),[g,p]=w.useState([]),y=async()=>{m(!0),p([]);const b=[];try{const j=await Y5(o),M=_5();for(const T of s==="both"?["png","pdf"]:[s]){const C=`${M}.${T}`;try{const L=T==="png"?w7(C,"image/png",j.toDataURL("image/png")):w7(C,"application/pdf",J5(j,(await pf(async()=>{const{jsPDF:G}=await import("./jspdf.es.min-CwV_Kg4l.js").then(D=>D.j);return{jsPDF:G}},[])).jsPDF));b.push({success:!0,message:`${C} saved to ${L}`})}catch(L){b.push({success:!1,message:`${C} was not saved: ${L.message}`})}}}catch(j){b.push({success:!1,message:`Nothing was saved: ${j.message}`})}p(b),m(!1)};return c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-hint",children:"Saves the month that is open in the calendar, just as it looks there. To save another month, open it first."}),c.jsx(Pa,{label:"Save as",children:c.jsx(Qa,{options:["png","pdf","both"],value:s,onChange:h,labels:{png:"Picture",pdf:"PDF",both:"Both"}})}),c.jsx(Pa,{label:"Colours",children:c.jsx(Qa,{options:["light","dark"],value:o,onChange:l,labels:{light:"Light",dark:"Dark"}})}),c.jsx("button",{type:"button",className:"main-button w-full",onClick:y,disabled:d,children:d?"Saving…":"Save this month"}),c.jsx("div",{role:"status",children:g.map(b=>c.jsx("p",{className:`save-result ${b.success?"":"failed"}`,children:b.message},b.message))})]})}const Nc=["light","normal","semibold","bold"],Tc={light:"Light",normal:"Regular",semibold:"Semi-bold",bold:"Bold"},pu={english:"English",arabic:"العربية",urdu:"اردو",hindi:"हिन्दी"},V5={gregorian:["english","urdu","hindi"],hijri:["english","arabic","urdu"],panchang:["english","hindi"]},U7={gregorian:"Changes at midnight",hijri:"Changes at sunset, months by the moon",panchang:"Changes with the lunar day"},Z5=["full","short","short-year","month-only","numeric"],X5={gregorian:{full:"January 2026",short:"Jan 2026","short-year":"Jan 26","month-only":"January",numeric:"01 2026"},hijri:{full:"Muharram 1448",short:"Muharram 1448","short-year":"Muharram 48","month-only":"Muharram",numeric:"01 1448"},panchang:{full:"Pausha 2083",short:"Pausha 2083","short-year":"Pausha 83","month-only":"Pausha",numeric:"10 2083"}},Q5=r=>r>0?`+${r}`:String(r);function vf({page:r,onPage:o,phone:l=!1}){const{settings:s,updateSettings:h,resetSettings:d}=ie();if(r)return c.jsxs("div",{className:"settings",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("button",{type:"button",className:"round",onClick:()=>o(null),"aria-label":"Back to settings",children:c.jsx(Ja,{name:"back"})}),c.jsx("h2",{children:sc[r].title}),l&&c.jsx(Hi,{})]}),c.jsx(W5,{page:r,phone:l})]});const m=s.enabledCalendars.filter(y=>y!==s.primaryCalendar).map(y=>Fe[y]),g={calendars:`${Fe[s.primaryCalendar]}${m.length?` with ${m.join(" and ")}`:" only"}`,gregorian:pu[s.gregorianSettings.language],hijri:`${pu[s.hijriSettings.language]}, ${s.hijriRule==="local"?"local moon":"Umm al-Qura"}${s.hijriAdjustment?`, ${Q5(s.hijriAdjustment)} days`:""}`,panchang:`${pu[s.panchangSettings.language]}, ${s.monthSystem==="amanta"?"Amanta":"Purnimanta"}`,look:`${s.cellShape==="square"?"Square":"Tall"} days`,week:`Starts on ${{0:"Sunday",1:"Monday",6:"Saturday"}[s.firstDayOfWeek]}`,place:s.userLocation.name},p=[{name:"Calendars",pages:["calendars","gregorian","hijri","panchang"]},{name:"Look",pages:l?["look","week"]:["look","week","title","picture"]},{name:"Place and days",pages:["place","holidays"]},{name:"Share",pages:["save"]}];return c.jsxs("div",{className:"settings",children:[l&&c.jsxs("div",{className:"page-head",children:[c.jsx("h2",{children:"Settings"}),c.jsx(Hi,{})]}),c.jsx(Qa,{options:["light","dark"],value:s.theme,onChange:y=>h({theme:y}),labels:{light:"Light",dark:"Dark"}}),p.map(y=>c.jsxs("section",{children:[c.jsx("h3",{children:y.name}),c.jsx("div",{className:"settings-list",children:y.pages.map(b=>c.jsxs("button",{type:"button",onClick:()=>o(b),children:[c.jsx(Ja,{name:sc[b].icon,size:20}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{children:sc[b].title}),g[b]&&c.jsx("small",{children:g[b]})]}),c.jsx(Ja,{name:"next",size:16})]},b))})]},y.name)),c.jsx("button",{type:"button",className:"reset",onClick:()=>{window.confirm("Put every setting back to how it came? Your events stay.")&&d()},children:"Reset all settings"})]})}function W5({page:r,phone:o}){const{settings:l,updateSettings:s,updateWeekdayColors:h,updateWeekdayHeader:d,updateHeaderTypography:m}=ie();switch(r){case"calendars":return c.jsx(bf,{});case"gregorian":case"hijri":case"panchang":return c.jsx($5,{calendar:r,phone:o});case"place":return c.jsx(F5,{});case"holidays":return c.jsx(U5,{});case"picture":return c.jsx(I5,{});case"save":return c.jsx(q5,{});case"look":return c.jsxs("div",{className:"settings-card",children:[c.jsx(Pa,{label:"Theme",children:c.jsx(Qa,{options:["light","dark"],value:l.theme,onChange:g=>s({theme:g}),labels:{light:"Light",dark:"Dark"}})}),c.jsx(Pa,{label:"Shape of each day",hint:o?"Square leaves room below for the day you tap. Tall fills the screen with the month.":void 0,children:c.jsx(Qa,{options:["tall","square"],value:l.cellShape,onChange:g=>s({cellShape:g}),labels:{tall:"Tall",square:"Square"}})}),!o&&c.jsx(Pa,{label:"Weeks run",children:c.jsx(Qa,{options:["horizontal","vertical"],value:l.layout,onChange:g=>s({layout:g}),labels:{horizontal:"Across",vertical:"Down"}})}),c.jsx(Pa,{label:"Moon",children:c.jsx(Qa,{options:["realistic","bw","emoji"],value:l.moonIconStyle,onChange:g=>s({moonIconStyle:g}),labels:{realistic:"Realistic",bw:"Outline",emoji:"Emoji"}})}),!o&&c.jsx(Un,{checked:l.showSunTimes,onChange:g=>s({showSunTimes:g}),label:"Sunrise and sunset in each day"})]});case"week":return c.jsxs("div",{className:"settings-card",children:[c.jsx(Pa,{label:"Week starts on",children:c.jsx(Qa,{options:["0","1","6"],value:String(l.firstDayOfWeek),onChange:g=>s({firstDayOfWeek:Number(g)}),labels:{0:"Sunday",1:"Monday",6:"Saturday"}})}),c.jsxs(Pa,{label:"Colours",hint:"For the date numbers in that column. Holidays of your own stay red. Strong colours are softened to suit the theme.",children:[c.jsx(wi,{label:"Every day",value:l.weekdayColors.default,onChange:g=>h({default:g})}),c.jsx(wi,{label:"Friday",value:l.weekdayColors.friday,onChange:g=>h({friday:g})}),c.jsx(wi,{label:"Saturday",value:l.weekdayColors.saturday,onChange:g=>h({saturday:g})}),c.jsx(wi,{label:"Sunday",value:l.weekdayColors.sunday,onChange:g=>h({sunday:g})})]}),!o&&c.jsxs(c.Fragment,{children:[c.jsx(Pa,{label:"Colour how",children:c.jsx(Qa,{options:["text","grid"],value:l.weekdayColorMode,onChange:g=>s({weekdayColorMode:g}),labels:{text:"The numbers",grid:"The background"}})}),c.jsx(Pa,{label:"Weekday names",children:c.jsx(Qa,{options:["short-cap","short-upper","full-cap","full-upper"],value:l.weekdayHeader.format,onChange:g=>d({format:g}),labels:{"short-cap":"Sun","short-upper":"SUN","full-cap":"Sunday","full-upper":"SUNDAY"}})}),c.jsx(Pa,{label:"Size of the names",children:c.jsx(Mc,{label:"Size of the weekday names",value:l.weekdayHeader.fontSize,onChange:g=>d({fontSize:g}),min:10,max:72})}),c.jsx(Pa,{label:"Weight of the names",children:c.jsx(Qa,{options:Nc,value:l.weekdayHeader.fontWeight,onChange:g=>d({fontWeight:g}),labels:Tc})})]})]});case"title":return c.jsxs("div",{className:"settings-card",children:[c.jsx(Pa,{label:"Size",children:c.jsx(Mc,{label:"Size of the month title",value:l.headerTypography.fontSize,onChange:g=>m({fontSize:g}),min:14,max:48})}),c.jsx(Pa,{label:"Weight",children:c.jsx(Qa,{options:Nc,value:l.headerTypography.fontWeight,onChange:g=>m({fontWeight:g}),labels:Tc})})]})}}function bf(){const{settings:r,updateSettings:o,setMain:l,setBeside:s}=ie(),h=r.primaryCalendar;return c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"settings-card",children:c.jsx(Pa,{label:"Main calendar",hint:"Its months make the grid, and its dates are the large ones",children:c.jsx("div",{className:"calendar-choices",role:"radiogroup","aria-label":"Main calendar",children:zl.map(d=>c.jsxs("button",{type:"button",role:"radio","aria-checked":d===h,className:d,onClick:()=>l(d),children:[c.jsx("span",{children:Fe[d]}),c.jsx("small",{children:U7[d]})]},d))})})}),c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-label",children:"Shown alongside"}),c.jsx("p",{className:"form-hint",children:"Turn on one, both or neither"}),zl.filter(d=>d!==h).map(d=>c.jsx(Un,{checked:r.enabledCalendars.includes(d),onChange:m=>s(d,m),label:c.jsx("span",{className:`dot ${d}`,children:Fe[d]}),description:U7[d]},d))]}),c.jsx("div",{className:"settings-card",children:c.jsx(Un,{checked:r.englishOnly,onChange:d=>o({englishOnly:d}),label:"Everything in English",description:"Month names and numbers in English letters and 0 to 9, for every calendar"})})]})}function $5({calendar:r,phone:o}){const{settings:l,updateSettings:s,updateCalendarSettings:h}=ie(),d=l[`${r}Settings`];return c.jsxs("div",{className:"settings-card",children:[l.englishOnly?c.jsx(Pa,{label:"Language",hint:"“Everything in English” is on. Turn it off under Calendars to show to pick another.",children:c.jsx("span",{})}):c.jsx(Pa,{label:"Language",children:c.jsx(Qa,{options:V5[r],value:d.language,onChange:m=>h(r,{language:m}),labels:pu})}),r==="hijri"&&c.jsxs(c.Fragment,{children:[c.jsx(Pa,{label:"A month begins",hint:l.hijriRule==="local"?`When the new moon can be seen by eye from ${l.userLocation.name}`:"By the printed Saudi calendar",children:c.jsx(Qa,{options:["local","umalqura"],value:l.hijriRule,onChange:m=>s({hijriRule:m}),labels:{local:"Local moon",umalqura:"Umm al-Qura"}})}),c.jsx(Pa,{label:"Move the dates",hint:"In days, if your area announced a different one",children:c.jsx(Qa,{options:["-3","-2","-1","0","1","2","3"],value:String(l.hijriAdjustment),onChange:m=>s({hijriAdjustment:Number(m)}),labels:{"-3":"-3","-2":"-2","-1":"-1",0:"0",1:"+1",2:"+2",3:"+3"}})})]}),r==="panchang"&&c.jsxs(c.Fragment,{children:[c.jsx(Pa,{label:"A month ends at",hint:l.monthSystem==="purnimanta"?"Purnimanta, used in the north":"Amanta, used in the south and west",children:c.jsx(Qa,{options:["purnimanta","amanta"],value:l.monthSystem,onChange:m=>s({monthSystem:m}),labels:{purnimanta:"Full moon",amanta:"New moon"}})}),c.jsx(Pa,{label:"Move the lunar day",hint:"If your printed panchang differs",children:c.jsx(Qa,{options:["-2","-1","0","1","2"],value:String(l.panchangAdjustment),onChange:m=>s({panchangAdjustment:Number(m)}),labels:{"-2":"-2","-1":"-1",0:"0",1:"+1",2:"+2"}})})]}),c.jsx(Pa,{label:"Month title",children:c.jsx(A3,{label:"Month title",value:d.headerFormat,onChange:m=>h(r,{headerFormat:m}),options:Z5,labels:X5[r]})}),!o&&c.jsxs(c.Fragment,{children:[c.jsx(Pa,{label:"Size of the dates",hint:"When this is the main calendar",children:c.jsx(Mc,{label:"Size of the dates",value:d.fontSize,onChange:m=>h(r,{fontSize:m}),min:16,max:64})}),c.jsx(Pa,{label:"Weight",children:c.jsx(Qa,{options:Nc,value:d.fontWeight,onChange:m=>h(r,{fontWeight:m}),labels:Tc})})]}),c.jsx(Pa,{label:"Colour",children:c.jsx(wi,{label:"Dates",value:d.textColor,onChange:m=>h(r,{textColor:m})})})]})}function F5(){const{settings:r,updateLocation:o}=ie(),[l,s]=w.useState(""),h=l.trim().length>=2?[r8(l)??[],i8(l)].flat():[],{name:d,latitude:m,longitude:g}=r.userLocation;return c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-label",children:d}),c.jsxs("p",{className:"form-hint",children:[s8(m,g),". Sun, moon, Hijri and Panchang are all worked out for here."]}),c.jsx("input",{className:"field mt-3",type:"search",value:l,onChange:p=>s(p.target.value),placeholder:"Find your city or town","aria-label":"Find your city or town"}),l.trim().length>=2&&h.length===0&&c.jsx("p",{className:"form-hint mt-3",children:"No place by that name. Try the nearest town, or type its latitude and longitude, such as 15.49, 73.83."}),h.length>0&&c.jsx("div",{className:"settings-list mt-3",children:h.map(p=>c.jsxs("button",{type:"button",onClick:()=>{o({name:p.name,latitude:p.latitude,longitude:p.longitude,timezone:p.timezone,timezoneOffset:p.timezoneOffset}),s("")},children:[c.jsx("span",{className:"flex-1",children:p.name}),c.jsx("small",{children:p.country})]},p.id))}),d!==Kl.name&&!l&&c.jsx("button",{type:"button",className:"plain-button !px-0",onClick:()=>o(Kl),children:"Back to New Delhi"}),c.jsx("p",{className:"form-hint mt-3",children:"2,500 Indian towns and the main cities of every country, all kept in the app. Indian places from GeoNames, CC BY 4.0."})]})}function I5(){const{settings:{pictureHeader:r},updatePictureHeader:o}=ie(),l=w.useRef(null),[s,h]=w.useState(""),d=m=>{const g=m.target.files?.[0];if(m.target.value="",!g)return;const p=new FileReader;p.onloadend=()=>h(p.result),p.readAsDataURL(g)};return c.jsxs("div",{className:"settings-card",children:[c.jsx(Un,{checked:r.enabled,onChange:m=>o({enabled:m}),label:"Show a picture"}),r.enabled&&c.jsxs(c.Fragment,{children:[c.jsxs(Pa,{label:"Picture",children:[c.jsxs("div",{className:"flex gap-2",children:[c.jsx("button",{type:"button",className:"main-button",onClick:()=>l.current?.click(),children:r.imageData?"Change":"Choose"}),r.imageData&&c.jsx("button",{type:"button",className:"plain-button",onClick:()=>o({imageData:"",enabled:!1}),children:"Remove"})]}),c.jsx("input",{ref:l,type:"file",accept:"image/*",onChange:d,className:"hidden"})]}),c.jsx(Pa,{label:"Height",children:c.jsx(Qa,{options:["small","medium","large","xlarge"],value:r.height,onChange:m=>o({height:m}),labels:{small:"Small",medium:"Medium",large:"Large",xlarge:"Extra large"}})})]}),c.jsx(hf,{isOpen:s!=="",imageSource:s,aspectRatio:16/9,onCancel:()=>h(""),onComplete:m=>{o({imageData:m,enabled:!0}),h("")}})]})}function a6(){const{settings:r,setMain:o,setBeside:l}=ie();return c.jsx("div",{className:"calendar-switch no-print",role:"group","aria-label":"Calendars",children:zl.map(s=>{const h=s===r.primaryCalendar,d=r.enabledCalendars.includes(s),m=Fe[s];return c.jsxs("div",{className:`${s} ${h?"main":d?"on":""}`,children:[c.jsxs("button",{type:"button","aria-pressed":h,"aria-label":h?`${m} is the main calendar`:`Make ${m} the main calendar`,onClick:()=>o(s),children:[c.jsx("b",{children:m}),c.jsx("small",{children:h?"Main":d?"Alongside":"Hidden"})]}),!h&&c.jsx("button",{type:"button",role:"checkbox","aria-checked":d,"aria-label":`Show ${m} alongside`,onClick:()=>l(s,!d),children:c.jsx("i",{children:d&&c.jsx(Ja,{name:"tick",size:14})})})]},s)})})}const e6=new Set(["new","first-quarter","full","last-quarter"]);function t6({today:r,date:o,days:l,calendars:s,onOpen:h,onPick:d,onAdd:m,onEdit:g}){const{settings:p,updateSettings:y}=ie(),{events:b}=un(),j=p.userLocation,M=w.useMemo(()=>Rn(o,b,p),[o,b,p]),{sun:T,moon:C,moonTimes:L}=w.useMemo(()=>{const E=Ec(o,j);return{sun:E,moonTimes:Nu(E.start,j),moon:ku(E.sunset??E.start+18*36e5)}},[o,j]),{hijri:G,panchang:D}=M,V=s.includes("hijri")?Oc(M,p):null,O=wn(M,s,p),W=w.useMemo(()=>l.filter(E=>E.isCurrentMonth&&he(E.date)!==he(o)).flatMap(E=>[...wn(E,[p.primaryCalendar],p).map($=>({date:E.date,name:$.name,mark:$.calendar,color:void 0})),...E.events.map($=>({date:E.date,name:$.title,mark:"event",color:$.color||"var(--gold-primary)"}))]),[l,o,p]),z=w.useMemo(()=>l.filter(E=>E.isCurrentMonth).map(E=>({date:E.date,moon:Cu(E.date,j)})).filter(E=>e6.has(E.moon.phase)),[l,j]);return c.jsxs("section",{className:"glance","aria-label":"Chosen day",children:[c.jsx(Qa,{options:["day","trackers"],value:p.glance,onChange:E=>y({glance:E}),labels:{day:"Day",trackers:"My trackers"}}),p.glance==="trackers"?c.jsx(ff,{today:r}):c.jsxs(c.Fragment,{children:[c.jsxs("button",{className:"glance-day",onClick:h,children:[c.jsx(rn,{phase:C.phase,angle:C.angle,style:p.moonIconStyle,size:44,south:j.latitude<0}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("strong",{children:[o.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"short"}),M.isToday&&c.jsx("span",{className:"today-pill",children:"Today"})]}),s.includes("hijri")&&c.jsxs("span",{className:"also hijri",children:[G.day," ",G.monthName," ",G.year]}),s.includes("panchang")&&c.jsxs("span",{className:"also panchang",children:[D.masa.isAdhik&&"Adhik ",D.masa.name," ",D.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",D.tithi.name]}),c.jsxs("small",{children:[C.name,", ",C.illumination,"% lit"]})]}),c.jsxs("span",{className:"glance-more",children:["Full day ",c.jsx(Ja,{name:"next",size:16})]})]}),c.jsx(uf,{sun:T,moon:C,moonTimes:L,settings:p}),V&&c.jsx("p",{className:`sighting ${V.band}`,children:Mu[V.band].long}),c.jsxs("div",{className:"glance-list",children:[O.map(E=>c.jsx("span",{className:`key-day big ${E.calendar}`,children:E.name},E.name)),M.events.map(E=>c.jsxs("button",{onClick:()=>g(E),className:`glance-event ${E.holiday?"holiday":""}`,style:{"--own":E.color||"var(--gold-primary)"},children:[E.emoji," ",E.title]},E.id)),c.jsxs("button",{onClick:m,className:"add-event big",children:[c.jsx(Ja,{name:"add",size:20}),"Add event on ",o.toLocaleDateString("en-US",{day:"numeric",month:"short"})]})]}),c.jsx("div",{className:"glance-moons",children:z.map(E=>c.jsxs("button",{onClick:()=>d(E.date),children:[c.jsx(rn,{phase:E.moon.phase,angle:E.moon.angle,style:p.moonIconStyle,size:26,south:j.latitude<0}),c.jsx("span",{children:E.moon.name}),c.jsx("small",{children:E.date.toLocaleDateString("en-US",{day:"numeric",month:"short"})})]},he(E.date)))}),W.length>0&&c.jsxs("div",{className:"glance-ahead",children:[c.jsx("h4",{children:"Also this month"}),W.map(E=>c.jsxs("button",{onClick:()=>d(E.date),children:[c.jsx("i",{className:E.mark,style:{background:E.color}}),c.jsx("span",{className:"flex-1 truncate",children:E.name}),c.jsx("small",{children:E.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"})})]},`${he(E.date)}-${E.name}`))]}),s.length>1&&c.jsx("div",{className:"glance-line",children:c.jsx(rf,{day:M,settings:p,basis:p,calendars:s})})]})]})}const P7={month:"Month",day:"Day",events:"Events",settings:"Settings"};function n6(){const{settings:r,updateSettings:o}=ie(),l=lf(),{days:s,basis:h,first:d,last:m,go:g,jump:p,hasToday:y,today:b}=l,[j,M]=w.useState("month"),[T,C]=w.useState(null),[L,G]=w.useState(b),[D,V]=w.useState(!1),[O,W]=w.useState(!1),[z,E]=w.useState(0),[$,I]=w.useState(null),pa=r.primaryCalendar,ma=r[`${pa}Settings`],Y=r.enabledCalendars.filter(X=>X!==pa),ea=Gi({first:d,last:m},pa,ma.language,ma.headerFormat,h),Na=s.filter(X=>X.isCurrentMonth),Aa=Na.find(X=>na(X.date)===na(L))??Na.find(X=>X.isToday)??Na[0],ua=s.indexOf(Aa),P=Math.floor(ua/7),Q=ua%7,aa=Array.from({length:s.length/7},(X,ya)=>s.slice(ya*7,ya*7+7)),oa=r.monthView==="week",xa=aa.map(X=>Y.flatMap(ya=>X.flatMap((Ka,st)=>Yi(Ka,ya,r)?[{calendar:ya,column:st,name:zn(Ka,ya,r[`${ya}Settings`].language)}]:[]))),x=xa.map(X=>X.length>1&&Math.abs(X[0].column-X[1].column)<3?2:Math.min(1,X.length)),A=x.slice(0,P+1).reduce((X,ya)=>X+ya,0),q=!oa&&r.cellShape==="tall",Z=w.useCallback(X=>{G(X),(na(X)<na(d)||na(X)>na(m))&&p(X)},[d,m,p]),la=X=>{Z(X),M("day")},sa=()=>{Z(new Date),E(X=>X+1)},fa=X=>oa?Z(ga(Aa.date,7*X)):g(X),Ga=w.useRef(0);w.useEffect(()=>{Ga.current=na(Aa.date)},[Aa]);const wa=w.useCallback(X=>{q||na(X)===Ga.current?(Z(X),M("day")):Z(X)},[Z,q]),pe=[...Aa.events.map(X=>({name:`${X.emoji?`${X.emoji} `:""}${X.title}`,color:X.holiday?"var(--holiday)":X.color||"var(--gold-primary)"})),...wn(Aa,[pa,...Y],r).map(X=>({name:X.name,color:`var(--${X.calendar})`}))],Ie=w.useRef(null),Gn=X=>({onTouchStart:ya=>{Ie.current={x:ya.touches[0].clientX,y:ya.touches[0].clientY}},onTouchEnd:ya=>{if(!Ie.current)return;const Ka=ya.changedTouches[0].clientX-Ie.current.x,st=ya.changedTouches[0].clientY-Ie.current.y;Ie.current=null,Math.abs(Ka)>56&&Math.abs(Ka)>Math.abs(st)*1.8&&X(Ka<0?1:-1)}});w.useEffect(()=>{const X=window;return X.__closeTopLayer=()=>{const ya=document.querySelector("[data-back]");if($)I(null);else if(D)V(!1);else if(O)W(!1);else if(ya)ya.click();else if(j==="settings"&&T)C(null);else if(j!=="month")M("month");else return!1;return!0},()=>{delete X.__closeTopLayer}},[$,D,O,T,j]);const[Hn,ut]=w.useState(!1),Ln=w.useRef(null),sn=w.useCallback(X=>{if(!X)return;const ya=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--status-bar"))||0,Ka=X.querySelector(".sky-air");ut(X.scrollTop>(Ka?Ka.clientHeight-ya:4))},[]);w.useEffect(()=>{const X=requestAnimationFrame(()=>sn(Ln.current?.querySelector(j==="month"?".month-page":".phone-page")));return()=>cancelAnimationFrame(X)},[sn,j,T]),w.useEffect(()=>yf(r.theme==="light"&&(Hn||j!=="month"&&j!=="day")),[j,r.theme,Hn]);const Ku=na(L)===na(b);return c.jsxs("div",{className:"phone-app",children:[c.jsxs("div",{ref:Ln,className:"phone-stage",onScrollCapture:X=>{const ya=X.target;ya.matches(".month-page, .phone-page")&&sn(ya)},children:[c.jsx("div",{className:`under-clock ${Hn?"on":""}`,"aria-hidden":"true"}),c.jsxs("div",{className:`month-page ${q?"roomy":""}`,inert:j!=="month",children:[c.jsxs("header",{children:[c.jsx(xc,{date:Aa.date,settings:r,short:q,children:c.jsxs("div",{className:"sky-bar",children:[c.jsx("div",{className:`view-switch ${oa?"":"second"}`,role:"radiogroup","aria-label":"Show",children:["week","month"].map(X=>c.jsx("button",{type:"button",role:"radio","aria-checked":r.monthView===X,onClick:()=>{G(Aa.date),o({monthView:X})},children:X==="week"?"Week":"Month"},X))}),c.jsx("button",{type:"button",onClick:sa,className:`today-button ${y?"here":""}`,children:"Today"}),c.jsx(Hi,{}),c.jsx("button",{type:"button",className:"round",onClick:()=>W(!0),"aria-label":"Choose calendars",children:c.jsx(Ja,{name:"calendars",size:20})})]})},z),c.jsx(a6,{}),c.jsxs("div",{className:"month-line",children:[c.jsx("button",{type:"button",onClick:()=>fa(-1),"aria-label":oa?"Previous week":"Previous month",children:c.jsx(Ja,{name:"back",size:20})}),c.jsxs("button",{type:"button",onClick:()=>V(!0),className:ma.language,"aria-label":`${ea.months} ${ea.year}, choose a month`,children:[ea.months," ",ea.year]}),c.jsx("button",{type:"button",onClick:()=>fa(1),"aria-label":oa?"Next week":"Next month",children:c.jsx(Ja,{name:"next",size:20})})]}),Y.length>0&&c.jsx("p",{className:"month-spans",children:Y.map(X=>{const ya=r[`${X}Settings`],Ka=Gi({first:d,last:m},X,ya.language,ya.headerFormat,h);return c.jsxs("span",{className:`${X} ${ya.language}`,children:[Ka.months," ",Ka.year]},X)})})]}),c.jsxs("main",{className:"track",id:"calendar-export-root","data-export-name":he(d).slice(0,7),style:{"--rows":aa.length,"--least":`${46+21*Y.length}px`},...Gn(fa),children:[c.jsxs("h2",{className:`export-title ${ma.language}`,children:[ea.months," ",ea.year]}),c.jsx("div",{className:"track-names",children:tf(r.firstDayOfWeek).map(X=>c.jsx("span",{children:L7.english.short[X]},X))}),c.jsxs("div",{className:`track-days ${oa?"week":r.cellShape}`,children:[c.jsx("i",{className:"puck","aria-hidden":!0,style:{transform:`translate(${Q*100}%, calc(${oa?0:P*100}% + ${(oa?x[P]:A)*17}px))`}}),c.jsxs("div",{className:`track-weeks ${l.direction>0?"from-right":"from-left"}`,children:[c.jsx(I7,{days:s,others:Y,basis:h,firsts:l6}),aa.map((X,ya)=>c.jsxs("div",{style:{"--caps":x[ya]},className:`track-week ${oa&&ya!==P?"folded":""}`,inert:oa&&ya!==P,children:[xa[ya].map((Ka,st)=>c.jsx("span",{className:`opening ${Ka.calendar} ${r[`${Ka.calendar}Settings`].language} ${Ka.column>3?"left":""}`,style:{"--at":Ka.column,top:x[ya]===2?st*17:0},children:Ka.name},Ka.calendar+Ka.column)),X.map(Ka=>c.jsx(u6,{day:Ka,settings:r,others:Y,onSelect:wa,chosen:Ka===Aa},he(Ka.date)))]},he(X[0].date)))]},d.getTime())]})]}),c.jsxs("div",{className:"planned",children:[c.jsxs("button",{type:"button",className:"planned-text",onClick:()=>la(Aa.date),children:[pe.length>0&&c.jsx("i",{style:{background:pe[0].color}}),c.jsx("span",{children:pe[0]?.name??"Nothing planned"}),pe.length>1&&c.jsxs("small",{children:["+",pe.length-1," more"]})]}),c.jsxs("button",{type:"button",className:"planned-add","aria-label":`Add an event on ${Aa.date.toLocaleDateString("en-US",{day:"numeric",month:"long"})}`,onClick:()=>{G(Aa.date),I("new")},children:[c.jsx(Ja,{name:"add",size:18}),"Add event"]})]}),!q&&c.jsx(t6,{date:Aa.date,days:s,calendars:r.enabledCalendars,today:b,onOpen:()=>la(Aa.date),onPick:Z,onAdd:()=>{G(Aa.date),I("new")},onEdit:I})]}),j!=="month"&&c.jsxs("div",{className:"phone-page",children:[j==="day"&&c.jsxs("div",{...Gn(X=>Z(ga(L,X))),className:"day-page min-h-full",children:[c.jsx(xc,{date:L,settings:r,children:c.jsxs("div",{className:"sky-bar",children:[c.jsx("button",{type:"button",onClick:sa,className:`today-button ${Ku?"here":""}`,children:"Today"}),c.jsx("button",{type:"button",onClick:()=>Z(ga(L,-1)),"aria-label":"Previous day",className:"round",children:c.jsx(Ja,{name:"back"})}),c.jsx("button",{type:"button",onClick:()=>Z(ga(L,1)),"aria-label":"Next day",className:"round",children:c.jsx(Ja,{name:"next"})}),c.jsx(Hi,{})]})},z),c.jsx(of,{date:L,onAddEvent:()=>I("new"),onEditEvent:I})]}),j==="events"&&c.jsx(mf,{phone:!0,today:b,onDay:la,onAdd:()=>I("new"),onEdit:I,onHolidays:()=>{C("holidays"),M("settings")}}),j==="settings"&&c.jsx(vf,{phone:!0,page:T,onPage:C})]},j==="settings"?`settings-${T}`:j)]}),c.jsx("nav",{className:"tab-bar","aria-label":"Main",children:Object.keys(P7).map(X=>c.jsxs("button",{type:"button","aria-current":j===X?"page":void 0,onClick:()=>{C(null),X==="day"&&j==="month"&&G(Aa.date),M(X)},children:[c.jsx("span",{children:c.jsx(Ja,{name:X})}),P7[X]]},X))}),O&&c.jsx("div",{className:"modal-overlay sheet-overlay",onClick:()=>W(!1),children:c.jsxs("div",{className:"sheet",role:"dialog","aria-label":"Choose calendars",onClick:X=>X.stopPropagation(),children:[c.jsxs("div",{className:"picker-head",children:[c.jsx("h3",{children:"Calendars"}),c.jsx("button",{type:"button",className:"round",onClick:()=>W(!1),"aria-label":"Close",children:c.jsx(Ja,{name:"close",size:20})})]}),c.jsx(bf,{})]})}),D&&c.jsx(af,{settings:r,basis:h,span:{first:d,last:m},onPick:p,onClose:()=>V(!1)}),c.jsx(df,{isOpen:$!==null,onClose:()=>I(null),selectedDate:L,editEvent:$==="new"?null:$})]})}const l6=r=>[...r.querySelectorAll(".track-week")],i6=new Set(["new","first-quarter","full","last-quarter"]),r6=(r,o)=>o==="hindi"?r==="shukla"?"शु":"कृ":r==="shukla"?"S":"K",u6=w.memo(function({day:o,settings:l,others:s,onSelect:h,chosen:d}){const m=l.primaryCalendar,g=l[`${m}Settings`],p=l.userLocation,y=Cu(o.date,p),b=wn(o,[m,...s],l),j=o.events.filter(T=>T.holiday),M=j.length?"var(--holiday)":Du(ef(o.dayOfWeek,l.weekdayColors)||g.textColor,l.theme)||void 0;return c.jsxs("button",{onClick:()=>h(o.date),"aria-current":o.isToday?"date":void 0,"aria-label":[o.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),...j.map(T=>T.title),...b.map(T=>T.name)].join(", "),className:`phone-day ${d?"chosen":""} ${o.isToday?"today":""} ${o.isCurrentMonth?"":"other-month"}`,children:[c.jsx("span",{className:`phone-moon ${i6.has(y.phase)?"main":""}`,children:c.jsx(rn,{phase:y.phase,angle:y.angle,style:l.moonIconStyle,size:18,south:p.latitude<0})}),c.jsx("span",{className:`phone-main ${g.language}`,style:{color:M},children:Ul(o,m,g.language)}),m==="panchang"&&c.jsx("span",{className:"phone-half",children:Kn(o.panchang.tithi.paksha,g.language)}),c.jsx("span",{className:"phone-others",children:s.map(T=>{const C=l[`${T}Settings`],L=Yi(o,T,l);return c.jsxs("span",{className:`phone-other ${T} ${C.language} ${L?"opens":""}`,children:[Ul(o,T,C.language),T==="panchang"&&c.jsxs("small",{children:[" ",r6(o.panchang.tithi.paksha,C.language)]})]},T)})}),c.jsxs("span",{className:"phone-dots",children:[b.map(T=>c.jsx("i",{className:T.calendar},T.name)),o.events.slice(0,3).map(T=>c.jsx("i",{style:{background:T.color||"var(--gold-primary)"}},T.id))]})]})}),oc={day:"Day",events:"Events",settings:"Settings"};function s6(){const{settings:r,toggleTheme:o}=ie(),l=nf(),[s,h]=w.useState("day"),[d,m]=w.useState(null),[g,p]=w.useState(l),[y,b]=w.useState(null);w.useEffect(()=>yf(r.theme==="light"),[r.theme]);const j=M=>{p(new Date(M)),h("day")};return c.jsxs("div",{className:"h-screen flex flex-col relative z-10",children:[c.jsxs("header",{className:"top-bar no-print",children:[c.jsx("h1",{children:"Celestial Calendar"}),c.jsx("nav",{"aria-label":"Panels",children:Object.keys(oc).map(M=>c.jsxs("button",{type:"button","aria-pressed":s===M,onClick:()=>{m(null),h(s===M&&!(M==="settings"&&d)?null:M)},children:[c.jsx(Ja,{name:M,size:18}),oc[M]]},M))}),c.jsx("button",{type:"button",className:"round",onClick:o,"aria-label":r.theme==="dark"?"Use the light theme":"Use the dark theme",children:c.jsx(Ja,{name:r.theme==="dark"?"light":"dark",size:20})})]}),c.jsxs("main",{className:"flex flex-1 min-h-0",children:[s&&c.jsxs("aside",{className:"side-panel no-print","aria-label":oc[s],children:[s==="day"&&c.jsx(of,{date:g,onAddEvent:()=>b("new"),onEditEvent:b}),s==="events"&&c.jsx(mf,{today:l,onDay:j,onAdd:()=>b("new"),onEdit:b,onHolidays:()=>{h("settings"),m("holidays")}}),s==="settings"&&c.jsx(vf,{page:d,onPage:m})]}),c.jsxs("div",{className:"flex-1 min-w-0 overflow-y-auto p-5",children:[c.jsx("div",{className:"max-w-6xl mx-auto no-print wide-sky",children:c.jsx(xc,{date:g,settings:r,short:!0})}),c.jsx("div",{className:"max-w-6xl mx-auto",id:"calendar-export-root",children:c.jsx(G3,{onDaySelect:j,selectedDate:g,onCalendars:()=>{h("settings"),m("calendars")}})})]})]}),c.jsx(df,{isOpen:y!==null,onClose:()=>b(null),selectedDate:g,editEvent:y==="new"?null:y})]})}function o6(){const r="(max-width: 1023px)",[o,l]=w.useState(()=>window.matchMedia(r).matches);return w.useEffect(()=>{const s=window.matchMedia(r),h=d=>l(d.matches);return s.addEventListener("change",h),()=>s.removeEventListener("change",h)},[]),o}function c6(){return o6()?c.jsx(n6,{}):c.jsx(s6,{})}function h6(){return c.jsx(m8,{children:c.jsx(p8,{children:c.jsx(c6,{})})})}F0.createRoot(document.getElementById("root")).render(c.jsx(w.StrictMode,{children:c.jsx(h6,{})}));export{pf as _,d6 as c,_0 as g};
