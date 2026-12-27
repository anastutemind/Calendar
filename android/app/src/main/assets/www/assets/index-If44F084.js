(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))s(h);new MutationObserver(h=>{for(const d of h)if(d.type==="childList")for(const g of d.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&s(g)}).observe(document,{childList:!0,subtree:!0});function i(h){const d={};return h.integrity&&(d.integrity=h.integrity),h.referrerPolicy&&(d.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?d.credentials="include":h.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(h){if(h.ep)return;h.ep=!0;const d=i(h);fetch(h.href,d)}})();var t6=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function w0(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Jo={exports:{}},ki={};var R2;function U0(){if(R2)return ki;R2=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function i(s,h,d){var g=null;if(d!==void 0&&(g=""+d),h.key!==void 0&&(g=""+h.key),"key"in h){d={};for(var m in h)m!=="key"&&(d[m]=h[m])}else d=h;return h=d.ref,{$$typeof:r,type:s,key:g,ref:h!==void 0?h:null,props:d}}return ki.Fragment=o,ki.jsx=i,ki.jsxs=i,ki}var w2;function P0(){return w2||(w2=1,Jo.exports=U0()),Jo.exports}var c=P0(),Yo={exports:{}},ha={};var U2;function O0(){if(U2)return ha;U2=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),g=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),j=Symbol.for("react.activity"),A=Symbol.iterator;function C(N){return N===null||typeof N!="object"?null:(N=A&&N[A]||N["@@iterator"],typeof N=="function"?N:null)}var k={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,U={};function B(N,S,Y){this.props=N,this.context=S,this.refs=U,this.updater=Y||k}B.prototype.isReactComponent={},B.prototype.setState=function(N,S){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,S,"setState")},B.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function Z(){}Z.prototype=B.prototype;function q(N,S,Y){this.props=N,this.context=S,this.refs=U,this.updater=Y||k}var X=q.prototype=new Z;X.constructor=q,H(X,B.prototype),X.isPureReactComponent=!0;var E=Array.isArray;function G(){}var $={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function J(N,S,Y){var Q=Y.ref;return{$$typeof:r,type:N,key:S,ref:Q!==void 0?Q:null,props:Y}}function ua(N,S){return J(N.type,S,N.props)}function na(N){return typeof N=="object"&&N!==null&&N.$$typeof===r}function fa(N){var S={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(Y){return S[Y]})}var ia=/\/+/g;function pa(N,S){return typeof N=="object"&&N!==null&&N.key!=null?fa(""+N.key):S.toString(36)}function qa(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(G,G):(N.status="pending",N.then(function(S){N.status==="pending"&&(N.status="fulfilled",N.value=S)},function(S){N.status==="pending"&&(N.status="rejected",N.reason=S)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function P(N,S,Y,Q,ea){var oa=typeof N;(oa==="undefined"||oa==="boolean")&&(N=null);var ga=!1;if(N===null)ga=!0;else switch(oa){case"bigint":case"string":case"number":ga=!0;break;case"object":switch(N.$$typeof){case r:case o:ga=!0;break;case b:return ga=N._init,P(ga(N._payload),S,Y,Q,ea)}}if(ga)return ea=ea(N),ga=Q===""?"."+pa(N,0):Q,E(ea)?(Y="",ga!=null&&(Y=ga.replace(ia,"$&/")+"/"),P(ea,S,Y,"",function($e){return $e})):ea!=null&&(na(ea)&&(ea=ua(ea,Y+(ea.key==null||N&&N.key===ea.key?"":(""+ea.key).replace(ia,"$&/")+"/")+ga)),S.push(ea)),1;ga=0;var Pa=Q===""?".":Q+":";if(E(N))for(var Ka=0;Ka<N.length;Ka++)Q=N[Ka],oa=Pa+pa(Q,Ka),ga+=P(Q,S,Y,oa,ea);else if(Ka=C(N),typeof Ka=="function")for(N=Ka.call(N),Ka=0;!(Q=N.next()).done;)Q=Q.value,oa=Pa+pa(Q,Ka++),ga+=P(Q,S,Y,oa,ea);else if(oa==="object"){if(typeof N.then=="function")return P(qa(N),S,Y,Q,ea);throw S=String(N),Error("Objects are not valid as a React child (found: "+(S==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":S)+"). If you meant to render a collection of children, use an array instead.")}return ga}function W(N,S,Y){if(N==null)return N;var Q=[],ea=0;return P(N,Q,"","",function(oa){return S.call(Y,oa,ea++)}),Q}function aa(N){if(N._status===-1){var S=N._result;S=S(),S.then(function(Y){(N._status===0||N._status===-1)&&(N._status=1,N._result=Y)},function(Y){(N._status===0||N._status===-1)&&(N._status=2,N._result=Y)}),N._status===-1&&(N._status=0,N._result=S)}if(N._status===1)return N._result.default;throw N._result}var ca=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var S=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(S))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)},Aa={map:W,forEach:function(N,S,Y){W(N,function(){S.apply(this,arguments)},Y)},count:function(N){var S=0;return W(N,function(){S++}),S},toArray:function(N){return W(N,function(S){return S})||[]},only:function(N){if(!na(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return ha.Activity=j,ha.Children=Aa,ha.Component=B,ha.Fragment=i,ha.Profiler=h,ha.PureComponent=q,ha.StrictMode=s,ha.Suspense=p,ha.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$,ha.__COMPILER_RUNTIME={__proto__:null,c:function(N){return $.H.useMemoCache(N)}},ha.cache=function(N){return function(){return N.apply(null,arguments)}},ha.cacheSignal=function(){return null},ha.cloneElement=function(N,S,Y){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var Q=H({},N.props),ea=N.key;if(S!=null)for(oa in S.key!==void 0&&(ea=""+S.key),S)!V.call(S,oa)||oa==="key"||oa==="__self"||oa==="__source"||oa==="ref"&&S.ref===void 0||(Q[oa]=S[oa]);var oa=arguments.length-2;if(oa===1)Q.children=Y;else if(1<oa){for(var ga=Array(oa),Pa=0;Pa<oa;Pa++)ga[Pa]=arguments[Pa+2];Q.children=ga}return J(N.type,ea,Q)},ha.createContext=function(N){return N={$$typeof:g,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:d,_context:N},N},ha.createElement=function(N,S,Y){var Q,ea={},oa=null;if(S!=null)for(Q in S.key!==void 0&&(oa=""+S.key),S)V.call(S,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(ea[Q]=S[Q]);var ga=arguments.length-2;if(ga===1)ea.children=Y;else if(1<ga){for(var Pa=Array(ga),Ka=0;Ka<ga;Ka++)Pa[Ka]=arguments[Ka+2];ea.children=Pa}if(N&&N.defaultProps)for(Q in ga=N.defaultProps,ga)ea[Q]===void 0&&(ea[Q]=ga[Q]);return J(N,oa,ea)},ha.createRef=function(){return{current:null}},ha.forwardRef=function(N){return{$$typeof:m,render:N}},ha.isValidElement=na,ha.lazy=function(N){return{$$typeof:b,_payload:{_status:-1,_result:N},_init:aa}},ha.memo=function(N,S){return{$$typeof:y,type:N,compare:S===void 0?null:S}},ha.startTransition=function(N){var S=$.T,Y={};$.T=Y;try{var Q=N(),ea=$.S;ea!==null&&ea(Y,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(G,ca)}catch(oa){ca(oa)}finally{S!==null&&Y.types!==null&&(S.types=Y.types),$.T=S}},ha.unstable_useCacheRefresh=function(){return $.H.useCacheRefresh()},ha.use=function(N){return $.H.use(N)},ha.useActionState=function(N,S,Y){return $.H.useActionState(N,S,Y)},ha.useCallback=function(N,S){return $.H.useCallback(N,S)},ha.useContext=function(N){return $.H.useContext(N)},ha.useDebugValue=function(){},ha.useDeferredValue=function(N,S){return $.H.useDeferredValue(N,S)},ha.useEffect=function(N,S){return $.H.useEffect(N,S)},ha.useEffectEvent=function(N){return $.H.useEffectEvent(N)},ha.useId=function(){return $.H.useId()},ha.useImperativeHandle=function(N,S,Y){return $.H.useImperativeHandle(N,S,Y)},ha.useInsertionEffect=function(N,S){return $.H.useInsertionEffect(N,S)},ha.useLayoutEffect=function(N,S){return $.H.useLayoutEffect(N,S)},ha.useMemo=function(N,S){return $.H.useMemo(N,S)},ha.useOptimistic=function(N,S){return $.H.useOptimistic(N,S)},ha.useReducer=function(N,S,Y){return $.H.useReducer(N,S,Y)},ha.useRef=function(N){return $.H.useRef(N)},ha.useState=function(N){return $.H.useState(N)},ha.useSyncExternalStore=function(N,S,Y){return $.H.useSyncExternalStore(N,S,Y)},ha.useTransition=function(){return $.H.useTransition()},ha.version="19.2.3",ha}var P2;function Ac(){return P2||(P2=1,Yo.exports=O0()),Yo.exports}var w=Ac(),qo={exports:{}},Ci={},Vo={exports:{}},Zo={};var O2;function G0(){return O2||(O2=1,(function(r){function o(P,W){var aa=P.length;P.push(W);a:for(;0<aa;){var ca=aa-1>>>1,Aa=P[ca];if(0<h(Aa,W))P[ca]=W,P[aa]=Aa,aa=ca;else break a}}function i(P){return P.length===0?null:P[0]}function s(P){if(P.length===0)return null;var W=P[0],aa=P.pop();if(aa!==W){P[0]=aa;a:for(var ca=0,Aa=P.length,N=Aa>>>1;ca<N;){var S=2*(ca+1)-1,Y=P[S],Q=S+1,ea=P[Q];if(0>h(Y,aa))Q<Aa&&0>h(ea,Y)?(P[ca]=ea,P[Q]=aa,ca=Q):(P[ca]=Y,P[S]=aa,ca=S);else if(Q<Aa&&0>h(ea,aa))P[ca]=ea,P[Q]=aa,ca=Q;else break a}}return W}function h(P,W){var aa=P.sortIndex-W.sortIndex;return aa!==0?aa:P.id-W.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;r.unstable_now=function(){return d.now()}}else{var g=Date,m=g.now();r.unstable_now=function(){return g.now()-m}}var p=[],y=[],b=1,j=null,A=3,C=!1,k=!1,H=!1,U=!1,B=typeof setTimeout=="function"?setTimeout:null,Z=typeof clearTimeout=="function"?clearTimeout:null,q=typeof setImmediate<"u"?setImmediate:null;function X(P){for(var W=i(y);W!==null;){if(W.callback===null)s(y);else if(W.startTime<=P)s(y),W.sortIndex=W.expirationTime,o(p,W);else break;W=i(y)}}function E(P){if(H=!1,X(P),!k)if(i(p)!==null)k=!0,G||(G=!0,fa());else{var W=i(y);W!==null&&qa(E,W.startTime-P)}}var G=!1,$=-1,V=5,J=-1;function ua(){return U?!0:!(r.unstable_now()-J<V)}function na(){if(U=!1,G){var P=r.unstable_now();J=P;var W=!0;try{a:{k=!1,H&&(H=!1,Z($),$=-1),C=!0;var aa=A;try{e:{for(X(P),j=i(p);j!==null&&!(j.expirationTime>P&&ua());){var ca=j.callback;if(typeof ca=="function"){j.callback=null,A=j.priorityLevel;var Aa=ca(j.expirationTime<=P);if(P=r.unstable_now(),typeof Aa=="function"){j.callback=Aa,X(P),W=!0;break e}j===i(p)&&s(p),X(P)}else s(p);j=i(p)}if(j!==null)W=!0;else{var N=i(y);N!==null&&qa(E,N.startTime-P),W=!1}}break a}finally{j=null,A=aa,C=!1}W=void 0}}finally{W?fa():G=!1}}}var fa;if(typeof q=="function")fa=function(){q(na)};else if(typeof MessageChannel<"u"){var ia=new MessageChannel,pa=ia.port2;ia.port1.onmessage=na,fa=function(){pa.postMessage(null)}}else fa=function(){B(na,0)};function qa(P,W){$=B(function(){P(r.unstable_now())},W)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(P){P.callback=null},r.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<P?Math.floor(1e3/P):5},r.unstable_getCurrentPriorityLevel=function(){return A},r.unstable_next=function(P){switch(A){case 1:case 2:case 3:var W=3;break;default:W=A}var aa=A;A=W;try{return P()}finally{A=aa}},r.unstable_requestPaint=function(){U=!0},r.unstable_runWithPriority=function(P,W){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var aa=A;A=P;try{return W()}finally{A=aa}},r.unstable_scheduleCallback=function(P,W,aa){var ca=r.unstable_now();switch(typeof aa=="object"&&aa!==null?(aa=aa.delay,aa=typeof aa=="number"&&0<aa?ca+aa:ca):aa=ca,P){case 1:var Aa=-1;break;case 2:Aa=250;break;case 5:Aa=1073741823;break;case 4:Aa=1e4;break;default:Aa=5e3}return Aa=aa+Aa,P={id:b++,callback:W,priorityLevel:P,startTime:aa,expirationTime:Aa,sortIndex:-1},aa>ca?(P.sortIndex=aa,o(y,P),i(p)===null&&P===i(y)&&(H?(Z($),$=-1):H=!0,qa(E,aa-ca))):(P.sortIndex=Aa,o(p,P),k||C||(k=!0,G||(G=!0,fa()))),P},r.unstable_shouldYield=ua,r.unstable_wrapCallback=function(P){var W=A;return function(){var aa=A;A=W;try{return P.apply(this,arguments)}finally{A=aa}}}})(Zo)),Zo}var G2;function H0(){return G2||(G2=1,Vo.exports=G0()),Vo.exports}var Xo={exports:{}},he={};var H2;function L0(){if(H2)return he;H2=1;var r=Ac();function o(p){var y="https://react.dev/errors/"+p;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)y+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+p+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(o(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},h=Symbol.for("react.portal");function d(p,y,b){var j=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:j==null?null:""+j,children:p,containerInfo:y,implementation:b}}var g=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(p,y){if(p==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return he.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,he.createPortal=function(p,y){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(o(299));return d(p,y,null,b)},he.flushSync=function(p){var y=g.T,b=s.p;try{if(g.T=null,s.p=2,p)return p()}finally{g.T=y,s.p=b,s.d.f()}},he.preconnect=function(p,y){typeof p=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,s.d.C(p,y))},he.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},he.preinit=function(p,y){if(typeof p=="string"&&y&&typeof y.as=="string"){var b=y.as,j=m(b,y.crossOrigin),A=typeof y.integrity=="string"?y.integrity:void 0,C=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;b==="style"?s.d.S(p,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:j,integrity:A,fetchPriority:C}):b==="script"&&s.d.X(p,{crossOrigin:j,integrity:A,fetchPriority:C,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},he.preinitModule=function(p,y){if(typeof p=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var b=m(y.as,y.crossOrigin);s.d.M(p,{crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&s.d.M(p)},he.preload=function(p,y){if(typeof p=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var b=y.as,j=m(b,y.crossOrigin);s.d.L(p,b,{crossOrigin:j,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},he.preloadModule=function(p,y){if(typeof p=="string")if(y){var b=m(y.as,y.crossOrigin);s.d.m(p,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else s.d.m(p)},he.requestFormReset=function(p){s.d.r(p)},he.unstable_batchedUpdates=function(p,y){return p(y)},he.useFormState=function(p,y,b){return g.H.useFormState(p,y,b)},he.useFormStatus=function(){return g.H.useHostTransitionStatus()},he.version="19.2.3",he}var L2;function _0(){if(L2)return Xo.exports;L2=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),Xo.exports=L0(),Xo.exports}var _2;function J0(){if(_2)return Ci;_2=1;var r=H0(),o=Ac(),i=_0();function s(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function d(a){var e=a,t=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;while(a)}return e.tag===3?t:null}function g(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function m(a){if(a.tag===31){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function p(a){if(d(a)!==a)throw Error(s(188))}function y(a){var e=a.alternate;if(!e){if(e=d(a),e===null)throw Error(s(188));return e!==a?null:a}for(var t=a,n=e;;){var l=t.return;if(l===null)break;var u=l.alternate;if(u===null){if(n=l.return,n!==null){t=n;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===t)return p(l),a;if(u===n)return p(l),e;u=u.sibling}throw Error(s(188))}if(t.return!==n.return)t=l,n=u;else{for(var f=!1,v=l.child;v;){if(v===t){f=!0,t=l,n=u;break}if(v===n){f=!0,n=l,t=u;break}v=v.sibling}if(!f){for(v=u.child;v;){if(v===t){f=!0,t=u,n=l;break}if(v===n){f=!0,n=u,t=l;break}v=v.sibling}if(!f)throw Error(s(189))}}if(t.alternate!==n)throw Error(s(190))}if(t.tag!==3)throw Error(s(188));return t.stateNode.current===t?a:e}function b(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=b(a),e!==null)return e;a=a.sibling}return null}var j=Object.assign,A=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),k=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),U=Symbol.for("react.strict_mode"),B=Symbol.for("react.profiler"),Z=Symbol.for("react.consumer"),q=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),E=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),J=Symbol.for("react.activity"),ua=Symbol.for("react.memo_cache_sentinel"),na=Symbol.iterator;function fa(a){return a===null||typeof a!="object"?null:(a=na&&a[na]||a["@@iterator"],typeof a=="function"?a:null)}var ia=Symbol.for("react.client.reference");function pa(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===ia?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case H:return"Fragment";case B:return"Profiler";case U:return"StrictMode";case E:return"Suspense";case G:return"SuspenseList";case J:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case k:return"Portal";case q:return a.displayName||"Context";case Z:return(a._context.displayName||"Context")+".Consumer";case X:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case $:return e=a.displayName||null,e!==null?e:pa(a.type)||"Memo";case V:e=a._payload,a=a._init;try{return pa(a(e))}catch{}}return null}var qa=Array.isArray,P=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,aa={pending:!1,data:null,method:null,action:null},ca=[],Aa=-1;function N(a){return{current:a}}function S(a){0>Aa||(a.current=ca[Aa],ca[Aa]=null,Aa--)}function Y(a,e){Aa++,ca[Aa]=a.current,a.current=e}var Q=N(null),ea=N(null),oa=N(null),ga=N(null);function Pa(a,e){switch(Y(oa,e),Y(ea,a),Y(Q,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?n2(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=n2(e),a=l2(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}S(Q),Y(Q,a)}function Ka(){S(Q),S(ea),S(oa)}function $e(a){a.memoizedState!==null&&Y(ga,a);var e=Q.current,t=l2(e,a.type);e!==t&&(Y(ea,a),Y(Q,t))}function Ie(a){ea.current===a&&(S(Q),S(ea)),ga.current===a&&(S(ga),Ai._currentValue=aa)}var st,Rl;function ot(a){if(st===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);st=e&&e[1]||"",Rl=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+st+a+Rl}var F=!1;function xa(a,e){if(!a||F)return"";F=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var _=function(){throw Error()};if(Object.defineProperty(_.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_,[])}catch(R){var z=R}Reflect.construct(a,[],_)}else{try{_.call()}catch(R){z=R}a.call(_.prototype)}}else{try{throw Error()}catch(R){z=R}(_=a())&&typeof _.catch=="function"&&_.catch(function(){})}}catch(R){if(R&&z&&typeof R.stack=="string")return[R.stack,z.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=n.DetermineComponentFrameRoot(),f=u[0],v=u[1];if(f&&v){var M=f.split(`
`),K=v.split(`
`);for(l=n=0;n<M.length&&!M[n].includes("DetermineComponentFrameRoot");)n++;for(;l<K.length&&!K[l].includes("DetermineComponentFrameRoot");)l++;if(n===M.length||l===K.length)for(n=M.length-1,l=K.length-1;1<=n&&0<=l&&M[n]!==K[l];)l--;for(;1<=n&&0<=l;n--,l--)if(M[n]!==K[l]){if(n!==1||l!==1)do if(n--,l--,0>l||M[n]!==K[l]){var O=`
`+M[n].replace(" at new "," at ");return a.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",a.displayName)),O}while(1<=n&&0<=l);break}}}finally{F=!1,Error.prepareStackTrace=t}return(t=a?a.displayName||a.name:"")?ot(t):""}function _a(a,e){switch(a.tag){case 26:case 27:case 5:return ot(a.type);case 16:return ot("Lazy");case 13:return a.child!==e&&e!==null?ot("Suspense Fallback"):ot("Suspense");case 19:return ot("SuspenseList");case 0:case 15:return xa(a.type,!1);case 11:return xa(a.type.render,!1);case 1:return xa(a.type,!0);case 31:return ot("Activity");default:return""}}function at(a){try{var e="",t=null;do e+=_a(a,t),t=a,a=a.return;while(a);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var ku=Object.prototype.hasOwnProperty,Cu=r.unstable_scheduleCallback,Du=r.unstable_cancelCallback,ff=r.unstable_shouldYield,mf=r.unstable_requestPaint,Ae=r.unstable_now,gf=r.unstable_getCurrentPriorityLevel,wc=r.unstable_ImmediatePriority,Uc=r.unstable_UserBlockingPriority,Li=r.unstable_NormalPriority,yf=r.unstable_LowPriority,Pc=r.unstable_IdlePriority,pf=r.log,vf=r.unstable_setDisableYieldValue,wl=null,xe=null;function zt(a){if(typeof pf=="function"&&vf(a),xe&&typeof xe.setStrictMode=="function")try{xe.setStrictMode(wl,a)}catch{}}var Ne=Math.clz32?Math.clz32:Mf,bf=Math.log,jf=Math.LN2;function Mf(a){return a>>>=0,a===0?32:31-(bf(a)/jf|0)|0}var _i=256,Ji=262144,Yi=4194304;function sn(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return a&261888;case 262144:case 524288:case 1048576:case 2097152:return a&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function qi(a,e,t){var n=a.pendingLanes;if(n===0)return 0;var l=0,u=a.suspendedLanes,f=a.pingedLanes;a=a.warmLanes;var v=n&134217727;return v!==0?(n=v&~u,n!==0?l=sn(n):(f&=v,f!==0?l=sn(f):t||(t=v&~a,t!==0&&(l=sn(t))))):(v=n&~u,v!==0?l=sn(v):f!==0?l=sn(f):t||(t=n&~a,t!==0&&(l=sn(t)))),l===0?0:e!==0&&e!==l&&(e&u)===0&&(u=l&-l,t=e&-e,u>=t||u===32&&(t&4194048)!==0)?e:l}function Ul(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function Sf(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Oc(){var a=Yi;return Yi<<=1,(Yi&62914560)===0&&(Yi=4194304),a}function Bu(a){for(var e=[],t=0;31>t;t++)e.push(a);return e}function Pl(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function Af(a,e,t,n,l,u){var f=a.pendingLanes;a.pendingLanes=t,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=t,a.entangledLanes&=t,a.errorRecoveryDisabledLanes&=t,a.shellSuspendCounter=0;var v=a.entanglements,M=a.expirationTimes,K=a.hiddenUpdates;for(t=f&~t;0<t;){var O=31-Ne(t),_=1<<O;v[O]=0,M[O]=-1;var z=K[O];if(z!==null)for(K[O]=null,O=0;O<z.length;O++){var R=z[O];R!==null&&(R.lane&=-536870913)}t&=~_}n!==0&&Gc(a,n,0),u!==0&&l===0&&a.tag!==0&&(a.suspendedLanes|=u&~(f&~e))}function Gc(a,e,t){a.pendingLanes|=e,a.suspendedLanes&=~e;var n=31-Ne(e);a.entangledLanes|=e,a.entanglements[n]=a.entanglements[n]|1073741824|t&261930}function Hc(a,e){var t=a.entangledLanes|=e;for(a=a.entanglements;t;){var n=31-Ne(t),l=1<<n;l&e|a[n]&e&&(a[n]|=e),t&=~l}}function Lc(a,e){var t=e&-e;return t=(t&42)!==0?1:Ku(t),(t&(a.suspendedLanes|e))!==0?0:t}function Ku(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function zu(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function _c(){var a=W.p;return a!==0?a:(a=window.event,a===void 0?32:k2(a.type))}function Jc(a,e){var t=W.p;try{return W.p=a,e()}finally{W.p=t}}var Et=Math.random().toString(36).slice(2),ie="__reactFiber$"+Et,ye="__reactProps$"+Et,Gn="__reactContainer$"+Et,Eu="__reactEvents$"+Et,xf="__reactListeners$"+Et,Nf="__reactHandles$"+Et,Yc="__reactResources$"+Et,Ol="__reactMarker$"+Et;function Ru(a){delete a[ie],delete a[ye],delete a[Eu],delete a[xf],delete a[Nf]}function Hn(a){var e=a[ie];if(e)return e;for(var t=a.parentNode;t;){if(e=t[Gn]||t[ie]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(a=h2(a);a!==null;){if(t=a[ie])return t;a=h2(a)}return e}a=t,t=a.parentNode}return null}function Ln(a){if(a=a[ie]||a[Gn]){var e=a.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return a}return null}function Gl(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(s(33))}function _n(a){var e=a[Yc];return e||(e=a[Yc]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function te(a){a[Ol]=!0}var qc=new Set,Vc={};function on(a,e){Jn(a,e),Jn(a+"Capture",e)}function Jn(a,e){for(Vc[a]=e,a=0;a<e.length;a++)qc.add(e[a])}var Tf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Zc={},Xc={};function kf(a){return ku.call(Xc,a)?!0:ku.call(Zc,a)?!1:Tf.test(a)?Xc[a]=!0:(Zc[a]=!0,!1)}function Vi(a,e,t){if(kf(e))if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+t)}}function Zi(a,e,t){if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+t)}}function ct(a,e,t,n){if(n===null)a.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(t);return}a.setAttributeNS(e,t,""+n)}}function Re(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function Qc(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Cf(a,e,t){var n=Object.getOwnPropertyDescriptor(a.constructor.prototype,e);if(!a.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,u=n.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return l.call(this)},set:function(f){t=""+f,u.call(this,f)}}),Object.defineProperty(a,e,{enumerable:n.enumerable}),{getValue:function(){return t},setValue:function(f){t=""+f},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function wu(a){if(!a._valueTracker){var e=Qc(a)?"checked":"value";a._valueTracker=Cf(a,e,""+a[e])}}function Wc(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var t=e.getValue(),n="";return a&&(n=Qc(a)?a.checked?"true":"false":a.value),a=n,a!==t?(e.setValue(a),!0):!1}function Xi(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var Df=/[\n"\\]/g;function we(a){return a.replace(Df,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Uu(a,e,t,n,l,u,f,v){a.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?a.type=f:a.removeAttribute("type"),e!=null?f==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+Re(e)):a.value!==""+Re(e)&&(a.value=""+Re(e)):f!=="submit"&&f!=="reset"||a.removeAttribute("value"),e!=null?Pu(a,f,Re(e)):t!=null?Pu(a,f,Re(t)):n!=null&&a.removeAttribute("value"),l==null&&u!=null&&(a.defaultChecked=!!u),l!=null&&(a.checked=l&&typeof l!="function"&&typeof l!="symbol"),v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?a.name=""+Re(v):a.removeAttribute("name")}function Fc(a,e,t,n,l,u,f,v){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(a.type=u),e!=null||t!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){wu(a);return}t=t!=null?""+Re(t):"",e=e!=null?""+Re(e):t,v||e===a.value||(a.value=e),a.defaultValue=e}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,a.checked=v?a.checked:!!n,a.defaultChecked=!!n,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(a.name=f),wu(a)}function Pu(a,e,t){e==="number"&&Xi(a.ownerDocument)===a||a.defaultValue===""+t||(a.defaultValue=""+t)}function Yn(a,e,t,n){if(a=a.options,e){e={};for(var l=0;l<t.length;l++)e["$"+t[l]]=!0;for(t=0;t<a.length;t++)l=e.hasOwnProperty("$"+a[t].value),a[t].selected!==l&&(a[t].selected=l),l&&n&&(a[t].defaultSelected=!0)}else{for(t=""+Re(t),e=null,l=0;l<a.length;l++){if(a[l].value===t){a[l].selected=!0,n&&(a[l].defaultSelected=!0);return}e!==null||a[l].disabled||(e=a[l])}e!==null&&(e.selected=!0)}}function $c(a,e,t){if(e!=null&&(e=""+Re(e),e!==a.value&&(a.value=e),t==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=t!=null?""+Re(t):""}function Ic(a,e,t,n){if(e==null){if(n!=null){if(t!=null)throw Error(s(92));if(qa(n)){if(1<n.length)throw Error(s(93));n=n[0]}t=n}t==null&&(t=""),e=t}t=Re(e),a.defaultValue=t,n=a.textContent,n===t&&n!==""&&n!==null&&(a.value=n),wu(a)}function qn(a,e){if(e){var t=a.firstChild;if(t&&t===a.lastChild&&t.nodeType===3){t.nodeValue=e;return}}a.textContent=e}var Bf=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ah(a,e,t){var n=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?n?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":n?a.setProperty(e,t):typeof t!="number"||t===0||Bf.has(e)?e==="float"?a.cssFloat=t:a[e]=(""+t).trim():a[e]=t+"px"}function eh(a,e,t){if(e!=null&&typeof e!="object")throw Error(s(62));if(a=a.style,t!=null){for(var n in t)!t.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?a.setProperty(n,""):n==="float"?a.cssFloat="":a[n]="");for(var l in e)n=e[l],e.hasOwnProperty(l)&&t[l]!==n&&ah(a,l,n)}else for(var u in e)e.hasOwnProperty(u)&&ah(a,u,e[u])}function Ou(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kf=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zf=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Qi(a){return zf.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}function ht(){}var Gu=null;function Hu(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Vn=null,Zn=null;function th(a){var e=Ln(a);if(e&&(a=e.stateNode)){var t=a[ye]||null;a:switch(a=e.stateNode,e.type){case"input":if(Uu(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=a;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+we(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var n=t[e];if(n!==a&&n.form===a.form){var l=n[ye]||null;if(!l)throw Error(s(90));Uu(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<t.length;e++)n=t[e],n.form===a.form&&Wc(n)}break a;case"textarea":$c(a,t.value,t.defaultValue);break a;case"select":e=t.value,e!=null&&Yn(a,!!t.multiple,e,!1)}}}var Lu=!1;function nh(a,e,t){if(Lu)return a(e,t);Lu=!0;try{var n=a(e);return n}finally{if(Lu=!1,(Vn!==null||Zn!==null)&&(Ur(),Vn&&(e=Vn,a=Zn,Zn=Vn=null,th(e),a)))for(e=0;e<a.length;e++)th(a[e])}}function Hl(a,e){var t=a.stateNode;if(t===null)return null;var n=t[ye]||null;if(n===null)return null;t=n[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(a=a.type,n=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!n;break a;default:a=!1}if(a)return null;if(t&&typeof t!="function")throw Error(s(231,e,typeof t));return t}var dt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_u=!1;if(dt)try{var Ll={};Object.defineProperty(Ll,"passive",{get:function(){_u=!0}}),window.addEventListener("test",Ll,Ll),window.removeEventListener("test",Ll,Ll)}catch{_u=!1}var Rt=null,Ju=null,Wi=null;function lh(){if(Wi)return Wi;var a,e=Ju,t=e.length,n,l="value"in Rt?Rt.value:Rt.textContent,u=l.length;for(a=0;a<t&&e[a]===l[a];a++);var f=t-a;for(n=1;n<=f&&e[t-n]===l[u-n];n++);return Wi=l.slice(a,1<n?1-n:void 0)}function Fi(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function $i(){return!0}function ih(){return!1}function pe(a){function e(t,n,l,u,f){this._reactName=t,this._targetInst=l,this.type=n,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var v in a)a.hasOwnProperty(v)&&(t=a[v],this[v]=t?t(u):u[v]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?$i:ih,this.isPropagationStopped=ih,this}return j(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=$i)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=$i)},persist:function(){},isPersistent:$i}),e}var cn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ii=pe(cn),_l=j({},cn,{view:0,detail:0}),Ef=pe(_l),Yu,qu,Jl,ar=j({},_l,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zu,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==Jl&&(Jl&&a.type==="mousemove"?(Yu=a.screenX-Jl.screenX,qu=a.screenY-Jl.screenY):qu=Yu=0,Jl=a),Yu)},movementY:function(a){return"movementY"in a?a.movementY:qu}}),rh=pe(ar),Rf=j({},ar,{dataTransfer:0}),wf=pe(Rf),Uf=j({},_l,{relatedTarget:0}),Vu=pe(Uf),Pf=j({},cn,{animationName:0,elapsedTime:0,pseudoElement:0}),Of=pe(Pf),Gf=j({},cn,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),Hf=pe(Gf),Lf=j({},cn,{data:0}),uh=pe(Lf),_f={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Jf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qf(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=Yf[a])?!!e[a]:!1}function Zu(){return qf}var Vf=j({},_l,{key:function(a){if(a.key){var e=_f[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=Fi(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?Jf[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zu,charCode:function(a){return a.type==="keypress"?Fi(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?Fi(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),Zf=pe(Vf),Xf=j({},ar,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sh=pe(Xf),Qf=j({},_l,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zu}),Wf=pe(Qf),Ff=j({},cn,{propertyName:0,elapsedTime:0,pseudoElement:0}),$f=pe(Ff),If=j({},ar,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),am=pe(If),em=j({},cn,{newState:0,oldState:0}),tm=pe(em),nm=[9,13,27,32],Xu=dt&&"CompositionEvent"in window,Yl=null;dt&&"documentMode"in document&&(Yl=document.documentMode);var lm=dt&&"TextEvent"in window&&!Yl,oh=dt&&(!Xu||Yl&&8<Yl&&11>=Yl),ch=" ",hh=!1;function dh(a,e){switch(a){case"keyup":return nm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fh(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var Xn=!1;function im(a,e){switch(a){case"compositionend":return fh(e);case"keypress":return e.which!==32?null:(hh=!0,ch);case"textInput":return a=e.data,a===ch&&hh?null:a;default:return null}}function rm(a,e){if(Xn)return a==="compositionend"||!Xu&&dh(a,e)?(a=lh(),Wi=Ju=Rt=null,Xn=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return oh&&e.locale!=="ko"?null:e.data;default:return null}}var um={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mh(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!um[a.type]:e==="textarea"}function gh(a,e,t,n){Vn?Zn?Zn.push(n):Zn=[n]:Vn=n,e=Jr(e,"onChange"),0<e.length&&(t=new Ii("onChange","change",null,t,n),a.push({event:t,listeners:e}))}var ql=null,Vl=null;function sm(a){F1(a,0)}function er(a){var e=Gl(a);if(Wc(e))return a}function yh(a,e){if(a==="change")return e}var ph=!1;if(dt){var Qu;if(dt){var Wu="oninput"in document;if(!Wu){var vh=document.createElement("div");vh.setAttribute("oninput","return;"),Wu=typeof vh.oninput=="function"}Qu=Wu}else Qu=!1;ph=Qu&&(!document.documentMode||9<document.documentMode)}function bh(){ql&&(ql.detachEvent("onpropertychange",jh),Vl=ql=null)}function jh(a){if(a.propertyName==="value"&&er(Vl)){var e=[];gh(e,Vl,a,Hu(a)),nh(sm,e)}}function om(a,e,t){a==="focusin"?(bh(),ql=e,Vl=t,ql.attachEvent("onpropertychange",jh)):a==="focusout"&&bh()}function cm(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return er(Vl)}function hm(a,e){if(a==="click")return er(e)}function dm(a,e){if(a==="input"||a==="change")return er(e)}function fm(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var Te=typeof Object.is=="function"?Object.is:fm;function Zl(a,e){if(Te(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var t=Object.keys(a),n=Object.keys(e);if(t.length!==n.length)return!1;for(n=0;n<t.length;n++){var l=t[n];if(!ku.call(e,l)||!Te(a[l],e[l]))return!1}return!0}function Mh(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function Sh(a,e){var t=Mh(a);a=0;for(var n;t;){if(t.nodeType===3){if(n=a+t.textContent.length,a<=e&&n>=e)return{node:t,offset:e-a};a=n}a:{for(;t;){if(t.nextSibling){t=t.nextSibling;break a}t=t.parentNode}t=void 0}t=Mh(t)}}function Ah(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?Ah(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function xh(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=Xi(a.document);e instanceof a.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)a=e.contentWindow;else break;e=Xi(a.document)}return e}function Fu(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var mm=dt&&"documentMode"in document&&11>=document.documentMode,Qn=null,$u=null,Xl=null,Iu=!1;function Nh(a,e,t){var n=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Iu||Qn==null||Qn!==Xi(n)||(n=Qn,"selectionStart"in n&&Fu(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Xl&&Zl(Xl,n)||(Xl=n,n=Jr($u,"onSelect"),0<n.length&&(e=new Ii("onSelect","select",null,e,t),a.push({event:e,listeners:n}),e.target=Qn)))}function hn(a,e){var t={};return t[a.toLowerCase()]=e.toLowerCase(),t["Webkit"+a]="webkit"+e,t["Moz"+a]="moz"+e,t}var Wn={animationend:hn("Animation","AnimationEnd"),animationiteration:hn("Animation","AnimationIteration"),animationstart:hn("Animation","AnimationStart"),transitionrun:hn("Transition","TransitionRun"),transitionstart:hn("Transition","TransitionStart"),transitioncancel:hn("Transition","TransitionCancel"),transitionend:hn("Transition","TransitionEnd")},as={},Th={};dt&&(Th=document.createElement("div").style,"AnimationEvent"in window||(delete Wn.animationend.animation,delete Wn.animationiteration.animation,delete Wn.animationstart.animation),"TransitionEvent"in window||delete Wn.transitionend.transition);function dn(a){if(as[a])return as[a];if(!Wn[a])return a;var e=Wn[a],t;for(t in e)if(e.hasOwnProperty(t)&&t in Th)return as[a]=e[t];return a}var kh=dn("animationend"),Ch=dn("animationiteration"),Dh=dn("animationstart"),gm=dn("transitionrun"),ym=dn("transitionstart"),pm=dn("transitioncancel"),Bh=dn("transitionend"),Kh=new Map,es="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");es.push("scrollEnd");function Ze(a,e){Kh.set(a,e),on(e,[a])}var tr=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},Ue=[],Fn=0,ts=0;function nr(){for(var a=Fn,e=ts=Fn=0;e<a;){var t=Ue[e];Ue[e++]=null;var n=Ue[e];Ue[e++]=null;var l=Ue[e];Ue[e++]=null;var u=Ue[e];if(Ue[e++]=null,n!==null&&l!==null){var f=n.pending;f===null?l.next=l:(l.next=f.next,f.next=l),n.pending=l}u!==0&&zh(t,l,u)}}function lr(a,e,t,n){Ue[Fn++]=a,Ue[Fn++]=e,Ue[Fn++]=t,Ue[Fn++]=n,ts|=n,a.lanes|=n,a=a.alternate,a!==null&&(a.lanes|=n)}function ns(a,e,t,n){return lr(a,e,t,n),ir(a)}function fn(a,e){return lr(a,null,null,e),ir(a)}function zh(a,e,t){a.lanes|=t;var n=a.alternate;n!==null&&(n.lanes|=t);for(var l=!1,u=a.return;u!==null;)u.childLanes|=t,n=u.alternate,n!==null&&(n.childLanes|=t),u.tag===22&&(a=u.stateNode,a===null||a._visibility&1||(l=!0)),a=u,u=u.return;return a.tag===3?(u=a.stateNode,l&&e!==null&&(l=31-Ne(t),a=u.hiddenUpdates,n=a[l],n===null?a[l]=[e]:n.push(e),e.lane=t|536870912),u):null}function ir(a){if(50<yi)throw yi=0,fo=null,Error(s(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var $n={};function vm(a,e,t,n){this.tag=a,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ke(a,e,t,n){return new vm(a,e,t,n)}function ls(a){return a=a.prototype,!(!a||!a.isReactComponent)}function ft(a,e){var t=a.alternate;return t===null?(t=ke(a.tag,e,a.key,a.mode),t.elementType=a.elementType,t.type=a.type,t.stateNode=a.stateNode,t.alternate=a,a.alternate=t):(t.pendingProps=e,t.type=a.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=a.flags&65011712,t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=a.sibling,t.index=a.index,t.ref=a.ref,t.refCleanup=a.refCleanup,t}function Eh(a,e){a.flags&=65011714;var t=a.alternate;return t===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,a.type=t.type,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function rr(a,e,t,n,l,u){var f=0;if(n=a,typeof a=="function")ls(a)&&(f=1);else if(typeof a=="string")f=A0(a,t,Q.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case J:return a=ke(31,t,e,l),a.elementType=J,a.lanes=u,a;case H:return mn(t.children,l,u,e);case U:f=8,l|=24;break;case B:return a=ke(12,t,e,l|2),a.elementType=B,a.lanes=u,a;case E:return a=ke(13,t,e,l),a.elementType=E,a.lanes=u,a;case G:return a=ke(19,t,e,l),a.elementType=G,a.lanes=u,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case q:f=10;break a;case Z:f=9;break a;case X:f=11;break a;case $:f=14;break a;case V:f=16,n=null;break a}f=29,t=Error(s(130,a===null?"null":typeof a,"")),n=null}return e=ke(f,t,e,l),e.elementType=a,e.type=n,e.lanes=u,e}function mn(a,e,t,n){return a=ke(7,a,n,e),a.lanes=t,a}function is(a,e,t){return a=ke(6,a,null,e),a.lanes=t,a}function Rh(a){var e=ke(18,null,null,0);return e.stateNode=a,e}function rs(a,e,t){return e=ke(4,a.children!==null?a.children:[],a.key,e),e.lanes=t,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var wh=new WeakMap;function Pe(a,e){if(typeof a=="object"&&a!==null){var t=wh.get(a);return t!==void 0?t:(e={value:a,source:e,stack:at(e)},wh.set(a,e),e)}return{value:a,source:e,stack:at(e)}}var In=[],al=0,ur=null,Ql=0,Oe=[],Ge=0,wt=null,et=1,tt="";function mt(a,e){In[al++]=Ql,In[al++]=ur,ur=a,Ql=e}function Uh(a,e,t){Oe[Ge++]=et,Oe[Ge++]=tt,Oe[Ge++]=wt,wt=a;var n=et;a=tt;var l=32-Ne(n)-1;n&=~(1<<l),t+=1;var u=32-Ne(e)+l;if(30<u){var f=l-l%5;u=(n&(1<<f)-1).toString(32),n>>=f,l-=f,et=1<<32-Ne(e)+l|t<<l|n,tt=u+a}else et=1<<u|t<<l|n,tt=a}function us(a){a.return!==null&&(mt(a,1),Uh(a,1,0))}function ss(a){for(;a===ur;)ur=In[--al],In[al]=null,Ql=In[--al],In[al]=null;for(;a===wt;)wt=Oe[--Ge],Oe[Ge]=null,tt=Oe[--Ge],Oe[Ge]=null,et=Oe[--Ge],Oe[Ge]=null}function Ph(a,e){Oe[Ge++]=et,Oe[Ge++]=tt,Oe[Ge++]=wt,et=e.id,tt=e.overflow,wt=a}var re=null,Oa=null,Sa=!1,Ut=null,He=!1,os=Error(s(519));function Pt(a){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Wl(Pe(e,a)),os}function Oh(a){var e=a.stateNode,t=a.type,n=a.memoizedProps;switch(e[ie]=a,e[ye]=n,t){case"dialog":ba("cancel",e),ba("close",e);break;case"iframe":case"object":case"embed":ba("load",e);break;case"video":case"audio":for(t=0;t<vi.length;t++)ba(vi[t],e);break;case"source":ba("error",e);break;case"img":case"image":case"link":ba("error",e),ba("load",e);break;case"details":ba("toggle",e);break;case"input":ba("invalid",e),Fc(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ba("invalid",e);break;case"textarea":ba("invalid",e),Ic(e,n.value,n.defaultValue,n.children)}t=n.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||n.suppressHydrationWarning===!0||e2(e.textContent,t)?(n.popover!=null&&(ba("beforetoggle",e),ba("toggle",e)),n.onScroll!=null&&ba("scroll",e),n.onScrollEnd!=null&&ba("scrollend",e),n.onClick!=null&&(e.onclick=ht),e=!0):e=!1,e||Pt(a,!0)}function Gh(a){for(re=a.return;re;)switch(re.tag){case 5:case 31:case 13:He=!1;return;case 27:case 3:He=!0;return;default:re=re.return}}function el(a){if(a!==re)return!1;if(!Sa)return Gh(a),Sa=!0,!1;var e=a.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=a.type,t=!(t!=="form"&&t!=="button")||Co(a.type,a.memoizedProps)),t=!t),t&&Oa&&Pt(a),Gh(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));Oa=c2(a)}else if(e===31){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));Oa=c2(a)}else e===27?(e=Oa,Ft(a.type)?(a=Eo,Eo=null,Oa=a):Oa=e):Oa=re?_e(a.stateNode.nextSibling):null;return!0}function gn(){Oa=re=null,Sa=!1}function cs(){var a=Ut;return a!==null&&(Me===null?Me=a:Me.push.apply(Me,a),Ut=null),a}function Wl(a){Ut===null?Ut=[a]:Ut.push(a)}var hs=N(null),yn=null,gt=null;function Ot(a,e,t){Y(hs,e._currentValue),e._currentValue=t}function yt(a){a._currentValue=hs.current,S(hs)}function ds(a,e,t){for(;a!==null;){var n=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),a===t)break;a=a.return}}function fs(a,e,t,n){var l=a.child;for(l!==null&&(l.return=a);l!==null;){var u=l.dependencies;if(u!==null){var f=l.child;u=u.firstContext;a:for(;u!==null;){var v=u;u=l;for(var M=0;M<e.length;M++)if(v.context===e[M]){u.lanes|=t,v=u.alternate,v!==null&&(v.lanes|=t),ds(u.return,t,a),n||(f=null);break a}u=v.next}}else if(l.tag===18){if(f=l.return,f===null)throw Error(s(341));f.lanes|=t,u=f.alternate,u!==null&&(u.lanes|=t),ds(f,t,a),f=null}else f=l.child;if(f!==null)f.return=l;else for(f=l;f!==null;){if(f===a){f=null;break}if(l=f.sibling,l!==null){l.return=f.return,f=l;break}f=f.return}l=f}}function tl(a,e,t,n){a=null;for(var l=e,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var f=l.alternate;if(f===null)throw Error(s(387));if(f=f.memoizedProps,f!==null){var v=l.type;Te(l.pendingProps.value,f.value)||(a!==null?a.push(v):a=[v])}}else if(l===ga.current){if(f=l.alternate,f===null)throw Error(s(387));f.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(a!==null?a.push(Ai):a=[Ai])}l=l.return}a!==null&&fs(e,a,t,n),e.flags|=262144}function sr(a){for(a=a.firstContext;a!==null;){if(!Te(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function pn(a){yn=a,gt=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function ue(a){return Hh(yn,a)}function or(a,e){return yn===null&&pn(a),Hh(a,e)}function Hh(a,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},gt===null){if(a===null)throw Error(s(308));gt=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else gt=gt.next=e;return t}var bm=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(t,n){a.push(n)}};this.abort=function(){e.aborted=!0,a.forEach(function(t){return t()})}},jm=r.unstable_scheduleCallback,Mm=r.unstable_NormalPriority,Fa={$$typeof:q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ms(){return{controller:new bm,data:new Map,refCount:0}}function Fl(a){a.refCount--,a.refCount===0&&jm(Mm,function(){a.controller.abort()})}var $l=null,gs=0,nl=0,ll=null;function Sm(a,e){if($l===null){var t=$l=[];gs=0,nl=bo(),ll={status:"pending",value:void 0,then:function(n){t.push(n)}}}return gs++,e.then(Lh,Lh),e}function Lh(){if(--gs===0&&$l!==null){ll!==null&&(ll.status="fulfilled");var a=$l;$l=null,nl=0,ll=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function Am(a,e){var t=[],n={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return a.then(function(){n.status="fulfilled",n.value=e;for(var l=0;l<t.length;l++)(0,t[l])(e)},function(l){for(n.status="rejected",n.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),n}var _h=P.S;P.S=function(a,e){N1=Ae(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Sm(a,e),_h!==null&&_h(a,e)};var vn=N(null);function ys(){var a=vn.current;return a!==null?a:wa.pooledCache}function cr(a,e){e===null?Y(vn,vn.current):Y(vn,e.pool)}function Jh(){var a=ys();return a===null?null:{parent:Fa._currentValue,pool:a}}var il=Error(s(460)),ps=Error(s(474)),hr=Error(s(542)),dr={then:function(){}};function Yh(a){return a=a.status,a==="fulfilled"||a==="rejected"}function qh(a,e,t){switch(t=a[t],t===void 0?a.push(e):t!==e&&(e.then(ht,ht),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,Zh(a),a;default:if(typeof e.status=="string")e.then(ht,ht);else{if(a=wa,a!==null&&100<a.shellSuspendCounter)throw Error(s(482));a=e,a.status="pending",a.then(function(n){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=n}},function(n){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,Zh(a),a}throw jn=e,il}}function bn(a){try{var e=a._init;return e(a._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(jn=t,il):t}}var jn=null;function Vh(){if(jn===null)throw Error(s(459));var a=jn;return jn=null,a}function Zh(a){if(a===il||a===hr)throw Error(s(483))}var rl=null,Il=0;function fr(a){var e=Il;return Il+=1,rl===null&&(rl=[]),qh(rl,a,e)}function ai(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function mr(a,e){throw e.$$typeof===A?Error(s(525)):(a=Object.prototype.toString.call(e),Error(s(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function Xh(a){function e(T,x){if(a){var D=T.deletions;D===null?(T.deletions=[x],T.flags|=16):D.push(x)}}function t(T,x){if(!a)return null;for(;x!==null;)e(T,x),x=x.sibling;return null}function n(T){for(var x=new Map;T!==null;)T.key!==null?x.set(T.key,T):x.set(T.index,T),T=T.sibling;return x}function l(T,x){return T=ft(T,x),T.index=0,T.sibling=null,T}function u(T,x,D){return T.index=D,a?(D=T.alternate,D!==null?(D=D.index,D<x?(T.flags|=67108866,x):D):(T.flags|=67108866,x)):(T.flags|=1048576,x)}function f(T){return a&&T.alternate===null&&(T.flags|=67108866),T}function v(T,x,D,L){return x===null||x.tag!==6?(x=is(D,T.mode,L),x.return=T,x):(x=l(x,D),x.return=T,x)}function M(T,x,D,L){var ra=D.type;return ra===H?O(T,x,D.props.children,L,D.key):x!==null&&(x.elementType===ra||typeof ra=="object"&&ra!==null&&ra.$$typeof===V&&bn(ra)===x.type)?(x=l(x,D.props),ai(x,D),x.return=T,x):(x=rr(D.type,D.key,D.props,null,T.mode,L),ai(x,D),x.return=T,x)}function K(T,x,D,L){return x===null||x.tag!==4||x.stateNode.containerInfo!==D.containerInfo||x.stateNode.implementation!==D.implementation?(x=rs(D,T.mode,L),x.return=T,x):(x=l(x,D.children||[]),x.return=T,x)}function O(T,x,D,L,ra){return x===null||x.tag!==7?(x=mn(D,T.mode,L,ra),x.return=T,x):(x=l(x,D),x.return=T,x)}function _(T,x,D){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return x=is(""+x,T.mode,D),x.return=T,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case C:return D=rr(x.type,x.key,x.props,null,T.mode,D),ai(D,x),D.return=T,D;case k:return x=rs(x,T.mode,D),x.return=T,x;case V:return x=bn(x),_(T,x,D)}if(qa(x)||fa(x))return x=mn(x,T.mode,D,null),x.return=T,x;if(typeof x.then=="function")return _(T,fr(x),D);if(x.$$typeof===q)return _(T,or(T,x),D);mr(T,x)}return null}function z(T,x,D,L){var ra=x!==null?x.key:null;if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return ra!==null?null:v(T,x,""+D,L);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case C:return D.key===ra?M(T,x,D,L):null;case k:return D.key===ra?K(T,x,D,L):null;case V:return D=bn(D),z(T,x,D,L)}if(qa(D)||fa(D))return ra!==null?null:O(T,x,D,L,null);if(typeof D.then=="function")return z(T,x,fr(D),L);if(D.$$typeof===q)return z(T,x,or(T,D),L);mr(T,D)}return null}function R(T,x,D,L,ra){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return T=T.get(D)||null,v(x,T,""+L,ra);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case C:return T=T.get(L.key===null?D:L.key)||null,M(x,T,L,ra);case k:return T=T.get(L.key===null?D:L.key)||null,K(x,T,L,ra);case V:return L=bn(L),R(T,x,D,L,ra)}if(qa(L)||fa(L))return T=T.get(D)||null,O(x,T,L,ra,null);if(typeof L.then=="function")return R(T,x,D,fr(L),ra);if(L.$$typeof===q)return R(T,x,D,or(x,L),ra);mr(x,L)}return null}function I(T,x,D,L){for(var ra=null,Na=null,ta=x,ma=x=0,Ma=null;ta!==null&&ma<D.length;ma++){ta.index>ma?(Ma=ta,ta=null):Ma=ta.sibling;var Ta=z(T,ta,D[ma],L);if(Ta===null){ta===null&&(ta=Ma);break}a&&ta&&Ta.alternate===null&&e(T,ta),x=u(Ta,x,ma),Na===null?ra=Ta:Na.sibling=Ta,Na=Ta,ta=Ma}if(ma===D.length)return t(T,ta),Sa&&mt(T,ma),ra;if(ta===null){for(;ma<D.length;ma++)ta=_(T,D[ma],L),ta!==null&&(x=u(ta,x,ma),Na===null?ra=ta:Na.sibling=ta,Na=ta);return Sa&&mt(T,ma),ra}for(ta=n(ta);ma<D.length;ma++)Ma=R(ta,T,ma,D[ma],L),Ma!==null&&(a&&Ma.alternate!==null&&ta.delete(Ma.key===null?ma:Ma.key),x=u(Ma,x,ma),Na===null?ra=Ma:Na.sibling=Ma,Na=Ma);return a&&ta.forEach(function(tn){return e(T,tn)}),Sa&&mt(T,ma),ra}function sa(T,x,D,L){if(D==null)throw Error(s(151));for(var ra=null,Na=null,ta=x,ma=x=0,Ma=null,Ta=D.next();ta!==null&&!Ta.done;ma++,Ta=D.next()){ta.index>ma?(Ma=ta,ta=null):Ma=ta.sibling;var tn=z(T,ta,Ta.value,L);if(tn===null){ta===null&&(ta=Ma);break}a&&ta&&tn.alternate===null&&e(T,ta),x=u(tn,x,ma),Na===null?ra=tn:Na.sibling=tn,Na=tn,ta=Ma}if(Ta.done)return t(T,ta),Sa&&mt(T,ma),ra;if(ta===null){for(;!Ta.done;ma++,Ta=D.next())Ta=_(T,Ta.value,L),Ta!==null&&(x=u(Ta,x,ma),Na===null?ra=Ta:Na.sibling=Ta,Na=Ta);return Sa&&mt(T,ma),ra}for(ta=n(ta);!Ta.done;ma++,Ta=D.next())Ta=R(ta,T,ma,Ta.value,L),Ta!==null&&(a&&Ta.alternate!==null&&ta.delete(Ta.key===null?ma:Ta.key),x=u(Ta,x,ma),Na===null?ra=Ta:Na.sibling=Ta,Na=Ta);return a&&ta.forEach(function(R0){return e(T,R0)}),Sa&&mt(T,ma),ra}function Ra(T,x,D,L){if(typeof D=="object"&&D!==null&&D.type===H&&D.key===null&&(D=D.props.children),typeof D=="object"&&D!==null){switch(D.$$typeof){case C:a:{for(var ra=D.key;x!==null;){if(x.key===ra){if(ra=D.type,ra===H){if(x.tag===7){t(T,x.sibling),L=l(x,D.props.children),L.return=T,T=L;break a}}else if(x.elementType===ra||typeof ra=="object"&&ra!==null&&ra.$$typeof===V&&bn(ra)===x.type){t(T,x.sibling),L=l(x,D.props),ai(L,D),L.return=T,T=L;break a}t(T,x);break}else e(T,x);x=x.sibling}D.type===H?(L=mn(D.props.children,T.mode,L,D.key),L.return=T,T=L):(L=rr(D.type,D.key,D.props,null,T.mode,L),ai(L,D),L.return=T,T=L)}return f(T);case k:a:{for(ra=D.key;x!==null;){if(x.key===ra)if(x.tag===4&&x.stateNode.containerInfo===D.containerInfo&&x.stateNode.implementation===D.implementation){t(T,x.sibling),L=l(x,D.children||[]),L.return=T,T=L;break a}else{t(T,x);break}else e(T,x);x=x.sibling}L=rs(D,T.mode,L),L.return=T,T=L}return f(T);case V:return D=bn(D),Ra(T,x,D,L)}if(qa(D))return I(T,x,D,L);if(fa(D)){if(ra=fa(D),typeof ra!="function")throw Error(s(150));return D=ra.call(D),sa(T,x,D,L)}if(typeof D.then=="function")return Ra(T,x,fr(D),L);if(D.$$typeof===q)return Ra(T,x,or(T,D),L);mr(T,D)}return typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint"?(D=""+D,x!==null&&x.tag===6?(t(T,x.sibling),L=l(x,D),L.return=T,T=L):(t(T,x),L=is(D,T.mode,L),L.return=T,T=L),f(T)):t(T,x)}return function(T,x,D,L){try{Il=0;var ra=Ra(T,x,D,L);return rl=null,ra}catch(ta){if(ta===il||ta===hr)throw ta;var Na=ke(29,ta,null,T.mode);return Na.lanes=L,Na.return=T,Na}}}var Mn=Xh(!0),Qh=Xh(!1),Gt=!1;function vs(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bs(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function Ht(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function Lt(a,e,t){var n=a.updateQueue;if(n===null)return null;if(n=n.shared,(ka&2)!==0){var l=n.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),n.pending=e,e=ir(a),zh(a,null,t),e}return lr(a,n,e,t),ir(a)}function ei(a,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var n=e.lanes;n&=a.pendingLanes,t|=n,e.lanes=t,Hc(a,t)}}function js(a,e){var t=a.updateQueue,n=a.alternate;if(n!==null&&(n=n.updateQueue,t===n)){var l=null,u=null;if(t=t.firstBaseUpdate,t!==null){do{var f={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};u===null?l=u=f:u=u.next=f,t=t.next}while(t!==null);u===null?l=u=e:u=u.next=e}else l=u=e;t={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:n.shared,callbacks:n.callbacks},a.updateQueue=t;return}a=t.lastBaseUpdate,a===null?t.firstBaseUpdate=e:a.next=e,t.lastBaseUpdate=e}var Ms=!1;function ti(){if(Ms){var a=ll;if(a!==null)throw a}}function ni(a,e,t,n){Ms=!1;var l=a.updateQueue;Gt=!1;var u=l.firstBaseUpdate,f=l.lastBaseUpdate,v=l.shared.pending;if(v!==null){l.shared.pending=null;var M=v,K=M.next;M.next=null,f===null?u=K:f.next=K,f=M;var O=a.alternate;O!==null&&(O=O.updateQueue,v=O.lastBaseUpdate,v!==f&&(v===null?O.firstBaseUpdate=K:v.next=K,O.lastBaseUpdate=M))}if(u!==null){var _=l.baseState;f=0,O=K=M=null,v=u;do{var z=v.lane&-536870913,R=z!==v.lane;if(R?(ja&z)===z:(n&z)===z){z!==0&&z===nl&&(Ms=!0),O!==null&&(O=O.next={lane:0,tag:v.tag,payload:v.payload,callback:null,next:null});a:{var I=a,sa=v;z=e;var Ra=t;switch(sa.tag){case 1:if(I=sa.payload,typeof I=="function"){_=I.call(Ra,_,z);break a}_=I;break a;case 3:I.flags=I.flags&-65537|128;case 0:if(I=sa.payload,z=typeof I=="function"?I.call(Ra,_,z):I,z==null)break a;_=j({},_,z);break a;case 2:Gt=!0}}z=v.callback,z!==null&&(a.flags|=64,R&&(a.flags|=8192),R=l.callbacks,R===null?l.callbacks=[z]:R.push(z))}else R={lane:z,tag:v.tag,payload:v.payload,callback:v.callback,next:null},O===null?(K=O=R,M=_):O=O.next=R,f|=z;if(v=v.next,v===null){if(v=l.shared.pending,v===null)break;R=v,v=R.next,R.next=null,l.lastBaseUpdate=R,l.shared.pending=null}}while(!0);O===null&&(M=_),l.baseState=M,l.firstBaseUpdate=K,l.lastBaseUpdate=O,u===null&&(l.shared.lanes=0),Vt|=f,a.lanes=f,a.memoizedState=_}}function Wh(a,e){if(typeof a!="function")throw Error(s(191,a));a.call(e)}function Fh(a,e){var t=a.callbacks;if(t!==null)for(a.callbacks=null,a=0;a<t.length;a++)Wh(t[a],e)}var ul=N(null),gr=N(0);function $h(a,e){a=Nt,Y(gr,a),Y(ul,e),Nt=a|e.baseLanes}function Ss(){Y(gr,Nt),Y(ul,ul.current)}function As(){Nt=gr.current,S(ul),S(gr)}var Ce=N(null),Le=null;function _t(a){var e=a.alternate;Y(Va,Va.current&1),Y(Ce,a),Le===null&&(e===null||ul.current!==null||e.memoizedState!==null)&&(Le=a)}function xs(a){Y(Va,Va.current),Y(Ce,a),Le===null&&(Le=a)}function Ih(a){a.tag===22?(Y(Va,Va.current),Y(Ce,a),Le===null&&(Le=a)):Jt()}function Jt(){Y(Va,Va.current),Y(Ce,Ce.current)}function De(a){S(Ce),Le===a&&(Le=null),S(Va)}var Va=N(0);function yr(a){for(var e=a;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Ko(t)||zo(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var pt=0,da=null,za=null,$a=null,pr=!1,sl=!1,Sn=!1,vr=0,li=0,ol=null,xm=0;function Ja(){throw Error(s(321))}function Ns(a,e){if(e===null)return!1;for(var t=0;t<e.length&&t<a.length;t++)if(!Te(a[t],e[t]))return!1;return!0}function Ts(a,e,t,n,l,u){return pt=u,da=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,P.H=a===null||a.memoizedState===null?Ud:Ls,Sn=!1,u=t(n,l),Sn=!1,sl&&(u=ed(e,t,n,l)),ad(a),u}function ad(a){P.H=ui;var e=za!==null&&za.next!==null;if(pt=0,$a=za=da=null,pr=!1,li=0,ol=null,e)throw Error(s(300));a===null||Ia||(a=a.dependencies,a!==null&&sr(a)&&(Ia=!0))}function ed(a,e,t,n){da=a;var l=0;do{if(sl&&(ol=null),li=0,sl=!1,25<=l)throw Error(s(301));if(l+=1,$a=za=null,a.updateQueue!=null){var u=a.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}P.H=Pd,u=e(t,n)}while(sl);return u}function Nm(){var a=P.H,e=a.useState()[0];return e=typeof e.then=="function"?ii(e):e,a=a.useState()[0],(za!==null?za.memoizedState:null)!==a&&(da.flags|=1024),e}function ks(){var a=vr!==0;return vr=0,a}function Cs(a,e,t){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~t}function Ds(a){if(pr){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}pr=!1}pt=0,$a=za=da=null,sl=!1,li=vr=0,ol=null}function ge(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $a===null?da.memoizedState=$a=a:$a=$a.next=a,$a}function Za(){if(za===null){var a=da.alternate;a=a!==null?a.memoizedState:null}else a=za.next;var e=$a===null?da.memoizedState:$a.next;if(e!==null)$a=e,za=a;else{if(a===null)throw da.alternate===null?Error(s(467)):Error(s(310));za=a,a={memoizedState:za.memoizedState,baseState:za.baseState,baseQueue:za.baseQueue,queue:za.queue,next:null},$a===null?da.memoizedState=$a=a:$a=$a.next=a}return $a}function br(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ii(a){var e=li;return li+=1,ol===null&&(ol=[]),a=qh(ol,a,e),e=da,($a===null?e.memoizedState:$a.next)===null&&(e=e.alternate,P.H=e===null||e.memoizedState===null?Ud:Ls),a}function jr(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return ii(a);if(a.$$typeof===q)return ue(a)}throw Error(s(438,String(a)))}function Bs(a){var e=null,t=da.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var n=da.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=br(),da.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(a),n=0;n<a;n++)t[n]=ua;return e.index++,t}function vt(a,e){return typeof e=="function"?e(a):e}function Mr(a){var e=Za();return Ks(e,za,a)}function Ks(a,e,t){var n=a.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=t;var l=a.baseQueue,u=n.pending;if(u!==null){if(l!==null){var f=l.next;l.next=u.next,u.next=f}e.baseQueue=l=u,n.pending=null}if(u=a.baseState,l===null)a.memoizedState=u;else{e=l.next;var v=f=null,M=null,K=e,O=!1;do{var _=K.lane&-536870913;if(_!==K.lane?(ja&_)===_:(pt&_)===_){var z=K.revertLane;if(z===0)M!==null&&(M=M.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),_===nl&&(O=!0);else if((pt&z)===z){K=K.next,z===nl&&(O=!0);continue}else _={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},M===null?(v=M=_,f=u):M=M.next=_,da.lanes|=z,Vt|=z;_=K.action,Sn&&t(u,_),u=K.hasEagerState?K.eagerState:t(u,_)}else z={lane:_,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},M===null?(v=M=z,f=u):M=M.next=z,da.lanes|=_,Vt|=_;K=K.next}while(K!==null&&K!==e);if(M===null?f=u:M.next=v,!Te(u,a.memoizedState)&&(Ia=!0,O&&(t=ll,t!==null)))throw t;a.memoizedState=u,a.baseState=f,a.baseQueue=M,n.lastRenderedState=u}return l===null&&(n.lanes=0),[a.memoizedState,n.dispatch]}function zs(a){var e=Za(),t=e.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=a;var n=t.dispatch,l=t.pending,u=e.memoizedState;if(l!==null){t.pending=null;var f=l=l.next;do u=a(u,f.action),f=f.next;while(f!==l);Te(u,e.memoizedState)||(Ia=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),t.lastRenderedState=u}return[u,n]}function td(a,e,t){var n=da,l=Za(),u=Sa;if(u){if(t===void 0)throw Error(s(407));t=t()}else t=e();var f=!Te((za||l).memoizedState,t);if(f&&(l.memoizedState=t,Ia=!0),l=l.queue,ws(id.bind(null,n,l,a),[a]),l.getSnapshot!==e||f||$a!==null&&$a.memoizedState.tag&1){if(n.flags|=2048,cl(9,{destroy:void 0},ld.bind(null,n,l,t,e),null),wa===null)throw Error(s(349));u||(pt&127)!==0||nd(n,e,t)}return t}function nd(a,e,t){a.flags|=16384,a={getSnapshot:e,value:t},e=da.updateQueue,e===null?(e=br(),da.updateQueue=e,e.stores=[a]):(t=e.stores,t===null?e.stores=[a]:t.push(a))}function ld(a,e,t,n){e.value=t,e.getSnapshot=n,rd(e)&&ud(a)}function id(a,e,t){return t(function(){rd(e)&&ud(a)})}function rd(a){var e=a.getSnapshot;a=a.value;try{var t=e();return!Te(a,t)}catch{return!0}}function ud(a){var e=fn(a,2);e!==null&&Se(e,a,2)}function Es(a){var e=ge();if(typeof a=="function"){var t=a;if(a=t(),Sn){zt(!0);try{t()}finally{zt(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vt,lastRenderedState:a},e}function sd(a,e,t,n){return a.baseState=t,Ks(a,za,typeof n=="function"?n:vt)}function Tm(a,e,t,n,l){if(xr(a))throw Error(s(485));if(a=e.action,a!==null){var u={payload:l,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){u.listeners.push(f)}};P.T!==null?t(!0):u.isTransition=!1,n(u),t=e.pending,t===null?(u.next=e.pending=u,od(e,u)):(u.next=t.next,e.pending=t.next=u)}}function od(a,e){var t=e.action,n=e.payload,l=a.state;if(e.isTransition){var u=P.T,f={};P.T=f;try{var v=t(l,n),M=P.S;M!==null&&M(f,v),cd(a,e,v)}catch(K){Rs(a,e,K)}finally{u!==null&&f.types!==null&&(u.types=f.types),P.T=u}}else try{u=t(l,n),cd(a,e,u)}catch(K){Rs(a,e,K)}}function cd(a,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(n){hd(a,e,n)},function(n){return Rs(a,e,n)}):hd(a,e,t)}function hd(a,e,t){e.status="fulfilled",e.value=t,dd(e),a.state=t,e=a.pending,e!==null&&(t=e.next,t===e?a.pending=null:(t=t.next,e.next=t,od(a,t)))}function Rs(a,e,t){var n=a.pending;if(a.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=t,dd(e),e=e.next;while(e!==n)}a.action=null}function dd(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function fd(a,e){return e}function md(a,e){if(Sa){var t=wa.formState;if(t!==null){a:{var n=da;if(Sa){if(Oa){e:{for(var l=Oa,u=He;l.nodeType!==8;){if(!u){l=null;break e}if(l=_e(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Oa=_e(l.nextSibling),n=l.data==="F!";break a}}Pt(n)}n=!1}n&&(e=t[0])}}return t=ge(),t.memoizedState=t.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fd,lastRenderedState:e},t.queue=n,t=Ed.bind(null,da,n),n.dispatch=t,n=Es(!1),u=Hs.bind(null,da,!1,n.queue),n=ge(),l={state:e,dispatch:null,action:a,pending:null},n.queue=l,t=Tm.bind(null,da,l,u,t),l.dispatch=t,n.memoizedState=a,[e,t,!1]}function gd(a){var e=Za();return yd(e,za,a)}function yd(a,e,t){if(e=Ks(a,e,fd)[0],a=Mr(vt)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=ii(e)}catch(f){throw f===il?hr:f}else n=e;e=Za();var l=e.queue,u=l.dispatch;return t!==e.memoizedState&&(da.flags|=2048,cl(9,{destroy:void 0},km.bind(null,l,t),null)),[n,u,a]}function km(a,e){a.action=e}function pd(a){var e=Za(),t=za;if(t!==null)return yd(e,t,a);Za(),e=e.memoizedState,t=Za();var n=t.queue.dispatch;return t.memoizedState=a,[e,n,!1]}function cl(a,e,t,n){return a={tag:a,create:t,deps:n,inst:e,next:null},e=da.updateQueue,e===null&&(e=br(),da.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=a.next=a:(n=t.next,t.next=a,a.next=n,e.lastEffect=a),a}function vd(){return Za().memoizedState}function Sr(a,e,t,n){var l=ge();da.flags|=a,l.memoizedState=cl(1|e,{destroy:void 0},t,n===void 0?null:n)}function Ar(a,e,t,n){var l=Za();n=n===void 0?null:n;var u=l.memoizedState.inst;za!==null&&n!==null&&Ns(n,za.memoizedState.deps)?l.memoizedState=cl(e,u,t,n):(da.flags|=a,l.memoizedState=cl(1|e,u,t,n))}function bd(a,e){Sr(8390656,8,a,e)}function ws(a,e){Ar(2048,8,a,e)}function Cm(a){da.flags|=4;var e=da.updateQueue;if(e===null)e=br(),da.updateQueue=e,e.events=[a];else{var t=e.events;t===null?e.events=[a]:t.push(a)}}function jd(a){var e=Za().memoizedState;return Cm({ref:e,nextImpl:a}),function(){if((ka&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function Md(a,e){return Ar(4,2,a,e)}function Sd(a,e){return Ar(4,4,a,e)}function Ad(a,e){if(typeof e=="function"){a=a();var t=e(a);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function xd(a,e,t){t=t!=null?t.concat([a]):null,Ar(4,4,Ad.bind(null,e,a),t)}function Us(){}function Nd(a,e){var t=Za();e=e===void 0?null:e;var n=t.memoizedState;return e!==null&&Ns(e,n[1])?n[0]:(t.memoizedState=[a,e],a)}function Td(a,e){var t=Za();e=e===void 0?null:e;var n=t.memoizedState;if(e!==null&&Ns(e,n[1]))return n[0];if(n=a(),Sn){zt(!0);try{a()}finally{zt(!1)}}return t.memoizedState=[n,e],n}function Ps(a,e,t){return t===void 0||(pt&1073741824)!==0&&(ja&261930)===0?a.memoizedState=e:(a.memoizedState=t,a=k1(),da.lanes|=a,Vt|=a,t)}function kd(a,e,t,n){return Te(t,e)?t:ul.current!==null?(a=Ps(a,t,n),Te(a,e)||(Ia=!0),a):(pt&42)===0||(pt&1073741824)!==0&&(ja&261930)===0?(Ia=!0,a.memoizedState=t):(a=k1(),da.lanes|=a,Vt|=a,e)}function Cd(a,e,t,n,l){var u=W.p;W.p=u!==0&&8>u?u:8;var f=P.T,v={};P.T=v,Hs(a,!1,e,t);try{var M=l(),K=P.S;if(K!==null&&K(v,M),M!==null&&typeof M=="object"&&typeof M.then=="function"){var O=Am(M,n);ri(a,e,O,ze(a))}else ri(a,e,n,ze(a))}catch(_){ri(a,e,{then:function(){},status:"rejected",reason:_},ze())}finally{W.p=u,f!==null&&v.types!==null&&(f.types=v.types),P.T=f}}function Dm(){}function Os(a,e,t,n){if(a.tag!==5)throw Error(s(476));var l=Dd(a).queue;Cd(a,l,e,aa,t===null?Dm:function(){return Bd(a),t(n)})}function Dd(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:aa,baseState:aa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vt,lastRenderedState:aa},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vt,lastRenderedState:t},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function Bd(a){var e=Dd(a);e.next===null&&(e=a.alternate.memoizedState),ri(a,e.next.queue,{},ze())}function Gs(){return ue(Ai)}function Kd(){return Za().memoizedState}function zd(){return Za().memoizedState}function Bm(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var t=ze();a=Ht(t);var n=Lt(e,a,t);n!==null&&(Se(n,e,t),ei(n,e,t)),e={cache:ms()},a.payload=e;return}e=e.return}}function Km(a,e,t){var n=ze();t={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},xr(a)?Rd(e,t):(t=ns(a,e,t,n),t!==null&&(Se(t,a,n),wd(t,e,n)))}function Ed(a,e,t){var n=ze();ri(a,e,t,n)}function ri(a,e,t,n){var l={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(xr(a))Rd(e,l);else{var u=a.alternate;if(a.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var f=e.lastRenderedState,v=u(f,t);if(l.hasEagerState=!0,l.eagerState=v,Te(v,f))return lr(a,e,l,0),wa===null&&nr(),!1}catch{}if(t=ns(a,e,l,n),t!==null)return Se(t,a,n),wd(t,e,n),!0}return!1}function Hs(a,e,t,n){if(n={lane:2,revertLane:bo(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},xr(a)){if(e)throw Error(s(479))}else e=ns(a,t,n,2),e!==null&&Se(e,a,2)}function xr(a){var e=a.alternate;return a===da||e!==null&&e===da}function Rd(a,e){sl=pr=!0;var t=a.pending;t===null?e.next=e:(e.next=t.next,t.next=e),a.pending=e}function wd(a,e,t){if((t&4194048)!==0){var n=e.lanes;n&=a.pendingLanes,t|=n,e.lanes=t,Hc(a,t)}}var ui={readContext:ue,use:jr,useCallback:Ja,useContext:Ja,useEffect:Ja,useImperativeHandle:Ja,useLayoutEffect:Ja,useInsertionEffect:Ja,useMemo:Ja,useReducer:Ja,useRef:Ja,useState:Ja,useDebugValue:Ja,useDeferredValue:Ja,useTransition:Ja,useSyncExternalStore:Ja,useId:Ja,useHostTransitionStatus:Ja,useFormState:Ja,useActionState:Ja,useOptimistic:Ja,useMemoCache:Ja,useCacheRefresh:Ja};ui.useEffectEvent=Ja;var Ud={readContext:ue,use:jr,useCallback:function(a,e){return ge().memoizedState=[a,e===void 0?null:e],a},useContext:ue,useEffect:bd,useImperativeHandle:function(a,e,t){t=t!=null?t.concat([a]):null,Sr(4194308,4,Ad.bind(null,e,a),t)},useLayoutEffect:function(a,e){return Sr(4194308,4,a,e)},useInsertionEffect:function(a,e){Sr(4,2,a,e)},useMemo:function(a,e){var t=ge();e=e===void 0?null:e;var n=a();if(Sn){zt(!0);try{a()}finally{zt(!1)}}return t.memoizedState=[n,e],n},useReducer:function(a,e,t){var n=ge();if(t!==void 0){var l=t(e);if(Sn){zt(!0);try{t(e)}finally{zt(!1)}}}else l=e;return n.memoizedState=n.baseState=l,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:l},n.queue=a,a=a.dispatch=Km.bind(null,da,a),[n.memoizedState,a]},useRef:function(a){var e=ge();return a={current:a},e.memoizedState=a},useState:function(a){a=Es(a);var e=a.queue,t=Ed.bind(null,da,e);return e.dispatch=t,[a.memoizedState,t]},useDebugValue:Us,useDeferredValue:function(a,e){var t=ge();return Ps(t,a,e)},useTransition:function(){var a=Es(!1);return a=Cd.bind(null,da,a.queue,!0,!1),ge().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,t){var n=da,l=ge();if(Sa){if(t===void 0)throw Error(s(407));t=t()}else{if(t=e(),wa===null)throw Error(s(349));(ja&127)!==0||nd(n,e,t)}l.memoizedState=t;var u={value:t,getSnapshot:e};return l.queue=u,bd(id.bind(null,n,u,a),[a]),n.flags|=2048,cl(9,{destroy:void 0},ld.bind(null,n,u,t,e),null),t},useId:function(){var a=ge(),e=wa.identifierPrefix;if(Sa){var t=tt,n=et;t=(n&~(1<<32-Ne(n)-1)).toString(32)+t,e="_"+e+"R_"+t,t=vr++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=xm++,e="_"+e+"r_"+t.toString(32)+"_";return a.memoizedState=e},useHostTransitionStatus:Gs,useFormState:md,useActionState:md,useOptimistic:function(a){var e=ge();e.memoizedState=e.baseState=a;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=Hs.bind(null,da,!0,t),t.dispatch=e,[a,e]},useMemoCache:Bs,useCacheRefresh:function(){return ge().memoizedState=Bm.bind(null,da)},useEffectEvent:function(a){var e=ge(),t={impl:a};return e.memoizedState=t,function(){if((ka&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}},Ls={readContext:ue,use:jr,useCallback:Nd,useContext:ue,useEffect:ws,useImperativeHandle:xd,useInsertionEffect:Md,useLayoutEffect:Sd,useMemo:Td,useReducer:Mr,useRef:vd,useState:function(){return Mr(vt)},useDebugValue:Us,useDeferredValue:function(a,e){var t=Za();return kd(t,za.memoizedState,a,e)},useTransition:function(){var a=Mr(vt)[0],e=Za().memoizedState;return[typeof a=="boolean"?a:ii(a),e]},useSyncExternalStore:td,useId:Kd,useHostTransitionStatus:Gs,useFormState:gd,useActionState:gd,useOptimistic:function(a,e){var t=Za();return sd(t,za,a,e)},useMemoCache:Bs,useCacheRefresh:zd};Ls.useEffectEvent=jd;var Pd={readContext:ue,use:jr,useCallback:Nd,useContext:ue,useEffect:ws,useImperativeHandle:xd,useInsertionEffect:Md,useLayoutEffect:Sd,useMemo:Td,useReducer:zs,useRef:vd,useState:function(){return zs(vt)},useDebugValue:Us,useDeferredValue:function(a,e){var t=Za();return za===null?Ps(t,a,e):kd(t,za.memoizedState,a,e)},useTransition:function(){var a=zs(vt)[0],e=Za().memoizedState;return[typeof a=="boolean"?a:ii(a),e]},useSyncExternalStore:td,useId:Kd,useHostTransitionStatus:Gs,useFormState:pd,useActionState:pd,useOptimistic:function(a,e){var t=Za();return za!==null?sd(t,za,a,e):(t.baseState=a,[a,t.queue.dispatch])},useMemoCache:Bs,useCacheRefresh:zd};Pd.useEffectEvent=jd;function _s(a,e,t,n){e=a.memoizedState,t=t(n,e),t=t==null?e:j({},e,t),a.memoizedState=t,a.lanes===0&&(a.updateQueue.baseState=t)}var Js={enqueueSetState:function(a,e,t){a=a._reactInternals;var n=ze(),l=Ht(n);l.payload=e,t!=null&&(l.callback=t),e=Lt(a,l,n),e!==null&&(Se(e,a,n),ei(e,a,n))},enqueueReplaceState:function(a,e,t){a=a._reactInternals;var n=ze(),l=Ht(n);l.tag=1,l.payload=e,t!=null&&(l.callback=t),e=Lt(a,l,n),e!==null&&(Se(e,a,n),ei(e,a,n))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var t=ze(),n=Ht(t);n.tag=2,e!=null&&(n.callback=e),e=Lt(a,n,t),e!==null&&(Se(e,a,t),ei(e,a,t))}};function Od(a,e,t,n,l,u,f){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(n,u,f):e.prototype&&e.prototype.isPureReactComponent?!Zl(t,n)||!Zl(l,u):!0}function Gd(a,e,t,n){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,n),e.state!==a&&Js.enqueueReplaceState(e,e.state,null)}function An(a,e){var t=e;if("ref"in e){t={};for(var n in e)n!=="ref"&&(t[n]=e[n])}if(a=a.defaultProps){t===e&&(t=j({},t));for(var l in a)t[l]===void 0&&(t[l]=a[l])}return t}function Hd(a){tr(a)}function Ld(a){console.error(a)}function _d(a){tr(a)}function Nr(a,e){try{var t=a.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Jd(a,e,t){try{var n=a.onCaughtError;n(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Ys(a,e,t){return t=Ht(t),t.tag=3,t.payload={element:null},t.callback=function(){Nr(a,e)},t}function Yd(a){return a=Ht(a),a.tag=3,a}function qd(a,e,t,n){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var u=n.value;a.payload=function(){return l(u)},a.callback=function(){Jd(e,t,n)}}var f=t.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(a.callback=function(){Jd(e,t,n),typeof l!="function"&&(Zt===null?Zt=new Set([this]):Zt.add(this));var v=n.stack;this.componentDidCatch(n.value,{componentStack:v!==null?v:""})})}function zm(a,e,t,n,l){if(t.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=t.alternate,e!==null&&tl(e,t,l,!0),t=Ce.current,t!==null){switch(t.tag){case 31:case 13:return Le===null?Pr():t.alternate===null&&Ya===0&&(Ya=3),t.flags&=-257,t.flags|=65536,t.lanes=l,n===dr?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([n]):e.add(n),yo(a,n,l)),!1;case 22:return t.flags|=65536,n===dr?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([n]):t.add(n)),yo(a,n,l)),!1}throw Error(s(435,t.tag))}return yo(a,n,l),Pr(),!1}if(Sa)return e=Ce.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,n!==os&&(a=Error(s(422),{cause:n}),Wl(Pe(a,t)))):(n!==os&&(e=Error(s(423),{cause:n}),Wl(Pe(e,t))),a=a.current.alternate,a.flags|=65536,l&=-l,a.lanes|=l,n=Pe(n,t),l=Ys(a.stateNode,n,l),js(a,l),Ya!==4&&(Ya=2)),!1;var u=Error(s(520),{cause:n});if(u=Pe(u,t),gi===null?gi=[u]:gi.push(u),Ya!==4&&(Ya=2),e===null)return!0;n=Pe(n,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,a=l&-l,t.lanes|=a,a=Ys(t.stateNode,n,a),js(t,a),!1;case 1:if(e=t.type,u=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Zt===null||!Zt.has(u))))return t.flags|=65536,l&=-l,t.lanes|=l,l=Yd(l),qd(l,a,t,n),js(t,l),!1}t=t.return}while(t!==null);return!1}var qs=Error(s(461)),Ia=!1;function se(a,e,t,n){e.child=a===null?Qh(e,null,t,n):Mn(e,a.child,t,n)}function Vd(a,e,t,n,l){t=t.render;var u=e.ref;if("ref"in n){var f={};for(var v in n)v!=="ref"&&(f[v]=n[v])}else f=n;return pn(e),n=Ts(a,e,t,f,u,l),v=ks(),a!==null&&!Ia?(Cs(a,e,l),bt(a,e,l)):(Sa&&v&&us(e),e.flags|=1,se(a,e,n,l),e.child)}function Zd(a,e,t,n,l){if(a===null){var u=t.type;return typeof u=="function"&&!ls(u)&&u.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=u,Xd(a,e,u,n,l)):(a=rr(t.type,null,n,e,e.mode,l),a.ref=e.ref,a.return=e,e.child=a)}if(u=a.child,!Is(a,l)){var f=u.memoizedProps;if(t=t.compare,t=t!==null?t:Zl,t(f,n)&&a.ref===e.ref)return bt(a,e,l)}return e.flags|=1,a=ft(u,n),a.ref=e.ref,a.return=e,e.child=a}function Xd(a,e,t,n,l){if(a!==null){var u=a.memoizedProps;if(Zl(u,n)&&a.ref===e.ref)if(Ia=!1,e.pendingProps=n=u,Is(a,l))(a.flags&131072)!==0&&(Ia=!0);else return e.lanes=a.lanes,bt(a,e,l)}return Vs(a,e,t,n,l)}function Qd(a,e,t,n){var l=n.children,u=a!==null?a.memoizedState:null;if(a===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|t:t,a!==null){for(n=e.child=a.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~u}else n=0,e.child=null;return Wd(a,e,u,t,n)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&cr(e,u!==null?u.cachePool:null),u!==null?$h(e,u):Ss(),Ih(e);else return n=e.lanes=536870912,Wd(a,e,u!==null?u.baseLanes|t:t,t,n)}else u!==null?(cr(e,u.cachePool),$h(e,u),Jt(),e.memoizedState=null):(a!==null&&cr(e,null),Ss(),Jt());return se(a,e,l,t),e.child}function si(a,e){return a!==null&&a.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Wd(a,e,t,n,l){var u=ys();return u=u===null?null:{parent:Fa._currentValue,pool:u},e.memoizedState={baseLanes:t,cachePool:u},a!==null&&cr(e,null),Ss(),Ih(e),a!==null&&tl(a,e,n,!0),e.childLanes=l,null}function Tr(a,e){return e=Cr({mode:e.mode,children:e.children},a.mode),e.ref=a.ref,a.child=e,e.return=a,e}function Fd(a,e,t){return Mn(e,a.child,null,t),a=Tr(e,e.pendingProps),a.flags|=2,De(e),e.memoizedState=null,a}function Em(a,e,t){var n=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,a===null){if(Sa){if(n.mode==="hidden")return a=Tr(e,n),e.lanes=536870912,si(null,a);if(xs(e),(a=Oa)?(a=o2(a,He),a=a!==null&&a.data==="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:wt!==null?{id:et,overflow:tt}:null,retryLane:536870912,hydrationErrors:null},t=Rh(a),t.return=e,e.child=t,re=e,Oa=null)):a=null,a===null)throw Pt(e);return e.lanes=536870912,null}return Tr(e,n)}var u=a.memoizedState;if(u!==null){var f=u.dehydrated;if(xs(e),l)if(e.flags&256)e.flags&=-257,e=Fd(a,e,t);else if(e.memoizedState!==null)e.child=a.child,e.flags|=128,e=null;else throw Error(s(558));else if(Ia||tl(a,e,t,!1),l=(t&a.childLanes)!==0,Ia||l){if(n=wa,n!==null&&(f=Lc(n,t),f!==0&&f!==u.retryLane))throw u.retryLane=f,fn(a,f),Se(n,a,f),qs;Pr(),e=Fd(a,e,t)}else a=u.treeContext,Oa=_e(f.nextSibling),re=e,Sa=!0,Ut=null,He=!1,a!==null&&Ph(e,a),e=Tr(e,n),e.flags|=4096;return e}return a=ft(a.child,{mode:n.mode,children:n.children}),a.ref=e.ref,e.child=a,a.return=e,a}function kr(a,e){var t=e.ref;if(t===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(s(284));(a===null||a.ref!==t)&&(e.flags|=4194816)}}function Vs(a,e,t,n,l){return pn(e),t=Ts(a,e,t,n,void 0,l),n=ks(),a!==null&&!Ia?(Cs(a,e,l),bt(a,e,l)):(Sa&&n&&us(e),e.flags|=1,se(a,e,t,l),e.child)}function $d(a,e,t,n,l,u){return pn(e),e.updateQueue=null,t=ed(e,n,t,l),ad(a),n=ks(),a!==null&&!Ia?(Cs(a,e,u),bt(a,e,u)):(Sa&&n&&us(e),e.flags|=1,se(a,e,t,u),e.child)}function Id(a,e,t,n,l){if(pn(e),e.stateNode===null){var u=$n,f=t.contextType;typeof f=="object"&&f!==null&&(u=ue(f)),u=new t(n,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Js,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=n,u.state=e.memoizedState,u.refs={},vs(e),f=t.contextType,u.context=typeof f=="object"&&f!==null?ue(f):$n,u.state=e.memoizedState,f=t.getDerivedStateFromProps,typeof f=="function"&&(_s(e,t,f,n),u.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(f=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),f!==u.state&&Js.enqueueReplaceState(u,u.state,null),ni(e,n,u,l),ti(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(a===null){u=e.stateNode;var v=e.memoizedProps,M=An(t,v);u.props=M;var K=u.context,O=t.contextType;f=$n,typeof O=="object"&&O!==null&&(f=ue(O));var _=t.getDerivedStateFromProps;O=typeof _=="function"||typeof u.getSnapshotBeforeUpdate=="function",v=e.pendingProps!==v,O||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(v||K!==f)&&Gd(e,u,n,f),Gt=!1;var z=e.memoizedState;u.state=z,ni(e,n,u,l),ti(),K=e.memoizedState,v||z!==K||Gt?(typeof _=="function"&&(_s(e,t,_,n),K=e.memoizedState),(M=Gt||Od(e,t,M,n,z,K,f))?(O||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=K),u.props=n,u.state=K,u.context=f,n=M):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{u=e.stateNode,bs(a,e),f=e.memoizedProps,O=An(t,f),u.props=O,_=e.pendingProps,z=u.context,K=t.contextType,M=$n,typeof K=="object"&&K!==null&&(M=ue(K)),v=t.getDerivedStateFromProps,(K=typeof v=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(f!==_||z!==M)&&Gd(e,u,n,M),Gt=!1,z=e.memoizedState,u.state=z,ni(e,n,u,l),ti();var R=e.memoizedState;f!==_||z!==R||Gt||a!==null&&a.dependencies!==null&&sr(a.dependencies)?(typeof v=="function"&&(_s(e,t,v,n),R=e.memoizedState),(O=Gt||Od(e,t,O,n,z,R,M)||a!==null&&a.dependencies!==null&&sr(a.dependencies))?(K||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(n,R,M),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(n,R,M)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||f===a.memoizedProps&&z===a.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||f===a.memoizedProps&&z===a.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=R),u.props=n,u.state=R,u.context=M,n=O):(typeof u.componentDidUpdate!="function"||f===a.memoizedProps&&z===a.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||f===a.memoizedProps&&z===a.memoizedState||(e.flags|=1024),n=!1)}return u=n,kr(a,e),n=(e.flags&128)!==0,u||n?(u=e.stateNode,t=n&&typeof t.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,a!==null&&n?(e.child=Mn(e,a.child,null,l),e.child=Mn(e,null,t,l)):se(a,e,t,l),e.memoizedState=u.state,a=e.child):a=bt(a,e,l),a}function a1(a,e,t,n){return gn(),e.flags|=256,se(a,e,t,n),e.child}var Zs={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xs(a){return{baseLanes:a,cachePool:Jh()}}function Qs(a,e,t){return a=a!==null?a.childLanes&~t:0,e&&(a|=Ke),a}function e1(a,e,t){var n=e.pendingProps,l=!1,u=(e.flags&128)!==0,f;if((f=u)||(f=a!==null&&a.memoizedState===null?!1:(Va.current&2)!==0),f&&(l=!0,e.flags&=-129),f=(e.flags&32)!==0,e.flags&=-33,a===null){if(Sa){if(l?_t(e):Jt(),(a=Oa)?(a=o2(a,He),a=a!==null&&a.data!=="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:wt!==null?{id:et,overflow:tt}:null,retryLane:536870912,hydrationErrors:null},t=Rh(a),t.return=e,e.child=t,re=e,Oa=null)):a=null,a===null)throw Pt(e);return zo(a)?e.lanes=32:e.lanes=536870912,null}var v=n.children;return n=n.fallback,l?(Jt(),l=e.mode,v=Cr({mode:"hidden",children:v},l),n=mn(n,l,t,null),v.return=e,n.return=e,v.sibling=n,e.child=v,n=e.child,n.memoizedState=Xs(t),n.childLanes=Qs(a,f,t),e.memoizedState=Zs,si(null,n)):(_t(e),Ws(e,v))}var M=a.memoizedState;if(M!==null&&(v=M.dehydrated,v!==null)){if(u)e.flags&256?(_t(e),e.flags&=-257,e=Fs(a,e,t)):e.memoizedState!==null?(Jt(),e.child=a.child,e.flags|=128,e=null):(Jt(),v=n.fallback,l=e.mode,n=Cr({mode:"visible",children:n.children},l),v=mn(v,l,t,null),v.flags|=2,n.return=e,v.return=e,n.sibling=v,e.child=n,Mn(e,a.child,null,t),n=e.child,n.memoizedState=Xs(t),n.childLanes=Qs(a,f,t),e.memoizedState=Zs,e=si(null,n));else if(_t(e),zo(v)){if(f=v.nextSibling&&v.nextSibling.dataset,f)var K=f.dgst;f=K,n=Error(s(419)),n.stack="",n.digest=f,Wl({value:n,source:null,stack:null}),e=Fs(a,e,t)}else if(Ia||tl(a,e,t,!1),f=(t&a.childLanes)!==0,Ia||f){if(f=wa,f!==null&&(n=Lc(f,t),n!==0&&n!==M.retryLane))throw M.retryLane=n,fn(a,n),Se(f,a,n),qs;Ko(v)||Pr(),e=Fs(a,e,t)}else Ko(v)?(e.flags|=192,e.child=a.child,e=null):(a=M.treeContext,Oa=_e(v.nextSibling),re=e,Sa=!0,Ut=null,He=!1,a!==null&&Ph(e,a),e=Ws(e,n.children),e.flags|=4096);return e}return l?(Jt(),v=n.fallback,l=e.mode,M=a.child,K=M.sibling,n=ft(M,{mode:"hidden",children:n.children}),n.subtreeFlags=M.subtreeFlags&65011712,K!==null?v=ft(K,v):(v=mn(v,l,t,null),v.flags|=2),v.return=e,n.return=e,n.sibling=v,e.child=n,si(null,n),n=e.child,v=a.child.memoizedState,v===null?v=Xs(t):(l=v.cachePool,l!==null?(M=Fa._currentValue,l=l.parent!==M?{parent:M,pool:M}:l):l=Jh(),v={baseLanes:v.baseLanes|t,cachePool:l}),n.memoizedState=v,n.childLanes=Qs(a,f,t),e.memoizedState=Zs,si(a.child,n)):(_t(e),t=a.child,a=t.sibling,t=ft(t,{mode:"visible",children:n.children}),t.return=e,t.sibling=null,a!==null&&(f=e.deletions,f===null?(e.deletions=[a],e.flags|=16):f.push(a)),e.child=t,e.memoizedState=null,t)}function Ws(a,e){return e=Cr({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function Cr(a,e){return a=ke(22,a,null,e),a.lanes=0,a}function Fs(a,e,t){return Mn(e,a.child,null,t),a=Ws(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function t1(a,e,t){a.lanes|=e;var n=a.alternate;n!==null&&(n.lanes|=e),ds(a.return,e,t)}function $s(a,e,t,n,l,u){var f=a.memoizedState;f===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:t,tailMode:l,treeForkCount:u}:(f.isBackwards=e,f.rendering=null,f.renderingStartTime=0,f.last=n,f.tail=t,f.tailMode=l,f.treeForkCount=u)}function n1(a,e,t){var n=e.pendingProps,l=n.revealOrder,u=n.tail;n=n.children;var f=Va.current,v=(f&2)!==0;if(v?(f=f&1|2,e.flags|=128):f&=1,Y(Va,f),se(a,e,n,t),n=Sa?Ql:0,!v&&a!==null&&(a.flags&128)!==0)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&t1(a,t,e);else if(a.tag===19)t1(a,t,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(l){case"forwards":for(t=e.child,l=null;t!==null;)a=t.alternate,a!==null&&yr(a)===null&&(l=t),t=t.sibling;t=l,t===null?(l=e.child,e.child=null):(l=t.sibling,t.sibling=null),$s(e,!1,l,t,u,n);break;case"backwards":case"unstable_legacy-backwards":for(t=null,l=e.child,e.child=null;l!==null;){if(a=l.alternate,a!==null&&yr(a)===null){e.child=l;break}a=l.sibling,l.sibling=t,t=l,l=a}$s(e,!0,t,null,u,n);break;case"together":$s(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function bt(a,e,t){if(a!==null&&(e.dependencies=a.dependencies),Vt|=e.lanes,(t&e.childLanes)===0)if(a!==null){if(tl(a,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(s(153));if(e.child!==null){for(a=e.child,t=ft(a,a.pendingProps),e.child=t,t.return=e;a.sibling!==null;)a=a.sibling,t=t.sibling=ft(a,a.pendingProps),t.return=e;t.sibling=null}return e.child}function Is(a,e){return(a.lanes&e)!==0?!0:(a=a.dependencies,!!(a!==null&&sr(a)))}function Rm(a,e,t){switch(e.tag){case 3:Pa(e,e.stateNode.containerInfo),Ot(e,Fa,a.memoizedState.cache),gn();break;case 27:case 5:$e(e);break;case 4:Pa(e,e.stateNode.containerInfo);break;case 10:Ot(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,xs(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(_t(e),e.flags|=128,null):(t&e.child.childLanes)!==0?e1(a,e,t):(_t(e),a=bt(a,e,t),a!==null?a.sibling:null);_t(e);break;case 19:var l=(a.flags&128)!==0;if(n=(t&e.childLanes)!==0,n||(tl(a,e,t,!1),n=(t&e.childLanes)!==0),l){if(n)return n1(a,e,t);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Y(Va,Va.current),n)break;return null;case 22:return e.lanes=0,Qd(a,e,t,e.pendingProps);case 24:Ot(e,Fa,a.memoizedState.cache)}return bt(a,e,t)}function l1(a,e,t){if(a!==null)if(a.memoizedProps!==e.pendingProps)Ia=!0;else{if(!Is(a,t)&&(e.flags&128)===0)return Ia=!1,Rm(a,e,t);Ia=(a.flags&131072)!==0}else Ia=!1,Sa&&(e.flags&1048576)!==0&&Uh(e,Ql,e.index);switch(e.lanes=0,e.tag){case 16:a:{var n=e.pendingProps;if(a=bn(e.elementType),e.type=a,typeof a=="function")ls(a)?(n=An(a,n),e.tag=1,e=Id(null,e,a,n,t)):(e.tag=0,e=Vs(null,e,a,n,t));else{if(a!=null){var l=a.$$typeof;if(l===X){e.tag=11,e=Vd(null,e,a,n,t);break a}else if(l===$){e.tag=14,e=Zd(null,e,a,n,t);break a}}throw e=pa(a)||a,Error(s(306,e,""))}}return e;case 0:return Vs(a,e,e.type,e.pendingProps,t);case 1:return n=e.type,l=An(n,e.pendingProps),Id(a,e,n,l,t);case 3:a:{if(Pa(e,e.stateNode.containerInfo),a===null)throw Error(s(387));n=e.pendingProps;var u=e.memoizedState;l=u.element,bs(a,e),ni(e,n,null,t);var f=e.memoizedState;if(n=f.cache,Ot(e,Fa,n),n!==u.cache&&fs(e,[Fa],t,!0),ti(),n=f.element,u.isDehydrated)if(u={element:n,isDehydrated:!1,cache:f.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=a1(a,e,n,t);break a}else if(n!==l){l=Pe(Error(s(424)),e),Wl(l),e=a1(a,e,n,t);break a}else for(a=e.stateNode.containerInfo,a.nodeType===9?a=a.body:a=a.nodeName==="HTML"?a.ownerDocument.body:a,Oa=_e(a.firstChild),re=e,Sa=!0,Ut=null,He=!0,t=Qh(e,null,n,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(gn(),n===l){e=bt(a,e,t);break a}se(a,e,n,t)}e=e.child}return e;case 26:return kr(a,e),a===null?(t=g2(e.type,null,e.pendingProps,null))?e.memoizedState=t:Sa||(t=e.type,a=e.pendingProps,n=Yr(oa.current).createElement(t),n[ie]=e,n[ye]=a,oe(n,t,a),te(n),e.stateNode=n):e.memoizedState=g2(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return $e(e),a===null&&Sa&&(n=e.stateNode=d2(e.type,e.pendingProps,oa.current),re=e,He=!0,l=Oa,Ft(e.type)?(Eo=l,Oa=_e(n.firstChild)):Oa=l),se(a,e,e.pendingProps.children,t),kr(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&Sa&&((l=n=Oa)&&(n=c0(n,e.type,e.pendingProps,He),n!==null?(e.stateNode=n,re=e,Oa=_e(n.firstChild),He=!1,l=!0):l=!1),l||Pt(e)),$e(e),l=e.type,u=e.pendingProps,f=a!==null?a.memoizedProps:null,n=u.children,Co(l,u)?n=null:f!==null&&Co(l,f)&&(e.flags|=32),e.memoizedState!==null&&(l=Ts(a,e,Nm,null,null,t),Ai._currentValue=l),kr(a,e),se(a,e,n,t),e.child;case 6:return a===null&&Sa&&((a=t=Oa)&&(t=h0(t,e.pendingProps,He),t!==null?(e.stateNode=t,re=e,Oa=null,a=!0):a=!1),a||Pt(e)),null;case 13:return e1(a,e,t);case 4:return Pa(e,e.stateNode.containerInfo),n=e.pendingProps,a===null?e.child=Mn(e,null,n,t):se(a,e,n,t),e.child;case 11:return Vd(a,e,e.type,e.pendingProps,t);case 7:return se(a,e,e.pendingProps,t),e.child;case 8:return se(a,e,e.pendingProps.children,t),e.child;case 12:return se(a,e,e.pendingProps.children,t),e.child;case 10:return n=e.pendingProps,Ot(e,e.type,n.value),se(a,e,n.children,t),e.child;case 9:return l=e.type._context,n=e.pendingProps.children,pn(e),l=ue(l),n=n(l),e.flags|=1,se(a,e,n,t),e.child;case 14:return Zd(a,e,e.type,e.pendingProps,t);case 15:return Xd(a,e,e.type,e.pendingProps,t);case 19:return n1(a,e,t);case 31:return Em(a,e,t);case 22:return Qd(a,e,t,e.pendingProps);case 24:return pn(e),n=ue(Fa),a===null?(l=ys(),l===null&&(l=wa,u=ms(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=t),l=u),e.memoizedState={parent:n,cache:l},vs(e),Ot(e,Fa,l)):((a.lanes&t)!==0&&(bs(a,e),ni(e,null,null,t),ti()),l=a.memoizedState,u=e.memoizedState,l.parent!==n?(l={parent:n,cache:n},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Ot(e,Fa,n)):(n=u.cache,Ot(e,Fa,n),n!==l.cache&&fs(e,[Fa],t,!0))),se(a,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function jt(a){a.flags|=4}function ao(a,e,t,n,l){if((e=(a.mode&32)!==0)&&(e=!1),e){if(a.flags|=16777216,(l&335544128)===l)if(a.stateNode.complete)a.flags|=8192;else if(K1())a.flags|=8192;else throw jn=dr,ps}else a.flags&=-16777217}function i1(a,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!j2(e))if(K1())a.flags|=8192;else throw jn=dr,ps}function Dr(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?Oc():536870912,a.lanes|=e,ml|=e)}function oi(a,e){if(!Sa)switch(a.tailMode){case"hidden":e=a.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?a.tail=null:t.sibling=null;break;case"collapsed":t=a.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:n.sibling=null}}function Ga(a){var e=a.alternate!==null&&a.alternate.child===a.child,t=0,n=0;if(e)for(var l=a.child;l!==null;)t|=l.lanes|l.childLanes,n|=l.subtreeFlags&65011712,n|=l.flags&65011712,l.return=a,l=l.sibling;else for(l=a.child;l!==null;)t|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=a,l=l.sibling;return a.subtreeFlags|=n,a.childLanes=t,e}function wm(a,e,t){var n=e.pendingProps;switch(ss(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ga(e),null;case 1:return Ga(e),null;case 3:return t=e.stateNode,n=null,a!==null&&(n=a.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),yt(Fa),Ka(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(a===null||a.child===null)&&(el(e)?jt(e):a===null||a.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,cs())),Ga(e),null;case 26:var l=e.type,u=e.memoizedState;return a===null?(jt(e),u!==null?(Ga(e),i1(e,u)):(Ga(e),ao(e,l,null,n,t))):u?u!==a.memoizedState?(jt(e),Ga(e),i1(e,u)):(Ga(e),e.flags&=-16777217):(a=a.memoizedProps,a!==n&&jt(e),Ga(e),ao(e,l,a,n,t)),null;case 27:if(Ie(e),t=oa.current,l=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==n&&jt(e);else{if(!n){if(e.stateNode===null)throw Error(s(166));return Ga(e),null}a=Q.current,el(e)?Oh(e):(a=d2(l,n,t),e.stateNode=a,jt(e))}return Ga(e),null;case 5:if(Ie(e),l=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==n&&jt(e);else{if(!n){if(e.stateNode===null)throw Error(s(166));return Ga(e),null}if(u=Q.current,el(e))Oh(e);else{var f=Yr(oa.current);switch(u){case 1:u=f.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=f.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=f.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=f.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=f.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof n.is=="string"?f.createElement("select",{is:n.is}):f.createElement("select"),n.multiple?u.multiple=!0:n.size&&(u.size=n.size);break;default:u=typeof n.is=="string"?f.createElement(l,{is:n.is}):f.createElement(l)}}u[ie]=e,u[ye]=n;a:for(f=e.child;f!==null;){if(f.tag===5||f.tag===6)u.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break a;for(;f.sibling===null;){if(f.return===null||f.return===e)break a;f=f.return}f.sibling.return=f.return,f=f.sibling}e.stateNode=u;a:switch(oe(u,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break a;case"img":n=!0;break a;default:n=!1}n&&jt(e)}}return Ga(e),ao(e,e.type,a===null?null:a.memoizedProps,e.pendingProps,t),null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==n&&jt(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(s(166));if(a=oa.current,el(e)){if(a=e.stateNode,t=e.memoizedProps,n=null,l=re,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}a[ie]=e,a=!!(a.nodeValue===t||n!==null&&n.suppressHydrationWarning===!0||e2(a.nodeValue,t)),a||Pt(e,!0)}else a=Yr(a).createTextNode(n),a[ie]=e,e.stateNode=a}return Ga(e),null;case 31:if(t=e.memoizedState,a===null||a.memoizedState!==null){if(n=el(e),t!==null){if(a===null){if(!n)throw Error(s(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(557));a[ie]=e}else gn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ga(e),a=!1}else t=cs(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=t),a=!0;if(!a)return e.flags&256?(De(e),e):(De(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Ga(e),null;case 13:if(n=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(l=el(e),n!==null&&n.dehydrated!==null){if(a===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[ie]=e}else gn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ga(e),l=!1}else l=cs(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(De(e),e):(De(e),null)}return De(e),(e.flags&128)!==0?(e.lanes=t,e):(t=n!==null,a=a!==null&&a.memoizedState!==null,t&&(n=e.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),u=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(u=n.memoizedState.cachePool.pool),u!==l&&(n.flags|=2048)),t!==a&&t&&(e.child.flags|=8192),Dr(e,e.updateQueue),Ga(e),null);case 4:return Ka(),a===null&&Ao(e.stateNode.containerInfo),Ga(e),null;case 10:return yt(e.type),Ga(e),null;case 19:if(S(Va),n=e.memoizedState,n===null)return Ga(e),null;if(l=(e.flags&128)!==0,u=n.rendering,u===null)if(l)oi(n,!1);else{if(Ya!==0||a!==null&&(a.flags&128)!==0)for(a=e.child;a!==null;){if(u=yr(a),u!==null){for(e.flags|=128,oi(n,!1),a=u.updateQueue,e.updateQueue=a,Dr(e,a),e.subtreeFlags=0,a=t,t=e.child;t!==null;)Eh(t,a),t=t.sibling;return Y(Va,Va.current&1|2),Sa&&mt(e,n.treeForkCount),e.child}a=a.sibling}n.tail!==null&&Ae()>Rr&&(e.flags|=128,l=!0,oi(n,!1),e.lanes=4194304)}else{if(!l)if(a=yr(u),a!==null){if(e.flags|=128,l=!0,a=a.updateQueue,e.updateQueue=a,Dr(e,a),oi(n,!0),n.tail===null&&n.tailMode==="hidden"&&!u.alternate&&!Sa)return Ga(e),null}else 2*Ae()-n.renderingStartTime>Rr&&t!==536870912&&(e.flags|=128,l=!0,oi(n,!1),e.lanes=4194304);n.isBackwards?(u.sibling=e.child,e.child=u):(a=n.last,a!==null?a.sibling=u:e.child=u,n.last=u)}return n.tail!==null?(a=n.tail,n.rendering=a,n.tail=a.sibling,n.renderingStartTime=Ae(),a.sibling=null,t=Va.current,Y(Va,l?t&1|2:t&1),Sa&&mt(e,n.treeForkCount),a):(Ga(e),null);case 22:case 23:return De(e),As(),n=e.memoizedState!==null,a!==null?a.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(t&536870912)!==0&&(e.flags&128)===0&&(Ga(e),e.subtreeFlags&6&&(e.flags|=8192)):Ga(e),t=e.updateQueue,t!==null&&Dr(e,t.retryQueue),t=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(e.flags|=2048),a!==null&&S(vn),null;case 24:return t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),yt(Fa),Ga(e),null;case 25:return null;case 30:return null}throw Error(s(156,e.tag))}function Um(a,e){switch(ss(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return yt(Fa),Ka(),a=e.flags,(a&65536)!==0&&(a&128)===0?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return Ie(e),null;case 31:if(e.memoizedState!==null){if(De(e),e.alternate===null)throw Error(s(340));gn()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 13:if(De(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(s(340));gn()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return S(Va),null;case 4:return Ka(),null;case 10:return yt(e.type),null;case 22:case 23:return De(e),As(),a!==null&&S(vn),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return yt(Fa),null;case 25:return null;default:return null}}function r1(a,e){switch(ss(e),e.tag){case 3:yt(Fa),Ka();break;case 26:case 27:case 5:Ie(e);break;case 4:Ka();break;case 31:e.memoizedState!==null&&De(e);break;case 13:De(e);break;case 19:S(Va);break;case 10:yt(e.type);break;case 22:case 23:De(e),As(),a!==null&&S(vn);break;case 24:yt(Fa)}}function ci(a,e){try{var t=e.updateQueue,n=t!==null?t.lastEffect:null;if(n!==null){var l=n.next;t=l;do{if((t.tag&a)===a){n=void 0;var u=t.create,f=t.inst;n=u(),f.destroy=n}t=t.next}while(t!==l)}}catch(v){Da(e,e.return,v)}}function Yt(a,e,t){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var u=l.next;n=u;do{if((n.tag&a)===a){var f=n.inst,v=f.destroy;if(v!==void 0){f.destroy=void 0,l=e;var M=t,K=v;try{K()}catch(O){Da(l,M,O)}}}n=n.next}while(n!==u)}}catch(O){Da(e,e.return,O)}}function u1(a){var e=a.updateQueue;if(e!==null){var t=a.stateNode;try{Fh(e,t)}catch(n){Da(a,a.return,n)}}}function s1(a,e,t){t.props=An(a.type,a.memoizedProps),t.state=a.memoizedState;try{t.componentWillUnmount()}catch(n){Da(a,e,n)}}function hi(a,e){try{var t=a.ref;if(t!==null){switch(a.tag){case 26:case 27:case 5:var n=a.stateNode;break;case 30:n=a.stateNode;break;default:n=a.stateNode}typeof t=="function"?a.refCleanup=t(n):t.current=n}}catch(l){Da(a,e,l)}}function nt(a,e){var t=a.ref,n=a.refCleanup;if(t!==null)if(typeof n=="function")try{n()}catch(l){Da(a,e,l)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){Da(a,e,l)}else t.current=null}function o1(a){var e=a.type,t=a.memoizedProps,n=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&n.focus();break a;case"img":t.src?n.src=t.src:t.srcSet&&(n.srcset=t.srcSet)}}catch(l){Da(a,a.return,l)}}function eo(a,e,t){try{var n=a.stateNode;l0(n,a.type,t,e),n[ye]=e}catch(l){Da(a,a.return,l)}}function c1(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&Ft(a.type)||a.tag===4}function to(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||c1(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&Ft(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function no(a,e,t){var n=a.tag;if(n===5||n===6)a=a.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(a,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(a),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=ht));else if(n!==4&&(n===27&&Ft(a.type)&&(t=a.stateNode,e=null),a=a.child,a!==null))for(no(a,e,t),a=a.sibling;a!==null;)no(a,e,t),a=a.sibling}function Br(a,e,t){var n=a.tag;if(n===5||n===6)a=a.stateNode,e?t.insertBefore(a,e):t.appendChild(a);else if(n!==4&&(n===27&&Ft(a.type)&&(t=a.stateNode),a=a.child,a!==null))for(Br(a,e,t),a=a.sibling;a!==null;)Br(a,e,t),a=a.sibling}function h1(a){var e=a.stateNode,t=a.memoizedProps;try{for(var n=a.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);oe(e,n,t),e[ie]=a,e[ye]=t}catch(u){Da(a,a.return,u)}}var Mt=!1,ae=!1,lo=!1,d1=typeof WeakSet=="function"?WeakSet:Set,ne=null;function Pm(a,e){if(a=a.containerInfo,To=Fr,a=xh(a),Fu(a)){if("selectionStart"in a)var t={start:a.selectionStart,end:a.selectionEnd};else a:{t=(t=a.ownerDocument)&&t.defaultView||window;var n=t.getSelection&&t.getSelection();if(n&&n.rangeCount!==0){t=n.anchorNode;var l=n.anchorOffset,u=n.focusNode;n=n.focusOffset;try{t.nodeType,u.nodeType}catch{t=null;break a}var f=0,v=-1,M=-1,K=0,O=0,_=a,z=null;e:for(;;){for(var R;_!==t||l!==0&&_.nodeType!==3||(v=f+l),_!==u||n!==0&&_.nodeType!==3||(M=f+n),_.nodeType===3&&(f+=_.nodeValue.length),(R=_.firstChild)!==null;)z=_,_=R;for(;;){if(_===a)break e;if(z===t&&++K===l&&(v=f),z===u&&++O===n&&(M=f),(R=_.nextSibling)!==null)break;_=z,z=_.parentNode}_=R}t=v===-1||M===-1?null:{start:v,end:M}}else t=null}t=t||{start:0,end:0}}else t=null;for(ko={focusedElem:a,selectionRange:t},Fr=!1,ne=e;ne!==null;)if(e=ne,a=e.child,(e.subtreeFlags&1028)!==0&&a!==null)a.return=e,ne=a;else for(;ne!==null;){switch(e=ne,u=e.alternate,a=e.flags,e.tag){case 0:if((a&4)!==0&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(t=0;t<a.length;t++)l=a[t],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((a&1024)!==0&&u!==null){a=void 0,t=e,l=u.memoizedProps,u=u.memoizedState,n=t.stateNode;try{var I=An(t.type,l);a=n.getSnapshotBeforeUpdate(I,u),n.__reactInternalSnapshotBeforeUpdate=a}catch(sa){Da(t,t.return,sa)}}break;case 3:if((a&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)Bo(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Bo(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(s(163))}if(a=e.sibling,a!==null){a.return=e.return,ne=a;break}ne=e.return}}function f1(a,e,t){var n=t.flags;switch(t.tag){case 0:case 11:case 15:At(a,t),n&4&&ci(5,t);break;case 1:if(At(a,t),n&4)if(a=t.stateNode,e===null)try{a.componentDidMount()}catch(f){Da(t,t.return,f)}else{var l=An(t.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(l,e,a.__reactInternalSnapshotBeforeUpdate)}catch(f){Da(t,t.return,f)}}n&64&&u1(t),n&512&&hi(t,t.return);break;case 3:if(At(a,t),n&64&&(a=t.updateQueue,a!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{Fh(a,e)}catch(f){Da(t,t.return,f)}}break;case 27:e===null&&n&4&&h1(t);case 26:case 5:At(a,t),e===null&&n&4&&o1(t),n&512&&hi(t,t.return);break;case 12:At(a,t);break;case 31:At(a,t),n&4&&y1(a,t);break;case 13:At(a,t),n&4&&p1(a,t),n&64&&(a=t.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(t=Vm.bind(null,t),d0(a,t))));break;case 22:if(n=t.memoizedState!==null||Mt,!n){e=e!==null&&e.memoizedState!==null||ae,l=Mt;var u=ae;Mt=n,(ae=e)&&!u?xt(a,t,(t.subtreeFlags&8772)!==0):At(a,t),Mt=l,ae=u}break;case 30:break;default:At(a,t)}}function m1(a){var e=a.alternate;e!==null&&(a.alternate=null,m1(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&Ru(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var Ha=null,ve=!1;function St(a,e,t){for(t=t.child;t!==null;)g1(a,e,t),t=t.sibling}function g1(a,e,t){if(xe&&typeof xe.onCommitFiberUnmount=="function")try{xe.onCommitFiberUnmount(wl,t)}catch{}switch(t.tag){case 26:ae||nt(t,e),St(a,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:ae||nt(t,e);var n=Ha,l=ve;Ft(t.type)&&(Ha=t.stateNode,ve=!1),St(a,e,t),ji(t.stateNode),Ha=n,ve=l;break;case 5:ae||nt(t,e);case 6:if(n=Ha,l=ve,Ha=null,St(a,e,t),Ha=n,ve=l,Ha!==null)if(ve)try{(Ha.nodeType===9?Ha.body:Ha.nodeName==="HTML"?Ha.ownerDocument.body:Ha).removeChild(t.stateNode)}catch(u){Da(t,e,u)}else try{Ha.removeChild(t.stateNode)}catch(u){Da(t,e,u)}break;case 18:Ha!==null&&(ve?(a=Ha,u2(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.stateNode),Sl(a)):u2(Ha,t.stateNode));break;case 4:n=Ha,l=ve,Ha=t.stateNode.containerInfo,ve=!0,St(a,e,t),Ha=n,ve=l;break;case 0:case 11:case 14:case 15:Yt(2,t,e),ae||Yt(4,t,e),St(a,e,t);break;case 1:ae||(nt(t,e),n=t.stateNode,typeof n.componentWillUnmount=="function"&&s1(t,e,n)),St(a,e,t);break;case 21:St(a,e,t);break;case 22:ae=(n=ae)||t.memoizedState!==null,St(a,e,t),ae=n;break;default:St(a,e,t)}}function y1(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null))){a=a.dehydrated;try{Sl(a)}catch(t){Da(e,e.return,t)}}}function p1(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{Sl(a)}catch(t){Da(e,e.return,t)}}function Om(a){switch(a.tag){case 31:case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new d1),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new d1),e;default:throw Error(s(435,a.tag))}}function Kr(a,e){var t=Om(a);e.forEach(function(n){if(!t.has(n)){t.add(n);var l=Zm.bind(null,a,n);n.then(l,l)}})}function be(a,e){var t=e.deletions;if(t!==null)for(var n=0;n<t.length;n++){var l=t[n],u=a,f=e,v=f;a:for(;v!==null;){switch(v.tag){case 27:if(Ft(v.type)){Ha=v.stateNode,ve=!1;break a}break;case 5:Ha=v.stateNode,ve=!1;break a;case 3:case 4:Ha=v.stateNode.containerInfo,ve=!0;break a}v=v.return}if(Ha===null)throw Error(s(160));g1(u,f,l),Ha=null,ve=!1,u=l.alternate,u!==null&&(u.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)v1(e,a),e=e.sibling}var Xe=null;function v1(a,e){var t=a.alternate,n=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:be(e,a),je(a),n&4&&(Yt(3,a,a.return),ci(3,a),Yt(5,a,a.return));break;case 1:be(e,a),je(a),n&512&&(ae||t===null||nt(t,t.return)),n&64&&Mt&&(a=a.updateQueue,a!==null&&(n=a.callbacks,n!==null&&(t=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:var l=Xe;if(be(e,a),je(a),n&512&&(ae||t===null||nt(t,t.return)),n&4){var u=t!==null?t.memoizedState:null;if(n=a.memoizedState,t===null)if(n===null)if(a.stateNode===null){a:{n=a.type,t=a.memoizedProps,l=l.ownerDocument||l;e:switch(n){case"title":u=l.getElementsByTagName("title")[0],(!u||u[Ol]||u[ie]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=l.createElement(n),l.head.insertBefore(u,l.querySelector("head > title"))),oe(u,n,t),u[ie]=a,te(u),n=u;break a;case"link":var f=v2("link","href",l).get(n+(t.href||""));if(f){for(var v=0;v<f.length;v++)if(u=f[v],u.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&u.getAttribute("rel")===(t.rel==null?null:t.rel)&&u.getAttribute("title")===(t.title==null?null:t.title)&&u.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){f.splice(v,1);break e}}u=l.createElement(n),oe(u,n,t),l.head.appendChild(u);break;case"meta":if(f=v2("meta","content",l).get(n+(t.content||""))){for(v=0;v<f.length;v++)if(u=f[v],u.getAttribute("content")===(t.content==null?null:""+t.content)&&u.getAttribute("name")===(t.name==null?null:t.name)&&u.getAttribute("property")===(t.property==null?null:t.property)&&u.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&u.getAttribute("charset")===(t.charSet==null?null:t.charSet)){f.splice(v,1);break e}}u=l.createElement(n),oe(u,n,t),l.head.appendChild(u);break;default:throw Error(s(468,n))}u[ie]=a,te(u),n=u}a.stateNode=n}else b2(l,a.type,a.stateNode);else a.stateNode=p2(l,n,a.memoizedProps);else u!==n?(u===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):u.count--,n===null?b2(l,a.type,a.stateNode):p2(l,n,a.memoizedProps)):n===null&&a.stateNode!==null&&eo(a,a.memoizedProps,t.memoizedProps)}break;case 27:be(e,a),je(a),n&512&&(ae||t===null||nt(t,t.return)),t!==null&&n&4&&eo(a,a.memoizedProps,t.memoizedProps);break;case 5:if(be(e,a),je(a),n&512&&(ae||t===null||nt(t,t.return)),a.flags&32){l=a.stateNode;try{qn(l,"")}catch(I){Da(a,a.return,I)}}n&4&&a.stateNode!=null&&(l=a.memoizedProps,eo(a,l,t!==null?t.memoizedProps:l)),n&1024&&(lo=!0);break;case 6:if(be(e,a),je(a),n&4){if(a.stateNode===null)throw Error(s(162));n=a.memoizedProps,t=a.stateNode;try{t.nodeValue=n}catch(I){Da(a,a.return,I)}}break;case 3:if(Zr=null,l=Xe,Xe=qr(e.containerInfo),be(e,a),Xe=l,je(a),n&4&&t!==null&&t.memoizedState.isDehydrated)try{Sl(e.containerInfo)}catch(I){Da(a,a.return,I)}lo&&(lo=!1,b1(a));break;case 4:n=Xe,Xe=qr(a.stateNode.containerInfo),be(e,a),je(a),Xe=n;break;case 12:be(e,a),je(a);break;case 31:be(e,a),je(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Kr(a,n)));break;case 13:be(e,a),je(a),a.child.flags&8192&&a.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Er=Ae()),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Kr(a,n)));break;case 22:l=a.memoizedState!==null;var M=t!==null&&t.memoizedState!==null,K=Mt,O=ae;if(Mt=K||l,ae=O||M,be(e,a),ae=O,Mt=K,je(a),n&8192)a:for(e=a.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(t===null||M||Mt||ae||xn(a)),t=null,e=a;;){if(e.tag===5||e.tag===26){if(t===null){M=t=e;try{if(u=M.stateNode,l)f=u.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none";else{v=M.stateNode;var _=M.memoizedProps.style,z=_!=null&&_.hasOwnProperty("display")?_.display:null;v.style.display=z==null||typeof z=="boolean"?"":(""+z).trim()}}catch(I){Da(M,M.return,I)}}}else if(e.tag===6){if(t===null){M=e;try{M.stateNode.nodeValue=l?"":M.memoizedProps}catch(I){Da(M,M.return,I)}}}else if(e.tag===18){if(t===null){M=e;try{var R=M.stateNode;l?s2(R,!0):s2(M.stateNode,!1)}catch(I){Da(M,M.return,I)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=a.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Kr(a,t))));break;case 19:be(e,a),je(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Kr(a,n)));break;case 30:break;case 21:break;default:be(e,a),je(a)}}function je(a){var e=a.flags;if(e&2){try{for(var t,n=a.return;n!==null;){if(c1(n)){t=n;break}n=n.return}if(t==null)throw Error(s(160));switch(t.tag){case 27:var l=t.stateNode,u=to(a);Br(a,u,l);break;case 5:var f=t.stateNode;t.flags&32&&(qn(f,""),t.flags&=-33);var v=to(a);Br(a,v,f);break;case 3:case 4:var M=t.stateNode.containerInfo,K=to(a);no(a,K,M);break;default:throw Error(s(161))}}catch(O){Da(a,a.return,O)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function b1(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;b1(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function At(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)f1(a,e.alternate,e),e=e.sibling}function xn(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:Yt(4,e,e.return),xn(e);break;case 1:nt(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&s1(e,e.return,t),xn(e);break;case 27:ji(e.stateNode);case 26:case 5:nt(e,e.return),xn(e);break;case 22:e.memoizedState===null&&xn(e);break;case 30:xn(e);break;default:xn(e)}a=a.sibling}}function xt(a,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,l=a,u=e,f=u.flags;switch(u.tag){case 0:case 11:case 15:xt(l,u,t),ci(4,u);break;case 1:if(xt(l,u,t),n=u,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(K){Da(n,n.return,K)}if(n=u,l=n.updateQueue,l!==null){var v=n.stateNode;try{var M=l.shared.hiddenCallbacks;if(M!==null)for(l.shared.hiddenCallbacks=null,l=0;l<M.length;l++)Wh(M[l],v)}catch(K){Da(n,n.return,K)}}t&&f&64&&u1(u),hi(u,u.return);break;case 27:h1(u);case 26:case 5:xt(l,u,t),t&&n===null&&f&4&&o1(u),hi(u,u.return);break;case 12:xt(l,u,t);break;case 31:xt(l,u,t),t&&f&4&&y1(l,u);break;case 13:xt(l,u,t),t&&f&4&&p1(l,u);break;case 22:u.memoizedState===null&&xt(l,u,t),hi(u,u.return);break;case 30:break;default:xt(l,u,t)}e=e.sibling}}function io(a,e){var t=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(a!=null&&a.refCount++,t!=null&&Fl(t))}function ro(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&Fl(a))}function Qe(a,e,t,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)j1(a,e,t,n),e=e.sibling}function j1(a,e,t,n){var l=e.flags;switch(e.tag){case 0:case 11:case 15:Qe(a,e,t,n),l&2048&&ci(9,e);break;case 1:Qe(a,e,t,n);break;case 3:Qe(a,e,t,n),l&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&Fl(a)));break;case 12:if(l&2048){Qe(a,e,t,n),a=e.stateNode;try{var u=e.memoizedProps,f=u.id,v=u.onPostCommit;typeof v=="function"&&v(f,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(M){Da(e,e.return,M)}}else Qe(a,e,t,n);break;case 31:Qe(a,e,t,n);break;case 13:Qe(a,e,t,n);break;case 23:break;case 22:u=e.stateNode,f=e.alternate,e.memoizedState!==null?u._visibility&2?Qe(a,e,t,n):di(a,e):u._visibility&2?Qe(a,e,t,n):(u._visibility|=2,hl(a,e,t,n,(e.subtreeFlags&10256)!==0||!1)),l&2048&&io(f,e);break;case 24:Qe(a,e,t,n),l&2048&&ro(e.alternate,e);break;default:Qe(a,e,t,n)}}function hl(a,e,t,n,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=a,f=e,v=t,M=n,K=f.flags;switch(f.tag){case 0:case 11:case 15:hl(u,f,v,M,l),ci(8,f);break;case 23:break;case 22:var O=f.stateNode;f.memoizedState!==null?O._visibility&2?hl(u,f,v,M,l):di(u,f):(O._visibility|=2,hl(u,f,v,M,l)),l&&K&2048&&io(f.alternate,f);break;case 24:hl(u,f,v,M,l),l&&K&2048&&ro(f.alternate,f);break;default:hl(u,f,v,M,l)}e=e.sibling}}function di(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=a,n=e,l=n.flags;switch(n.tag){case 22:di(t,n),l&2048&&io(n.alternate,n);break;case 24:di(t,n),l&2048&&ro(n.alternate,n);break;default:di(t,n)}e=e.sibling}}var fi=8192;function dl(a,e,t){if(a.subtreeFlags&fi)for(a=a.child;a!==null;)M1(a,e,t),a=a.sibling}function M1(a,e,t){switch(a.tag){case 26:dl(a,e,t),a.flags&fi&&a.memoizedState!==null&&x0(t,Xe,a.memoizedState,a.memoizedProps);break;case 5:dl(a,e,t);break;case 3:case 4:var n=Xe;Xe=qr(a.stateNode.containerInfo),dl(a,e,t),Xe=n;break;case 22:a.memoizedState===null&&(n=a.alternate,n!==null&&n.memoizedState!==null?(n=fi,fi=16777216,dl(a,e,t),fi=n):dl(a,e,t));break;default:dl(a,e,t)}}function S1(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function mi(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var n=e[t];ne=n,x1(n,a)}S1(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)A1(a),a=a.sibling}function A1(a){switch(a.tag){case 0:case 11:case 15:mi(a),a.flags&2048&&Yt(9,a,a.return);break;case 3:mi(a);break;case 12:mi(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,zr(a)):mi(a);break;default:mi(a)}}function zr(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var n=e[t];ne=n,x1(n,a)}S1(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:Yt(8,e,e.return),zr(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,zr(e));break;default:zr(e)}a=a.sibling}}function x1(a,e){for(;ne!==null;){var t=ne;switch(t.tag){case 0:case 11:case 15:Yt(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var n=t.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Fl(t.memoizedState.cache)}if(n=t.child,n!==null)n.return=t,ne=n;else a:for(t=a;ne!==null;){n=ne;var l=n.sibling,u=n.return;if(m1(n),n===t){ne=null;break a}if(l!==null){l.return=u,ne=l;break a}ne=u}}}var Gm={getCacheForType:function(a){var e=ue(Fa),t=e.data.get(a);return t===void 0&&(t=a(),e.data.set(a,t)),t},cacheSignal:function(){return ue(Fa).controller.signal}},Hm=typeof WeakMap=="function"?WeakMap:Map,ka=0,wa=null,va=null,ja=0,Ca=0,Be=null,qt=!1,fl=!1,uo=!1,Nt=0,Ya=0,Vt=0,Nn=0,so=0,Ke=0,ml=0,gi=null,Me=null,oo=!1,Er=0,N1=0,Rr=1/0,wr=null,Zt=null,ee=0,Xt=null,gl=null,Tt=0,co=0,ho=null,T1=null,yi=0,fo=null;function ze(){return(ka&2)!==0&&ja!==0?ja&-ja:P.T!==null?bo():_c()}function k1(){if(Ke===0)if((ja&536870912)===0||Sa){var a=Ji;Ji<<=1,(Ji&3932160)===0&&(Ji=262144),Ke=a}else Ke=536870912;return a=Ce.current,a!==null&&(a.flags|=32),Ke}function Se(a,e,t){(a===wa&&(Ca===2||Ca===9)||a.cancelPendingCommit!==null)&&(yl(a,0),Qt(a,ja,Ke,!1)),Pl(a,t),((ka&2)===0||a!==wa)&&(a===wa&&((ka&2)===0&&(Nn|=t),Ya===4&&Qt(a,ja,Ke,!1)),lt(a))}function C1(a,e,t){if((ka&6)!==0)throw Error(s(327));var n=!t&&(e&127)===0&&(e&a.expiredLanes)===0||Ul(a,e),l=n?Jm(a,e):go(a,e,!0),u=n;do{if(l===0){fl&&!n&&Qt(a,e,0,!1);break}else{if(t=a.current.alternate,u&&!Lm(t)){l=go(a,e,!1),u=!1;continue}if(l===2){if(u=e,a.errorRecoveryDisabledLanes&u)var f=0;else f=a.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){e=f;a:{var v=a;l=gi;var M=v.current.memoizedState.isDehydrated;if(M&&(yl(v,f).flags|=256),f=go(v,f,!1),f!==2){if(uo&&!M){v.errorRecoveryDisabledLanes|=u,Nn|=u,l=4;break a}u=Me,Me=l,u!==null&&(Me===null?Me=u:Me.push.apply(Me,u))}l=f}if(u=!1,l!==2)continue}}if(l===1){yl(a,0),Qt(a,e,0,!0);break}a:{switch(n=a,u=l,u){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e)break;case 6:Qt(n,e,Ke,!qt);break a;case 2:Me=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Er+300-Ae(),10<l)){if(Qt(n,e,Ke,!qt),qi(n,0,!0)!==0)break a;Tt=e,n.timeoutHandle=i2(D1.bind(null,n,t,Me,wr,oo,e,Ke,Nn,ml,qt,u,"Throttled",-0,0),l);break a}D1(n,t,Me,wr,oo,e,Ke,Nn,ml,qt,u,null,-0,0)}}break}while(!0);lt(a)}function D1(a,e,t,n,l,u,f,v,M,K,O,_,z,R){if(a.timeoutHandle=-1,_=e.subtreeFlags,_&8192||(_&16785408)===16785408){_={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ht},M1(e,u,_);var I=(u&62914560)===u?Er-Ae():(u&4194048)===u?N1-Ae():0;if(I=N0(_,I),I!==null){Tt=u,a.cancelPendingCommit=I(P1.bind(null,a,e,u,t,n,l,f,v,M,O,_,null,z,R)),Qt(a,u,f,!K);return}}P1(a,e,u,t,n,l,f,v,M)}function Lm(a){for(var e=a;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var n=0;n<t.length;n++){var l=t[n],u=l.getSnapshot;l=l.value;try{if(!Te(u(),l))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Qt(a,e,t,n){e&=~so,e&=~Nn,a.suspendedLanes|=e,a.pingedLanes&=~e,n&&(a.warmLanes|=e),n=a.expirationTimes;for(var l=e;0<l;){var u=31-Ne(l),f=1<<u;n[u]=-1,l&=~f}t!==0&&Gc(a,t,e)}function Ur(){return(ka&6)===0?(pi(0),!1):!0}function mo(){if(va!==null){if(Ca===0)var a=va.return;else a=va,gt=yn=null,Ds(a),rl=null,Il=0,a=va;for(;a!==null;)r1(a.alternate,a),a=a.return;va=null}}function yl(a,e){var t=a.timeoutHandle;t!==-1&&(a.timeoutHandle=-1,u0(t)),t=a.cancelPendingCommit,t!==null&&(a.cancelPendingCommit=null,t()),Tt=0,mo(),wa=a,va=t=ft(a.current,null),ja=e,Ca=0,Be=null,qt=!1,fl=Ul(a,e),uo=!1,ml=Ke=so=Nn=Vt=Ya=0,Me=gi=null,oo=!1,(e&8)!==0&&(e|=e&32);var n=a.entangledLanes;if(n!==0)for(a=a.entanglements,n&=e;0<n;){var l=31-Ne(n),u=1<<l;e|=a[l],n&=~u}return Nt=e,nr(),t}function B1(a,e){da=null,P.H=ui,e===il||e===hr?(e=Vh(),Ca=3):e===ps?(e=Vh(),Ca=4):Ca=e===qs?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Be=e,va===null&&(Ya=1,Nr(a,Pe(e,a.current)))}function K1(){var a=Ce.current;return a===null?!0:(ja&4194048)===ja?Le===null:(ja&62914560)===ja||(ja&536870912)!==0?a===Le:!1}function z1(){var a=P.H;return P.H=ui,a===null?ui:a}function E1(){var a=P.A;return P.A=Gm,a}function Pr(){Ya=4,qt||(ja&4194048)!==ja&&Ce.current!==null||(fl=!0),(Vt&134217727)===0&&(Nn&134217727)===0||wa===null||Qt(wa,ja,Ke,!1)}function go(a,e,t){var n=ka;ka|=2;var l=z1(),u=E1();(wa!==a||ja!==e)&&(wr=null,yl(a,e)),e=!1;var f=Ya;a:do try{if(Ca!==0&&va!==null){var v=va,M=Be;switch(Ca){case 8:mo(),f=6;break a;case 3:case 2:case 9:case 6:Ce.current===null&&(e=!0);var K=Ca;if(Ca=0,Be=null,pl(a,v,M,K),t&&fl){f=0;break a}break;default:K=Ca,Ca=0,Be=null,pl(a,v,M,K)}}_m(),f=Ya;break}catch(O){B1(a,O)}while(!0);return e&&a.shellSuspendCounter++,gt=yn=null,ka=n,P.H=l,P.A=u,va===null&&(wa=null,ja=0,nr()),f}function _m(){for(;va!==null;)R1(va)}function Jm(a,e){var t=ka;ka|=2;var n=z1(),l=E1();wa!==a||ja!==e?(wr=null,Rr=Ae()+500,yl(a,e)):fl=Ul(a,e);a:do try{if(Ca!==0&&va!==null){e=va;var u=Be;e:switch(Ca){case 1:Ca=0,Be=null,pl(a,e,u,1);break;case 2:case 9:if(Yh(u)){Ca=0,Be=null,w1(e);break}e=function(){Ca!==2&&Ca!==9||wa!==a||(Ca=7),lt(a)},u.then(e,e);break a;case 3:Ca=7;break a;case 4:Ca=5;break a;case 7:Yh(u)?(Ca=0,Be=null,w1(e)):(Ca=0,Be=null,pl(a,e,u,7));break;case 5:var f=null;switch(va.tag){case 26:f=va.memoizedState;case 5:case 27:var v=va;if(f?j2(f):v.stateNode.complete){Ca=0,Be=null;var M=v.sibling;if(M!==null)va=M;else{var K=v.return;K!==null?(va=K,Or(K)):va=null}break e}}Ca=0,Be=null,pl(a,e,u,5);break;case 6:Ca=0,Be=null,pl(a,e,u,6);break;case 8:mo(),Ya=6;break a;default:throw Error(s(462))}}Ym();break}catch(O){B1(a,O)}while(!0);return gt=yn=null,P.H=n,P.A=l,ka=t,va!==null?0:(wa=null,ja=0,nr(),Ya)}function Ym(){for(;va!==null&&!ff();)R1(va)}function R1(a){var e=l1(a.alternate,a,Nt);a.memoizedProps=a.pendingProps,e===null?Or(a):va=e}function w1(a){var e=a,t=e.alternate;switch(e.tag){case 15:case 0:e=$d(t,e,e.pendingProps,e.type,void 0,ja);break;case 11:e=$d(t,e,e.pendingProps,e.type.render,e.ref,ja);break;case 5:Ds(e);default:r1(t,e),e=va=Eh(e,Nt),e=l1(t,e,Nt)}a.memoizedProps=a.pendingProps,e===null?Or(a):va=e}function pl(a,e,t,n){gt=yn=null,Ds(e),rl=null,Il=0;var l=e.return;try{if(zm(a,l,e,t,ja)){Ya=1,Nr(a,Pe(t,a.current)),va=null;return}}catch(u){if(l!==null)throw va=l,u;Ya=1,Nr(a,Pe(t,a.current)),va=null;return}e.flags&32768?(Sa||n===1?a=!0:fl||(ja&536870912)!==0?a=!1:(qt=a=!0,(n===2||n===9||n===3||n===6)&&(n=Ce.current,n!==null&&n.tag===13&&(n.flags|=16384))),U1(e,a)):Or(e)}function Or(a){var e=a;do{if((e.flags&32768)!==0){U1(e,qt);return}a=e.return;var t=wm(e.alternate,e,Nt);if(t!==null){va=t;return}if(e=e.sibling,e!==null){va=e;return}va=e=a}while(e!==null);Ya===0&&(Ya=5)}function U1(a,e){do{var t=Um(a.alternate,a);if(t!==null){t.flags&=32767,va=t;return}if(t=a.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(a=a.sibling,a!==null)){va=a;return}va=a=t}while(a!==null);Ya=6,va=null}function P1(a,e,t,n,l,u,f,v,M){a.cancelPendingCommit=null;do Gr();while(ee!==0);if((ka&6)!==0)throw Error(s(327));if(e!==null){if(e===a.current)throw Error(s(177));if(u=e.lanes|e.childLanes,u|=ts,Af(a,t,u,f,v,M),a===wa&&(va=wa=null,ja=0),gl=e,Xt=a,Tt=t,co=u,ho=l,T1=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,Xm(Li,function(){return _1(),null})):(a.callbackNode=null,a.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=P.T,P.T=null,l=W.p,W.p=2,f=ka,ka|=4;try{Pm(a,e,t)}finally{ka=f,W.p=l,P.T=n}}ee=1,O1(),G1(),H1()}}function O1(){if(ee===1){ee=0;var a=Xt,e=gl,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=P.T,P.T=null;var n=W.p;W.p=2;var l=ka;ka|=4;try{v1(e,a);var u=ko,f=xh(a.containerInfo),v=u.focusedElem,M=u.selectionRange;if(f!==v&&v&&v.ownerDocument&&Ah(v.ownerDocument.documentElement,v)){if(M!==null&&Fu(v)){var K=M.start,O=M.end;if(O===void 0&&(O=K),"selectionStart"in v)v.selectionStart=K,v.selectionEnd=Math.min(O,v.value.length);else{var _=v.ownerDocument||document,z=_&&_.defaultView||window;if(z.getSelection){var R=z.getSelection(),I=v.textContent.length,sa=Math.min(M.start,I),Ra=M.end===void 0?sa:Math.min(M.end,I);!R.extend&&sa>Ra&&(f=Ra,Ra=sa,sa=f);var T=Sh(v,sa),x=Sh(v,Ra);if(T&&x&&(R.rangeCount!==1||R.anchorNode!==T.node||R.anchorOffset!==T.offset||R.focusNode!==x.node||R.focusOffset!==x.offset)){var D=_.createRange();D.setStart(T.node,T.offset),R.removeAllRanges(),sa>Ra?(R.addRange(D),R.extend(x.node,x.offset)):(D.setEnd(x.node,x.offset),R.addRange(D))}}}}for(_=[],R=v;R=R.parentNode;)R.nodeType===1&&_.push({element:R,left:R.scrollLeft,top:R.scrollTop});for(typeof v.focus=="function"&&v.focus(),v=0;v<_.length;v++){var L=_[v];L.element.scrollLeft=L.left,L.element.scrollTop=L.top}}Fr=!!To,ko=To=null}finally{ka=l,W.p=n,P.T=t}}a.current=e,ee=2}}function G1(){if(ee===2){ee=0;var a=Xt,e=gl,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=P.T,P.T=null;var n=W.p;W.p=2;var l=ka;ka|=4;try{f1(a,e.alternate,e)}finally{ka=l,W.p=n,P.T=t}}ee=3}}function H1(){if(ee===4||ee===3){ee=0,mf();var a=Xt,e=gl,t=Tt,n=T1;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?ee=5:(ee=0,gl=Xt=null,L1(a,a.pendingLanes));var l=a.pendingLanes;if(l===0&&(Zt=null),zu(t),e=e.stateNode,xe&&typeof xe.onCommitFiberRoot=="function")try{xe.onCommitFiberRoot(wl,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=P.T,l=W.p,W.p=2,P.T=null;try{for(var u=a.onRecoverableError,f=0;f<n.length;f++){var v=n[f];u(v.value,{componentStack:v.stack})}}finally{P.T=e,W.p=l}}(Tt&3)!==0&&Gr(),lt(a),l=a.pendingLanes,(t&261930)!==0&&(l&42)!==0?a===fo?yi++:(yi=0,fo=a):yi=0,pi(0)}}function L1(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,Fl(e)))}function Gr(){return O1(),G1(),H1(),_1()}function _1(){if(ee!==5)return!1;var a=Xt,e=co;co=0;var t=zu(Tt),n=P.T,l=W.p;try{W.p=32>t?32:t,P.T=null,t=ho,ho=null;var u=Xt,f=Tt;if(ee=0,gl=Xt=null,Tt=0,(ka&6)!==0)throw Error(s(331));var v=ka;if(ka|=4,A1(u.current),j1(u,u.current,f,t),ka=v,pi(0,!1),xe&&typeof xe.onPostCommitFiberRoot=="function")try{xe.onPostCommitFiberRoot(wl,u)}catch{}return!0}finally{W.p=l,P.T=n,L1(a,e)}}function J1(a,e,t){e=Pe(t,e),e=Ys(a.stateNode,e,2),a=Lt(a,e,2),a!==null&&(Pl(a,2),lt(a))}function Da(a,e,t){if(a.tag===3)J1(a,a,t);else for(;e!==null;){if(e.tag===3){J1(e,a,t);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Zt===null||!Zt.has(n))){a=Pe(t,a),t=Yd(2),n=Lt(e,t,2),n!==null&&(qd(t,n,e,a),Pl(n,2),lt(n));break}}e=e.return}}function yo(a,e,t){var n=a.pingCache;if(n===null){n=a.pingCache=new Hm;var l=new Set;n.set(e,l)}else l=n.get(e),l===void 0&&(l=new Set,n.set(e,l));l.has(t)||(uo=!0,l.add(t),a=qm.bind(null,a,e,t),e.then(a,a))}function qm(a,e,t){var n=a.pingCache;n!==null&&n.delete(e),a.pingedLanes|=a.suspendedLanes&t,a.warmLanes&=~t,wa===a&&(ja&t)===t&&(Ya===4||Ya===3&&(ja&62914560)===ja&&300>Ae()-Er?(ka&2)===0&&yl(a,0):so|=t,ml===ja&&(ml=0)),lt(a)}function Y1(a,e){e===0&&(e=Oc()),a=fn(a,e),a!==null&&(Pl(a,e),lt(a))}function Vm(a){var e=a.memoizedState,t=0;e!==null&&(t=e.retryLane),Y1(a,t)}function Zm(a,e){var t=0;switch(a.tag){case 31:case 13:var n=a.stateNode,l=a.memoizedState;l!==null&&(t=l.retryLane);break;case 19:n=a.stateNode;break;case 22:n=a.stateNode._retryCache;break;default:throw Error(s(314))}n!==null&&n.delete(e),Y1(a,t)}function Xm(a,e){return Cu(a,e)}var Hr=null,vl=null,po=!1,Lr=!1,vo=!1,Wt=0;function lt(a){a!==vl&&a.next===null&&(vl===null?Hr=vl=a:vl=vl.next=a),Lr=!0,po||(po=!0,Wm())}function pi(a,e){if(!vo&&Lr){vo=!0;do for(var t=!1,n=Hr;n!==null;){if(a!==0){var l=n.pendingLanes;if(l===0)var u=0;else{var f=n.suspendedLanes,v=n.pingedLanes;u=(1<<31-Ne(42|a)+1)-1,u&=l&~(f&~v),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(t=!0,X1(n,u))}else u=ja,u=qi(n,n===wa?u:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(u&3)===0||Ul(n,u)||(t=!0,X1(n,u));n=n.next}while(t);vo=!1}}function Qm(){q1()}function q1(){Lr=po=!1;var a=0;Wt!==0&&r0()&&(a=Wt);for(var e=Ae(),t=null,n=Hr;n!==null;){var l=n.next,u=V1(n,e);u===0?(n.next=null,t===null?Hr=l:t.next=l,l===null&&(vl=t)):(t=n,(a!==0||(u&3)!==0)&&(Lr=!0)),n=l}ee!==0&&ee!==5||pi(a),Wt!==0&&(Wt=0)}function V1(a,e){for(var t=a.suspendedLanes,n=a.pingedLanes,l=a.expirationTimes,u=a.pendingLanes&-62914561;0<u;){var f=31-Ne(u),v=1<<f,M=l[f];M===-1?((v&t)===0||(v&n)!==0)&&(l[f]=Sf(v,e)):M<=e&&(a.expiredLanes|=v),u&=~v}if(e=wa,t=ja,t=qi(a,a===e?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n=a.callbackNode,t===0||a===e&&(Ca===2||Ca===9)||a.cancelPendingCommit!==null)return n!==null&&n!==null&&Du(n),a.callbackNode=null,a.callbackPriority=0;if((t&3)===0||Ul(a,t)){if(e=t&-t,e===a.callbackPriority)return e;switch(n!==null&&Du(n),zu(t)){case 2:case 8:t=Uc;break;case 32:t=Li;break;case 268435456:t=Pc;break;default:t=Li}return n=Z1.bind(null,a),t=Cu(t,n),a.callbackPriority=e,a.callbackNode=t,e}return n!==null&&n!==null&&Du(n),a.callbackPriority=2,a.callbackNode=null,2}function Z1(a,e){if(ee!==0&&ee!==5)return a.callbackNode=null,a.callbackPriority=0,null;var t=a.callbackNode;if(Gr()&&a.callbackNode!==t)return null;var n=ja;return n=qi(a,a===wa?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n===0?null:(C1(a,n,e),V1(a,Ae()),a.callbackNode!=null&&a.callbackNode===t?Z1.bind(null,a):null)}function X1(a,e){if(Gr())return null;C1(a,e,!0)}function Wm(){s0(function(){(ka&6)!==0?Cu(wc,Qm):q1()})}function bo(){if(Wt===0){var a=nl;a===0&&(a=_i,_i<<=1,(_i&261888)===0&&(_i=256)),Wt=a}return Wt}function Q1(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:Qi(""+a)}function W1(a,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,a.id&&t.setAttribute("form",a.id),e.parentNode.insertBefore(t,e),a=new FormData(a),t.parentNode.removeChild(t),a}function Fm(a,e,t,n,l){if(e==="submit"&&t&&t.stateNode===l){var u=Q1((l[ye]||null).action),f=n.submitter;f&&(e=(e=f[ye]||null)?Q1(e.formAction):f.getAttribute("formAction"),e!==null&&(u=e,f=null));var v=new Ii("action","action",null,n,l);a.push({event:v,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Wt!==0){var M=f?W1(l,f):new FormData(l);Os(t,{pending:!0,data:M,method:l.method,action:u},null,M)}}else typeof u=="function"&&(v.preventDefault(),M=f?W1(l,f):new FormData(l),Os(t,{pending:!0,data:M,method:l.method,action:u},u,M))},currentTarget:l}]})}}for(var jo=0;jo<es.length;jo++){var Mo=es[jo],$m=Mo.toLowerCase(),Im=Mo[0].toUpperCase()+Mo.slice(1);Ze($m,"on"+Im)}Ze(kh,"onAnimationEnd"),Ze(Ch,"onAnimationIteration"),Ze(Dh,"onAnimationStart"),Ze("dblclick","onDoubleClick"),Ze("focusin","onFocus"),Ze("focusout","onBlur"),Ze(gm,"onTransitionRun"),Ze(ym,"onTransitionStart"),Ze(pm,"onTransitionCancel"),Ze(Bh,"onTransitionEnd"),Jn("onMouseEnter",["mouseout","mouseover"]),Jn("onMouseLeave",["mouseout","mouseover"]),Jn("onPointerEnter",["pointerout","pointerover"]),Jn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),a0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vi));function F1(a,e){e=(e&4)!==0;for(var t=0;t<a.length;t++){var n=a[t],l=n.event;n=n.listeners;a:{var u=void 0;if(e)for(var f=n.length-1;0<=f;f--){var v=n[f],M=v.instance,K=v.currentTarget;if(v=v.listener,M!==u&&l.isPropagationStopped())break a;u=v,l.currentTarget=K;try{u(l)}catch(O){tr(O)}l.currentTarget=null,u=M}else for(f=0;f<n.length;f++){if(v=n[f],M=v.instance,K=v.currentTarget,v=v.listener,M!==u&&l.isPropagationStopped())break a;u=v,l.currentTarget=K;try{u(l)}catch(O){tr(O)}l.currentTarget=null,u=M}}}}function ba(a,e){var t=e[Eu];t===void 0&&(t=e[Eu]=new Set);var n=a+"__bubble";t.has(n)||($1(e,a,2,!1),t.add(n))}function So(a,e,t){var n=0;e&&(n|=4),$1(t,a,n,e)}var _r="_reactListening"+Math.random().toString(36).slice(2);function Ao(a){if(!a[_r]){a[_r]=!0,qc.forEach(function(t){t!=="selectionchange"&&(a0.has(t)||So(t,!1,a),So(t,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[_r]||(e[_r]=!0,So("selectionchange",!1,e))}}function $1(a,e,t,n){switch(k2(e)){case 2:var l=C0;break;case 8:l=D0;break;default:l=Oo}t=l.bind(null,e,t,a),l=void 0,!_u||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),n?l!==void 0?a.addEventListener(e,t,{capture:!0,passive:l}):a.addEventListener(e,t,!0):l!==void 0?a.addEventListener(e,t,{passive:l}):a.addEventListener(e,t,!1)}function xo(a,e,t,n,l){var u=n;if((e&1)===0&&(e&2)===0&&n!==null)a:for(;;){if(n===null)return;var f=n.tag;if(f===3||f===4){var v=n.stateNode.containerInfo;if(v===l)break;if(f===4)for(f=n.return;f!==null;){var M=f.tag;if((M===3||M===4)&&f.stateNode.containerInfo===l)return;f=f.return}for(;v!==null;){if(f=Hn(v),f===null)return;if(M=f.tag,M===5||M===6||M===26||M===27){n=u=f;continue a}v=v.parentNode}}n=n.return}nh(function(){var K=u,O=Hu(t),_=[];a:{var z=Kh.get(a);if(z!==void 0){var R=Ii,I=a;switch(a){case"keypress":if(Fi(t)===0)break a;case"keydown":case"keyup":R=Zf;break;case"focusin":I="focus",R=Vu;break;case"focusout":I="blur",R=Vu;break;case"beforeblur":case"afterblur":R=Vu;break;case"click":if(t.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":R=rh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":R=wf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":R=Wf;break;case kh:case Ch:case Dh:R=Of;break;case Bh:R=$f;break;case"scroll":case"scrollend":R=Ef;break;case"wheel":R=am;break;case"copy":case"cut":case"paste":R=Hf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":R=sh;break;case"toggle":case"beforetoggle":R=tm}var sa=(e&4)!==0,Ra=!sa&&(a==="scroll"||a==="scrollend"),T=sa?z!==null?z+"Capture":null:z;sa=[];for(var x=K,D;x!==null;){var L=x;if(D=L.stateNode,L=L.tag,L!==5&&L!==26&&L!==27||D===null||T===null||(L=Hl(x,T),L!=null&&sa.push(bi(x,L,D))),Ra)break;x=x.return}0<sa.length&&(z=new R(z,I,null,t,O),_.push({event:z,listeners:sa}))}}if((e&7)===0){a:{if(z=a==="mouseover"||a==="pointerover",R=a==="mouseout"||a==="pointerout",z&&t!==Gu&&(I=t.relatedTarget||t.fromElement)&&(Hn(I)||I[Gn]))break a;if((R||z)&&(z=O.window===O?O:(z=O.ownerDocument)?z.defaultView||z.parentWindow:window,R?(I=t.relatedTarget||t.toElement,R=K,I=I?Hn(I):null,I!==null&&(Ra=d(I),sa=I.tag,I!==Ra||sa!==5&&sa!==27&&sa!==6)&&(I=null)):(R=null,I=K),R!==I)){if(sa=rh,L="onMouseLeave",T="onMouseEnter",x="mouse",(a==="pointerout"||a==="pointerover")&&(sa=sh,L="onPointerLeave",T="onPointerEnter",x="pointer"),Ra=R==null?z:Gl(R),D=I==null?z:Gl(I),z=new sa(L,x+"leave",R,t,O),z.target=Ra,z.relatedTarget=D,L=null,Hn(O)===K&&(sa=new sa(T,x+"enter",I,t,O),sa.target=D,sa.relatedTarget=Ra,L=sa),Ra=L,R&&I)e:{for(sa=e0,T=R,x=I,D=0,L=T;L;L=sa(L))D++;L=0;for(var ra=x;ra;ra=sa(ra))L++;for(;0<D-L;)T=sa(T),D--;for(;0<L-D;)x=sa(x),L--;for(;D--;){if(T===x||x!==null&&T===x.alternate){sa=T;break e}T=sa(T),x=sa(x)}sa=null}else sa=null;R!==null&&I1(_,z,R,sa,!1),I!==null&&Ra!==null&&I1(_,Ra,I,sa,!0)}}a:{if(z=K?Gl(K):window,R=z.nodeName&&z.nodeName.toLowerCase(),R==="select"||R==="input"&&z.type==="file")var Na=yh;else if(mh(z))if(ph)Na=dm;else{Na=cm;var ta=om}else R=z.nodeName,!R||R.toLowerCase()!=="input"||z.type!=="checkbox"&&z.type!=="radio"?K&&Ou(K.elementType)&&(Na=yh):Na=hm;if(Na&&(Na=Na(a,K))){gh(_,Na,t,O);break a}ta&&ta(a,z,K),a==="focusout"&&K&&z.type==="number"&&K.memoizedProps.value!=null&&Pu(z,"number",z.value)}switch(ta=K?Gl(K):window,a){case"focusin":(mh(ta)||ta.contentEditable==="true")&&(Qn=ta,$u=K,Xl=null);break;case"focusout":Xl=$u=Qn=null;break;case"mousedown":Iu=!0;break;case"contextmenu":case"mouseup":case"dragend":Iu=!1,Nh(_,t,O);break;case"selectionchange":if(mm)break;case"keydown":case"keyup":Nh(_,t,O)}var ma;if(Xu)a:{switch(a){case"compositionstart":var Ma="onCompositionStart";break a;case"compositionend":Ma="onCompositionEnd";break a;case"compositionupdate":Ma="onCompositionUpdate";break a}Ma=void 0}else Xn?dh(a,t)&&(Ma="onCompositionEnd"):a==="keydown"&&t.keyCode===229&&(Ma="onCompositionStart");Ma&&(oh&&t.locale!=="ko"&&(Xn||Ma!=="onCompositionStart"?Ma==="onCompositionEnd"&&Xn&&(ma=lh()):(Rt=O,Ju="value"in Rt?Rt.value:Rt.textContent,Xn=!0)),ta=Jr(K,Ma),0<ta.length&&(Ma=new uh(Ma,a,null,t,O),_.push({event:Ma,listeners:ta}),ma?Ma.data=ma:(ma=fh(t),ma!==null&&(Ma.data=ma)))),(ma=lm?im(a,t):rm(a,t))&&(Ma=Jr(K,"onBeforeInput"),0<Ma.length&&(ta=new uh("onBeforeInput","beforeinput",null,t,O),_.push({event:ta,listeners:Ma}),ta.data=ma)),Fm(_,a,K,t,O)}F1(_,e)})}function bi(a,e,t){return{instance:a,listener:e,currentTarget:t}}function Jr(a,e){for(var t=e+"Capture",n=[];a!==null;){var l=a,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=Hl(a,t),l!=null&&n.unshift(bi(a,l,u)),l=Hl(a,e),l!=null&&n.push(bi(a,l,u))),a.tag===3)return n;a=a.return}return[]}function e0(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function I1(a,e,t,n,l){for(var u=e._reactName,f=[];t!==null&&t!==n;){var v=t,M=v.alternate,K=v.stateNode;if(v=v.tag,M!==null&&M===n)break;v!==5&&v!==26&&v!==27||K===null||(M=K,l?(K=Hl(t,u),K!=null&&f.unshift(bi(t,K,M))):l||(K=Hl(t,u),K!=null&&f.push(bi(t,K,M)))),t=t.return}f.length!==0&&a.push({event:e,listeners:f})}var t0=/\r\n?/g,n0=/\u0000|\uFFFD/g;function a2(a){return(typeof a=="string"?a:""+a).replace(t0,`
`).replace(n0,"")}function e2(a,e){return e=a2(e),a2(a)===e}function Ea(a,e,t,n,l,u){switch(t){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||qn(a,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&qn(a,""+n);break;case"className":Zi(a,"class",n);break;case"tabIndex":Zi(a,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Zi(a,t,n);break;case"style":eh(a,n,u);break;case"data":if(e!=="object"){Zi(a,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||t!=="href")){a.removeAttribute(t);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(t);break}n=Qi(""+n),a.setAttribute(t,n);break;case"action":case"formAction":if(typeof n=="function"){a.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(t==="formAction"?(e!=="input"&&Ea(a,e,"name",l.name,l,null),Ea(a,e,"formEncType",l.formEncType,l,null),Ea(a,e,"formMethod",l.formMethod,l,null),Ea(a,e,"formTarget",l.formTarget,l,null)):(Ea(a,e,"encType",l.encType,l,null),Ea(a,e,"method",l.method,l,null),Ea(a,e,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(t);break}n=Qi(""+n),a.setAttribute(t,n);break;case"onClick":n!=null&&(a.onclick=ht);break;case"onScroll":n!=null&&ba("scroll",a);break;case"onScrollEnd":n!=null&&ba("scrollend",a);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(s(61));if(t=n.__html,t!=null){if(l.children!=null)throw Error(s(60));a.innerHTML=t}}break;case"multiple":a.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":a.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){a.removeAttribute("xlink:href");break}t=Qi(""+n),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,""+n):a.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,""):a.removeAttribute(t);break;case"capture":case"download":n===!0?a.setAttribute(t,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,n):a.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?a.setAttribute(t,n):a.removeAttribute(t);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?a.removeAttribute(t):a.setAttribute(t,n);break;case"popover":ba("beforetoggle",a),ba("toggle",a),Vi(a,"popover",n);break;case"xlinkActuate":ct(a,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ct(a,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ct(a,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ct(a,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ct(a,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ct(a,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ct(a,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ct(a,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ct(a,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Vi(a,"is",n);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=Kf.get(t)||t,Vi(a,t,n))}}function No(a,e,t,n,l,u){switch(t){case"style":eh(a,n,u);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(s(61));if(t=n.__html,t!=null){if(l.children!=null)throw Error(s(60));a.innerHTML=t}}break;case"children":typeof n=="string"?qn(a,n):(typeof n=="number"||typeof n=="bigint")&&qn(a,""+n);break;case"onScroll":n!=null&&ba("scroll",a);break;case"onScrollEnd":n!=null&&ba("scrollend",a);break;case"onClick":n!=null&&(a.onclick=ht);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Vc.hasOwnProperty(t))a:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),e=t.slice(2,l?t.length-7:void 0),u=a[ye]||null,u=u!=null?u[t]:null,typeof u=="function"&&a.removeEventListener(e,u,l),typeof n=="function")){typeof u!="function"&&u!==null&&(t in a?a[t]=null:a.hasAttribute(t)&&a.removeAttribute(t)),a.addEventListener(e,n,l);break a}t in a?a[t]=n:n===!0?a.setAttribute(t,""):Vi(a,t,n)}}}function oe(a,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ba("error",a),ba("load",a);var n=!1,l=!1,u;for(u in t)if(t.hasOwnProperty(u)){var f=t[u];if(f!=null)switch(u){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ea(a,e,u,f,t,null)}}l&&Ea(a,e,"srcSet",t.srcSet,t,null),n&&Ea(a,e,"src",t.src,t,null);return;case"input":ba("invalid",a);var v=u=f=l=null,M=null,K=null;for(n in t)if(t.hasOwnProperty(n)){var O=t[n];if(O!=null)switch(n){case"name":l=O;break;case"type":f=O;break;case"checked":M=O;break;case"defaultChecked":K=O;break;case"value":u=O;break;case"defaultValue":v=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(s(137,e));break;default:Ea(a,e,n,O,t,null)}}Fc(a,u,v,M,K,f,l,!1);return;case"select":ba("invalid",a),n=f=u=null;for(l in t)if(t.hasOwnProperty(l)&&(v=t[l],v!=null))switch(l){case"value":u=v;break;case"defaultValue":f=v;break;case"multiple":n=v;default:Ea(a,e,l,v,t,null)}e=u,t=f,a.multiple=!!n,e!=null?Yn(a,!!n,e,!1):t!=null&&Yn(a,!!n,t,!0);return;case"textarea":ba("invalid",a),u=l=n=null;for(f in t)if(t.hasOwnProperty(f)&&(v=t[f],v!=null))switch(f){case"value":n=v;break;case"defaultValue":l=v;break;case"children":u=v;break;case"dangerouslySetInnerHTML":if(v!=null)throw Error(s(91));break;default:Ea(a,e,f,v,t,null)}Ic(a,n,l,u);return;case"option":for(M in t)t.hasOwnProperty(M)&&(n=t[M],n!=null)&&(M==="selected"?a.selected=n&&typeof n!="function"&&typeof n!="symbol":Ea(a,e,M,n,t,null));return;case"dialog":ba("beforetoggle",a),ba("toggle",a),ba("cancel",a),ba("close",a);break;case"iframe":case"object":ba("load",a);break;case"video":case"audio":for(n=0;n<vi.length;n++)ba(vi[n],a);break;case"image":ba("error",a),ba("load",a);break;case"details":ba("toggle",a);break;case"embed":case"source":case"link":ba("error",a),ba("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in t)if(t.hasOwnProperty(K)&&(n=t[K],n!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ea(a,e,K,n,t,null)}return;default:if(Ou(e)){for(O in t)t.hasOwnProperty(O)&&(n=t[O],n!==void 0&&No(a,e,O,n,t,void 0));return}}for(v in t)t.hasOwnProperty(v)&&(n=t[v],n!=null&&Ea(a,e,v,n,t,null))}function l0(a,e,t,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,f=null,v=null,M=null,K=null,O=null;for(R in t){var _=t[R];if(t.hasOwnProperty(R)&&_!=null)switch(R){case"checked":break;case"value":break;case"defaultValue":M=_;default:n.hasOwnProperty(R)||Ea(a,e,R,null,n,_)}}for(var z in n){var R=n[z];if(_=t[z],n.hasOwnProperty(z)&&(R!=null||_!=null))switch(z){case"type":u=R;break;case"name":l=R;break;case"checked":K=R;break;case"defaultChecked":O=R;break;case"value":f=R;break;case"defaultValue":v=R;break;case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(137,e));break;default:R!==_&&Ea(a,e,z,R,n,_)}}Uu(a,f,v,M,K,O,u,l);return;case"select":R=f=v=z=null;for(u in t)if(M=t[u],t.hasOwnProperty(u)&&M!=null)switch(u){case"value":break;case"multiple":R=M;default:n.hasOwnProperty(u)||Ea(a,e,u,null,n,M)}for(l in n)if(u=n[l],M=t[l],n.hasOwnProperty(l)&&(u!=null||M!=null))switch(l){case"value":z=u;break;case"defaultValue":v=u;break;case"multiple":f=u;default:u!==M&&Ea(a,e,l,u,n,M)}e=v,t=f,n=R,z!=null?Yn(a,!!t,z,!1):!!n!=!!t&&(e!=null?Yn(a,!!t,e,!0):Yn(a,!!t,t?[]:"",!1));return;case"textarea":R=z=null;for(v in t)if(l=t[v],t.hasOwnProperty(v)&&l!=null&&!n.hasOwnProperty(v))switch(v){case"value":break;case"children":break;default:Ea(a,e,v,null,n,l)}for(f in n)if(l=n[f],u=t[f],n.hasOwnProperty(f)&&(l!=null||u!=null))switch(f){case"value":z=l;break;case"defaultValue":R=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==u&&Ea(a,e,f,l,n,u)}$c(a,z,R);return;case"option":for(var I in t)z=t[I],t.hasOwnProperty(I)&&z!=null&&!n.hasOwnProperty(I)&&(I==="selected"?a.selected=!1:Ea(a,e,I,null,n,z));for(M in n)z=n[M],R=t[M],n.hasOwnProperty(M)&&z!==R&&(z!=null||R!=null)&&(M==="selected"?a.selected=z&&typeof z!="function"&&typeof z!="symbol":Ea(a,e,M,z,n,R));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var sa in t)z=t[sa],t.hasOwnProperty(sa)&&z!=null&&!n.hasOwnProperty(sa)&&Ea(a,e,sa,null,n,z);for(K in n)if(z=n[K],R=t[K],n.hasOwnProperty(K)&&z!==R&&(z!=null||R!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(s(137,e));break;default:Ea(a,e,K,z,n,R)}return;default:if(Ou(e)){for(var Ra in t)z=t[Ra],t.hasOwnProperty(Ra)&&z!==void 0&&!n.hasOwnProperty(Ra)&&No(a,e,Ra,void 0,n,z);for(O in n)z=n[O],R=t[O],!n.hasOwnProperty(O)||z===R||z===void 0&&R===void 0||No(a,e,O,z,n,R);return}}for(var T in t)z=t[T],t.hasOwnProperty(T)&&z!=null&&!n.hasOwnProperty(T)&&Ea(a,e,T,null,n,z);for(_ in n)z=n[_],R=t[_],!n.hasOwnProperty(_)||z===R||z==null&&R==null||Ea(a,e,_,z,n,R)}function t2(a){switch(a){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function i0(){if(typeof performance.getEntriesByType=="function"){for(var a=0,e=0,t=performance.getEntriesByType("resource"),n=0;n<t.length;n++){var l=t[n],u=l.transferSize,f=l.initiatorType,v=l.duration;if(u&&v&&t2(f)){for(f=0,v=l.responseEnd,n+=1;n<t.length;n++){var M=t[n],K=M.startTime;if(K>v)break;var O=M.transferSize,_=M.initiatorType;O&&t2(_)&&(M=M.responseEnd,f+=O*(M<v?1:(v-K)/(M-K)))}if(--n,e+=8*(u+f)/(l.duration/1e3),a++,10<a)break}}if(0<a)return e/a/1e6}return navigator.connection&&(a=navigator.connection.downlink,typeof a=="number")?a:5}var To=null,ko=null;function Yr(a){return a.nodeType===9?a:a.ownerDocument}function n2(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function l2(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function Co(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Do=null;function r0(){var a=window.event;return a&&a.type==="popstate"?a===Do?!1:(Do=a,!0):(Do=null,!1)}var i2=typeof setTimeout=="function"?setTimeout:void 0,u0=typeof clearTimeout=="function"?clearTimeout:void 0,r2=typeof Promise=="function"?Promise:void 0,s0=typeof queueMicrotask=="function"?queueMicrotask:typeof r2<"u"?function(a){return r2.resolve(null).then(a).catch(o0)}:i2;function o0(a){setTimeout(function(){throw a})}function Ft(a){return a==="head"}function u2(a,e){var t=e,n=0;do{var l=t.nextSibling;if(a.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(n===0){a.removeChild(l),Sl(e);return}n--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")n++;else if(t==="html")ji(a.ownerDocument.documentElement);else if(t==="head"){t=a.ownerDocument.head,ji(t);for(var u=t.firstChild;u;){var f=u.nextSibling,v=u.nodeName;u[Ol]||v==="SCRIPT"||v==="STYLE"||v==="LINK"&&u.rel.toLowerCase()==="stylesheet"||t.removeChild(u),u=f}}else t==="body"&&ji(a.ownerDocument.body);t=l}while(t);Sl(e)}function s2(a,e){var t=a;a=0;do{var n=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),n&&n.nodeType===8)if(t=n.data,t==="/$"){if(a===0)break;a--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||a++;t=n}while(t)}function Bo(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Bo(t),Ru(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}a.removeChild(t)}}function c0(a,e,t,n){for(;a.nodeType===1;){var l=t;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(n){if(!a[Ol])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(u=a.getAttribute("rel"),u==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(u!==l.rel||a.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||a.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||a.getAttribute("title")!==(l.title==null?null:l.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(u=a.getAttribute("src"),(u!==(l.src==null?null:l.src)||a.getAttribute("type")!==(l.type==null?null:l.type)||a.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&a.getAttribute("name")===u)return a}else return a;if(a=_e(a.nextSibling),a===null)break}return null}function h0(a,e,t){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!t||(a=_e(a.nextSibling),a===null))return null;return a}function o2(a,e){for(;a.nodeType!==8;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!e||(a=_e(a.nextSibling),a===null))return null;return a}function Ko(a){return a.data==="$?"||a.data==="$~"}function zo(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState!=="loading"}function d0(a,e){var t=a.ownerDocument;if(a.data==="$~")a._reactRetry=e;else if(a.data!=="$?"||t.readyState!=="loading")e();else{var n=function(){e(),t.removeEventListener("DOMContentLoaded",n)};t.addEventListener("DOMContentLoaded",n),a._reactRetry=n}}function _e(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return a}var Eo=null;function c2(a){a=a.nextSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="/$"||t==="/&"){if(e===0)return _e(a.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}a=a.nextSibling}return null}function h2(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return a;e--}else t!=="/$"&&t!=="/&"||e++}a=a.previousSibling}return null}function d2(a,e,t){switch(e=Yr(t),a){case"html":if(a=e.documentElement,!a)throw Error(s(452));return a;case"head":if(a=e.head,!a)throw Error(s(453));return a;case"body":if(a=e.body,!a)throw Error(s(454));return a;default:throw Error(s(451))}}function ji(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Ru(a)}var Je=new Map,f2=new Set;function qr(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var kt=W.d;W.d={f:f0,r:m0,D:g0,C:y0,L:p0,m:v0,X:j0,S:b0,M:M0};function f0(){var a=kt.f(),e=Ur();return a||e}function m0(a){var e=Ln(a);e!==null&&e.tag===5&&e.type==="form"?Bd(e):kt.r(a)}var bl=typeof document>"u"?null:document;function m2(a,e,t){var n=bl;if(n&&typeof e=="string"&&e){var l=we(e);l='link[rel="'+a+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),f2.has(l)||(f2.add(l),a={rel:a,crossOrigin:t,href:e},n.querySelector(l)===null&&(e=n.createElement("link"),oe(e,"link",a),te(e),n.head.appendChild(e)))}}function g0(a){kt.D(a),m2("dns-prefetch",a,null)}function y0(a,e){kt.C(a,e),m2("preconnect",a,e)}function p0(a,e,t){kt.L(a,e,t);var n=bl;if(n&&a&&e){var l='link[rel="preload"][as="'+we(e)+'"]';e==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+we(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+we(t.imageSizes)+'"]')):l+='[href="'+we(a)+'"]';var u=l;switch(e){case"style":u=jl(a);break;case"script":u=Ml(a)}Je.has(u)||(a=j({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:a,as:e},t),Je.set(u,a),n.querySelector(l)!==null||e==="style"&&n.querySelector(Mi(u))||e==="script"&&n.querySelector(Si(u))||(e=n.createElement("link"),oe(e,"link",a),te(e),n.head.appendChild(e)))}}function v0(a,e){kt.m(a,e);var t=bl;if(t&&a){var n=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+we(n)+'"][href="'+we(a)+'"]',u=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ml(a)}if(!Je.has(u)&&(a=j({rel:"modulepreload",href:a},e),Je.set(u,a),t.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Si(u)))return}n=t.createElement("link"),oe(n,"link",a),te(n),t.head.appendChild(n)}}}function b0(a,e,t){kt.S(a,e,t);var n=bl;if(n&&a){var l=_n(n).hoistableStyles,u=jl(a);e=e||"default";var f=l.get(u);if(!f){var v={loading:0,preload:null};if(f=n.querySelector(Mi(u)))v.loading=5;else{a=j({rel:"stylesheet",href:a,"data-precedence":e},t),(t=Je.get(u))&&Ro(a,t);var M=f=n.createElement("link");te(M),oe(M,"link",a),M._p=new Promise(function(K,O){M.onload=K,M.onerror=O}),M.addEventListener("load",function(){v.loading|=1}),M.addEventListener("error",function(){v.loading|=2}),v.loading|=4,Vr(f,e,n)}f={type:"stylesheet",instance:f,count:1,state:v},l.set(u,f)}}}function j0(a,e){kt.X(a,e);var t=bl;if(t&&a){var n=_n(t).hoistableScripts,l=Ml(a),u=n.get(l);u||(u=t.querySelector(Si(l)),u||(a=j({src:a,async:!0},e),(e=Je.get(l))&&wo(a,e),u=t.createElement("script"),te(u),oe(u,"link",a),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},n.set(l,u))}}function M0(a,e){kt.M(a,e);var t=bl;if(t&&a){var n=_n(t).hoistableScripts,l=Ml(a),u=n.get(l);u||(u=t.querySelector(Si(l)),u||(a=j({src:a,async:!0,type:"module"},e),(e=Je.get(l))&&wo(a,e),u=t.createElement("script"),te(u),oe(u,"link",a),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},n.set(l,u))}}function g2(a,e,t,n){var l=(l=oa.current)?qr(l):null;if(!l)throw Error(s(446));switch(a){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=jl(t.href),t=_n(l).hoistableStyles,n=t.get(e),n||(n={type:"style",instance:null,count:0,state:null},t.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){a=jl(t.href);var u=_n(l).hoistableStyles,f=u.get(a);if(f||(l=l.ownerDocument||l,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(a,f),(u=l.querySelector(Mi(a)))&&!u._p&&(f.instance=u,f.state.loading=5),Je.has(a)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Je.set(a,t),u||S0(l,a,t,f.state))),e&&n===null)throw Error(s(528,""));return f}if(e&&n!==null)throw Error(s(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Ml(t),t=_n(l).hoistableScripts,n=t.get(e),n||(n={type:"script",instance:null,count:0,state:null},t.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,a))}}function jl(a){return'href="'+we(a)+'"'}function Mi(a){return'link[rel="stylesheet"]['+a+"]"}function y2(a){return j({},a,{"data-precedence":a.precedence,precedence:null})}function S0(a,e,t,n){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=a.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),oe(e,"link",t),te(e),a.head.appendChild(e))}function Ml(a){return'[src="'+we(a)+'"]'}function Si(a){return"script[async]"+a}function p2(a,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var n=a.querySelector('style[data-href~="'+we(t.href)+'"]');if(n)return e.instance=n,te(n),n;var l=j({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return n=(a.ownerDocument||a).createElement("style"),te(n),oe(n,"style",l),Vr(n,t.precedence,a),e.instance=n;case"stylesheet":l=jl(t.href);var u=a.querySelector(Mi(l));if(u)return e.state.loading|=4,e.instance=u,te(u),u;n=y2(t),(l=Je.get(l))&&Ro(n,l),u=(a.ownerDocument||a).createElement("link"),te(u);var f=u;return f._p=new Promise(function(v,M){f.onload=v,f.onerror=M}),oe(u,"link",n),e.state.loading|=4,Vr(u,t.precedence,a),e.instance=u;case"script":return u=Ml(t.src),(l=a.querySelector(Si(u)))?(e.instance=l,te(l),l):(n=t,(l=Je.get(u))&&(n=j({},t),wo(n,l)),a=a.ownerDocument||a,l=a.createElement("script"),te(l),oe(l,"link",n),a.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Vr(n,t.precedence,a));return e.instance}function Vr(a,e,t){for(var n=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,u=l,f=0;f<n.length;f++){var v=n[f];if(v.dataset.precedence===e)u=v;else if(u!==l)break}u?u.parentNode.insertBefore(a,u.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(a,e.firstChild))}function Ro(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function wo(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var Zr=null;function v2(a,e,t){if(Zr===null){var n=new Map,l=Zr=new Map;l.set(t,n)}else l=Zr,n=l.get(t),n||(n=new Map,l.set(t,n));if(n.has(a))return n;for(n.set(a,null),t=t.getElementsByTagName(a),l=0;l<t.length;l++){var u=t[l];if(!(u[Ol]||u[ie]||a==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var f=u.getAttribute(e)||"";f=a+f;var v=n.get(f);v?v.push(u):n.set(f,[u])}}return n}function b2(a,e,t){a=a.ownerDocument||a,a.head.insertBefore(t,e==="title"?a.querySelector("head > title"):null)}function A0(a,e,t){if(t===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(a=e.disabled,typeof e.precedence=="string"&&a==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function j2(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}function x0(a,e,t,n){if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=jl(n.href),u=e.querySelector(Mi(l));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=Xr.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=u,te(u);return}u=e.ownerDocument||e,n=y2(n),(l=Je.get(l))&&Ro(n,l),u=u.createElement("link"),te(u);var f=u;f._p=new Promise(function(v,M){f.onload=v,f.onerror=M}),oe(u,"link",n),t.instance=u}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=Xr.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}var Uo=0;function N0(a,e){return a.stylesheets&&a.count===0&&Wr(a,a.stylesheets),0<a.count||0<a.imgCount?function(t){var n=setTimeout(function(){if(a.stylesheets&&Wr(a,a.stylesheets),a.unsuspend){var u=a.unsuspend;a.unsuspend=null,u()}},6e4+e);0<a.imgBytes&&Uo===0&&(Uo=62500*i0());var l=setTimeout(function(){if(a.waitingForImages=!1,a.count===0&&(a.stylesheets&&Wr(a,a.stylesheets),a.unsuspend)){var u=a.unsuspend;a.unsuspend=null,u()}},(a.imgBytes>Uo?50:800)+e);return a.unsuspend=t,function(){a.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function Xr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Wr(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var Qr=null;function Wr(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,Qr=new Map,e.forEach(T0,a),Qr=null,Xr.call(a))}function T0(a,e){if(!(e.state.loading&4)){var t=Qr.get(a);if(t)var n=t.get(null);else{t=new Map,Qr.set(a,t);for(var l=a.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var f=l[u];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(t.set(f.dataset.precedence,f),n=f)}n&&t.set(null,n)}l=e.instance,f=l.getAttribute("data-precedence"),u=t.get(f)||n,u===n&&t.set(null,l),t.set(f,l),this.count++,n=Xr.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),u?u.parentNode.insertBefore(l,u.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(l,a.firstChild)),e.state.loading|=4}}var Ai={$$typeof:q,Provider:null,Consumer:null,_currentValue:aa,_currentValue2:aa,_threadCount:0};function k0(a,e,t,n,l,u,f,v,M){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Bu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bu(0),this.hiddenUpdates=Bu(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=M,this.incompleteTransitions=new Map}function M2(a,e,t,n,l,u,f,v,M,K,O,_){return a=new k0(a,e,t,f,M,K,O,_,v),e=1,u===!0&&(e|=24),u=ke(3,null,null,e),a.current=u,u.stateNode=a,e=ms(),e.refCount++,a.pooledCache=e,e.refCount++,u.memoizedState={element:n,isDehydrated:t,cache:e},vs(u),a}function S2(a){return a?(a=$n,a):$n}function A2(a,e,t,n,l,u){l=S2(l),n.context===null?n.context=l:n.pendingContext=l,n=Ht(e),n.payload={element:t},u=u===void 0?null:u,u!==null&&(n.callback=u),t=Lt(a,n,e),t!==null&&(Se(t,a,e),ei(t,a,e))}function x2(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var t=a.retryLane;a.retryLane=t!==0&&t<e?t:e}}function Po(a,e){x2(a,e),(a=a.alternate)&&x2(a,e)}function N2(a){if(a.tag===13||a.tag===31){var e=fn(a,67108864);e!==null&&Se(e,a,67108864),Po(a,67108864)}}function T2(a){if(a.tag===13||a.tag===31){var e=ze();e=Ku(e);var t=fn(a,e);t!==null&&Se(t,a,e),Po(a,e)}}var Fr=!0;function C0(a,e,t,n){var l=P.T;P.T=null;var u=W.p;try{W.p=2,Oo(a,e,t,n)}finally{W.p=u,P.T=l}}function D0(a,e,t,n){var l=P.T;P.T=null;var u=W.p;try{W.p=8,Oo(a,e,t,n)}finally{W.p=u,P.T=l}}function Oo(a,e,t,n){if(Fr){var l=Go(n);if(l===null)xo(a,e,n,$r,t),C2(a,n);else if(K0(l,a,e,t,n))n.stopPropagation();else if(C2(a,n),e&4&&-1<B0.indexOf(a)){for(;l!==null;){var u=Ln(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var f=sn(u.pendingLanes);if(f!==0){var v=u;for(v.pendingLanes|=2,v.entangledLanes|=2;f;){var M=1<<31-Ne(f);v.entanglements[1]|=M,f&=~M}lt(u),(ka&6)===0&&(Rr=Ae()+500,pi(0))}}break;case 31:case 13:v=fn(u,2),v!==null&&Se(v,u,2),Ur(),Po(u,2)}if(u=Go(n),u===null&&xo(a,e,n,$r,t),u===l)break;l=u}l!==null&&n.stopPropagation()}else xo(a,e,n,null,t)}}function Go(a){return a=Hu(a),Ho(a)}var $r=null;function Ho(a){if($r=null,a=Hn(a),a!==null){var e=d(a);if(e===null)a=null;else{var t=e.tag;if(t===13){if(a=g(e),a!==null)return a;a=null}else if(t===31){if(a=m(e),a!==null)return a;a=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return $r=a,null}function k2(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gf()){case wc:return 2;case Uc:return 8;case Li:case yf:return 32;case Pc:return 268435456;default:return 32}default:return 32}}var Lo=!1,$t=null,It=null,an=null,xi=new Map,Ni=new Map,en=[],B0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function C2(a,e){switch(a){case"focusin":case"focusout":$t=null;break;case"dragenter":case"dragleave":It=null;break;case"mouseover":case"mouseout":an=null;break;case"pointerover":case"pointerout":xi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ni.delete(e.pointerId)}}function Ti(a,e,t,n,l,u){return a===null||a.nativeEvent!==u?(a={blockedOn:e,domEventName:t,eventSystemFlags:n,nativeEvent:u,targetContainers:[l]},e!==null&&(e=Ln(e),e!==null&&N2(e)),a):(a.eventSystemFlags|=n,e=a.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),a)}function K0(a,e,t,n,l){switch(e){case"focusin":return $t=Ti($t,a,e,t,n,l),!0;case"dragenter":return It=Ti(It,a,e,t,n,l),!0;case"mouseover":return an=Ti(an,a,e,t,n,l),!0;case"pointerover":var u=l.pointerId;return xi.set(u,Ti(xi.get(u)||null,a,e,t,n,l)),!0;case"gotpointercapture":return u=l.pointerId,Ni.set(u,Ti(Ni.get(u)||null,a,e,t,n,l)),!0}return!1}function D2(a){var e=Hn(a.target);if(e!==null){var t=d(e);if(t!==null){if(e=t.tag,e===13){if(e=g(t),e!==null){a.blockedOn=e,Jc(a.priority,function(){T2(t)});return}}else if(e===31){if(e=m(t),e!==null){a.blockedOn=e,Jc(a.priority,function(){T2(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){a.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}a.blockedOn=null}function Ir(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var t=Go(a.nativeEvent);if(t===null){t=a.nativeEvent;var n=new t.constructor(t.type,t);Gu=n,t.target.dispatchEvent(n),Gu=null}else return e=Ln(t),e!==null&&N2(e),a.blockedOn=t,!1;e.shift()}return!0}function B2(a,e,t){Ir(a)&&t.delete(e)}function z0(){Lo=!1,$t!==null&&Ir($t)&&($t=null),It!==null&&Ir(It)&&(It=null),an!==null&&Ir(an)&&(an=null),xi.forEach(B2),Ni.forEach(B2)}function au(a,e){a.blockedOn===e&&(a.blockedOn=null,Lo||(Lo=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,z0)))}var eu=null;function K2(a){eu!==a&&(eu=a,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){eu===a&&(eu=null);for(var e=0;e<a.length;e+=3){var t=a[e],n=a[e+1],l=a[e+2];if(typeof n!="function"){if(Ho(n||t)===null)continue;break}var u=Ln(t);u!==null&&(a.splice(e,3),e-=3,Os(u,{pending:!0,data:l,method:t.method,action:n},n,l))}}))}function Sl(a){function e(M){return au(M,a)}$t!==null&&au($t,a),It!==null&&au(It,a),an!==null&&au(an,a),xi.forEach(e),Ni.forEach(e);for(var t=0;t<en.length;t++){var n=en[t];n.blockedOn===a&&(n.blockedOn=null)}for(;0<en.length&&(t=en[0],t.blockedOn===null);)D2(t),t.blockedOn===null&&en.shift();if(t=(a.ownerDocument||a).$$reactFormReplay,t!=null)for(n=0;n<t.length;n+=3){var l=t[n],u=t[n+1],f=l[ye]||null;if(typeof u=="function")f||K2(t);else if(f){var v=null;if(u&&u.hasAttribute("formAction")){if(l=u,f=u[ye]||null)v=f.formAction;else if(Ho(l)!==null)continue}else v=f.action;typeof v=="function"?t[n+1]=v:(t.splice(n,3),n-=3),K2(t)}}}function z2(){function a(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(f){return l=f})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),n||setTimeout(t,20)}function t(){if(!n&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",a),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){n=!0,navigation.removeEventListener("navigate",a),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function _o(a){this._internalRoot=a}tu.prototype.render=_o.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(s(409));var t=e.current,n=ze();A2(t,n,a,e,null,null)},tu.prototype.unmount=_o.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;A2(a.current,2,null,a,null,null),Ur(),e[Gn]=null}};function tu(a){this._internalRoot=a}tu.prototype.unstable_scheduleHydration=function(a){if(a){var e=_c();a={blockedOn:null,target:a,priority:e};for(var t=0;t<en.length&&e!==0&&e<en[t].priority;t++);en.splice(t,0,a),t===0&&D2(a)}};var E2=o.version;if(E2!=="19.2.3")throw Error(s(527,E2,"19.2.3"));W.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(s(188)):(a=Object.keys(a).join(","),Error(s(268,a)));return a=y(e),a=a!==null?b(a):null,a=a===null?null:a.stateNode,a};var E0={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nu.isDisabled&&nu.supportsFiber)try{wl=nu.inject(E0),xe=nu}catch{}}return Ci.createRoot=function(a,e){if(!h(a))throw Error(s(299));var t=!1,n="",l=Hd,u=Ld,f=_d;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(f=e.onRecoverableError)),e=M2(a,1,!1,null,null,t,n,null,l,u,f,z2),a[Gn]=e.current,Ao(a),new _o(e)},Ci.hydrateRoot=function(a,e,t){if(!h(a))throw Error(s(299));var n=!1,l="",u=Hd,f=Ld,v=_d,M=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(u=t.onUncaughtError),t.onCaughtError!==void 0&&(f=t.onCaughtError),t.onRecoverableError!==void 0&&(v=t.onRecoverableError),t.formState!==void 0&&(M=t.formState)),e=M2(a,1,!0,e,t??null,n,l,M,u,f,v,z2),e.context=S2(null),t=e.current,n=ze(),n=Ku(n),l=Ht(n),l.callback=null,Lt(t,l,n),t=n,e.current.lanes=t,Pl(e,t),lt(e),a[Gn]=e.current,Ao(a),new tu(e)},Ci.version="19.2.3",Ci}var J2;function Y0(){if(J2)return qo.exports;J2=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),qo.exports=J0(),qo.exports}var q0=Y0();function Y2(r,o){try{const i=window.localStorage.getItem(r);return i?JSON.parse(i):o}catch(i){return console.warn(`Could not read "${r}":`,i),o}}function sc(r,o){const[i,s]=w.useState(()=>Y2(r,o)),h=w.useRef(i),d=w.useRef(o),g=w.useCallback(m=>{const p=m instanceof Function?m(h.current):m;h.current=p,s(p);try{window.localStorage.setItem(r,JSON.stringify(p))}catch(y){console.warn(`Could not save "${r}":`,y)}},[r]);return w.useEffect(()=>{const m=p=>{p.key!==r&&p.key!==null||(h.current=Y2(r,d.current),s(h.current))};return window.addEventListener("storage",m),()=>window.removeEventListener("storage",m)},[r]),[i,g]}const V0=`Mumbai|Maharashtra|19.073|72.883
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
Chiknayakanhalli|Karnataka|13.416|76.621`,Z0=`Andorra|Andorra|42.5|1.517|Europe/Andorra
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
Harare|Zimbabwe|-17.833|31.05|Africa/Harare`,Cl={name:"New Delhi",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},X0=[{id:"new-delhi",name:"New Delhi",country:"India",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"mumbai",name:"Mumbai",country:"India",latitude:19.076,longitude:72.8777,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"kolkata",name:"Kolkata",country:"India",latitude:22.5726,longitude:88.3639,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"chennai",name:"Chennai",country:"India",latitude:13.0827,longitude:80.2707,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"bangalore",name:"Bangalore",country:"India",latitude:12.9716,longitude:77.5946,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"hyderabad",name:"Hyderabad",country:"India",latitude:17.385,longitude:78.4867,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ahmedabad",name:"Ahmedabad",country:"India",latitude:23.0225,longitude:72.5714,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"pune",name:"Pune",country:"India",latitude:18.5204,longitude:73.8567,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"jaipur",name:"Jaipur",country:"India",latitude:26.9124,longitude:75.7873,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"lucknow",name:"Lucknow",country:"India",latitude:26.8467,longitude:80.9462,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"varanasi",name:"Varanasi",country:"India",latitude:25.3176,longitude:82.9739,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ujjain",name:"Ujjain",country:"India",latitude:23.1765,longitude:75.7885,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"patna",name:"Patna",country:"India",latitude:25.5941,longitude:85.1376,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"karachi",name:"Karachi",country:"Pakistan",latitude:24.8607,longitude:67.0011,timezone:"Asia/Karachi",timezoneOffset:5},{id:"lahore",name:"Lahore",country:"Pakistan",latitude:31.5497,longitude:74.3436,timezone:"Asia/Karachi",timezoneOffset:5},{id:"islamabad",name:"Islamabad",country:"Pakistan",latitude:33.6844,longitude:73.0479,timezone:"Asia/Karachi",timezoneOffset:5},{id:"dhaka",name:"Dhaka",country:"Bangladesh",latitude:23.8103,longitude:90.4125,timezone:"Asia/Dhaka",timezoneOffset:6},{id:"kathmandu",name:"Kathmandu",country:"Nepal",latitude:27.7172,longitude:85.324,timezone:"Asia/Kathmandu",timezoneOffset:5.75},{id:"colombo",name:"Colombo",country:"Sri Lanka",latitude:6.9271,longitude:79.8612,timezone:"Asia/Colombo",timezoneOffset:5.5},{id:"dubai",name:"Dubai",country:"UAE",latitude:25.2048,longitude:55.2708,timezone:"Asia/Dubai",timezoneOffset:4},{id:"riyadh",name:"Riyadh",country:"Saudi Arabia",latitude:24.7136,longitude:46.6753,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"mecca",name:"Mecca",country:"Saudi Arabia",latitude:21.4225,longitude:39.8262,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"singapore",name:"Singapore",country:"Singapore",latitude:1.3521,longitude:103.8198,timezone:"Asia/Singapore",timezoneOffset:8},{id:"kuala-lumpur",name:"Kuala Lumpur",country:"Malaysia",latitude:3.139,longitude:101.6869,timezone:"Asia/Kuala_Lumpur",timezoneOffset:8},{id:"jakarta",name:"Jakarta",country:"Indonesia",latitude:-6.2088,longitude:106.8456,timezone:"Asia/Jakarta",timezoneOffset:7},{id:"london",name:"London",country:"UK",latitude:51.5074,longitude:-.1278,timezone:"Europe/London",timezoneOffset:0},{id:"new-york",name:"New York",country:"USA",latitude:40.7128,longitude:-74.006,timezone:"America/New_York",timezoneOffset:-5},{id:"los-angeles",name:"Los Angeles",country:"USA",latitude:34.0522,longitude:-118.2437,timezone:"America/Los_Angeles",timezoneOffset:-8},{id:"toronto",name:"Toronto",country:"Canada",latitude:43.6532,longitude:-79.3832,timezone:"America/Toronto",timezoneOffset:-5},{id:"sydney",name:"Sydney",country:"Australia",latitude:-33.8688,longitude:151.2093,timezone:"Australia/Sydney",timezoneOffset:11},{id:"melbourne",name:"Melbourne",country:"Australia",latitude:-37.8136,longitude:144.9631,timezone:"Australia/Melbourne",timezoneOffset:11},{id:"johannesburg",name:"Johannesburg",country:"South Africa",latitude:-26.2041,longitude:28.0473,timezone:"Africa/Johannesburg",timezoneOffset:2},{id:"nairobi",name:"Nairobi",country:"Kenya",latitude:-1.2921,longitude:36.8219,timezone:"Africa/Nairobi",timezoneOffset:3}],q2={bengaluru:"bangalore",bangalore:"bengaluru",bombay:"mumbai",calcutta:"kolkata",madras:"chennai",gurgaon:"gurugram",gurugram:"gurgaon",allahabad:"prayagraj",prayagraj:"allahabad",baroda:"vadodara",mysore:"mysuru",mysuru:"mysore",panjim:"panaji",madgaon:"margao",trivandrum:"thiruvananthapuram",poona:"pune",benares:"varanasi",banaras:"varanasi",kashi:"varanasi",cochin:"kochi",kochi:"cochin",calicut:"kozhikode",mangalore:"mangaluru",mangaluru:"mangalore",pondicherry:"puducherry",simla:"shimla",vizag:"visakhapatnam",makkah:"mecca",madinah:"medina"},Q0=`Panaji|Goa|15.499|73.828
Margao|Goa|15.273|73.958
Ponda|Goa|15.403|74.015
Bicholim|Goa|15.589|73.947
Canacona|Goa|15.01|74.05
Curchorem|Goa|15.263|74.109`,W0=`Medina|Saudi Arabia|24.469|39.611|Asia/Riyadh
Jeddah|Saudi Arabia|21.543|39.173|Asia/Riyadh
Abu Dhabi|United Arab Emirates|24.454|54.377|Asia/Dubai
Sharjah|United Arab Emirates|25.346|55.421|Asia/Dubai
Birmingham|Britain (UK)|52.486|-1.89|Europe/London
Manchester|Britain (UK)|53.481|-2.242|Europe/London
San Francisco|United States|37.775|-122.419|America/Los_Angeles
Houston|United States|29.76|-95.37|America/Chicago
Washington|United States|38.907|-77.037|America/New_York`,cu=r=>r.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function z7(r,o=new Date){try{const i=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:r,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(o).map(s=>[s.type,Number(s.value)]));return Math.round((Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute)-o.getTime())/9e5)/4}catch{return 0}}let Qo=null;function F0(){if(Qo)return Qo;const r=new Set,o=[],i=h=>{const d=`${cu(h.name)}|${Math.round(h.latitude)}|${Math.round(h.longitude)}`;r.has(d)||(r.add(d),o.push({place:h,name:cu(h.name),region:cu(h.country)}))};X0.forEach(i);const s=(h,d)=>h.split(`
`).forEach(g=>{const[m,p,y,b,j=d??"UTC"]=g.split("|");i({id:`${m}-${y}-${b}`,name:m,country:d?`${p}, India`:p,latitude:Number(y),longitude:Number(b),timezone:j,timezoneOffset:d?5.5:NaN})});return s(Q0,"Asia/Kolkata"),s(V0,"Asia/Kolkata"),s(W0),s(Z0),Qo=o}function $0(r,o=12){const i=cu(r);if(!i)return[];const s=[i,...q2[i]?[q2[i]]:[]],h=d=>Math.min(...s.map(g=>d.name===g?0:d.name.startsWith(g)?1:` ${d.name}`.includes(` ${g}`)?2:d.region.startsWith(g)?3:d.name.includes(g)?4:` ${d.region}`.includes(` ${g}`)?5:9));return F0().map((d,g)=>({f:d,i:g,s:h(d)})).filter(d=>d.s<9).sort((d,g)=>d.s-g.s||d.i-g.i).slice(0,o).map(({f:{place:d}})=>Number.isNaN(d.timezoneOffset)?{...d,timezoneOffset:z7(d.timezone)}:d)}function I0(r){const o=r.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);if(!o||!a8(Number(o[1]),Number(o[2])))return null;const i=Intl.DateTimeFormat().resolvedOptions().timeZone;return{id:"typed",name:`${o[1]}, ${o[2]}`,country:"These coordinates",latitude:Number(o[1]),longitude:Number(o[2]),timezone:i,timezoneOffset:z7(i)}}function a8(r,o){return r>=-90&&r<=90&&o>=-180&&o<=180}function e8(r,o){const i=r>=0?"N":"S",s=o>=0?"E":"W";return`${Math.abs(r).toFixed(4)}°${i}, ${Math.abs(o).toFixed(4)}°${s}`}const Wo=r=>({fontSize:34,fontWeight:"semibold",textColor:"",language:"english",headerFormat:"full",...r}),kl={theme:"light",layout:"horizontal",cellShape:"square",monthView:"month",primaryCalendar:"gregorian",enabledCalendars:["gregorian","hijri"],firstDayOfWeek:1,showSunTimes:!0,weekdayColors:{default:"",friday:"",saturday:"",sunday:""},weekdayColorMode:"text",weekdayHeader:{fontSize:12,fontWeight:"semibold",format:"short-cap"},headerTypography:{fontSize:32,fontWeight:"normal"},pictureHeader:{enabled:!1,imageData:"",height:"medium",fit:"cover",position:"center",borderRadius:"medium",showCaption:!1,caption:"",captionPosition:"below"},gregorianSettings:Wo({}),hijriSettings:Wo({language:"urdu"}),panchangSettings:Wo({language:"hindi"}),hijriAdjustment:0,hijriRule:"local",monthSystem:"purnimanta",panchangAdjustment:0,moonIconStyle:"realistic",userLocation:Cl,englishOnly:!1,glance:"day"};function t8(r){if(!r.englishOnly)return r;const o=i=>({...i,language:"english"});return{...r,gregorianSettings:o(r.gregorianSettings),hijriSettings:o(r.hijriSettings),panchangSettings:o(r.panchangSettings)}}const Ri=["gregorian","hijri","panchang"];function n8(r,o){const i=r.enabledCalendars.includes(o)?r.enabledCalendars:r.enabledCalendars.map(s=>s===r.primaryCalendar?o:s);return{primaryCalendar:o,enabledCalendars:Ri.filter(s=>i.includes(s))}}function l8(r,o,i){return{enabledCalendars:Ri.filter(s=>s===r.primaryCalendar||(s===o?i:r.enabledCalendars.includes(s)))}}const lu=r=>typeof r=="object"&&r!==null&&!Array.isArray(r),i8=new Set(["#000000","#1f2937","#059669","#7c3aed","#dc2626","#374151"]);function V2(r){if(!lu(r))return kl;const o=!("hijriRule"in r),i=Object.keys(r).length>0?{cellShape:"tall",theme:"dark"}:{},s={...kl,...i};for(const[m,p]of Object.entries(kl)){const y=r[m];if(y!=null)if(lu(p)){if(!lu(y))continue;const b=Object.fromEntries(Object.entries(y).filter(([j,A])=>j in p&&A!==void 0));if(o&&m!=="pictureHeader"&&m!=="userLocation")for(const[j,A]of Object.entries(b))(typeof A=="string"&&i8.has(A)||j==="fontSize"&&(A===70||A===24)||m==="weekdayHeader"&&j==="format")&&delete b[j];s[m]={...p,...b}}else typeof y==typeof p&&Array.isArray(y)===Array.isArray(p)&&(s[m]=y)}lu(r.calendars)&&(s.enabledCalendars=Object.keys(r.calendars).filter(m=>r.calendars[m]));const h=s,d=Ri,g=d.filter(m=>h.enabledCalendars.includes(m));return d.includes(h.primaryCalendar)||(h.primaryCalendar="gregorian"),r.displayMode==="single"?h.enabledCalendars=[h.primaryCalendar]:h.enabledCalendars=g.includes(h.primaryCalendar)?g:[h.primaryCalendar,...g],h}const r8=r=>r?{...kl,theme:"dark",cellShape:"tall"}:kl,Z2="calendar-settings-v4",X2=()=>window.AndroidBridge,E7=w.createContext(void 0);function u8({children:r}){const[o,i]=sc(Z2,r8(X2()?.wasUpdated?.()??!1));w.useEffect(()=>{window.localStorage.getItem(Z2)===null&&i(m=>m)},[i]);const s=w.useMemo(()=>t8(V2(o)),[o]),h=w.useCallback(m=>{i(p=>{const y=V2(p);return{...y,...m(y)}})},[i]),d=w.useMemo(()=>({updateSettings:m=>h(()=>m),updateWeekdayColors:m=>h(p=>({weekdayColors:{...p.weekdayColors,...m}})),updatePictureHeader:m=>h(p=>({pictureHeader:{...p.pictureHeader,...m}})),updateCalendarSettings:(m,p)=>h(y=>{const b=`${m}Settings`;return{[b]:{...y[b],...p}}}),updateHeaderTypography:m=>h(p=>({headerTypography:{...p.headerTypography,...m}})),updateWeekdayHeader:m=>h(p=>({weekdayHeader:{...p.weekdayHeader,...m}})),updateLocation:m=>h(()=>({userLocation:m})),setMain:m=>h(p=>n8(p,m)),setBeside:(m,p)=>h(y=>l8(y,m,p)),toggleTheme:()=>h(m=>({theme:m.theme==="dark"?"light":"dark"})),resetSettings:()=>i(kl)}),[h,i]);w.useEffect(()=>{document.documentElement.setAttribute("data-theme",s.theme),X2()?.setTheme?.(s.theme==="light")},[s.theme]);const g=w.useMemo(()=>({settings:s,...d}),[s,d]);return c.jsx(E7.Provider,{value:g,children:r})}function me(){const r=w.useContext(E7);if(!r)throw new Error("useSettings must be used within a SettingsProvider");return r}const s8=[{id:"1",title:"New Year",date:"2026-01-01",emoji:"🎉",recurring:"yearly",calendarType:"gregorian"}],Fo=()=>`${Date.now()}-${Math.random().toString(36).slice(2,11)}`,R7=w.createContext(void 0);function o8({children:r}){const[o,i]=sc("calendar-events",s8),[s,h]=sc("calendar-trackers",[]),d=w.useCallback(A=>{const C={...A,id:Fo()};i(k=>[...k,C])},[i]),g=w.useCallback((A,C)=>{i(k=>k.map(H=>H.id===A?{...H,...C}:H))},[i]),m=w.useCallback(A=>{i(C=>C.filter(k=>k.id!==A))},[i]),p=w.useCallback(A=>{i(C=>[...C,...A.map(k=>({...k,id:Fo()}))])},[i]),y=w.useCallback(A=>{h(C=>A.id?C.map(k=>k.id===A.id?{...A,id:k.id}:k):[...C,{...A,id:Fo()}])},[h]),b=w.useCallback(A=>h(C=>C.filter(k=>k.id!==A)),[h]),j=w.useMemo(()=>({events:o,addEvent:d,addEvents:p,updateEvent:g,deleteEvent:m,trackers:s,saveTracker:y,deleteTracker:b}),[o,d,p,g,m,s,y,b]);return c.jsx(R7.Provider,{value:j,children:r})}function un(){const r=w.useContext(R7);if(r===void 0)throw new Error("useEvents must be used within an EventsProvider");return r}const vu={light:300,normal:400,semibold:600,bold:700},c8={small:"80px",medium:"120px",large:"160px",xlarge:"200px"},h8={none:"0",small:"0.375rem",medium:"0.5rem",large:"0.75rem"},d8={western:["0","1","2","3","4","5","6","7","8","9"],arabic:["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"],urdu:["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"],hindi:["०","१","२","३","४","५","६","७","८","९"]};function Ct(r,o){const i=d8[o];return String(r).split("").map(s=>{if(s==="-")return"-";if(s===".")return".";const h=parseInt(s,10);return isNaN(h)?s:i[h]}).join("")}const w7={english:{full:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],short:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],letter:["S","M","T","W","T","F","S"]},arabic:{full:["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],short:["أحد","إثن","ثلا","أرب","خمي","جمع","سبت"],letter:["ح","ن","ث","ر","خ","ج","س"]},urdu:{full:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],short:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],letter:["ا","پ","م","ب","ج","ج","ہ"]},hindi:{full:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"],short:["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"],letter:["र","सो","मं","बु","गु","शु","श"]}},f8={english:["January","February","March","April","May","June","July","August","September","October","November","December"],urdu:["جنوری","فروری","مارچ","اپریل","مئی","جون","جولائی","اگست","ستمبر","اکتوبر","نومبر","دسمبر"],hindi:["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"]},oc={english:["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Shaban","Ramadan","Shawwal","Dhul Qadah","Dhul Hijjah"],arabic:["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"],urdu:["محرم","صفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب","شعبان","رمضان","شوال","ذوالقعدہ","ذوالحجہ"]},m8={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]};function hu(r,o,i){const s=r==="hijri"?oc:r==="panchang"?m8:f8;return(s[i]??s.english)[o-1]}const zn=r=>r==="english"?"western":r,g8=[[175347046,0,0],[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,.067],[317,5.849,11790.629],[284,1.899,796.298],[271,.315,10977.079],[243,.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,.645,.98],[103,.636,4694.003],[102,.976,15720.839],[102,4.267,7.114],[99,6.21,2146.17],[98,.68,155.42],[86,5.98,161000.69],[85,1.3,6275.96],[85,3.67,71430.7],[80,1.81,17260.15],[79,3.04,12036.46],[75,1.76,5088.63],[74,3.5,3154.69],[74,4.68,801.82],[70,.83,9437.76],[62,3.98,8827.39],[61,1.82,7084.9],[57,2.78,6286.6],[56,4.39,14143.5],[56,3.47,6279.55],[52,.19,12139.55],[52,1.33,1748.02],[51,.28,5856.48],[49,.49,1194.45],[41,5.37,8429.24],[41,2.4,19651.05],[39,6.17,10447.39],[37,6.04,10213.29],[37,2.57,1059.38],[36,1.71,2352.87],[36,1.78,6812.77],[33,.59,17789.85],[30,.44,83996.85],[30,2.74,1349.87],[25,3.16,4690.48]],y8=[[628331966747,0,0],[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42],[45,.4,796.3],[36,.47,775.52],[29,2.65,7.11],[21,5.34,.98],[19,1.85,5486.78],[19,4.97,213.3],[17,2.99,6275.96],[16,.03,2544.31],[16,1.43,2146.17],[15,1.21,10977.08],[12,2.83,1748.02],[12,3.26,5088.63],[12,5.27,1194.45],[12,2.08,4694],[11,.77,553.57],[10,1.3,6286.6],[10,4.24,1349.87],[9,2.7,242.73],[9,5.64,951.72],[8,5.3,2352.87],[6,2.65,9437.76],[6,4.67,4690.48]],p8=[[52919,0,0],[8720,1.0721,6283.0758],[309,.867,12566.152],[27,.05,3.52],[16,5.19,26.3],[16,3.68,155.42],[10,.76,18849.23],[9,2.06,77713.77],[7,.83,775.52],[5,4.66,1577.34],[4,1.03,7.11],[4,3.44,5573.14],[3,5.14,796.3],[3,6.05,5507.55],[3,1.19,242.73],[3,6.12,529.69],[3,.31,398.15],[3,2.28,553.57],[2,4.38,5223.69],[2,3.75,.98]],v8=[[289,5.844,6283.076],[35,0,0],[17,5.49,12566.15],[3,5.2,155.42],[1,4.72,3.52],[1,5.3,18849.23],[1,5.97,242.73]],b8=[[114,3.142,0],[8,4.13,6283.08],[1,3.84,12566.15]],j8=[[1,3.14,0]],M8=[[280,3.199,84334.662],[102,5.422,5507.553],[80,3.88,5223.69],[44,3.7,2352.87],[32,4,1577.34]],S8=[[9,3.9,5507.55],[6,1.73,5223.69]],A8=[[100013989,0,0],[1670700,3.0984635,6283.07585],[13956,3.05525,12566.1517],[3084,5.1985,77713.7715],[1628,1.1739,5753.3849],[1576,2.8469,7860.4194],[925,5.453,11506.77],[542,4.564,3930.21],[472,3.661,5884.927],[346,.964,5507.553],[329,5.9,5223.694],[307,.299,5573.143],[243,4.273,11790.629],[212,5.847,1577.344],[186,5.022,10977.079],[175,3.012,18849.228],[110,5.055,5486.778],[98,.89,6069.78],[86,5.69,15720.84],[86,1.27,161000.69],[65,.27,17260.15],[63,.92,529.69],[57,2.01,83996.85],[56,5.24,71430.7],[49,3.25,2544.31],[47,2.58,775.52],[45,5.54,9437.76],[43,6.01,6275.96],[39,5.36,4694],[38,2.39,8827.39],[37,.83,19651.05],[37,4.9,12139.55],[36,1.67,12036.46],[35,1.84,2942.46],[33,.24,7084.9],[32,.18,5088.63],[32,1.78,398.15],[28,1.21,6286.6],[28,1.9,6279.55],[26,4.59,10447.39]],x8=[[103019,1.10749,6283.07585],[1721,1.0644,12566.1517],[702,3.142,0],[32,1.02,18849.23],[31,2.84,5507.55],[25,1.32,5223.69],[18,1.42,1577.34],[10,5.91,10977.08],[9,1.42,6275.96],[9,.27,5486.78]],N8=[[4359,5.7846,6283.0758],[124,5.579,12566.152],[12,3.14,0],[9,3.63,77713.77],[6,1.87,5573.14],[3,5.47,18849.23]],T8=[[145,4.273,6283.076],[7,3.92,12566.15]],k8=[[4,2.56,6283.08]];function Ee(r,o){let i=0;for(const[s,h,d]of r)i+=s*Math.cos(h+d*o);return i}function C8(r){const o=(r-2451545)/365250,i=Ee(g8,o),s=Ee(y8,o),h=Ee(p8,o),d=Ee(v8,o),g=Ee(b8,o),m=Ee(j8,o);let p=(i+s*o+h*o*o+d*o*o*o+g*o*o*o*o+m*o*o*o*o*o)/1e8;return p=p%(2*Math.PI),p<0&&(p+=2*Math.PI),p}function D8(r){const o=(r-2451545)/365250,i=Ee(M8,o),s=Ee(S8,o);return(i+s*o)/1e8}function B8(r){const o=(r-2451545)/365250,i=Ee(A8,o),s=Ee(x8,o),h=Ee(N8,o),d=Ee(T8,o),g=Ee(k8,o);return(i+s*o+h*o*o+d*o*o*o+g*o*o*o*o)/1e8}function K8(r,o){let i=r+Math.PI;i>=2*Math.PI&&(i-=2*Math.PI);const s=-o;return{longitude:i,latitude:s}}function z8(r,o,i){const s=(i-2451545)/36525,h=r-(1.397+31e-5*s)*Math.PI/180*s,d=-.09033/3600*Math.PI/180,g=.03916/3600*Math.PI/180*(Math.cos(h)-Math.sin(h));return{longitude:r+d,latitude:o+g}}function bu(r){const o=(r-2451545)/36525,i=(297.85036+445267.11148*o-.0019142*o*o)*Math.PI/180,s=(93.27191+483202.017538*o-.0036825*o*o)*Math.PI/180,h=(125.04452-1934.136261*o+.0020708*o*o)*Math.PI/180,d=(-17.2*Math.sin(h)-1.32*Math.sin(2*(s-i+h))-.23*Math.sin(2*(s+h))+.21*Math.sin(2*h))/3600*Math.PI/180,g=(9.2*Math.cos(h)+.57*Math.cos(2*(s-i+h))+.1*Math.cos(2*(s+h))-.09*Math.cos(2*h))/3600*Math.PI/180,p=(23.439291-.0130042*o-16e-8*o*o+g*180/Math.PI)*Math.PI/180;return{deltaPsi:d,deltaEpsilon:g,epsilon:p}}function E8(r){const o=C8(r),i=D8(r);let{longitude:s,latitude:h}=K8(o,i);({longitude:s,latitude:h}=z8(s,h,r));const{deltaPsi:d}=bu(r);s+=d;let g=s*180/Math.PI;return g=g%360,g<0&&(g+=360),g}function U7(r){return B8(r)}function P7(r){const{epsilon:o}=bu(r);return o*180/Math.PI}function xc(r){const o=r*r,i=o*r,s=i*r,h=218.3164477+481267.88123421*r-.0015786*o+i/538841-s/65194e3,d=297.8501921+445267.1114034*r-.0018819*o+i/545868-s/113065e3,g=357.5291092+35999.0502909*r-1536e-7*o+i/2449e4,m=134.9633964+477198.8675055*r+.0087414*o+i/69699-s/14712e3,p=93.272095+483202.0175233*r-.0036539*o-i/3526e3+s/86331e4,y=119.75+131.849*r,b=53.09+479264.29*r,j=313.45+481266.484*r,A=1-.002516*r-74e-7*o;return{Lp:h,D:d,M:g,Mp:m,F:p,A1:y,A2:b,A3:j,E:A}}function de(r){return r*Math.PI/180}function O7(r){let o=r%360;return o<0&&(o+=360),o}const R8=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]],w8=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833]],U8=[[0,0,1,0,-20905355],[2,0,-1,0,-3699111],[2,0,0,0,-2955968],[0,0,2,0,-569925],[0,1,0,0,48888],[0,0,0,2,-3149],[2,0,-2,0,246158],[2,-1,-1,0,-152138],[2,0,1,0,-170733],[2,-1,0,0,-204586],[0,1,-1,0,-129620],[1,0,0,0,108743],[0,1,1,0,104755],[2,0,0,-2,10321],[0,0,1,2,0],[0,0,1,-2,79661],[4,0,-1,0,-34782],[0,0,3,0,-23210],[4,0,-2,0,-21636],[2,1,-1,0,24208],[2,1,0,0,30824],[1,0,-1,0,-8379],[1,1,0,0,-16675],[2,-1,1,0,-12831],[2,0,2,0,-10445],[4,0,0,0,-11650],[2,0,-3,0,14403],[0,1,-2,0,-7003],[2,0,-1,2,0],[2,-1,-2,0,10056],[1,0,1,0,6322],[2,-2,0,0,-9884],[0,1,2,0,5751]];function P8(r){const o=(r-2451545)/36525,i=xc(o);let s=i.Lp;for(const[h,d,g,m,p]of R8){const y=h*i.D+d*i.M+g*i.Mp+m*i.F;let b=p*Math.sin(de(y));Math.abs(d)===1?b*=i.E:Math.abs(d)===2&&(b*=i.E*i.E),s+=b/1e6}return s+=3958*Math.sin(de(i.A1))/1e6,s+=1962*Math.sin(de(i.Lp-i.F))/1e6,s+=318*Math.sin(de(i.A2))/1e6,O7(s)}function O8(r){const o=(r-2451545)/36525,i=xc(o);let s=0;for(const[h,d,g,m,p]of w8){const y=h*i.D+d*i.M+g*i.Mp+m*i.F;let b=p*Math.sin(de(y));Math.abs(d)===1?b*=i.E:Math.abs(d)===2&&(b*=i.E*i.E),s+=b/1e6}return s-=2235*Math.sin(de(i.Lp))/1e6,s+=382*Math.sin(de(i.A3))/1e6,s+=175*Math.sin(de(i.A1-i.F))/1e6,s+=175*Math.sin(de(i.A1+i.F))/1e6,s+=127*Math.sin(de(i.Lp-i.Mp))/1e6,s-=115*Math.sin(de(i.Lp+i.Mp))/1e6,s}function G8(r){const o=(r-2451545)/36525,i=xc(o);let s=385000.56;for(const[h,d,g,m,p]of U8){const y=h*i.D+d*i.M+g*i.Mp+m*i.F;let b=p*Math.cos(de(y));Math.abs(d)===1?b*=i.E:Math.abs(d)===2&&(b*=i.E*i.E),s+=b/1e3}return s}function H8(r){const o=(r-2451545)/36525;let i=P8(r);const s=297.85036+445267.11148*o,h=93.27191+483202.017538*o,d=125.04452-1934.136261*o,g=(-17.2*Math.sin(de(d))-1.32*Math.sin(de(2*(h-s+d)))-.23*Math.sin(de(2*(h+d)))+.21*Math.sin(de(2*d)))/3600;return i+=g,O7(i)}const it=864e5,fe=Math.PI/180,Qa=r=>Math.sin(r*fe),La=r=>Math.cos(r*fe),rt=r=>(r%360+360)%360,wi=r=>rt(r+180)-180,qe=r=>r/it+24405875e-1,L8=r=>(r-24405875e-1)*it;function Nc(r){const o=2e3+(r-2451545)/365.25,i=o-2e3,s=(o-1820)/100;let h;if(o>=2005&&o<2050)h=62.92+.32217*i+.005589*i*i;else if(o>=1986&&o<2005)h=63.86+.3345*i-.060374*i*i+.0017275*i**3;else if(o>=1950&&o<1986){const d=o-1975;h=45.45+1.067*d-d*d/260-d**3/718}else h=-20+32*s*s-(o>=2050&&o<2150?.5628*(2150-o):0);return h/86400}function Dl(r){const o=qe(r)+Nc(qe(r));return rt(E8(o)-20.4898/3600/U7(o))}function Tc(r){return H8(qe(r)+Nc(qe(r)))}const Dt=r=>rt(Tc(r)-Dl(r));function G7(r){const o=qe(r),i=(o-2451545)/36525;return 23.857092+1.396971*i+3086e-7*i*i+bu(o).deltaPsi/fe}const Q2=new Map;function Bl(r,o){let i=Q2.get(r.timezone);if(i===void 0){try{i=new Intl.DateTimeFormat("en-US",{timeZone:r.timezone,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"})}catch{i=null}Q2.set(r.timezone,i)}if(!i)return r.timezoneOffset;const s={};for(const{type:d,value:g}of i.formatToParts(o))s[d]=Number(g);const h=Date.UTC(s.year,s.month-1,s.day,s.hour,s.minute);return Math.round((h-Math.floor(o/6e4)*6e4)/6e4)/60}function fu(r,o){const i=Date.UTC(r.getFullYear(),r.getMonth(),r.getDate()),s=i-Bl(o,i)*36e5;return i-Bl(o,s)*36e5}function Ba(r,o,i=!1){if(r===null)return"—";const s=new Date(Math.round(r/6e4)*6e4+Bl(o,r)*36e5),h=s.getUTCHours(),d=String(s.getUTCMinutes()).padStart(2,"0");return`${h%12||12}:${d}${i?"":h<12?" AM":" PM"}`}function H7(r,o,i,s){const h=Math.asin(Qa(o)*La(i)+La(o)*Qa(i)*Qa(r))/fe;return{ra:rt(Math.atan2(Qa(r)*La(i)-Qa(o)/La(o)*Qa(i),La(r))/fe),dec:h,km:s}}function Oi(r){const o=qe(r);return H7(Dl(r),0,P7(o),U7(o)*1495978707e-1)}function kc(r){const o=qe(r)+Nc(qe(r));return H7(Tc(r),O8(o),P7(o),G8(o))}function Cc(r,o){const i=qe(r)-2451545,{deltaPsi:s,epsilon:h}=bu(qe(r));return rt(280.46061837+360.98564736629*i+s/fe*Math.cos(h)+o)}function kn(r,o,i){const s=Cc(o,i.longitude),h=Math.atan(.99664719*Math.tan(i.latitude*fe)),d=6378.14,g=d*Math.cos(h)*La(s),m=d*Math.cos(h)*Qa(s),p=d*.99664719*Math.sin(h),y=r.km*La(r.dec)*La(r.ra)-g,b=r.km*La(r.dec)*Qa(r.ra)-m,j=r.km*Qa(r.dec)-p,A=Math.hypot(y,b,j),C=rt(Math.atan2(b,y)/fe),k=Math.asin(j/A)/fe,H=s-C,U=Math.asin(Qa(i.latitude)*Qa(k)+La(i.latitude)*La(k)*La(H))/fe,B=rt(Math.atan2(-La(k)*Qa(H),Qa(k)*La(i.latitude)-La(k)*La(H)*Qa(i.latitude))/fe);return{alt:U,az:B,ra:C,dec:k,km:A}}function mu(r,o,i,s){let h=r+it/2;for(let d=0;d<5;d++){const{ra:g,dec:m}=Oi(h),p=(Qa(i)-Qa(o.latitude)*Qa(m))/(La(o.latitude)*La(m));if(Math.abs(p)>1)return null;const y=s*Math.acos(p)/fe,b=wi(Cc(h,o.longitude)-g);h+=wi(y-b)/360.985647*it}return h}function Pn(r){const o=new Map;return(i,s)=>{const h=o.get(i);if(h!==void 0)return h;o.size>=r&&o.clear();const d=s();return o.set(i,d),d}}const Gi=r=>`${r.getFullYear()}-${r.getMonth()+1}-${r.getDate()}`,On=r=>`${r.latitude},${r.longitude},${r.timezone},${r.timezoneOffset}`,_8=Pn(1500);function Ve(r,o){return _8(`${Gi(r)}|${On(o)}`,()=>{const i=fu(r,o);return{start:i,sunrise:mu(i,o,-.833,-1),sunset:mu(i,o,-.833,1)}})}function Dc(r,o){const{start:i,sunrise:s,sunset:h}=Ve(r,o);let d=i+it/2;for(let m=0;m<3;m++)d-=wi(Cc(d,o.longitude)-Oi(d).ra)/360.985647*it;const g=m=>[mu(i,o,m,-1),mu(i,o,m,1)];return{start:i,sunrise:s,sunset:h,noon:d,civil:g(-6),nautical:g(-12),astronomical:g(-18),golden:g(6)}}const ju=29.530588861;function L7(r,o){let i=r;for(let s=0;s<12;s++){const h=wi(o-Dt(i))/12.1907*it;if(i+=h,Math.abs(h)<1e3)break}return i}const W2=new Map;function rn(r){let o=W2.get(r);return o===void 0&&(o=L7(L8(245155009766e-5+ju*r),0),W2.set(r,o)),o}function Bc(r){let o=Math.round((qe(r)-245155009766e-5)/ju);for(;rn(o)>r;)o--;for(;rn(o+1)<=r;)o++;return o}function Bt(r,o){const i=rt(o-Dt(r));return L7(r+i/360*ju*it,o)}const Cn=(r,o)=>kn(kc(r),r,o).alt;function Mu(r,o,i=24){let h=null,d=null,g=r,m=Cn(g,o)- -.833;for(let p=1;p<=i&&(h===null||d===null);p++){const y=r+p*36e5,b=Cn(y,o)- -.833;if(m<0!=b<0){let j=g,A=y;for(let C=0;C<12;C++){const k=(j+A)/2;Cn(k,o)- -.833<0==m<0?j=k:A=k}m<0?h??=(j+A)/2:d??=(j+A)/2}g=y,m=b}return{rise:h,set:d}}const J8=Pn(600);function cc(r,o){return J8(`${Gi(r)}|${On(o)}`,()=>{const{sunset:i}=Ve(r,o);if(i===null)return null;const s=rn(Math.round((qe(i)-245155009766e-5)/ju)),h=Cn(i,o)>-.833,d=h?Mu(i,o,14).set:null,g=d===null?0:(d-i)/6e4,m=i+g*6e4*4/9,p=kn(Oi(m),m,o),y=kn(kc(m),m,o),b=Math.acos(Math.min(1,Qa(p.dec)*Qa(y.dec)+La(p.dec)*La(y.dec)*La(p.ra-y.ra)))/fe,j=Math.asin(1737.4/y.km)/fe*60*(1-La(b)),A=y.alt-p.alt-(-.1018*j**3+.7319*j**2-6.3226*j+7.1651);return{band:!h||s>i||A<-.96?"none":A<2?"optical":A<5.65?"likely":"eye",v:A,sunset:i,bestTime:m,ageHours:(i-s)/36e5,altitude:Cn(i,o),elongation:b,lagMinutes:g}})}const gu=(r,o)=>kn(Oi(r),r,o).alt;function Y8(r,o){let i=r+rt(o-Dl(r))/.98565*it;for(let s=0;s<6;s++)i+=wi(o-Dl(i))/.98565*it;return i}function _7(r,o){const i=new Date(r+Bl(o,r)*36e5);return new Date(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())}const iu=696e3,ru=1737.4,uu=6378.14,Ye=(r,o)=>Math.asin(r/o)/fe,su=(r,o)=>2*Math.asin(Math.sqrt(Qa((r.dec-o.dec)/2)**2+La(r.dec)*La(o.dec)*Qa((r.ra-o.ra)/2)**2))/fe;function q8(r,o,i){let s=1/0,h=r,d=!1,g=!1;for(let m=r-3.5*36e5;m<=r+3.5*36e5;m+=3e5){const p=Oi(m),y=kc(m);if(o==="moon"){const b={ra:rt(p.ra+180),dec:-p.dec},j=1.02*(.99834*Ye(uu,y.km)+Ye(uu,p.km)-Ye(iu,p.km)),A=su(b,y),C=Ye(ru,y.km);A-j-C<s&&(s=A-j-C,h=m,g=A+C<j),A<j+C&&kn(y,m,i).alt>0&&(d=!0)}else{const b=su(p,y)-Ye(uu,y.km)+Ye(uu,p.km)-Ye(iu,p.km)-Ye(ru,y.km);b<s&&(s=b,h=m);const j=kn(p,m,i),A=kn(y,m,i),C=Ye(iu,j.km)+Ye(ru,A.km);j.alt>0&&su(j,A)<C&&(d=!0,su(j,A)<Ye(ru,A.km)-Ye(iu,j.km)&&(g=!0))}}return s<0?{at:h,body:o,total:g,seen:d}:null}const ya=(r,o)=>new Date(r.getFullYear(),r.getMonth(),r.getDate()+o),la=r=>Math.round(Date.UTC(r.getFullYear(),r.getMonth(),r.getDate())/864e5),J7=r=>{const o=new Date(r*864e5);return new Date(o.getUTCFullYear(),o.getUTCMonth(),o.getUTCDate())},V8=(r,o)=>Math.ceil(29.5*(o-1))+(r-1)*354+Math.floor((3+11*r)/30)-492148,hc=(r,o,i)=>{const s=r*12+(o-1)+i;return{year:Math.floor(s/12),month:s%12+1}};let Di;function Z8(r){if(Di===void 0)try{const i=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{timeZone:"UTC",year:"numeric",month:"numeric",day:"numeric"});Di=i.resolvedOptions().calendar==="islamic-umalqura"?i:null}catch{Di=null}if(!Di)return null;const o={};for(const{type:i,value:s}of Di.formatToParts(r*864e5))o[i]=parseInt(s,10);return{year:o.year,month:o.month,day:o.day}}const X8=Pn(2e3);function dc(r,o,i,s){return X8(`${r}/${o}/${i==="local"?On(s):""}`,()=>{const h=V8(r,o);if(i==="umalqura"){for(let p=h-4;p<=h+4;p++){const y=Z8(p);if(y&&y.year===r&&y.month===o&&y.day===1)return p}return h}const d=Math.round(((h-1.5)*864e5-rn(0))/(29.530588861*864e5)),g=rn(d),m=Math.floor((g+s.longitude/15*36e5)/864e5);for(let p=m;p<m+4;p++){const y=cc(J7(p),s);if(y&&(y.band==="eye"||y.band==="likely"))return p+1}return m+2})}function fc(r,o,i,s={}){return J7(dc(r,o,s.rule??"local",s.place??Cl)+i-1-(s.adjustment??0))}const Q8=Pn(3e3);function W8(r,o={}){const i=o.rule??"local",s=o.place??Cl,h=o.adjustment??0;return Q8(`${Gi(r)}/${h}/${i}/${On(s)}`,()=>{const d=la(r)+h,g=Math.floor((d+492148)/29.530588861);let m=hc(1,1,g+1);for(;dc(m.year,m.month,i,s)>d;)m=hc(m.year,m.month,-1);return{...m,day:d-dc(m.year,m.month,i,s)+1,monthName:oc.english[m.month-1],monthNameArabic:oc.arabic[m.month-1]}})}function Y7(r,o,i={}){const s=hc(r,o,1);return la(fc(s.year,s.month,1,i))-la(fc(r,o,1,i))}const F8={"1-1":"Islamic new year","1-10":"Ashura","3-12":"Mawlid","7-27":"Shab-e-Miraj (traditional date)","8-15":"Shab-e-Barat (mid-Shaban)","9-1":"Ramadan begins","9-20":"Last ten nights begin at sunset","10-1":"Eid al-Fitr","12-1":"First ten days of Dhul Hijjah","12-8":"Hajj begins","12-9":"Day of Arafah","12-10":"Eid al-Adha","12-11":"Days of Tashriq begin"},$8=r=>F8[`${r.month}-${r.day}`]??null,Tl={english:["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima","Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Amavasya"],hindi:["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा","प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","अमावस्या"]},F2={english:["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"],hindi:["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वाफाल्गुनी","उत्तराफाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वाभाद्रपद","उत्तराभाद्रपद","रेवती"]},$2={english:["Vishkumbha","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma","Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata","Variyan","Parigha","Shiva","Siddha","Sadhya","Shubha","Shukla","Brahma","Indra","Vaidhriti"],hindi:["विष्कुम्भ","प्रीति","आयुष्मान","सौभाग्य","शोभन","अतिगण्ड","सुकर्मा","धृति","शूल","गण्ड","वृद्धि","ध्रुव","व्याघात","हर्षण","वज्र","सिद्धि","व्यतीपात","वरीयान","परिघ","शिव","सिद्ध","साध्य","शुभ","शुक्ल","ब्रह्म","इन्द्र","वैधृति"]},I2={english:["Bava","Balava","Kaulava","Taitila","Garija","Vanija","Vishti","Shakuni","Chatushpada","Naga","Kimstughna"],hindi:["बव","बालव","कौलव","तैतिल","गरज","वणिज","विष्टि","शकुनि","चतुष्पद","नाग","किंस्तुघ्न"]},a7={english:["Ravivara","Somavara","Mangalavara","Budhavara","Guruvara","Shukravara","Shanivara"],hindi:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"]},e7={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]},t7=360/27,mc=r=>(r%360+360)%360;function I8(r){const o=Math.floor(r/6);return o===0?10:o>=57?o-50:(o-1)%7}const yu=r=>Math.floor(mc(Dl(r)-G7(r))/30),n7=new Map;function Kc(r){let o=n7.get(r);if(!o){const i=rn(r),s=yu(i),h=(s+1)%12,d=new Date(i),g=d.getUTCFullYear()-(h>=8&&d.getUTCMonth()<6?1:0);o={index:h,isAdhik:yu(rn(r+1))===s,samvat:g+57},n7.set(r,o)}return o}function l7(r,o){const{start:i,sunrise:s}=Ve(r,o);return Math.floor(Dt(s??i+6*36e5)/12)}const a3=Pn(3e3);function q7(r,o="purnimanta",i=Cl,s=0){return a3(`${Gi(r)}/${o}/${s}/${On(i)}`,()=>{const h=ya(r,s),{start:d,sunrise:g}=Ve(h,i),m=g??d+6*36e5,p=Dt(m),y=G7(m),b=Math.floor(p/12),j=mc(Tc(m)-y),A=Math.floor(j/t7),C=Math.floor(mc(j+Dl(m)-y)/t7),k=I8(p),H=b>=15,U=Kc(Bc(m)),B=o==="purnimanta"&&H&&!U.isAdhik?(U.index+1)%12:U.index,Z=r.getDay(),q=(l7(ya(h,1),i)-b+30)%30===2?(b+1)%30:-1;return{tithi:{name:Tl.english[b],nameHindi:Tl.hindi[b],number:b%15+1,paksha:H?"krishna":"shukla"},nakshatra:{name:F2.english[A],nameHindi:F2.hindi[A],number:A+1},yoga:{name:$2.english[C],nameHindi:$2.hindi[C],number:C+1},karana:{name:I2.english[k],nameHindi:I2.hindi[k],number:k+1},vara:{name:a7.english[Z],nameHindi:a7.hindi[Z]},masa:{name:e7.english[B],nameHindi:e7.hindi[B],isAdhik:U.isAdhik,month:B+1},samvat:U.samvat,skipped:q<0?null:{name:Tl.english[q],nameHindi:Tl.hindi[q],number:q%15+1,paksha:q>=15?"krishna":"shukla"},repeated:l7(ya(h,-1),i)===b}})}function zc(r,o){const i=[];let s=Math.floor(Dt(r)/12),h=Bt(r-1.3*864e5,s*12);for(;h<o;){const d=Bt(h+432e5,(s+1)%30*12);i.push({index:s,from:h,to:d,number:s%15+1,paksha:s>=15?"krishna":"shukla",name:Tl.english[s],nameHindi:Tl.hindi[s]}),s=(s+1)%30,h=d}return i}const i7=(r,o)=>{const{sunset:i}=Ve(r,o);return i!==null&&Math.floor(Dt(i)/12)===29?i:null};function e3(r,o,i,s="purnimanta"){const h=i7(o,i);if(h!==null&&i7(ya(o,-1),i)===null){const g=Kc(Bc(h));if(g.index===6&&!g.isAdhik)return"Diwali"}if([r.repeated?null:r.tithi,r.skipped].some(g=>g?.paksha==="shukla"&&g.number===1)){const g=q7(ya(o,1),s,i);if(g.masa.month===1&&!g.masa.isAdhik&&g.tithi.paksha==="shukla")return"Hindu new year"}for(const g of[r.tithi,r.skipped]){if(g?.number===11)return"Ekadashi";if(g?.number===15)return g.paksha==="shukla"?"Purnima":"Amavasya"}return null}const t3=[["Ram Navami",0,8,"midday"],["Hanuman Jayanti",0,14,"sunrise"],["Buddha Purnima",1,14,"sunrise"],["Guru Purnima",3,14,"sunrise"],["Raksha Bandhan",4,14,"sunrise"],["Janmashtami",4,22,"midnight"],["Ganesh Chaturthi",5,3,"midday"],["Navratri begins",6,0,"sunrise"],["Dussehra",6,9,"afternoon"],["Karwa Chauth",6,18,"dusk"],["Dhanteras",6,27,"dusk"],["Govardhan Puja",7,0,"sunrise"],["Bhai Dooj",7,1,"midday"],["Chhath Puja",7,5,"sunrise"],["Guru Nanak Jayanti",7,14,"sunrise"],["Vasant Panchami",10,4,"morning"],["Maha Shivaratri",10,28,"midnight"]];function Ec(r,o,i){const{start:s,sunrise:h,sunset:d}=Ve(r,i),g=h??s+6*36e5,m=d??s+18*36e5,p={sunrise:0,morning:.25,midday:.5,afternoon:.66,dusk:1,midnight:0}[o];return o==="midnight"?m+(864e5-(m-g))/2:g+(m-g)*p}function r7(r,o,i,s){const h=_7(r,s);for(let d=-1;d<3;d++){const g=ya(h,d),m=Ec(g,i,s);if(m>=r&&m<o)return g}return h}const n3=Pn(200);function l3(r,o){return n3(`${r}|${On(o)}`,()=>{const i=new Map,s=Kc(r),h=rn(r),d=(m,p)=>i.set(la(m),[...i.get(la(m))??[],p]);if(s.isAdhik)return i;const g=m=>{const p=m===0?h:Bt(h+(m-1.5)*.984*864e5,m*12);return[p,Bt(p+432e5,(m+1)*12%360)]};for(const[m,p,y,b]of t3)p===s.index&&d(r7(...g(y),b,o),m);if(s.index===11){const[m,p]=g(14),y=r7(m,p,"dusk",o),b=Ve(ya(y,1),o),j=Bt(m+36e5,174)>Ec(y,"midnight",o)&&b.sunrise!==null&&b.sunset!==null&&p>b.sunrise+(b.sunset-b.sunrise)*7/8,A=ya(y,j?1:0);d(A,"Holika Dahan"),d(ya(A,1),"Holi")}return i})}function i3(r,o){const i=Ve(r,o).start,s=Bc(i+432e5),h=[];for(const d of[s-1,s,s+1])h.push(...l3(d,o).get(la(r))??[]);if(r.getMonth()===0&&r.getDate()>10&&r.getDate()<20){const d=g=>Ec(g,"dusk",o);yu(d(r))===9&&yu(d(ya(r,-1)))===8&&h.push("Makar Sankranti")}return h}function r3(r,o,i){const s=[8,2,7,5,6,4,3][r],h=(i-o)/8;return[o+(s-1)*h,o+s*h]}const u7={"1-1":"New Year's Day","3-8":"Women's Day","4-22":"Earth Day","5-1":"Labour Day","12-25":"Christmas"},s7={"1-26":"Republic Day","4-14":"Ambedkar Jayanti","8-15":"Independence Day","9-5":"Teachers' Day","10-2":"Gandhi Jayanti","11-14":"Children's Day"};function u3(r){const o=r%19,i=Math.floor(r/100),s=r%100,h=(19*o+i-Math.floor(i/4)-Math.floor((i-Math.floor((i+8)/25)+1)/3)+15)%30,d=(32+2*(i%4)+2*Math.floor(s/4)-h-s%4)%7,g=h+d-7*Math.floor((o+11*h+22*d)/451)+114;return new Date(r,Math.floor(g/31)-1,g%31+1)}function s3(r,o){const i=`${r.getMonth()+1}-${r.getDate()}`,s=[];if(u7[i]&&s.push(u7[i]),s7[i]&&/^Asia\/(Kolkata|Calcutta)$/.test(o.timezone)&&s.push(s7[i]),r.getMonth()===2||r.getMonth()===3){const h=u3(r.getFullYear()),d=Math.round((h.getTime()-r.getTime())/864e5);d===2&&s.push("Good Friday"),d===0&&s.push("Easter")}return s}const o7={"2-14":"Valentine's Day","3-20":"Day of Happiness","3-22":"Water Day","4-7":"World Health Day","4-23":"Book Day","5-31":"No Tobacco Day","6-5":"Environment Day","6-21":"Yoga Day","7-11":"Population Day","8-19":"Photography Day","9-21":"Day of Peace","10-5":"World Teachers' Day","10-10":"Mental Health Day","10-31":"Halloween","11-19":"Men's Day","12-1":"AIDS Day","12-3":"Day of Persons with Disabilities","12-10":"Human Rights Day","12-24":"Christmas Eve","12-31":"New Year's Eve"},c7={"1-12":"National Youth Day","1-15":"Army Day","1-23":"Netaji Jayanti","1-25":"Voters' Day","1-30":"Martyrs' Day","2-28":"Science Day","4-24":"Panchayati Raj Day","5-11":"Technology Day","7-1":"Doctors' Day","7-26":"Kargil Victory Day","8-7":"Handloom Day","8-29":"Sports Day","9-14":"Hindi Diwas","9-15":"Engineers' Day","10-8":"Air Force Day","10-31":"National Unity Day","11-26":"Constitution Day","12-4":"Navy Day","12-16":"Victory Day","12-23":"Farmers' Day"};function o3(r,o){const i=r.getMonth()+1,s=r.getDate(),h=`${i}-${s}`,d=[];if(o7[h]&&d.push(o7[h]),c7[h]&&/^Asia\/(Kolkata|Calcutta)$/.test(o.timezone)&&d.push(c7[h]),r.getDay()===0){const g=Math.ceil(s/7);i===5&&g===2&&d.push("Mother's Day"),i===6&&g===3&&d.push("Father's Day"),i===8&&g===1&&d.push("Friendship Day")}return d}const Su=r=>({adjustment:r.hijriAdjustment,rule:r.hijriRule,place:r.userLocation}),ut=(r,o)=>W8(r,Su(o)),Kt=(r,o)=>q7(r,o.monthSystem,o.userLocation,o.panchangAdjustment),ce=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`;function Ui(r){const[o,i,s]=r.split("-").map(Number);return new Date(o,i-1,s)}const V7=(r,o)=>la(r)===la(o);function c3(r,o,i){const s=Ui(r.date);if(V7(s,o))return!0;if(r.recurring==="none"||la(o)<la(s))return!1;if(r.recurring==="weekly")return s.getDay()===o.getDay();const h=r.recurring==="yearly";if(r.calendarType==="hijri"){const g=ut(s,i),m=ut(o,i);return h&&g.month!==m.month?!1:m.day===g.day||g.day===30&&m.day===29&&Y7(m.year,m.month,Su(i))===29}if(r.calendarType==="panchang"){const g=Kt(s,i),m=Kt(o,i);return h&&(g.masa.month!==m.masa.month||m.masa.isAdhik)?!1:[m.repeated?null:m.tithi,m.skipped].some(y=>y?.number===g.tithi.number&&y.paksha===g.tithi.paksha)}if(h&&s.getMonth()!==o.getMonth())return!1;const d=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();return o.getDate()===Math.min(s.getDate(),d)}function En(r,o,i,s=!0){return{date:r,gregorian:{day:r.getDate(),month:r.getMonth(),year:r.getFullYear()},hijri:ut(r,i),panchang:Kt(r,i),events:o.filter(h=>c3(h,r,i)),isToday:V7(r,new Date),isCurrentMonth:s,dayOfWeek:r.getDay()}}function Rn(r,o,i){const s=[];if(o.includes("gregorian"))for(const d of s3(r.date,i.userLocation))s.push({calendar:"gregorian",name:d});const h=o.includes("hijri")&&$8(r.hijri);if(h&&s.push({calendar:"hijri",name:h}),o.includes("panchang")){const d=i3(r.date,i.userLocation),g=e3(r.panchang,r.date,i.userLocation,i.monthSystem);g&&(!d.length||!gc.has(g))&&d.push(g);for(const m of d)s.push({calendar:"panchang",name:m})}return s}const gc=new Set(["Ekadashi","Purnima","Amavasya"]);function Rc(r,o){if(r.hijri.day>3&&r.hijri.day<27)return null;const i=cc(r.date,o.userLocation);if(!i||i.ageHours<-12||i.ageHours>72)return null;const s=cc(ya(r.date,-1),o.userLocation);return s&&s.ageHours>0&&(s.band==="eye"||s.band==="likely")?null:i}const pu={none:{short:"No moon",long:"The new crescent cannot be seen this evening, even with a telescope."},optical:{short:"Telescope",long:"The new crescent may be found with binoculars or a telescope, not by eye."},likely:{short:"Faint moon",long:"The new crescent may be seen by eye if the sky is very clear."},eye:{short:"Crescent",long:"The new crescent should be easy to see by eye in a clear sky."}},Dn=(r,o,i)=>{if(o==="gregorian")return`${r.getFullYear()}-${r.getMonth()}`;if(o==="hijri"){const h=ut(r,i);return`${h.year}-${h.month}`}const s=Kt(r,i);return`${s.masa.month}-${s.masa.isAdhik}`};function Kl(r,o,i){if(o==="gregorian")return{first:new Date(r.getFullYear(),r.getMonth(),1),last:new Date(r.getFullYear(),r.getMonth()+1,0)};if(o==="hijri"){const g=ut(r,i),m=ya(r,1-g.day);return{first:m,last:ya(m,Y7(g.year,g.month,Su(i))-1)}}const s=Dn(r,o,i);let h=ya(r,0),d=h;for(;Dn(ya(h,-1),o,i)===s;)h=ya(h,-1);for(;Dn(ya(d,1),o,i)===s;)d=ya(d,1);return{first:h,last:d}}function h3(r,o,i,s){const{first:h,last:d}=Kl(r,o,s);return i>0?ya(d,1):Kl(ya(h,-1),o,s).first}function yc(r,o,i){return o==="gregorian"?r.getFullYear():o==="hijri"?ut(r,i).year:Kt(r,i).samvat}function d3(r,o,i,s){if(r==="gregorian")return new Date(o,i-1,1);if(r==="hijri")return fc(o,i,1,Su(s));let h=new Date(o-57,2+i-1,1);for(let d=0;d<80;d++,h=ya(h,1)){const g=Kt(h,s);if(g.masa.month===i&&!g.masa.isAdhik&&g.samvat===o)return Kl(h,r,s).first}return new Date(o-57,2+i-1,15)}function f3(r,o,i,s,h){const{first:d,last:g}=Kl(r,o,h),m=(d.getDay()-i+7)%7,p=la(g)-la(d)+1,y=Math.ceil((m+p)/7)*7,b=Array.from({length:y},(j,A)=>En(ya(d,A-m),s,h,A>=m&&A<m+p));return{first:d,last:g,days:b}}function zl(r,o,i){const s=o==="gregorian"?r.gregorian.day:o==="hijri"?r.hijri.day:r.panchang.tithi.number;return Ct(s,zn(i))}const Bn=(r,o)=>o==="hindi"?r==="shukla"?"शुक्ल":"कृष्ण":r==="shukla"?"Shukla":"Krishna";function Kn(r,o,i){if(o==="gregorian")return hu(o,r.gregorian.month+1,i);if(o==="hijri")return hu(o,r.hijri.month,i);const{month:s,isAdhik:h}=r.panchang.masa;return`${h?i==="hindi"?"अधिक ":"Adhik ":""}${hu(o,s,i)}`}const Hi=(r,o,i)=>Dn(r.date,o,i)!==Dn(ya(r.date,-1),o,i);function Pi(r,o,i,s,h){const d=[];for(let j=r.first;la(j)<=la(r.last);j=ya(j,1))(!d.length||Dn(j,o,h)!==Dn(d[d.length-1].date,o,h))&&d.push(En(j,[],h));const g=zn(i),m=j=>{if(s==="numeric"){const C=o==="gregorian"?j.gregorian.month+1:o==="hijri"?j.hijri.month:j.panchang.masa.month;return Ct(C,g).padStart(2,Ct(0,g))}const A=Kn(j,o,i);return o==="gregorian"&&i==="english"&&(s.startsWith("short")||d.length>1)?A.slice(0,3):A},p=j=>{const A=yc(j,o,h);return Ct(s==="short-year"?A%100:A,g)},y=p(r.first),b=p(r.last);return{months:[...new Set(d.map(m))].join(" – "),year:s==="month-only"?"":y===b?b:`${y} – ${b}`}}const m3=(r,o)=>Ve(r.date,o.userLocation);function Z7(r,o,i){const s=o.map(h=>{let d=0;return r.map((g,m)=>d+=m>0&&Hi(g,h,i)?1:0)});return r.map((h,d)=>[...o.flatMap((g,m)=>[d%7>0&&s[m][d]!==s[m][d-1]&&`l-${g}`,d>6&&s[m][d]!==s[m][d-7]&&`t-${g}`]),s[0]?.[d]%2===1&&`in-${o[0]}`].filter(Boolean).join(" "))}const Fe={gregorian:"Gregorian",hijri:"Hijri",panchang:"Panchang"};function Xa({options:r,value:o,onChange:i,labels:s}){return c.jsx("div",{className:"choices",role:"radiogroup",children:r.map(h=>c.jsx("button",{type:"button",role:"radio","aria-checked":o===h,onClick:()=>i(h),children:s?.[h]??h},h))})}function Ua({label:r,hint:o,children:i}){return c.jsxs("div",{className:"form-row",children:[c.jsx("p",{className:"form-label",children:r}),o&&c.jsx("p",{className:"form-hint",children:o}),i]})}function zi({label:r,value:o,onChange:i}){return c.jsxs("div",{className:"color-row",children:[c.jsxs("label",{children:[c.jsx("input",{type:"color",value:o||"#8795aa",onChange:s=>i(s.target.value)}),c.jsx("span",{children:r})]}),o?c.jsx("button",{type:"button",onClick:()=>i(""),children:"Reset"}):c.jsx("small",{children:"Follows the theme"})]})}function wn({checked:r,onChange:o,label:i,description:s}){return c.jsxs("label",{className:"toggle",children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{className:"form-label",children:i}),s&&c.jsx("span",{className:"form-hint",children:s})]}),c.jsx("input",{type:"checkbox",role:"switch",checked:r,onChange:h=>o(h.target.checked)}),c.jsx("i",{"aria-hidden":!0})]})}function g3({value:r,onChange:o,options:i,labels:s,label:h}){return c.jsx("select",{className:"field","aria-label":h,value:r,onChange:d=>o(d.target.value),children:i.map(d=>c.jsx("option",{value:d,children:s?.[d]??d},d))})}function pc({value:r,onChange:o,min:i,max:s,label:h}){const[d,g]=w.useState(null);return c.jsxs("span",{className:"flex items-center gap-2",children:[c.jsx("input",{className:"field !w-24",type:"number","aria-label":h,min:i,max:s,value:d??r,onChange:m=>g(m.target.value),onBlur:()=>{d!==null&&o(Math.max(i,Math.min(s,parseInt(d)||r))),g(null)},onKeyDown:m=>m.key==="Enter"&&m.currentTarget.blur()}),c.jsxs("span",{className:"form-hint",children:["pixels, ",i," to ",s]})]})}const y3={month:"M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z",day:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",events:"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",settings:"M4 7h9m5 0h2M4 17h2m5 0h9M15.5 9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8.5 19.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",calendars:"M8 4h10a2 2 0 012 2v10M6 8h8a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2z",look:"M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1.300-1-1.500-1-2.700 0-.9.8-1.500 1.800-1.500H17a4 4 0 004-4c0-4.400-4-8-9-8zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01",week:"M4 5h16v14H4zM9.300 5v14M14.700 5v14",title:"M5 6h14M12 6v13M9 19h6",picture:"M4 5h16v14H4zM4 16l4.500-4.500 4 4L15 13l5 5M15.500 9h.01",place:"M12 21s7-6.100 7-11.500a7 7 0 10-14 0C5 14.900 12 21 12 21zM12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z",save:"M12 4v11m0 0l-4-4m4 4l4-4M5 19h14",back:"M15 19l-7-7 7-7",next:"M9 5l7 7-7 7",add:"M12 5v14M5 12h14",close:"M6 18L18 6M6 6l12 12",light:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",dark:"M20.400 15.400A9 9 0 018.600 3.600 9 9 0 1020.400 15.400z"};function Wa({name:r,size:o=22}){return c.jsx("svg",{width:o,height:o,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:"shrink-0",children:c.jsx("path",{d:y3[r]})})}const p3={gregorian:"CE",hijri:"AH",panchang:"Vikram Samvat"};function X7({settings:r,basis:o,span:i,onPick:s,onClose:h}){const d=r.primaryCalendar,g=r[`${d}Settings`].language,m=U=>d==="gregorian"?U.getMonth()+1:d==="hijri"?ut(U,o).month:Kt(U,o).masa.month,p={year:yc(i.last,d,o),month:m(i.last)},y=new Date,b={year:yc(y,d,o),month:m(y)},[j,A]=w.useState(p.year),C=Number.isInteger(j)&&j>=1&&j<=9999,k=w.useMemo(()=>C?Array.from({length:12},(U,B)=>d3(d,j,B+1,o)):[],[C,d,j,o]),H=U=>{s(U),h()};return c.jsx("div",{className:"modal-overlay",onClick:h,onKeyDown:U=>U.key==="Escape"&&h(),children:c.jsxs("div",{className:"month-picker",role:"dialog","aria-label":"Choose a month",onClick:U=>U.stopPropagation(),children:[c.jsxs("div",{className:"picker-head",children:[c.jsx("h3",{children:"Choose a month"}),c.jsx("button",{type:"button",className:"round",onClick:h,"aria-label":"Close",children:c.jsx(Wa,{name:"close",size:20})})]}),c.jsxs("div",{className:"picker-year",children:[c.jsx("button",{type:"button",className:"round",onClick:()=>A(j-1),"aria-label":"Previous year",children:c.jsx(Wa,{name:"back"})}),c.jsxs("label",{children:[c.jsx("input",{type:"number",inputMode:"numeric",value:j,"aria-label":"Year",onChange:U=>A(Number(U.target.value)),className:"year-input"}),c.jsxs("small",{children:[Fe[d],", ",p3[d]]})]}),c.jsx("button",{type:"button",className:"round",onClick:()=>A(j+1),"aria-label":"Next year",children:c.jsx(Wa,{name:"next"})})]}),c.jsx("div",{className:"picker-grid",children:Array.from({length:12},(U,B)=>B+1).map(U=>{const B=j===p.year&&U===p.month,Z=j===b.year&&U===b.month;return c.jsxs("button",{type:"button",disabled:!C,"aria-pressed":B,className:`month-choice ${B?"on":""} ${Z?"now":""}`,onClick:()=>H(k[U-1]),children:[c.jsxs("small",{children:[Ct(U,zn(g)),Z&&c.jsx("em",{children:"Now"})]}),c.jsx("span",{className:g,children:hu(d,U,g)}),d!=="gregorian"&&c.jsx("small",{children:k[U-1]?.toLocaleDateString("en-US",{day:"numeric",month:"short",year:"2-digit"})})]},U)})}),c.jsx("button",{type:"button",className:"main-button w-full mt-3",onClick:()=>H(y),children:"Go to this month"})]})})}function h7({back:r=!1}){return c.jsx("svg",{className:"w-5 h-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,"aria-hidden":!0,children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:r?"M15 19l-7-7 7-7":"M9 5l7 7-7 7"})})}function v3({settings:r,basis:o,span:i,hasToday:s,onGo:h,onJump:d,onToday:g,onLead:m,onCalendars:p}){const[y,b]=w.useState(!1),j=r.primaryCalendar,A=r[`${j}Settings`],C=Pi(i,j,A.language,A.headerFormat,o),k=r.enabledCalendars.filter(H=>H!==j);return c.jsxs("div",{className:"month-header",children:[c.jsx("button",{onClick:()=>h(-1),className:"nav-button","aria-label":"Previous month",children:c.jsx(h7,{back:!0})}),c.jsxs("div",{className:"min-w-0 flex-1 text-center",children:[c.jsxs("button",{className:`month-title ${A.language}`,onClick:()=>b(!0),title:"Choose a month",style:{fontSize:r.headerTypography.fontSize,fontWeight:vu[r.headerTypography.fontWeight]},children:[C.months," ",c.jsx("span",{className:"month-year",children:C.year})]}),c.jsxs("div",{className:"flex flex-wrap justify-center gap-2 mt-2",children:[k.map(H=>{const U=r[`${H}Settings`],B=Pi(i,H,U.language,U.headerFormat,o);return c.jsxs("button",{onClick:()=>m(H),className:`calendar-tag ${H}`,title:`Make ${Fe[H]} the main calendar`,children:[c.jsxs("span",{className:U.language,children:[B.months," ",B.year]}),c.jsx("svg",{className:"w-3 h-3 opacity-60",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,"aria-hidden":!0,children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M7 16V5m0 0L3.5 8.5M7 5l3.5 3.5M17 8v11m0 0l3.5-3.5M17 19l-3.5-3.5"})})]},H)}),c.jsxs("button",{type:"button",onClick:p,className:"calendars-button no-print",children:[c.jsx(Wa,{name:"calendars",size:16}),"Calendars"]})]})]}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("button",{onClick:g,className:`today-button ${s?"here":""}`,children:"Today"}),c.jsx("button",{onClick:()=>h(1),className:"nav-button","aria-label":"Next month",children:c.jsx(h7,{})})]}),y&&c.jsx(X7,{settings:r,basis:o,span:i,onPick:d,onClose:()=>b(!1)})]})}function Q7(r,o){return r===5&&o.friday||r===6&&o.saturday||r===0&&o.sunday||o.default}const W7=r=>Array.from({length:7},(o,i)=>(r+i)%7);function b3(r,o,i){const s=i.startsWith("full")?o:r;return i.endsWith("upper")?s.toUpperCase():s}function j3({firstDayOfWeek:r,vertical:o,weekdayHeader:i,language:s}){const h=w7[s];return c.jsx("div",{className:o?"weekday-header vertical":"weekday-header",children:W7(r).map(d=>c.jsx("div",{className:`weekday-cell ${s}`,style:{fontSize:i.fontSize,fontWeight:vu[i.fontWeight]},children:b3(h.short[d],h.full[d],i.format)},d))})}const M3={new:"New Moon","waxing-crescent":"Waxing Crescent","first-quarter":"First Quarter","waxing-gibbous":"Waxing Gibbous",full:"Full Moon","waning-gibbous":"Waning Gibbous","last-quarter":"Last Quarter","waning-crescent":"Waning Crescent"};function Au(r){const o=Dt(r),i=Dt(r-432e5),s=(Dt(r+432e5)-i+360)%360,h=g=>(g-i+360)%360<s,d=h(0)?"new":h(90)?"first-quarter":h(180)?"full":h(270)?"last-quarter":o<90?"waxing-crescent":o<180?"waxing-gibbous":o<270?"waning-gibbous":"waning-crescent";return{phase:d,name:M3[d],angle:o,waxing:o<180,illumination:Math.round((1-Math.cos(o*Math.PI/180))*50)}}const S3=Pn(1500);function xu(r,o){return S3(`${Gi(r)}|${On(o)}`,()=>{const{start:i,sunset:s}=Ve(r,o);return Au(s??i+18*36e5)})}const d7=.145,A3=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;function Nu(r,o){if(!/^#[0-9a-f]{6}$/i.test(r))return r;const[i,s,h]=[1,3,5].map(k=>A3(parseInt(r.slice(k,k+2),16)/255)),d=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*h),g=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*h),m=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*h),p=.2104542553*d+.793617785*g-.0040720468*m,y=1.9779984951*d-2.428592205*g+.4505937099*m,b=.0259040371*d+.7827717662*g-.808675766*m;if(Math.hypot(y,b)<=d7)return r;const[j,A]=o==="dark"?[.72,.82]:[.46,.54],C=(Math.atan2(b,y)*180/Math.PI+360)%360;return`oklch(${Math.min(A,Math.max(j,p)).toFixed(3)} ${d7} ${C.toFixed(1)})`}const x3="data:image/webp;base64,UklGRt4gAABXRUJQVlA4WAoAAAAQAAAAxwAAxwAAQUxQSHcFAAABziCbtEn+/7tk7BgRyRL5wE73KShr+2dGlJJqjW376ArG1srm2sZdGGvbM8vji9DYtqf7dFLP06lWOvmPZ37/+lf9ExEQJMmN22ABg1gvgNyhvuA4km1VyfN7hg5k9KLAnVWz/P4jQm3AtI39RAoCZlQJaautcLDz7hdGRbXbb+GSiwOewrbfqn69cPeQOGhrTEEQ2GgEgM7uZ9381Oovv7I/7Fc+IJ61eycB0FLDtDBRAWDH4259dvMP1kF2fNrzuxnWp4U4iP7ZW5sdnTWtlBSmt+TmF7+wBYZbguYsPyyzhqBSAC/GJT0qCOMwx9+1qV98aULIWEoCIwQWkf4mPd4hTM317DJ2hDDMpXSwBhnBJdLI9T0BWHrzJmduxrIgMJyxm+LSBGildZ3dPWVl32FkwXCI/krfreNoicC21xf6cWbxRCFXnyCaus054q7Xi18slopg7FN4/a6mTmO4DTT3/WRlmEnFABXh0IzG1OMQgf3DT87sCgKhOOyfINZgicBf/8HolEtFwaOD121hpPpdl74+fqry4XWteFMEVqwaP1X9sApVblJsc/PPNoPUAID4uE2ilZ154gYrQ6kJVCQGGKmm7K5pXXVo0gqqUoPla6Z01aRJlyeGqyUDrvQ2SO0QxEfAVGvbI1Nn1mhkrNIyxcEbJMullmBIbCrjLVz84SRZHVUfXoxYkTv1lRNlNVXFKty9TcTDVjOpNaASFv84JMCjk2R1VjWL3ijY+jE7sARgYLmBWfTKICQgOBsXGe8UQYW/szg3Y0GJL+hNkUOcIMXZyEJCXy+CFn9dF+BpC48VQY1z+f+IWd3/V/R4Ay3ZO8nDMrAEYWADOiUvvKoImryBlhrnj56caTIOcj60zIWfZbBEAYhspLTpndftUMiCyuuIXBb38OTpFA1/uCQqoimCNm8QS7nNLRkMc9qMdbAEpoR/vHH9uIgyzfrY5vlFd7kcdZTOrYk4bhhy+oyDNohz7tpqs2RCICA+zreqjZtdjkIqzkUZXvLLpInUDQxLUjPP+2utCpFQQRLniIuKoNN5Zk/jth/mGZ0GDn7WljauHu+hsgUzthjZ96MMlBqg0chs+aEi05oemikZPuinSSuo3PBTTM3Mmf5k+JCfs5xaY/hDUlPK/Zri+zabbd7JM3oNHLYx6bR8TZEpTjwtme7bNqPYIL47+Y0WTsiGlmQoTkjiRDNrLdUmMJNMcGjf4Uim2Cdm7sdPgh9I095blu4XeavHE9RHu2qqxT6JM90hiL5LTKlJLyfXxJcTa+LLiTX9pcGhv+WWdHDjYYr6tqKmvfRFqeY1+u01o0ix3WeW+kJiQNrCkVuGQjw0NIht3FnU1JcNVPHc74Ep2rzNZsmoN4jfhpM9fi6U1At9AM7MRjX5JXyCm+X3wCQCT/8+GKO7yg7pN5VVfudvCyX9QoTdv/x9ML/7haz2dwDKiCbDTFGumK1UzHJQzLhXzFApZgvTWTDDFCbG5r8f8bc5/roa5DgPOc6njvuC4/7muE873jcc702O9z/He6zjfdzxX8H4P3L850H+Vx3/3Q79gUMP4tDnOPRSDv0aQ0/o0Hc69LYM/bNDj+7gAxi8hoOfcfBMDL7Mwfs5+EsGD+vgkxm8uIPfd/gpMPwtHH4jDP8Xhx8Pwx/J4VfF8A9z+Lkx/PUYfocO/0mGH6jDn5Xhl8vwL3b4STP8vRl+6wz/e0ceASMfgpHXwchPYeTZOPKFGHlPjPwtRh4aI5+OkRfIyG9k5Gky8k0ZebOM/F9FHjMjH5uRV87Ij2fk+Sv6FTD6Lij6RzD6YDD6eSj6kij6qzD6xCj63Sj69ij6Dyn6KCn6QSH6Win6cyH6jP0X/dIYfd8AAFZQOCBAGwAAEHEAnQEqyADIAD5dJo5FI6IhGUo2+DgFxLOTgN+U1MYisZMdHdIW3Q53znZusN9AD9Zusg/cv0Yc0r/mf4V/pn8S/F7FN0x4VeVxEvsS8rmAjiz2ZoBt23xAOIaoCfqT1cO/l+weoP+s3ph9RZ+pjCFIGYeAcPRoztdfnyuZiVsMhFduLE+tqIIuLg9Pqxq0qyAv8KBBLtjxKJ7b7+5TG0TkcrSpiG4qXQG93Z0C5IvtbnxCX+IMwqrH073vX5JMrjVtUE0S+cMWAms1N/35ixc++nsnSiNnptcpCBp9gqErQYNx+eCw3Vkk7VGFZKBQOlBghHhRFb/UtbJCn/jis7AvIA1KMGILoA03G8y9AmzNbRcnImR4cwzwEJdpPppih+4Aj8vylYwnIrKJNNgaAouel3Y/RW2eLG+cqIKPOuZKDXDXfLvAnVXWEiWoBgq0w5wUZVWAam0G1AMqeP8TkX49+1c0SsePH3w0UQw82+TGJKn0BZQB3Xii/E6G/l3eAlSZbx7M6EoIZwy9PoByQXZ+8Gw7+YANQGGpsRSuCHJ/BgJ3MUeX/STxkaTuIgsHsVzxOCZTkw1P0gKfm82Y5/M1adZTupr3WhpAEuVwTpPLfQXyS+k3MfVmZXuK0SebiFaRnYtLQqPHb4vkgMvnFuXWkUfPR1dNEN9HQAThn2IAHqo8xS28ndGZw5AahGG5q7QLD/xbsSek51zV7BtrdQwKXOBg0qJmdc9LQeUkOIsCJOiB2jATBufywXPJBdayBHEuWhlVIuAgOzD5VFy6cC932mVJhvpqydzkyZpWCxrdN2RSn7OUZ0uuu2NN3XBYYu9heRlQJTi3sMscQkNp9f51WYZCEwAFPhjRKp5vGKZmbLyt9y6XZmai8pdkhTUidiI7lWU73vvFHeqbFkj+F3a5PMpcSPPnDHuhdkKxjcBKz0ydHsr+1J+EQnOWKOt0tYtbKXamMfYpL5xcGBqbtihKivKqRpAHSznuPRwKHgBjCfO9Ez4ukDfkZsEZyZxo1ottTTb+K18Ou5obyNcw0ZMN/bV+PuRA0vxVYkI4qn5RmpgP8/au/QbQWeraJ1Fl1elrs6dArTl9Mf5aySxb9Q7QUg8zyTQW83y8tTJBekYQhj5ILeGhuTc11SGSL6+c367AvjmVOINvv3p4AqZ43yZyEP6AH9vfumZEJZkUvl2YKcC6RFKwSwc+6FxkUuYwAAD+6C+NllU1D/ZwP+IFISfEmPbKN2UHdSTqvc8XcivWsf0/2J+0d185M+y+7pvuNytvZB//x5E/dD4gI8e6LUXVlPhd6+B3s6rHYTXjgSC5J0GFoUMx0eO5oVnqMJbI2ZFST+IMzKgFnr7tL0RiAnj7tK4V9QkgnurRe5hzsGFmTVej0S17u7yXpMIPy/23BITxZMW5YwjeQPf3wIQE8O/ta5nOHNvdITPvb0Cg58CLon8d4ynfHLAUI8IwvEtKKjQSXLbxI0wFXt7kx9TzCF9dC1Gpvcx59F74QtQSS39NT1wZpK7HXKOE39b7lrRutRmasrBWzQLqH4HC85AuZVduYnjxHB5ykmyfmFTCrXkHI6m1SZZhUGoGekoYlx+UjFQhR4OVMHH9cTgTVkkSFmvu2GorzjL/6oPEJ1pOuaBk7AGti1lBkgeDp/+m2e32J36vkifKUKF+xFZIHch1o4qsBHyI5lrDBgiQMwk974ZjFXmHNmDR1uf93K6NxeQhROrPtQjnzckUpcdpcSA0XAgM5dMwp3CHM/eB+ufBicJ4e5S7+3ShiSQpxalEudPMJilxySZSrN+zi/XVdlFfcAJA946mov7KzXLDeavn/8KMAIRHmPDm9Sm0PNquWk+ONsWX+OJhV7+CtP55WZcL4OqN2LANSV34fABaN17BKLwkYiWRWy8LcvMDS8VW31SdzmlSb+um2XanZ1uq2xwYMgLRGq2mYJlmQFp/NCPtYYPC2x6OBu9YwQvwfUinUbjsNKjYQZZcQHQZ4oB1YFtnvJ4GsS5yT3d0q8o+MHsu+AS48emkqi8CdVZFJYYmorcYbeNAOyKTFevuLvcNmR8PJMvf+H9vZrxuyWLsYICKrLIpVieWgW40CgYbx9AMvi4VbwFUnboI6NTP1akerlhkULbWoU+r52DG2fZ34GfH3SkLuFkYcTbUS1GUQ/FVIipryqn8bap1+YnrCrqyU9LixVtsKYpWsezVdN6StFwL/FBfFIMVjGGN71F+a/ccj3xSa1VD3AFDpjN78C6CHmNqSFXx9Cs7umP2pu/iQ0Gbk0wkLTzvB4/RQvRPo2EE0djqrgseizQGLbkRwf//k4asfMzgmvIMIkCI8R5md0/0N+e6RN7v+KZTJs77l5rHBEJQ+UBisrUoT1gz49kT8GOY8P/i+LnFFYjX6oKEdnKBWF0fy+MLQi5Pgj6QwMPNIgffAkHac0lUyWuqWdisMrNx4XJod9yMsteHx7EpfQ+vhchgNiyN4QxL0jIXSQhBuxegXCs7JiqEni2EyLWVNReKXN6k5zad+IqiP358siN5p4XWxVEyk9q6uzFI6/RYqqtrptdYn6NaFiKkPOAmP4HZzaheQ4EMnnuA82MjE4ZyUPm4XlvnOU83izaFpHaY6DJiybjxdM//kYo1Tpoh9vfr7CQulR6M88Xj+6sRfiS6fJwKo+9UtcwG6VCJRN9qD586DC+knSaecI0EgiLicgOuQDsN1p5WXX8E3OQNstn4pAZ4fowPOv7IglOYG3axGDRiESbmYEgLnx7Dgbex6JD9B8UBuqhlgcl1hUT0EXXbEx+HWwNYAhzvEn/PTL/jaY+pPv07Ohcb6xYAo+kyoG1XFhurNzKKP14v29ts+u2SG8+KPLG6Iryt/9PMYWfssg7y+3mucTFOp/9isPotXPBWAUrguZJXXZ4yweFNH+Rlm1azZZXBzPN7EvAHK2Y0gt4xxnxNzUqbjTVgUetT1hxXRPTkFD24t/9e3CmfvSp7hW2vt+33sqChOeUJ9msWM5R+npYoKknVEA1TV3GSsuAllccb9pw5oyguP7HFJdQLIr1b7cl/0MtSMLcsfiRHyynGqFcyaOhitwAiEwcFIbjtOb1LfjmaGlL5zs/pNmxjnS1TUYdRmLe8C8vAg6W7Dw/F/WS/MUe2AAZe2MAxIDM18KZT3pWWGgS3jZCo09zxGPSaATYn2VYrrLmJHNjdt8ZqWYjWyukLkGDLdj3E9tMBBEAQVAlkdU8277IbLVBRSFZCUhxdWOOxucYFXDflb6GFIlmUXFSS0Go4IiWnBKuneFRN0KQuz1GzFwexfuAF595Ojl3fu04ySfwP2eR5VoiSqoy2wz+JSqCldBQplJiJ/yRJRuLO23BkcqbsLIflpQBKLO1kIq2RohvIMuUg7tRhki9bnmjvI0o5CRnIlrJWgs9uEeTIoSzk2HjGsFto/fWKE8AGFHxSZjFFdTnFJpRBvapJ4dIQF5YdyZdaiJdTICeYgaC2uH0wBYbl89U4URUxRK05qfqigD7Su8uemT0B7hUU8TonyqZhx94LXCfO551uys+Yi3cIkGiqv4ccGR37OMRqc4a/lDT63nFmL2V+WRf/TjBfYkKl1iMAwWrIW1ofK259gKdNQ2NV/VuThMScV1xwv2KXwYNXq5dL2wnFnagns/sFN5rOzQ8ZsIdhdyXiL+ytTKEhz+U1ChLgo5jVgNUCJ311Hq7l0xQqFRtkhV3D4as4IErCE1HwBFtXyVqofNdbqLecfdBW+6Y/0fSBh/lLN5SdiaZEdjq2LdjJHCUYVQyWFh2VSSKD2URIuUcYHAdCg516c7Pjc9iUeMgHqydxty34OdhvfXqzAvyjGdE1h1D5i5u/o5y4FAZveBlNBhcj5yOmZu9EghvUAsCP+dfsS0/ptn12lU9lmPtDr5Qg5q3teRbokpiHtVLRbJAJrcah89RfWzaymd2XHcS4DDOQ6DKTyBM4/6ZWaZb7InuvPiJVvsfJ7KRwqtY5e2obyRFYOJy+7ITSxL5PgB17WYGH8MswlzzAJyxxlxRostDtaRhHDhcLUKClbp6aiJ4UfaZdOcvDP3OfxFXja8crJtdkEtiP7ApvuW154e9v0ehd4YY9RfaOUj/dC+3P8gx0bKEYFKA9S6YaRlh+nTUyZO33odUuJ8Q4aHfeMYAHty/Y8zPHimeuAEi5//CeBc6TUYEG1tNazwUXnWjBhhA+d1++rJzhIZBN8hjpSK6uw2OakyLKZBgqQ37w169k/tkrfBC18LJk4WeDS+vHznoD1ZCGE6MHwYVskV3shYkEpTFeB7/7hfLErfSem2f3KRV/cxI+Tlv3prZ69UccSu/HMRLjr/gSYLrBM+YbZ5HK1LHjWX3snRee4BLbww7Mi0i9smRCTqazb557kSXyEN2gF6JSkNMa373/XzQRSJzr7Gddu1aexcmI7uMJyIjx9uF394FfKUZrnIi9WFfN6mRlRIzB0M0jBsXET7ykRCX381eqlR+IbmpABlQb2wx3TbhRVlXEqCQushpDXC4etSGKIW7WxAFV/zLbxtAOhCOjxNAKP7/mJS8wtzb5KU7wap72/3ovTozEIV9X4zvOR9M82LWx0D1x/5ziSuIV13sORBHVCNumH6TksP6ns4Lf7exUY2h+ASwpnVUWdAnpF8aBYHMcpi2kBvNG4OL4AEirsGhCwLYi4415k1jy/dkw8Kw8BCRn5feWY+73mc/UZ5Q5TuUY4+ItMRdZ9p+++TjAGDvkmErN6o0zXzfhb4kzqHC9njJPrppLLcAjeblJz8xi4Zk+S174ch7Zvk2lDnyzAmzFcbULYrQV+YQcpWqD3LRsdCFi8gFGlUHqcBrZ0Y5UdTyhTo/DK8yKYY8T3kCwAJZNfRqLuXd/EZVt+uOZRHDs+SsoDK1QB7NGQqYQvvB9W6gerxmw7aE/wRhGdkL/uR3SCIsmXVMPncuDbT6qIzFfEbz3hiN7VZb0waXu9rEwKfJ3mV+BfTnbJxn8/qy22Xs02ID2zzmwsWHwjq8j8I52yx/IfXVu6or/srcCCbi3Zwe9+hAK6EH/JDi7fxxRyq+vMhBBLtFaYAcslj9KZE0YeQ62QGVMtoo2htOZiJx42kYRNN0YJLsgJq4KK1GQZeDDP0G0F3QzVP1iCsvjbxVQhB7UQFOwvwaDxb5YVTW8A0ijlB0FLI7/eMgzB7gLcGbBELBVBZFwXUuhD0cU7XfSYjm7svgMJ/NuOpSf7gfhi8Zfsnv+44GLBrciabfUU6vkbY/o8vH65CkRcX1qdB0IOBTVDp3UArS2vSOmDr5LgmbH6XEsQzzOpAcxRfSgUOsl/Dp44oW5VBd+YSMWAjsUqzqagwolBXl0QB39+dLHrl/3DyvbImQgc66nizY0e5x7VUwu75ISJMhTXSf8Ijbo+KFoenDOjr5I3WrsF9z+EQkkLhIRKHYgET76nov8jSD1yLylPa2It2s0iUTJ+QUWWDoVV6zlazGb85mVpOx7V85LAFuCd9b1sHk4JQcol+bsPzRP+bYifGXr2liu+ZbEwVHDGzljeHreY8VVWFzmCOH8sD8j1uUcs5Sqq0Cays/geaL0uDlhog06xuSUH0xQ2pHrbHi35i/1HxQNsw5kYUKzvc2tFM0osh/9GOovJ6Jyg+jUBO+WNprPpO2K4OGBCD2fDNgGwTwb5JN2O0+PdXH1y1gCLKtN4wzyMUVA0uUD4vp2TbKPWLiYOFVvR7NfwXdxbcdjEURprwjoGeWhQmU166CicZTX1+PyOfRc5Ndw50nTLU2Zwbj1Ap769bhDz6e2EjtbkTmTAMfv8YFXOsrlYPSz+QWp4p1fj7fauJqDmc5J/AxDYf5ZMwlDGHx0vG2Pc43T9YXofuxRAAvxhz9frXQvq6BDAV3+BEq6qSGDcvZDEIp8teUXiKfB8up+V1FJb2r1n3PJ8hnlsRENi7XqN5mFwx3L8nMklTyJG0P/gjpOFiTUA9hun3lJIaDIMz9eYkViFD4DnbdpxS9ZHU6nTK+PucPj0pIWTlu5IG6ziESTYLac7vtBsZX1NuhGMgJOyhVhA9RFp60dlEu+dYyFGCz+8l4YvmB8sG72++1lbdYqggdw7Ub8sKio4CYpryq9Uj0PizPl+iDCxYwHsEYXDPCAh1LzmOCb3j7gEtFF7LTDyTfKh9Sc0zAcHyF/19McPhAyqNjwKb1X8/u3l4cEl6iWBFPEvrZpL1YDY5gaSwqv+rhxoLW8A1xWMJkijVk1Ig3e4y6DqU+ZBgdJ30UxcUoILR9sB+J9AvuQf0Gu6C1gSPBLtIqNVJ6uUAOy9EpEJNxtxaBZYRwwoOwg2UFJ8BsjasAdJ0LHZ9MzIJ2RqnzhhyGtB7VsFV0vLKDRdrMkYB0PEYrjLXy8gmMkZWnj1X9Bl3HCfA6ClzaeNjOKM5TzOX+i7jyQtcPvQiUpe5enxrEPOOim/i2HEusRNWu9sLBtBeIKPXqMvGGNUxNyOjtK+goxohRBQNXEwVhSA04FJoDKJsFIwlHI2p7bjUh0QDPEyp3K8Ig2gfVulQJTSsYU/0YiGGd9ANTMY3mqhyfeTc/ilbjfu7M0dKDkmv6WYPuRPvoWQ+kPtIMABiFmlGqNusLToO6hZtl/gYzp39K1IVf8Q1EbhBrmtR8nMZ3o6uPrtKmoGcPL7rzzMbW8F+73lt2N7+Jwng26ddEqizYvGBRvMhIUfJX9NgWROkQXBBFSOxfvwFMwHDfFDjSPy+ooVgvRPcj4KxM/a2NiEaFsy7QtGWEsuvzRZ+dKQngH/trStMlF7xSNj8GUkdL/PnnmOkCv3k2owYSQG61FnFV15nTfWoBe7sPu+VZf2ZopKa09g2NUIHVXQ3oJQ0liiDCD6Grwxe1mg7iS7wJWhvnx9Umsimx8Jnd5+l4vXl/GLoKODOtmcVTwgiJc80y8a18jsOVXVSh7NJpjMyivXrGQMEIjWGsdDsbXQPw6Wbqa9wp90W+5Mii0lgMOZ2Z4Mo7vUyywufxOQyX/llcGHaKft3hnmINFG/QHXs1sYUXL3rm5MjeZ4//0Q150eesRkS6DYMHsX+ldjzpHKDEWab1MWDkHT1wwG+wpu7qbYRknSduc1slmeMVTOKuKeia6H+EUPW13FuYOLOnFwH7pW73nQboEG6BgsJtyZyN1yryXKC5YkrqhwZTkIzje302fBexPO5/jbUSHGAjrUjBO5kIrY6Mo8yD17gPvhIfCiGTfwN2T0WPERzhMll5/FaW8ZuBp5ZvNmxG+wZ8yF7UBLmC84Httl/fWTUtu/zAP5FCt8JQMqgsKF8O+TAfgp355x1IK/N+ySWpOYozr1jsopLVzKvg6VqwPSpT2PI3OPkyb49HAsnGMLn3pJqtiPo0+Wrb/HL1IQ8XH7C2d6pwQiHKekVwd0iPWNWXo4OxXJFfN3ddE67LvKjAykTy82RYJgoMOtz49CnHiBgpE26rLJ1LQWjJqPbuRqGKYSbGEu3unWej/rmtt/kkTgWROwpAnLWZ4gEE3VBPlOX1UUyklP5N3cCXpbWymgqY/ykGBldUsxkShRE7/ZMaDGmcKKXgTznhKZ5hGG38h2f5iiXOowwOC+3UpsYrzSj13WTyycN4CR3WmJyRfGbtUcfZ1zNAUanNyOe37DKCqbPQJ6h5AZ3F0HmpkPXJ652/S4pF9SEVBAsaIOGLVu1dPXt0anobPSGB3JbDXCPiTtuB8kl/RxxxbJ1jjkIm8KdZPn/GDnfCl0Tfie4v4oMvHYfLPVuIXeikPbR6hN7LlMP7C0GxdeEsWqODIWiV4d/C5VFOabfJ7NyP6olqfPXjDL3yhguCjIH+n7ODHi2yJxMqStO51MQIL9nW9R+W2E1ic96Bn0YfAMfKYFmdvYHuWWF1MiOZuPwUj1YyQuj9QClL9SnbSz5Ssn1HOc5IOnPoMOAjKtfO+5SiV2jaLFPFzqS9RrS8dL/fW7HCyYqwUvXtYt7vWQoHvnPC8Mg4dzeMdfU4xlsjZOhGApIhjcJpbcz6Ahy+NzoZOVmqRI4ztwNapJv6eFqQz4sS/UpFBf+vyY251hjhnA/cWdAMk8s5guBNuuLcgiwq3zzFLUnN4FwYuYRbQaxIAgsSOGy/PpUouBAkJFj7zCblRtan9Txf/k2JyMyJDFDuSqoe4DjObCewC/f+t7BZqnP4Q7/qI/6HLNrwf0+hB/iglCQYxl7903ru2r3kv0U2TARDPyEVijcgEskSvJ9SRyKdE6VlgFafXnGb3Pzu4+Z/m2URwGu/YWh6SjSMxWcutT5V0AkXocJYvC4hSZ47lhMsCMw5aXnHt8xFMI7EM4e7LS9iRW2tIeWkm2hJfRFlaKPVs8gLIgCsMSAyvWQM6tk7Z/nMNxsht5NmaSadz57idzF95kN7RmQ7yI/jL5sr0FwDGbc10oP/L/cLiZln8z8fS3wJ+nxhZRO2p9ABVxCgdxMMjbbKxTg/gDeaS+jbJU1etiKiBK4J1rVJ5SejHfSjGjnCcMUmx7LJTW5sM0ZPRmIlalqYtUOBjzoup/xxjSgtLCnRvxS+NWBX9mEp3OdjDPhnmBIEkOgBa8INL1Fz5CbvRENyxf2gf1zNQeUgLqWPMPzP3pS9yQqBKgmGh8SuV6arxnwHU4oCKdFV+tu8Xw05qsfVK4xdIp/KFQJSXbUC9u1L3q7RZlS5ZGRBVjsRBy0aVX+BkLDH/2BKzsJe2yvjisRqUZG9oc1XhZz+H43YAbQ8Rb4XsJD8CRJBuj+DwLG6PyUZ+XBh2+FuFqKzTX2pC0Vivkq4egL/1hSPrB0LFDsa0TPN+xiu8jeCX8B+oGumkZWmZ3ETq+6GCYzsgEeHM+9BScR1jLuPSy2K4b7iYgwZFDgABupGznCKx8sDPojx2JXAXPhiTAh0rLx7784dIOV+IesC7PD2QGslH0wAAxheiQ4haieenl7078aO72353djcTxz/Xo0LAROVVvQMDyhRsXGa7aESo25o4iYuqpk06M/u+cEd7FU97VCRO+fQCZ6Wh2yrLrP5pI1+wu8RZzyGfiMh7ih/tXuF+//+WB7/DKlUaOEyS9Z3jnOIL0E1jxAXnQMw//QgvvfWDAAaaiHXSPRim4aTQHA+EUfR31M2W/RQfPndldcT0fTzg8S0LNI6Sh1hCkAeYSDsfCEI2aRqzEBIZO+YjKLfQp5ZfsJA840/hx+DuDkZtyQcAK8dlIFj3SkW8yky+RIyKGJtkVsoDjwVNlpjryJ/1UMwzlCQl/7IApeRqMQGMaH1aWy06+Al9b4xRP4J9Pd/OOacV3h0axv/D1L+3RYb/7sIbO1MwAAAAAA==",N3="data:image/webp;base64,UklGRvoEAABXRUJQVlA4WAoAAAAQAAAANwAANwAAQUxQSH0BAAABgFxbe9rol+VdmNdDJaSHpIHhXoJdDBQQaIRqGGbexrK+hSGJvikgIhi4baRoOrPMdL0vyDooX0TyreFo9gdr8TcbDVt5EfGVpGOjUO58fIM1uBmf57YMaJFG9xGANSa0AGBDYyyAx25DRG+c6km9+wpEI1wDawzw2q2Lt1miJ3L8BAQWG8EGwNOxiLdRsfxFMrR54CIvegM7mCVCWwVmB2tVS/MLAbZGgK+m6HX2DQMHMPhOV092YuZId1IaUzozj8yVzjNaJdOuEcAZAlyLTtghVnCIFQ5jqrzKWxi6lDB8q3gq8rvxNJdJXdGiVPXTWrdi7WdVKV96MHAMg574KvMe+a6994yS08h3752KTBG4lwBTKd7DuheL+2I7Moa2OzAMMeiMWTJeImRIiOUfK/kPNFia8QQ08IrwGuKdN9755t0n3v3lvRe894n2HhLfX957T/u+8L5ntO8n7XvN4wc0PkLjPzS+ReN3ND5J4680vszi5//jf4D2/yEAVlA4IFYDAABwEACdASo4ADgAPmkskUWkIqGYDAZ8QAaEs4BmNP/7Jcn0fQGFAWJP4XQyurvR1Bv1f3xT9ay2889OSvnZfnTMRg9SrMhf9f2QbCU3ufuqO/dsjQit6mbzH/sRL0wq20aSVks8AkqaQovdu/y+MmHN6EZA6HZFbsnlwxCxoH5ZtSJSvko8YDiaGZhQAAD+6ntuewKilFSd+7fBk4L2mVm/6Z3lWgAkm6KT8lRI1cx24d2Ur0kx2wwc1PhTbD8jnWUQRJboEQ5h9GOGtb9+lD6lzrl3XiLVAGp9guHK5w0wQY8QO4moBdhRqIBsfV3yXNUUkHXsXSnULbnAeBzeLXzRvXEzFpogyd6PLQIczeqDyVMNDLsbuJXdpRPXfh6fd+hUnexGmSbVCci4dzmP1FSp/wDvD+fD0Hm2bb+YBIXbhk+78HJbwss25hCU5Q87HJeWJJbdh/7dKuP0eLzW91YxsgU3e0Vwm6P4Tre0aon65gaA/r7yWc5jprquyOLEJwHZxB6laPNVu1EX2v0OB55oExRJslobd31hEg8iJnnDWN28n828auG/Ly72e6wccVmR/ziNNP3lgpqI0oYgitGHOembC29z9eJajBtaKPorIvXaAxlZO7CIuRTsHuUGVKnWXbVpa9bsgAa5SFs8KjRqkUei9DwveFrV28+iOD01aWarKM0VdZD+0n0lc3JJxAGfPUO6cgqVrhFR6vZpmKrytYWXm4gEIw51HjtYNIgk4G/NER4qJYuf/lDcSd4dd4BOfwcP50TsLGuz7JYz9P6ZDNBrbMVLeQlvccFVgeZMmg4Wd2XlpJ0qDhS87GbR0/g28nIxCbug7VTyuKld4uOHDqxLxW3jvR8RIB/VPfAIipxhA76AXdYkPWuu8JTtq6x5MHf9Le/EYryv/uEkxTfgy5CEzs8aHAZopSnA+oiReI8z2d5RCVDXhyOfLcKAcyNHn43sQk4/whT4enlqa4mCFVWnHdrDmp4Vku01uILzUUi7bmH4JmVCTd/M26BkeiVW/EGh0VIZmgD8n2h7d4RcmeIK/2bntYJ2EkR86KyeH7dIBTewY1CyAmxUAhyZAALAu8TOB7aA0Q9TIBZiPxLgMtWWtv8IDsgWsDo9/N29CaRyXrgAAA==",T3={new:"🌑","waxing-crescent":"🌒","first-quarter":"🌓","waxing-gibbous":"🌔",full:"🌕","waning-gibbous":"🌖","last-quarter":"🌗","waning-crescent":"🌘"},Un=w.memo(function({phase:o,angle:i,style:s,size:h=16,south:d=!1}){if(s==="emoji")return c.jsx("span",{"aria-hidden":!0,style:{fontSize:h*.9,lineHeight:1},children:T3[o]});const g=s==="realistic"?48:46,m=(i%360+360)%360,p=m<180,y=Math.abs(Math.cos(m*Math.PI/180))*g,b=m<90||m>270,j=`M50 ${50-g}A${g} ${g} 0 0 1 50 ${50+g}A${y} ${g} 0 0 ${b?0:1} 50 ${50-g}Z`,A=d?{transform:"rotate(180deg)"}:void 0,C=p?void 0:"matrix(-1 0 0 1 100 0)";if(s!=="realistic")return c.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:A,children:[c.jsx("circle",{cx:"50",cy:"50",r:g,fill:"none",stroke:"var(--moon-rim)",strokeWidth:5}),c.jsx("path",{d:j,transform:C,fill:"currentColor"})]});const k=h>=24,H=`moon-${Math.round(m*10)}-${k?"l":"s"}`,U=k?x3:N3;return c.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:A,children:[c.jsxs("defs",{children:[c.jsx("clipPath",{id:`${H}-disc`,children:c.jsx("circle",{cx:"50",cy:"50",r:g})}),k&&c.jsx("filter",{id:`${H}-soft`,x:"-20%",y:"-20%",width:"140%",height:"140%",children:c.jsx("feGaussianBlur",{stdDeviation:b?1.1:2.4})}),c.jsx("mask",{id:`${H}-lit`,children:c.jsx("path",{d:j,transform:C,fill:"#fff",stroke:"#fff",strokeWidth:k?1:3,filter:k?`url(#${H}-soft)`:void 0})})]}),c.jsx("circle",{cx:"50",cy:"50",r:g,fill:"#10151f"}),c.jsxs("g",{clipPath:`url(#${H}-disc)`,children:[c.jsx("image",{href:U,width:"100",height:"100",opacity:k?.2:.3}),c.jsx("image",{href:U,width:"100",height:"100",mask:`url(#${H}-lit)`})]}),c.jsx("circle",{cx:"50",cy:"50",r:g,fill:"none",stroke:"var(--moon-rim)",strokeWidth:k?.8:3})]})}),k3=(r,o)=>({fontWeight:vu[r.fontWeight],color:Nu(r.textColor,o)||void 0});function C3({day:r,calendar:o,settings:i,first:s}){const h=i[`${o}Settings`],d=Hi(r,o,i),g=Kn(r,o,h.language),m=o==="panchang"&&!d&&!s?Bn(r.panchang.tithi.paksha,h.language):g;return c.jsxs("div",{className:`other-date ${o} ${d?"opens":""}`,style:{color:Nu(h.textColor,i.theme)||void 0},children:[c.jsx("span",{className:`other-day ${h.language}`,style:{fontWeight:vu[h.fontWeight]},children:zl(r,o,h.language)}),c.jsx("span",{className:`other-word ${h.language}`,children:m})]})}const D3=w.memo(function({day:o,settings:i,isSelected:s,first:h,land:d,tabIndex:g,onSelect:m}){const{primaryCalendar:p,userLocation:y}=i,b=i.enabledCalendars,j=i[`${p}Settings`],A=xu(o.date,y),C=b.includes("hijri")?Rc(o,i):null,k=Rn(o,b,i),{sunrise:H,sunset:U}=m3(o,i),B=Nu(Q7(o.dayOfWeek,i.weekdayColors),i.theme),Z=o.events.some(X=>X.holiday),q=o.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});return c.jsxs("button",{type:"button",onClick:()=>m(o),tabIndex:g,"data-day":o.date.getTime(),"aria-label":[q,...o.events.filter(X=>X.holiday).map(X=>X.title),...k.map(X=>X.name)].join(", "),"aria-current":o.isToday?"date":void 0,"aria-pressed":s,className:`day-cell ${o.isToday?"today":""} ${s?"selected":""} ${o.isCurrentMonth?"":"other-month"} ${d}`,style:B&&i.weekdayColorMode==="grid"?{background:`color-mix(in srgb, ${B} 16%, var(--bg-surface))`}:void 0,children:[c.jsxs("span",{className:"day-top",children:[c.jsx("span",{className:`day-main ${j.language}`,style:{...k3(j,i.theme),fontSize:Math.min(j.fontSize,64),...B&&i.weekdayColorMode==="text"?{color:B}:null,...Z?{color:"var(--holiday)"}:null},children:zl(o,p,j.language)}),p==="panchang"&&c.jsx("span",{className:"day-half",children:Bn(o.panchang.tithi.paksha,j.language)}),c.jsx("span",{className:"day-moon",title:`${A.name}, ${A.illumination}% lit at sunset`,children:c.jsx(Un,{phase:A.phase,angle:A.angle,style:i.moonIconStyle,size:18,south:y.latitude<0})})]}),c.jsxs("span",{className:"day-notes",children:[k.map(X=>c.jsx("span",{className:`key-day ${X.calendar}`,children:X.name},X.name)),C&&c.jsx("span",{className:`sighting ${C.band}`,title:pu[C.band].long,children:pu[C.band].short}),o.events.slice(0,2).map(X=>c.jsxs("span",{className:`event-badge ${X.holiday?"holiday":""}`,style:{"--own":X.color||"var(--gold-primary)"},children:[X.emoji&&c.jsx("span",{children:X.emoji}),X.imageUrl&&c.jsx("img",{src:X.imageUrl,alt:"",className:"w-3 h-3 rounded-full object-cover"}),c.jsx("span",{className:"truncate",children:X.title})]},X.id)),o.events.length>2&&c.jsxs("span",{className:"more",children:["+",o.events.length-2," more"]})]}),c.jsxs("span",{className:"day-others",children:[b.filter(X=>X!==p).map(X=>c.jsx(C3,{day:o,calendar:X,settings:i,first:h},X)),i.showSunTimes&&c.jsxs("span",{className:"day-sun",title:"Sunrise and sunset",children:[c.jsxs("span",{children:["↑",Ba(H,y,!0)]}),c.jsxs("span",{children:["↓",Ba(U,y,!0)]})]})]})]})});function B3({pictureHeader:r}){if(!r.enabled||!r.imageData)return null;const o=c8[r.height],i=h8[r.borderRadius],s={width:"100%",height:o,objectFit:r.fit,objectPosition:r.position,borderRadius:r.borderRadius!=="none"?`${i} ${i} 0 0`:void 0},h={position:"relative",overflow:"hidden"},d={textAlign:"center",padding:"0.5rem 1rem",fontSize:"0.875rem",fontWeight:500},g={...d,position:"absolute",bottom:0,left:0,right:0,backgroundColor:"rgba(0, 0, 0, 0.6)",color:"white"},m={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"},p={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"};return c.jsxs("div",{style:h,children:[r.showCaption&&r.caption&&r.captionPosition==="above"&&c.jsx("div",{style:p,children:r.caption}),c.jsxs("div",{style:{position:"relative"},children:[c.jsx("img",{src:r.imageData,alt:r.caption||"Calendar header",style:s}),r.showCaption&&r.caption&&r.captionPosition==="overlay"&&c.jsx("div",{style:g,children:r.caption})]}),r.showCaption&&r.caption&&r.captionPosition==="below"&&c.jsx("div",{style:m,children:r.caption})]})}function F7(){const[r,o]=w.useState(()=>new Date);return w.useEffect(()=>{const i=()=>o(h=>la(h)===la(new Date)?h:new Date),s=setInterval(i,3e4);return document.addEventListener("visibilitychange",i),()=>{clearInterval(s),document.removeEventListener("visibilitychange",i)}},[]),r}function $7(){const{settings:r,setMain:o}=me(),{events:i}=un(),s=F7(),[h,d]=w.useState(s),[g,m]=w.useState(1),{primaryCalendar:p,firstDayOfWeek:y,hijriAdjustment:b,hijriRule:j,monthSystem:A,panchangAdjustment:C,userLocation:k}=r,H=w.useMemo(()=>({hijriAdjustment:b,hijriRule:j,monthSystem:A,panchangAdjustment:C,userLocation:k}),[b,j,A,C,k]),U=w.useMemo(()=>f3(h,p,y,i,H),[h,p,y,i,H,s]),B=w.useCallback(E=>{m(E),d(G=>h3(G,p,E,H))},[p,H]),Z=w.useCallback(E=>{d(G=>(m(E<G?-1:1),E))},[]),q=la(s)>=la(U.first)&&la(s)<=la(U.last),X=w.useCallback(E=>{q&&d(new Date),o(E)},[q,o]);return{...U,basis:H,today:s,hasToday:q,direction:g,go:B,jump:Z,lead:X,anchor:h}}function K3({onDaySelect:r,selectedDate:o,onCalendars:i}){const{settings:s}=me(),h=$7(),{days:d,basis:g,first:m,last:p,go:y,jump:b}=h,j=w.useRef(null),A=w.useRef(null),C=s.layout==="vertical",k=d.length/7,H=w.useCallback(V=>{r(V.date),V.isCurrentMonth||b(V.date)},[r,b]);w.useEffect(()=>{A.current!==null&&(j.current?.querySelector(`[data-day="${A.current}"]`)?.focus(),A.current=null)},[d]);const U=V=>{const J=Number(V.target.dataset.day);if(!J)return;const ua=C?{ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}:{ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};if(V.key==="PageUp"||V.key==="PageDown"){V.preventDefault(),y(V.key==="PageUp"?-1:1);return}const na=ua[V.key];if(!na)return;V.preventDefault();const fa=ya(new Date(J),na),ia=j.current?.querySelector(`[data-day="${fa.getTime()}"]:not(.other-month)`);ia?ia.focus():(A.current=fa.getTime(),b(fa))},B=o?la(o):null,Z=d.filter(V=>V.isCurrentMonth),q=(Z.find(V=>la(V.date)===B)??Z.find(V=>V.isToday)??Z[0]).date,X=s.enabledCalendars.filter(V=>V!==s.primaryCalendar),E=Z7(d,X,g),G=V=>{const J=E[d.indexOf(V)];return C?J.replace(/\b([lt])-/g,(ua,na)=>na==="l"?"t-":"l-"):J},$=C?Array.from({length:d.length},(V,J)=>d[J%k*7+Math.floor(J/k)]):d;return c.jsxs("div",{className:"calendar-container","data-export-name":z3(m,p),children:[c.jsx(B3,{pictureHeader:s.pictureHeader}),c.jsx(v3,{settings:s,basis:g,span:{first:m,last:p},hasToday:h.hasToday,onGo:y,onJump:b,onToday:()=>{const V=new Date;r(V),b(V)},onLead:h.lead,onCalendars:i}),c.jsxs("div",{className:`month-well ${C?"flex gap-1":""}`,children:[c.jsx(j3,{firstDayOfWeek:s.firstDayOfWeek,vertical:C,weekdayHeader:s.weekdayHeader,language:s.enabledCalendars.length===1?s[`${s.primaryCalendar}Settings`].language:"english"}),c.jsx("div",{ref:j,onKeyDown:U,className:`day-grid ${s.cellShape} ${h.direction>0?"from-right":"from-left"}`,style:{gridTemplateColumns:`repeat(${C?k:7}, minmax(0, 1fr))`},children:$.map(V=>c.jsx(D3,{day:V,settings:s,first:V===d[0],land:G(V),isSelected:la(V.date)===B,tabIndex:V.date===q?0:-1,onSelect:H},ce(V.date)))},m.getTime())]})]})}function z3(r,o){return r.getDate()===1&&o.getMonth()===r.getMonth()?ce(r).slice(0,7):`${ce(r)}-to-${ce(o)}`}const E3={gregorian:"Always at midnight.",hijri:"The Islamic day starts at sunset, so this time follows the sun.",panchang:"The Hindu date follows the moon. Every hour the moon moves a little further from the sun in the sky. Each time the gap grows by one thirtieth of a circle, a new date starts. That takes 19 to 26 hours, so the time is different every day."};function I7({day:r,settings:o,basis:i,calendars:s}){const h=i.userLocation,d=s.includes(o.primaryCalendar)?o.primaryCalendar:s[0],g=B=>fu(ya(r.date,B),h),m=B=>Ve(ya(r.date,B),h).sunset??g(B+1),p=B=>Ve(ya(r.date,B),h).sunrise??g(B),[y,b]=d==="hijri"?[m(-1),m(0)]:d==="panchang"?[p(0),p(1)]:[g(0),g(1)],j=B=>Math.min(100,Math.max(0,(B-y)/(b-y)*100)),A=(B,Z)=>Ct(Z,zn(o[`${B}Settings`].language)),C=B=>new Date(B+Bl(h,B)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",weekday:"short",day:"numeric",month:"short"}),k=[d,...s.filter(B=>B!==d)].map(B=>{const Z=B==="panchang"?zc(y,b+1).map(V=>({from:V.from,to:V.to,number:A(B,V.number)})):[-1,0,1,2].map(V=>B==="hijri"?{from:m(V-1),to:m(V),number:A(B,ut(ya(r.date,V),i).day)}:{from:g(V),to:g(V+1),number:A(B,ya(r.date,V).getDate())}),q=Z.filter(V=>V.to>y+6e4&&V.from<b-6e4),X=q.slice(1).map(V=>V.from),E=q[q.length-1],G=X[0]??E.to,$=Z.find(V=>Math.abs(V.from-G)<6e4);return{calendar:B,pieces:q,turns:X,next:G,was:q[0].number,will:$?.number}}),H=k.flatMap(B=>B.turns.map(Z=>({ms:Z,calendar:B.calendar}))).sort((B,Z)=>B.ms-Z.ms),U=d==="hijri"?["Sunset","Next sunset"]:d==="panchang"?["Sunrise","Next sunrise"]:["Midnight","Midnight"];return c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"When does the date change?"}),c.jsxs("p",{className:"quiet",children:["The bars show one ",Fe[d]," day. Each line marks the moment another calendar moves to its next date."]}),c.jsxs("div",{className:"turns",children:[c.jsxs("div",{className:"turns-scale",children:[c.jsxs("span",{children:[U[0],c.jsx("b",{children:Ba(y,h)}),c.jsx("small",{children:C(y)})]}),c.jsxs("span",{children:[U[1],c.jsx("b",{children:Ba(b,h)}),c.jsx("small",{children:C(b)})]})]}),c.jsxs("div",{className:"turns-stage",style:{paddingTop:H.length*28+4},children:[k.map(B=>{const{language:Z}=o[`${B.calendar}Settings`];return c.jsxs(w.Fragment,{children:[c.jsx("span",{className:`turn-name ${B.calendar}`,children:Fe[B.calendar]}),c.jsx("div",{className:`turn-bar ${B.calendar}`,children:B.pieces.map((q,X)=>c.jsx("span",{className:X%2?"next":"",style:{left:`${j(q.from)}%`,width:`${j(q.to)-j(q.from)}%`},children:j(q.to)-j(q.from)>7&&c.jsx("b",{className:Z,children:q.number})},q.from))})]},B.calendar)}),H.map(({ms:B,calendar:Z},q)=>{const X=j(B);return c.jsx("div",{className:`turn-line ${Z}`,style:{left:`${X}%`,top:q*28},children:c.jsx("b",{style:{transform:`translateX(-${X<18?8:X>82?92:50}%)`},children:Ba(B,h)})},`${Z}${B}`)})]}),c.jsx("ul",{className:"turn-list",children:k.map(B=>{const{language:Z}=o[`${B.calendar}Settings`];return c.jsxs("li",{className:B.calendar,children:[c.jsxs("p",{children:[c.jsx("b",{children:Fe[B.calendar]})," ",c.jsxs("span",{className:Z,children:[Kn(r,B.calendar,Z),B.calendar==="panchang"&&` ${Bn(r.panchang.tithi.paksha,Z)}`]})]}),c.jsxs("p",{className:"turn-when",children:[c.jsx("span",{className:Z,children:B.was}),B.will&&c.jsxs(c.Fragment,{children:[" to ",c.jsx("span",{className:Z,children:B.will})]})," at ",Ba(B.next,h),", ",C(B.next)]}),B.turns[1]!==void 0&&c.jsxs("p",{className:"turn-when",children:["and again at ",Ba(B.turns[1],h),", ",C(B.turns[1])]}),c.jsx("small",{children:E3[B.calendar]})]},B.calendar)})})]})]})}const Al=[[-18,12,19,38],[-12,24,36,76],[-7,53,67,120],[-3,137,99,131],[0,216,138,99],[4,232,184,125],[10,137,182,215],[35,88,150,206]];function f7(r){const o=Al.findIndex(d=>d[0]>=r);if(o===0)return`rgb(${Al[0].slice(1).join(",")})`;if(o<0)return`rgb(${Al[Al.length-1].slice(1).join(",")})`;const i=Al[o-1],s=Al[o],h=(r-i[0])/(s[0]-i[0]);return`rgb(${[1,2,3].map(d=>Math.round(i[d]+(s[d]-i[d])*h)).join(",")})`}const Ei={day:{name:"Daylight",looks:"Full, clear light",scene:["#5694ce","#c1def0"],land:"#447153",stars:0,sun:11},golden:{name:"Golden hour",looks:"Low sun, long shadows",scene:["#84afd0","#f7cd8e"],land:"#695a37",stars:0,sun:27},civil:{name:"Civil twilight",looks:"Sun is down, still easy to see",scene:["#5265a0","#e59970"],land:"#34344e",stars:1,sun:null},nautical:{name:"Nautical twilight",looks:"Only outlines are left",scene:["#223063","#86648c"],land:"#161b33",stars:4,sun:null},astronomical:{name:"Astronomical twilight",looks:"A last trace of glow",scene:["#121c3c","#2e3a6a"],land:"#0c1124",stars:6,sun:null},night:{name:"Night",looks:"Fully dark, all stars out",scene:["#080d1c","#131b35"],land:"#05080e",stars:8,sun:null}},af=r=>r>=6?"day":r>=-.833?"golden":r>=-6?"civil":r>=-12?"nautical":r>=-18?"astronomical":"night",xl=[[-18,[6,11,25],[17,27,54]],[-12,[11,20,46],[38,52,98]],[-6,[27,42,88],[142,96,124]],[-1,[44,70,124],[226,140,92]],[4,[48,90,148],[243,190,128]],[12,[38,98,164],[176,208,228]],[40,[26,92,164],[132,182,222]]];function R3(r){const o=xl[xl.length-1],i=Math.min(o[0],Math.max(xl[0][0],r)),s=Math.max(1,xl.findIndex(p=>p[0]>=i)),h=xl[s-1],d=xl[s],g=(i-h[0])/(d[0]-h[0]),m=(p,y)=>`rgb(${p.map((b,j)=>Math.round(b+(y[j]-b)*g)).join(",")})`;return[m(h[1],d[1]),m(h[2],d[2])]}const We=360,nn=190,m7=22,g7=24,Nl=36e5;function w3({sun:r,place:o,isToday:i}){const s=w.useId().replace(/:/g,""),[h]=w.useState(()=>Date.now()),[d,g]=w.useState(null),m=r.start+24*Nl,p=d??(i&&h>=r.start&&h<m?h:r.noon),{path:y,stops:b,ground:j,y:A}=w.useMemo(()=>{const E=Array.from({length:97},(na,fa)=>{const ia=r.start+fa*Nl/4;return{t:ia,alt:gu(ia,o)}}),G=na=>Math.sin(na*Math.PI/180),$=Math.max(...E.map(na=>G(na.alt)),.12),V=Math.min(...E.map(na=>G(na.alt)),-.12),J=na=>m7+($-G(na))/($-V)*(nn-m7-g7-12),ua=na=>(na-r.start)/(24*Nl)*We;return{y:J,ground:J(0),path:E.map((na,fa)=>`${fa?"L":"M"}${ua(na.t).toFixed(1)} ${J(na.alt).toFixed(1)}`).join(""),stops:E.filter((na,fa)=>fa%2===0).map(na=>({at:(na.t-r.start)/(24*Nl),color:f7(na.alt)}))}},[r,o]),C=E=>(E-r.start)/(24*Nl)*We,k=gu(p,o),H=af(k),U=E=>{const G=E.currentTarget.getBoundingClientRect();g(r.start+Math.min(.9999,Math.max(0,(E.clientX-G.left)/G.width))*24*Nl)},B=[["↑",r.sunrise],["↓",r.sunset]].filter(E=>E[1]!==null),Z=(E,G)=>E===null||G===null?"—":`${Ba(E,o,!0)} – ${Ba(G,o,!0)}`,q={night:`until ${Ba(r.astronomical[0],o,!0)}`,astronomical:Z(r.astronomical[0],r.nautical[0]),nautical:Z(r.nautical[0],r.civil[0]),civil:Z(r.civil[0],r.sunrise),golden:Z(r.sunrise,r.golden[0]),day:`from ${Ba(r.golden[0],o,!0)}`},X={night:`from ${Ba(r.astronomical[1],o,!0)}`,astronomical:Z(r.nautical[1],r.astronomical[1]),nautical:Z(r.civil[1],r.nautical[1]),civil:Z(r.sunset,r.civil[1]),golden:Z(r.golden[1],r.sunset),day:`until ${Ba(r.golden[1],o,!0)}`};return c.jsxs(c.Fragment,{children:[c.jsxs("p",{className:"sun-now","aria-live":"polite",children:[c.jsx("i",{style:{background:f7(k)}}),c.jsxs("span",{children:[c.jsx("b",{children:Ba(p,o)})," ",Ei[H].name]}),c.jsxs("small",{children:["Sun ",Math.abs(k).toFixed(0),"° ",k>=0?"up":"below horizon"]})]}),c.jsxs("svg",{className:"sun-chart",viewBox:`0 0 ${We} ${nn}`,role:"img","aria-label":`The sun from midnight to midnight. Sunrise ${Ba(r.sunrise,o)}, sunset ${Ba(r.sunset,o)}.`,onPointerDown:E=>{E.currentTarget.setPointerCapture(E.pointerId),U(E)},onPointerMove:E=>E.buttons>0&&U(E),children:[c.jsxs("defs",{children:[c.jsx("linearGradient",{id:`${s}s`,children:b.map(E=>c.jsx("stop",{offset:E.at,stopColor:E.color},E.at))}),c.jsxs("radialGradient",{id:`${s}g`,children:[c.jsx("stop",{offset:"0",stopColor:"#f9d791",stopOpacity:"0.75"}),c.jsx("stop",{offset:"1",stopColor:"#f2b053",stopOpacity:"0"})]}),c.jsx("clipPath",{id:`${s}a`,children:c.jsx("rect",{width:We,height:j})}),c.jsx("clipPath",{id:`${s}b`,children:c.jsx("rect",{y:j,width:We,height:nn-j})})]}),c.jsx("rect",{width:We,height:nn,fill:`url(#${s}s)`}),c.jsx("path",{d:`M0 ${j}C50 ${j-9} 90 ${j-2} 140 ${j-6}S230 ${j-11} 280 ${j-4}S340 ${j-8} ${We} ${j-3}V${nn}H0Z`,fill:"#0c1320",opacity:"0.42"}),c.jsx("rect",{y:j,width:We,height:nn-j,fill:"#0c1320",opacity:"0.5"}),c.jsx("path",{d:y,clipPath:`url(#${s}b)`,fill:"none",stroke:"#fff",strokeOpacity:"0.45",strokeWidth:"1.5",strokeDasharray:"3 4"}),c.jsx("path",{d:y,clipPath:`url(#${s}a)`,fill:"none",stroke:"#fff",strokeOpacity:"0.95",strokeWidth:"2.2"}),c.jsx("line",{x2:We,y1:j,y2:j,stroke:"#fff",strokeOpacity:"0.5"}),B.map(([E,G])=>c.jsxs("g",{children:[c.jsx("circle",{cx:C(G),cy:j,r:"3.4",fill:"#fff"}),c.jsxs("text",{x:C(G),y:j+15,textAnchor:"middle",className:"sun-mark",children:[E," ",Ba(G,o)]})]},E)),c.jsx("line",{x1:C(p),x2:C(p),y1:0,y2:nn-g7+6,stroke:"#fff",strokeOpacity:"0.55"}),k>-1&&c.jsx("circle",{cx:C(p),cy:A(k),r:"26",fill:`url(#${s}g)`}),c.jsx("circle",{cx:C(p),cy:A(k),r:"8",fill:k>-1?"#fae1a6":"none",stroke:k>-1?"#fff":"#fae1a6",strokeWidth:"1.6",strokeDasharray:k>-1?void 0:"3 2.4"}),["12 AM","6 AM","12 PM","6 PM","12 AM"].map((E,G)=>c.jsx("text",{x:G===0?8:G===4?We-8:G*We/4,y:nn-8,textAnchor:G===0?"start":G===4?"end":"middle",className:"sun-hour",children:E},G))]}),c.jsx("p",{className:"quiet sun-hint",children:"Drag across the picture to see any moment of the day."}),c.jsxs("div",{className:"stages",children:[c.jsxs("div",{className:"stages-head",children:[c.jsx("span",{}),c.jsx("b",{children:"Morning"}),c.jsx("b",{children:"Evening"})]}),["day","golden","civil","nautical","astronomical","night"].map(E=>c.jsxs("div",{className:`stage ${E===H?"on":""}`,children:[c.jsx(U3,{stage:E}),c.jsxs("p",{children:[c.jsx("b",{children:Ei[E].name}),c.jsx("small",{children:Ei[E].looks})]}),c.jsx("span",{children:q[E]}),c.jsx("span",{children:X[E]})]},E))]})]})}function U3({stage:r}){const{scene:[o,i],land:s,stars:h,sun:d}=Ei[r],g=`scene-${r}`;return c.jsxs("svg",{viewBox:"0 0 56 44",className:"scene","aria-hidden":!0,children:[c.jsx("defs",{children:c.jsxs("linearGradient",{id:g,x2:"0",y2:"1",children:[c.jsx("stop",{stopColor:o}),c.jsx("stop",{offset:"0.85",stopColor:i})]})}),c.jsx("rect",{width:"56",height:"44",fill:`url(#${g})`}),[[9,7],[31,5],[46,12],[20,14],[39,19],[5,20],[27,23],[50,25]].slice(0,h).map(([m,p])=>c.jsx("circle",{cx:m,cy:p,r:"0.9",fill:"#fff"},m)),d!==null&&c.jsx("circle",{cx:"38",cy:d,r:"5",fill:"#fcf1d1"}),c.jsx("path",{d:"M0 35Q14 29 28 34T56 32V44H0Z",fill:s}),c.jsx("path",{d:"M12 36V27M12 28c-5 0-5-7 0-8 5 1 5 8 0 8Z",fill:s,stroke:s,strokeWidth:"1.6"})]})}function ln({label:r,children:o}){return c.jsxs("div",{className:"details-row",children:[c.jsx("span",{children:r}),c.jsx("span",{children:o})]})}function ef({date:r,onAddEvent:o,onEditEvent:i}){const{settings:s}=me(),{events:h}=un(),d=s.userLocation,g=s.enabledCalendars,m=s.panchangSettings.language==="hindi",p=w.useMemo(()=>En(r,h,s),[r,h,s]),y=w.useMemo(()=>{const E=Dc(r,d),G=E.sunset??E.start+18*36e5;return{sun:E,moon:Au(G),rise:Mu(E.start,d),nextNew:Bt(G,0),nextFull:Bt(G,180),tithi:zc(E.sunrise??G,(E.sunrise??G)+1)[0]}},[r,d]),{sun:b,moon:j}=y,{hijri:A,panchang:C}=p,k=E=>Ba(E,d),H=E=>new Date(E+Bl(d,E)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",day:"numeric",month:"short"}),U=E=>m?E.nameHindi:E.name,B=g.includes("hijri")?Rc(p,s):null,Z=Rn(p,g,s),q=b.sunrise&&b.sunset?Math.round((b.sunset-b.sunrise)/6e4):null,X=b.sunrise&&b.sunset?r3(r.getDay(),b.sunrise,b.sunset):null;return c.jsxs("div",{className:"day-details",children:[c.jsxs("header",{children:[c.jsxs("div",{className:"min-w-0 flex-1",children:[c.jsxs("p",{children:[r.toLocaleDateString("en-US",{weekday:"long"}),p.isToday&&c.jsx("span",{className:"today-pill",children:"Today"})]}),c.jsx("h3",{children:r.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}),g.includes("hijri")&&c.jsxs("div",{className:"also hijri",children:[A.day," ",A.monthName," ",A.year," ",!s.englishOnly&&c.jsx("span",{dir:"rtl",className:"arabic",children:A.monthNameArabic})]}),g.includes("panchang")&&c.jsxs("div",{className:"also panchang",children:[C.masa.isAdhik&&"Adhik ",C.masa.name," ",C.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",C.tithi.name,", ",C.samvat," ",!s.englishOnly&&c.jsx("span",{className:"hindi",children:C.masa.nameHindi})]}),Z.length>0&&c.jsx("div",{className:"flex flex-wrap gap-1.5 mt-3",children:Z.map(E=>c.jsx("span",{className:`key-day big ${E.calendar}`,children:E.name},E.name))})]}),c.jsxs("figure",{children:[c.jsx(Un,{phase:j.phase,angle:j.angle,style:s.moonIconStyle,size:72,south:d.latitude<0}),c.jsxs("figcaption",{children:[j.illumination,"% lit"]})]})]}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:"Events"}),c.jsx("button",{onClick:o,className:"add-event",children:"+ Add"})]}),p.events.length===0?c.jsx("p",{className:"quiet",children:"Nothing planned"}):p.events.map(E=>c.jsxs("button",{onClick:()=>i(E),className:`event-row ${E.holiday?"holiday":""}`,style:{"--own":E.color||"var(--gold-primary)"},children:[E.emoji&&c.jsx("span",{className:"text-lg",children:E.emoji}),E.imageUrl&&c.jsx("img",{src:E.imageUrl,alt:"",className:"w-7 h-7 rounded-full object-cover"}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{className:"block truncate",children:E.title}),(E.holiday||E.recurring!=="none"||E.description)&&c.jsx("small",{className:"block truncate",children:[E.holiday&&"Holiday",E.recurring!=="none"&&`Repeats ${E.recurring}`,E.description].filter(Boolean).join(" · ")})]})]},E.id))]}),c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"Rise and set"}),c.jsxs("div",{className:"tiles mt-2",children:[c.jsxs("span",{children:[c.jsx("small",{children:"Sunrise"}),k(b.sunrise)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Sunset"}),k(b.sunset)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Moonrise"}),k(y.rise.rise)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Moonset"}),k(y.rise.set)]})]})]}),g.length>1&&c.jsx(I7,{day:p,settings:s,basis:s,calendars:g}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:j.name}),c.jsx("span",{className:"quiet",children:j.waxing?"Growing":"Shrinking"})]}),B&&c.jsxs("div",{className:`sighting-box ${B.band}`,children:[c.jsx("strong",{children:pu[B.band].long}),B.band!=="none"&&c.jsxs("span",{children:["Best at ",k(B.bestTime),", ",B.altitude.toFixed(1),"° up at sunset, ",Math.round(B.ageHours)," hours old."]}),c.jsxs("span",{children:["Calculated for ",d.name,". The local announcement decides the month."]})]}),c.jsxs("div",{className:"tiles",children:[c.jsxs("span",{children:[c.jsx("small",{children:"Next full moon"}),H(y.nextFull),c.jsx("em",{children:k(y.nextFull)})]}),c.jsxs("span",{children:[c.jsx("small",{children:"Next new moon"}),H(y.nextNew),c.jsx("em",{children:k(y.nextNew)})]})]})]}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsxs("h4",{children:["Sun in ",d.name]}),q!==null&&c.jsxs("span",{className:"quiet",children:[Math.floor(q/60)," h ",q%60," min of daylight"]})]}),c.jsx(w3,{sun:b,place:d,isToday:p.isToday},b.start)]}),g.includes("panchang")&&c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"Panchang at sunrise"}),c.jsx(ln,{label:"Tithi",children:U(C.tithi)}),s.panchangAdjustment===0&&c.jsxs(ln,{label:"Tithi ends",children:[H(y.tithi.to),", ",k(y.tithi.to)]}),C.skipped&&c.jsx(ln,{label:"Skipped today",children:U(C.skipped)}),c.jsx(ln,{label:"Nakshatra",children:U(C.nakshatra)}),c.jsx(ln,{label:"Yoga",children:U(C.yoga)}),c.jsx(ln,{label:"Karana",children:U(C.karana)}),X&&c.jsxs(ln,{label:"Rahu Kaal",children:[k(X[0])," – ",k(X[1])]}),c.jsxs(ln,{label:"Samvat",children:["Vikram ",C.samvat,", Shaka ",C.samvat-135]})]})]})}var vc=function(r,o){return vc=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(i,s){i.__proto__=s}||function(i,s){for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(i[h]=s[h])},vc(r,o)};function P3(r,o){if(typeof o!="function"&&o!==null)throw new TypeError("Class extends value "+String(o)+" is not a constructor or null");vc(r,o);function i(){this.constructor=r}r.prototype=o===null?Object.create(o):(i.prototype=o.prototype,new i)}var le=function(){return le=Object.assign||function(o){for(var i,s=1,h=arguments.length;s<h;s++){i=arguments[s];for(var d in i)Object.prototype.hasOwnProperty.call(i,d)&&(o[d]=i[d])}return o},le.apply(this,arguments)};var $o,y7;function O3(){if(y7)return $o;y7=1;var r=!1,o,i,s,h,d,g,m,p,y,b,j,A,C,k,H;function U(){if(!r){r=!0;var Z=navigator.userAgent,q=/(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:Opera(?:.+Version.|.)(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(Z),X=/(Mac OS X)|(Windows)|(Linux)/.exec(Z);if(A=/\b(iPhone|iP[ao]d)/.exec(Z),C=/\b(iP[ao]d)/.exec(Z),b=/Android/i.exec(Z),k=/FBAN\/\w+;/i.exec(Z),H=/Mobile/i.exec(Z),j=!!/Win64/.exec(Z),q){o=q[1]?parseFloat(q[1]):q[5]?parseFloat(q[5]):NaN,o&&document&&document.documentMode&&(o=document.documentMode);var E=/(?:Trident\/(\d+.\d+))/.exec(Z);g=E?parseFloat(E[1])+4:o,i=q[2]?parseFloat(q[2]):NaN,s=q[3]?parseFloat(q[3]):NaN,h=q[4]?parseFloat(q[4]):NaN,h?(q=/(?:Chrome\/(\d+\.\d+))/.exec(Z),d=q&&q[1]?parseFloat(q[1]):NaN):d=NaN}else o=i=s=d=h=NaN;if(X){if(X[1]){var G=/(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(Z);m=G?parseFloat(G[1].replace("_",".")):!0}else m=!1;p=!!X[2],y=!!X[3]}else m=p=y=!1}}var B={ie:function(){return U()||o},ieCompatibilityMode:function(){return U()||g>o},ie64:function(){return B.ie()&&j},firefox:function(){return U()||i},opera:function(){return U()||s},webkit:function(){return U()||h},safari:function(){return B.webkit()},chrome:function(){return U()||d},windows:function(){return U()||p},osx:function(){return U()||m},linux:function(){return U()||y},iphone:function(){return U()||A},mobile:function(){return U()||A||C||b||H},nativeApp:function(){return U()||k},android:function(){return U()||b},ipad:function(){return U()||C}};return $o=B,$o}var Io,p7;function G3(){if(p7)return Io;p7=1;var r=!!(typeof window<"u"&&window.document&&window.document.createElement),o={canUseDOM:r,canUseWorkers:typeof Worker<"u",canUseEventListeners:r&&!!(window.addEventListener||window.attachEvent),canUseViewport:r&&!!window.screen,isInWorker:!r};return Io=o,Io}var ac,v7;function H3(){if(v7)return ac;v7=1;var r=G3(),o;r.canUseDOM&&(o=document.implementation&&document.implementation.hasFeature&&document.implementation.hasFeature("","")!==!0);function i(s,h){if(!r.canUseDOM||h&&!("addEventListener"in document))return!1;var d="on"+s,g=d in document;if(!g){var m=document.createElement("div");m.setAttribute(d,"return;"),g=typeof m[d]=="function"}return!g&&o&&s==="wheel"&&(g=document.implementation.hasFeature("Events.wheel","3.0")),g}return ac=i,ac}var ec,b7;function L3(){if(b7)return ec;b7=1;var r=O3(),o=H3(),i=10,s=40,h=800;function d(g){var m=0,p=0,y=0,b=0;return"detail"in g&&(p=g.detail),"wheelDelta"in g&&(p=-g.wheelDelta/120),"wheelDeltaY"in g&&(p=-g.wheelDeltaY/120),"wheelDeltaX"in g&&(m=-g.wheelDeltaX/120),"axis"in g&&g.axis===g.HORIZONTAL_AXIS&&(m=p,p=0),y=m*i,b=p*i,"deltaY"in g&&(b=g.deltaY),"deltaX"in g&&(y=g.deltaX),(y||b)&&g.deltaMode&&(g.deltaMode==1?(y*=s,b*=s):(y*=h,b*=h)),y&&!m&&(m=y<1?-1:1),b&&!p&&(p=b<1?-1:1),{spinX:m,spinY:p,pixelX:y,pixelY:b}}return d.getEventType=function(){return r.firefox()?"DOMMouseScroll":o("wheel")?"wheel":"mousewheel"},ec=d,ec}var tc,j7;function _3(){return j7||(j7=1,tc=L3()),tc}var J3=_3();const Y3=w0(J3);function q3(r,o,i,s,h,d){d===void 0&&(d=0);var g=El(r,o,d),m=g.width,p=g.height,y=Math.min(m,i),b=Math.min(p,s);return y>b*h?{width:b*h,height:b}:{width:y,height:y/h}}function V3(r){return r.width>r.height?r.width/r.naturalWidth:r.height/r.naturalHeight}function Bi(r,o,i,s,h){h===void 0&&(h=0);var d=El(o.width,o.height,h),g=d.width,m=d.height;return{x:M7(r.x,g,i.width,s),y:M7(r.y,m,i.height,s)}}function M7(r,o,i,s){var h=o*s/2-i/2;return Tu(r,-h,h)}function S7(r,o){return Math.sqrt(Math.pow(r.y-o.y,2)+Math.pow(r.x-o.x,2))}function A7(r,o){return Math.atan2(o.y-r.y,o.x-r.x)*180/Math.PI}function Z3(r,o,i,s,h,d,g){d===void 0&&(d=0),g===void 0&&(g=!0);var m=g?X3:Q3,p=El(o.width,o.height,d),y=El(o.naturalWidth,o.naturalHeight,d),b={x:m(100,((p.width-i.width/h)/2-r.x/h)/p.width*100),y:m(100,((p.height-i.height/h)/2-r.y/h)/p.height*100),width:m(100,i.width/p.width*100/h),height:m(100,i.height/p.height*100/h)},j=Math.round(m(y.width,b.width*y.width/100)),A=Math.round(m(y.height,b.height*y.height/100)),C=y.width>=y.height*s,k=C?{width:Math.round(A*s),height:A}:{width:j,height:Math.round(j/s)},H=le(le({},k),{x:Math.round(m(y.width-k.width,b.x*y.width/100)),y:Math.round(m(y.height-k.height,b.y*y.height/100))});return{croppedAreaPercentages:b,croppedAreaPixels:H}}function X3(r,o){return Math.min(r,Math.max(0,o))}function Q3(r,o){return o}function W3(r,o,i,s,h,d){var g=El(o.width,o.height,i),m=Tu(s.width/g.width*(100/r.width),h,d),p={x:m*g.width/2-s.width/2-g.width*m*(r.x/100),y:m*g.height/2-s.height/2-g.height*m*(r.y/100)};return{crop:p,zoom:m}}function F3(r,o,i){var s=V3(o);return i.height>i.width?i.height/(r.height*s):i.width/(r.width*s)}function $3(r,o,i,s,h,d){i===void 0&&(i=0);var g=El(o.naturalWidth,o.naturalHeight,i),m=Tu(F3(r,o,s),h,d),p=s.height>s.width?s.height/r.height:s.width/r.width,y={x:((g.width-r.width)/2-r.x)*p,y:((g.height-r.height)/2-r.y)*p};return{crop:y,zoom:m}}function x7(r,o){return{x:(o.x+r.x)/2,y:(o.y+r.y)/2}}function I3(r){return r*Math.PI/180}function El(r,o,i){var s=I3(i);return{width:Math.abs(Math.cos(s)*r)+Math.abs(Math.sin(s)*o),height:Math.abs(Math.sin(s)*r)+Math.abs(Math.cos(s)*o)}}function Tu(r,o,i){return Math.min(Math.max(r,o),i)}function ou(){for(var r=[],o=0;o<arguments.length;o++)r[o]=arguments[o];return r.filter(function(i){return typeof i=="string"&&i.length>0}).join(" ").trim()}var a5=`.reactEasyCrop_Container {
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
`,e5=1,t5=3,n5=1,l5=(function(r){P3(o,r);function o(){var i=r!==null&&r.apply(this,arguments)||this;return i.cropperRef=w.createRef(),i.imageRef=w.createRef(),i.videoRef=w.createRef(),i.containerPosition={x:0,y:0},i.containerRef=null,i.styleRef=null,i.containerRect=null,i.mediaSize={width:0,height:0,naturalWidth:0,naturalHeight:0},i.dragStartPosition={x:0,y:0},i.dragStartCrop={x:0,y:0},i.gestureZoomStart=0,i.gestureRotationStart=0,i.isTouching=!1,i.lastPinchDistance=0,i.lastPinchRotation=0,i.rafDragTimeout=null,i.rafPinchTimeout=null,i.wheelTimer=null,i.currentDoc=typeof document<"u"?document:null,i.currentWindow=typeof window<"u"?window:null,i.resizeObserver=null,i.previousCropSize=null,i.isInitialized=!1,i.state={cropSize:null,hasWheelJustStarted:!1,mediaObjectFit:void 0},i.initResizeObserver=function(){if(!(typeof window.ResizeObserver>"u"||!i.containerRef)){var s=!0;i.resizeObserver=new window.ResizeObserver(function(h){if(s){s=!1;return}i.computeSizes()}),i.resizeObserver.observe(i.containerRef)}},i.preventZoomSafari=function(s){return s.preventDefault()},i.cleanEvents=function(){i.currentDoc&&(i.currentDoc.removeEventListener("mousemove",i.onMouseMove),i.currentDoc.removeEventListener("mouseup",i.onDragStopped),i.currentDoc.removeEventListener("touchmove",i.onTouchMove),i.currentDoc.removeEventListener("touchend",i.onDragStopped),i.currentDoc.removeEventListener("gesturechange",i.onGestureChange),i.currentDoc.removeEventListener("gestureend",i.onGestureEnd),i.currentDoc.removeEventListener("scroll",i.onScroll))},i.clearScrollEvent=function(){i.containerRef&&i.containerRef.removeEventListener("wheel",i.onWheel),i.wheelTimer&&clearTimeout(i.wheelTimer)},i.onMediaLoad=function(){var s=i.computeSizes();s&&(i.previousCropSize=s,i.emitCropData(),i.setInitialCrop(s),i.isInitialized=!0),i.props.onMediaLoaded&&i.props.onMediaLoaded(i.mediaSize)},i.setInitialCrop=function(s){if(i.props.initialCroppedAreaPercentages){var h=W3(i.props.initialCroppedAreaPercentages,i.mediaSize,i.props.rotation,s,i.props.minZoom,i.props.maxZoom),d=h.crop,g=h.zoom;i.props.onCropChange(d),i.props.onZoomChange&&i.props.onZoomChange(g)}else if(i.props.initialCroppedAreaPixels){var m=$3(i.props.initialCroppedAreaPixels,i.mediaSize,i.props.rotation,s,i.props.minZoom,i.props.maxZoom),d=m.crop,g=m.zoom;i.props.onCropChange(d),i.props.onZoomChange&&i.props.onZoomChange(g)}},i.computeSizes=function(){var s,h,d,g,m,p,y=i.imageRef.current||i.videoRef.current;if(y&&i.containerRef){i.containerRect=i.containerRef.getBoundingClientRect(),i.saveContainerPosition();var b=i.containerRect.width/i.containerRect.height,j=((s=i.imageRef.current)===null||s===void 0?void 0:s.naturalWidth)||((h=i.videoRef.current)===null||h===void 0?void 0:h.videoWidth)||0,A=((d=i.imageRef.current)===null||d===void 0?void 0:d.naturalHeight)||((g=i.videoRef.current)===null||g===void 0?void 0:g.videoHeight)||0,C=y.offsetWidth<j||y.offsetHeight<A,k=j/A,H=void 0;if(C)switch(i.state.mediaObjectFit){default:case"contain":H=b>k?{width:i.containerRect.height*k,height:i.containerRect.height}:{width:i.containerRect.width,height:i.containerRect.width/k};break;case"horizontal-cover":H={width:i.containerRect.width,height:i.containerRect.width/k};break;case"vertical-cover":H={width:i.containerRect.height*k,height:i.containerRect.height};break}else H={width:y.offsetWidth,height:y.offsetHeight};i.mediaSize=le(le({},H),{naturalWidth:j,naturalHeight:A}),i.props.setMediaSize&&i.props.setMediaSize(i.mediaSize);var U=i.props.cropSize?i.props.cropSize:q3(i.mediaSize.width,i.mediaSize.height,i.containerRect.width,i.containerRect.height,i.props.aspect,i.props.rotation);return(((m=i.state.cropSize)===null||m===void 0?void 0:m.height)!==U.height||((p=i.state.cropSize)===null||p===void 0?void 0:p.width)!==U.width)&&i.props.onCropSizeChange&&i.props.onCropSizeChange(U),i.setState({cropSize:U},i.recomputeCropPosition),i.props.setCropSize&&i.props.setCropSize(U),U}},i.saveContainerPosition=function(){if(i.containerRef){var s=i.containerRef.getBoundingClientRect();i.containerPosition={x:s.left,y:s.top}}},i.onMouseDown=function(s){i.currentDoc&&(s.preventDefault(),i.currentDoc.addEventListener("mousemove",i.onMouseMove),i.currentDoc.addEventListener("mouseup",i.onDragStopped),i.saveContainerPosition(),i.onDragStart(o.getMousePoint(s)))},i.onMouseMove=function(s){return i.onDrag(o.getMousePoint(s))},i.onScroll=function(s){i.currentDoc&&(s.preventDefault(),i.saveContainerPosition())},i.onTouchStart=function(s){i.currentDoc&&(i.isTouching=!0,!(i.props.onTouchRequest&&!i.props.onTouchRequest(s))&&(i.currentDoc.addEventListener("touchmove",i.onTouchMove,{passive:!1}),i.currentDoc.addEventListener("touchend",i.onDragStopped),i.saveContainerPosition(),s.touches.length===2?i.onPinchStart(s):s.touches.length===1&&i.onDragStart(o.getTouchPoint(s.touches[0]))))},i.onTouchMove=function(s){s.preventDefault(),s.touches.length===2?i.onPinchMove(s):s.touches.length===1&&i.onDrag(o.getTouchPoint(s.touches[0]))},i.onGestureStart=function(s){i.currentDoc&&(s.preventDefault(),i.currentDoc.addEventListener("gesturechange",i.onGestureChange),i.currentDoc.addEventListener("gestureend",i.onGestureEnd),i.gestureZoomStart=i.props.zoom,i.gestureRotationStart=i.props.rotation)},i.onGestureChange=function(s){if(s.preventDefault(),!i.isTouching){var h=o.getMousePoint(s),d=i.gestureZoomStart-1+s.scale;if(i.setNewZoom(d,h,{shouldUpdatePosition:!0}),i.props.onRotationChange){var g=i.gestureRotationStart+s.rotation;i.props.onRotationChange(g)}}},i.onGestureEnd=function(s){i.cleanEvents()},i.onDragStart=function(s){var h,d,g=s.x,m=s.y;i.dragStartPosition={x:g,y:m},i.dragStartCrop=le({},i.props.crop),(d=(h=i.props).onInteractionStart)===null||d===void 0||d.call(h)},i.onDrag=function(s){var h=s.x,d=s.y;i.currentWindow&&(i.rafDragTimeout&&i.currentWindow.cancelAnimationFrame(i.rafDragTimeout),i.rafDragTimeout=i.currentWindow.requestAnimationFrame(function(){if(i.state.cropSize&&!(h===void 0||d===void 0)){var g=h-i.dragStartPosition.x,m=d-i.dragStartPosition.y,p={x:i.dragStartCrop.x+g,y:i.dragStartCrop.y+m},y=i.props.restrictPosition?Bi(p,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):p;i.props.onCropChange(y)}}))},i.onDragStopped=function(){var s,h;i.isTouching=!1,i.cleanEvents(),i.emitCropData(),(h=(s=i.props).onInteractionEnd)===null||h===void 0||h.call(s)},i.onWheel=function(s){if(i.currentWindow&&!(i.props.onWheelRequest&&!i.props.onWheelRequest(s))){s.preventDefault();var h=o.getMousePoint(s),d=Y3(s).pixelY,g=i.props.zoom-d*i.props.zoomSpeed/200;i.setNewZoom(g,h,{shouldUpdatePosition:!0}),i.state.hasWheelJustStarted||i.setState({hasWheelJustStarted:!0},function(){var m,p;return(p=(m=i.props).onInteractionStart)===null||p===void 0?void 0:p.call(m)}),i.wheelTimer&&clearTimeout(i.wheelTimer),i.wheelTimer=i.currentWindow.setTimeout(function(){return i.setState({hasWheelJustStarted:!1},function(){var m,p;return(p=(m=i.props).onInteractionEnd)===null||p===void 0?void 0:p.call(m)})},250)}},i.getPointOnContainer=function(s,h){var d=s.x,g=s.y;if(!i.containerRect)throw new Error("The Cropper is not mounted");return{x:i.containerRect.width/2-(d-h.x),y:i.containerRect.height/2-(g-h.y)}},i.getPointOnMedia=function(s){var h=s.x,d=s.y,g=i.props,m=g.crop,p=g.zoom;return{x:(h+m.x)/p,y:(d+m.y)/p}},i.setNewZoom=function(s,h,d){var g=d===void 0?{}:d,m=g.shouldUpdatePosition,p=m===void 0?!0:m;if(!(!i.state.cropSize||!i.props.onZoomChange)){var y=Tu(s,i.props.minZoom,i.props.maxZoom);if(p){var b=i.getPointOnContainer(h,i.containerPosition),j=i.getPointOnMedia(b),A={x:j.x*y-b.x,y:j.y*y-b.y},C=i.props.restrictPosition?Bi(A,i.mediaSize,i.state.cropSize,y,i.props.rotation):A;i.props.onCropChange(C)}i.props.onZoomChange(y)}},i.getCropData=function(){if(!i.state.cropSize)return null;var s=i.props.restrictPosition?Bi(i.props.crop,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):i.props.crop;return Z3(s,i.mediaSize,i.state.cropSize,i.getAspect(),i.props.zoom,i.props.rotation,i.props.restrictPosition)},i.emitCropData=function(){var s=i.getCropData();if(s){var h=s.croppedAreaPercentages,d=s.croppedAreaPixels;i.props.onCropComplete&&i.props.onCropComplete(h,d),i.props.onCropAreaChange&&i.props.onCropAreaChange(h,d)}},i.emitCropAreaChange=function(){var s=i.getCropData();if(s){var h=s.croppedAreaPercentages,d=s.croppedAreaPixels;i.props.onCropAreaChange&&i.props.onCropAreaChange(h,d)}},i.recomputeCropPosition=function(){var s,h;if(i.state.cropSize){var d=i.props.crop;if(i.isInitialized&&(!((s=i.previousCropSize)===null||s===void 0)&&s.width)&&(!((h=i.previousCropSize)===null||h===void 0)&&h.height)){var g=Math.abs(i.previousCropSize.width-i.state.cropSize.width)>1e-6||Math.abs(i.previousCropSize.height-i.state.cropSize.height)>1e-6;if(g){var m=i.state.cropSize.width/i.previousCropSize.width,p=i.state.cropSize.height/i.previousCropSize.height;d={x:i.props.crop.x*m,y:i.props.crop.y*p}}}var y=i.props.restrictPosition?Bi(d,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):d;i.previousCropSize=i.state.cropSize,i.props.onCropChange(y),i.emitCropData()}},i.onKeyDown=function(s){var h,d,g=i.props,m=g.crop,p=g.onCropChange,y=g.keyboardStep,b=g.zoom,j=g.rotation,A=y;if(i.state.cropSize){s.shiftKey&&(A*=.2);var C=le({},m);switch(s.key){case"ArrowUp":C.y-=A,s.preventDefault();break;case"ArrowDown":C.y+=A,s.preventDefault();break;case"ArrowLeft":C.x-=A,s.preventDefault();break;case"ArrowRight":C.x+=A,s.preventDefault();break;default:return}i.props.restrictPosition&&(C=Bi(C,i.mediaSize,i.state.cropSize,b,j)),s.repeat||(d=(h=i.props).onInteractionStart)===null||d===void 0||d.call(h),p(C)}},i.onKeyUp=function(s){var h,d;switch(s.key){case"ArrowUp":case"ArrowDown":case"ArrowLeft":case"ArrowRight":s.preventDefault();break;default:return}i.emitCropData(),(d=(h=i.props).onInteractionEnd)===null||d===void 0||d.call(h)},i}return o.prototype.componentDidMount=function(){!this.currentDoc||!this.currentWindow||(this.containerRef&&(this.containerRef.ownerDocument&&(this.currentDoc=this.containerRef.ownerDocument),this.currentDoc.defaultView&&(this.currentWindow=this.currentDoc.defaultView),this.initResizeObserver(),typeof window.ResizeObserver>"u"&&this.currentWindow.addEventListener("resize",this.computeSizes),this.props.zoomWithScroll&&this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}),this.containerRef.addEventListener("gesturestart",this.onGestureStart)),this.currentDoc.addEventListener("scroll",this.onScroll),this.props.disableAutomaticStylesInjection||(this.styleRef=this.currentDoc.createElement("style"),this.styleRef.setAttribute("type","text/css"),this.props.nonce&&this.styleRef.setAttribute("nonce",this.props.nonce),this.styleRef.innerHTML=a5,this.currentDoc.head.appendChild(this.styleRef)),this.imageRef.current&&this.imageRef.current.complete&&this.onMediaLoad(),this.props.setImageRef&&this.props.setImageRef(this.imageRef),this.props.setVideoRef&&this.props.setVideoRef(this.videoRef),this.props.setCropperRef&&this.props.setCropperRef(this.cropperRef))},o.prototype.componentWillUnmount=function(){var i,s;!this.currentDoc||!this.currentWindow||(typeof window.ResizeObserver>"u"&&this.currentWindow.removeEventListener("resize",this.computeSizes),(i=this.resizeObserver)===null||i===void 0||i.disconnect(),this.containerRef&&this.containerRef.removeEventListener("gesturestart",this.preventZoomSafari),this.styleRef&&((s=this.styleRef.parentNode)===null||s===void 0||s.removeChild(this.styleRef)),this.cleanEvents(),this.props.zoomWithScroll&&this.clearScrollEvent())},o.prototype.componentDidUpdate=function(i){var s,h,d,g,m,p,y,b,j;i.rotation!==this.props.rotation?(this.computeSizes(),this.recomputeCropPosition()):i.aspect!==this.props.aspect?this.computeSizes():i.objectFit!==this.props.objectFit?this.computeSizes():i.zoom!==this.props.zoom?this.recomputeCropPosition():((s=i.cropSize)===null||s===void 0?void 0:s.height)!==((h=this.props.cropSize)===null||h===void 0?void 0:h.height)||((d=i.cropSize)===null||d===void 0?void 0:d.width)!==((g=this.props.cropSize)===null||g===void 0?void 0:g.width)?this.computeSizes():(((m=i.crop)===null||m===void 0?void 0:m.x)!==((p=this.props.crop)===null||p===void 0?void 0:p.x)||((y=i.crop)===null||y===void 0?void 0:y.y)!==((b=this.props.crop)===null||b===void 0?void 0:b.y))&&this.emitCropAreaChange(),i.zoomWithScroll!==this.props.zoomWithScroll&&this.containerRef&&(this.props.zoomWithScroll?this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}):this.clearScrollEvent()),i.video!==this.props.video&&((j=this.videoRef.current)===null||j===void 0||j.load());var A=this.getObjectFit();A!==this.state.mediaObjectFit&&this.setState({mediaObjectFit:A},this.computeSizes)},o.prototype.getAspect=function(){var i=this.props,s=i.cropSize,h=i.aspect;return s?s.width/s.height:h},o.prototype.getObjectFit=function(){var i,s,h,d;if(this.props.objectFit==="cover"){var g=this.imageRef.current||this.videoRef.current;if(g&&this.containerRef){this.containerRect=this.containerRef.getBoundingClientRect();var m=this.containerRect.width/this.containerRect.height,p=((i=this.imageRef.current)===null||i===void 0?void 0:i.naturalWidth)||((s=this.videoRef.current)===null||s===void 0?void 0:s.videoWidth)||0,y=((h=this.imageRef.current)===null||h===void 0?void 0:h.naturalHeight)||((d=this.videoRef.current)===null||d===void 0?void 0:d.videoHeight)||0,b=p/y;return b<m?"horizontal-cover":"vertical-cover"}return"horizontal-cover"}return this.props.objectFit},o.prototype.onPinchStart=function(i){var s=o.getTouchPoint(i.touches[0]),h=o.getTouchPoint(i.touches[1]);this.lastPinchDistance=S7(s,h),this.lastPinchRotation=A7(s,h),this.onDragStart(x7(s,h))},o.prototype.onPinchMove=function(i){var s=this;if(!(!this.currentDoc||!this.currentWindow)){var h=o.getTouchPoint(i.touches[0]),d=o.getTouchPoint(i.touches[1]),g=x7(h,d);this.onDrag(g),this.rafPinchTimeout&&this.currentWindow.cancelAnimationFrame(this.rafPinchTimeout),this.rafPinchTimeout=this.currentWindow.requestAnimationFrame(function(){var m=S7(h,d),p=s.props.zoom*(m/s.lastPinchDistance);s.setNewZoom(p,g,{shouldUpdatePosition:!1}),s.lastPinchDistance=m;var y=A7(h,d),b=s.props.rotation+(y-s.lastPinchRotation);s.props.onRotationChange&&s.props.onRotationChange(b),s.lastPinchRotation=y})}},o.prototype.render=function(){var i=this,s,h=this.props,d=h.image,g=h.video,m=h.mediaProps,p=h.cropperProps,y=h.transform,b=h.crop,j=b.x,A=b.y,C=h.rotation,k=h.zoom,H=h.cropShape,U=h.showGrid,B=h.roundCropAreaPixels,Z=h.style,q=Z.containerStyle,X=Z.cropAreaStyle,E=Z.mediaStyle,G=h.classes,$=G.containerClassName,V=G.cropAreaClassName,J=G.mediaClassName,ua=(s=this.state.mediaObjectFit)!==null&&s!==void 0?s:this.getObjectFit();return w.createElement("div",{onMouseDown:this.onMouseDown,onTouchStart:this.onTouchStart,ref:function(fa){return i.containerRef=fa},"data-testid":"container",style:q,className:ou("reactEasyCrop_Container",$)},d?w.createElement("img",le({alt:"",className:ou("reactEasyCrop_Image",ua==="contain"&&"reactEasyCrop_Contain",ua==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",ua==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",J)},m,{src:d,ref:this.imageRef,style:le(le({},E),{transform:y||"translate(".concat(j,"px, ").concat(A,"px) rotate(").concat(C,"deg) scale(").concat(k,")")}),onLoad:this.onMediaLoad})):g&&w.createElement("video",le({autoPlay:!0,playsInline:!0,loop:!0,muted:!0,className:ou("reactEasyCrop_Video",ua==="contain"&&"reactEasyCrop_Contain",ua==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",ua==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",J)},m,{ref:this.videoRef,onLoadedMetadata:this.onMediaLoad,style:le(le({},E),{transform:y||"translate(".concat(j,"px, ").concat(A,"px) rotate(").concat(C,"deg) scale(").concat(k,")")}),controls:!1}),(Array.isArray(g)?g:[{src:g}]).map(function(na){return w.createElement("source",le({key:na.src},na))})),this.state.cropSize&&w.createElement("div",le({ref:this.cropperRef,style:le(le({},X),{width:B?Math.round(this.state.cropSize.width):this.state.cropSize.width,height:B?Math.round(this.state.cropSize.height):this.state.cropSize.height}),tabIndex:0,onKeyDown:this.onKeyDown,onKeyUp:this.onKeyUp,"data-testid":"cropper",className:ou("reactEasyCrop_CropArea",H==="round"&&"reactEasyCrop_CropAreaRound",U&&"reactEasyCrop_CropAreaGrid",V)},p)))},o.defaultProps={zoom:1,rotation:0,aspect:4/3,maxZoom:t5,minZoom:e5,cropShape:"rect",objectFit:"contain",showGrid:!0,style:{},classes:{},mediaProps:{},cropperProps:{},zoomSpeed:1,restrictPosition:!0,zoomWithScroll:!0,keyboardStep:n5},o.getMousePoint=function(i){return{x:Number(i.clientX),y:Number(i.clientY)}},o.getTouchPoint=function(i){return{x:Number(i.clientX),y:Number(i.clientY)}},o})(w.Component);async function i5(r,o,i=0){const s=await r5(r),h=document.createElement("canvas"),d=h.getContext("2d");if(!d)throw new Error("Could not get canvas context");const g=tf(i),{width:m,height:p}=u5(s.width,s.height,i);h.width=m,h.height=p,d.translate(m/2,p/2),d.rotate(g),d.translate(-s.width/2,-s.height/2),d.drawImage(s,0,0);const y=document.createElement("canvas"),b=y.getContext("2d");if(!b)throw new Error("Could not get cropped canvas context");return y.width=o.width,y.height=o.height,b.drawImage(h,o.x,o.y,o.width,o.height,0,0,o.width,o.height),y.toDataURL("image/jpeg",.9)}function r5(r){return new Promise((o,i)=>{const s=new Image;s.addEventListener("load",()=>o(s)),s.addEventListener("error",h=>i(h)),s.setAttribute("crossOrigin","anonymous"),s.src=r})}function tf(r){return r*Math.PI/180}function u5(r,o,i){const s=tf(i);return{width:Math.abs(Math.cos(s)*r)+Math.abs(Math.sin(s)*o),height:Math.abs(Math.sin(s)*r)+Math.abs(Math.cos(s)*o)}}function nf({isOpen:r,imageSource:o,onComplete:i,onCancel:s,aspectRatio:h}){const[d,g]=w.useState({x:0,y:0}),[m,p]=w.useState(1),[y,b]=w.useState(0),[j,A]=w.useState(null),[C,k]=w.useState(!1),H=w.useCallback((q,X)=>{A(X)},[]),U=async()=>{if(j){k(!0);try{const q=await i5(o,j,y);i(q)}catch(q){console.error("Error cropping image:",q)}finally{k(!1)}}},B=()=>{g({x:0,y:0}),p(1),b(0)},Z=q=>{switch(q){case"top":g({x:0,y:-50});break;case"center":g({x:0,y:0});break;case"bottom":g({x:0,y:50});break}};return r?c.jsx("div",{className:"fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4",children:c.jsxs("div",{className:"bg-[var(--bg-surface)] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col",children:[c.jsxs("div",{className:"flex items-center justify-between p-4 border-b",children:[c.jsx("h2",{className:"text-lg font-semibold text-[var(--text-primary)]",children:"Edit Image"}),c.jsx("button",{onClick:s,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:c.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),c.jsx("div",{className:"relative h-80 bg-gray-900",children:c.jsx(l5,{image:o,crop:d,zoom:m,rotation:y,aspect:h,onCropChange:g,onCropComplete:H,onZoomChange:p,onRotationChange:b})}),c.jsxs("div",{className:"p-4 space-y-4 overflow-y-auto",children:[c.jsxs("div",{className:"space-y-2",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Zoom"}),c.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[m.toFixed(1),"x"]})]}),c.jsx("input",{type:"range",min:1,max:3,step:.1,value:m,onChange:q=>p(Number(q.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Rotation"}),c.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[y,"°"]})]}),c.jsx("input",{type:"range",min:0,max:360,step:1,value:y,onChange:q=>b(Number(q.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Position Presets"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsx("button",{onClick:()=>Z("top"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Top"}),c.jsx("button",{onClick:()=>Z("center"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Center"}),c.jsx("button",{onClick:()=>Z("bottom"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Bottom"})]})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Quick Rotate"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsxs("button",{onClick:()=>b(q=>(q-90+360)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[c.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"-90°"]}),c.jsxs("button",{onClick:()=>b(q=>(q+90)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[c.jsx("svg",{className:"w-4 h-4 transform scale-x-[-1]",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"+90°"]}),c.jsx("button",{onClick:B,className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Reset"})]})]})]}),c.jsxs("div",{className:"flex gap-3 p-4 border-t bg-gray-50",children:[c.jsx("button",{onClick:s,className:"flex-1 px-4 py-2 text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-accent)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors",children:"Cancel"}),c.jsx("button",{onClick:U,disabled:C,className:"flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-[var(--gold-light)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed",children:C?"Processing...":"Apply"})]})]})}):null}const s5=["🎂","🎉","🎊","🎁","💝","❤️","💕","🌹","🌸","🌺","⭐","🌟","✨","🔔","📅","📌","🏠","🏢","✈️","🚗","🎓","📚","💼","💰","🏆","🎖️","🎯","🎪","🎭","🎬","🍰","🎂","🥂","🍾","🎈","🪅","🎇","🎆","🕯️","💐","👶","👧","👦","👨","👩","👴","👵","👪","💑","💏","🌙","☀️","🕌","🕉️","☪️","✝️","☸️","🛕","⛪","🕍","🤲","📿","🪔","🎑","🏮","🧧","🎋","🎍","🎎","🎏"];function lf(r){return r.isOpen?c.jsx(o5,{...r},r.editEvent?.id??"new"):null}function o5({onClose:r,selectedDate:o,editEvent:i}){const{settings:s}=me(),{addEvent:h,updateEvent:d,deleteEvent:g}=un(),m=w.useRef(null),[p,y]=w.useState(i?.title??""),[b,j]=w.useState(i?.date??ce(o??new Date)),[A,C]=w.useState(i?.holiday??!1),[k,H]=w.useState(i?.emoji),[U,B]=w.useState(i?.imageUrl),[Z,q]=w.useState(i?.color||"#dcae58"),[X,E]=w.useState(i?.recurring??"none"),[G,$]=w.useState(i?.calendarType??s.primaryCalendar),[V,J]=w.useState(i?.description??""),[ua,na]=w.useState(!1),[fa,ia]=w.useState(!1),[pa,qa]=w.useState(""),P=S=>{if(S.preventDefault(),!p.trim()||!b)return;const Y={title:p.trim(),date:b,holiday:A||void 0,emoji:k,imageUrl:U,color:Z,recurring:X,calendarType:G,description:V.trim()||void 0};i?d(i.id,Y):h(Y),r()},W=()=>{i&&window.confirm("Delete this event?")&&(g(i.id),r())},aa=S=>{const Y=S.target.files?.[0];if(Y){const Q=new FileReader;Q.onloadend=()=>{qa(Q.result),ia(!0)},Q.readAsDataURL(Y)}S.target.value=""},ca=S=>{B(S),H(void 0),ia(!1),qa("")},Aa=()=>{U&&(qa(U),ia(!0))},N=S=>{H(S),B(void 0),na(!1)};return c.jsxs("div",{className:"fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-4",children:[c.jsxs("div",{className:"event-form bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto",children:[c.jsxs("div",{className:"sticky top-0 z-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-4 flex items-center justify-between",children:[c.jsx("h2",{className:"text-lg font-bold text-[var(--text-primary)]",children:i?"Edit Event":"Add Event"}),c.jsx("button",{onClick:r,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors","aria-label":"Close",children:c.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),c.jsxs("form",{onSubmit:P,className:"p-4 space-y-4",children:[c.jsxs("label",{className:"block",children:[c.jsx("span",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:i&&i.recurring!=="none"?"First date":"Date"}),c.jsx("input",{type:"date",className:"field",value:b,onChange:S=>j(S.target.value),required:!0})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Title *"}),c.jsx("input",{type:"text",value:p,onChange:S=>y(S.target.value),className:"field",placeholder:"Enter event title",required:!0})]}),c.jsx(wn,{checked:A,onChange:C,label:"Holiday",description:"Shows the date in red"}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Icon (Emoji or Image)"}),c.jsxs("div",{className:"flex gap-2 items-center",children:[c.jsxs("div",{className:"icon-well",children:[k&&c.jsx("span",{className:"text-2xl",children:k}),U&&c.jsx("img",{src:U,alt:"Event icon",className:"w-10 h-10 object-cover rounded"}),!k&&!U&&c.jsx("span",{className:"text-[var(--text-muted)] text-xs",children:"No icon"})]}),c.jsx("button",{type:"button",onClick:()=>na(!ua),className:"soft-button",children:"Pick Emoji"}),c.jsx("button",{type:"button",onClick:()=>m.current?.click(),className:"soft-button",children:"Upload Image"}),c.jsx("input",{ref:m,type:"file",accept:"image/*",onChange:aa,className:"hidden"}),U&&c.jsx("button",{type:"button",onClick:Aa,className:"soft-button",children:"Edit"}),(k||U)&&c.jsx("button",{type:"button",onClick:()=>{H(void 0),B(void 0)},className:"text-red-500 text-sm hover:underline",children:"Clear"})]}),ua&&c.jsx("div",{className:"mt-2 p-2 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-surface)] shadow-lg max-h-48 overflow-y-auto",children:c.jsx("div",{className:"grid grid-cols-10 gap-1",children:s5.map(S=>c.jsx("button",{type:"button",onClick:()=>N(S),className:"text-xl p-1 hover:bg-[var(--bg-elevated)] rounded transition-colors",children:S},S))})})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Color"}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("input",{type:"color",value:Z,onChange:S=>q(S.target.value),className:"w-10 h-10 rounded cursor-pointer"}),c.jsxs("div",{className:"flex-1 p-2 rounded text-sm",style:{borderLeft:`4px solid ${Z}`,background:"var(--bg-elevated)"},children:["Preview: ",p||"Event Title"]})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeat"}),c.jsxs("select",{value:X,onChange:S=>E(S.target.value),className:"field",children:[c.jsx("option",{value:"none",children:"Does not repeat"}),c.jsx("option",{value:"weekly",children:"Every week"}),c.jsx("option",{value:"monthly",children:"Every month"}),c.jsx("option",{value:"yearly",children:"Every year"})]})]}),X!=="none"&&c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeats by"}),c.jsxs("select",{value:G,onChange:S=>$(S.target.value),className:"field",children:[c.jsx("option",{value:"gregorian",children:"Gregorian"}),c.jsx("option",{value:"hijri",children:"Hijri (Islamic)"}),c.jsx("option",{value:"panchang",children:"Panchang (Hindu)"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Description (Optional)"}),c.jsx("textarea",{value:V,onChange:S=>J(S.target.value),className:"field",rows:3,placeholder:"Add notes or details..."})]}),c.jsxs("div",{className:"flex gap-2 pt-2",children:[i&&c.jsx("button",{type:"button",onClick:W,className:"px-4 py-2 text-red-400 border border-red-400/40 rounded-lg hover:bg-red-500/10 transition-colors",children:"Delete"}),c.jsx("button",{type:"button",onClick:r,className:"soft-button flex-1",children:"Cancel"}),c.jsx("button",{type:"submit",className:"save-button flex-1",children:i?"Update":"Add Event"})]})]})]}),c.jsx(nf,{isOpen:fa,imageSource:pa,onComplete:ca,onCancel:()=>{ia(!1),qa("")},aspectRatio:1})]})}const bc=(r,o)=>new Date(o,r.getMonth(),Math.min(r.getDate(),new Date(o,r.getMonth()+1,0).getDate()));function c5(r,o){const i=bc(r,o.getFullYear());return la(i)>=la(o)?i:bc(r,o.getFullYear()+1)}function h5(r,o){let i=(o.getFullYear()-r.getFullYear())*12+o.getMonth()-r.getMonth();const s=h=>{const d=r.getFullYear(),g=r.getMonth()+h;return new Date(d,g,Math.min(r.getDate(),new Date(d,g+1,0).getDate()))};return la(s(i))>la(o)&&i--,{years:Math.floor(i/12),months:i%12,days:la(o)-la(s(i))}}const Tn=(r,o)=>`${r.toLocaleString("en-IN")} ${o}${r===1?"":"s"}`,d5=r=>r===0?"today":r===1?"tomorrow":`in ${Tn(r,"day")}`;function f5(r,o){const i=Ui(r.date),s=la(i)-la(o),h=c5(i,o),d=la(h)-la(o),g=bc(i,h.getFullYear()-1),m=1-d/Math.max(1,la(h)-la(g));if(r.kind==="up"&&s<=0){const{years:C,months:k,days:H}=h5(i,o),U=[C&&Tn(C,"year"),k&&Tn(k,"month"),(H||!C&&!k)&&Tn(H,"day")].filter(Boolean).join(", "),[B,Z]=C?[C,"year"]:k?[k,"month"]:[H,"day"];return{value:String(B),unit:B===1?Z:`${Z}s`,line:U,note:`${Tn(-s,"day")} in all. Next anniversary ${d5(d)}`,part:m}}const p=r.yearly?d:s,b=(r.yearly?h:i).toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});if(p===0)return{value:"Today",unit:"",line:b,note:"",part:1};const j=Math.floor(Math.abs(p)/7),A=Math.abs(p)%7;return{value:Math.abs(p).toLocaleString("en-IN"),unit:`${Math.abs(p)===1?"day":"days"} ${p>0?"left":"ago"}`,line:b,note:j?`${Tn(j,"week")}${A?` and ${Tn(A,"day")}`:""}`:"",part:r.yearly?m:null}}const m5=["🎂","💍","🎓","💼","🏠","✈️","👶","🕌","🛕","⭐"];function rf({today:r}){const{trackers:o}=un(),[i,s]=w.useState(null);return i?c.jsx(g5,{tracker:i==="new"?null:i,today:r,onClose:()=>s(null)},i==="new"?"new":i.id):c.jsxs("div",{className:"trackers",children:[o.length===0&&c.jsx("p",{className:"quiet",children:"Keep the dates that matter to you here: your age, an anniversary, or the days left until a trip."}),o.map(h=>{const d=f5(h,r);return c.jsxs("button",{type:"button",className:"tracker",onClick:()=>s(h),children:[c.jsxs("span",{className:"tracker-count",children:[c.jsx("b",{children:d.value}),c.jsx("small",{children:d.unit})]}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("strong",{children:[h.emoji," ",h.title]}),c.jsx("span",{children:d.line}),d.note&&c.jsx("small",{children:d.note}),d.part!==null&&c.jsx("i",{className:"tracker-bar","aria-hidden":!0,children:c.jsx("i",{style:{width:`${Math.round(d.part*100)}%`}})})]})]},h.id)}),c.jsx("button",{type:"button",className:"main-button w-full",onClick:()=>s("new"),children:"Add a tracker"})]})}function g5({tracker:r,today:o,onClose:i}){const{saveTracker:s,deleteTracker:h}=un(),[d,g]=w.useState(r?.title??""),[m,p]=w.useState(r?.date??ce(o)),[y,b]=w.useState(r?.kind??"up"),[j,A]=w.useState(r?.yearly??!1),[C,k]=w.useState(r?.emoji??""),H=y==="up"&&m>ce(o),U=B=>{B.preventDefault(),!(!d.trim()||!m||H)&&(s({id:r?.id,title:d.trim(),date:m,kind:y,yearly:y==="down"&&j,emoji:C||void 0}),i())};return c.jsxs("form",{className:"tracker-form",onSubmit:U,children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:r?"Change tracker":"New tracker"}),c.jsx("button",{type:"button",className:"round",onClick:i,"aria-label":"Close","data-back":!0,children:c.jsx(Wa,{name:"close",size:20})})]}),c.jsx(Xa,{options:["up","down"],value:y,onChange:b,labels:{up:"Time since",down:"Days until"}}),c.jsxs("label",{children:[c.jsx("span",{className:"form-label",children:"Name"}),c.jsx("input",{className:"field",value:d,onChange:B=>g(B.target.value),placeholder:y==="up"?"My age":"Trip to Goa",required:!0,maxLength:60})]}),c.jsxs("label",{children:[c.jsx("span",{className:"form-label",children:y==="up"?"Date it began":"Date"}),c.jsx("input",{className:"field",type:"date",value:m,onChange:B=>p(B.target.value),required:!0})]}),H&&c.jsx("p",{className:"form-hint",children:"That date has not come yet. Choose “Days until” to count down to it."}),y==="down"&&c.jsx(wn,{checked:j,onChange:A,label:"Comes round every year",description:"Starts again after each one"}),c.jsx("div",{className:"emoji-row",role:"group","aria-label":"Icon",children:m5.map(B=>c.jsx("button",{type:"button","aria-pressed":C===B,onClick:()=>k(C===B?"":B),children:B},B))}),c.jsxs("div",{className:"flex gap-2",children:[r&&c.jsx("button",{type:"button",className:"plain-button",onClick:()=>{window.confirm(`Delete “${r.title}”?`)&&(h(r.id),i())},children:"Delete"}),c.jsx("button",{type:"submit",className:"main-button flex-1",disabled:H,children:"Save"})]})]})}const y5=[[0,"March equinox","Day and night are about equal"],[90,"June solstice","Longest day in the north"],[180,"September equinox","Day and night are about equal"],[270,"December solstice","Shortest day in the north"]];function p5(r,o,i){const s=i.userLocation,h=fu(r,s),d=fu(o,s),g=[],m=(p,y,b,j)=>g.push({date:_7(p,s),name:y,family:"sky",regular:b,note:j??Ba(p,s)});for(const[p,y]of[[0,"sun"],[180,"moon"]])for(let b=Bt(h,p);b<d;b=Bt(b+20*864e5,p)){if(b<h)continue;m(b,y==="sun"?"New moon":"Full moon",!0);const j=q8(b,y,s);j&&m(j.at,`${y==="sun"?"Solar":"Lunar"} eclipse`,!1,j.seen?`${j.total?"Total":"Partial"}, visible from ${s.name}`:`Not visible from ${s.name}`)}for(const[p,y,b]of y5){const j=Y8(h,p);j<d&&m(j,y,!1,`${b}, ${Ba(j,s)}`)}return g}function v5(r,o,i,s){const h=p5(r,o,s),d=s.enabledCalendars,g=["gregorian",...d.filter(m=>m!=="gregorian")];for(let m=r;la(m)<la(o);m=ya(m,1)){const p=En(m,i,s);for(const y of p.events)h.push({date:m,name:y.title,family:"yours",color:y.color,event:y,regular:y.recurring==="weekly",note:y.description});for(const y of Rn(p,g,s))y.name==="New Year's Day"&&p.events.some(b=>b.title.startsWith("New Year"))||gc.has(y.name)&&p.panchang.repeated||h.push({date:m,name:y.name,family:y.calendar,regular:gc.has(y.name)});for(const y of o3(m,s.userLocation))h.push({date:m,name:y,family:"gregorian",regular:!0});d.includes("hijri")&&(Hi(p,"hijri",s)&&![1,9,10,12].includes(p.hijri.month)&&h.push({date:m,name:`${p.hijri.monthName} begins`,family:"hijri",regular:!0}),p.hijri.day===13&&p.hijri.month!==9&&p.hijri.month!==12&&h.push({date:m,name:"White days (13–15)",family:"hijri",regular:!0}))}return h.sort((m,p)=>la(m.date)-la(p.date)||Number(m.regular)-Number(p.regular))}const nc=12,b5={none:"Once",weekly:"Every week",monthly:"Every month",yearly:"Every year"},j5={yours:"Yours",hijri:"Islamic",panchang:"Hindu",gregorian:"General",sky:"Moon and sky"},lc=r=>r.color||(r.family==="yours"?"var(--gold-primary)":`var(--${r.family})`);function uf(r){const{settings:o}=me();return c.jsx(M5,{...r},o.primaryCalendar)}function M5({today:r,onDay:o,onAdd:i,onEdit:s,onHolidays:h}){const{settings:d}=me(),{events:g}=un(),m=d.primaryCalendar,{language:p}=d[`${m}Settings`],[y,b]=w.useState("main"),[j,A]=w.useState(2);w.useEffect(()=>{if(j>=nc)return;const J=setTimeout(()=>A(j+1),30);return()=>clearTimeout(J)},[j]);const C=w.useMemo(()=>{const J=[Kl(r,m,d)];for(;J.length<nc;)J.push(Kl(ya(J[J.length-1].last,1),m,d));return J},[r,m,d]),k=w.useCallback(J=>v5(C[J].first,ya(C[J].last,1),g,d),[C,g,d]),H=J=>{const ua=la(J)-la(r);return ua<0?ua===-1?"Yesterday":`${-ua} days ago`:ua===0?"Today":ua===1?"Tomorrow":ua<60?`In ${ua} days`:`In ${Math.round(ua/30.4)} months`},U=J=>Ct(J,zn(p)),B=J=>m==="gregorian"?c.jsxs(c.Fragment,{children:[c.jsx("b",{className:p,children:U(J.getDate())}),J.toLocaleDateString("en-US",{weekday:"short"})]}):c.jsxs(c.Fragment,{children:[c.jsx("b",{className:p,children:U(m==="hijri"?ut(J,d).day:Kt(J,d).tithi.number)}),J.toLocaleDateString("en-US",{day:"numeric",month:"short"})]}),Z=J=>{if(J.family===m)return m==="gregorian"?null:J.date.toLocaleDateString("en-US",{weekday:"long"});if(J.family==="hijri"){const na=ut(J.date,d);return`${na.day} ${na.monthName} ${na.year}`}if(J.family!=="panchang")return null;const ua=Kt(J.date,d);return`${ua.masa.name} ${ua.tithi.paksha==="shukla"?"Shukla":"Krishna"} ${ua.tithi.name}`},q=["yours",...d.enabledCalendars.filter(J=>J!==m),...d.enabledCalendars.includes("gregorian")?[]:["gregorian"],"sky"],X=y==="all"||y==="main"||q.includes(y)?y:"main",E=J=>X==="all"?J.name!=="Purnima"&&J.name!=="Amavasya":X==="main"?J.family===m||J.family==="yours"||m==="gregorian"&&J.family==="sky"&&!J.regular:J.family===X,$=w.useMemo(()=>Array.from({length:j},(J,ua)=>ua).map(k),[j,k]).map((J,ua)=>({span:C[ua],list:J.filter(E)})),V=$.flatMap(J=>J.list).find(J=>!J.regular&&la(J.date)>=la(r));return c.jsxs("div",{className:"events",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("h2",{children:"Events"}),c.jsx("button",{type:"button",className:"main-button",onClick:i,children:"Add event"})]}),c.jsx("div",{className:"filters",role:"radiogroup","aria-label":"Show",children:["main","all",...q].map(J=>c.jsxs("button",{type:"button",role:"radio","aria-checked":X===J,onClick:()=>b(J),children:[J!=="all"&&c.jsx("i",{style:{background:J==="yours"?"var(--gold-primary)":`var(--${J==="main"?m:J})`}}),J==="all"?"All":J==="main"?Fe[m]:j5[J]]},J))}),V&&c.jsxs("button",{type:"button",className:"next-up",style:{"--own":lc(V)},onClick:()=>o(V.date),children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("small",{children:"Next up"}),c.jsxs("strong",{children:[V.event?.emoji," ",V.name]}),c.jsx("span",{children:V.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"})})]}),c.jsxs("span",{className:"next-moon",children:[c.jsx(N7,{date:V.date,settings:d,size:60}),c.jsx("b",{children:H(V.date)})]})]}),$.map(({span:J,list:ua})=>{const na=ua.filter(ia=>!ia.regular),fa=ua.filter(ia=>ia.regular);return ua.length?c.jsxs("section",{children:[c.jsx(S5,{span:J,settings:d}),na.length>0&&c.jsx("div",{className:"settings-list",children:na.map(ia=>{const pa=[ia.note,Z(ia)].filter(Boolean).join(" · ");return c.jsxs("button",{type:"button",className:`occasion ${la(ia.date)<la(r)?"past":""}`,style:{"--own":lc(ia)},onClick:()=>o(ia.date),children:[c.jsx("span",{className:"date-block",children:B(ia.date)}),c.jsx(N7,{date:ia.date,settings:d,size:26}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("span",{children:[ia.event?.emoji," ",ia.name]}),pa&&c.jsx("small",{children:pa})]}),c.jsx("small",{className:"away",children:H(ia.date)})]},`${ce(ia.date)}${ia.family}${ia.event?.id??ia.name}`)})}),fa.length>0&&c.jsxs("div",{className:"lesser-days",children:[na.length>0&&c.jsx("h4",{children:"Also this month"}),c.jsx("ul",{children:fa.map(ia=>{const pa=la(ia.date)-la(r);return c.jsx("li",{children:c.jsxs("button",{type:"button",className:pa<0?"past":"",style:{"--own":lc(ia)},onClick:()=>o(ia.date),children:[c.jsx("b",{children:ia.date.toLocaleDateString("en-US",{day:"numeric",month:m==="gregorian"?void 0:"short"})}),c.jsxs("span",{children:[ia.name.replace("–","⁠–⁠"),pa===0&&c.jsx("em",{children:"Today"})]})]})},`${ce(ia.date)}${ia.event?.id??ia.name}`)})})]})]},J.first.getTime()):null}),X==="yours"&&j>=nc&&!V&&c.jsx("p",{className:"quiet p-1",children:"Nothing of yours in the next 12 months."}),c.jsxs("p",{className:"quiet px-1 mt-4",children:["Islamic dates are calculated for ",d.userLocation.name,"; your local announcement decides. Festival dates can differ by a day between regions."]}),c.jsxs("section",{children:[c.jsx("h3",{children:"My trackers"}),c.jsx("div",{className:"settings-card",children:c.jsx(rf,{today:r})})]}),c.jsxs("section",{children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h3",{children:"All your events"}),c.jsx("button",{type:"button",className:"add-event",onClick:h,children:"My holidays"})]}),g.length===0?c.jsx("p",{className:"quiet px-1",children:"You have not added any yet"}):c.jsx("div",{className:"settings-list",children:[...g].sort((J,ua)=>J.date.localeCompare(ua.date)).map(J=>c.jsxs("button",{type:"button",onClick:()=>s(J),children:[c.jsx("i",{className:"mark",style:{background:J.color||"var(--gold-primary)"}}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("span",{children:[J.emoji," ",J.title]}),c.jsxs("small",{children:[J.holiday&&"Holiday. ",b5[J.recurring],", from ",Ui(J.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})]})]}),c.jsx("small",{children:"Edit"})]},J.id))})]})]})}const N7=w.memo(function({date:o,settings:i,size:s}){const h=xu(o,i.userLocation);return c.jsx("span",{title:`${h.name}, ${h.illumination}% lit`,children:c.jsx(Un,{phase:h.phase,angle:h.angle,style:i.moonIconStyle,size:s,south:i.userLocation.latitude<0})})});function S5({span:r,settings:o}){const i=o.primaryCalendar,{language:s}=o[`${i}Settings`],h=Pi(r,i,s,"full",o),d=g=>g.toLocaleDateString("en-US",{day:"numeric",month:"short"});return c.jsxs("h3",{children:[c.jsx("b",{className:s,children:h.months})," ",c.jsx("span",{className:s,children:h.year}),i!=="gregorian"&&c.jsxs("small",{children:[d(r.first)," to ",d(r.last)]})]})}const sf=36e5,Ki=24*sf,ic=r=>Math.sin(r*Math.PI/180),A5=Array.from({length:46},(r,o)=>({x:(o*61.8+7)%100,y:(o*37.7+11)%83,r:o%7===0?2:o%3===0?1.5:1})),x5=()=>{const r=new Date;return r.getHours()+r.getMinutes()/60};function jc({date:r,settings:o,short:i=!1,children:s}){const h=i?60:108,d=o.userLocation,g=o.primaryCalendar,[m,p]=w.useState(null),y=w.useRef(null),{sun:b,moonUp:j,sunPath:A,moonPath:C,top:k}=w.useMemo(()=>{const S=Dc(r,d),Y=Array.from({length:97},(Pa,Ka)=>S.start+Ka*Ki/96),Q=Y.map(Pa=>ic(gu(Pa,d))),ea=Y.map(Pa=>ic(Cn(Pa,d))),oa=Math.max(.2,...Q,...ea),ga=Pa=>Pa.map((Ka,$e)=>`${$e?"L":"M"}${($e/96*100).toFixed(2)} ${((1-Ka/oa)*h).toFixed(1)}`).join("");return{sun:S,moonUp:Mu(S.start,d),sunPath:ga(Q),moonPath:ga(ea),top:oa}},[r,d,h]),H=En(r,[],o),U=w.useMemo(()=>En(ya(r,1),[],o),[r,o]),B=w.useMemo(()=>zc(b.start,b.start+Ki),[b]),Z=b.sunset??b.start+Ki,q=m??x5(),X=b.start+q*sf,E=q/24*100,G=gu(X,d),$=Cn(X,d),V=S=>(1-ic(S)/k)*h,[J,ua]=R3(G),na=Math.min(1,Math.max(0,(-G-3)/11)),fa=Au(X),ia=S=>{const{language:Y}=o[`${S}Settings`];if(S==="panchang"&&o.panchangAdjustment===0){const ea=B.find(ga=>X>=ga.from&&X<ga.to)??B[0],oa=ea.name===U.panchang.tithi.name&&ea.paksha===U.panchang.tithi.paksha?U:H;return{number:Ct(ea.number,zn(Y)),month:`${Bn(ea.paksha,Y)} ${Kn(oa,S,Y)}`}}const Q=S==="hijri"&&X>=Z?U:H;return{number:zl(Q,S,Y),month:`${S==="panchang"?`${Bn(Q.panchang.tithi.paksha,Y)} `:""}${Kn(Q,S,Y)}`}},pa=[g,...o.enabledCalendars.filter(S=>S!==g)],qa=o[`${g}Settings`].language,P=[...b.sunrise?[{ms:b.sunrise}]:[],...b.sunset?[o.enabledCalendars.includes("hijri")?{ms:b.sunset,calendar:"hijri",text:`${zl(U,"hijri",o.hijriSettings.language)} ${Kn(U,"hijri",o.hijriSettings.language)}`,language:o.hijriSettings.language}:{ms:b.sunset}]:[],...o.enabledCalendars.includes("panchang")&&o.panchangAdjustment===0?B.slice(1).filter(S=>S.from<b.start+Ki).map(S=>({ms:S.from,calendar:"panchang",language:o.panchangSettings.language,text:`${Bn(S.paksha,o.panchangSettings.language)} ${Ct(S.number,zn(o.panchangSettings.language))}`})):[]].sort((S,Y)=>S.ms-Y.ms),W=21,aa=P.map(S=>Math.min(89,Math.max(11,(S.ms-b.start)/Ki*100)));for(let S=1;S<aa.length;S++)aa[S]=Math.max(aa[S],aa[S-1]+W);for(let S=aa.length-1;S>=0;S--)aa[S]=Math.min(aa[S],89-W*(aa.length-1-S));const ca=S=>{const Y=y.current.getBoundingClientRect();p(Math.min(23.98,Math.max(0,(S.clientX-Y.left)/Y.width*24)))},Aa=S=>{const Y={ArrowLeft:-.25,ArrowRight:.25,PageDown:-1,PageUp:1}[S.key];Y&&(S.preventDefault(),p(Math.min(23.98,Math.max(0,q+Y))))},N=la(r)===la(new Date);return c.jsxs("div",{className:"sky",children:[c.jsxs("div",{className:"sky-air",style:{"--high":J,"--low":ua},children:[c.jsx("div",{className:"sky-stars","aria-hidden":!0,style:{opacity:na},children:A5.map((S,Y)=>c.jsx("i",{style:{left:`${S.x}%`,top:`${S.y}%`,width:S.r,height:S.r}},Y))}),s,c.jsxs("div",{className:"sky-date","aria-live":"polite",children:[c.jsx("span",{className:`sky-day ${qa}`,children:ia(g).number}),c.jsxs("div",{className:"sky-reads",children:[c.jsx("strong",{children:r.toLocaleDateString("en-US",{weekday:"long"})}),pa.map((S,Y)=>{const Q=ia(S),{language:ea}=o[`${S}Settings`];return c.jsxs("span",{className:ea,children:[Y>0&&`${Q.number} `,Q.month,Y===0&&` ${S==="gregorian"?r.getFullYear():""}`]},S)})]})]}),c.jsxs("div",{ref:y,className:"sky-arc",style:{height:h},role:"slider",tabIndex:0,"aria-label":"Time of day","aria-valuemin":0,"aria-valuemax":24,"aria-valuenow":Math.round(q*4)/4,"aria-valuetext":`${Ba(X,d)}, ${Ei[af(G)].name}. ${pa.map(S=>`${Fe[S]} ${ia(S).number} ${ia(S).month}`).join(", ")}`,onKeyDown:Aa,onTouchStart:S=>S.stopPropagation(),onTouchEnd:S=>S.stopPropagation(),onPointerDown:S=>{S.currentTarget.setPointerCapture(S.pointerId),ca(S)},onPointerMove:S=>S.buttons>0&&ca(S),children:[c.jsxs("svg",{viewBox:`0 0 100 ${h}`,preserveAspectRatio:"none","aria-hidden":!0,children:[c.jsx("path",{d:C,className:"moon-path"}),c.jsx("path",{d:A})]}),c.jsx("i",{className:"sky-now",style:{left:`${E}%`}}),c.jsx("span",{className:"sky-moon",style:{left:`${E}%`,top:V($),opacity:.55+na*.45},children:c.jsx(Un,{phase:fa.phase,angle:fa.angle,style:o.moonIconStyle==="emoji"?"emoji":"realistic",size:40,south:d.latitude<0})}),c.jsx("span",{className:"sky-sun",style:{left:`${E}%`,top:V(G),background:G<7?"#ffd08a":"#fff6da"}}),c.jsxs("b",{className:"sky-time",style:{left:`${Math.min(88,Math.max(12,E))}%`},children:[m===null&&N?"Now ":"",Ba(X,d)]})]})]}),c.jsx("div",{className:"sky-marks",children:P.map((S,Y)=>c.jsxs("span",{className:S.calendar,style:{left:`${aa[Y]}%`},children:[c.jsx("i",{className:S.ms===b.sunrise?"up":S.ms===b.sunset?"down":"turn"}),Ba(S.ms,d),S.text&&c.jsx("b",{className:S.language,children:S.text})]},S.ms))}),c.jsxs("p",{className:"sr-only",children:["Moonrise ",Ba(j.rise,d),", moonset ",Ba(j.set,d),"."]})]})}const T7=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],k7="(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?",N5=[[/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/,r=>[+r[1],+r[2],+r[3]]],[/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})\b/,r=>[r[3].length===2?2e3+ +r[3]:+r[3],+r[2],+r[1]]],[new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s,-]+${k7}(?:[\\s,-]+(\\d{4}))?`,"i"),r=>[r[3]?+r[3]:null,T7.indexOf(r[2].toLowerCase())+1,+r[1]]],[new RegExp(`\\b${k7}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:[\\s,-]+(\\d{4}))?`,"i"),r=>[r[3]?+r[3]:null,T7.indexOf(r[1].toLowerCase())+1,+r[2]]]],T5=/\(?\b(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?\b\.?\)?/gi;function k5(r,o){const i=[],s=[];for(const h of r.split(`
`)){const d=h.replace(/^\s*\d{1,3}(?:[.)]\s+|\t+)/,"").trim();if(!d)continue;const g=N5.map(([A,C])=>{const k=d.match(A);return k&&{text:k[0],date:C(k)}}).find(Boolean),m=g?d.replace(g.text," ").replace(T5," ").replace(/[\s,:;|–—-]+/g,A=>/[-–—]/.test(A)&&!/\s/.test(A)?A:" ").trim().replace(/^[-–—*•\s]+|[-–—\s]+$/g,""):"",[p,y,b]=g?g.date:[null,0,0],j=new Date(p??o,y-1,b);if(!m||j.getMonth()!==y-1||j.getDate()!==b){s.push(h.trim());continue}i.push({title:m,date:`${j.getFullYear()}-${String(y).padStart(2,"0")}-${String(b).padStart(2,"0")}`})}return{found:i,missed:s}}function C5(){const{events:r,addEvents:o,deleteEvent:i}=un(),s=new Date,[h,d]=w.useState(""),[g,m]=w.useState(ce(s)),[p,y]=w.useState(!1),[b,j]=w.useState(""),[A,C]=w.useState(s.getMonth()>9?s.getFullYear()+1:s.getFullYear()),[k,H]=w.useState(""),U=r.filter(E=>E.holiday).sort((E,G)=>E.date.localeCompare(G.date)),{found:B,missed:Z}=k5(b,A),q=E=>{const G=new Set(U.map(V=>`${V.date}|${V.title.toLowerCase()}`)),$=E.filter(V=>{const J=`${V.date}|${V.title.toLowerCase()}`;return!G.has(J)&&!!G.add(J)});o($.map(V=>({...V,holiday:!0,color:"#d9545c",recurring:p?"yearly":"none",calendarType:"gregorian"}))),H(`${$.length} added${$.length<E.length?`, ${E.length-$.length} already there`:""}`)},X=E=>{E.preventDefault(),!(!h.trim()||!g)&&(q([{title:h.trim(),date:g}]),d(""))};return c.jsxs(c.Fragment,{children:[c.jsxs("form",{className:"settings-card holiday-form",onSubmit:X,children:[c.jsx("p",{className:"form-label",children:"Add one holiday"}),c.jsx("input",{className:"field",value:h,onChange:E=>d(E.target.value),placeholder:"Goa Liberation Day","aria-label":"Name of the holiday",maxLength:80}),c.jsx("input",{className:"field",type:"date",value:g,onChange:E=>m(E.target.value),"aria-label":"Date of the holiday"}),c.jsx(wn,{checked:p,onChange:y,label:"Same date every year",description:"Leave off for Eid, Diwali and others that move"}),c.jsx("button",{type:"submit",className:"main-button",disabled:!h.trim()||!g,children:"Add holiday"})]}),c.jsxs("div",{className:"settings-card holiday-form",children:[c.jsx("p",{className:"form-label",children:"Paste a whole list"}),c.jsx("p",{className:"form-hint",children:"One holiday to a line, with its date, such as “26 Jan Republic Day” or “19/12/2027 Goa Liberation Day”."}),c.jsx("textarea",{className:"field",rows:5,value:b,onChange:E=>{j(E.target.value),H("")},"aria-label":"List of holidays",placeholder:`26 Jan Republic Day
19 Dec Goa Liberation Day`}),c.jsxs("label",{className:"flex items-center gap-3",children:[c.jsx("span",{className:"form-hint flex-1",children:"Year, for lines that leave it out"}),c.jsx("input",{className:"field !w-24",type:"number",value:A,min:1900,max:2200,onChange:E=>C(Number(E.target.value))})]}),B.length>0&&c.jsx("ul",{className:"holiday-found",children:B.map((E,G)=>c.jsxs("li",{children:[c.jsx("b",{children:Ui(E.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})})," ",E.title]},G))}),Z.length>0&&c.jsxs("p",{className:"form-hint",children:["No date and name found in: ",Z.join("; ")]}),c.jsx("button",{type:"button",className:"main-button",disabled:!B.length,onClick:()=>{q(B),j("")},children:B.length?`Add ${B.length} holiday${B.length===1?"":"s"}`:"Add holidays"}),k&&c.jsx("p",{className:"form-hint",role:"status",children:k})]}),U.length>0&&c.jsx("div",{className:"settings-list",children:U.map(E=>c.jsxs("div",{className:"holiday-row",children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("b",{children:E.title}),c.jsxs("small",{children:[Ui(E.date).toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),E.recurring==="yearly"&&", every year"]})]}),c.jsx("button",{type:"button",className:"round","aria-label":`Remove ${E.title}`,onClick:()=>{window.confirm(`Remove ${E.title}?`)&&i(E.id)},children:c.jsx(Wa,{name:"close",size:18})})]},E.id))})]})}const rc={calendars:{title:"Calendars to show",icon:"calendars"},gregorian:{title:"Gregorian",icon:"month"},hijri:{title:"Hijri",icon:"month"},panchang:{title:"Panchang",icon:"month"},look:{title:"Appearance",icon:"look"},week:{title:"Week and weekday colours",icon:"week"},title:{title:"Month title",icon:"title"},picture:{title:"Picture above the month",icon:"picture"},place:{title:"Location",icon:"place"},holidays:{title:"My holidays",icon:"events"},save:{title:"Save as picture or PDF",icon:"save"}},D5="modulepreload",B5=function(r){return"/"+r},C7={},of=function(o,i,s){let h=Promise.resolve();if(i&&i.length>0){let p=function(y){return Promise.all(y.map(b=>Promise.resolve(b).then(j=>({status:"fulfilled",value:j}),j=>({status:"rejected",reason:j}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),m=g?.nonce||g?.getAttribute("nonce");h=p(i.map(y=>{if(y=B5(y),y in C7)return;C7[y]=!0;const b=y.endsWith(".css"),j=b?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${j}`))return;const A=document.createElement("link");if(A.rel=b?"stylesheet":D5,b||(A.as="script"),A.crossOrigin="",A.href=y,m&&A.setAttribute("nonce",m),document.head.appendChild(A),b)return new Promise((C,k)=>{A.addEventListener("load",C),A.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${y}`)))})}))}function d(g){const m=new Event("vite:preloadError",{cancelable:!0});if(m.payload=g,window.dispatchEvent(m),!m.defaultPrevented)throw g}return h.then(g=>{for(const m of g||[])m.status==="rejected"&&d(m.reason);return o().catch(d)})};function K5(){return typeof window<"u"&&!!window.AndroidBridge}const cf=r=>window.AndroidBridge?.setStatusIcons?.(r);function z5(r){const o=r.indexOf(",");return o===-1?r:r.slice(o+1)}function D7(r,o,i){if(K5())return window.AndroidBridge.saveFile(r,o,z5(i));const s=document.createElement("a");return s.href=i,s.download=r,document.body.appendChild(s),s.click(),s.remove(),"your downloads folder"}const E5="calendar-export-root",R5=()=>`celestial-calendar-${document.querySelector("[data-export-name]")?.dataset.exportName??"month"}`;async function w5(r){const o=document.getElementById(E5);if(!o)throw new Error("Calendar not found");const i=document.documentElement,s=i.getAttribute("data-theme")??"dark";i.setAttribute("data-theme",r);try{await new Promise(d=>requestAnimationFrame(()=>requestAnimationFrame(d))),await document.fonts?.ready;const{default:h}=await of(async()=>{const{default:d}=await import("./html2canvas-pro.esm-DK5AoSyl.js");return{default:d}},[]);return await h(o,{scale:2,backgroundColor:r==="dark"?"#22262e":"#e3e7ee",useCORS:!1,logging:!1,windowWidth:o.scrollWidth,windowHeight:o.scrollHeight,onclone:d=>{const g=d.createElement("style");g.textContent="*, *::before, *::after { animation: none !important; transition: none !important; } .other-word { text-overflow: clip !important; } .today-button, .nav-button, .calendars-button { visibility: hidden; } .export-title { display: block !important; } .puck { display: none !important; } .track-week { height: var(--row) !important; opacity: 1 !important; overflow: visible !important; } .track-days.week .phone-other small { display: none; }",d.head.append(g)}})}finally{i.setAttribute("data-theme",s)}}function U5(r,o){const i=r.width/2*.75,s=r.height/2*.75,h=new o({orientation:i>=s?"landscape":"portrait",unit:"pt",format:[i,s],compress:!0});return h.addImage(r.toDataURL("image/png"),"PNG",0,0,i,s),h.output("datauristring")}function P5(){const{settings:r}=me(),[o,i]=w.useState(r.theme),[s,h]=w.useState("png"),[d,g]=w.useState(!1),[m,p]=w.useState([]),y=async()=>{g(!0),p([]);const b=[];try{const j=await w5(o),A=R5();for(const C of s==="both"?["png","pdf"]:[s]){const k=`${A}.${C}`;try{const H=C==="png"?D7(k,"image/png",j.toDataURL("image/png")):D7(k,"application/pdf",U5(j,(await of(async()=>{const{jsPDF:U}=await import("./jspdf.es.min-C14lVB-4.js").then(B=>B.j);return{jsPDF:U}},[])).jsPDF));b.push({success:!0,message:`${k} saved to ${H}`})}catch(H){b.push({success:!1,message:`${k} was not saved: ${H.message}`})}}}catch(j){b.push({success:!1,message:`Nothing was saved: ${j.message}`})}p(b),g(!1)};return c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-hint",children:"Saves the month that is open in the calendar, just as it looks there. To save another month, open it first."}),c.jsx(Ua,{label:"Save as",children:c.jsx(Xa,{options:["png","pdf","both"],value:s,onChange:h,labels:{png:"Picture",pdf:"PDF",both:"Both"}})}),c.jsx(Ua,{label:"Colours",children:c.jsx(Xa,{options:["light","dark"],value:o,onChange:i,labels:{light:"Light",dark:"Dark"}})}),c.jsx("button",{type:"button",className:"main-button w-full",onClick:y,disabled:d,children:d?"Saving…":"Save this month"}),c.jsx("div",{role:"status",children:m.map(b=>c.jsx("p",{className:`save-result ${b.success?"":"failed"}`,children:b.message},b.message))})]})}const Mc=["light","normal","semibold","bold"],Sc={light:"Light",normal:"Regular",semibold:"Semi-bold",bold:"Bold"},du={english:"English",arabic:"العربية",urdu:"اردو",hindi:"हिन्दी"},O5={gregorian:["english","urdu","hindi"],hijri:["english","arabic","urdu"],panchang:["english","hindi"]},B7={gregorian:"Changes at midnight",hijri:"Changes at sunset, months by the moon",panchang:"Changes with the lunar day"},G5=["full","short","short-year","month-only","numeric"],H5={gregorian:{full:"January 2026",short:"Jan 2026","short-year":"Jan 26","month-only":"January",numeric:"01 2026"},hijri:{full:"Muharram 1448",short:"Muharram 1448","short-year":"Muharram 48","month-only":"Muharram",numeric:"01 1448"},panchang:{full:"Pausha 2083",short:"Pausha 2083","short-year":"Pausha 83","month-only":"Pausha",numeric:"10 2083"}},L5=r=>r>0?`+${r}`:String(r);function hf({page:r,onPage:o,phone:i=!1}){const{settings:s,updateSettings:h,resetSettings:d}=me();if(r)return c.jsxs("div",{className:"settings",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("button",{type:"button",className:"round",onClick:()=>o(null),"aria-label":"Back to settings",children:c.jsx(Wa,{name:"back"})}),c.jsx("h2",{children:rc[r].title})]}),c.jsx(_5,{page:r,phone:i})]});const g=s.enabledCalendars.filter(y=>y!==s.primaryCalendar).map(y=>Fe[y]),m={calendars:`${Fe[s.primaryCalendar]}${g.length?` with ${g.join(" and ")}`:" only"}`,gregorian:du[s.gregorianSettings.language],hijri:`${du[s.hijriSettings.language]}, ${s.hijriRule==="local"?"local moon":"Umm al-Qura"}${s.hijriAdjustment?`, ${L5(s.hijriAdjustment)} days`:""}`,panchang:`${du[s.panchangSettings.language]}, ${s.monthSystem==="amanta"?"Amanta":"Purnimanta"}`,look:`${s.cellShape==="square"?"Square":"Tall"} days`,week:`Starts on ${{0:"Sunday",1:"Monday",6:"Saturday"}[s.firstDayOfWeek]}`,place:s.userLocation.name},p=[{name:"Calendars",pages:["calendars","gregorian","hijri","panchang"]},{name:"Look",pages:i?["look","week"]:["look","week","title","picture"]},{name:"Place and days",pages:["place","holidays"]},{name:"Share",pages:["save"]}];return c.jsxs("div",{className:"settings",children:[i&&c.jsx("div",{className:"page-head",children:c.jsx("h2",{children:"Settings"})}),c.jsx(Xa,{options:["light","dark"],value:s.theme,onChange:y=>h({theme:y}),labels:{light:"Light",dark:"Dark"}}),p.map(y=>c.jsxs("section",{children:[c.jsx("h3",{children:y.name}),c.jsx("div",{className:"settings-list",children:y.pages.map(b=>c.jsxs("button",{type:"button",onClick:()=>o(b),children:[c.jsx(Wa,{name:rc[b].icon,size:20}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{children:rc[b].title}),m[b]&&c.jsx("small",{children:m[b]})]}),c.jsx(Wa,{name:"next",size:16})]},b))})]},y.name)),c.jsx("button",{type:"button",className:"reset",onClick:()=>{window.confirm("Put every setting back to how it came? Your events stay.")&&d()},children:"Reset all settings"})]})}function _5({page:r,phone:o}){const{settings:i,updateSettings:s,updateWeekdayColors:h,updateWeekdayHeader:d,updateHeaderTypography:g}=me();switch(r){case"calendars":return c.jsx(df,{});case"gregorian":case"hijri":case"panchang":return c.jsx(J5,{calendar:r,phone:o});case"place":return c.jsx(Y5,{});case"holidays":return c.jsx(C5,{});case"picture":return c.jsx(q5,{});case"save":return c.jsx(P5,{});case"look":return c.jsxs("div",{className:"settings-card",children:[c.jsx(Ua,{label:"Theme",children:c.jsx(Xa,{options:["light","dark"],value:i.theme,onChange:m=>s({theme:m}),labels:{light:"Light",dark:"Dark"}})}),c.jsx(Ua,{label:"Shape of each day",hint:o?"Square leaves room below for the day you tap. Tall fills the screen with the month.":void 0,children:c.jsx(Xa,{options:["tall","square"],value:i.cellShape,onChange:m=>s({cellShape:m}),labels:{tall:"Tall",square:"Square"}})}),!o&&c.jsx(Ua,{label:"Weeks run",children:c.jsx(Xa,{options:["horizontal","vertical"],value:i.layout,onChange:m=>s({layout:m}),labels:{horizontal:"Across",vertical:"Down"}})}),c.jsx(Ua,{label:"Moon",children:c.jsx(Xa,{options:["realistic","bw","emoji"],value:i.moonIconStyle,onChange:m=>s({moonIconStyle:m}),labels:{realistic:"Realistic",bw:"Outline",emoji:"Emoji"}})}),!o&&c.jsx(wn,{checked:i.showSunTimes,onChange:m=>s({showSunTimes:m}),label:"Sunrise and sunset in each day"})]});case"week":return c.jsxs("div",{className:"settings-card",children:[c.jsx(Ua,{label:"Week starts on",children:c.jsx(Xa,{options:["0","1","6"],value:String(i.firstDayOfWeek),onChange:m=>s({firstDayOfWeek:Number(m)}),labels:{0:"Sunday",1:"Monday",6:"Saturday"}})}),c.jsxs(Ua,{label:"Colours",hint:"For the date numbers in that column. Holidays of your own stay red. Strong colours are softened to suit the theme.",children:[c.jsx(zi,{label:"Every day",value:i.weekdayColors.default,onChange:m=>h({default:m})}),c.jsx(zi,{label:"Friday",value:i.weekdayColors.friday,onChange:m=>h({friday:m})}),c.jsx(zi,{label:"Saturday",value:i.weekdayColors.saturday,onChange:m=>h({saturday:m})}),c.jsx(zi,{label:"Sunday",value:i.weekdayColors.sunday,onChange:m=>h({sunday:m})})]}),!o&&c.jsxs(c.Fragment,{children:[c.jsx(Ua,{label:"Colour how",children:c.jsx(Xa,{options:["text","grid"],value:i.weekdayColorMode,onChange:m=>s({weekdayColorMode:m}),labels:{text:"The numbers",grid:"The background"}})}),c.jsx(Ua,{label:"Weekday names",children:c.jsx(Xa,{options:["short-cap","short-upper","full-cap","full-upper"],value:i.weekdayHeader.format,onChange:m=>d({format:m}),labels:{"short-cap":"Sun","short-upper":"SUN","full-cap":"Sunday","full-upper":"SUNDAY"}})}),c.jsx(Ua,{label:"Size of the names",children:c.jsx(pc,{label:"Size of the weekday names",value:i.weekdayHeader.fontSize,onChange:m=>d({fontSize:m}),min:10,max:72})}),c.jsx(Ua,{label:"Weight of the names",children:c.jsx(Xa,{options:Mc,value:i.weekdayHeader.fontWeight,onChange:m=>d({fontWeight:m}),labels:Sc})})]})]});case"title":return c.jsxs("div",{className:"settings-card",children:[c.jsx(Ua,{label:"Size",children:c.jsx(pc,{label:"Size of the month title",value:i.headerTypography.fontSize,onChange:m=>g({fontSize:m}),min:14,max:48})}),c.jsx(Ua,{label:"Weight",children:c.jsx(Xa,{options:Mc,value:i.headerTypography.fontWeight,onChange:m=>g({fontWeight:m}),labels:Sc})})]})}}function df(){const{settings:r,updateSettings:o,setMain:i,setBeside:s}=me(),h=r.primaryCalendar;return c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"settings-card",children:c.jsx(Ua,{label:"Main calendar",hint:"Its months make the grid, and its dates are the large ones",children:c.jsx("div",{className:"calendar-choices",role:"radiogroup","aria-label":"Main calendar",children:Ri.map(d=>c.jsxs("button",{type:"button",role:"radio","aria-checked":d===h,className:d,onClick:()=>i(d),children:[c.jsx("span",{children:Fe[d]}),c.jsx("small",{children:B7[d]})]},d))})})}),c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-label",children:"Shown alongside"}),c.jsx("p",{className:"form-hint",children:"Turn on one, both or neither"}),Ri.filter(d=>d!==h).map(d=>c.jsx(wn,{checked:r.enabledCalendars.includes(d),onChange:g=>s(d,g),label:c.jsx("span",{className:`dot ${d}`,children:Fe[d]}),description:B7[d]},d))]}),c.jsx("div",{className:"settings-card",children:c.jsx(wn,{checked:r.englishOnly,onChange:d=>o({englishOnly:d}),label:"Everything in English",description:"Month names and numbers in English letters and 0 to 9, for every calendar"})})]})}function J5({calendar:r,phone:o}){const{settings:i,updateSettings:s,updateCalendarSettings:h}=me(),d=i[`${r}Settings`];return c.jsxs("div",{className:"settings-card",children:[i.englishOnly?c.jsx(Ua,{label:"Language",hint:"“Everything in English” is on. Turn it off under Calendars to show to pick another.",children:c.jsx("span",{})}):c.jsx(Ua,{label:"Language",children:c.jsx(Xa,{options:O5[r],value:d.language,onChange:g=>h(r,{language:g}),labels:du})}),r==="hijri"&&c.jsxs(c.Fragment,{children:[c.jsx(Ua,{label:"A month begins",hint:i.hijriRule==="local"?`When the new moon can be seen by eye from ${i.userLocation.name}`:"By the printed Saudi calendar",children:c.jsx(Xa,{options:["local","umalqura"],value:i.hijriRule,onChange:g=>s({hijriRule:g}),labels:{local:"Local moon",umalqura:"Umm al-Qura"}})}),c.jsx(Ua,{label:"Move the dates",hint:"In days, if your area announced a different one",children:c.jsx(Xa,{options:["-3","-2","-1","0","1","2","3"],value:String(i.hijriAdjustment),onChange:g=>s({hijriAdjustment:Number(g)}),labels:{"-3":"-3","-2":"-2","-1":"-1",0:"0",1:"+1",2:"+2",3:"+3"}})})]}),r==="panchang"&&c.jsxs(c.Fragment,{children:[c.jsx(Ua,{label:"A month ends at",hint:i.monthSystem==="purnimanta"?"Purnimanta, used in the north":"Amanta, used in the south and west",children:c.jsx(Xa,{options:["purnimanta","amanta"],value:i.monthSystem,onChange:g=>s({monthSystem:g}),labels:{purnimanta:"Full moon",amanta:"New moon"}})}),c.jsx(Ua,{label:"Move the lunar day",hint:"If your printed panchang differs",children:c.jsx(Xa,{options:["-2","-1","0","1","2"],value:String(i.panchangAdjustment),onChange:g=>s({panchangAdjustment:Number(g)}),labels:{"-2":"-2","-1":"-1",0:"0",1:"+1",2:"+2"}})})]}),c.jsx(Ua,{label:"Month title",children:c.jsx(g3,{label:"Month title",value:d.headerFormat,onChange:g=>h(r,{headerFormat:g}),options:G5,labels:H5[r]})}),!o&&c.jsxs(c.Fragment,{children:[c.jsx(Ua,{label:"Size of the dates",hint:"When this is the main calendar",children:c.jsx(pc,{label:"Size of the dates",value:d.fontSize,onChange:g=>h(r,{fontSize:g}),min:16,max:64})}),c.jsx(Ua,{label:"Weight",children:c.jsx(Xa,{options:Mc,value:d.fontWeight,onChange:g=>h(r,{fontWeight:g}),labels:Sc})})]}),c.jsx(Ua,{label:"Colour",children:c.jsx(zi,{label:"Dates",value:d.textColor,onChange:g=>h(r,{textColor:g})})})]})}function Y5(){const{settings:r,updateLocation:o}=me(),[i,s]=w.useState(""),h=i.trim().length>=2?[I0(i)??[],$0(i)].flat():[],{name:d,latitude:g,longitude:m}=r.userLocation;return c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-label",children:d}),c.jsxs("p",{className:"form-hint",children:[e8(g,m),". Sun, moon, Hijri and Panchang are all worked out for here."]}),c.jsx("input",{className:"field mt-3",type:"search",value:i,onChange:p=>s(p.target.value),placeholder:"Find your city or town","aria-label":"Find your city or town"}),i.trim().length>=2&&h.length===0&&c.jsx("p",{className:"form-hint mt-3",children:"No place by that name. Try the nearest town, or type its latitude and longitude, such as 15.49, 73.83."}),h.length>0&&c.jsx("div",{className:"settings-list mt-3",children:h.map(p=>c.jsxs("button",{type:"button",onClick:()=>{o({name:p.name,latitude:p.latitude,longitude:p.longitude,timezone:p.timezone,timezoneOffset:p.timezoneOffset}),s("")},children:[c.jsx("span",{className:"flex-1",children:p.name}),c.jsx("small",{children:p.country})]},p.id))}),d!==Cl.name&&!i&&c.jsx("button",{type:"button",className:"plain-button !px-0",onClick:()=>o(Cl),children:"Back to New Delhi"}),c.jsx("p",{className:"form-hint mt-3",children:"2,500 Indian towns and the main cities of every country, all kept in the app. Indian places from GeoNames, CC BY 4.0."})]})}function q5(){const{settings:{pictureHeader:r},updatePictureHeader:o}=me(),i=w.useRef(null),[s,h]=w.useState(""),d=g=>{const m=g.target.files?.[0];if(g.target.value="",!m)return;const p=new FileReader;p.onloadend=()=>h(p.result),p.readAsDataURL(m)};return c.jsxs("div",{className:"settings-card",children:[c.jsx(wn,{checked:r.enabled,onChange:g=>o({enabled:g}),label:"Show a picture"}),r.enabled&&c.jsxs(c.Fragment,{children:[c.jsxs(Ua,{label:"Picture",children:[c.jsxs("div",{className:"flex gap-2",children:[c.jsx("button",{type:"button",className:"main-button",onClick:()=>i.current?.click(),children:r.imageData?"Change":"Choose"}),r.imageData&&c.jsx("button",{type:"button",className:"plain-button",onClick:()=>o({imageData:"",enabled:!1}),children:"Remove"})]}),c.jsx("input",{ref:i,type:"file",accept:"image/*",onChange:d,className:"hidden"})]}),c.jsx(Ua,{label:"Height",children:c.jsx(Xa,{options:["small","medium","large","xlarge"],value:r.height,onChange:g=>o({height:g}),labels:{small:"Small",medium:"Medium",large:"Large",xlarge:"Extra large"}})})]}),c.jsx(nf,{isOpen:s!=="",imageSource:s,aspectRatio:16/9,onCancel:()=>h(""),onComplete:g=>{o({imageData:g,enabled:!0}),h("")}})]})}const V5=new Set(["new","first-quarter","full","last-quarter"]);function Z5({today:r,date:o,days:i,calendars:s,onOpen:h,onPick:d,onAdd:g,onEdit:m}){const{settings:p,updateSettings:y}=me(),{events:b}=un(),j=p.userLocation,A=w.useMemo(()=>En(o,b,p),[o,b,p]),{sun:C,moon:k,moonTimes:H}=w.useMemo(()=>{const G=Dc(o,j);return{sun:G,moonTimes:Mu(G.start,j),moon:Au(G.sunset??G.start+18*36e5)}},[o,j]),{hijri:U,panchang:B}=A,Z=s.includes("hijri")?Rc(A,p):null,q=Rn(A,s,p),X=w.useMemo(()=>i.filter(G=>G.isCurrentMonth&&ce(G.date)!==ce(o)).flatMap(G=>[...Rn(G,[p.primaryCalendar],p).map($=>({date:G.date,name:$.name,mark:$.calendar,color:void 0})),...G.events.map($=>({date:G.date,name:$.title,mark:"event",color:$.color||"var(--gold-primary)"}))]),[i,o,p]),E=w.useMemo(()=>i.filter(G=>G.isCurrentMonth).map(G=>({date:G.date,moon:xu(G.date,j)})).filter(G=>V5.has(G.moon.phase)),[i,j]);return c.jsxs("section",{className:"glance","aria-label":"Chosen day",children:[c.jsx(Xa,{options:["day","trackers"],value:p.glance,onChange:G=>y({glance:G}),labels:{day:"Day",trackers:"My trackers"}}),p.glance==="trackers"?c.jsx(rf,{today:r}):c.jsxs(c.Fragment,{children:[c.jsxs("button",{className:"glance-day",onClick:h,children:[c.jsx(Un,{phase:k.phase,angle:k.angle,style:p.moonIconStyle,size:44,south:j.latitude<0}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("strong",{children:[o.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"short"}),A.isToday&&c.jsx("span",{className:"today-pill",children:"Today"})]}),s.includes("hijri")&&c.jsxs("span",{className:"also hijri",children:[U.day," ",U.monthName," ",U.year]}),s.includes("panchang")&&c.jsxs("span",{className:"also panchang",children:[B.masa.isAdhik&&"Adhik ",B.masa.name," ",B.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",B.tithi.name]}),c.jsxs("small",{children:[k.name,", ",k.illumination,"% lit"]})]}),c.jsxs("span",{className:"glance-more",children:["Full day ",c.jsx(Wa,{name:"next",size:16})]})]}),c.jsxs("div",{className:"glance-facts",children:[c.jsxs("span",{children:[c.jsx("small",{children:"Sunrise"}),Ba(C.sunrise,j)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Sunset"}),Ba(C.sunset,j)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Moonrise"}),Ba(H.rise,j)]}),c.jsxs("span",{children:[c.jsx("small",{children:"Moonset"}),Ba(H.set,j)]})]}),Z&&c.jsx("p",{className:`sighting ${Z.band}`,children:pu[Z.band].long}),c.jsxs("div",{className:"glance-list",children:[q.map(G=>c.jsx("span",{className:`key-day big ${G.calendar}`,children:G.name},G.name)),A.events.map(G=>c.jsxs("button",{onClick:()=>m(G),className:`glance-event ${G.holiday?"holiday":""}`,style:{"--own":G.color||"var(--gold-primary)"},children:[G.emoji," ",G.title]},G.id)),c.jsxs("button",{onClick:g,className:"add-event big",children:[c.jsx(Wa,{name:"add",size:20}),"Add event on ",o.toLocaleDateString("en-US",{day:"numeric",month:"short"})]})]}),c.jsx("div",{className:"glance-moons",children:E.map(G=>c.jsxs("button",{onClick:()=>d(G.date),children:[c.jsx(Un,{phase:G.moon.phase,angle:G.moon.angle,style:p.moonIconStyle,size:26,south:j.latitude<0}),c.jsx("span",{children:G.moon.name}),c.jsx("small",{children:G.date.toLocaleDateString("en-US",{day:"numeric",month:"short"})})]},ce(G.date)))}),X.length>0&&c.jsxs("div",{className:"glance-ahead",children:[c.jsx("h4",{children:"Also this month"}),X.map(G=>c.jsxs("button",{onClick:()=>d(G.date),children:[c.jsx("i",{className:G.mark,style:{background:G.color}}),c.jsx("span",{className:"flex-1 truncate",children:G.name}),c.jsx("small",{children:G.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"})})]},`${ce(G.date)}-${G.name}`))]}),s.length>1&&c.jsx("div",{className:"glance-line",children:c.jsx(I7,{day:A,settings:p,basis:p,calendars:s})})]})]})}const K7={month:"Month",day:"Day",events:"Events",settings:"Settings"};function X5(){const{settings:r,updateSettings:o}=me(),i=$7(),{days:s,basis:h,first:d,last:g,go:m,jump:p,hasToday:y,today:b}=i,[j,A]=w.useState("month"),[C,k]=w.useState(null),[H,U]=w.useState(b),[B,Z]=w.useState(!1),[q,X]=w.useState(!1),[E,G]=w.useState(0),[$,V]=w.useState(null),J=r.primaryCalendar,ua=r[`${J}Settings`],na=r.enabledCalendars.filter(F=>F!==J),fa=Pi({first:d,last:g},J,ua.language,ua.headerFormat,h),ia=s.filter(F=>F.isCurrentMonth),pa=ia.find(F=>la(F.date)===la(H))??ia.find(F=>F.isToday)??ia[0],qa=s.indexOf(pa),P=Math.floor(qa/7),W=qa%7,aa=Array.from({length:s.length/7},(F,xa)=>s.slice(xa*7,xa*7+7)),ca=r.monthView==="week",Aa=Z7(s,na,r),N=aa.map(F=>na.flatMap(xa=>F.flatMap((_a,at)=>Hi(_a,xa,r)?[{calendar:xa,column:at,name:Kn(_a,xa,r[`${xa}Settings`].language)}]:[]))),S=N.map(F=>F.length>1&&Math.abs(F[0].column-F[1].column)<3?2:Math.min(1,F.length)),Y=S.slice(0,P+1).reduce((F,xa)=>F+xa,0),Q=!ca&&r.cellShape==="tall",ea=w.useCallback(F=>{U(F),(la(F)<la(d)||la(F)>la(g))&&p(F)},[d,g,p]),oa=F=>{ea(F),A("day")},ga=()=>{ea(new Date),G(F=>F+1)},Pa=F=>ca?ea(ya(pa.date,7*F)):m(F),Ka=w.useRef(0);w.useEffect(()=>{Ka.current=la(pa.date)},[pa]);const $e=w.useCallback(F=>{Q||la(F)===Ka.current?(ea(F),A("day")):ea(F)},[ea,Q]),Ie=[...pa.events.map(F=>({name:`${F.emoji?`${F.emoji} `:""}${F.title}`,color:F.holiday?"var(--holiday)":F.color||"var(--gold-primary)"})),...Rn(pa,[J,...na],r).map(F=>({name:F.name,color:`var(--${F.calendar})`}))],st=w.useRef(null),Rl=F=>({onTouchStart:xa=>{st.current={x:xa.touches[0].clientX,y:xa.touches[0].clientY}},onTouchEnd:xa=>{if(!st.current)return;const _a=xa.changedTouches[0].clientX-st.current.x,at=xa.changedTouches[0].clientY-st.current.y;st.current=null,Math.abs(_a)>56&&Math.abs(_a)>Math.abs(at)*1.8&&F(_a<0?1:-1)}});w.useEffect(()=>{const F=window;return F.__closeTopLayer=()=>{const xa=document.querySelector("[data-back]");if($)V(null);else if(B)Z(!1);else if(q)X(!1);else if(xa)xa.click();else if(j==="settings"&&C)k(null);else if(j!=="month")A("month");else return!1;return!0},()=>{delete F.__closeTopLayer}},[$,B,q,C,j]),w.useEffect(()=>cf(r.theme==="light"&&j!=="month"&&j!=="day"),[j,r.theme]);const ot=la(H)===la(b);return c.jsxs("div",{className:"phone-app",children:[c.jsxs("div",{className:"phone-stage",children:[c.jsxs("div",{className:`month-page ${Q?"roomy":""}`,inert:j!=="month",children:[c.jsxs("header",{children:[c.jsx(jc,{date:pa.date,settings:r,short:Q,children:c.jsxs("div",{className:"sky-bar",children:[c.jsx("div",{className:`view-switch ${ca?"":"second"}`,role:"radiogroup","aria-label":"Show",children:["week","month"].map(F=>c.jsx("button",{type:"button",role:"radio","aria-checked":r.monthView===F,onClick:()=>{U(pa.date),o({monthView:F})},children:F==="week"?"Week":"Month"},F))}),c.jsx("button",{type:"button",onClick:ga,className:`today-button ${y?"here":""}`,children:"Today"}),c.jsx("button",{type:"button",className:"round",onClick:()=>X(!0),"aria-label":"Choose calendars",children:c.jsx(Wa,{name:"calendars",size:20})})]})},E),c.jsxs("div",{className:"month-line",children:[c.jsx("button",{type:"button",onClick:()=>Pa(-1),"aria-label":ca?"Previous week":"Previous month",children:c.jsx(Wa,{name:"back",size:20})}),c.jsxs("button",{type:"button",onClick:()=>Z(!0),className:ua.language,"aria-label":`${fa.months} ${fa.year}, choose a month`,children:[fa.months," ",fa.year]}),c.jsx("button",{type:"button",onClick:()=>Pa(1),"aria-label":ca?"Next week":"Next month",children:c.jsx(Wa,{name:"next",size:20})})]}),na.length>0&&c.jsx("p",{className:"month-spans",children:na.map(F=>{const xa=r[`${F}Settings`],_a=Pi({first:d,last:g},F,xa.language,xa.headerFormat,h);return c.jsxs("span",{className:`${F} ${xa.language}`,children:[_a.months," ",_a.year]},F)})})]}),c.jsxs("main",{className:"track",id:"calendar-export-root","data-export-name":ce(d).slice(0,7),style:{"--rows":aa.length,"--least":`${46+21*na.length}px`},...Rl(Pa),children:[c.jsxs("h2",{className:`export-title ${ua.language}`,children:[fa.months," ",fa.year]}),c.jsx("div",{className:"track-names",children:W7(r.firstDayOfWeek).map(F=>c.jsx("span",{children:w7.english.short[F]},F))}),c.jsxs("div",{className:`track-days ${ca?"week":r.cellShape}`,children:[c.jsx("i",{className:"puck","aria-hidden":!0,style:{transform:`translate(${W*100}%, calc(${ca?0:P*100}% + ${(ca?S[P]:Y)*17}px))`}}),c.jsx("div",{className:i.direction>0?"from-right":"from-left",children:aa.map((F,xa)=>c.jsxs("div",{style:{"--caps":S[xa]},className:`track-week ${ca&&xa!==P?"folded":""}`,inert:ca&&xa!==P,children:[N[xa].map((_a,at)=>c.jsx("span",{className:`opening ${_a.calendar} ${r[`${_a.calendar}Settings`].language} ${_a.column>3?"left":""}`,style:{"--at":_a.column,top:S[xa]===2?at*17:0},children:_a.name},_a.calendar+_a.column)),F.map((_a,at)=>c.jsx(F5,{day:_a,settings:r,others:na,onSelect:$e,chosen:_a===pa,land:Aa[xa*7+at]},ce(_a.date)))]},ce(F[0].date)))},d.getTime())]})]}),c.jsxs("div",{className:"planned",children:[c.jsxs("button",{type:"button",className:"planned-text",onClick:()=>oa(pa.date),children:[Ie.length>0&&c.jsx("i",{style:{background:Ie[0].color}}),c.jsx("span",{children:Ie[0]?.name??"Nothing planned"}),Ie.length>1&&c.jsxs("small",{children:["+",Ie.length-1," more"]})]}),c.jsxs("button",{type:"button",className:"planned-add","aria-label":`Add an event on ${pa.date.toLocaleDateString("en-US",{day:"numeric",month:"long"})}`,onClick:()=>{U(pa.date),V("new")},children:[c.jsx(Wa,{name:"add",size:18}),"Add event"]})]}),!Q&&c.jsx(Z5,{date:pa.date,days:s,calendars:r.enabledCalendars,today:b,onOpen:()=>oa(pa.date),onPick:ea,onAdd:()=>{U(pa.date),V("new")},onEdit:V})]}),j!=="month"&&c.jsxs("div",{className:"phone-page",children:[j==="day"&&c.jsxs("div",{...Rl(F=>ea(ya(H,F))),className:"day-page min-h-full",children:[c.jsx(jc,{date:H,settings:r,children:c.jsxs("div",{className:"sky-bar",children:[c.jsx("button",{type:"button",onClick:ga,className:`today-button ${ot?"here":""}`,children:"Today"}),c.jsx("button",{type:"button",onClick:()=>ea(ya(H,-1)),"aria-label":"Previous day",className:"round",children:c.jsx(Wa,{name:"back"})}),c.jsx("button",{type:"button",onClick:()=>ea(ya(H,1)),"aria-label":"Next day",className:"round",children:c.jsx(Wa,{name:"next"})})]})},E),c.jsx(ef,{date:H,onAddEvent:()=>V("new"),onEditEvent:V})]}),j==="events"&&c.jsx(uf,{today:b,onDay:oa,onAdd:()=>V("new"),onEdit:V,onHolidays:()=>{k("holidays"),A("settings")}}),j==="settings"&&c.jsx(hf,{phone:!0,page:C,onPage:k})]},j==="settings"?`settings-${C}`:j)]}),c.jsx("nav",{className:"tab-bar","aria-label":"Main",children:Object.keys(K7).map(F=>c.jsxs("button",{type:"button","aria-current":j===F?"page":void 0,onClick:()=>{k(null),F==="day"&&j==="month"&&U(pa.date),A(F)},children:[c.jsx("span",{children:c.jsx(Wa,{name:F})}),K7[F]]},F))}),q&&c.jsx("div",{className:"modal-overlay sheet-overlay",onClick:()=>X(!1),children:c.jsxs("div",{className:"sheet",role:"dialog","aria-label":"Choose calendars",onClick:F=>F.stopPropagation(),children:[c.jsxs("div",{className:"picker-head",children:[c.jsx("h3",{children:"Calendars"}),c.jsx("button",{type:"button",className:"round",onClick:()=>X(!1),"aria-label":"Close",children:c.jsx(Wa,{name:"close",size:20})})]}),c.jsx(df,{})]})}),B&&c.jsx(X7,{settings:r,basis:h,span:{first:d,last:g},onPick:p,onClose:()=>Z(!1)}),c.jsx(lf,{isOpen:$!==null,onClose:()=>V(null),selectedDate:H,editEvent:$==="new"?null:$})]})}const Q5=new Set(["new","first-quarter","full","last-quarter"]),W5=(r,o)=>o==="hindi"?r==="shukla"?"शु":"कृ":r==="shukla"?"S":"K",F5=w.memo(function({day:o,settings:i,others:s,onSelect:h,chosen:d,land:g}){const m=i.primaryCalendar,p=i[`${m}Settings`],y=i.userLocation,b=xu(o.date,y),j=Rn(o,[m,...s],i),A=o.events.filter(k=>k.holiday),C=A.length?"var(--holiday)":Nu(Q7(o.dayOfWeek,i.weekdayColors)||p.textColor,i.theme)||void 0;return c.jsxs("button",{onClick:()=>h(o.date),"aria-current":o.isToday?"date":void 0,"aria-label":[o.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),...A.map(k=>k.title),...j.map(k=>k.name)].join(", "),className:`phone-day ${d?"chosen":""} ${o.isToday?"today":""} ${o.isCurrentMonth?"":"other-month"} ${g}`,children:[c.jsx("span",{className:`phone-moon ${Q5.has(b.phase)?"main":""}`,children:c.jsx(Un,{phase:b.phase,angle:b.angle,style:i.moonIconStyle,size:18,south:y.latitude<0})}),c.jsx("span",{className:`phone-main ${p.language}`,style:{color:C},children:zl(o,m,p.language)}),m==="panchang"&&c.jsx("span",{className:"phone-half",children:Bn(o.panchang.tithi.paksha,p.language)}),c.jsx("span",{className:"phone-others",children:s.map(k=>{const H=i[`${k}Settings`],U=Hi(o,k,i);return c.jsxs("span",{className:`phone-other ${k} ${H.language} ${U?"opens":""}`,children:[zl(o,k,H.language),k==="panchang"&&c.jsxs("small",{children:[" ",W5(o.panchang.tithi.paksha,H.language)]})]},k)})}),c.jsxs("span",{className:"phone-dots",children:[j.map(k=>c.jsx("i",{className:k.calendar},k.name)),o.events.slice(0,3).map(k=>c.jsx("i",{style:{background:k.color||"var(--gold-primary)"}},k.id))]})]})}),uc={day:"Day",events:"Events",settings:"Settings"};function $5(){const{settings:r,toggleTheme:o}=me(),i=F7(),[s,h]=w.useState("day"),[d,g]=w.useState(null),[m,p]=w.useState(i),[y,b]=w.useState(null);w.useEffect(()=>cf(r.theme==="light"),[r.theme]);const j=A=>{p(new Date(A)),h("day")};return c.jsxs("div",{className:"h-screen flex flex-col relative z-10",children:[c.jsxs("header",{className:"top-bar no-print",children:[c.jsx("h1",{children:"Celestial Calendar"}),c.jsx("nav",{"aria-label":"Panels",children:Object.keys(uc).map(A=>c.jsxs("button",{type:"button","aria-pressed":s===A,onClick:()=>{g(null),h(s===A&&!(A==="settings"&&d)?null:A)},children:[c.jsx(Wa,{name:A,size:18}),uc[A]]},A))}),c.jsx("button",{type:"button",className:"round",onClick:o,"aria-label":r.theme==="dark"?"Use the light theme":"Use the dark theme",children:c.jsx(Wa,{name:r.theme==="dark"?"light":"dark",size:20})})]}),c.jsxs("main",{className:"flex flex-1 min-h-0",children:[s&&c.jsxs("aside",{className:"side-panel no-print","aria-label":uc[s],children:[s==="day"&&c.jsx(ef,{date:m,onAddEvent:()=>b("new"),onEditEvent:b}),s==="events"&&c.jsx(uf,{today:i,onDay:j,onAdd:()=>b("new"),onEdit:b,onHolidays:()=>{h("settings"),g("holidays")}}),s==="settings"&&c.jsx(hf,{page:d,onPage:g})]}),c.jsxs("div",{className:"flex-1 min-w-0 overflow-y-auto p-5",children:[c.jsx("div",{className:"max-w-6xl mx-auto no-print wide-sky",children:c.jsx(jc,{date:m,settings:r,short:!0})}),c.jsx("div",{className:"max-w-6xl mx-auto",id:"calendar-export-root",children:c.jsx(K3,{onDaySelect:j,selectedDate:m,onCalendars:()=>{h("settings"),g("calendars")}})})]})]}),c.jsx(lf,{isOpen:y!==null,onClose:()=>b(null),selectedDate:m,editEvent:y==="new"?null:y})]})}function I5(){const r="(max-width: 1023px)",[o,i]=w.useState(()=>window.matchMedia(r).matches);return w.useEffect(()=>{const s=window.matchMedia(r),h=d=>i(d.matches);return s.addEventListener("change",h),()=>s.removeEventListener("change",h)},[]),o}function a6(){return I5()?c.jsx(X5,{}):c.jsx($5,{})}function e6(){return c.jsx(u8,{children:c.jsx(o8,{children:c.jsx(a6,{})})})}q0.createRoot(document.getElementById("root")).render(c.jsx(w.StrictMode,{children:c.jsx(e6,{})}));export{of as _,t6 as c,w0 as g};
