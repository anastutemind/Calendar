(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))u(h);new MutationObserver(h=>{for(const d of h)if(d.type==="childList")for(const f of d.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&u(f)}).observe(document,{childList:!0,subtree:!0});function l(h){const d={};return h.integrity&&(d.integrity=h.integrity),h.referrerPolicy&&(d.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?d.credentials="include":h.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function u(h){if(h.ep)return;h.ep=!0;const d=l(h);fetch(h.href,d)}})();var X6=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function I0(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var sc={exports:{}},Yi={};var e7;function a8(){if(e7)return Yi;e7=1;var i=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function l(u,h,d){var f=null;if(d!==void 0&&(f=""+d),h.key!==void 0&&(f=""+h.key),"key"in h){d={};for(var g in h)g!=="key"&&(d[g]=h[g])}else d=h;return h=d.ref,{$$typeof:i,type:u,key:f,ref:h!==void 0?h:null,props:d}}return Yi.Fragment=o,Yi.jsx=l,Yi.jsxs=l,Yi}var t7;function e8(){return t7||(t7=1,sc.exports=a8()),sc.exports}var s=e8(),uc={exports:{}},ma={};var n7;function t8(){if(n7)return ma;n7=1;var i=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),f=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),j=Symbol.for("react.activity"),M=Symbol.iterator;function k(x){return x===null||typeof x!="object"?null:(x=M&&x[M]||x["@@iterator"],typeof x=="function"?x:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G=Object.assign,R={};function A(x,L,Q){this.props=x,this.context=L,this.refs=R,this.updater=Q||D}A.prototype.isReactComponent={},A.prototype.setState=function(x,L){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,L,"setState")},A.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function J(){}J.prototype=A.prototype;function O(x,L,Q){this.props=x,this.context=L,this.refs=R,this.updater=Q||D}var I=O.prototype=new J;I.constructor=O,G(I,A.prototype),I.isPureReactComponent=!0;var B=Array.isArray;function C(){}var X={H:null,A:null,T:null,S:null},$=Object.prototype.hasOwnProperty;function va(x,L,Q){var F=Q.ref;return{$$typeof:i,type:x,key:L,ref:F!==void 0?F:null,props:Q}}function ga(x,L){return va(x.type,L,x.props)}function q(x){return typeof x=="object"&&x!==null&&x.$$typeof===i}function ea(x){var L={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(Q){return L[Q]})}var Ha=/\/+/g;function Sa(x,L){return typeof x=="object"&&x!==null&&x.key!=null?ea(""+x.key):L.toString(36)}function ca(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(C,C):(x.status="pending",x.then(function(L){x.status==="pending"&&(x.status="fulfilled",x.value=L)},function(L){x.status==="pending"&&(x.status="rejected",x.reason=L)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function U(x,L,Q,F,ha){var oa=typeof x;(oa==="undefined"||oa==="boolean")&&(x=null);var Aa=!1;if(x===null)Aa=!0;else switch(oa){case"bigint":case"string":case"number":Aa=!0;break;case"object":switch(x.$$typeof){case i:case o:Aa=!0;break;case b:return Aa=x._init,U(Aa(x._payload),L,Q,F,ha)}}if(Aa)return ha=ha(x),Aa=F===""?"."+Sa(x,0):F,B(ha)?(Q="",Aa!=null&&(Q=Aa.replace(Ha,"$&/")+"/"),U(ha,L,Q,"",function(ce){return ce})):ha!=null&&(q(ha)&&(ha=ga(ha,Q+(ha.key==null||x&&x.key===ha.key?"":(""+ha.key).replace(Ha,"$&/")+"/")+Aa)),L.push(ha)),1;Aa=0;var da=F===""?".":F+":";if(B(x))for(var Da=0;Da<x.length;Da++)F=x[Da],oa=da+Sa(F,Da),Aa+=U(F,L,Q,oa,ha);else if(Da=k(x),typeof Da=="function")for(x=Da.call(x),Da=0;!(F=x.next()).done;)F=F.value,oa=da+Sa(F,Da++),Aa+=U(F,L,Q,oa,ha);else if(oa==="object"){if(typeof x.then=="function")return U(ca(x),L,Q,F,ha);throw L=String(x),Error("Objects are not valid as a React child (found: "+(L==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":L)+"). If you meant to render a collection of children, use an array instead.")}return Aa}function W(x,L,Q){if(x==null)return x;var F=[],ha=0;return U(x,F,"","",function(oa){return L.call(Q,oa,ha++)}),F}function la(x){if(x._status===-1){var L=x._result;L=L(),L.then(function(Q){(x._status===0||x._status===-1)&&(x._status=1,x._result=Q)},function(Q){(x._status===0||x._status===-1)&&(x._status=2,x._result=Q)}),x._status===-1&&(x._status=0,x._result=L)}if(x._status===1)return x._result.default;throw x._result}var ua=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var L=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(L))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)},pa={map:W,forEach:function(x,L,Q){W(x,function(){L.apply(this,arguments)},Q)},count:function(x){var L=0;return W(x,function(){L++}),L},toArray:function(x){return W(x,function(L){return L})||[]},only:function(x){if(!q(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};return ma.Activity=j,ma.Children=pa,ma.Component=A,ma.Fragment=l,ma.Profiler=h,ma.PureComponent=O,ma.StrictMode=u,ma.Suspense=p,ma.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ma.__COMPILER_RUNTIME={__proto__:null,c:function(x){return X.H.useMemoCache(x)}},ma.cache=function(x){return function(){return x.apply(null,arguments)}},ma.cacheSignal=function(){return null},ma.cloneElement=function(x,L,Q){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var F=G({},x.props),ha=x.key;if(L!=null)for(oa in L.key!==void 0&&(ha=""+L.key),L)!$.call(L,oa)||oa==="key"||oa==="__self"||oa==="__source"||oa==="ref"&&L.ref===void 0||(F[oa]=L[oa]);var oa=arguments.length-2;if(oa===1)F.children=Q;else if(1<oa){for(var Aa=Array(oa),da=0;da<oa;da++)Aa[da]=arguments[da+2];F.children=Aa}return va(x.type,ha,F)},ma.createContext=function(x){return x={$$typeof:f,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:d,_context:x},x},ma.createElement=function(x,L,Q){var F,ha={},oa=null;if(L!=null)for(F in L.key!==void 0&&(oa=""+L.key),L)$.call(L,F)&&F!=="key"&&F!=="__self"&&F!=="__source"&&(ha[F]=L[F]);var Aa=arguments.length-2;if(Aa===1)ha.children=Q;else if(1<Aa){for(var da=Array(Aa),Da=0;Da<Aa;Da++)da[Da]=arguments[Da+2];ha.children=da}if(x&&x.defaultProps)for(F in Aa=x.defaultProps,Aa)ha[F]===void 0&&(ha[F]=Aa[F]);return va(x,oa,ha)},ma.createRef=function(){return{current:null}},ma.forwardRef=function(x){return{$$typeof:g,render:x}},ma.isValidElement=q,ma.lazy=function(x){return{$$typeof:b,_payload:{_status:-1,_result:x},_init:la}},ma.memo=function(x,L){return{$$typeof:y,type:x,compare:L===void 0?null:L}},ma.startTransition=function(x){var L=X.T,Q={};X.T=Q;try{var F=x(),ha=X.S;ha!==null&&ha(Q,F),typeof F=="object"&&F!==null&&typeof F.then=="function"&&F.then(C,ua)}catch(oa){ua(oa)}finally{L!==null&&Q.types!==null&&(L.types=Q.types),X.T=L}},ma.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ma.use=function(x){return X.H.use(x)},ma.useActionState=function(x,L,Q){return X.H.useActionState(x,L,Q)},ma.useCallback=function(x,L){return X.H.useCallback(x,L)},ma.useContext=function(x){return X.H.useContext(x)},ma.useDebugValue=function(){},ma.useDeferredValue=function(x,L){return X.H.useDeferredValue(x,L)},ma.useEffect=function(x,L){return X.H.useEffect(x,L)},ma.useEffectEvent=function(x){return X.H.useEffectEvent(x)},ma.useId=function(){return X.H.useId()},ma.useImperativeHandle=function(x,L,Q){return X.H.useImperativeHandle(x,L,Q)},ma.useInsertionEffect=function(x,L){return X.H.useInsertionEffect(x,L)},ma.useLayoutEffect=function(x,L){return X.H.useLayoutEffect(x,L)},ma.useMemo=function(x,L){return X.H.useMemo(x,L)},ma.useOptimistic=function(x,L){return X.H.useOptimistic(x,L)},ma.useReducer=function(x,L,Q){return X.H.useReducer(x,L,Q)},ma.useRef=function(x){return X.H.useRef(x)},ma.useState=function(x){return X.H.useState(x)},ma.useSyncExternalStore=function(x,L,Q){return X.H.useSyncExternalStore(x,L,Q)},ma.useTransition=function(){return X.H.useTransition()},ma.version="19.2.3",ma}var l7;function qc(){return l7||(l7=1,uc.exports=t8()),uc.exports}var w=qc(),oc={exports:{}},Ji={},cc={exports:{}},hc={};var i7;function n8(){return i7||(i7=1,(function(i){function o(U,W){var la=U.length;U.push(W);a:for(;0<la;){var ua=la-1>>>1,pa=U[ua];if(0<h(pa,W))U[ua]=W,U[la]=pa,la=ua;else break a}}function l(U){return U.length===0?null:U[0]}function u(U){if(U.length===0)return null;var W=U[0],la=U.pop();if(la!==W){U[0]=la;a:for(var ua=0,pa=U.length,x=pa>>>1;ua<x;){var L=2*(ua+1)-1,Q=U[L],F=L+1,ha=U[F];if(0>h(Q,la))F<pa&&0>h(ha,Q)?(U[ua]=ha,U[F]=la,ua=F):(U[ua]=Q,U[L]=la,ua=L);else if(F<pa&&0>h(ha,la))U[ua]=ha,U[F]=la,ua=F;else break a}}return W}function h(U,W){var la=U.sortIndex-W.sortIndex;return la!==0?la:U.id-W.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;i.unstable_now=function(){return d.now()}}else{var f=Date,g=f.now();i.unstable_now=function(){return f.now()-g}}var p=[],y=[],b=1,j=null,M=3,k=!1,D=!1,G=!1,R=!1,A=typeof setTimeout=="function"?setTimeout:null,J=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function I(U){for(var W=l(y);W!==null;){if(W.callback===null)u(y);else if(W.startTime<=U)u(y),W.sortIndex=W.expirationTime,o(p,W);else break;W=l(y)}}function B(U){if(G=!1,I(U),!D)if(l(p)!==null)D=!0,C||(C=!0,ea());else{var W=l(y);W!==null&&ca(B,W.startTime-U)}}var C=!1,X=-1,$=5,va=-1;function ga(){return R?!0:!(i.unstable_now()-va<$)}function q(){if(R=!1,C){var U=i.unstable_now();va=U;var W=!0;try{a:{D=!1,G&&(G=!1,J(X),X=-1),k=!0;var la=M;try{e:{for(I(U),j=l(p);j!==null&&!(j.expirationTime>U&&ga());){var ua=j.callback;if(typeof ua=="function"){j.callback=null,M=j.priorityLevel;var pa=ua(j.expirationTime<=U);if(U=i.unstable_now(),typeof pa=="function"){j.callback=pa,I(U),W=!0;break e}j===l(p)&&u(p),I(U)}else u(p);j=l(p)}if(j!==null)W=!0;else{var x=l(y);x!==null&&ca(B,x.startTime-U),W=!1}}break a}finally{j=null,M=la,k=!1}W=void 0}}finally{W?ea():C=!1}}}var ea;if(typeof O=="function")ea=function(){O(q)};else if(typeof MessageChannel<"u"){var Ha=new MessageChannel,Sa=Ha.port2;Ha.port1.onmessage=q,ea=function(){Sa.postMessage(null)}}else ea=function(){A(q,0)};function ca(U,W){X=A(function(){U(i.unstable_now())},W)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(U){U.callback=null},i.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<U?Math.floor(1e3/U):5},i.unstable_getCurrentPriorityLevel=function(){return M},i.unstable_next=function(U){switch(M){case 1:case 2:case 3:var W=3;break;default:W=M}var la=M;M=W;try{return U()}finally{M=la}},i.unstable_requestPaint=function(){R=!0},i.unstable_runWithPriority=function(U,W){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var la=M;M=U;try{return W()}finally{M=la}},i.unstable_scheduleCallback=function(U,W,la){var ua=i.unstable_now();switch(typeof la=="object"&&la!==null?(la=la.delay,la=typeof la=="number"&&0<la?ua+la:ua):la=ua,U){case 1:var pa=-1;break;case 2:pa=250;break;case 5:pa=1073741823;break;case 4:pa=1e4;break;default:pa=5e3}return pa=la+pa,U={id:b++,callback:W,priorityLevel:U,startTime:la,expirationTime:pa,sortIndex:-1},la>ua?(U.sortIndex=la,o(y,U),l(p)===null&&U===l(y)&&(G?(J(X),X=-1):G=!0,ca(B,la-ua))):(U.sortIndex=pa,o(p,U),D||k||(D=!0,C||(C=!0,ea()))),U},i.unstable_shouldYield=ga,i.unstable_wrapCallback=function(U){var W=M;return function(){var la=M;M=W;try{return U.apply(this,arguments)}finally{M=la}}}})(hc)),hc}var r7;function l8(){return r7||(r7=1,cc.exports=n8()),cc.exports}var dc={exports:{}},be={};var s7;function i8(){if(s7)return be;s7=1;var i=qc();function o(p){var y="https://react.dev/errors/"+p;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)y+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+p+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(){}var u={d:{f:l,r:function(){throw Error(o(522))},D:l,C:l,L:l,m:l,X:l,S:l,M:l},p:0,findDOMNode:null},h=Symbol.for("react.portal");function d(p,y,b){var j=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:j==null?null:""+j,children:p,containerInfo:y,implementation:b}}var f=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(p,y){if(p==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return be.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,be.createPortal=function(p,y){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(o(299));return d(p,y,null,b)},be.flushSync=function(p){var y=f.T,b=u.p;try{if(f.T=null,u.p=2,p)return p()}finally{f.T=y,u.p=b,u.d.f()}},be.preconnect=function(p,y){typeof p=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,u.d.C(p,y))},be.prefetchDNS=function(p){typeof p=="string"&&u.d.D(p)},be.preinit=function(p,y){if(typeof p=="string"&&y&&typeof y.as=="string"){var b=y.as,j=g(b,y.crossOrigin),M=typeof y.integrity=="string"?y.integrity:void 0,k=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;b==="style"?u.d.S(p,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:j,integrity:M,fetchPriority:k}):b==="script"&&u.d.X(p,{crossOrigin:j,integrity:M,fetchPriority:k,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},be.preinitModule=function(p,y){if(typeof p=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var b=g(y.as,y.crossOrigin);u.d.M(p,{crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&u.d.M(p)},be.preload=function(p,y){if(typeof p=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var b=y.as,j=g(b,y.crossOrigin);u.d.L(p,b,{crossOrigin:j,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},be.preloadModule=function(p,y){if(typeof p=="string")if(y){var b=g(y.as,y.crossOrigin);u.d.m(p,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else u.d.m(p)},be.requestFormReset=function(p){u.d.r(p)},be.unstable_batchedUpdates=function(p,y){return p(y)},be.useFormState=function(p,y,b){return f.H.useFormState(p,y,b)},be.useFormStatus=function(){return f.H.useHostTransitionStatus()},be.version="19.2.3",be}var u7;function r8(){if(u7)return dc.exports;u7=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(o){console.error(o)}}return i(),dc.exports=i8(),dc.exports}var o7;function s8(){if(o7)return Ji;o7=1;var i=l8(),o=qc(),l=r8();function u(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function d(a){var e=a,t=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;while(a)}return e.tag===3?t:null}function f(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function g(a){if(a.tag===31){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function p(a){if(d(a)!==a)throw Error(u(188))}function y(a){var e=a.alternate;if(!e){if(e=d(a),e===null)throw Error(u(188));return e!==a?null:a}for(var t=a,n=e;;){var r=t.return;if(r===null)break;var c=r.alternate;if(c===null){if(n=r.return,n!==null){t=n;continue}break}if(r.child===c.child){for(c=r.child;c;){if(c===t)return p(r),a;if(c===n)return p(r),e;c=c.sibling}throw Error(u(188))}if(t.return!==n.return)t=r,n=c;else{for(var m=!1,v=r.child;v;){if(v===t){m=!0,t=r,n=c;break}if(v===n){m=!0,n=r,t=c;break}v=v.sibling}if(!m){for(v=c.child;v;){if(v===t){m=!0,t=c,n=r;break}if(v===n){m=!0,n=c,t=r;break}v=v.sibling}if(!m)throw Error(u(189))}}if(t.alternate!==n)throw Error(u(190))}if(t.tag!==3)throw Error(u(188));return t.stateNode.current===t?a:e}function b(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=b(a),e!==null)return e;a=a.sibling}return null}var j=Object.assign,M=Symbol.for("react.element"),k=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),R=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),J=Symbol.for("react.consumer"),O=Symbol.for("react.context"),I=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),C=Symbol.for("react.suspense_list"),X=Symbol.for("react.memo"),$=Symbol.for("react.lazy"),va=Symbol.for("react.activity"),ga=Symbol.for("react.memo_cache_sentinel"),q=Symbol.iterator;function ea(a){return a===null||typeof a!="object"?null:(a=q&&a[q]||a["@@iterator"],typeof a=="function"?a:null)}var Ha=Symbol.for("react.client.reference");function Sa(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===Ha?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case G:return"Fragment";case A:return"Profiler";case R:return"StrictMode";case B:return"Suspense";case C:return"SuspenseList";case va:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case D:return"Portal";case O:return a.displayName||"Context";case J:return(a._context.displayName||"Context")+".Consumer";case I:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case X:return e=a.displayName||null,e!==null?e:Sa(a.type)||"Memo";case $:e=a._payload,a=a._init;try{return Sa(a(e))}catch{}}return null}var ca=Array.isArray,U=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,la={pending:!1,data:null,method:null,action:null},ua=[],pa=-1;function x(a){return{current:a}}function L(a){0>pa||(a.current=ua[pa],ua[pa]=null,pa--)}function Q(a,e){pa++,ua[pa]=a.current,a.current=e}var F=x(null),ha=x(null),oa=x(null),Aa=x(null);function da(a,e){switch(Q(oa,e),Q(ha,a),Q(F,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?x2(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=x2(e),a=N2(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}L(F),Q(F,a)}function Da(){L(F),L(ha),L(oa)}function ce(a){a.memoizedState!==null&&Q(Aa,a);var e=F.current,t=N2(e,a.type);e!==t&&(Q(ha,a),Q(F,t))}function Z(a){ha.current===a&&(L(F),L(ha)),Aa.current===a&&(L(Aa),Gi._currentValue=la)}var fa,ne;function Ba(a){if(fa===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);fa=e&&e[1]||"",ne=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fa+a+ne}var xe=!1;function He(a,e){if(!a||xe)return"";xe=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var Y=function(){throw Error()};if(Object.defineProperty(Y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Y,[])}catch(P){var E=P}Reflect.construct(a,[],Y)}else{try{Y.call()}catch(P){E=P}a.call(Y.prototype)}}else{try{throw Error()}catch(P){E=P}(Y=a())&&typeof Y.catch=="function"&&Y.catch(function(){})}}catch(P){if(P&&E&&typeof P.stack=="string")return[P.stack,E.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=n.DetermineComponentFrameRoot(),m=c[0],v=c[1];if(m&&v){var S=m.split(`
`),z=v.split(`
`);for(r=n=0;n<S.length&&!S[n].includes("DetermineComponentFrameRoot");)n++;for(;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;if(n===S.length||r===z.length)for(n=S.length-1,r=z.length-1;1<=n&&0<=r&&S[n]!==z[r];)r--;for(;1<=n&&0<=r;n--,r--)if(S[n]!==z[r]){if(n!==1||r!==1)do if(n--,r--,0>r||S[n]!==z[r]){var H=`
`+S[n].replace(" at new "," at ");return a.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",a.displayName)),H}while(1<=n&&0<=r);break}}}finally{xe=!1,Error.prepareStackTrace=t}return(t=a?a.displayName||a.name:"")?Ba(t):""}function Le(a,e){switch(a.tag){case 26:case 27:case 5:return Ba(a.type);case 16:return Ba("Lazy");case 13:return a.child!==e&&e!==null?Ba("Suspense Fallback"):Ba("Suspense");case 19:return Ba("SuspenseList");case 0:case 15:return He(a.type,!1);case 11:return He(a.type.render,!1);case 1:return He(a.type,!0);case 31:return Ba("Activity");default:return""}}function gt(a){try{var e="",t=null;do e+=Le(a,t),t=a,a=a.return;while(a);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Ht=Object.prototype.hasOwnProperty,Xl=i.unstable_scheduleCallback,Ql=i.unstable_cancelCallback,ir=i.unstable_shouldYield,_e=i.unstable_requestPaint,$a=i.unstable_now,Mn=i.unstable_getCurrentPriorityLevel,Wl=i.unstable_ImmediatePriority,Wn=i.unstable_UserBlockingPriority,$n=i.unstable_NormalPriority,rr=i.unstable_LowPriority,Fn=i.unstable_IdlePriority,Zs=i.log,V=i.unstable_setDisableYieldValue,ra=null,ba=null;function Fa(a){if(typeof Zs=="function"&&V(a),ba&&typeof ba.setStrictMode=="function")try{ba.setStrictMode(ra,a)}catch{}}var Se=Math.clz32?Math.clz32:Gf,$l=Math.log,Sn=Math.LN2;function Gf(a){return a>>>=0,a===0?32:31-($l(a)/Sn|0)|0}var sr=256,ur=262144,or=4194304;function An(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return a&261888;case 262144:case 524288:case 1048576:case 2097152:return a&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function cr(a,e,t){var n=a.pendingLanes;if(n===0)return 0;var r=0,c=a.suspendedLanes,m=a.pingedLanes;a=a.warmLanes;var v=n&134217727;return v!==0?(n=v&~c,n!==0?r=An(n):(m&=v,m!==0?r=An(m):t||(t=v&~a,t!==0&&(r=An(t))))):(v=n&~c,v!==0?r=An(v):m!==0?r=An(m):t||(t=n&~a,t!==0&&(r=An(t)))),r===0?0:e!==0&&e!==r&&(e&c)===0&&(c=r&-r,t=e&-e,c>=t||c===32&&(t&4194048)!==0)?e:r}function Fl(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function Hf(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ih(){var a=or;return or<<=1,(or&62914560)===0&&(or=4194304),a}function Xs(a){for(var e=[],t=0;31>t;t++)e.push(a);return e}function Il(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function Lf(a,e,t,n,r,c){var m=a.pendingLanes;a.pendingLanes=t,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=t,a.entangledLanes&=t,a.errorRecoveryDisabledLanes&=t,a.shellSuspendCounter=0;var v=a.entanglements,S=a.expirationTimes,z=a.hiddenUpdates;for(t=m&~t;0<t;){var H=31-Se(t),Y=1<<H;v[H]=0,S[H]=-1;var E=z[H];if(E!==null)for(z[H]=null,H=0;H<E.length;H++){var P=E[H];P!==null&&(P.lane&=-536870913)}t&=~Y}n!==0&&rh(a,n,0),c!==0&&r===0&&a.tag!==0&&(a.suspendedLanes|=c&~(m&~e))}function rh(a,e,t){a.pendingLanes|=e,a.suspendedLanes&=~e;var n=31-Se(e);a.entangledLanes|=e,a.entanglements[n]=a.entanglements[n]|1073741824|t&261930}function sh(a,e){var t=a.entangledLanes|=e;for(a=a.entanglements;t;){var n=31-Se(t),r=1<<n;r&e|a[n]&e&&(a[n]|=e),t&=~r}}function uh(a,e){var t=e&-e;return t=(t&42)!==0?1:Qs(t),(t&(a.suspendedLanes|e))!==0?0:t}function Qs(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Ws(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function oh(){var a=W.p;return a!==0?a:(a=window.event,a===void 0?32:X2(a.type))}function ch(a,e){var t=W.p;try{return W.p=a,e()}finally{W.p=t}}var Lt=Math.random().toString(36).slice(2),me="__reactFiber$"+Lt,Ne="__reactProps$"+Lt,In="__reactContainer$"+Lt,$s="__reactEvents$"+Lt,_f="__reactListeners$"+Lt,Yf="__reactHandles$"+Lt,hh="__reactResources$"+Lt,ai="__reactMarker$"+Lt;function Fs(a){delete a[me],delete a[Ne],delete a[$s],delete a[_f],delete a[Yf]}function al(a){var e=a[me];if(e)return e;for(var t=a.parentNode;t;){if(e=t[In]||t[me]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(a=K2(a);a!==null;){if(t=a[me])return t;a=K2(a)}return e}a=t,t=a.parentNode}return null}function el(a){if(a=a[me]||a[In]){var e=a.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return a}return null}function ei(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(u(33))}function tl(a){var e=a[hh];return e||(e=a[hh]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function he(a){a[ai]=!0}var dh=new Set,fh={};function xn(a,e){nl(a,e),nl(a+"Capture",e)}function nl(a,e){for(fh[a]=e,a=0;a<e.length;a++)dh.add(e[a])}var Jf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),mh={},gh={};function qf(a){return Ht.call(gh,a)?!0:Ht.call(mh,a)?!1:Jf.test(a)?gh[a]=!0:(mh[a]=!0,!1)}function hr(a,e,t){if(qf(e))if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+t)}}function dr(a,e,t){if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+t)}}function pt(a,e,t,n){if(n===null)a.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(t);return}a.setAttributeNS(e,t,""+n)}}function Ye(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function ph(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Vf(a,e,t){var n=Object.getOwnPropertyDescriptor(a.constructor.prototype,e);if(!a.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,c=n.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return r.call(this)},set:function(m){t=""+m,c.call(this,m)}}),Object.defineProperty(a,e,{enumerable:n.enumerable}),{getValue:function(){return t},setValue:function(m){t=""+m},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function Is(a){if(!a._valueTracker){var e=ph(a)?"checked":"value";a._valueTracker=Vf(a,e,""+a[e])}}function yh(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var t=e.getValue(),n="";return a&&(n=ph(a)?a.checked?"true":"false":a.value),a=n,a!==t?(e.setValue(a),!0):!1}function fr(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var Zf=/[\n"\\]/g;function Je(a){return a.replace(Zf,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function au(a,e,t,n,r,c,m,v){a.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?a.type=m:a.removeAttribute("type"),e!=null?m==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+Ye(e)):a.value!==""+Ye(e)&&(a.value=""+Ye(e)):m!=="submit"&&m!=="reset"||a.removeAttribute("value"),e!=null?eu(a,m,Ye(e)):t!=null?eu(a,m,Ye(t)):n!=null&&a.removeAttribute("value"),r==null&&c!=null&&(a.defaultChecked=!!c),r!=null&&(a.checked=r&&typeof r!="function"&&typeof r!="symbol"),v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?a.name=""+Ye(v):a.removeAttribute("name")}function vh(a,e,t,n,r,c,m,v){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(a.type=c),e!=null||t!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Is(a);return}t=t!=null?""+Ye(t):"",e=e!=null?""+Ye(e):t,v||e===a.value||(a.value=e),a.defaultValue=e}n=n??r,n=typeof n!="function"&&typeof n!="symbol"&&!!n,a.checked=v?a.checked:!!n,a.defaultChecked=!!n,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(a.name=m),Is(a)}function eu(a,e,t){e==="number"&&fr(a.ownerDocument)===a||a.defaultValue===""+t||(a.defaultValue=""+t)}function ll(a,e,t,n){if(a=a.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<a.length;t++)r=e.hasOwnProperty("$"+a[t].value),a[t].selected!==r&&(a[t].selected=r),r&&n&&(a[t].defaultSelected=!0)}else{for(t=""+Ye(t),e=null,r=0;r<a.length;r++){if(a[r].value===t){a[r].selected=!0,n&&(a[r].defaultSelected=!0);return}e!==null||a[r].disabled||(e=a[r])}e!==null&&(e.selected=!0)}}function bh(a,e,t){if(e!=null&&(e=""+Ye(e),e!==a.value&&(a.value=e),t==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=t!=null?""+Ye(t):""}function jh(a,e,t,n){if(e==null){if(n!=null){if(t!=null)throw Error(u(92));if(ca(n)){if(1<n.length)throw Error(u(93));n=n[0]}t=n}t==null&&(t=""),e=t}t=Ye(e),a.defaultValue=t,n=a.textContent,n===t&&n!==""&&n!==null&&(a.value=n),Is(a)}function il(a,e){if(e){var t=a.firstChild;if(t&&t===a.lastChild&&t.nodeType===3){t.nodeValue=e;return}}a.textContent=e}var Xf=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Mh(a,e,t){var n=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?n?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":n?a.setProperty(e,t):typeof t!="number"||t===0||Xf.has(e)?e==="float"?a.cssFloat=t:a[e]=(""+t).trim():a[e]=t+"px"}function Sh(a,e,t){if(e!=null&&typeof e!="object")throw Error(u(62));if(a=a.style,t!=null){for(var n in t)!t.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?a.setProperty(n,""):n==="float"?a.cssFloat="":a[n]="");for(var r in e)n=e[r],e.hasOwnProperty(r)&&t[r]!==n&&Mh(a,r,n)}else for(var c in e)e.hasOwnProperty(c)&&Mh(a,c,e[c])}function tu(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qf=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Wf=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function mr(a){return Wf.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}function yt(){}var nu=null;function lu(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var rl=null,sl=null;function Ah(a){var e=el(a);if(e&&(a=e.stateNode)){var t=a[Ne]||null;a:switch(a=e.stateNode,e.type){case"input":if(au(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=a;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Je(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var n=t[e];if(n!==a&&n.form===a.form){var r=n[Ne]||null;if(!r)throw Error(u(90));au(n,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(e=0;e<t.length;e++)n=t[e],n.form===a.form&&yh(n)}break a;case"textarea":bh(a,t.value,t.defaultValue);break a;case"select":e=t.value,e!=null&&ll(a,!!t.multiple,e,!1)}}}var iu=!1;function xh(a,e,t){if(iu)return a(e,t);iu=!0;try{var n=a(e);return n}finally{if(iu=!1,(rl!==null||sl!==null)&&(es(),rl&&(e=rl,a=sl,sl=rl=null,Ah(e),a)))for(e=0;e<a.length;e++)Ah(a[e])}}function ti(a,e){var t=a.stateNode;if(t===null)return null;var n=t[Ne]||null;if(n===null)return null;t=n[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(a=a.type,n=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!n;break a;default:a=!1}if(a)return null;if(t&&typeof t!="function")throw Error(u(231,e,typeof t));return t}var vt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ru=!1;if(vt)try{var ni={};Object.defineProperty(ni,"passive",{get:function(){ru=!0}}),window.addEventListener("test",ni,ni),window.removeEventListener("test",ni,ni)}catch{ru=!1}var _t=null,su=null,gr=null;function Nh(){if(gr)return gr;var a,e=su,t=e.length,n,r="value"in _t?_t.value:_t.textContent,c=r.length;for(a=0;a<t&&e[a]===r[a];a++);var m=t-a;for(n=1;n<=m&&e[t-n]===r[c-n];n++);return gr=r.slice(a,1<n?1-n:void 0)}function pr(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function yr(){return!0}function kh(){return!1}function ke(a){function e(t,n,r,c,m){this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var v in a)a.hasOwnProperty(v)&&(t=a[v],this[v]=t?t(c):c[v]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?yr:kh,this.isPropagationStopped=kh,this}return j(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=yr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=yr)},persist:function(){},isPersistent:yr}),e}var Nn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vr=ke(Nn),li=j({},Nn,{view:0,detail:0}),$f=ke(li),uu,ou,ii,br=j({},li,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hu,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==ii&&(ii&&a.type==="mousemove"?(uu=a.screenX-ii.screenX,ou=a.screenY-ii.screenY):ou=uu=0,ii=a),uu)},movementY:function(a){return"movementY"in a?a.movementY:ou}}),Th=ke(br),Ff=j({},br,{dataTransfer:0}),If=ke(Ff),am=j({},li,{relatedTarget:0}),cu=ke(am),em=j({},Nn,{animationName:0,elapsedTime:0,pseudoElement:0}),tm=ke(em),nm=j({},Nn,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),lm=ke(nm),im=j({},Nn,{data:0}),Ch=ke(im),rm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},um={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function om(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=um[a])?!!e[a]:!1}function hu(){return om}var cm=j({},li,{key:function(a){if(a.key){var e=rm[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=pr(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?sm[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hu,charCode:function(a){return a.type==="keypress"?pr(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?pr(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),hm=ke(cm),dm=j({},br,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Dh=ke(dm),fm=j({},li,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hu}),mm=ke(fm),gm=j({},Nn,{propertyName:0,elapsedTime:0,pseudoElement:0}),pm=ke(gm),ym=j({},br,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),vm=ke(ym),bm=j({},Nn,{newState:0,oldState:0}),jm=ke(bm),Mm=[9,13,27,32],du=vt&&"CompositionEvent"in window,ri=null;vt&&"documentMode"in document&&(ri=document.documentMode);var Sm=vt&&"TextEvent"in window&&!ri,Bh=vt&&(!du||ri&&8<ri&&11>=ri),wh=" ",Kh=!1;function zh(a,e){switch(a){case"keyup":return Mm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Eh(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var ul=!1;function Am(a,e){switch(a){case"compositionend":return Eh(e);case"keypress":return e.which!==32?null:(Kh=!0,wh);case"textInput":return a=e.data,a===wh&&Kh?null:a;default:return null}}function xm(a,e){if(ul)return a==="compositionend"||!du&&zh(a,e)?(a=Nh(),gr=su=_t=null,ul=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Bh&&e.locale!=="ko"?null:e.data;default:return null}}var Nm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rh(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!Nm[a.type]:e==="textarea"}function Uh(a,e,t,n){rl?sl?sl.push(n):sl=[n]:rl=n,e=us(e,"onChange"),0<e.length&&(t=new vr("onChange","change",null,t,n),a.push({event:t,listeners:e}))}var si=null,ui=null;function km(a){v2(a,0)}function jr(a){var e=ei(a);if(yh(e))return a}function Ph(a,e){if(a==="change")return e}var Oh=!1;if(vt){var fu;if(vt){var mu="oninput"in document;if(!mu){var Gh=document.createElement("div");Gh.setAttribute("oninput","return;"),mu=typeof Gh.oninput=="function"}fu=mu}else fu=!1;Oh=fu&&(!document.documentMode||9<document.documentMode)}function Hh(){si&&(si.detachEvent("onpropertychange",Lh),ui=si=null)}function Lh(a){if(a.propertyName==="value"&&jr(ui)){var e=[];Uh(e,ui,a,lu(a)),xh(km,e)}}function Tm(a,e,t){a==="focusin"?(Hh(),si=e,ui=t,si.attachEvent("onpropertychange",Lh)):a==="focusout"&&Hh()}function Cm(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return jr(ui)}function Dm(a,e){if(a==="click")return jr(e)}function Bm(a,e){if(a==="input"||a==="change")return jr(e)}function wm(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var Ke=typeof Object.is=="function"?Object.is:wm;function oi(a,e){if(Ke(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var t=Object.keys(a),n=Object.keys(e);if(t.length!==n.length)return!1;for(n=0;n<t.length;n++){var r=t[n];if(!Ht.call(e,r)||!Ke(a[r],e[r]))return!1}return!0}function _h(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function Yh(a,e){var t=_h(a);a=0;for(var n;t;){if(t.nodeType===3){if(n=a+t.textContent.length,a<=e&&n>=e)return{node:t,offset:e-a};a=n}a:{for(;t;){if(t.nextSibling){t=t.nextSibling;break a}t=t.parentNode}t=void 0}t=_h(t)}}function Jh(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?Jh(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function qh(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=fr(a.document);e instanceof a.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)a=e.contentWindow;else break;e=fr(a.document)}return e}function gu(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var Km=vt&&"documentMode"in document&&11>=document.documentMode,ol=null,pu=null,ci=null,yu=!1;function Vh(a,e,t){var n=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;yu||ol==null||ol!==fr(n)||(n=ol,"selectionStart"in n&&gu(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),ci&&oi(ci,n)||(ci=n,n=us(pu,"onSelect"),0<n.length&&(e=new vr("onSelect","select",null,e,t),a.push({event:e,listeners:n}),e.target=ol)))}function kn(a,e){var t={};return t[a.toLowerCase()]=e.toLowerCase(),t["Webkit"+a]="webkit"+e,t["Moz"+a]="moz"+e,t}var cl={animationend:kn("Animation","AnimationEnd"),animationiteration:kn("Animation","AnimationIteration"),animationstart:kn("Animation","AnimationStart"),transitionrun:kn("Transition","TransitionRun"),transitionstart:kn("Transition","TransitionStart"),transitioncancel:kn("Transition","TransitionCancel"),transitionend:kn("Transition","TransitionEnd")},vu={},Zh={};vt&&(Zh=document.createElement("div").style,"AnimationEvent"in window||(delete cl.animationend.animation,delete cl.animationiteration.animation,delete cl.animationstart.animation),"TransitionEvent"in window||delete cl.transitionend.transition);function Tn(a){if(vu[a])return vu[a];if(!cl[a])return a;var e=cl[a],t;for(t in e)if(e.hasOwnProperty(t)&&t in Zh)return vu[a]=e[t];return a}var Xh=Tn("animationend"),Qh=Tn("animationiteration"),Wh=Tn("animationstart"),zm=Tn("transitionrun"),Em=Tn("transitionstart"),Rm=Tn("transitioncancel"),$h=Tn("transitionend"),Fh=new Map,bu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");bu.push("scrollEnd");function nt(a,e){Fh.set(a,e),xn(e,[a])}var Mr=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},qe=[],hl=0,ju=0;function Sr(){for(var a=hl,e=ju=hl=0;e<a;){var t=qe[e];qe[e++]=null;var n=qe[e];qe[e++]=null;var r=qe[e];qe[e++]=null;var c=qe[e];if(qe[e++]=null,n!==null&&r!==null){var m=n.pending;m===null?r.next=r:(r.next=m.next,m.next=r),n.pending=r}c!==0&&Ih(t,r,c)}}function Ar(a,e,t,n){qe[hl++]=a,qe[hl++]=e,qe[hl++]=t,qe[hl++]=n,ju|=n,a.lanes|=n,a=a.alternate,a!==null&&(a.lanes|=n)}function Mu(a,e,t,n){return Ar(a,e,t,n),xr(a)}function Cn(a,e){return Ar(a,null,null,e),xr(a)}function Ih(a,e,t){a.lanes|=t;var n=a.alternate;n!==null&&(n.lanes|=t);for(var r=!1,c=a.return;c!==null;)c.childLanes|=t,n=c.alternate,n!==null&&(n.childLanes|=t),c.tag===22&&(a=c.stateNode,a===null||a._visibility&1||(r=!0)),a=c,c=c.return;return a.tag===3?(c=a.stateNode,r&&e!==null&&(r=31-Se(t),a=c.hiddenUpdates,n=a[r],n===null?a[r]=[e]:n.push(e),e.lane=t|536870912),c):null}function xr(a){if(50<Ki)throw Ki=0,wo=null,Error(u(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var dl={};function Um(a,e,t,n){this.tag=a,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ze(a,e,t,n){return new Um(a,e,t,n)}function Su(a){return a=a.prototype,!(!a||!a.isReactComponent)}function bt(a,e){var t=a.alternate;return t===null?(t=ze(a.tag,e,a.key,a.mode),t.elementType=a.elementType,t.type=a.type,t.stateNode=a.stateNode,t.alternate=a,a.alternate=t):(t.pendingProps=e,t.type=a.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=a.flags&65011712,t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=a.sibling,t.index=a.index,t.ref=a.ref,t.refCleanup=a.refCleanup,t}function ad(a,e){a.flags&=65011714;var t=a.alternate;return t===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,a.type=t.type,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function Nr(a,e,t,n,r,c){var m=0;if(n=a,typeof a=="function")Su(a)&&(m=1);else if(typeof a=="string")m=L0(a,t,F.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case va:return a=ze(31,t,e,r),a.elementType=va,a.lanes=c,a;case G:return Dn(t.children,r,c,e);case R:m=8,r|=24;break;case A:return a=ze(12,t,e,r|2),a.elementType=A,a.lanes=c,a;case B:return a=ze(13,t,e,r),a.elementType=B,a.lanes=c,a;case C:return a=ze(19,t,e,r),a.elementType=C,a.lanes=c,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case O:m=10;break a;case J:m=9;break a;case I:m=11;break a;case X:m=14;break a;case $:m=16,n=null;break a}m=29,t=Error(u(130,a===null?"null":typeof a,"")),n=null}return e=ze(m,t,e,r),e.elementType=a,e.type=n,e.lanes=c,e}function Dn(a,e,t,n){return a=ze(7,a,n,e),a.lanes=t,a}function Au(a,e,t){return a=ze(6,a,null,e),a.lanes=t,a}function ed(a){var e=ze(18,null,null,0);return e.stateNode=a,e}function xu(a,e,t){return e=ze(4,a.children!==null?a.children:[],a.key,e),e.lanes=t,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var td=new WeakMap;function Ve(a,e){if(typeof a=="object"&&a!==null){var t=td.get(a);return t!==void 0?t:(e={value:a,source:e,stack:gt(e)},td.set(a,e),e)}return{value:a,source:e,stack:gt(e)}}var fl=[],ml=0,kr=null,hi=0,Ze=[],Xe=0,Yt=null,ut=1,ot="";function jt(a,e){fl[ml++]=hi,fl[ml++]=kr,kr=a,hi=e}function nd(a,e,t){Ze[Xe++]=ut,Ze[Xe++]=ot,Ze[Xe++]=Yt,Yt=a;var n=ut;a=ot;var r=32-Se(n)-1;n&=~(1<<r),t+=1;var c=32-Se(e)+r;if(30<c){var m=r-r%5;c=(n&(1<<m)-1).toString(32),n>>=m,r-=m,ut=1<<32-Se(e)+r|t<<r|n,ot=c+a}else ut=1<<c|t<<r|n,ot=a}function Nu(a){a.return!==null&&(jt(a,1),nd(a,1,0))}function ku(a){for(;a===kr;)kr=fl[--ml],fl[ml]=null,hi=fl[--ml],fl[ml]=null;for(;a===Yt;)Yt=Ze[--Xe],Ze[Xe]=null,ot=Ze[--Xe],Ze[Xe]=null,ut=Ze[--Xe],Ze[Xe]=null}function ld(a,e){Ze[Xe++]=ut,Ze[Xe++]=ot,Ze[Xe++]=Yt,ut=e.id,ot=e.overflow,Yt=a}var ge=null,Ja=null,Ca=!1,Jt=null,Qe=!1,Tu=Error(u(519));function qt(a){var e=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw di(Ve(e,a)),Tu}function id(a){var e=a.stateNode,t=a.type,n=a.memoizedProps;switch(e[me]=a,e[Ne]=n,t){case"dialog":Na("cancel",e),Na("close",e);break;case"iframe":case"object":case"embed":Na("load",e);break;case"video":case"audio":for(t=0;t<Ei.length;t++)Na(Ei[t],e);break;case"source":Na("error",e);break;case"img":case"image":case"link":Na("error",e),Na("load",e);break;case"details":Na("toggle",e);break;case"input":Na("invalid",e),vh(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Na("invalid",e);break;case"textarea":Na("invalid",e),jh(e,n.value,n.defaultValue,n.children)}t=n.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||n.suppressHydrationWarning===!0||S2(e.textContent,t)?(n.popover!=null&&(Na("beforetoggle",e),Na("toggle",e)),n.onScroll!=null&&Na("scroll",e),n.onScrollEnd!=null&&Na("scrollend",e),n.onClick!=null&&(e.onclick=yt),e=!0):e=!1,e||qt(a,!0)}function rd(a){for(ge=a.return;ge;)switch(ge.tag){case 5:case 31:case 13:Qe=!1;return;case 27:case 3:Qe=!0;return;default:ge=ge.return}}function gl(a){if(a!==ge)return!1;if(!Ca)return rd(a),Ca=!0,!1;var e=a.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=a.type,t=!(t!=="form"&&t!=="button")||Vo(a.type,a.memoizedProps)),t=!t),t&&Ja&&qt(a),rd(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(317));Ja=w2(a)}else if(e===31){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(317));Ja=w2(a)}else e===27?(e=Ja,rn(a.type)?(a=$o,$o=null,Ja=a):Ja=e):Ja=ge?$e(a.stateNode.nextSibling):null;return!0}function Bn(){Ja=ge=null,Ca=!1}function Cu(){var a=Jt;return a!==null&&(Be===null?Be=a:Be.push.apply(Be,a),Jt=null),a}function di(a){Jt===null?Jt=[a]:Jt.push(a)}var Du=x(null),wn=null,Mt=null;function Vt(a,e,t){Q(Du,e._currentValue),e._currentValue=t}function St(a){a._currentValue=Du.current,L(Du)}function Bu(a,e,t){for(;a!==null;){var n=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),a===t)break;a=a.return}}function wu(a,e,t,n){var r=a.child;for(r!==null&&(r.return=a);r!==null;){var c=r.dependencies;if(c!==null){var m=r.child;c=c.firstContext;a:for(;c!==null;){var v=c;c=r;for(var S=0;S<e.length;S++)if(v.context===e[S]){c.lanes|=t,v=c.alternate,v!==null&&(v.lanes|=t),Bu(c.return,t,a),n||(m=null);break a}c=v.next}}else if(r.tag===18){if(m=r.return,m===null)throw Error(u(341));m.lanes|=t,c=m.alternate,c!==null&&(c.lanes|=t),Bu(m,t,a),m=null}else m=r.child;if(m!==null)m.return=r;else for(m=r;m!==null;){if(m===a){m=null;break}if(r=m.sibling,r!==null){r.return=m.return,m=r;break}m=m.return}r=m}}function pl(a,e,t,n){a=null;for(var r=e,c=!1;r!==null;){if(!c){if((r.flags&524288)!==0)c=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var m=r.alternate;if(m===null)throw Error(u(387));if(m=m.memoizedProps,m!==null){var v=r.type;Ke(r.pendingProps.value,m.value)||(a!==null?a.push(v):a=[v])}}else if(r===Aa.current){if(m=r.alternate,m===null)throw Error(u(387));m.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(a!==null?a.push(Gi):a=[Gi])}r=r.return}a!==null&&wu(e,a,t,n),e.flags|=262144}function Tr(a){for(a=a.firstContext;a!==null;){if(!Ke(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function Kn(a){wn=a,Mt=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function pe(a){return sd(wn,a)}function Cr(a,e){return wn===null&&Kn(a),sd(a,e)}function sd(a,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},Mt===null){if(a===null)throw Error(u(308));Mt=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else Mt=Mt.next=e;return t}var Pm=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(t,n){a.push(n)}};this.abort=function(){e.aborted=!0,a.forEach(function(t){return t()})}},Om=i.unstable_scheduleCallback,Gm=i.unstable_NormalPriority,le={$$typeof:O,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ku(){return{controller:new Pm,data:new Map,refCount:0}}function fi(a){a.refCount--,a.refCount===0&&Om(Gm,function(){a.controller.abort()})}var mi=null,zu=0,yl=0,vl=null;function Hm(a,e){if(mi===null){var t=mi=[];zu=0,yl=Po(),vl={status:"pending",value:void 0,then:function(n){t.push(n)}}}return zu++,e.then(ud,ud),e}function ud(){if(--zu===0&&mi!==null){vl!==null&&(vl.status="fulfilled");var a=mi;mi=null,yl=0,vl=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function Lm(a,e){var t=[],n={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return a.then(function(){n.status="fulfilled",n.value=e;for(var r=0;r<t.length;r++)(0,t[r])(e)},function(r){for(n.status="rejected",n.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),n}var od=U.S;U.S=function(a,e){V1=$a(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Hm(a,e),od!==null&&od(a,e)};var zn=x(null);function Eu(){var a=zn.current;return a!==null?a:La.pooledCache}function Dr(a,e){e===null?Q(zn,zn.current):Q(zn,e.pool)}function cd(){var a=Eu();return a===null?null:{parent:le._currentValue,pool:a}}var bl=Error(u(460)),Ru=Error(u(474)),Br=Error(u(542)),wr={then:function(){}};function hd(a){return a=a.status,a==="fulfilled"||a==="rejected"}function dd(a,e,t){switch(t=a[t],t===void 0?a.push(e):t!==e&&(e.then(yt,yt),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,md(a),a;default:if(typeof e.status=="string")e.then(yt,yt);else{if(a=La,a!==null&&100<a.shellSuspendCounter)throw Error(u(482));a=e,a.status="pending",a.then(function(n){if(e.status==="pending"){var r=e;r.status="fulfilled",r.value=n}},function(n){if(e.status==="pending"){var r=e;r.status="rejected",r.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,md(a),a}throw Rn=e,bl}}function En(a){try{var e=a._init;return e(a._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Rn=t,bl):t}}var Rn=null;function fd(){if(Rn===null)throw Error(u(459));var a=Rn;return Rn=null,a}function md(a){if(a===bl||a===Br)throw Error(u(483))}var jl=null,gi=0;function Kr(a){var e=gi;return gi+=1,jl===null&&(jl=[]),dd(jl,a,e)}function pi(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function zr(a,e){throw e.$$typeof===M?Error(u(525)):(a=Object.prototype.toString.call(e),Error(u(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function gd(a){function e(T,N){if(a){var K=T.deletions;K===null?(T.deletions=[N],T.flags|=16):K.push(N)}}function t(T,N){if(!a)return null;for(;N!==null;)e(T,N),N=N.sibling;return null}function n(T){for(var N=new Map;T!==null;)T.key!==null?N.set(T.key,T):N.set(T.index,T),T=T.sibling;return N}function r(T,N){return T=bt(T,N),T.index=0,T.sibling=null,T}function c(T,N,K){return T.index=K,a?(K=T.alternate,K!==null?(K=K.index,K<N?(T.flags|=67108866,N):K):(T.flags|=67108866,N)):(T.flags|=1048576,N)}function m(T){return a&&T.alternate===null&&(T.flags|=67108866),T}function v(T,N,K,_){return N===null||N.tag!==6?(N=Au(K,T.mode,_),N.return=T,N):(N=r(N,K),N.return=T,N)}function S(T,N,K,_){var ia=K.type;return ia===G?H(T,N,K.props.children,_,K.key):N!==null&&(N.elementType===ia||typeof ia=="object"&&ia!==null&&ia.$$typeof===$&&En(ia)===N.type)?(N=r(N,K.props),pi(N,K),N.return=T,N):(N=Nr(K.type,K.key,K.props,null,T.mode,_),pi(N,K),N.return=T,N)}function z(T,N,K,_){return N===null||N.tag!==4||N.stateNode.containerInfo!==K.containerInfo||N.stateNode.implementation!==K.implementation?(N=xu(K,T.mode,_),N.return=T,N):(N=r(N,K.children||[]),N.return=T,N)}function H(T,N,K,_,ia){return N===null||N.tag!==7?(N=Dn(K,T.mode,_,ia),N.return=T,N):(N=r(N,K),N.return=T,N)}function Y(T,N,K){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return N=Au(""+N,T.mode,K),N.return=T,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case k:return K=Nr(N.type,N.key,N.props,null,T.mode,K),pi(K,N),K.return=T,K;case D:return N=xu(N,T.mode,K),N.return=T,N;case $:return N=En(N),Y(T,N,K)}if(ca(N)||ea(N))return N=Dn(N,T.mode,K,null),N.return=T,N;if(typeof N.then=="function")return Y(T,Kr(N),K);if(N.$$typeof===O)return Y(T,Cr(T,N),K);zr(T,N)}return null}function E(T,N,K,_){var ia=N!==null?N.key:null;if(typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint")return ia!==null?null:v(T,N,""+K,_);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case k:return K.key===ia?S(T,N,K,_):null;case D:return K.key===ia?z(T,N,K,_):null;case $:return K=En(K),E(T,N,K,_)}if(ca(K)||ea(K))return ia!==null?null:H(T,N,K,_,null);if(typeof K.then=="function")return E(T,N,Kr(K),_);if(K.$$typeof===O)return E(T,N,Cr(T,K),_);zr(T,K)}return null}function P(T,N,K,_,ia){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return T=T.get(K)||null,v(N,T,""+_,ia);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case k:return T=T.get(_.key===null?K:_.key)||null,S(N,T,_,ia);case D:return T=T.get(_.key===null?K:_.key)||null,z(N,T,_,ia);case $:return _=En(_),P(T,N,K,_,ia)}if(ca(_)||ea(_))return T=T.get(K)||null,H(N,T,_,ia,null);if(typeof _.then=="function")return P(T,N,K,Kr(_),ia);if(_.$$typeof===O)return P(T,N,K,Cr(N,_),ia);zr(N,_)}return null}function aa(T,N,K,_){for(var ia=null,wa=null,na=N,ja=N=0,Ta=null;na!==null&&ja<K.length;ja++){na.index>ja?(Ta=na,na=null):Ta=na.sibling;var Ka=E(T,na,K[ja],_);if(Ka===null){na===null&&(na=Ta);break}a&&na&&Ka.alternate===null&&e(T,na),N=c(Ka,N,ja),wa===null?ia=Ka:wa.sibling=Ka,wa=Ka,na=Ta}if(ja===K.length)return t(T,na),Ca&&jt(T,ja),ia;if(na===null){for(;ja<K.length;ja++)na=Y(T,K[ja],_),na!==null&&(N=c(na,N,ja),wa===null?ia=na:wa.sibling=na,wa=na);return Ca&&jt(T,ja),ia}for(na=n(na);ja<K.length;ja++)Ta=P(na,T,ja,K[ja],_),Ta!==null&&(a&&Ta.alternate!==null&&na.delete(Ta.key===null?ja:Ta.key),N=c(Ta,N,ja),wa===null?ia=Ta:wa.sibling=Ta,wa=Ta);return a&&na.forEach(function(hn){return e(T,hn)}),Ca&&jt(T,ja),ia}function sa(T,N,K,_){if(K==null)throw Error(u(151));for(var ia=null,wa=null,na=N,ja=N=0,Ta=null,Ka=K.next();na!==null&&!Ka.done;ja++,Ka=K.next()){na.index>ja?(Ta=na,na=null):Ta=na.sibling;var hn=E(T,na,Ka.value,_);if(hn===null){na===null&&(na=Ta);break}a&&na&&hn.alternate===null&&e(T,na),N=c(hn,N,ja),wa===null?ia=hn:wa.sibling=hn,wa=hn,na=Ta}if(Ka.done)return t(T,na),Ca&&jt(T,ja),ia;if(na===null){for(;!Ka.done;ja++,Ka=K.next())Ka=Y(T,Ka.value,_),Ka!==null&&(N=c(Ka,N,ja),wa===null?ia=Ka:wa.sibling=Ka,wa=Ka);return Ca&&jt(T,ja),ia}for(na=n(na);!Ka.done;ja++,Ka=K.next())Ka=P(na,T,ja,Ka.value,_),Ka!==null&&(a&&Ka.alternate!==null&&na.delete(Ka.key===null?ja:Ka.key),N=c(Ka,N,ja),wa===null?ia=Ka:wa.sibling=Ka,wa=Ka);return a&&na.forEach(function(F0){return e(T,F0)}),Ca&&jt(T,ja),ia}function Ga(T,N,K,_){if(typeof K=="object"&&K!==null&&K.type===G&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case k:a:{for(var ia=K.key;N!==null;){if(N.key===ia){if(ia=K.type,ia===G){if(N.tag===7){t(T,N.sibling),_=r(N,K.props.children),_.return=T,T=_;break a}}else if(N.elementType===ia||typeof ia=="object"&&ia!==null&&ia.$$typeof===$&&En(ia)===N.type){t(T,N.sibling),_=r(N,K.props),pi(_,K),_.return=T,T=_;break a}t(T,N);break}else e(T,N);N=N.sibling}K.type===G?(_=Dn(K.props.children,T.mode,_,K.key),_.return=T,T=_):(_=Nr(K.type,K.key,K.props,null,T.mode,_),pi(_,K),_.return=T,T=_)}return m(T);case D:a:{for(ia=K.key;N!==null;){if(N.key===ia)if(N.tag===4&&N.stateNode.containerInfo===K.containerInfo&&N.stateNode.implementation===K.implementation){t(T,N.sibling),_=r(N,K.children||[]),_.return=T,T=_;break a}else{t(T,N);break}else e(T,N);N=N.sibling}_=xu(K,T.mode,_),_.return=T,T=_}return m(T);case $:return K=En(K),Ga(T,N,K,_)}if(ca(K))return aa(T,N,K,_);if(ea(K)){if(ia=ea(K),typeof ia!="function")throw Error(u(150));return K=ia.call(K),sa(T,N,K,_)}if(typeof K.then=="function")return Ga(T,N,Kr(K),_);if(K.$$typeof===O)return Ga(T,N,Cr(T,K),_);zr(T,K)}return typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint"?(K=""+K,N!==null&&N.tag===6?(t(T,N.sibling),_=r(N,K),_.return=T,T=_):(t(T,N),_=Au(K,T.mode,_),_.return=T,T=_),m(T)):t(T,N)}return function(T,N,K,_){try{gi=0;var ia=Ga(T,N,K,_);return jl=null,ia}catch(na){if(na===bl||na===Br)throw na;var wa=ze(29,na,null,T.mode);return wa.lanes=_,wa.return=T,wa}}}var Un=gd(!0),pd=gd(!1),Zt=!1;function Uu(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Pu(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function Xt(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function Qt(a,e,t){var n=a.updateQueue;if(n===null)return null;if(n=n.shared,(za&2)!==0){var r=n.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),n.pending=e,e=xr(a),Ih(a,null,t),e}return Ar(a,n,e,t),xr(a)}function yi(a,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var n=e.lanes;n&=a.pendingLanes,t|=n,e.lanes=t,sh(a,t)}}function Ou(a,e){var t=a.updateQueue,n=a.alternate;if(n!==null&&(n=n.updateQueue,t===n)){var r=null,c=null;if(t=t.firstBaseUpdate,t!==null){do{var m={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};c===null?r=c=m:c=c.next=m,t=t.next}while(t!==null);c===null?r=c=e:c=c.next=e}else r=c=e;t={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:c,shared:n.shared,callbacks:n.callbacks},a.updateQueue=t;return}a=t.lastBaseUpdate,a===null?t.firstBaseUpdate=e:a.next=e,t.lastBaseUpdate=e}var Gu=!1;function vi(){if(Gu){var a=vl;if(a!==null)throw a}}function bi(a,e,t,n){Gu=!1;var r=a.updateQueue;Zt=!1;var c=r.firstBaseUpdate,m=r.lastBaseUpdate,v=r.shared.pending;if(v!==null){r.shared.pending=null;var S=v,z=S.next;S.next=null,m===null?c=z:m.next=z,m=S;var H=a.alternate;H!==null&&(H=H.updateQueue,v=H.lastBaseUpdate,v!==m&&(v===null?H.firstBaseUpdate=z:v.next=z,H.lastBaseUpdate=S))}if(c!==null){var Y=r.baseState;m=0,H=z=S=null,v=c;do{var E=v.lane&-536870913,P=E!==v.lane;if(P?(ka&E)===E:(n&E)===E){E!==0&&E===yl&&(Gu=!0),H!==null&&(H=H.next={lane:0,tag:v.tag,payload:v.payload,callback:null,next:null});a:{var aa=a,sa=v;E=e;var Ga=t;switch(sa.tag){case 1:if(aa=sa.payload,typeof aa=="function"){Y=aa.call(Ga,Y,E);break a}Y=aa;break a;case 3:aa.flags=aa.flags&-65537|128;case 0:if(aa=sa.payload,E=typeof aa=="function"?aa.call(Ga,Y,E):aa,E==null)break a;Y=j({},Y,E);break a;case 2:Zt=!0}}E=v.callback,E!==null&&(a.flags|=64,P&&(a.flags|=8192),P=r.callbacks,P===null?r.callbacks=[E]:P.push(E))}else P={lane:E,tag:v.tag,payload:v.payload,callback:v.callback,next:null},H===null?(z=H=P,S=Y):H=H.next=P,m|=E;if(v=v.next,v===null){if(v=r.shared.pending,v===null)break;P=v,v=P.next,P.next=null,r.lastBaseUpdate=P,r.shared.pending=null}}while(!0);H===null&&(S=Y),r.baseState=S,r.firstBaseUpdate=z,r.lastBaseUpdate=H,c===null&&(r.shared.lanes=0),an|=m,a.lanes=m,a.memoizedState=Y}}function yd(a,e){if(typeof a!="function")throw Error(u(191,a));a.call(e)}function vd(a,e){var t=a.callbacks;if(t!==null)for(a.callbacks=null,a=0;a<t.length;a++)yd(t[a],e)}var Ml=x(null),Er=x(0);function bd(a,e){a=wt,Q(Er,a),Q(Ml,e),wt=a|e.baseLanes}function Hu(){Q(Er,wt),Q(Ml,Ml.current)}function Lu(){wt=Er.current,L(Ml),L(Er)}var Ee=x(null),We=null;function Wt(a){var e=a.alternate;Q(Ia,Ia.current&1),Q(Ee,a),We===null&&(e===null||Ml.current!==null||e.memoizedState!==null)&&(We=a)}function _u(a){Q(Ia,Ia.current),Q(Ee,a),We===null&&(We=a)}function jd(a){a.tag===22?(Q(Ia,Ia.current),Q(Ee,a),We===null&&(We=a)):$t()}function $t(){Q(Ia,Ia.current),Q(Ee,Ee.current)}function Re(a){L(Ee),We===a&&(We=null),L(Ia)}var Ia=x(0);function Rr(a){for(var e=a;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Qo(t)||Wo(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var At=0,ya=null,Pa=null,ie=null,Ur=!1,Sl=!1,Pn=!1,Pr=0,ji=0,Al=null,_m=0;function Xa(){throw Error(u(321))}function Yu(a,e){if(e===null)return!1;for(var t=0;t<e.length&&t<a.length;t++)if(!Ke(a[t],e[t]))return!1;return!0}function Ju(a,e,t,n,r,c){return At=c,ya=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,U.H=a===null||a.memoizedState===null?n1:io,Pn=!1,c=t(n,r),Pn=!1,Sl&&(c=Sd(e,t,n,r)),Md(a),c}function Md(a){U.H=Ai;var e=Pa!==null&&Pa.next!==null;if(At=0,ie=Pa=ya=null,Ur=!1,ji=0,Al=null,e)throw Error(u(300));a===null||re||(a=a.dependencies,a!==null&&Tr(a)&&(re=!0))}function Sd(a,e,t,n){ya=a;var r=0;do{if(Sl&&(Al=null),ji=0,Sl=!1,25<=r)throw Error(u(301));if(r+=1,ie=Pa=null,a.updateQueue!=null){var c=a.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}U.H=l1,c=e(t,n)}while(Sl);return c}function Ym(){var a=U.H,e=a.useState()[0];return e=typeof e.then=="function"?Mi(e):e,a=a.useState()[0],(Pa!==null?Pa.memoizedState:null)!==a&&(ya.flags|=1024),e}function qu(){var a=Pr!==0;return Pr=0,a}function Vu(a,e,t){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~t}function Zu(a){if(Ur){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}Ur=!1}At=0,ie=Pa=ya=null,Sl=!1,ji=Pr=0,Al=null}function Ae(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ie===null?ya.memoizedState=ie=a:ie=ie.next=a,ie}function ae(){if(Pa===null){var a=ya.alternate;a=a!==null?a.memoizedState:null}else a=Pa.next;var e=ie===null?ya.memoizedState:ie.next;if(e!==null)ie=e,Pa=a;else{if(a===null)throw ya.alternate===null?Error(u(467)):Error(u(310));Pa=a,a={memoizedState:Pa.memoizedState,baseState:Pa.baseState,baseQueue:Pa.baseQueue,queue:Pa.queue,next:null},ie===null?ya.memoizedState=ie=a:ie=ie.next=a}return ie}function Or(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Mi(a){var e=ji;return ji+=1,Al===null&&(Al=[]),a=dd(Al,a,e),e=ya,(ie===null?e.memoizedState:ie.next)===null&&(e=e.alternate,U.H=e===null||e.memoizedState===null?n1:io),a}function Gr(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return Mi(a);if(a.$$typeof===O)return pe(a)}throw Error(u(438,String(a)))}function Xu(a){var e=null,t=ya.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var n=ya.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(r){return r.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=Or(),ya.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(a),n=0;n<a;n++)t[n]=ga;return e.index++,t}function xt(a,e){return typeof e=="function"?e(a):e}function Hr(a){var e=ae();return Qu(e,Pa,a)}function Qu(a,e,t){var n=a.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=t;var r=a.baseQueue,c=n.pending;if(c!==null){if(r!==null){var m=r.next;r.next=c.next,c.next=m}e.baseQueue=r=c,n.pending=null}if(c=a.baseState,r===null)a.memoizedState=c;else{e=r.next;var v=m=null,S=null,z=e,H=!1;do{var Y=z.lane&-536870913;if(Y!==z.lane?(ka&Y)===Y:(At&Y)===Y){var E=z.revertLane;if(E===0)S!==null&&(S=S.next={lane:0,revertLane:0,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),Y===yl&&(H=!0);else if((At&E)===E){z=z.next,E===yl&&(H=!0);continue}else Y={lane:0,revertLane:z.revertLane,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},S===null?(v=S=Y,m=c):S=S.next=Y,ya.lanes|=E,an|=E;Y=z.action,Pn&&t(c,Y),c=z.hasEagerState?z.eagerState:t(c,Y)}else E={lane:Y,revertLane:z.revertLane,gesture:z.gesture,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},S===null?(v=S=E,m=c):S=S.next=E,ya.lanes|=Y,an|=Y;z=z.next}while(z!==null&&z!==e);if(S===null?m=c:S.next=v,!Ke(c,a.memoizedState)&&(re=!0,H&&(t=vl,t!==null)))throw t;a.memoizedState=c,a.baseState=m,a.baseQueue=S,n.lastRenderedState=c}return r===null&&(n.lanes=0),[a.memoizedState,n.dispatch]}function Wu(a){var e=ae(),t=e.queue;if(t===null)throw Error(u(311));t.lastRenderedReducer=a;var n=t.dispatch,r=t.pending,c=e.memoizedState;if(r!==null){t.pending=null;var m=r=r.next;do c=a(c,m.action),m=m.next;while(m!==r);Ke(c,e.memoizedState)||(re=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),t.lastRenderedState=c}return[c,n]}function Ad(a,e,t){var n=ya,r=ae(),c=Ca;if(c){if(t===void 0)throw Error(u(407));t=t()}else t=e();var m=!Ke((Pa||r).memoizedState,t);if(m&&(r.memoizedState=t,re=!0),r=r.queue,Iu(kd.bind(null,n,r,a),[a]),r.getSnapshot!==e||m||ie!==null&&ie.memoizedState.tag&1){if(n.flags|=2048,xl(9,{destroy:void 0},Nd.bind(null,n,r,t,e),null),La===null)throw Error(u(349));c||(At&127)!==0||xd(n,e,t)}return t}function xd(a,e,t){a.flags|=16384,a={getSnapshot:e,value:t},e=ya.updateQueue,e===null?(e=Or(),ya.updateQueue=e,e.stores=[a]):(t=e.stores,t===null?e.stores=[a]:t.push(a))}function Nd(a,e,t,n){e.value=t,e.getSnapshot=n,Td(e)&&Cd(a)}function kd(a,e,t){return t(function(){Td(e)&&Cd(a)})}function Td(a){var e=a.getSnapshot;a=a.value;try{var t=e();return!Ke(a,t)}catch{return!0}}function Cd(a){var e=Cn(a,2);e!==null&&we(e,a,2)}function $u(a){var e=Ae();if(typeof a=="function"){var t=a;if(a=t(),Pn){Fa(!0);try{t()}finally{Fa(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xt,lastRenderedState:a},e}function Dd(a,e,t,n){return a.baseState=t,Qu(a,Pa,typeof n=="function"?n:xt)}function Jm(a,e,t,n,r){if(Yr(a))throw Error(u(485));if(a=e.action,a!==null){var c={payload:r,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};U.T!==null?t(!0):c.isTransition=!1,n(c),t=e.pending,t===null?(c.next=e.pending=c,Bd(e,c)):(c.next=t.next,e.pending=t.next=c)}}function Bd(a,e){var t=e.action,n=e.payload,r=a.state;if(e.isTransition){var c=U.T,m={};U.T=m;try{var v=t(r,n),S=U.S;S!==null&&S(m,v),wd(a,e,v)}catch(z){Fu(a,e,z)}finally{c!==null&&m.types!==null&&(c.types=m.types),U.T=c}}else try{c=t(r,n),wd(a,e,c)}catch(z){Fu(a,e,z)}}function wd(a,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(n){Kd(a,e,n)},function(n){return Fu(a,e,n)}):Kd(a,e,t)}function Kd(a,e,t){e.status="fulfilled",e.value=t,zd(e),a.state=t,e=a.pending,e!==null&&(t=e.next,t===e?a.pending=null:(t=t.next,e.next=t,Bd(a,t)))}function Fu(a,e,t){var n=a.pending;if(a.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=t,zd(e),e=e.next;while(e!==n)}a.action=null}function zd(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function Ed(a,e){return e}function Rd(a,e){if(Ca){var t=La.formState;if(t!==null){a:{var n=ya;if(Ca){if(Ja){e:{for(var r=Ja,c=Qe;r.nodeType!==8;){if(!c){r=null;break e}if(r=$e(r.nextSibling),r===null){r=null;break e}}c=r.data,r=c==="F!"||c==="F"?r:null}if(r){Ja=$e(r.nextSibling),n=r.data==="F!";break a}}qt(n)}n=!1}n&&(e=t[0])}}return t=Ae(),t.memoizedState=t.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ed,lastRenderedState:e},t.queue=n,t=a1.bind(null,ya,n),n.dispatch=t,n=$u(!1),c=lo.bind(null,ya,!1,n.queue),n=Ae(),r={state:e,dispatch:null,action:a,pending:null},n.queue=r,t=Jm.bind(null,ya,r,c,t),r.dispatch=t,n.memoizedState=a,[e,t,!1]}function Ud(a){var e=ae();return Pd(e,Pa,a)}function Pd(a,e,t){if(e=Qu(a,e,Ed)[0],a=Hr(xt)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=Mi(e)}catch(m){throw m===bl?Br:m}else n=e;e=ae();var r=e.queue,c=r.dispatch;return t!==e.memoizedState&&(ya.flags|=2048,xl(9,{destroy:void 0},qm.bind(null,r,t),null)),[n,c,a]}function qm(a,e){a.action=e}function Od(a){var e=ae(),t=Pa;if(t!==null)return Pd(e,t,a);ae(),e=e.memoizedState,t=ae();var n=t.queue.dispatch;return t.memoizedState=a,[e,n,!1]}function xl(a,e,t,n){return a={tag:a,create:t,deps:n,inst:e,next:null},e=ya.updateQueue,e===null&&(e=Or(),ya.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=a.next=a:(n=t.next,t.next=a,a.next=n,e.lastEffect=a),a}function Gd(){return ae().memoizedState}function Lr(a,e,t,n){var r=Ae();ya.flags|=a,r.memoizedState=xl(1|e,{destroy:void 0},t,n===void 0?null:n)}function _r(a,e,t,n){var r=ae();n=n===void 0?null:n;var c=r.memoizedState.inst;Pa!==null&&n!==null&&Yu(n,Pa.memoizedState.deps)?r.memoizedState=xl(e,c,t,n):(ya.flags|=a,r.memoizedState=xl(1|e,c,t,n))}function Hd(a,e){Lr(8390656,8,a,e)}function Iu(a,e){_r(2048,8,a,e)}function Vm(a){ya.flags|=4;var e=ya.updateQueue;if(e===null)e=Or(),ya.updateQueue=e,e.events=[a];else{var t=e.events;t===null?e.events=[a]:t.push(a)}}function Ld(a){var e=ae().memoizedState;return Vm({ref:e,nextImpl:a}),function(){if((za&2)!==0)throw Error(u(440));return e.impl.apply(void 0,arguments)}}function _d(a,e){return _r(4,2,a,e)}function Yd(a,e){return _r(4,4,a,e)}function Jd(a,e){if(typeof e=="function"){a=a();var t=e(a);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function qd(a,e,t){t=t!=null?t.concat([a]):null,_r(4,4,Jd.bind(null,e,a),t)}function ao(){}function Vd(a,e){var t=ae();e=e===void 0?null:e;var n=t.memoizedState;return e!==null&&Yu(e,n[1])?n[0]:(t.memoizedState=[a,e],a)}function Zd(a,e){var t=ae();e=e===void 0?null:e;var n=t.memoizedState;if(e!==null&&Yu(e,n[1]))return n[0];if(n=a(),Pn){Fa(!0);try{a()}finally{Fa(!1)}}return t.memoizedState=[n,e],n}function eo(a,e,t){return t===void 0||(At&1073741824)!==0&&(ka&261930)===0?a.memoizedState=e:(a.memoizedState=t,a=X1(),ya.lanes|=a,an|=a,t)}function Xd(a,e,t,n){return Ke(t,e)?t:Ml.current!==null?(a=eo(a,t,n),Ke(a,e)||(re=!0),a):(At&42)===0||(At&1073741824)!==0&&(ka&261930)===0?(re=!0,a.memoizedState=t):(a=X1(),ya.lanes|=a,an|=a,e)}function Qd(a,e,t,n,r){var c=W.p;W.p=c!==0&&8>c?c:8;var m=U.T,v={};U.T=v,lo(a,!1,e,t);try{var S=r(),z=U.S;if(z!==null&&z(v,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var H=Lm(S,n);Si(a,e,H,Oe(a))}else Si(a,e,n,Oe(a))}catch(Y){Si(a,e,{then:function(){},status:"rejected",reason:Y},Oe())}finally{W.p=c,m!==null&&v.types!==null&&(m.types=v.types),U.T=m}}function Zm(){}function to(a,e,t,n){if(a.tag!==5)throw Error(u(476));var r=Wd(a).queue;Qd(a,r,e,la,t===null?Zm:function(){return $d(a),t(n)})}function Wd(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:la,baseState:la,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xt,lastRenderedState:la},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xt,lastRenderedState:t},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function $d(a){var e=Wd(a);e.next===null&&(e=a.alternate.memoizedState),Si(a,e.next.queue,{},Oe())}function no(){return pe(Gi)}function Fd(){return ae().memoizedState}function Id(){return ae().memoizedState}function Xm(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var t=Oe();a=Xt(t);var n=Qt(e,a,t);n!==null&&(we(n,e,t),yi(n,e,t)),e={cache:Ku()},a.payload=e;return}e=e.return}}function Qm(a,e,t){var n=Oe();t={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Yr(a)?e1(e,t):(t=Mu(a,e,t,n),t!==null&&(we(t,a,n),t1(t,e,n)))}function a1(a,e,t){var n=Oe();Si(a,e,t,n)}function Si(a,e,t,n){var r={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Yr(a))e1(e,r);else{var c=a.alternate;if(a.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var m=e.lastRenderedState,v=c(m,t);if(r.hasEagerState=!0,r.eagerState=v,Ke(v,m))return Ar(a,e,r,0),La===null&&Sr(),!1}catch{}if(t=Mu(a,e,r,n),t!==null)return we(t,a,n),t1(t,e,n),!0}return!1}function lo(a,e,t,n){if(n={lane:2,revertLane:Po(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Yr(a)){if(e)throw Error(u(479))}else e=Mu(a,t,n,2),e!==null&&we(e,a,2)}function Yr(a){var e=a.alternate;return a===ya||e!==null&&e===ya}function e1(a,e){Sl=Ur=!0;var t=a.pending;t===null?e.next=e:(e.next=t.next,t.next=e),a.pending=e}function t1(a,e,t){if((t&4194048)!==0){var n=e.lanes;n&=a.pendingLanes,t|=n,e.lanes=t,sh(a,t)}}var Ai={readContext:pe,use:Gr,useCallback:Xa,useContext:Xa,useEffect:Xa,useImperativeHandle:Xa,useLayoutEffect:Xa,useInsertionEffect:Xa,useMemo:Xa,useReducer:Xa,useRef:Xa,useState:Xa,useDebugValue:Xa,useDeferredValue:Xa,useTransition:Xa,useSyncExternalStore:Xa,useId:Xa,useHostTransitionStatus:Xa,useFormState:Xa,useActionState:Xa,useOptimistic:Xa,useMemoCache:Xa,useCacheRefresh:Xa};Ai.useEffectEvent=Xa;var n1={readContext:pe,use:Gr,useCallback:function(a,e){return Ae().memoizedState=[a,e===void 0?null:e],a},useContext:pe,useEffect:Hd,useImperativeHandle:function(a,e,t){t=t!=null?t.concat([a]):null,Lr(4194308,4,Jd.bind(null,e,a),t)},useLayoutEffect:function(a,e){return Lr(4194308,4,a,e)},useInsertionEffect:function(a,e){Lr(4,2,a,e)},useMemo:function(a,e){var t=Ae();e=e===void 0?null:e;var n=a();if(Pn){Fa(!0);try{a()}finally{Fa(!1)}}return t.memoizedState=[n,e],n},useReducer:function(a,e,t){var n=Ae();if(t!==void 0){var r=t(e);if(Pn){Fa(!0);try{t(e)}finally{Fa(!1)}}}else r=e;return n.memoizedState=n.baseState=r,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:r},n.queue=a,a=a.dispatch=Qm.bind(null,ya,a),[n.memoizedState,a]},useRef:function(a){var e=Ae();return a={current:a},e.memoizedState=a},useState:function(a){a=$u(a);var e=a.queue,t=a1.bind(null,ya,e);return e.dispatch=t,[a.memoizedState,t]},useDebugValue:ao,useDeferredValue:function(a,e){var t=Ae();return eo(t,a,e)},useTransition:function(){var a=$u(!1);return a=Qd.bind(null,ya,a.queue,!0,!1),Ae().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,t){var n=ya,r=Ae();if(Ca){if(t===void 0)throw Error(u(407));t=t()}else{if(t=e(),La===null)throw Error(u(349));(ka&127)!==0||xd(n,e,t)}r.memoizedState=t;var c={value:t,getSnapshot:e};return r.queue=c,Hd(kd.bind(null,n,c,a),[a]),n.flags|=2048,xl(9,{destroy:void 0},Nd.bind(null,n,c,t,e),null),t},useId:function(){var a=Ae(),e=La.identifierPrefix;if(Ca){var t=ot,n=ut;t=(n&~(1<<32-Se(n)-1)).toString(32)+t,e="_"+e+"R_"+t,t=Pr++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=_m++,e="_"+e+"r_"+t.toString(32)+"_";return a.memoizedState=e},useHostTransitionStatus:no,useFormState:Rd,useActionState:Rd,useOptimistic:function(a){var e=Ae();e.memoizedState=e.baseState=a;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=lo.bind(null,ya,!0,t),t.dispatch=e,[a,e]},useMemoCache:Xu,useCacheRefresh:function(){return Ae().memoizedState=Xm.bind(null,ya)},useEffectEvent:function(a){var e=Ae(),t={impl:a};return e.memoizedState=t,function(){if((za&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}},io={readContext:pe,use:Gr,useCallback:Vd,useContext:pe,useEffect:Iu,useImperativeHandle:qd,useInsertionEffect:_d,useLayoutEffect:Yd,useMemo:Zd,useReducer:Hr,useRef:Gd,useState:function(){return Hr(xt)},useDebugValue:ao,useDeferredValue:function(a,e){var t=ae();return Xd(t,Pa.memoizedState,a,e)},useTransition:function(){var a=Hr(xt)[0],e=ae().memoizedState;return[typeof a=="boolean"?a:Mi(a),e]},useSyncExternalStore:Ad,useId:Fd,useHostTransitionStatus:no,useFormState:Ud,useActionState:Ud,useOptimistic:function(a,e){var t=ae();return Dd(t,Pa,a,e)},useMemoCache:Xu,useCacheRefresh:Id};io.useEffectEvent=Ld;var l1={readContext:pe,use:Gr,useCallback:Vd,useContext:pe,useEffect:Iu,useImperativeHandle:qd,useInsertionEffect:_d,useLayoutEffect:Yd,useMemo:Zd,useReducer:Wu,useRef:Gd,useState:function(){return Wu(xt)},useDebugValue:ao,useDeferredValue:function(a,e){var t=ae();return Pa===null?eo(t,a,e):Xd(t,Pa.memoizedState,a,e)},useTransition:function(){var a=Wu(xt)[0],e=ae().memoizedState;return[typeof a=="boolean"?a:Mi(a),e]},useSyncExternalStore:Ad,useId:Fd,useHostTransitionStatus:no,useFormState:Od,useActionState:Od,useOptimistic:function(a,e){var t=ae();return Pa!==null?Dd(t,Pa,a,e):(t.baseState=a,[a,t.queue.dispatch])},useMemoCache:Xu,useCacheRefresh:Id};l1.useEffectEvent=Ld;function ro(a,e,t,n){e=a.memoizedState,t=t(n,e),t=t==null?e:j({},e,t),a.memoizedState=t,a.lanes===0&&(a.updateQueue.baseState=t)}var so={enqueueSetState:function(a,e,t){a=a._reactInternals;var n=Oe(),r=Xt(n);r.payload=e,t!=null&&(r.callback=t),e=Qt(a,r,n),e!==null&&(we(e,a,n),yi(e,a,n))},enqueueReplaceState:function(a,e,t){a=a._reactInternals;var n=Oe(),r=Xt(n);r.tag=1,r.payload=e,t!=null&&(r.callback=t),e=Qt(a,r,n),e!==null&&(we(e,a,n),yi(e,a,n))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var t=Oe(),n=Xt(t);n.tag=2,e!=null&&(n.callback=e),e=Qt(a,n,t),e!==null&&(we(e,a,t),yi(e,a,t))}};function i1(a,e,t,n,r,c,m){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(n,c,m):e.prototype&&e.prototype.isPureReactComponent?!oi(t,n)||!oi(r,c):!0}function r1(a,e,t,n){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,n),e.state!==a&&so.enqueueReplaceState(e,e.state,null)}function On(a,e){var t=e;if("ref"in e){t={};for(var n in e)n!=="ref"&&(t[n]=e[n])}if(a=a.defaultProps){t===e&&(t=j({},t));for(var r in a)t[r]===void 0&&(t[r]=a[r])}return t}function s1(a){Mr(a)}function u1(a){console.error(a)}function o1(a){Mr(a)}function Jr(a,e){try{var t=a.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function c1(a,e,t){try{var n=a.onCaughtError;n(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function uo(a,e,t){return t=Xt(t),t.tag=3,t.payload={element:null},t.callback=function(){Jr(a,e)},t}function h1(a){return a=Xt(a),a.tag=3,a}function d1(a,e,t,n){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var c=n.value;a.payload=function(){return r(c)},a.callback=function(){c1(e,t,n)}}var m=t.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){c1(e,t,n),typeof r!="function"&&(en===null?en=new Set([this]):en.add(this));var v=n.stack;this.componentDidCatch(n.value,{componentStack:v!==null?v:""})})}function Wm(a,e,t,n,r){if(t.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=t.alternate,e!==null&&pl(e,t,r,!0),t=Ee.current,t!==null){switch(t.tag){case 31:case 13:return We===null?ts():t.alternate===null&&Qa===0&&(Qa=3),t.flags&=-257,t.flags|=65536,t.lanes=r,n===wr?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([n]):e.add(n),Eo(a,n,r)),!1;case 22:return t.flags|=65536,n===wr?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([n]):t.add(n)),Eo(a,n,r)),!1}throw Error(u(435,t.tag))}return Eo(a,n,r),ts(),!1}if(Ca)return e=Ee.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=r,n!==Tu&&(a=Error(u(422),{cause:n}),di(Ve(a,t)))):(n!==Tu&&(e=Error(u(423),{cause:n}),di(Ve(e,t))),a=a.current.alternate,a.flags|=65536,r&=-r,a.lanes|=r,n=Ve(n,t),r=uo(a.stateNode,n,r),Ou(a,r),Qa!==4&&(Qa=2)),!1;var c=Error(u(520),{cause:n});if(c=Ve(c,t),wi===null?wi=[c]:wi.push(c),Qa!==4&&(Qa=2),e===null)return!0;n=Ve(n,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,a=r&-r,t.lanes|=a,a=uo(t.stateNode,n,a),Ou(t,a),!1;case 1:if(e=t.type,c=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(en===null||!en.has(c))))return t.flags|=65536,r&=-r,t.lanes|=r,r=h1(r),d1(r,a,t,n),Ou(t,r),!1}t=t.return}while(t!==null);return!1}var oo=Error(u(461)),re=!1;function ye(a,e,t,n){e.child=a===null?pd(e,null,t,n):Un(e,a.child,t,n)}function f1(a,e,t,n,r){t=t.render;var c=e.ref;if("ref"in n){var m={};for(var v in n)v!=="ref"&&(m[v]=n[v])}else m=n;return Kn(e),n=Ju(a,e,t,m,c,r),v=qu(),a!==null&&!re?(Vu(a,e,r),Nt(a,e,r)):(Ca&&v&&Nu(e),e.flags|=1,ye(a,e,n,r),e.child)}function m1(a,e,t,n,r){if(a===null){var c=t.type;return typeof c=="function"&&!Su(c)&&c.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=c,g1(a,e,c,n,r)):(a=Nr(t.type,null,n,e,e.mode,r),a.ref=e.ref,a.return=e,e.child=a)}if(c=a.child,!vo(a,r)){var m=c.memoizedProps;if(t=t.compare,t=t!==null?t:oi,t(m,n)&&a.ref===e.ref)return Nt(a,e,r)}return e.flags|=1,a=bt(c,n),a.ref=e.ref,a.return=e,e.child=a}function g1(a,e,t,n,r){if(a!==null){var c=a.memoizedProps;if(oi(c,n)&&a.ref===e.ref)if(re=!1,e.pendingProps=n=c,vo(a,r))(a.flags&131072)!==0&&(re=!0);else return e.lanes=a.lanes,Nt(a,e,r)}return co(a,e,t,n,r)}function p1(a,e,t,n){var r=n.children,c=a!==null?a.memoizedState:null;if(a===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|t:t,a!==null){for(n=e.child=a.child,r=0;n!==null;)r=r|n.lanes|n.childLanes,n=n.sibling;n=r&~c}else n=0,e.child=null;return y1(a,e,c,t,n)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&Dr(e,c!==null?c.cachePool:null),c!==null?bd(e,c):Hu(),jd(e);else return n=e.lanes=536870912,y1(a,e,c!==null?c.baseLanes|t:t,t,n)}else c!==null?(Dr(e,c.cachePool),bd(e,c),$t(),e.memoizedState=null):(a!==null&&Dr(e,null),Hu(),$t());return ye(a,e,r,t),e.child}function xi(a,e){return a!==null&&a.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function y1(a,e,t,n,r){var c=Eu();return c=c===null?null:{parent:le._currentValue,pool:c},e.memoizedState={baseLanes:t,cachePool:c},a!==null&&Dr(e,null),Hu(),jd(e),a!==null&&pl(a,e,n,!0),e.childLanes=r,null}function qr(a,e){return e=Zr({mode:e.mode,children:e.children},a.mode),e.ref=a.ref,a.child=e,e.return=a,e}function v1(a,e,t){return Un(e,a.child,null,t),a=qr(e,e.pendingProps),a.flags|=2,Re(e),e.memoizedState=null,a}function $m(a,e,t){var n=e.pendingProps,r=(e.flags&128)!==0;if(e.flags&=-129,a===null){if(Ca){if(n.mode==="hidden")return a=qr(e,n),e.lanes=536870912,xi(null,a);if(_u(e),(a=Ja)?(a=B2(a,Qe),a=a!==null&&a.data==="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:Yt!==null?{id:ut,overflow:ot}:null,retryLane:536870912,hydrationErrors:null},t=ed(a),t.return=e,e.child=t,ge=e,Ja=null)):a=null,a===null)throw qt(e);return e.lanes=536870912,null}return qr(e,n)}var c=a.memoizedState;if(c!==null){var m=c.dehydrated;if(_u(e),r)if(e.flags&256)e.flags&=-257,e=v1(a,e,t);else if(e.memoizedState!==null)e.child=a.child,e.flags|=128,e=null;else throw Error(u(558));else if(re||pl(a,e,t,!1),r=(t&a.childLanes)!==0,re||r){if(n=La,n!==null&&(m=uh(n,t),m!==0&&m!==c.retryLane))throw c.retryLane=m,Cn(a,m),we(n,a,m),oo;ts(),e=v1(a,e,t)}else a=c.treeContext,Ja=$e(m.nextSibling),ge=e,Ca=!0,Jt=null,Qe=!1,a!==null&&ld(e,a),e=qr(e,n),e.flags|=4096;return e}return a=bt(a.child,{mode:n.mode,children:n.children}),a.ref=e.ref,e.child=a,a.return=e,a}function Vr(a,e){var t=e.ref;if(t===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(u(284));(a===null||a.ref!==t)&&(e.flags|=4194816)}}function co(a,e,t,n,r){return Kn(e),t=Ju(a,e,t,n,void 0,r),n=qu(),a!==null&&!re?(Vu(a,e,r),Nt(a,e,r)):(Ca&&n&&Nu(e),e.flags|=1,ye(a,e,t,r),e.child)}function b1(a,e,t,n,r,c){return Kn(e),e.updateQueue=null,t=Sd(e,n,t,r),Md(a),n=qu(),a!==null&&!re?(Vu(a,e,c),Nt(a,e,c)):(Ca&&n&&Nu(e),e.flags|=1,ye(a,e,t,c),e.child)}function j1(a,e,t,n,r){if(Kn(e),e.stateNode===null){var c=dl,m=t.contextType;typeof m=="object"&&m!==null&&(c=pe(m)),c=new t(n,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=so,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=n,c.state=e.memoizedState,c.refs={},Uu(e),m=t.contextType,c.context=typeof m=="object"&&m!==null?pe(m):dl,c.state=e.memoizedState,m=t.getDerivedStateFromProps,typeof m=="function"&&(ro(e,t,m,n),c.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&so.enqueueReplaceState(c,c.state,null),bi(e,n,c,r),vi(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(a===null){c=e.stateNode;var v=e.memoizedProps,S=On(t,v);c.props=S;var z=c.context,H=t.contextType;m=dl,typeof H=="object"&&H!==null&&(m=pe(H));var Y=t.getDerivedStateFromProps;H=typeof Y=="function"||typeof c.getSnapshotBeforeUpdate=="function",v=e.pendingProps!==v,H||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(v||z!==m)&&r1(e,c,n,m),Zt=!1;var E=e.memoizedState;c.state=E,bi(e,n,c,r),vi(),z=e.memoizedState,v||E!==z||Zt?(typeof Y=="function"&&(ro(e,t,Y,n),z=e.memoizedState),(S=Zt||i1(e,t,S,n,E,z,m))?(H||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=z),c.props=n,c.state=z,c.context=m,n=S):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{c=e.stateNode,Pu(a,e),m=e.memoizedProps,H=On(t,m),c.props=H,Y=e.pendingProps,E=c.context,z=t.contextType,S=dl,typeof z=="object"&&z!==null&&(S=pe(z)),v=t.getDerivedStateFromProps,(z=typeof v=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==Y||E!==S)&&r1(e,c,n,S),Zt=!1,E=e.memoizedState,c.state=E,bi(e,n,c,r),vi();var P=e.memoizedState;m!==Y||E!==P||Zt||a!==null&&a.dependencies!==null&&Tr(a.dependencies)?(typeof v=="function"&&(ro(e,t,v,n),P=e.memoizedState),(H=Zt||i1(e,t,H,n,E,P,S)||a!==null&&a.dependencies!==null&&Tr(a.dependencies))?(z||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(n,P,S),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(n,P,S)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===a.memoizedProps&&E===a.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===a.memoizedProps&&E===a.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=P),c.props=n,c.state=P,c.context=S,n=H):(typeof c.componentDidUpdate!="function"||m===a.memoizedProps&&E===a.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===a.memoizedProps&&E===a.memoizedState||(e.flags|=1024),n=!1)}return c=n,Vr(a,e),n=(e.flags&128)!==0,c||n?(c=e.stateNode,t=n&&typeof t.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,a!==null&&n?(e.child=Un(e,a.child,null,r),e.child=Un(e,null,t,r)):ye(a,e,t,r),e.memoizedState=c.state,a=e.child):a=Nt(a,e,r),a}function M1(a,e,t,n){return Bn(),e.flags|=256,ye(a,e,t,n),e.child}var ho={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fo(a){return{baseLanes:a,cachePool:cd()}}function mo(a,e,t){return a=a!==null?a.childLanes&~t:0,e&&(a|=Pe),a}function S1(a,e,t){var n=e.pendingProps,r=!1,c=(e.flags&128)!==0,m;if((m=c)||(m=a!==null&&a.memoizedState===null?!1:(Ia.current&2)!==0),m&&(r=!0,e.flags&=-129),m=(e.flags&32)!==0,e.flags&=-33,a===null){if(Ca){if(r?Wt(e):$t(),(a=Ja)?(a=B2(a,Qe),a=a!==null&&a.data!=="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:Yt!==null?{id:ut,overflow:ot}:null,retryLane:536870912,hydrationErrors:null},t=ed(a),t.return=e,e.child=t,ge=e,Ja=null)):a=null,a===null)throw qt(e);return Wo(a)?e.lanes=32:e.lanes=536870912,null}var v=n.children;return n=n.fallback,r?($t(),r=e.mode,v=Zr({mode:"hidden",children:v},r),n=Dn(n,r,t,null),v.return=e,n.return=e,v.sibling=n,e.child=v,n=e.child,n.memoizedState=fo(t),n.childLanes=mo(a,m,t),e.memoizedState=ho,xi(null,n)):(Wt(e),go(e,v))}var S=a.memoizedState;if(S!==null&&(v=S.dehydrated,v!==null)){if(c)e.flags&256?(Wt(e),e.flags&=-257,e=po(a,e,t)):e.memoizedState!==null?($t(),e.child=a.child,e.flags|=128,e=null):($t(),v=n.fallback,r=e.mode,n=Zr({mode:"visible",children:n.children},r),v=Dn(v,r,t,null),v.flags|=2,n.return=e,v.return=e,n.sibling=v,e.child=n,Un(e,a.child,null,t),n=e.child,n.memoizedState=fo(t),n.childLanes=mo(a,m,t),e.memoizedState=ho,e=xi(null,n));else if(Wt(e),Wo(v)){if(m=v.nextSibling&&v.nextSibling.dataset,m)var z=m.dgst;m=z,n=Error(u(419)),n.stack="",n.digest=m,di({value:n,source:null,stack:null}),e=po(a,e,t)}else if(re||pl(a,e,t,!1),m=(t&a.childLanes)!==0,re||m){if(m=La,m!==null&&(n=uh(m,t),n!==0&&n!==S.retryLane))throw S.retryLane=n,Cn(a,n),we(m,a,n),oo;Qo(v)||ts(),e=po(a,e,t)}else Qo(v)?(e.flags|=192,e.child=a.child,e=null):(a=S.treeContext,Ja=$e(v.nextSibling),ge=e,Ca=!0,Jt=null,Qe=!1,a!==null&&ld(e,a),e=go(e,n.children),e.flags|=4096);return e}return r?($t(),v=n.fallback,r=e.mode,S=a.child,z=S.sibling,n=bt(S,{mode:"hidden",children:n.children}),n.subtreeFlags=S.subtreeFlags&65011712,z!==null?v=bt(z,v):(v=Dn(v,r,t,null),v.flags|=2),v.return=e,n.return=e,n.sibling=v,e.child=n,xi(null,n),n=e.child,v=a.child.memoizedState,v===null?v=fo(t):(r=v.cachePool,r!==null?(S=le._currentValue,r=r.parent!==S?{parent:S,pool:S}:r):r=cd(),v={baseLanes:v.baseLanes|t,cachePool:r}),n.memoizedState=v,n.childLanes=mo(a,m,t),e.memoizedState=ho,xi(a.child,n)):(Wt(e),t=a.child,a=t.sibling,t=bt(t,{mode:"visible",children:n.children}),t.return=e,t.sibling=null,a!==null&&(m=e.deletions,m===null?(e.deletions=[a],e.flags|=16):m.push(a)),e.child=t,e.memoizedState=null,t)}function go(a,e){return e=Zr({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function Zr(a,e){return a=ze(22,a,null,e),a.lanes=0,a}function po(a,e,t){return Un(e,a.child,null,t),a=go(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function A1(a,e,t){a.lanes|=e;var n=a.alternate;n!==null&&(n.lanes|=e),Bu(a.return,e,t)}function yo(a,e,t,n,r,c){var m=a.memoizedState;m===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:t,tailMode:r,treeForkCount:c}:(m.isBackwards=e,m.rendering=null,m.renderingStartTime=0,m.last=n,m.tail=t,m.tailMode=r,m.treeForkCount=c)}function x1(a,e,t){var n=e.pendingProps,r=n.revealOrder,c=n.tail;n=n.children;var m=Ia.current,v=(m&2)!==0;if(v?(m=m&1|2,e.flags|=128):m&=1,Q(Ia,m),ye(a,e,n,t),n=Ca?hi:0,!v&&a!==null&&(a.flags&128)!==0)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&A1(a,t,e);else if(a.tag===19)A1(a,t,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(r){case"forwards":for(t=e.child,r=null;t!==null;)a=t.alternate,a!==null&&Rr(a)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),yo(e,!1,r,t,c,n);break;case"backwards":case"unstable_legacy-backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(a=r.alternate,a!==null&&Rr(a)===null){e.child=r;break}a=r.sibling,r.sibling=t,t=r,r=a}yo(e,!0,t,null,c,n);break;case"together":yo(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function Nt(a,e,t){if(a!==null&&(e.dependencies=a.dependencies),an|=e.lanes,(t&e.childLanes)===0)if(a!==null){if(pl(a,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(u(153));if(e.child!==null){for(a=e.child,t=bt(a,a.pendingProps),e.child=t,t.return=e;a.sibling!==null;)a=a.sibling,t=t.sibling=bt(a,a.pendingProps),t.return=e;t.sibling=null}return e.child}function vo(a,e){return(a.lanes&e)!==0?!0:(a=a.dependencies,!!(a!==null&&Tr(a)))}function Fm(a,e,t){switch(e.tag){case 3:da(e,e.stateNode.containerInfo),Vt(e,le,a.memoizedState.cache),Bn();break;case 27:case 5:ce(e);break;case 4:da(e,e.stateNode.containerInfo);break;case 10:Vt(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,_u(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(Wt(e),e.flags|=128,null):(t&e.child.childLanes)!==0?S1(a,e,t):(Wt(e),a=Nt(a,e,t),a!==null?a.sibling:null);Wt(e);break;case 19:var r=(a.flags&128)!==0;if(n=(t&e.childLanes)!==0,n||(pl(a,e,t,!1),n=(t&e.childLanes)!==0),r){if(n)return x1(a,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Q(Ia,Ia.current),n)break;return null;case 22:return e.lanes=0,p1(a,e,t,e.pendingProps);case 24:Vt(e,le,a.memoizedState.cache)}return Nt(a,e,t)}function N1(a,e,t){if(a!==null)if(a.memoizedProps!==e.pendingProps)re=!0;else{if(!vo(a,t)&&(e.flags&128)===0)return re=!1,Fm(a,e,t);re=(a.flags&131072)!==0}else re=!1,Ca&&(e.flags&1048576)!==0&&nd(e,hi,e.index);switch(e.lanes=0,e.tag){case 16:a:{var n=e.pendingProps;if(a=En(e.elementType),e.type=a,typeof a=="function")Su(a)?(n=On(a,n),e.tag=1,e=j1(null,e,a,n,t)):(e.tag=0,e=co(null,e,a,n,t));else{if(a!=null){var r=a.$$typeof;if(r===I){e.tag=11,e=f1(null,e,a,n,t);break a}else if(r===X){e.tag=14,e=m1(null,e,a,n,t);break a}}throw e=Sa(a)||a,Error(u(306,e,""))}}return e;case 0:return co(a,e,e.type,e.pendingProps,t);case 1:return n=e.type,r=On(n,e.pendingProps),j1(a,e,n,r,t);case 3:a:{if(da(e,e.stateNode.containerInfo),a===null)throw Error(u(387));n=e.pendingProps;var c=e.memoizedState;r=c.element,Pu(a,e),bi(e,n,null,t);var m=e.memoizedState;if(n=m.cache,Vt(e,le,n),n!==c.cache&&wu(e,[le],t,!0),vi(),n=m.element,c.isDehydrated)if(c={element:n,isDehydrated:!1,cache:m.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=M1(a,e,n,t);break a}else if(n!==r){r=Ve(Error(u(424)),e),di(r),e=M1(a,e,n,t);break a}else for(a=e.stateNode.containerInfo,a.nodeType===9?a=a.body:a=a.nodeName==="HTML"?a.ownerDocument.body:a,Ja=$e(a.firstChild),ge=e,Ca=!0,Jt=null,Qe=!0,t=pd(e,null,n,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Bn(),n===r){e=Nt(a,e,t);break a}ye(a,e,n,t)}e=e.child}return e;case 26:return Vr(a,e),a===null?(t=U2(e.type,null,e.pendingProps,null))?e.memoizedState=t:Ca||(t=e.type,a=e.pendingProps,n=os(oa.current).createElement(t),n[me]=e,n[Ne]=a,ve(n,t,a),he(n),e.stateNode=n):e.memoizedState=U2(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return ce(e),a===null&&Ca&&(n=e.stateNode=z2(e.type,e.pendingProps,oa.current),ge=e,Qe=!0,r=Ja,rn(e.type)?($o=r,Ja=$e(n.firstChild)):Ja=r),ye(a,e,e.pendingProps.children,t),Vr(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&Ca&&((r=n=Ja)&&(n=C0(n,e.type,e.pendingProps,Qe),n!==null?(e.stateNode=n,ge=e,Ja=$e(n.firstChild),Qe=!1,r=!0):r=!1),r||qt(e)),ce(e),r=e.type,c=e.pendingProps,m=a!==null?a.memoizedProps:null,n=c.children,Vo(r,c)?n=null:m!==null&&Vo(r,m)&&(e.flags|=32),e.memoizedState!==null&&(r=Ju(a,e,Ym,null,null,t),Gi._currentValue=r),Vr(a,e),ye(a,e,n,t),e.child;case 6:return a===null&&Ca&&((a=t=Ja)&&(t=D0(t,e.pendingProps,Qe),t!==null?(e.stateNode=t,ge=e,Ja=null,a=!0):a=!1),a||qt(e)),null;case 13:return S1(a,e,t);case 4:return da(e,e.stateNode.containerInfo),n=e.pendingProps,a===null?e.child=Un(e,null,n,t):ye(a,e,n,t),e.child;case 11:return f1(a,e,e.type,e.pendingProps,t);case 7:return ye(a,e,e.pendingProps,t),e.child;case 8:return ye(a,e,e.pendingProps.children,t),e.child;case 12:return ye(a,e,e.pendingProps.children,t),e.child;case 10:return n=e.pendingProps,Vt(e,e.type,n.value),ye(a,e,n.children,t),e.child;case 9:return r=e.type._context,n=e.pendingProps.children,Kn(e),r=pe(r),n=n(r),e.flags|=1,ye(a,e,n,t),e.child;case 14:return m1(a,e,e.type,e.pendingProps,t);case 15:return g1(a,e,e.type,e.pendingProps,t);case 19:return x1(a,e,t);case 31:return $m(a,e,t);case 22:return p1(a,e,t,e.pendingProps);case 24:return Kn(e),n=pe(le),a===null?(r=Eu(),r===null&&(r=La,c=Ku(),r.pooledCache=c,c.refCount++,c!==null&&(r.pooledCacheLanes|=t),r=c),e.memoizedState={parent:n,cache:r},Uu(e),Vt(e,le,r)):((a.lanes&t)!==0&&(Pu(a,e),bi(e,null,null,t),vi()),r=a.memoizedState,c=e.memoizedState,r.parent!==n?(r={parent:n,cache:n},e.memoizedState=r,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=r),Vt(e,le,n)):(n=c.cache,Vt(e,le,n),n!==r.cache&&wu(e,[le],t,!0))),ye(a,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(u(156,e.tag))}function kt(a){a.flags|=4}function bo(a,e,t,n,r){if((e=(a.mode&32)!==0)&&(e=!1),e){if(a.flags|=16777216,(r&335544128)===r)if(a.stateNode.complete)a.flags|=8192;else if(F1())a.flags|=8192;else throw Rn=wr,Ru}else a.flags&=-16777217}function k1(a,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!L2(e))if(F1())a.flags|=8192;else throw Rn=wr,Ru}function Xr(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?ih():536870912,a.lanes|=e,Cl|=e)}function Ni(a,e){if(!Ca)switch(a.tailMode){case"hidden":e=a.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?a.tail=null:t.sibling=null;break;case"collapsed":t=a.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:n.sibling=null}}function qa(a){var e=a.alternate!==null&&a.alternate.child===a.child,t=0,n=0;if(e)for(var r=a.child;r!==null;)t|=r.lanes|r.childLanes,n|=r.subtreeFlags&65011712,n|=r.flags&65011712,r.return=a,r=r.sibling;else for(r=a.child;r!==null;)t|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=a,r=r.sibling;return a.subtreeFlags|=n,a.childLanes=t,e}function Im(a,e,t){var n=e.pendingProps;switch(ku(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qa(e),null;case 1:return qa(e),null;case 3:return t=e.stateNode,n=null,a!==null&&(n=a.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),St(le),Da(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(a===null||a.child===null)&&(gl(e)?kt(e):a===null||a.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Cu())),qa(e),null;case 26:var r=e.type,c=e.memoizedState;return a===null?(kt(e),c!==null?(qa(e),k1(e,c)):(qa(e),bo(e,r,null,n,t))):c?c!==a.memoizedState?(kt(e),qa(e),k1(e,c)):(qa(e),e.flags&=-16777217):(a=a.memoizedProps,a!==n&&kt(e),qa(e),bo(e,r,a,n,t)),null;case 27:if(Z(e),t=oa.current,r=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==n&&kt(e);else{if(!n){if(e.stateNode===null)throw Error(u(166));return qa(e),null}a=F.current,gl(e)?id(e):(a=z2(r,n,t),e.stateNode=a,kt(e))}return qa(e),null;case 5:if(Z(e),r=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==n&&kt(e);else{if(!n){if(e.stateNode===null)throw Error(u(166));return qa(e),null}if(c=F.current,gl(e))id(e);else{var m=os(oa.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof n.is=="string"?m.createElement("select",{is:n.is}):m.createElement("select"),n.multiple?c.multiple=!0:n.size&&(c.size=n.size);break;default:c=typeof n.is=="string"?m.createElement(r,{is:n.is}):m.createElement(r)}}c[me]=e,c[Ne]=n;a:for(m=e.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break a;for(;m.sibling===null;){if(m.return===null||m.return===e)break a;m=m.return}m.sibling.return=m.return,m=m.sibling}e.stateNode=c;a:switch(ve(c,r,n),r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break a;case"img":n=!0;break a;default:n=!1}n&&kt(e)}}return qa(e),bo(e,e.type,a===null?null:a.memoizedProps,e.pendingProps,t),null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==n&&kt(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(u(166));if(a=oa.current,gl(e)){if(a=e.stateNode,t=e.memoizedProps,n=null,r=ge,r!==null)switch(r.tag){case 27:case 5:n=r.memoizedProps}a[me]=e,a=!!(a.nodeValue===t||n!==null&&n.suppressHydrationWarning===!0||S2(a.nodeValue,t)),a||qt(e,!0)}else a=os(a).createTextNode(n),a[me]=e,e.stateNode=a}return qa(e),null;case 31:if(t=e.memoizedState,a===null||a.memoizedState!==null){if(n=gl(e),t!==null){if(a===null){if(!n)throw Error(u(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(557));a[me]=e}else Bn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;qa(e),a=!1}else t=Cu(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=t),a=!0;if(!a)return e.flags&256?(Re(e),e):(Re(e),null);if((e.flags&128)!==0)throw Error(u(558))}return qa(e),null;case 13:if(n=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(r=gl(e),n!==null&&n.dehydrated!==null){if(a===null){if(!r)throw Error(u(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(u(317));r[me]=e}else Bn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;qa(e),r=!1}else r=Cu(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=r),r=!0;if(!r)return e.flags&256?(Re(e),e):(Re(e),null)}return Re(e),(e.flags&128)!==0?(e.lanes=t,e):(t=n!==null,a=a!==null&&a.memoizedState!==null,t&&(n=e.child,r=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(r=n.alternate.memoizedState.cachePool.pool),c=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(c=n.memoizedState.cachePool.pool),c!==r&&(n.flags|=2048)),t!==a&&t&&(e.child.flags|=8192),Xr(e,e.updateQueue),qa(e),null);case 4:return Da(),a===null&&Lo(e.stateNode.containerInfo),qa(e),null;case 10:return St(e.type),qa(e),null;case 19:if(L(Ia),n=e.memoizedState,n===null)return qa(e),null;if(r=(e.flags&128)!==0,c=n.rendering,c===null)if(r)Ni(n,!1);else{if(Qa!==0||a!==null&&(a.flags&128)!==0)for(a=e.child;a!==null;){if(c=Rr(a),c!==null){for(e.flags|=128,Ni(n,!1),a=c.updateQueue,e.updateQueue=a,Xr(e,a),e.subtreeFlags=0,a=t,t=e.child;t!==null;)ad(t,a),t=t.sibling;return Q(Ia,Ia.current&1|2),Ca&&jt(e,n.treeForkCount),e.child}a=a.sibling}n.tail!==null&&$a()>Ir&&(e.flags|=128,r=!0,Ni(n,!1),e.lanes=4194304)}else{if(!r)if(a=Rr(c),a!==null){if(e.flags|=128,r=!0,a=a.updateQueue,e.updateQueue=a,Xr(e,a),Ni(n,!0),n.tail===null&&n.tailMode==="hidden"&&!c.alternate&&!Ca)return qa(e),null}else 2*$a()-n.renderingStartTime>Ir&&t!==536870912&&(e.flags|=128,r=!0,Ni(n,!1),e.lanes=4194304);n.isBackwards?(c.sibling=e.child,e.child=c):(a=n.last,a!==null?a.sibling=c:e.child=c,n.last=c)}return n.tail!==null?(a=n.tail,n.rendering=a,n.tail=a.sibling,n.renderingStartTime=$a(),a.sibling=null,t=Ia.current,Q(Ia,r?t&1|2:t&1),Ca&&jt(e,n.treeForkCount),a):(qa(e),null);case 22:case 23:return Re(e),Lu(),n=e.memoizedState!==null,a!==null?a.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(t&536870912)!==0&&(e.flags&128)===0&&(qa(e),e.subtreeFlags&6&&(e.flags|=8192)):qa(e),t=e.updateQueue,t!==null&&Xr(e,t.retryQueue),t=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(e.flags|=2048),a!==null&&L(zn),null;case 24:return t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),St(le),qa(e),null;case 25:return null;case 30:return null}throw Error(u(156,e.tag))}function a0(a,e){switch(ku(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return St(le),Da(),a=e.flags,(a&65536)!==0&&(a&128)===0?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return Z(e),null;case 31:if(e.memoizedState!==null){if(Re(e),e.alternate===null)throw Error(u(340));Bn()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 13:if(Re(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(u(340));Bn()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return L(Ia),null;case 4:return Da(),null;case 10:return St(e.type),null;case 22:case 23:return Re(e),Lu(),a!==null&&L(zn),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return St(le),null;case 25:return null;default:return null}}function T1(a,e){switch(ku(e),e.tag){case 3:St(le),Da();break;case 26:case 27:case 5:Z(e);break;case 4:Da();break;case 31:e.memoizedState!==null&&Re(e);break;case 13:Re(e);break;case 19:L(Ia);break;case 10:St(e.type);break;case 22:case 23:Re(e),Lu(),a!==null&&L(zn);break;case 24:St(le)}}function ki(a,e){try{var t=e.updateQueue,n=t!==null?t.lastEffect:null;if(n!==null){var r=n.next;t=r;do{if((t.tag&a)===a){n=void 0;var c=t.create,m=t.inst;n=c(),m.destroy=n}t=t.next}while(t!==r)}}catch(v){Ra(e,e.return,v)}}function Ft(a,e,t){try{var n=e.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var c=r.next;n=c;do{if((n.tag&a)===a){var m=n.inst,v=m.destroy;if(v!==void 0){m.destroy=void 0,r=e;var S=t,z=v;try{z()}catch(H){Ra(r,S,H)}}}n=n.next}while(n!==c)}}catch(H){Ra(e,e.return,H)}}function C1(a){var e=a.updateQueue;if(e!==null){var t=a.stateNode;try{vd(e,t)}catch(n){Ra(a,a.return,n)}}}function D1(a,e,t){t.props=On(a.type,a.memoizedProps),t.state=a.memoizedState;try{t.componentWillUnmount()}catch(n){Ra(a,e,n)}}function Ti(a,e){try{var t=a.ref;if(t!==null){switch(a.tag){case 26:case 27:case 5:var n=a.stateNode;break;case 30:n=a.stateNode;break;default:n=a.stateNode}typeof t=="function"?a.refCleanup=t(n):t.current=n}}catch(r){Ra(a,e,r)}}function ct(a,e){var t=a.ref,n=a.refCleanup;if(t!==null)if(typeof n=="function")try{n()}catch(r){Ra(a,e,r)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Ra(a,e,r)}else t.current=null}function B1(a){var e=a.type,t=a.memoizedProps,n=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&n.focus();break a;case"img":t.src?n.src=t.src:t.srcSet&&(n.srcset=t.srcSet)}}catch(r){Ra(a,a.return,r)}}function jo(a,e,t){try{var n=a.stateNode;S0(n,a.type,t,e),n[Ne]=e}catch(r){Ra(a,a.return,r)}}function w1(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&rn(a.type)||a.tag===4}function Mo(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||w1(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&rn(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function So(a,e,t){var n=a.tag;if(n===5||n===6)a=a.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(a,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(a),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=yt));else if(n!==4&&(n===27&&rn(a.type)&&(t=a.stateNode,e=null),a=a.child,a!==null))for(So(a,e,t),a=a.sibling;a!==null;)So(a,e,t),a=a.sibling}function Qr(a,e,t){var n=a.tag;if(n===5||n===6)a=a.stateNode,e?t.insertBefore(a,e):t.appendChild(a);else if(n!==4&&(n===27&&rn(a.type)&&(t=a.stateNode),a=a.child,a!==null))for(Qr(a,e,t),a=a.sibling;a!==null;)Qr(a,e,t),a=a.sibling}function K1(a){var e=a.stateNode,t=a.memoizedProps;try{for(var n=a.type,r=e.attributes;r.length;)e.removeAttributeNode(r[0]);ve(e,n,t),e[me]=a,e[Ne]=t}catch(c){Ra(a,a.return,c)}}var Tt=!1,se=!1,Ao=!1,z1=typeof WeakSet=="function"?WeakSet:Set,de=null;function e0(a,e){if(a=a.containerInfo,Jo=ps,a=qh(a),gu(a)){if("selectionStart"in a)var t={start:a.selectionStart,end:a.selectionEnd};else a:{t=(t=a.ownerDocument)&&t.defaultView||window;var n=t.getSelection&&t.getSelection();if(n&&n.rangeCount!==0){t=n.anchorNode;var r=n.anchorOffset,c=n.focusNode;n=n.focusOffset;try{t.nodeType,c.nodeType}catch{t=null;break a}var m=0,v=-1,S=-1,z=0,H=0,Y=a,E=null;e:for(;;){for(var P;Y!==t||r!==0&&Y.nodeType!==3||(v=m+r),Y!==c||n!==0&&Y.nodeType!==3||(S=m+n),Y.nodeType===3&&(m+=Y.nodeValue.length),(P=Y.firstChild)!==null;)E=Y,Y=P;for(;;){if(Y===a)break e;if(E===t&&++z===r&&(v=m),E===c&&++H===n&&(S=m),(P=Y.nextSibling)!==null)break;Y=E,E=Y.parentNode}Y=P}t=v===-1||S===-1?null:{start:v,end:S}}else t=null}t=t||{start:0,end:0}}else t=null;for(qo={focusedElem:a,selectionRange:t},ps=!1,de=e;de!==null;)if(e=de,a=e.child,(e.subtreeFlags&1028)!==0&&a!==null)a.return=e,de=a;else for(;de!==null;){switch(e=de,c=e.alternate,a=e.flags,e.tag){case 0:if((a&4)!==0&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(t=0;t<a.length;t++)r=a[t],r.ref.impl=r.nextImpl;break;case 11:case 15:break;case 1:if((a&1024)!==0&&c!==null){a=void 0,t=e,r=c.memoizedProps,c=c.memoizedState,n=t.stateNode;try{var aa=On(t.type,r);a=n.getSnapshotBeforeUpdate(aa,c),n.__reactInternalSnapshotBeforeUpdate=a}catch(sa){Ra(t,t.return,sa)}}break;case 3:if((a&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)Xo(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Xo(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(u(163))}if(a=e.sibling,a!==null){a.return=e.return,de=a;break}de=e.return}}function E1(a,e,t){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Dt(a,t),n&4&&ki(5,t);break;case 1:if(Dt(a,t),n&4)if(a=t.stateNode,e===null)try{a.componentDidMount()}catch(m){Ra(t,t.return,m)}else{var r=On(t.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(r,e,a.__reactInternalSnapshotBeforeUpdate)}catch(m){Ra(t,t.return,m)}}n&64&&C1(t),n&512&&Ti(t,t.return);break;case 3:if(Dt(a,t),n&64&&(a=t.updateQueue,a!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{vd(a,e)}catch(m){Ra(t,t.return,m)}}break;case 27:e===null&&n&4&&K1(t);case 26:case 5:Dt(a,t),e===null&&n&4&&B1(t),n&512&&Ti(t,t.return);break;case 12:Dt(a,t);break;case 31:Dt(a,t),n&4&&P1(a,t);break;case 13:Dt(a,t),n&4&&O1(a,t),n&64&&(a=t.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(t=c0.bind(null,t),B0(a,t))));break;case 22:if(n=t.memoizedState!==null||Tt,!n){e=e!==null&&e.memoizedState!==null||se,r=Tt;var c=se;Tt=n,(se=e)&&!c?Bt(a,t,(t.subtreeFlags&8772)!==0):Dt(a,t),Tt=r,se=c}break;case 30:break;default:Dt(a,t)}}function R1(a){var e=a.alternate;e!==null&&(a.alternate=null,R1(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&Fs(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var Va=null,Te=!1;function Ct(a,e,t){for(t=t.child;t!==null;)U1(a,e,t),t=t.sibling}function U1(a,e,t){if(ba&&typeof ba.onCommitFiberUnmount=="function")try{ba.onCommitFiberUnmount(ra,t)}catch{}switch(t.tag){case 26:se||ct(t,e),Ct(a,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:se||ct(t,e);var n=Va,r=Te;rn(t.type)&&(Va=t.stateNode,Te=!1),Ct(a,e,t),Ui(t.stateNode),Va=n,Te=r;break;case 5:se||ct(t,e);case 6:if(n=Va,r=Te,Va=null,Ct(a,e,t),Va=n,Te=r,Va!==null)if(Te)try{(Va.nodeType===9?Va.body:Va.nodeName==="HTML"?Va.ownerDocument.body:Va).removeChild(t.stateNode)}catch(c){Ra(t,e,c)}else try{Va.removeChild(t.stateNode)}catch(c){Ra(t,e,c)}break;case 18:Va!==null&&(Te?(a=Va,C2(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.stateNode),Ul(a)):C2(Va,t.stateNode));break;case 4:n=Va,r=Te,Va=t.stateNode.containerInfo,Te=!0,Ct(a,e,t),Va=n,Te=r;break;case 0:case 11:case 14:case 15:Ft(2,t,e),se||Ft(4,t,e),Ct(a,e,t);break;case 1:se||(ct(t,e),n=t.stateNode,typeof n.componentWillUnmount=="function"&&D1(t,e,n)),Ct(a,e,t);break;case 21:Ct(a,e,t);break;case 22:se=(n=se)||t.memoizedState!==null,Ct(a,e,t),se=n;break;default:Ct(a,e,t)}}function P1(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null))){a=a.dehydrated;try{Ul(a)}catch(t){Ra(e,e.return,t)}}}function O1(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{Ul(a)}catch(t){Ra(e,e.return,t)}}function t0(a){switch(a.tag){case 31:case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new z1),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new z1),e;default:throw Error(u(435,a.tag))}}function Wr(a,e){var t=t0(a);e.forEach(function(n){if(!t.has(n)){t.add(n);var r=h0.bind(null,a,n);n.then(r,r)}})}function Ce(a,e){var t=e.deletions;if(t!==null)for(var n=0;n<t.length;n++){var r=t[n],c=a,m=e,v=m;a:for(;v!==null;){switch(v.tag){case 27:if(rn(v.type)){Va=v.stateNode,Te=!1;break a}break;case 5:Va=v.stateNode,Te=!1;break a;case 3:case 4:Va=v.stateNode.containerInfo,Te=!0;break a}v=v.return}if(Va===null)throw Error(u(160));U1(c,m,r),Va=null,Te=!1,c=r.alternate,c!==null&&(c.return=null),r.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)G1(e,a),e=e.sibling}var lt=null;function G1(a,e){var t=a.alternate,n=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Ce(e,a),De(a),n&4&&(Ft(3,a,a.return),ki(3,a),Ft(5,a,a.return));break;case 1:Ce(e,a),De(a),n&512&&(se||t===null||ct(t,t.return)),n&64&&Tt&&(a=a.updateQueue,a!==null&&(n=a.callbacks,n!==null&&(t=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:var r=lt;if(Ce(e,a),De(a),n&512&&(se||t===null||ct(t,t.return)),n&4){var c=t!==null?t.memoizedState:null;if(n=a.memoizedState,t===null)if(n===null)if(a.stateNode===null){a:{n=a.type,t=a.memoizedProps,r=r.ownerDocument||r;e:switch(n){case"title":c=r.getElementsByTagName("title")[0],(!c||c[ai]||c[me]||c.namespaceURI==="http://www.w3.org/2000/svg"||c.hasAttribute("itemprop"))&&(c=r.createElement(n),r.head.insertBefore(c,r.querySelector("head > title"))),ve(c,n,t),c[me]=a,he(c),n=c;break a;case"link":var m=G2("link","href",r).get(n+(t.href||""));if(m){for(var v=0;v<m.length;v++)if(c=m[v],c.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&c.getAttribute("rel")===(t.rel==null?null:t.rel)&&c.getAttribute("title")===(t.title==null?null:t.title)&&c.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){m.splice(v,1);break e}}c=r.createElement(n),ve(c,n,t),r.head.appendChild(c);break;case"meta":if(m=G2("meta","content",r).get(n+(t.content||""))){for(v=0;v<m.length;v++)if(c=m[v],c.getAttribute("content")===(t.content==null?null:""+t.content)&&c.getAttribute("name")===(t.name==null?null:t.name)&&c.getAttribute("property")===(t.property==null?null:t.property)&&c.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&c.getAttribute("charset")===(t.charSet==null?null:t.charSet)){m.splice(v,1);break e}}c=r.createElement(n),ve(c,n,t),r.head.appendChild(c);break;default:throw Error(u(468,n))}c[me]=a,he(c),n=c}a.stateNode=n}else H2(r,a.type,a.stateNode);else a.stateNode=O2(r,n,a.memoizedProps);else c!==n?(c===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):c.count--,n===null?H2(r,a.type,a.stateNode):O2(r,n,a.memoizedProps)):n===null&&a.stateNode!==null&&jo(a,a.memoizedProps,t.memoizedProps)}break;case 27:Ce(e,a),De(a),n&512&&(se||t===null||ct(t,t.return)),t!==null&&n&4&&jo(a,a.memoizedProps,t.memoizedProps);break;case 5:if(Ce(e,a),De(a),n&512&&(se||t===null||ct(t,t.return)),a.flags&32){r=a.stateNode;try{il(r,"")}catch(aa){Ra(a,a.return,aa)}}n&4&&a.stateNode!=null&&(r=a.memoizedProps,jo(a,r,t!==null?t.memoizedProps:r)),n&1024&&(Ao=!0);break;case 6:if(Ce(e,a),De(a),n&4){if(a.stateNode===null)throw Error(u(162));n=a.memoizedProps,t=a.stateNode;try{t.nodeValue=n}catch(aa){Ra(a,a.return,aa)}}break;case 3:if(ds=null,r=lt,lt=cs(e.containerInfo),Ce(e,a),lt=r,De(a),n&4&&t!==null&&t.memoizedState.isDehydrated)try{Ul(e.containerInfo)}catch(aa){Ra(a,a.return,aa)}Ao&&(Ao=!1,H1(a));break;case 4:n=lt,lt=cs(a.stateNode.containerInfo),Ce(e,a),De(a),lt=n;break;case 12:Ce(e,a),De(a);break;case 31:Ce(e,a),De(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Wr(a,n)));break;case 13:Ce(e,a),De(a),a.child.flags&8192&&a.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Fr=$a()),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Wr(a,n)));break;case 22:r=a.memoizedState!==null;var S=t!==null&&t.memoizedState!==null,z=Tt,H=se;if(Tt=z||r,se=H||S,Ce(e,a),se=H,Tt=z,De(a),n&8192)a:for(e=a.stateNode,e._visibility=r?e._visibility&-2:e._visibility|1,r&&(t===null||S||Tt||se||Gn(a)),t=null,e=a;;){if(e.tag===5||e.tag===26){if(t===null){S=t=e;try{if(c=S.stateNode,r)m=c.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none";else{v=S.stateNode;var Y=S.memoizedProps.style,E=Y!=null&&Y.hasOwnProperty("display")?Y.display:null;v.style.display=E==null||typeof E=="boolean"?"":(""+E).trim()}}catch(aa){Ra(S,S.return,aa)}}}else if(e.tag===6){if(t===null){S=e;try{S.stateNode.nodeValue=r?"":S.memoizedProps}catch(aa){Ra(S,S.return,aa)}}}else if(e.tag===18){if(t===null){S=e;try{var P=S.stateNode;r?D2(P,!0):D2(S.stateNode,!1)}catch(aa){Ra(S,S.return,aa)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=a.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Wr(a,t))));break;case 19:Ce(e,a),De(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Wr(a,n)));break;case 30:break;case 21:break;default:Ce(e,a),De(a)}}function De(a){var e=a.flags;if(e&2){try{for(var t,n=a.return;n!==null;){if(w1(n)){t=n;break}n=n.return}if(t==null)throw Error(u(160));switch(t.tag){case 27:var r=t.stateNode,c=Mo(a);Qr(a,c,r);break;case 5:var m=t.stateNode;t.flags&32&&(il(m,""),t.flags&=-33);var v=Mo(a);Qr(a,v,m);break;case 3:case 4:var S=t.stateNode.containerInfo,z=Mo(a);So(a,z,S);break;default:throw Error(u(161))}}catch(H){Ra(a,a.return,H)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function H1(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;H1(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function Dt(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)E1(a,e.alternate,e),e=e.sibling}function Gn(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:Ft(4,e,e.return),Gn(e);break;case 1:ct(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&D1(e,e.return,t),Gn(e);break;case 27:Ui(e.stateNode);case 26:case 5:ct(e,e.return),Gn(e);break;case 22:e.memoizedState===null&&Gn(e);break;case 30:Gn(e);break;default:Gn(e)}a=a.sibling}}function Bt(a,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,r=a,c=e,m=c.flags;switch(c.tag){case 0:case 11:case 15:Bt(r,c,t),ki(4,c);break;case 1:if(Bt(r,c,t),n=c,r=n.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(z){Ra(n,n.return,z)}if(n=c,r=n.updateQueue,r!==null){var v=n.stateNode;try{var S=r.shared.hiddenCallbacks;if(S!==null)for(r.shared.hiddenCallbacks=null,r=0;r<S.length;r++)yd(S[r],v)}catch(z){Ra(n,n.return,z)}}t&&m&64&&C1(c),Ti(c,c.return);break;case 27:K1(c);case 26:case 5:Bt(r,c,t),t&&n===null&&m&4&&B1(c),Ti(c,c.return);break;case 12:Bt(r,c,t);break;case 31:Bt(r,c,t),t&&m&4&&P1(r,c);break;case 13:Bt(r,c,t),t&&m&4&&O1(r,c);break;case 22:c.memoizedState===null&&Bt(r,c,t),Ti(c,c.return);break;case 30:break;default:Bt(r,c,t)}e=e.sibling}}function xo(a,e){var t=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(a!=null&&a.refCount++,t!=null&&fi(t))}function No(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&fi(a))}function it(a,e,t,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)L1(a,e,t,n),e=e.sibling}function L1(a,e,t,n){var r=e.flags;switch(e.tag){case 0:case 11:case 15:it(a,e,t,n),r&2048&&ki(9,e);break;case 1:it(a,e,t,n);break;case 3:it(a,e,t,n),r&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&fi(a)));break;case 12:if(r&2048){it(a,e,t,n),a=e.stateNode;try{var c=e.memoizedProps,m=c.id,v=c.onPostCommit;typeof v=="function"&&v(m,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(S){Ra(e,e.return,S)}}else it(a,e,t,n);break;case 31:it(a,e,t,n);break;case 13:it(a,e,t,n);break;case 23:break;case 22:c=e.stateNode,m=e.alternate,e.memoizedState!==null?c._visibility&2?it(a,e,t,n):Ci(a,e):c._visibility&2?it(a,e,t,n):(c._visibility|=2,Nl(a,e,t,n,(e.subtreeFlags&10256)!==0||!1)),r&2048&&xo(m,e);break;case 24:it(a,e,t,n),r&2048&&No(e.alternate,e);break;default:it(a,e,t,n)}}function Nl(a,e,t,n,r){for(r=r&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=a,m=e,v=t,S=n,z=m.flags;switch(m.tag){case 0:case 11:case 15:Nl(c,m,v,S,r),ki(8,m);break;case 23:break;case 22:var H=m.stateNode;m.memoizedState!==null?H._visibility&2?Nl(c,m,v,S,r):Ci(c,m):(H._visibility|=2,Nl(c,m,v,S,r)),r&&z&2048&&xo(m.alternate,m);break;case 24:Nl(c,m,v,S,r),r&&z&2048&&No(m.alternate,m);break;default:Nl(c,m,v,S,r)}e=e.sibling}}function Ci(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=a,n=e,r=n.flags;switch(n.tag){case 22:Ci(t,n),r&2048&&xo(n.alternate,n);break;case 24:Ci(t,n),r&2048&&No(n.alternate,n);break;default:Ci(t,n)}e=e.sibling}}var Di=8192;function kl(a,e,t){if(a.subtreeFlags&Di)for(a=a.child;a!==null;)_1(a,e,t),a=a.sibling}function _1(a,e,t){switch(a.tag){case 26:kl(a,e,t),a.flags&Di&&a.memoizedState!==null&&_0(t,lt,a.memoizedState,a.memoizedProps);break;case 5:kl(a,e,t);break;case 3:case 4:var n=lt;lt=cs(a.stateNode.containerInfo),kl(a,e,t),lt=n;break;case 22:a.memoizedState===null&&(n=a.alternate,n!==null&&n.memoizedState!==null?(n=Di,Di=16777216,kl(a,e,t),Di=n):kl(a,e,t));break;default:kl(a,e,t)}}function Y1(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function Bi(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var n=e[t];de=n,q1(n,a)}Y1(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)J1(a),a=a.sibling}function J1(a){switch(a.tag){case 0:case 11:case 15:Bi(a),a.flags&2048&&Ft(9,a,a.return);break;case 3:Bi(a);break;case 12:Bi(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,$r(a)):Bi(a);break;default:Bi(a)}}function $r(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var n=e[t];de=n,q1(n,a)}Y1(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:Ft(8,e,e.return),$r(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,$r(e));break;default:$r(e)}a=a.sibling}}function q1(a,e){for(;de!==null;){var t=de;switch(t.tag){case 0:case 11:case 15:Ft(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var n=t.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:fi(t.memoizedState.cache)}if(n=t.child,n!==null)n.return=t,de=n;else a:for(t=a;de!==null;){n=de;var r=n.sibling,c=n.return;if(R1(n),n===t){de=null;break a}if(r!==null){r.return=c,de=r;break a}de=c}}}var n0={getCacheForType:function(a){var e=pe(le),t=e.data.get(a);return t===void 0&&(t=a(),e.data.set(a,t)),t},cacheSignal:function(){return pe(le).controller.signal}},l0=typeof WeakMap=="function"?WeakMap:Map,za=0,La=null,xa=null,ka=0,Ea=0,Ue=null,It=!1,Tl=!1,ko=!1,wt=0,Qa=0,an=0,Hn=0,To=0,Pe=0,Cl=0,wi=null,Be=null,Co=!1,Fr=0,V1=0,Ir=1/0,as=null,en=null,oe=0,tn=null,Dl=null,Kt=0,Do=0,Bo=null,Z1=null,Ki=0,wo=null;function Oe(){return(za&2)!==0&&ka!==0?ka&-ka:U.T!==null?Po():oh()}function X1(){if(Pe===0)if((ka&536870912)===0||Ca){var a=ur;ur<<=1,(ur&3932160)===0&&(ur=262144),Pe=a}else Pe=536870912;return a=Ee.current,a!==null&&(a.flags|=32),Pe}function we(a,e,t){(a===La&&(Ea===2||Ea===9)||a.cancelPendingCommit!==null)&&(Bl(a,0),nn(a,ka,Pe,!1)),Il(a,t),((za&2)===0||a!==La)&&(a===La&&((za&2)===0&&(Hn|=t),Qa===4&&nn(a,ka,Pe,!1)),ht(a))}function Q1(a,e,t){if((za&6)!==0)throw Error(u(327));var n=!t&&(e&127)===0&&(e&a.expiredLanes)===0||Fl(a,e),r=n?s0(a,e):zo(a,e,!0),c=n;do{if(r===0){Tl&&!n&&nn(a,e,0,!1);break}else{if(t=a.current.alternate,c&&!i0(t)){r=zo(a,e,!1),c=!1;continue}if(r===2){if(c=e,a.errorRecoveryDisabledLanes&c)var m=0;else m=a.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){e=m;a:{var v=a;r=wi;var S=v.current.memoizedState.isDehydrated;if(S&&(Bl(v,m).flags|=256),m=zo(v,m,!1),m!==2){if(ko&&!S){v.errorRecoveryDisabledLanes|=c,Hn|=c,r=4;break a}c=Be,Be=r,c!==null&&(Be===null?Be=c:Be.push.apply(Be,c))}r=m}if(c=!1,r!==2)continue}}if(r===1){Bl(a,0),nn(a,e,0,!0);break}a:{switch(n=a,c=r,c){case 0:case 1:throw Error(u(345));case 4:if((e&4194048)!==e)break;case 6:nn(n,e,Pe,!It);break a;case 2:Be=null;break;case 3:case 5:break;default:throw Error(u(329))}if((e&62914560)===e&&(r=Fr+300-$a(),10<r)){if(nn(n,e,Pe,!It),cr(n,0,!0)!==0)break a;Kt=e,n.timeoutHandle=k2(W1.bind(null,n,t,Be,as,Co,e,Pe,Hn,Cl,It,c,"Throttled",-0,0),r);break a}W1(n,t,Be,as,Co,e,Pe,Hn,Cl,It,c,null,-0,0)}}break}while(!0);ht(a)}function W1(a,e,t,n,r,c,m,v,S,z,H,Y,E,P){if(a.timeoutHandle=-1,Y=e.subtreeFlags,Y&8192||(Y&16785408)===16785408){Y={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:yt},_1(e,c,Y);var aa=(c&62914560)===c?Fr-$a():(c&4194048)===c?V1-$a():0;if(aa=Y0(Y,aa),aa!==null){Kt=c,a.cancelPendingCommit=aa(l2.bind(null,a,e,c,t,n,r,m,v,S,H,Y,null,E,P)),nn(a,c,m,!z);return}}l2(a,e,c,t,n,r,m,v,S)}function i0(a){for(var e=a;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var n=0;n<t.length;n++){var r=t[n],c=r.getSnapshot;r=r.value;try{if(!Ke(c(),r))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function nn(a,e,t,n){e&=~To,e&=~Hn,a.suspendedLanes|=e,a.pingedLanes&=~e,n&&(a.warmLanes|=e),n=a.expirationTimes;for(var r=e;0<r;){var c=31-Se(r),m=1<<c;n[c]=-1,r&=~m}t!==0&&rh(a,t,e)}function es(){return(za&6)===0?(zi(0),!1):!0}function Ko(){if(xa!==null){if(Ea===0)var a=xa.return;else a=xa,Mt=wn=null,Zu(a),jl=null,gi=0,a=xa;for(;a!==null;)T1(a.alternate,a),a=a.return;xa=null}}function Bl(a,e){var t=a.timeoutHandle;t!==-1&&(a.timeoutHandle=-1,N0(t)),t=a.cancelPendingCommit,t!==null&&(a.cancelPendingCommit=null,t()),Kt=0,Ko(),La=a,xa=t=bt(a.current,null),ka=e,Ea=0,Ue=null,It=!1,Tl=Fl(a,e),ko=!1,Cl=Pe=To=Hn=an=Qa=0,Be=wi=null,Co=!1,(e&8)!==0&&(e|=e&32);var n=a.entangledLanes;if(n!==0)for(a=a.entanglements,n&=e;0<n;){var r=31-Se(n),c=1<<r;e|=a[r],n&=~c}return wt=e,Sr(),t}function $1(a,e){ya=null,U.H=Ai,e===bl||e===Br?(e=fd(),Ea=3):e===Ru?(e=fd(),Ea=4):Ea=e===oo?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ue=e,xa===null&&(Qa=1,Jr(a,Ve(e,a.current)))}function F1(){var a=Ee.current;return a===null?!0:(ka&4194048)===ka?We===null:(ka&62914560)===ka||(ka&536870912)!==0?a===We:!1}function I1(){var a=U.H;return U.H=Ai,a===null?Ai:a}function a2(){var a=U.A;return U.A=n0,a}function ts(){Qa=4,It||(ka&4194048)!==ka&&Ee.current!==null||(Tl=!0),(an&134217727)===0&&(Hn&134217727)===0||La===null||nn(La,ka,Pe,!1)}function zo(a,e,t){var n=za;za|=2;var r=I1(),c=a2();(La!==a||ka!==e)&&(as=null,Bl(a,e)),e=!1;var m=Qa;a:do try{if(Ea!==0&&xa!==null){var v=xa,S=Ue;switch(Ea){case 8:Ko(),m=6;break a;case 3:case 2:case 9:case 6:Ee.current===null&&(e=!0);var z=Ea;if(Ea=0,Ue=null,wl(a,v,S,z),t&&Tl){m=0;break a}break;default:z=Ea,Ea=0,Ue=null,wl(a,v,S,z)}}r0(),m=Qa;break}catch(H){$1(a,H)}while(!0);return e&&a.shellSuspendCounter++,Mt=wn=null,za=n,U.H=r,U.A=c,xa===null&&(La=null,ka=0,Sr()),m}function r0(){for(;xa!==null;)e2(xa)}function s0(a,e){var t=za;za|=2;var n=I1(),r=a2();La!==a||ka!==e?(as=null,Ir=$a()+500,Bl(a,e)):Tl=Fl(a,e);a:do try{if(Ea!==0&&xa!==null){e=xa;var c=Ue;e:switch(Ea){case 1:Ea=0,Ue=null,wl(a,e,c,1);break;case 2:case 9:if(hd(c)){Ea=0,Ue=null,t2(e);break}e=function(){Ea!==2&&Ea!==9||La!==a||(Ea=7),ht(a)},c.then(e,e);break a;case 3:Ea=7;break a;case 4:Ea=5;break a;case 7:hd(c)?(Ea=0,Ue=null,t2(e)):(Ea=0,Ue=null,wl(a,e,c,7));break;case 5:var m=null;switch(xa.tag){case 26:m=xa.memoizedState;case 5:case 27:var v=xa;if(m?L2(m):v.stateNode.complete){Ea=0,Ue=null;var S=v.sibling;if(S!==null)xa=S;else{var z=v.return;z!==null?(xa=z,ns(z)):xa=null}break e}}Ea=0,Ue=null,wl(a,e,c,5);break;case 6:Ea=0,Ue=null,wl(a,e,c,6);break;case 8:Ko(),Qa=6;break a;default:throw Error(u(462))}}u0();break}catch(H){$1(a,H)}while(!0);return Mt=wn=null,U.H=n,U.A=r,za=t,xa!==null?0:(La=null,ka=0,Sr(),Qa)}function u0(){for(;xa!==null&&!ir();)e2(xa)}function e2(a){var e=N1(a.alternate,a,wt);a.memoizedProps=a.pendingProps,e===null?ns(a):xa=e}function t2(a){var e=a,t=e.alternate;switch(e.tag){case 15:case 0:e=b1(t,e,e.pendingProps,e.type,void 0,ka);break;case 11:e=b1(t,e,e.pendingProps,e.type.render,e.ref,ka);break;case 5:Zu(e);default:T1(t,e),e=xa=ad(e,wt),e=N1(t,e,wt)}a.memoizedProps=a.pendingProps,e===null?ns(a):xa=e}function wl(a,e,t,n){Mt=wn=null,Zu(e),jl=null,gi=0;var r=e.return;try{if(Wm(a,r,e,t,ka)){Qa=1,Jr(a,Ve(t,a.current)),xa=null;return}}catch(c){if(r!==null)throw xa=r,c;Qa=1,Jr(a,Ve(t,a.current)),xa=null;return}e.flags&32768?(Ca||n===1?a=!0:Tl||(ka&536870912)!==0?a=!1:(It=a=!0,(n===2||n===9||n===3||n===6)&&(n=Ee.current,n!==null&&n.tag===13&&(n.flags|=16384))),n2(e,a)):ns(e)}function ns(a){var e=a;do{if((e.flags&32768)!==0){n2(e,It);return}a=e.return;var t=Im(e.alternate,e,wt);if(t!==null){xa=t;return}if(e=e.sibling,e!==null){xa=e;return}xa=e=a}while(e!==null);Qa===0&&(Qa=5)}function n2(a,e){do{var t=a0(a.alternate,a);if(t!==null){t.flags&=32767,xa=t;return}if(t=a.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(a=a.sibling,a!==null)){xa=a;return}xa=a=t}while(a!==null);Qa=6,xa=null}function l2(a,e,t,n,r,c,m,v,S){a.cancelPendingCommit=null;do ls();while(oe!==0);if((za&6)!==0)throw Error(u(327));if(e!==null){if(e===a.current)throw Error(u(177));if(c=e.lanes|e.childLanes,c|=ju,Lf(a,t,c,m,v,S),a===La&&(xa=La=null,ka=0),Dl=e,tn=a,Kt=t,Do=c,Bo=r,Z1=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,d0($n,function(){return o2(),null})):(a.callbackNode=null,a.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=U.T,U.T=null,r=W.p,W.p=2,m=za,za|=4;try{e0(a,e,t)}finally{za=m,W.p=r,U.T=n}}oe=1,i2(),r2(),s2()}}function i2(){if(oe===1){oe=0;var a=tn,e=Dl,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=U.T,U.T=null;var n=W.p;W.p=2;var r=za;za|=4;try{G1(e,a);var c=qo,m=qh(a.containerInfo),v=c.focusedElem,S=c.selectionRange;if(m!==v&&v&&v.ownerDocument&&Jh(v.ownerDocument.documentElement,v)){if(S!==null&&gu(v)){var z=S.start,H=S.end;if(H===void 0&&(H=z),"selectionStart"in v)v.selectionStart=z,v.selectionEnd=Math.min(H,v.value.length);else{var Y=v.ownerDocument||document,E=Y&&Y.defaultView||window;if(E.getSelection){var P=E.getSelection(),aa=v.textContent.length,sa=Math.min(S.start,aa),Ga=S.end===void 0?sa:Math.min(S.end,aa);!P.extend&&sa>Ga&&(m=Ga,Ga=sa,sa=m);var T=Yh(v,sa),N=Yh(v,Ga);if(T&&N&&(P.rangeCount!==1||P.anchorNode!==T.node||P.anchorOffset!==T.offset||P.focusNode!==N.node||P.focusOffset!==N.offset)){var K=Y.createRange();K.setStart(T.node,T.offset),P.removeAllRanges(),sa>Ga?(P.addRange(K),P.extend(N.node,N.offset)):(K.setEnd(N.node,N.offset),P.addRange(K))}}}}for(Y=[],P=v;P=P.parentNode;)P.nodeType===1&&Y.push({element:P,left:P.scrollLeft,top:P.scrollTop});for(typeof v.focus=="function"&&v.focus(),v=0;v<Y.length;v++){var _=Y[v];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}ps=!!Jo,qo=Jo=null}finally{za=r,W.p=n,U.T=t}}a.current=e,oe=2}}function r2(){if(oe===2){oe=0;var a=tn,e=Dl,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=U.T,U.T=null;var n=W.p;W.p=2;var r=za;za|=4;try{E1(a,e.alternate,e)}finally{za=r,W.p=n,U.T=t}}oe=3}}function s2(){if(oe===4||oe===3){oe=0,_e();var a=tn,e=Dl,t=Kt,n=Z1;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?oe=5:(oe=0,Dl=tn=null,u2(a,a.pendingLanes));var r=a.pendingLanes;if(r===0&&(en=null),Ws(t),e=e.stateNode,ba&&typeof ba.onCommitFiberRoot=="function")try{ba.onCommitFiberRoot(ra,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=U.T,r=W.p,W.p=2,U.T=null;try{for(var c=a.onRecoverableError,m=0;m<n.length;m++){var v=n[m];c(v.value,{componentStack:v.stack})}}finally{U.T=e,W.p=r}}(Kt&3)!==0&&ls(),ht(a),r=a.pendingLanes,(t&261930)!==0&&(r&42)!==0?a===wo?Ki++:(Ki=0,wo=a):Ki=0,zi(0)}}function u2(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,fi(e)))}function ls(){return i2(),r2(),s2(),o2()}function o2(){if(oe!==5)return!1;var a=tn,e=Do;Do=0;var t=Ws(Kt),n=U.T,r=W.p;try{W.p=32>t?32:t,U.T=null,t=Bo,Bo=null;var c=tn,m=Kt;if(oe=0,Dl=tn=null,Kt=0,(za&6)!==0)throw Error(u(331));var v=za;if(za|=4,J1(c.current),L1(c,c.current,m,t),za=v,zi(0,!1),ba&&typeof ba.onPostCommitFiberRoot=="function")try{ba.onPostCommitFiberRoot(ra,c)}catch{}return!0}finally{W.p=r,U.T=n,u2(a,e)}}function c2(a,e,t){e=Ve(t,e),e=uo(a.stateNode,e,2),a=Qt(a,e,2),a!==null&&(Il(a,2),ht(a))}function Ra(a,e,t){if(a.tag===3)c2(a,a,t);else for(;e!==null;){if(e.tag===3){c2(e,a,t);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(en===null||!en.has(n))){a=Ve(t,a),t=h1(2),n=Qt(e,t,2),n!==null&&(d1(t,n,e,a),Il(n,2),ht(n));break}}e=e.return}}function Eo(a,e,t){var n=a.pingCache;if(n===null){n=a.pingCache=new l0;var r=new Set;n.set(e,r)}else r=n.get(e),r===void 0&&(r=new Set,n.set(e,r));r.has(t)||(ko=!0,r.add(t),a=o0.bind(null,a,e,t),e.then(a,a))}function o0(a,e,t){var n=a.pingCache;n!==null&&n.delete(e),a.pingedLanes|=a.suspendedLanes&t,a.warmLanes&=~t,La===a&&(ka&t)===t&&(Qa===4||Qa===3&&(ka&62914560)===ka&&300>$a()-Fr?(za&2)===0&&Bl(a,0):To|=t,Cl===ka&&(Cl=0)),ht(a)}function h2(a,e){e===0&&(e=ih()),a=Cn(a,e),a!==null&&(Il(a,e),ht(a))}function c0(a){var e=a.memoizedState,t=0;e!==null&&(t=e.retryLane),h2(a,t)}function h0(a,e){var t=0;switch(a.tag){case 31:case 13:var n=a.stateNode,r=a.memoizedState;r!==null&&(t=r.retryLane);break;case 19:n=a.stateNode;break;case 22:n=a.stateNode._retryCache;break;default:throw Error(u(314))}n!==null&&n.delete(e),h2(a,t)}function d0(a,e){return Xl(a,e)}var is=null,Kl=null,Ro=!1,rs=!1,Uo=!1,ln=0;function ht(a){a!==Kl&&a.next===null&&(Kl===null?is=Kl=a:Kl=Kl.next=a),rs=!0,Ro||(Ro=!0,m0())}function zi(a,e){if(!Uo&&rs){Uo=!0;do for(var t=!1,n=is;n!==null;){if(a!==0){var r=n.pendingLanes;if(r===0)var c=0;else{var m=n.suspendedLanes,v=n.pingedLanes;c=(1<<31-Se(42|a)+1)-1,c&=r&~(m&~v),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(t=!0,g2(n,c))}else c=ka,c=cr(n,n===La?c:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(c&3)===0||Fl(n,c)||(t=!0,g2(n,c));n=n.next}while(t);Uo=!1}}function f0(){d2()}function d2(){rs=Ro=!1;var a=0;ln!==0&&x0()&&(a=ln);for(var e=$a(),t=null,n=is;n!==null;){var r=n.next,c=f2(n,e);c===0?(n.next=null,t===null?is=r:t.next=r,r===null&&(Kl=t)):(t=n,(a!==0||(c&3)!==0)&&(rs=!0)),n=r}oe!==0&&oe!==5||zi(a),ln!==0&&(ln=0)}function f2(a,e){for(var t=a.suspendedLanes,n=a.pingedLanes,r=a.expirationTimes,c=a.pendingLanes&-62914561;0<c;){var m=31-Se(c),v=1<<m,S=r[m];S===-1?((v&t)===0||(v&n)!==0)&&(r[m]=Hf(v,e)):S<=e&&(a.expiredLanes|=v),c&=~v}if(e=La,t=ka,t=cr(a,a===e?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n=a.callbackNode,t===0||a===e&&(Ea===2||Ea===9)||a.cancelPendingCommit!==null)return n!==null&&n!==null&&Ql(n),a.callbackNode=null,a.callbackPriority=0;if((t&3)===0||Fl(a,t)){if(e=t&-t,e===a.callbackPriority)return e;switch(n!==null&&Ql(n),Ws(t)){case 2:case 8:t=Wn;break;case 32:t=$n;break;case 268435456:t=Fn;break;default:t=$n}return n=m2.bind(null,a),t=Xl(t,n),a.callbackPriority=e,a.callbackNode=t,e}return n!==null&&n!==null&&Ql(n),a.callbackPriority=2,a.callbackNode=null,2}function m2(a,e){if(oe!==0&&oe!==5)return a.callbackNode=null,a.callbackPriority=0,null;var t=a.callbackNode;if(ls()&&a.callbackNode!==t)return null;var n=ka;return n=cr(a,a===La?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n===0?null:(Q1(a,n,e),f2(a,$a()),a.callbackNode!=null&&a.callbackNode===t?m2.bind(null,a):null)}function g2(a,e){if(ls())return null;Q1(a,e,!0)}function m0(){k0(function(){(za&6)!==0?Xl(Wl,f0):d2()})}function Po(){if(ln===0){var a=yl;a===0&&(a=sr,sr<<=1,(sr&261888)===0&&(sr=256)),ln=a}return ln}function p2(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:mr(""+a)}function y2(a,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,a.id&&t.setAttribute("form",a.id),e.parentNode.insertBefore(t,e),a=new FormData(a),t.parentNode.removeChild(t),a}function g0(a,e,t,n,r){if(e==="submit"&&t&&t.stateNode===r){var c=p2((r[Ne]||null).action),m=n.submitter;m&&(e=(e=m[Ne]||null)?p2(e.formAction):m.getAttribute("formAction"),e!==null&&(c=e,m=null));var v=new vr("action","action",null,n,r);a.push({event:v,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(ln!==0){var S=m?y2(r,m):new FormData(r);to(t,{pending:!0,data:S,method:r.method,action:c},null,S)}}else typeof c=="function"&&(v.preventDefault(),S=m?y2(r,m):new FormData(r),to(t,{pending:!0,data:S,method:r.method,action:c},c,S))},currentTarget:r}]})}}for(var Oo=0;Oo<bu.length;Oo++){var Go=bu[Oo],p0=Go.toLowerCase(),y0=Go[0].toUpperCase()+Go.slice(1);nt(p0,"on"+y0)}nt(Xh,"onAnimationEnd"),nt(Qh,"onAnimationIteration"),nt(Wh,"onAnimationStart"),nt("dblclick","onDoubleClick"),nt("focusin","onFocus"),nt("focusout","onBlur"),nt(zm,"onTransitionRun"),nt(Em,"onTransitionStart"),nt(Rm,"onTransitionCancel"),nt($h,"onTransitionEnd"),nl("onMouseEnter",["mouseout","mouseover"]),nl("onMouseLeave",["mouseout","mouseover"]),nl("onPointerEnter",["pointerout","pointerover"]),nl("onPointerLeave",["pointerout","pointerover"]),xn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),xn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),xn("onBeforeInput",["compositionend","keypress","textInput","paste"]),xn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),xn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),xn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ei="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),v0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ei));function v2(a,e){e=(e&4)!==0;for(var t=0;t<a.length;t++){var n=a[t],r=n.event;n=n.listeners;a:{var c=void 0;if(e)for(var m=n.length-1;0<=m;m--){var v=n[m],S=v.instance,z=v.currentTarget;if(v=v.listener,S!==c&&r.isPropagationStopped())break a;c=v,r.currentTarget=z;try{c(r)}catch(H){Mr(H)}r.currentTarget=null,c=S}else for(m=0;m<n.length;m++){if(v=n[m],S=v.instance,z=v.currentTarget,v=v.listener,S!==c&&r.isPropagationStopped())break a;c=v,r.currentTarget=z;try{c(r)}catch(H){Mr(H)}r.currentTarget=null,c=S}}}}function Na(a,e){var t=e[$s];t===void 0&&(t=e[$s]=new Set);var n=a+"__bubble";t.has(n)||(b2(e,a,2,!1),t.add(n))}function Ho(a,e,t){var n=0;e&&(n|=4),b2(t,a,n,e)}var ss="_reactListening"+Math.random().toString(36).slice(2);function Lo(a){if(!a[ss]){a[ss]=!0,dh.forEach(function(t){t!=="selectionchange"&&(v0.has(t)||Ho(t,!1,a),Ho(t,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[ss]||(e[ss]=!0,Ho("selectionchange",!1,e))}}function b2(a,e,t,n){switch(X2(e)){case 2:var r=V0;break;case 8:r=Z0;break;default:r=tc}t=r.bind(null,e,t,a),r=void 0,!ru||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),n?r!==void 0?a.addEventListener(e,t,{capture:!0,passive:r}):a.addEventListener(e,t,!0):r!==void 0?a.addEventListener(e,t,{passive:r}):a.addEventListener(e,t,!1)}function _o(a,e,t,n,r){var c=n;if((e&1)===0&&(e&2)===0&&n!==null)a:for(;;){if(n===null)return;var m=n.tag;if(m===3||m===4){var v=n.stateNode.containerInfo;if(v===r)break;if(m===4)for(m=n.return;m!==null;){var S=m.tag;if((S===3||S===4)&&m.stateNode.containerInfo===r)return;m=m.return}for(;v!==null;){if(m=al(v),m===null)return;if(S=m.tag,S===5||S===6||S===26||S===27){n=c=m;continue a}v=v.parentNode}}n=n.return}xh(function(){var z=c,H=lu(t),Y=[];a:{var E=Fh.get(a);if(E!==void 0){var P=vr,aa=a;switch(a){case"keypress":if(pr(t)===0)break a;case"keydown":case"keyup":P=hm;break;case"focusin":aa="focus",P=cu;break;case"focusout":aa="blur",P=cu;break;case"beforeblur":case"afterblur":P=cu;break;case"click":if(t.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":P=Th;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":P=If;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":P=mm;break;case Xh:case Qh:case Wh:P=tm;break;case $h:P=pm;break;case"scroll":case"scrollend":P=$f;break;case"wheel":P=vm;break;case"copy":case"cut":case"paste":P=lm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":P=Dh;break;case"toggle":case"beforetoggle":P=jm}var sa=(e&4)!==0,Ga=!sa&&(a==="scroll"||a==="scrollend"),T=sa?E!==null?E+"Capture":null:E;sa=[];for(var N=z,K;N!==null;){var _=N;if(K=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||K===null||T===null||(_=ti(N,T),_!=null&&sa.push(Ri(N,_,K))),Ga)break;N=N.return}0<sa.length&&(E=new P(E,aa,null,t,H),Y.push({event:E,listeners:sa}))}}if((e&7)===0){a:{if(E=a==="mouseover"||a==="pointerover",P=a==="mouseout"||a==="pointerout",E&&t!==nu&&(aa=t.relatedTarget||t.fromElement)&&(al(aa)||aa[In]))break a;if((P||E)&&(E=H.window===H?H:(E=H.ownerDocument)?E.defaultView||E.parentWindow:window,P?(aa=t.relatedTarget||t.toElement,P=z,aa=aa?al(aa):null,aa!==null&&(Ga=d(aa),sa=aa.tag,aa!==Ga||sa!==5&&sa!==27&&sa!==6)&&(aa=null)):(P=null,aa=z),P!==aa)){if(sa=Th,_="onMouseLeave",T="onMouseEnter",N="mouse",(a==="pointerout"||a==="pointerover")&&(sa=Dh,_="onPointerLeave",T="onPointerEnter",N="pointer"),Ga=P==null?E:ei(P),K=aa==null?E:ei(aa),E=new sa(_,N+"leave",P,t,H),E.target=Ga,E.relatedTarget=K,_=null,al(H)===z&&(sa=new sa(T,N+"enter",aa,t,H),sa.target=K,sa.relatedTarget=Ga,_=sa),Ga=_,P&&aa)e:{for(sa=b0,T=P,N=aa,K=0,_=T;_;_=sa(_))K++;_=0;for(var ia=N;ia;ia=sa(ia))_++;for(;0<K-_;)T=sa(T),K--;for(;0<_-K;)N=sa(N),_--;for(;K--;){if(T===N||N!==null&&T===N.alternate){sa=T;break e}T=sa(T),N=sa(N)}sa=null}else sa=null;P!==null&&j2(Y,E,P,sa,!1),aa!==null&&Ga!==null&&j2(Y,Ga,aa,sa,!0)}}a:{if(E=z?ei(z):window,P=E.nodeName&&E.nodeName.toLowerCase(),P==="select"||P==="input"&&E.type==="file")var wa=Ph;else if(Rh(E))if(Oh)wa=Bm;else{wa=Cm;var na=Tm}else P=E.nodeName,!P||P.toLowerCase()!=="input"||E.type!=="checkbox"&&E.type!=="radio"?z&&tu(z.elementType)&&(wa=Ph):wa=Dm;if(wa&&(wa=wa(a,z))){Uh(Y,wa,t,H);break a}na&&na(a,E,z),a==="focusout"&&z&&E.type==="number"&&z.memoizedProps.value!=null&&eu(E,"number",E.value)}switch(na=z?ei(z):window,a){case"focusin":(Rh(na)||na.contentEditable==="true")&&(ol=na,pu=z,ci=null);break;case"focusout":ci=pu=ol=null;break;case"mousedown":yu=!0;break;case"contextmenu":case"mouseup":case"dragend":yu=!1,Vh(Y,t,H);break;case"selectionchange":if(Km)break;case"keydown":case"keyup":Vh(Y,t,H)}var ja;if(du)a:{switch(a){case"compositionstart":var Ta="onCompositionStart";break a;case"compositionend":Ta="onCompositionEnd";break a;case"compositionupdate":Ta="onCompositionUpdate";break a}Ta=void 0}else ul?zh(a,t)&&(Ta="onCompositionEnd"):a==="keydown"&&t.keyCode===229&&(Ta="onCompositionStart");Ta&&(Bh&&t.locale!=="ko"&&(ul||Ta!=="onCompositionStart"?Ta==="onCompositionEnd"&&ul&&(ja=Nh()):(_t=H,su="value"in _t?_t.value:_t.textContent,ul=!0)),na=us(z,Ta),0<na.length&&(Ta=new Ch(Ta,a,null,t,H),Y.push({event:Ta,listeners:na}),ja?Ta.data=ja:(ja=Eh(t),ja!==null&&(Ta.data=ja)))),(ja=Sm?Am(a,t):xm(a,t))&&(Ta=us(z,"onBeforeInput"),0<Ta.length&&(na=new Ch("onBeforeInput","beforeinput",null,t,H),Y.push({event:na,listeners:Ta}),na.data=ja)),g0(Y,a,z,t,H)}v2(Y,e)})}function Ri(a,e,t){return{instance:a,listener:e,currentTarget:t}}function us(a,e){for(var t=e+"Capture",n=[];a!==null;){var r=a,c=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||c===null||(r=ti(a,t),r!=null&&n.unshift(Ri(a,r,c)),r=ti(a,e),r!=null&&n.push(Ri(a,r,c))),a.tag===3)return n;a=a.return}return[]}function b0(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function j2(a,e,t,n,r){for(var c=e._reactName,m=[];t!==null&&t!==n;){var v=t,S=v.alternate,z=v.stateNode;if(v=v.tag,S!==null&&S===n)break;v!==5&&v!==26&&v!==27||z===null||(S=z,r?(z=ti(t,c),z!=null&&m.unshift(Ri(t,z,S))):r||(z=ti(t,c),z!=null&&m.push(Ri(t,z,S)))),t=t.return}m.length!==0&&a.push({event:e,listeners:m})}var j0=/\r\n?/g,M0=/\u0000|\uFFFD/g;function M2(a){return(typeof a=="string"?a:""+a).replace(j0,`
`).replace(M0,"")}function S2(a,e){return e=M2(e),M2(a)===e}function Oa(a,e,t,n,r,c){switch(t){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||il(a,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&il(a,""+n);break;case"className":dr(a,"class",n);break;case"tabIndex":dr(a,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":dr(a,t,n);break;case"style":Sh(a,n,c);break;case"data":if(e!=="object"){dr(a,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||t!=="href")){a.removeAttribute(t);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(t);break}n=mr(""+n),a.setAttribute(t,n);break;case"action":case"formAction":if(typeof n=="function"){a.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(t==="formAction"?(e!=="input"&&Oa(a,e,"name",r.name,r,null),Oa(a,e,"formEncType",r.formEncType,r,null),Oa(a,e,"formMethod",r.formMethod,r,null),Oa(a,e,"formTarget",r.formTarget,r,null)):(Oa(a,e,"encType",r.encType,r,null),Oa(a,e,"method",r.method,r,null),Oa(a,e,"target",r.target,r,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(t);break}n=mr(""+n),a.setAttribute(t,n);break;case"onClick":n!=null&&(a.onclick=yt);break;case"onScroll":n!=null&&Na("scroll",a);break;case"onScrollEnd":n!=null&&Na("scrollend",a);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(u(61));if(t=n.__html,t!=null){if(r.children!=null)throw Error(u(60));a.innerHTML=t}}break;case"multiple":a.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":a.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){a.removeAttribute("xlink:href");break}t=mr(""+n),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,""+n):a.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,""):a.removeAttribute(t);break;case"capture":case"download":n===!0?a.setAttribute(t,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,n):a.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?a.setAttribute(t,n):a.removeAttribute(t);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?a.removeAttribute(t):a.setAttribute(t,n);break;case"popover":Na("beforetoggle",a),Na("toggle",a),hr(a,"popover",n);break;case"xlinkActuate":pt(a,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":pt(a,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":pt(a,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":pt(a,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":pt(a,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":pt(a,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":pt(a,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":pt(a,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":pt(a,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":hr(a,"is",n);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=Qf.get(t)||t,hr(a,t,n))}}function Yo(a,e,t,n,r,c){switch(t){case"style":Sh(a,n,c);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(u(61));if(t=n.__html,t!=null){if(r.children!=null)throw Error(u(60));a.innerHTML=t}}break;case"children":typeof n=="string"?il(a,n):(typeof n=="number"||typeof n=="bigint")&&il(a,""+n);break;case"onScroll":n!=null&&Na("scroll",a);break;case"onScrollEnd":n!=null&&Na("scrollend",a);break;case"onClick":n!=null&&(a.onclick=yt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!fh.hasOwnProperty(t))a:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),e=t.slice(2,r?t.length-7:void 0),c=a[Ne]||null,c=c!=null?c[t]:null,typeof c=="function"&&a.removeEventListener(e,c,r),typeof n=="function")){typeof c!="function"&&c!==null&&(t in a?a[t]=null:a.hasAttribute(t)&&a.removeAttribute(t)),a.addEventListener(e,n,r);break a}t in a?a[t]=n:n===!0?a.setAttribute(t,""):hr(a,t,n)}}}function ve(a,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Na("error",a),Na("load",a);var n=!1,r=!1,c;for(c in t)if(t.hasOwnProperty(c)){var m=t[c];if(m!=null)switch(c){case"src":n=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,e));default:Oa(a,e,c,m,t,null)}}r&&Oa(a,e,"srcSet",t.srcSet,t,null),n&&Oa(a,e,"src",t.src,t,null);return;case"input":Na("invalid",a);var v=c=m=r=null,S=null,z=null;for(n in t)if(t.hasOwnProperty(n)){var H=t[n];if(H!=null)switch(n){case"name":r=H;break;case"type":m=H;break;case"checked":S=H;break;case"defaultChecked":z=H;break;case"value":c=H;break;case"defaultValue":v=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(u(137,e));break;default:Oa(a,e,n,H,t,null)}}vh(a,c,v,S,z,m,r,!1);return;case"select":Na("invalid",a),n=m=c=null;for(r in t)if(t.hasOwnProperty(r)&&(v=t[r],v!=null))switch(r){case"value":c=v;break;case"defaultValue":m=v;break;case"multiple":n=v;default:Oa(a,e,r,v,t,null)}e=c,t=m,a.multiple=!!n,e!=null?ll(a,!!n,e,!1):t!=null&&ll(a,!!n,t,!0);return;case"textarea":Na("invalid",a),c=r=n=null;for(m in t)if(t.hasOwnProperty(m)&&(v=t[m],v!=null))switch(m){case"value":n=v;break;case"defaultValue":r=v;break;case"children":c=v;break;case"dangerouslySetInnerHTML":if(v!=null)throw Error(u(91));break;default:Oa(a,e,m,v,t,null)}jh(a,n,r,c);return;case"option":for(S in t)t.hasOwnProperty(S)&&(n=t[S],n!=null)&&(S==="selected"?a.selected=n&&typeof n!="function"&&typeof n!="symbol":Oa(a,e,S,n,t,null));return;case"dialog":Na("beforetoggle",a),Na("toggle",a),Na("cancel",a),Na("close",a);break;case"iframe":case"object":Na("load",a);break;case"video":case"audio":for(n=0;n<Ei.length;n++)Na(Ei[n],a);break;case"image":Na("error",a),Na("load",a);break;case"details":Na("toggle",a);break;case"embed":case"source":case"link":Na("error",a),Na("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(z in t)if(t.hasOwnProperty(z)&&(n=t[z],n!=null))switch(z){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,e));default:Oa(a,e,z,n,t,null)}return;default:if(tu(e)){for(H in t)t.hasOwnProperty(H)&&(n=t[H],n!==void 0&&Yo(a,e,H,n,t,void 0));return}}for(v in t)t.hasOwnProperty(v)&&(n=t[v],n!=null&&Oa(a,e,v,n,t,null))}function S0(a,e,t,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,c=null,m=null,v=null,S=null,z=null,H=null;for(P in t){var Y=t[P];if(t.hasOwnProperty(P)&&Y!=null)switch(P){case"checked":break;case"value":break;case"defaultValue":S=Y;default:n.hasOwnProperty(P)||Oa(a,e,P,null,n,Y)}}for(var E in n){var P=n[E];if(Y=t[E],n.hasOwnProperty(E)&&(P!=null||Y!=null))switch(E){case"type":c=P;break;case"name":r=P;break;case"checked":z=P;break;case"defaultChecked":H=P;break;case"value":m=P;break;case"defaultValue":v=P;break;case"children":case"dangerouslySetInnerHTML":if(P!=null)throw Error(u(137,e));break;default:P!==Y&&Oa(a,e,E,P,n,Y)}}au(a,m,v,S,z,H,c,r);return;case"select":P=m=v=E=null;for(c in t)if(S=t[c],t.hasOwnProperty(c)&&S!=null)switch(c){case"value":break;case"multiple":P=S;default:n.hasOwnProperty(c)||Oa(a,e,c,null,n,S)}for(r in n)if(c=n[r],S=t[r],n.hasOwnProperty(r)&&(c!=null||S!=null))switch(r){case"value":E=c;break;case"defaultValue":v=c;break;case"multiple":m=c;default:c!==S&&Oa(a,e,r,c,n,S)}e=v,t=m,n=P,E!=null?ll(a,!!t,E,!1):!!n!=!!t&&(e!=null?ll(a,!!t,e,!0):ll(a,!!t,t?[]:"",!1));return;case"textarea":P=E=null;for(v in t)if(r=t[v],t.hasOwnProperty(v)&&r!=null&&!n.hasOwnProperty(v))switch(v){case"value":break;case"children":break;default:Oa(a,e,v,null,n,r)}for(m in n)if(r=n[m],c=t[m],n.hasOwnProperty(m)&&(r!=null||c!=null))switch(m){case"value":E=r;break;case"defaultValue":P=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(u(91));break;default:r!==c&&Oa(a,e,m,r,n,c)}bh(a,E,P);return;case"option":for(var aa in t)E=t[aa],t.hasOwnProperty(aa)&&E!=null&&!n.hasOwnProperty(aa)&&(aa==="selected"?a.selected=!1:Oa(a,e,aa,null,n,E));for(S in n)E=n[S],P=t[S],n.hasOwnProperty(S)&&E!==P&&(E!=null||P!=null)&&(S==="selected"?a.selected=E&&typeof E!="function"&&typeof E!="symbol":Oa(a,e,S,E,n,P));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var sa in t)E=t[sa],t.hasOwnProperty(sa)&&E!=null&&!n.hasOwnProperty(sa)&&Oa(a,e,sa,null,n,E);for(z in n)if(E=n[z],P=t[z],n.hasOwnProperty(z)&&E!==P&&(E!=null||P!=null))switch(z){case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(u(137,e));break;default:Oa(a,e,z,E,n,P)}return;default:if(tu(e)){for(var Ga in t)E=t[Ga],t.hasOwnProperty(Ga)&&E!==void 0&&!n.hasOwnProperty(Ga)&&Yo(a,e,Ga,void 0,n,E);for(H in n)E=n[H],P=t[H],!n.hasOwnProperty(H)||E===P||E===void 0&&P===void 0||Yo(a,e,H,E,n,P);return}}for(var T in t)E=t[T],t.hasOwnProperty(T)&&E!=null&&!n.hasOwnProperty(T)&&Oa(a,e,T,null,n,E);for(Y in n)E=n[Y],P=t[Y],!n.hasOwnProperty(Y)||E===P||E==null&&P==null||Oa(a,e,Y,E,n,P)}function A2(a){switch(a){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function A0(){if(typeof performance.getEntriesByType=="function"){for(var a=0,e=0,t=performance.getEntriesByType("resource"),n=0;n<t.length;n++){var r=t[n],c=r.transferSize,m=r.initiatorType,v=r.duration;if(c&&v&&A2(m)){for(m=0,v=r.responseEnd,n+=1;n<t.length;n++){var S=t[n],z=S.startTime;if(z>v)break;var H=S.transferSize,Y=S.initiatorType;H&&A2(Y)&&(S=S.responseEnd,m+=H*(S<v?1:(v-z)/(S-z)))}if(--n,e+=8*(c+m)/(r.duration/1e3),a++,10<a)break}}if(0<a)return e/a/1e6}return navigator.connection&&(a=navigator.connection.downlink,typeof a=="number")?a:5}var Jo=null,qo=null;function os(a){return a.nodeType===9?a:a.ownerDocument}function x2(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function N2(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function Vo(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Zo=null;function x0(){var a=window.event;return a&&a.type==="popstate"?a===Zo?!1:(Zo=a,!0):(Zo=null,!1)}var k2=typeof setTimeout=="function"?setTimeout:void 0,N0=typeof clearTimeout=="function"?clearTimeout:void 0,T2=typeof Promise=="function"?Promise:void 0,k0=typeof queueMicrotask=="function"?queueMicrotask:typeof T2<"u"?function(a){return T2.resolve(null).then(a).catch(T0)}:k2;function T0(a){setTimeout(function(){throw a})}function rn(a){return a==="head"}function C2(a,e){var t=e,n=0;do{var r=t.nextSibling;if(a.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(n===0){a.removeChild(r),Ul(e);return}n--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")n++;else if(t==="html")Ui(a.ownerDocument.documentElement);else if(t==="head"){t=a.ownerDocument.head,Ui(t);for(var c=t.firstChild;c;){var m=c.nextSibling,v=c.nodeName;c[ai]||v==="SCRIPT"||v==="STYLE"||v==="LINK"&&c.rel.toLowerCase()==="stylesheet"||t.removeChild(c),c=m}}else t==="body"&&Ui(a.ownerDocument.body);t=r}while(t);Ul(e)}function D2(a,e){var t=a;a=0;do{var n=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),n&&n.nodeType===8)if(t=n.data,t==="/$"){if(a===0)break;a--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||a++;t=n}while(t)}function Xo(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Xo(t),Fs(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}a.removeChild(t)}}function C0(a,e,t,n){for(;a.nodeType===1;){var r=t;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(n){if(!a[ai])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(c=a.getAttribute("rel"),c==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(c!==r.rel||a.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||a.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||a.getAttribute("title")!==(r.title==null?null:r.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(c=a.getAttribute("src"),(c!==(r.src==null?null:r.src)||a.getAttribute("type")!==(r.type==null?null:r.type)||a.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&c&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var c=r.name==null?null:""+r.name;if(r.type==="hidden"&&a.getAttribute("name")===c)return a}else return a;if(a=$e(a.nextSibling),a===null)break}return null}function D0(a,e,t){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!t||(a=$e(a.nextSibling),a===null))return null;return a}function B2(a,e){for(;a.nodeType!==8;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!e||(a=$e(a.nextSibling),a===null))return null;return a}function Qo(a){return a.data==="$?"||a.data==="$~"}function Wo(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState!=="loading"}function B0(a,e){var t=a.ownerDocument;if(a.data==="$~")a._reactRetry=e;else if(a.data!=="$?"||t.readyState!=="loading")e();else{var n=function(){e(),t.removeEventListener("DOMContentLoaded",n)};t.addEventListener("DOMContentLoaded",n),a._reactRetry=n}}function $e(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return a}var $o=null;function w2(a){a=a.nextSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="/$"||t==="/&"){if(e===0)return $e(a.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}a=a.nextSibling}return null}function K2(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return a;e--}else t!=="/$"&&t!=="/&"||e++}a=a.previousSibling}return null}function z2(a,e,t){switch(e=os(t),a){case"html":if(a=e.documentElement,!a)throw Error(u(452));return a;case"head":if(a=e.head,!a)throw Error(u(453));return a;case"body":if(a=e.body,!a)throw Error(u(454));return a;default:throw Error(u(451))}}function Ui(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Fs(a)}var Fe=new Map,E2=new Set;function cs(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var zt=W.d;W.d={f:w0,r:K0,D:z0,C:E0,L:R0,m:U0,X:O0,S:P0,M:G0};function w0(){var a=zt.f(),e=es();return a||e}function K0(a){var e=el(a);e!==null&&e.tag===5&&e.type==="form"?$d(e):zt.r(a)}var zl=typeof document>"u"?null:document;function R2(a,e,t){var n=zl;if(n&&typeof e=="string"&&e){var r=Je(e);r='link[rel="'+a+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),E2.has(r)||(E2.add(r),a={rel:a,crossOrigin:t,href:e},n.querySelector(r)===null&&(e=n.createElement("link"),ve(e,"link",a),he(e),n.head.appendChild(e)))}}function z0(a){zt.D(a),R2("dns-prefetch",a,null)}function E0(a,e){zt.C(a,e),R2("preconnect",a,e)}function R0(a,e,t){zt.L(a,e,t);var n=zl;if(n&&a&&e){var r='link[rel="preload"][as="'+Je(e)+'"]';e==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+Je(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+Je(t.imageSizes)+'"]')):r+='[href="'+Je(a)+'"]';var c=r;switch(e){case"style":c=El(a);break;case"script":c=Rl(a)}Fe.has(c)||(a=j({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:a,as:e},t),Fe.set(c,a),n.querySelector(r)!==null||e==="style"&&n.querySelector(Pi(c))||e==="script"&&n.querySelector(Oi(c))||(e=n.createElement("link"),ve(e,"link",a),he(e),n.head.appendChild(e)))}}function U0(a,e){zt.m(a,e);var t=zl;if(t&&a){var n=e&&typeof e.as=="string"?e.as:"script",r='link[rel="modulepreload"][as="'+Je(n)+'"][href="'+Je(a)+'"]',c=r;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Rl(a)}if(!Fe.has(c)&&(a=j({rel:"modulepreload",href:a},e),Fe.set(c,a),t.querySelector(r)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Oi(c)))return}n=t.createElement("link"),ve(n,"link",a),he(n),t.head.appendChild(n)}}}function P0(a,e,t){zt.S(a,e,t);var n=zl;if(n&&a){var r=tl(n).hoistableStyles,c=El(a);e=e||"default";var m=r.get(c);if(!m){var v={loading:0,preload:null};if(m=n.querySelector(Pi(c)))v.loading=5;else{a=j({rel:"stylesheet",href:a,"data-precedence":e},t),(t=Fe.get(c))&&Fo(a,t);var S=m=n.createElement("link");he(S),ve(S,"link",a),S._p=new Promise(function(z,H){S.onload=z,S.onerror=H}),S.addEventListener("load",function(){v.loading|=1}),S.addEventListener("error",function(){v.loading|=2}),v.loading|=4,hs(m,e,n)}m={type:"stylesheet",instance:m,count:1,state:v},r.set(c,m)}}}function O0(a,e){zt.X(a,e);var t=zl;if(t&&a){var n=tl(t).hoistableScripts,r=Rl(a),c=n.get(r);c||(c=t.querySelector(Oi(r)),c||(a=j({src:a,async:!0},e),(e=Fe.get(r))&&Io(a,e),c=t.createElement("script"),he(c),ve(c,"link",a),t.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},n.set(r,c))}}function G0(a,e){zt.M(a,e);var t=zl;if(t&&a){var n=tl(t).hoistableScripts,r=Rl(a),c=n.get(r);c||(c=t.querySelector(Oi(r)),c||(a=j({src:a,async:!0,type:"module"},e),(e=Fe.get(r))&&Io(a,e),c=t.createElement("script"),he(c),ve(c,"link",a),t.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},n.set(r,c))}}function U2(a,e,t,n){var r=(r=oa.current)?cs(r):null;if(!r)throw Error(u(446));switch(a){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=El(t.href),t=tl(r).hoistableStyles,n=t.get(e),n||(n={type:"style",instance:null,count:0,state:null},t.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){a=El(t.href);var c=tl(r).hoistableStyles,m=c.get(a);if(m||(r=r.ownerDocument||r,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(a,m),(c=r.querySelector(Pi(a)))&&!c._p&&(m.instance=c,m.state.loading=5),Fe.has(a)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Fe.set(a,t),c||H0(r,a,t,m.state))),e&&n===null)throw Error(u(528,""));return m}if(e&&n!==null)throw Error(u(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Rl(t),t=tl(r).hoistableScripts,n=t.get(e),n||(n={type:"script",instance:null,count:0,state:null},t.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,a))}}function El(a){return'href="'+Je(a)+'"'}function Pi(a){return'link[rel="stylesheet"]['+a+"]"}function P2(a){return j({},a,{"data-precedence":a.precedence,precedence:null})}function H0(a,e,t,n){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=a.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),ve(e,"link",t),he(e),a.head.appendChild(e))}function Rl(a){return'[src="'+Je(a)+'"]'}function Oi(a){return"script[async]"+a}function O2(a,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var n=a.querySelector('style[data-href~="'+Je(t.href)+'"]');if(n)return e.instance=n,he(n),n;var r=j({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return n=(a.ownerDocument||a).createElement("style"),he(n),ve(n,"style",r),hs(n,t.precedence,a),e.instance=n;case"stylesheet":r=El(t.href);var c=a.querySelector(Pi(r));if(c)return e.state.loading|=4,e.instance=c,he(c),c;n=P2(t),(r=Fe.get(r))&&Fo(n,r),c=(a.ownerDocument||a).createElement("link"),he(c);var m=c;return m._p=new Promise(function(v,S){m.onload=v,m.onerror=S}),ve(c,"link",n),e.state.loading|=4,hs(c,t.precedence,a),e.instance=c;case"script":return c=Rl(t.src),(r=a.querySelector(Oi(c)))?(e.instance=r,he(r),r):(n=t,(r=Fe.get(c))&&(n=j({},t),Io(n,r)),a=a.ownerDocument||a,r=a.createElement("script"),he(r),ve(r,"link",n),a.head.appendChild(r),e.instance=r);case"void":return null;default:throw Error(u(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,hs(n,t.precedence,a));return e.instance}function hs(a,e,t){for(var n=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=n.length?n[n.length-1]:null,c=r,m=0;m<n.length;m++){var v=n[m];if(v.dataset.precedence===e)c=v;else if(c!==r)break}c?c.parentNode.insertBefore(a,c.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(a,e.firstChild))}function Fo(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function Io(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var ds=null;function G2(a,e,t){if(ds===null){var n=new Map,r=ds=new Map;r.set(t,n)}else r=ds,n=r.get(t),n||(n=new Map,r.set(t,n));if(n.has(a))return n;for(n.set(a,null),t=t.getElementsByTagName(a),r=0;r<t.length;r++){var c=t[r];if(!(c[ai]||c[me]||a==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(e)||"";m=a+m;var v=n.get(m);v?v.push(c):n.set(m,[c])}}return n}function H2(a,e,t){a=a.ownerDocument||a,a.head.insertBefore(t,e==="title"?a.querySelector("head > title"):null)}function L0(a,e,t){if(t===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(a=e.disabled,typeof e.precedence=="string"&&a==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function L2(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}function _0(a,e,t,n){if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var r=El(n.href),c=e.querySelector(Pi(r));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=fs.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=c,he(c);return}c=e.ownerDocument||e,n=P2(n),(r=Fe.get(r))&&Fo(n,r),c=c.createElement("link"),he(c);var m=c;m._p=new Promise(function(v,S){m.onload=v,m.onerror=S}),ve(c,"link",n),t.instance=c}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=fs.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}var ac=0;function Y0(a,e){return a.stylesheets&&a.count===0&&gs(a,a.stylesheets),0<a.count||0<a.imgCount?function(t){var n=setTimeout(function(){if(a.stylesheets&&gs(a,a.stylesheets),a.unsuspend){var c=a.unsuspend;a.unsuspend=null,c()}},6e4+e);0<a.imgBytes&&ac===0&&(ac=62500*A0());var r=setTimeout(function(){if(a.waitingForImages=!1,a.count===0&&(a.stylesheets&&gs(a,a.stylesheets),a.unsuspend)){var c=a.unsuspend;a.unsuspend=null,c()}},(a.imgBytes>ac?50:800)+e);return a.unsuspend=t,function(){a.unsuspend=null,clearTimeout(n),clearTimeout(r)}}:null}function fs(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)gs(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var ms=null;function gs(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,ms=new Map,e.forEach(J0,a),ms=null,fs.call(a))}function J0(a,e){if(!(e.state.loading&4)){var t=ms.get(a);if(t)var n=t.get(null);else{t=new Map,ms.set(a,t);for(var r=a.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<r.length;c++){var m=r[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(t.set(m.dataset.precedence,m),n=m)}n&&t.set(null,n)}r=e.instance,m=r.getAttribute("data-precedence"),c=t.get(m)||n,c===n&&t.set(null,r),t.set(m,r),this.count++,n=fs.bind(this),r.addEventListener("load",n),r.addEventListener("error",n),c?c.parentNode.insertBefore(r,c.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(r,a.firstChild)),e.state.loading|=4}}var Gi={$$typeof:O,Provider:null,Consumer:null,_currentValue:la,_currentValue2:la,_threadCount:0};function q0(a,e,t,n,r,c,m,v,S){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xs(0),this.hiddenUpdates=Xs(null),this.identifierPrefix=n,this.onUncaughtError=r,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=S,this.incompleteTransitions=new Map}function _2(a,e,t,n,r,c,m,v,S,z,H,Y){return a=new q0(a,e,t,m,S,z,H,Y,v),e=1,c===!0&&(e|=24),c=ze(3,null,null,e),a.current=c,c.stateNode=a,e=Ku(),e.refCount++,a.pooledCache=e,e.refCount++,c.memoizedState={element:n,isDehydrated:t,cache:e},Uu(c),a}function Y2(a){return a?(a=dl,a):dl}function J2(a,e,t,n,r,c){r=Y2(r),n.context===null?n.context=r:n.pendingContext=r,n=Xt(e),n.payload={element:t},c=c===void 0?null:c,c!==null&&(n.callback=c),t=Qt(a,n,e),t!==null&&(we(t,a,e),yi(t,a,e))}function q2(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var t=a.retryLane;a.retryLane=t!==0&&t<e?t:e}}function ec(a,e){q2(a,e),(a=a.alternate)&&q2(a,e)}function V2(a){if(a.tag===13||a.tag===31){var e=Cn(a,67108864);e!==null&&we(e,a,67108864),ec(a,67108864)}}function Z2(a){if(a.tag===13||a.tag===31){var e=Oe();e=Qs(e);var t=Cn(a,e);t!==null&&we(t,a,e),ec(a,e)}}var ps=!0;function V0(a,e,t,n){var r=U.T;U.T=null;var c=W.p;try{W.p=2,tc(a,e,t,n)}finally{W.p=c,U.T=r}}function Z0(a,e,t,n){var r=U.T;U.T=null;var c=W.p;try{W.p=8,tc(a,e,t,n)}finally{W.p=c,U.T=r}}function tc(a,e,t,n){if(ps){var r=nc(n);if(r===null)_o(a,e,n,ys,t),Q2(a,n);else if(Q0(r,a,e,t,n))n.stopPropagation();else if(Q2(a,n),e&4&&-1<X0.indexOf(a)){for(;r!==null;){var c=el(r);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=An(c.pendingLanes);if(m!==0){var v=c;for(v.pendingLanes|=2,v.entangledLanes|=2;m;){var S=1<<31-Se(m);v.entanglements[1]|=S,m&=~S}ht(c),(za&6)===0&&(Ir=$a()+500,zi(0))}}break;case 31:case 13:v=Cn(c,2),v!==null&&we(v,c,2),es(),ec(c,2)}if(c=nc(n),c===null&&_o(a,e,n,ys,t),c===r)break;r=c}r!==null&&n.stopPropagation()}else _o(a,e,n,null,t)}}function nc(a){return a=lu(a),lc(a)}var ys=null;function lc(a){if(ys=null,a=al(a),a!==null){var e=d(a);if(e===null)a=null;else{var t=e.tag;if(t===13){if(a=f(e),a!==null)return a;a=null}else if(t===31){if(a=g(e),a!==null)return a;a=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return ys=a,null}function X2(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mn()){case Wl:return 2;case Wn:return 8;case $n:case rr:return 32;case Fn:return 268435456;default:return 32}default:return 32}}var ic=!1,sn=null,un=null,on=null,Hi=new Map,Li=new Map,cn=[],X0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Q2(a,e){switch(a){case"focusin":case"focusout":sn=null;break;case"dragenter":case"dragleave":un=null;break;case"mouseover":case"mouseout":on=null;break;case"pointerover":case"pointerout":Hi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Li.delete(e.pointerId)}}function _i(a,e,t,n,r,c){return a===null||a.nativeEvent!==c?(a={blockedOn:e,domEventName:t,eventSystemFlags:n,nativeEvent:c,targetContainers:[r]},e!==null&&(e=el(e),e!==null&&V2(e)),a):(a.eventSystemFlags|=n,e=a.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),a)}function Q0(a,e,t,n,r){switch(e){case"focusin":return sn=_i(sn,a,e,t,n,r),!0;case"dragenter":return un=_i(un,a,e,t,n,r),!0;case"mouseover":return on=_i(on,a,e,t,n,r),!0;case"pointerover":var c=r.pointerId;return Hi.set(c,_i(Hi.get(c)||null,a,e,t,n,r)),!0;case"gotpointercapture":return c=r.pointerId,Li.set(c,_i(Li.get(c)||null,a,e,t,n,r)),!0}return!1}function W2(a){var e=al(a.target);if(e!==null){var t=d(e);if(t!==null){if(e=t.tag,e===13){if(e=f(t),e!==null){a.blockedOn=e,ch(a.priority,function(){Z2(t)});return}}else if(e===31){if(e=g(t),e!==null){a.blockedOn=e,ch(a.priority,function(){Z2(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){a.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}a.blockedOn=null}function vs(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var t=nc(a.nativeEvent);if(t===null){t=a.nativeEvent;var n=new t.constructor(t.type,t);nu=n,t.target.dispatchEvent(n),nu=null}else return e=el(t),e!==null&&V2(e),a.blockedOn=t,!1;e.shift()}return!0}function $2(a,e,t){vs(a)&&t.delete(e)}function W0(){ic=!1,sn!==null&&vs(sn)&&(sn=null),un!==null&&vs(un)&&(un=null),on!==null&&vs(on)&&(on=null),Hi.forEach($2),Li.forEach($2)}function bs(a,e){a.blockedOn===e&&(a.blockedOn=null,ic||(ic=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,W0)))}var js=null;function F2(a){js!==a&&(js=a,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){js===a&&(js=null);for(var e=0;e<a.length;e+=3){var t=a[e],n=a[e+1],r=a[e+2];if(typeof n!="function"){if(lc(n||t)===null)continue;break}var c=el(t);c!==null&&(a.splice(e,3),e-=3,to(c,{pending:!0,data:r,method:t.method,action:n},n,r))}}))}function Ul(a){function e(S){return bs(S,a)}sn!==null&&bs(sn,a),un!==null&&bs(un,a),on!==null&&bs(on,a),Hi.forEach(e),Li.forEach(e);for(var t=0;t<cn.length;t++){var n=cn[t];n.blockedOn===a&&(n.blockedOn=null)}for(;0<cn.length&&(t=cn[0],t.blockedOn===null);)W2(t),t.blockedOn===null&&cn.shift();if(t=(a.ownerDocument||a).$$reactFormReplay,t!=null)for(n=0;n<t.length;n+=3){var r=t[n],c=t[n+1],m=r[Ne]||null;if(typeof c=="function")m||F2(t);else if(m){var v=null;if(c&&c.hasAttribute("formAction")){if(r=c,m=c[Ne]||null)v=m.formAction;else if(lc(r)!==null)continue}else v=m.action;typeof v=="function"?t[n+1]=v:(t.splice(n,3),n-=3),F2(t)}}}function I2(){function a(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return r=m})},focusReset:"manual",scroll:"manual"})}function e(){r!==null&&(r(),r=null),n||setTimeout(t,20)}function t(){if(!n&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,r=null;return navigation.addEventListener("navigate",a),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){n=!0,navigation.removeEventListener("navigate",a),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),r!==null&&(r(),r=null)}}}function rc(a){this._internalRoot=a}Ms.prototype.render=rc.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(u(409));var t=e.current,n=Oe();J2(t,n,a,e,null,null)},Ms.prototype.unmount=rc.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;J2(a.current,2,null,a,null,null),es(),e[In]=null}};function Ms(a){this._internalRoot=a}Ms.prototype.unstable_scheduleHydration=function(a){if(a){var e=oh();a={blockedOn:null,target:a,priority:e};for(var t=0;t<cn.length&&e!==0&&e<cn[t].priority;t++);cn.splice(t,0,a),t===0&&W2(a)}};var a7=o.version;if(a7!=="19.2.3")throw Error(u(527,a7,"19.2.3"));W.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(u(188)):(a=Object.keys(a).join(","),Error(u(268,a)));return a=y(e),a=a!==null?b(a):null,a=a===null?null:a.stateNode,a};var $0={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:U,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ss=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ss.isDisabled&&Ss.supportsFiber)try{ra=Ss.inject($0),ba=Ss}catch{}}return Ji.createRoot=function(a,e){if(!h(a))throw Error(u(299));var t=!1,n="",r=s1,c=u1,m=o1;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(r=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(m=e.onRecoverableError)),e=_2(a,1,!1,null,null,t,n,null,r,c,m,I2),a[In]=e.current,Lo(a),new rc(e)},Ji.hydrateRoot=function(a,e,t){if(!h(a))throw Error(u(299));var n=!1,r="",c=s1,m=u1,v=o1,S=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(c=t.onUncaughtError),t.onCaughtError!==void 0&&(m=t.onCaughtError),t.onRecoverableError!==void 0&&(v=t.onRecoverableError),t.formState!==void 0&&(S=t.formState)),e=_2(a,1,!0,e,t??null,n,r,S,c,m,v,I2),e.context=Y2(null),t=e.current,n=Oe(),n=Qs(n),r=Xt(n),r.callback=null,Qt(t,r,n),t=n,e.current.lanes=t,Il(e,t),ht(e),a[In]=e.current,Lo(a),new Ms(e)},Ji.version="19.2.3",Ji}var c7;function u8(){if(c7)return oc.exports;c7=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(o){console.error(o)}}return i(),oc.exports=s8(),oc.exports}var o8=u8();function h7(i,o){try{const l=window.localStorage.getItem(i);return l?JSON.parse(l):o}catch(l){return console.warn(`Could not read "${i}":`,l),o}}function kc(i,o){const[l,u]=w.useState(()=>h7(i,o)),h=w.useRef(l),d=w.useRef(o),f=w.useCallback(g=>{const p=g instanceof Function?g(h.current):g;h.current=p,u(p);try{window.localStorage.setItem(i,JSON.stringify(p))}catch(y){console.warn(`Could not save "${i}":`,y)}},[i]);return w.useEffect(()=>{const g=p=>{p.key!==i&&p.key!==null||(h.current=h7(i,d.current),u(h.current))};return window.addEventListener("storage",g),()=>window.removeEventListener("storage",g)},[i]),[l,f]}const c8=`Mumbai|Maharashtra|19.073|72.883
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
Chiknayakanhalli|Karnataka|13.416|76.621`,h8=`Andorra|Andorra|42.5|1.517|Europe/Andorra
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
Harare|Zimbabwe|-17.833|31.05|Africa/Harare`,Yl={name:"New Delhi",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},d8=[{id:"new-delhi",name:"New Delhi",country:"India",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"mumbai",name:"Mumbai",country:"India",latitude:19.076,longitude:72.8777,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"kolkata",name:"Kolkata",country:"India",latitude:22.5726,longitude:88.3639,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"chennai",name:"Chennai",country:"India",latitude:13.0827,longitude:80.2707,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"bangalore",name:"Bangalore",country:"India",latitude:12.9716,longitude:77.5946,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"hyderabad",name:"Hyderabad",country:"India",latitude:17.385,longitude:78.4867,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ahmedabad",name:"Ahmedabad",country:"India",latitude:23.0225,longitude:72.5714,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"pune",name:"Pune",country:"India",latitude:18.5204,longitude:73.8567,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"jaipur",name:"Jaipur",country:"India",latitude:26.9124,longitude:75.7873,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"lucknow",name:"Lucknow",country:"India",latitude:26.8467,longitude:80.9462,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"varanasi",name:"Varanasi",country:"India",latitude:25.3176,longitude:82.9739,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ujjain",name:"Ujjain",country:"India",latitude:23.1765,longitude:75.7885,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"patna",name:"Patna",country:"India",latitude:25.5941,longitude:85.1376,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"karachi",name:"Karachi",country:"Pakistan",latitude:24.8607,longitude:67.0011,timezone:"Asia/Karachi",timezoneOffset:5},{id:"lahore",name:"Lahore",country:"Pakistan",latitude:31.5497,longitude:74.3436,timezone:"Asia/Karachi",timezoneOffset:5},{id:"islamabad",name:"Islamabad",country:"Pakistan",latitude:33.6844,longitude:73.0479,timezone:"Asia/Karachi",timezoneOffset:5},{id:"dhaka",name:"Dhaka",country:"Bangladesh",latitude:23.8103,longitude:90.4125,timezone:"Asia/Dhaka",timezoneOffset:6},{id:"kathmandu",name:"Kathmandu",country:"Nepal",latitude:27.7172,longitude:85.324,timezone:"Asia/Kathmandu",timezoneOffset:5.75},{id:"colombo",name:"Colombo",country:"Sri Lanka",latitude:6.9271,longitude:79.8612,timezone:"Asia/Colombo",timezoneOffset:5.5},{id:"dubai",name:"Dubai",country:"UAE",latitude:25.2048,longitude:55.2708,timezone:"Asia/Dubai",timezoneOffset:4},{id:"riyadh",name:"Riyadh",country:"Saudi Arabia",latitude:24.7136,longitude:46.6753,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"mecca",name:"Mecca",country:"Saudi Arabia",latitude:21.4225,longitude:39.8262,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"singapore",name:"Singapore",country:"Singapore",latitude:1.3521,longitude:103.8198,timezone:"Asia/Singapore",timezoneOffset:8},{id:"kuala-lumpur",name:"Kuala Lumpur",country:"Malaysia",latitude:3.139,longitude:101.6869,timezone:"Asia/Kuala_Lumpur",timezoneOffset:8},{id:"jakarta",name:"Jakarta",country:"Indonesia",latitude:-6.2088,longitude:106.8456,timezone:"Asia/Jakarta",timezoneOffset:7},{id:"london",name:"London",country:"UK",latitude:51.5074,longitude:-.1278,timezone:"Europe/London",timezoneOffset:0},{id:"new-york",name:"New York",country:"USA",latitude:40.7128,longitude:-74.006,timezone:"America/New_York",timezoneOffset:-5},{id:"los-angeles",name:"Los Angeles",country:"USA",latitude:34.0522,longitude:-118.2437,timezone:"America/Los_Angeles",timezoneOffset:-8},{id:"toronto",name:"Toronto",country:"Canada",latitude:43.6532,longitude:-79.3832,timezone:"America/Toronto",timezoneOffset:-5},{id:"sydney",name:"Sydney",country:"Australia",latitude:-33.8688,longitude:151.2093,timezone:"Australia/Sydney",timezoneOffset:11},{id:"melbourne",name:"Melbourne",country:"Australia",latitude:-37.8136,longitude:144.9631,timezone:"Australia/Melbourne",timezoneOffset:11},{id:"johannesburg",name:"Johannesburg",country:"South Africa",latitude:-26.2041,longitude:28.0473,timezone:"Africa/Johannesburg",timezoneOffset:2},{id:"nairobi",name:"Nairobi",country:"Kenya",latitude:-1.2921,longitude:36.8219,timezone:"Africa/Nairobi",timezoneOffset:3}],d7={bengaluru:"bangalore",bangalore:"bengaluru",bombay:"mumbai",calcutta:"kolkata",madras:"chennai",gurgaon:"gurugram",gurugram:"gurgaon",allahabad:"prayagraj",prayagraj:"allahabad",baroda:"vadodara",mysore:"mysuru",mysuru:"mysore",panjim:"panaji",madgaon:"margao",trivandrum:"thiruvananthapuram",poona:"pune",benares:"varanasi",banaras:"varanasi",kashi:"varanasi",cochin:"kochi",kochi:"cochin",calicut:"kozhikode",mangalore:"mangaluru",mangaluru:"mangalore",pondicherry:"puducherry",simla:"shimla",vizag:"visakhapatnam",makkah:"mecca",madinah:"medina"},f8=`Panaji|Goa|15.499|73.828
Margao|Goa|15.273|73.958
Ponda|Goa|15.403|74.015
Bicholim|Goa|15.589|73.947
Canacona|Goa|15.01|74.05
Curchorem|Goa|15.263|74.109`,m8=`Medina|Saudi Arabia|24.469|39.611|Asia/Riyadh
Jeddah|Saudi Arabia|21.543|39.173|Asia/Riyadh
Abu Dhabi|United Arab Emirates|24.454|54.377|Asia/Dubai
Sharjah|United Arab Emirates|25.346|55.421|Asia/Dubai
Birmingham|Britain (UK)|52.486|-1.89|Europe/London
Manchester|Britain (UK)|53.481|-2.242|Europe/London
San Francisco|United States|37.775|-122.419|America/Los_Angeles
Houston|United States|29.76|-95.37|America/Chicago
Washington|United States|38.907|-77.037|America/New_York`,Bs=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function lf(i,o=new Date){try{const l=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:i,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(o).map(u=>[u.type,Number(u.value)]));return Math.round((Date.UTC(l.year,l.month-1,l.day,l.hour,l.minute)-o.getTime())/9e5)/4}catch{return 0}}let fc=null;function g8(){if(fc)return fc;const i=new Set,o=[],l=h=>{const d=`${Bs(h.name)}|${Math.round(h.latitude)}|${Math.round(h.longitude)}`;i.has(d)||(i.add(d),o.push({place:h,name:Bs(h.name),region:Bs(h.country)}))};d8.forEach(l);const u=(h,d)=>h.split(`
`).forEach(f=>{const[g,p,y,b,j=d??"UTC"]=f.split("|");l({id:`${g}-${y}-${b}`,name:g,country:d?`${p}, India`:p,latitude:Number(y),longitude:Number(b),timezone:j,timezoneOffset:d?5.5:NaN})});return u(f8,"Asia/Kolkata"),u(c8,"Asia/Kolkata"),u(m8),u(h8),fc=o}function p8(i,o=12){const l=Bs(i);if(!l)return[];const u=[l,...d7[l]?[d7[l]]:[]],h=d=>Math.min(...u.map(f=>d.name===f?0:d.name.startsWith(f)?1:` ${d.name}`.includes(` ${f}`)?2:d.region.startsWith(f)?3:d.name.includes(f)?4:` ${d.region}`.includes(` ${f}`)?5:9));return g8().map((d,f)=>({f:d,i:f,s:h(d)})).filter(d=>d.s<9).sort((d,f)=>d.s-f.s||d.i-f.i).slice(0,o).map(({f:{place:d}})=>Number.isNaN(d.timezoneOffset)?{...d,timezoneOffset:lf(d.timezone)}:d)}function y8(i){const o=i.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);if(!o||!v8(Number(o[1]),Number(o[2])))return null;const l=Intl.DateTimeFormat().resolvedOptions().timeZone;return{id:"typed",name:`${o[1]}, ${o[2]}`,country:"These coordinates",latitude:Number(o[1]),longitude:Number(o[2]),timezone:l,timezoneOffset:lf(l)}}function v8(i,o){return i>=-90&&i<=90&&o>=-180&&o<=180}function b8(i,o){const l=i>=0?"N":"S",u=o>=0?"E":"W";return`${Math.abs(i).toFixed(4)}°${l}, ${Math.abs(o).toFixed(4)}°${u}`}const mc=i=>({fontSize:34,fontWeight:"semibold",textColor:"",language:"english",headerFormat:"full",...i}),Ll={theme:"light",layout:"horizontal",cellShape:"square",monthView:"month",primaryCalendar:"gregorian",enabledCalendars:["gregorian","hijri"],quickCalendars:["gregorian","hijri","panchang"],firstDayOfWeek:1,showSunTimes:!0,weekdayColors:{default:"",friday:"",saturday:"",sunday:""},weekdayColorMode:"text",weekdayHeader:{fontSize:12,fontWeight:"semibold",format:"short-cap"},headerTypography:{fontSize:32,fontWeight:"normal"},pictureHeader:{enabled:!1,imageData:"",height:"medium",fit:"cover",position:"center",borderRadius:"medium",showCaption:!1,caption:"",captionPosition:"below"},gregorianSettings:mc({}),hijriSettings:mc({language:"urdu"}),panchangSettings:mc({language:"hindi"}),hijriAdjustment:0,hijriRule:"local",monthSystem:"purnimanta",panchangAdjustment:0,moonIconStyle:"realistic",userLocation:Yl,englishOnly:!1,glance:"day"};function j8(i){if(!i.englishOnly)return i;const o=l=>({...l,language:"english"});return{...i,gregorianSettings:o(i.gregorianSettings),hijriSettings:o(i.hijriSettings),panchangSettings:o(i.panchangSettings)}}const mn=["gregorian","hijri","panchang"];function M8(i,o){const l=i.enabledCalendars.includes(o)?i.enabledCalendars:i.enabledCalendars.map(u=>u===i.primaryCalendar?o:u);return{primaryCalendar:o,enabledCalendars:mn.filter(u=>l.includes(u))}}function S8(i,o,l){return{enabledCalendars:mn.filter(u=>u===i.primaryCalendar||(u===o?l:i.enabledCalendars.includes(u)))}}const As=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),A8=new Set(["#000000","#1f2937","#059669","#7c3aed","#dc2626","#374151"]);function f7(i){if(!As(i))return Ll;const o=!("hijriRule"in i),l=Object.keys(i).length>0?{cellShape:"tall",theme:"dark"}:{},u={...Ll,...l};for(const[g,p]of Object.entries(Ll)){const y=i[g];if(y!=null)if(As(p)){if(!As(y))continue;const b=Object.fromEntries(Object.entries(y).filter(([j,M])=>j in p&&M!==void 0));if(o&&g!=="pictureHeader"&&g!=="userLocation")for(const[j,M]of Object.entries(b))(typeof M=="string"&&A8.has(M)||j==="fontSize"&&(M===70||M===24)||g==="weekdayHeader"&&j==="format")&&delete b[j];u[g]={...p,...b}}else typeof y==typeof p&&Array.isArray(y)===Array.isArray(p)&&(u[g]=y)}As(i.calendars)&&(u.enabledCalendars=Object.keys(i.calendars).filter(g=>i.calendars[g]));const h=u,d=mn,f=d.filter(g=>h.enabledCalendars.includes(g));return d.includes(h.primaryCalendar)||(h.primaryCalendar="gregorian"),i.displayMode==="single"?h.enabledCalendars=[h.primaryCalendar]:h.enabledCalendars=f.includes(h.primaryCalendar)?f:[h.primaryCalendar,...f],h}const x8=i=>i?{...Ll,theme:"dark",cellShape:"tall"}:Ll,m7="calendar-settings-v4",g7=()=>window.AndroidBridge,rf=w.createContext(void 0);function N8({children:i}){const[o,l]=kc(m7,x8(g7()?.wasUpdated?.()??!1));w.useEffect(()=>{window.localStorage.getItem(m7)===null&&l(g=>g)},[l]);const u=w.useMemo(()=>j8(f7(o)),[o]),h=w.useCallback(g=>{l(p=>{const y=f7(p);return{...y,...g(y)}})},[l]),d=w.useMemo(()=>({updateSettings:g=>h(()=>g),updateWeekdayColors:g=>h(p=>({weekdayColors:{...p.weekdayColors,...g}})),updatePictureHeader:g=>h(p=>({pictureHeader:{...p.pictureHeader,...g}})),updateCalendarSettings:(g,p)=>h(y=>{const b=`${g}Settings`;return{[b]:{...y[b],...p}}}),updateHeaderTypography:g=>h(p=>({headerTypography:{...p.headerTypography,...g}})),updateWeekdayHeader:g=>h(p=>({weekdayHeader:{...p.weekdayHeader,...g}})),updateLocation:g=>h(()=>({userLocation:g})),setMain:g=>h(p=>M8(p,g)),setBeside:(g,p)=>h(y=>S8(y,g,p)),toggleTheme:()=>h(g=>({theme:g.theme==="dark"?"light":"dark"})),resetSettings:()=>l(Ll)}),[h,l]);w.useEffect(()=>{document.documentElement.setAttribute("data-theme",u.theme),g7()?.setTheme?.(u.theme==="light")},[u.theme]);const f=w.useMemo(()=>({settings:u,...d}),[u,d]);return s.jsx(rf.Provider,{value:f,children:i})}function ue(){const i=w.useContext(rf);if(!i)throw new Error("useSettings must be used within a SettingsProvider");return i}const k8=[{id:"1",title:"New Year",date:"2026-01-01",emoji:"🎉",recurring:"yearly",calendarType:"gregorian"}],gc=()=>`${Date.now()}-${Math.random().toString(36).slice(2,11)}`,sf=w.createContext(void 0);function T8({children:i}){const[o,l]=kc("calendar-events",k8),[u,h]=kc("calendar-trackers",[]),d=w.useCallback(M=>{const k={...M,id:gc()};l(D=>[...D,k])},[l]),f=w.useCallback((M,k)=>{l(D=>D.map(G=>G.id===M?{...G,...k}:G))},[l]),g=w.useCallback(M=>{l(k=>k.filter(D=>D.id!==M))},[l]),p=w.useCallback(M=>{l(k=>[...k,...M.map(D=>({...D,id:gc()}))])},[l]),y=w.useCallback(M=>{h(k=>M.id?k.map(D=>D.id===M.id?{...M,id:D.id}:D):[...k,{...M,id:gc()}])},[h]),b=w.useCallback(M=>h(k=>k.filter(D=>D.id!==M)),[h]),j=w.useMemo(()=>({events:o,addEvent:d,addEvents:p,updateEvent:f,deleteEvent:g,trackers:u,saveTracker:y,deleteTracker:b}),[o,d,p,f,g,u,y,b]);return s.jsx(sf.Provider,{value:j,children:i})}function st(){const i=w.useContext(sf);if(i===void 0)throw new Error("useEvents must be used within an EventsProvider");return i}const Gs={light:300,normal:400,semibold:600,bold:700},C8={small:"80px",medium:"120px",large:"160px",xlarge:"200px"},D8={none:"0",small:"0.375rem",medium:"0.5rem",large:"0.75rem"},B8={western:["0","1","2","3","4","5","6","7","8","9"],arabic:["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"],urdu:["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"],hindi:["०","१","२","३","४","५","६","७","८","९"]};function Et(i,o){const l=B8[o];return String(i).split("").map(u=>{if(u==="-")return"-";if(u===".")return".";const h=parseInt(u,10);return isNaN(h)?u:l[h]}).join("")}const uf={english:{full:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],short:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],letter:["S","M","T","W","T","F","S"]},arabic:{full:["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],short:["أحد","إثن","ثلا","أرب","خمي","جمع","سبت"],letter:["ح","ن","ث","ر","خ","ج","س"]},urdu:{full:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],short:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],letter:["ا","پ","م","ب","ج","ج","ہ"]},hindi:{full:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"],short:["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"],letter:["र","सो","मं","बु","गु","शु","श"]}},w8={english:["January","February","March","April","May","June","July","August","September","October","November","December"],urdu:["جنوری","فروری","مارچ","اپریل","مئی","جون","جولائی","اگست","ستمبر","اکتوبر","نومبر","دسمبر"],hindi:["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"]},Tc={english:["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Shaban","Ramadan","Shawwal","Dhul Qadah","Dhul Hijjah"],arabic:["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"],urdu:["محرم","صفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب","شعبان","رمضان","شوال","ذوالقعدہ","ذوالحجہ"]},K8={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]};function ws(i,o,l){const u=i==="hijri"?Tc:i==="panchang"?K8:w8;return(u[l]??u.english)[o-1]}const Vn=i=>i==="english"?"western":i,z8=[[175347046,0,0],[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,.067],[317,5.849,11790.629],[284,1.899,796.298],[271,.315,10977.079],[243,.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,.645,.98],[103,.636,4694.003],[102,.976,15720.839],[102,4.267,7.114],[99,6.21,2146.17],[98,.68,155.42],[86,5.98,161000.69],[85,1.3,6275.96],[85,3.67,71430.7],[80,1.81,17260.15],[79,3.04,12036.46],[75,1.76,5088.63],[74,3.5,3154.69],[74,4.68,801.82],[70,.83,9437.76],[62,3.98,8827.39],[61,1.82,7084.9],[57,2.78,6286.6],[56,4.39,14143.5],[56,3.47,6279.55],[52,.19,12139.55],[52,1.33,1748.02],[51,.28,5856.48],[49,.49,1194.45],[41,5.37,8429.24],[41,2.4,19651.05],[39,6.17,10447.39],[37,6.04,10213.29],[37,2.57,1059.38],[36,1.71,2352.87],[36,1.78,6812.77],[33,.59,17789.85],[30,.44,83996.85],[30,2.74,1349.87],[25,3.16,4690.48]],E8=[[628331966747,0,0],[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42],[45,.4,796.3],[36,.47,775.52],[29,2.65,7.11],[21,5.34,.98],[19,1.85,5486.78],[19,4.97,213.3],[17,2.99,6275.96],[16,.03,2544.31],[16,1.43,2146.17],[15,1.21,10977.08],[12,2.83,1748.02],[12,3.26,5088.63],[12,5.27,1194.45],[12,2.08,4694],[11,.77,553.57],[10,1.3,6286.6],[10,4.24,1349.87],[9,2.7,242.73],[9,5.64,951.72],[8,5.3,2352.87],[6,2.65,9437.76],[6,4.67,4690.48]],R8=[[52919,0,0],[8720,1.0721,6283.0758],[309,.867,12566.152],[27,.05,3.52],[16,5.19,26.3],[16,3.68,155.42],[10,.76,18849.23],[9,2.06,77713.77],[7,.83,775.52],[5,4.66,1577.34],[4,1.03,7.11],[4,3.44,5573.14],[3,5.14,796.3],[3,6.05,5507.55],[3,1.19,242.73],[3,6.12,529.69],[3,.31,398.15],[3,2.28,553.57],[2,4.38,5223.69],[2,3.75,.98]],U8=[[289,5.844,6283.076],[35,0,0],[17,5.49,12566.15],[3,5.2,155.42],[1,4.72,3.52],[1,5.3,18849.23],[1,5.97,242.73]],P8=[[114,3.142,0],[8,4.13,6283.08],[1,3.84,12566.15]],O8=[[1,3.14,0]],G8=[[280,3.199,84334.662],[102,5.422,5507.553],[80,3.88,5223.69],[44,3.7,2352.87],[32,4,1577.34]],H8=[[9,3.9,5507.55],[6,1.73,5223.69]],L8=[[100013989,0,0],[1670700,3.0984635,6283.07585],[13956,3.05525,12566.1517],[3084,5.1985,77713.7715],[1628,1.1739,5753.3849],[1576,2.8469,7860.4194],[925,5.453,11506.77],[542,4.564,3930.21],[472,3.661,5884.927],[346,.964,5507.553],[329,5.9,5223.694],[307,.299,5573.143],[243,4.273,11790.629],[212,5.847,1577.344],[186,5.022,10977.079],[175,3.012,18849.228],[110,5.055,5486.778],[98,.89,6069.78],[86,5.69,15720.84],[86,1.27,161000.69],[65,.27,17260.15],[63,.92,529.69],[57,2.01,83996.85],[56,5.24,71430.7],[49,3.25,2544.31],[47,2.58,775.52],[45,5.54,9437.76],[43,6.01,6275.96],[39,5.36,4694],[38,2.39,8827.39],[37,.83,19651.05],[37,4.9,12139.55],[36,1.67,12036.46],[35,1.84,2942.46],[33,.24,7084.9],[32,.18,5088.63],[32,1.78,398.15],[28,1.21,6286.6],[28,1.9,6279.55],[26,4.59,10447.39]],_8=[[103019,1.10749,6283.07585],[1721,1.0644,12566.1517],[702,3.142,0],[32,1.02,18849.23],[31,2.84,5507.55],[25,1.32,5223.69],[18,1.42,1577.34],[10,5.91,10977.08],[9,1.42,6275.96],[9,.27,5486.78]],Y8=[[4359,5.7846,6283.0758],[124,5.579,12566.152],[12,3.14,0],[9,3.63,77713.77],[6,1.87,5573.14],[3,5.47,18849.23]],J8=[[145,4.273,6283.076],[7,3.92,12566.15]],q8=[[4,2.56,6283.08]];function Ge(i,o){let l=0;for(const[u,h,d]of i)l+=u*Math.cos(h+d*o);return l}function V8(i){const o=(i-2451545)/365250,l=Ge(z8,o),u=Ge(E8,o),h=Ge(R8,o),d=Ge(U8,o),f=Ge(P8,o),g=Ge(O8,o);let p=(l+u*o+h*o*o+d*o*o*o+f*o*o*o*o+g*o*o*o*o*o)/1e8;return p=p%(2*Math.PI),p<0&&(p+=2*Math.PI),p}function Z8(i){const o=(i-2451545)/365250,l=Ge(G8,o),u=Ge(H8,o);return(l+u*o)/1e8}function X8(i){const o=(i-2451545)/365250,l=Ge(L8,o),u=Ge(_8,o),h=Ge(Y8,o),d=Ge(J8,o),f=Ge(q8,o);return(l+u*o+h*o*o+d*o*o*o+f*o*o*o*o)/1e8}function Q8(i,o){let l=i+Math.PI;l>=2*Math.PI&&(l-=2*Math.PI);const u=-o;return{longitude:l,latitude:u}}function W8(i,o,l){const u=(l-2451545)/36525,h=i-(1.397+31e-5*u)*Math.PI/180*u,d=-.09033/3600*Math.PI/180,f=.03916/3600*Math.PI/180*(Math.cos(h)-Math.sin(h));return{longitude:i+d,latitude:o+f}}function Hs(i){const o=(i-2451545)/36525,l=(297.85036+445267.11148*o-.0019142*o*o)*Math.PI/180,u=(93.27191+483202.017538*o-.0036825*o*o)*Math.PI/180,h=(125.04452-1934.136261*o+.0020708*o*o)*Math.PI/180,d=(-17.2*Math.sin(h)-1.32*Math.sin(2*(u-l+h))-.23*Math.sin(2*(u+h))+.21*Math.sin(2*h))/3600*Math.PI/180,f=(9.2*Math.cos(h)+.57*Math.cos(2*(u-l+h))+.1*Math.cos(2*(u+h))-.09*Math.cos(2*h))/3600*Math.PI/180,p=(23.439291-.0130042*o-16e-8*o*o+f*180/Math.PI)*Math.PI/180;return{deltaPsi:d,deltaEpsilon:f,epsilon:p}}function $8(i){const o=V8(i),l=Z8(i);let{longitude:u,latitude:h}=Q8(o,l);({longitude:u,latitude:h}=W8(u,h,i));const{deltaPsi:d}=Hs(i);u+=d;let f=u*180/Math.PI;return f=f%360,f<0&&(f+=360),f}function of(i){return X8(i)}function cf(i){const{epsilon:o}=Hs(i);return o*180/Math.PI}function Vc(i){const o=i*i,l=o*i,u=l*i,h=218.3164477+481267.88123421*i-.0015786*o+l/538841-u/65194e3,d=297.8501921+445267.1114034*i-.0018819*o+l/545868-u/113065e3,f=357.5291092+35999.0502909*i-1536e-7*o+l/2449e4,g=134.9633964+477198.8675055*i+.0087414*o+l/69699-u/14712e3,p=93.272095+483202.0175233*i-.0036539*o-l/3526e3+u/86331e4,y=119.75+131.849*i,b=53.09+479264.29*i,j=313.45+481266.484*i,M=1-.002516*i-74e-7*o;return{Lp:h,D:d,M:f,Mp:g,F:p,A1:y,A2:b,A3:j,E:M}}function je(i){return i*Math.PI/180}function hf(i){let o=i%360;return o<0&&(o+=360),o}const F8=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]],I8=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833]],a3=[[0,0,1,0,-20905355],[2,0,-1,0,-3699111],[2,0,0,0,-2955968],[0,0,2,0,-569925],[0,1,0,0,48888],[0,0,0,2,-3149],[2,0,-2,0,246158],[2,-1,-1,0,-152138],[2,0,1,0,-170733],[2,-1,0,0,-204586],[0,1,-1,0,-129620],[1,0,0,0,108743],[0,1,1,0,104755],[2,0,0,-2,10321],[0,0,1,2,0],[0,0,1,-2,79661],[4,0,-1,0,-34782],[0,0,3,0,-23210],[4,0,-2,0,-21636],[2,1,-1,0,24208],[2,1,0,0,30824],[1,0,-1,0,-8379],[1,1,0,0,-16675],[2,-1,1,0,-12831],[2,0,2,0,-10445],[4,0,0,0,-11650],[2,0,-3,0,14403],[0,1,-2,0,-7003],[2,0,-1,2,0],[2,-1,-2,0,10056],[1,0,1,0,6322],[2,-2,0,0,-9884],[0,1,2,0,5751]];function e3(i){const o=(i-2451545)/36525,l=Vc(o);let u=l.Lp;for(const[h,d,f,g,p]of F8){const y=h*l.D+d*l.M+f*l.Mp+g*l.F;let b=p*Math.sin(je(y));Math.abs(d)===1?b*=l.E:Math.abs(d)===2&&(b*=l.E*l.E),u+=b/1e6}return u+=3958*Math.sin(je(l.A1))/1e6,u+=1962*Math.sin(je(l.Lp-l.F))/1e6,u+=318*Math.sin(je(l.A2))/1e6,hf(u)}function t3(i){const o=(i-2451545)/36525,l=Vc(o);let u=0;for(const[h,d,f,g,p]of I8){const y=h*l.D+d*l.M+f*l.Mp+g*l.F;let b=p*Math.sin(je(y));Math.abs(d)===1?b*=l.E:Math.abs(d)===2&&(b*=l.E*l.E),u+=b/1e6}return u-=2235*Math.sin(je(l.Lp))/1e6,u+=382*Math.sin(je(l.A3))/1e6,u+=175*Math.sin(je(l.A1-l.F))/1e6,u+=175*Math.sin(je(l.A1+l.F))/1e6,u+=127*Math.sin(je(l.Lp-l.Mp))/1e6,u-=115*Math.sin(je(l.Lp+l.Mp))/1e6,u}function n3(i){const o=(i-2451545)/36525,l=Vc(o);let u=385000.56;for(const[h,d,f,g,p]of a3){const y=h*l.D+d*l.M+f*l.Mp+g*l.F;let b=p*Math.cos(je(y));Math.abs(d)===1?b*=l.E:Math.abs(d)===2&&(b*=l.E*l.E),u+=b/1e3}return u}function l3(i){const o=(i-2451545)/36525;let l=e3(i);const u=297.85036+445267.11148*o,h=93.27191+483202.017538*o,d=125.04452-1934.136261*o,f=(-17.2*Math.sin(je(d))-1.32*Math.sin(je(2*(h-u+d)))-.23*Math.sin(je(2*(h+d)))+.21*Math.sin(je(2*d)))/3600;return l+=f,hf(l)}const dt=864e5,Me=Math.PI/180,ee=i=>Math.sin(i*Me),Za=i=>Math.cos(i*Me),ft=i=>(i%360+360)%360,$i=i=>ft(i+180)-180,et=i=>i/dt+24405875e-1,i3=i=>(i-24405875e-1)*dt;function Zc(i){const o=2e3+(i-2451545)/365.25,l=o-2e3,u=(o-1820)/100;let h;if(o>=2005&&o<2050)h=62.92+.32217*l+.005589*l*l;else if(o>=1986&&o<2005)h=63.86+.3345*l-.060374*l*l+.0017275*l**3;else if(o>=1950&&o<1986){const d=o-1975;h=45.45+1.067*d-d*d/260-d**3/718}else h=-20+32*u*u-(o>=2050&&o<2150?.5628*(2150-o):0);return h/86400}function Jl(i){const o=et(i)+Zc(et(i));return ft($8(o)-20.4898/3600/of(o))}function Xc(i){return l3(et(i)+Zc(et(i)))}const Rt=i=>ft(Xc(i)-Jl(i));function df(i){const o=et(i),l=(o-2451545)/36525;return 23.857092+1.396971*l+3086e-7*l*l+Hs(o).deltaPsi/Me}const p7=new Map;function ql(i,o){let l=p7.get(i.timezone);if(l===void 0){try{l=new Intl.DateTimeFormat("en-US",{timeZone:i.timezone,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"})}catch{l=null}p7.set(i.timezone,l)}if(!l)return i.timezoneOffset;const u={};for(const{type:d,value:f}of l.formatToParts(o))u[d]=Number(f);const h=Date.UTC(u.year,u.month-1,u.day,u.hour,u.minute);return Math.round((h-Math.floor(o/6e4)*6e4)/6e4)/60}function zs(i,o){const l=Date.UTC(i.getFullYear(),i.getMonth(),i.getDate()),u=l-ql(o,l)*36e5;return l-ql(o,u)*36e5}function Ya(i,o,l=!1){if(i===null)return"—";const u=new Date(Math.round(i/6e4)*6e4+ql(o,i)*36e5),h=u.getUTCHours(),d=String(u.getUTCMinutes()).padStart(2,"0");return`${h%12||12}:${d}${l?"":h<12?" AM":" PM"}`}function ff(i,o,l,u){const h=Math.asin(ee(o)*Za(l)+Za(o)*ee(l)*ee(i))/Me;return{ra:ft(Math.atan2(ee(i)*Za(l)-ee(o)/Za(o)*ee(l),Za(i))/Me),dec:h,km:u}}function ar(i){const o=et(i);return ff(Jl(i),0,cf(o),of(o)*1495978707e-1)}function Qc(i){const o=et(i)+Zc(et(i));return ff(Xc(i),t3(o),cf(o),n3(o))}function Wc(i,o){const l=et(i)-2451545,{deltaPsi:u,epsilon:h}=Hs(et(i));return ft(280.46061837+360.98564736629*l+u/Me*Math.cos(h)+o)}function _n(i,o,l){const u=Wc(o,l.longitude),h=Math.atan(.99664719*Math.tan(l.latitude*Me)),d=6378.14,f=d*Math.cos(h)*Za(u),g=d*Math.cos(h)*ee(u),p=d*.99664719*Math.sin(h),y=i.km*Za(i.dec)*Za(i.ra)-f,b=i.km*Za(i.dec)*ee(i.ra)-g,j=i.km*ee(i.dec)-p,M=Math.hypot(y,b,j),k=ft(Math.atan2(b,y)/Me),D=Math.asin(j/M)/Me,G=u-k,R=Math.asin(ee(l.latitude)*ee(D)+Za(l.latitude)*Za(D)*Za(G))/Me,A=ft(Math.atan2(-Za(D)*ee(G),ee(D)*Za(l.latitude)-Za(D)*Za(G)*ee(l.latitude))/Me);return{alt:R,az:A,ra:k,dec:D,km:M}}function Es(i,o,l,u){let h=i+dt/2;for(let d=0;d<5;d++){const{ra:f,dec:g}=ar(h),p=(ee(l)-ee(o.latitude)*ee(g))/(Za(o.latitude)*Za(g));if(Math.abs(p)>1)return null;const y=u*Math.acos(p)/Me,b=$i(Wc(h,o.longitude)-f);h+=$i(y-b)/360.985647*dt}return h}function Xn(i){const o=new Map;return(l,u)=>{const h=o.get(l);if(h!==void 0)return h;o.size>=i&&o.clear();const d=u();return o.set(l,d),d}}const er=i=>`${i.getFullYear()}-${i.getMonth()+1}-${i.getDate()}`,Qn=i=>`${i.latitude},${i.longitude},${i.timezone},${i.timezoneOffset}`,r3=Xn(1500);function tt(i,o){return r3(`${er(i)}|${Qn(o)}`,()=>{const l=zs(i,o);return{start:l,sunrise:Es(l,o,-.833,-1),sunset:Es(l,o,-.833,1)}})}function Ls(i,o){const{start:l,sunrise:u,sunset:h}=tt(i,o);let d=l+dt/2;for(let g=0;g<3;g++)d-=$i(Wc(d,o.longitude)-ar(d).ra)/360.985647*dt;const f=g=>[Es(l,o,g,-1),Es(l,o,g,1)];return{start:l,sunrise:u,sunset:h,noon:d,civil:f(-6),nautical:f(-12),astronomical:f(-18),golden:f(6)}}const _s=29.530588861;function mf(i,o){let l=i;for(let u=0;u<12;u++){const h=$i(o-Rt(l))/12.1907*dt;if(l+=h,Math.abs(h)<1e3)break}return l}const y7=new Map;function yn(i){let o=y7.get(i);return o===void 0&&(o=mf(i3(245155009766e-5+_s*i),0),y7.set(i,o)),o}function $c(i){let o=Math.round((et(i)-245155009766e-5)/_s);for(;yn(o)>i;)o--;for(;yn(o+1)<=i;)o++;return o}function Ut(i,o){const l=ft(o-Rt(i));return mf(i+l/360*_s*dt,o)}const Yn=(i,o)=>_n(Qc(i),i,o).alt;function tr(i,o,l=24){let h=null,d=null,f=i,g=Yn(f,o)- -.833;for(let p=1;p<=l&&(h===null||d===null);p++){const y=i+p*36e5,b=Yn(y,o)- -.833;if(g<0!=b<0){let j=f,M=y;for(let k=0;k<12;k++){const D=(j+M)/2;Yn(D,o)- -.833<0==g<0?j=D:M=D}g<0?h??=(j+M)/2:d??=(j+M)/2}f=y,g=b}return{rise:h,set:d}}const s3=Xn(600);function Cc(i,o){return s3(`${er(i)}|${Qn(o)}`,()=>{const{sunset:l}=tt(i,o);if(l===null)return null;const u=yn(Math.round((et(l)-245155009766e-5)/_s)),h=Yn(l,o)>-.833,d=h?tr(l,o,14).set:null,f=d===null?0:(d-l)/6e4,g=l+f*6e4*4/9,p=_n(ar(g),g,o),y=_n(Qc(g),g,o),b=Math.acos(Math.min(1,ee(p.dec)*ee(y.dec)+Za(p.dec)*Za(y.dec)*Za(p.ra-y.ra)))/Me,j=Math.asin(1737.4/y.km)/Me*60*(1-Za(b)),M=y.alt-p.alt-(-.1018*j**3+.7319*j**2-6.3226*j+7.1651);return{band:!h||u>l||M<-.96?"none":M<2?"optical":M<5.65?"likely":"eye",v:M,sunset:l,bestTime:g,ageHours:(l-u)/36e5,altitude:Yn(l,o),elongation:b,lagMinutes:f}})}const Rs=(i,o)=>_n(ar(i),i,o).alt;function u3(i,o){let l=i+ft(o-Jl(i))/.98565*dt;for(let u=0;u<6;u++)l+=$i(o-Jl(l))/.98565*dt;return l}function gf(i,o){const l=new Date(i+ql(o,i)*36e5);return new Date(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate())}const xs=696e3,Ns=1737.4,ks=6378.14,Ie=(i,o)=>Math.asin(i/o)/Me,Ts=(i,o)=>2*Math.asin(Math.sqrt(ee((i.dec-o.dec)/2)**2+Za(i.dec)*Za(o.dec)*ee((i.ra-o.ra)/2)**2))/Me;function o3(i,o,l){let u=1/0,h=i,d=!1,f=!1;for(let g=i-3.5*36e5;g<=i+3.5*36e5;g+=3e5){const p=ar(g),y=Qc(g);if(o==="moon"){const b={ra:ft(p.ra+180),dec:-p.dec},j=1.02*(.99834*Ie(ks,y.km)+Ie(ks,p.km)-Ie(xs,p.km)),M=Ts(b,y),k=Ie(Ns,y.km);M-j-k<u&&(u=M-j-k,h=g,f=M+k<j),M<j+k&&_n(y,g,l).alt>0&&(d=!0)}else{const b=Ts(p,y)-Ie(ks,y.km)+Ie(ks,p.km)-Ie(xs,p.km)-Ie(Ns,y.km);b<u&&(u=b,h=g);const j=_n(p,g,l),M=_n(y,g,l),k=Ie(xs,j.km)+Ie(Ns,M.km);j.alt>0&&Ts(j,M)<k&&(d=!0,Ts(j,M)<Ie(Ns,M.km)-Ie(xs,j.km)&&(f=!0))}}return u<0?{at:h,body:o,total:f,seen:d}:null}const Ma=(i,o)=>new Date(i.getFullYear(),i.getMonth(),i.getDate()+o),ta=i=>Math.round(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5),pf=i=>{const o=new Date(i*864e5);return new Date(o.getUTCFullYear(),o.getUTCMonth(),o.getUTCDate())},c3=(i,o)=>Math.ceil(29.5*(o-1))+(i-1)*354+Math.floor((3+11*i)/30)-492148,Dc=(i,o,l)=>{const u=i*12+(o-1)+l;return{year:Math.floor(u/12),month:u%12+1}};let qi;function h3(i){if(qi===void 0)try{const l=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{timeZone:"UTC",year:"numeric",month:"numeric",day:"numeric"});qi=l.resolvedOptions().calendar==="islamic-umalqura"?l:null}catch{qi=null}if(!qi)return null;const o={};for(const{type:l,value:u}of qi.formatToParts(i*864e5))o[l]=parseInt(u,10);return{year:o.year,month:o.month,day:o.day}}const d3=Xn(2e3);function Bc(i,o,l,u){return d3(`${i}/${o}/${l==="local"?Qn(u):""}`,()=>{const h=c3(i,o);if(l==="umalqura"){for(let p=h-4;p<=h+4;p++){const y=h3(p);if(y&&y.year===i&&y.month===o&&y.day===1)return p}return h}const d=Math.round(((h-1.5)*864e5-yn(0))/(29.530588861*864e5)),f=yn(d),g=Math.floor((f+u.longitude/15*36e5)/864e5);for(let p=g;p<g+4;p++){const y=Cc(pf(p),u);if(y&&(y.band==="eye"||y.band==="likely"))return p+1}return g+2})}function wc(i,o,l,u={}){return pf(Bc(i,o,u.rule??"local",u.place??Yl)+l-1-(u.adjustment??0))}const f3=Xn(3e3);function m3(i,o={}){const l=o.rule??"local",u=o.place??Yl,h=o.adjustment??0;return f3(`${er(i)}/${h}/${l}/${Qn(u)}`,()=>{const d=ta(i)+h,f=Math.floor((d+492148)/29.530588861);let g=Dc(1,1,f+1);for(;Bc(g.year,g.month,l,u)>d;)g=Dc(g.year,g.month,-1);return{...g,day:d-Bc(g.year,g.month,l,u)+1,monthName:Tc.english[g.month-1],monthNameArabic:Tc.arabic[g.month-1]}})}function yf(i,o,l={}){const u=Dc(i,o,1);return ta(wc(u.year,u.month,1,l))-ta(wc(i,o,1,l))}const g3={"1-1":"Islamic new year","1-10":"Ashura","3-12":"Mawlid","7-27":"Shab-e-Miraj (traditional date)","8-15":"Shab-e-Barat (mid-Shaban)","9-1":"Ramadan begins","9-20":"Last ten nights begin at sunset","10-1":"Eid al-Fitr","12-1":"First ten days of Dhul Hijjah","12-8":"Hajj begins","12-9":"Day of Arafah","12-10":"Eid al-Adha","12-11":"Days of Tashriq begin"},p3=i=>g3[`${i.month}-${i.day}`]??null,Hl={english:["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima","Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Amavasya"],hindi:["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा","प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","अमावस्या"]},v7={english:["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"],hindi:["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वाफाल्गुनी","उत्तराफाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वाभाद्रपद","उत्तराभाद्रपद","रेवती"]},b7={english:["Vishkumbha","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma","Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata","Variyan","Parigha","Shiva","Siddha","Sadhya","Shubha","Shukla","Brahma","Indra","Vaidhriti"],hindi:["विष्कुम्भ","प्रीति","आयुष्मान","सौभाग्य","शोभन","अतिगण्ड","सुकर्मा","धृति","शूल","गण्ड","वृद्धि","ध्रुव","व्याघात","हर्षण","वज्र","सिद्धि","व्यतीपात","वरीयान","परिघ","शिव","सिद्ध","साध्य","शुभ","शुक्ल","ब्रह्म","इन्द्र","वैधृति"]},j7={english:["Bava","Balava","Kaulava","Taitila","Garija","Vanija","Vishti","Shakuni","Chatushpada","Naga","Kimstughna"],hindi:["बव","बालव","कौलव","तैतिल","गरज","वणिज","विष्टि","शकुनि","चतुष्पद","नाग","किंस्तुघ्न"]},M7={english:["Ravivara","Somavara","Mangalavara","Budhavara","Guruvara","Shukravara","Shanivara"],hindi:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"]},S7={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]},A7=360/27,Kc=i=>(i%360+360)%360;function y3(i){const o=Math.floor(i/6);return o===0?10:o>=57?o-50:(o-1)%7}const Us=i=>Math.floor(Kc(Jl(i)-df(i))/30),x7=new Map;function Fc(i){let o=x7.get(i);if(!o){const l=yn(i),u=Us(l),h=(u+1)%12,d=new Date(l),f=d.getUTCFullYear()-(h>=8&&d.getUTCMonth()<6?1:0);o={index:h,isAdhik:Us(yn(i+1))===u,samvat:f+57},x7.set(i,o)}return o}function N7(i,o){const{start:l,sunrise:u}=tt(i,o);return Math.floor(Rt(u??l+6*36e5)/12)}const v3=Xn(3e3);function vf(i,o="purnimanta",l=Yl,u=0){return v3(`${er(i)}/${o}/${u}/${Qn(l)}`,()=>{const h=Ma(i,u),{start:d,sunrise:f}=tt(h,l),g=f??d+6*36e5,p=Rt(g),y=df(g),b=Math.floor(p/12),j=Kc(Xc(g)-y),M=Math.floor(j/A7),k=Math.floor(Kc(j+Jl(g)-y)/A7),D=y3(p),G=b>=15,R=Fc($c(g)),A=o==="purnimanta"&&G&&!R.isAdhik?(R.index+1)%12:R.index,J=i.getDay(),O=(N7(Ma(h,1),l)-b+30)%30===2?(b+1)%30:-1;return{tithi:{name:Hl.english[b],nameHindi:Hl.hindi[b],number:b%15+1,paksha:G?"krishna":"shukla"},nakshatra:{name:v7.english[M],nameHindi:v7.hindi[M],number:M+1},yoga:{name:b7.english[k],nameHindi:b7.hindi[k],number:k+1},karana:{name:j7.english[D],nameHindi:j7.hindi[D],number:D+1},vara:{name:M7.english[J],nameHindi:M7.hindi[J]},masa:{name:S7.english[A],nameHindi:S7.hindi[A],isAdhik:R.isAdhik,month:A+1},samvat:R.samvat,skipped:O<0?null:{name:Hl.english[O],nameHindi:Hl.hindi[O],number:O%15+1,paksha:O>=15?"krishna":"shukla"},repeated:N7(Ma(h,-1),l)===b}})}function Ic(i,o){const l=[];let u=Math.floor(Rt(i)/12),h=Ut(i-1.3*864e5,u*12);for(;h<o;){const d=Ut(h+432e5,(u+1)%30*12);l.push({index:u,from:h,to:d,number:u%15+1,paksha:u>=15?"krishna":"shukla",name:Hl.english[u],nameHindi:Hl.hindi[u]}),u=(u+1)%30,h=d}return l}const k7=(i,o)=>{const{sunset:l}=tt(i,o);return l!==null&&Math.floor(Rt(l)/12)===29?l:null};function b3(i,o,l,u="purnimanta"){const h=k7(o,l);if(h!==null&&k7(Ma(o,-1),l)===null){const f=Fc($c(h));if(f.index===6&&!f.isAdhik)return"Diwali"}if([i.repeated?null:i.tithi,i.skipped].some(f=>f?.paksha==="shukla"&&f.number===1)){const f=vf(Ma(o,1),u,l);if(f.masa.month===1&&!f.masa.isAdhik&&f.tithi.paksha==="shukla")return"Hindu new year"}for(const f of[i.tithi,i.skipped]){if(f?.number===11)return"Ekadashi";if(f?.number===15)return f.paksha==="shukla"?"Purnima":"Amavasya"}return null}const j3=[["Ram Navami",0,8,"midday"],["Hanuman Jayanti",0,14,"sunrise"],["Buddha Purnima",1,14,"sunrise"],["Guru Purnima",3,14,"sunrise"],["Raksha Bandhan",4,14,"sunrise"],["Janmashtami",4,22,"midnight"],["Ganesh Chaturthi",5,3,"midday"],["Navratri begins",6,0,"sunrise"],["Dussehra",6,9,"afternoon"],["Karwa Chauth",6,18,"dusk"],["Dhanteras",6,27,"dusk"],["Govardhan Puja",7,0,"sunrise"],["Bhai Dooj",7,1,"midday"],["Chhath Puja",7,5,"sunrise"],["Guru Nanak Jayanti",7,14,"sunrise"],["Vasant Panchami",10,4,"morning"],["Maha Shivaratri",10,28,"midnight"]];function ah(i,o,l){const{start:u,sunrise:h,sunset:d}=tt(i,l),f=h??u+6*36e5,g=d??u+18*36e5,p={sunrise:0,morning:.25,midday:.5,afternoon:.66,dusk:1,midnight:0}[o];return o==="midnight"?g+(864e5-(g-f))/2:f+(g-f)*p}function T7(i,o,l,u){const h=gf(i,u);for(let d=-1;d<3;d++){const f=Ma(h,d),g=ah(f,l,u);if(g>=i&&g<o)return f}return h}const M3=Xn(200);function S3(i,o){return M3(`${i}|${Qn(o)}`,()=>{const l=new Map,u=Fc(i),h=yn(i),d=(g,p)=>l.set(ta(g),[...l.get(ta(g))??[],p]);if(u.isAdhik)return l;const f=g=>{const p=g===0?h:Ut(h+(g-1.5)*.984*864e5,g*12);return[p,Ut(p+432e5,(g+1)*12%360)]};for(const[g,p,y,b]of j3)p===u.index&&d(T7(...f(y),b,o),g);if(u.index===11){const[g,p]=f(14),y=T7(g,p,"dusk",o),b=tt(Ma(y,1),o),j=Ut(g+36e5,174)>ah(y,"midnight",o)&&b.sunrise!==null&&b.sunset!==null&&p>b.sunrise+(b.sunset-b.sunrise)*7/8,M=Ma(y,j?1:0);d(M,"Holika Dahan"),d(Ma(M,1),"Holi")}return l})}function A3(i,o){const l=tt(i,o).start,u=$c(l+432e5),h=[];for(const d of[u-1,u,u+1])h.push(...S3(d,o).get(ta(i))??[]);if(i.getMonth()===0&&i.getDate()>10&&i.getDate()<20){const d=f=>ah(f,"dusk",o);Us(d(i))===9&&Us(d(Ma(i,-1)))===8&&h.push("Makar Sankranti")}return h}function x3(i,o,l){const u=[8,2,7,5,6,4,3][i],h=(l-o)/8;return[o+(u-1)*h,o+u*h]}const C7={"1-1":"New Year's Day","3-8":"Women's Day","4-22":"Earth Day","5-1":"Labour Day","12-25":"Christmas"},D7={"1-26":"Republic Day","4-14":"Ambedkar Jayanti","8-15":"Independence Day","9-5":"Teachers' Day","10-2":"Gandhi Jayanti","11-14":"Children's Day"};function N3(i){const o=i%19,l=Math.floor(i/100),u=i%100,h=(19*o+l-Math.floor(l/4)-Math.floor((l-Math.floor((l+8)/25)+1)/3)+15)%30,d=(32+2*(l%4)+2*Math.floor(u/4)-h-u%4)%7,f=h+d-7*Math.floor((o+11*h+22*d)/451)+114;return new Date(i,Math.floor(f/31)-1,f%31+1)}function k3(i,o){const l=`${i.getMonth()+1}-${i.getDate()}`,u=[];if(C7[l]&&u.push(C7[l]),D7[l]&&/^Asia\/(Kolkata|Calcutta)$/.test(o.timezone)&&u.push(D7[l]),i.getMonth()===2||i.getMonth()===3){const h=N3(i.getFullYear()),d=Math.round((h.getTime()-i.getTime())/864e5);d===2&&u.push("Good Friday"),d===0&&u.push("Easter")}return u}const B7={"2-14":"Valentine's Day","3-20":"Day of Happiness","3-22":"Water Day","4-7":"World Health Day","4-23":"Book Day","5-31":"No Tobacco Day","6-5":"Environment Day","6-21":"Yoga Day","7-11":"Population Day","8-19":"Photography Day","9-21":"Day of Peace","10-5":"World Teachers' Day","10-10":"Mental Health Day","10-31":"Halloween","11-19":"Men's Day","12-1":"AIDS Day","12-3":"Day of Persons with Disabilities","12-10":"Human Rights Day","12-24":"Christmas Eve","12-31":"New Year's Eve"},w7={"1-12":"National Youth Day","1-15":"Army Day","1-23":"Netaji Jayanti","1-25":"Voters' Day","1-30":"Martyrs' Day","2-28":"Science Day","4-24":"Panchayati Raj Day","5-11":"Technology Day","7-1":"Doctors' Day","7-26":"Kargil Victory Day","8-7":"Handloom Day","8-29":"Sports Day","9-14":"Hindi Diwas","9-15":"Engineers' Day","10-8":"Air Force Day","10-31":"National Unity Day","11-26":"Constitution Day","12-4":"Navy Day","12-16":"Victory Day","12-23":"Farmers' Day"};function T3(i,o){const l=i.getMonth()+1,u=i.getDate(),h=`${l}-${u}`,d=[];if(B7[h]&&d.push(B7[h]),w7[h]&&/^Asia\/(Kolkata|Calcutta)$/.test(o.timezone)&&d.push(w7[h]),i.getDay()===0){const f=Math.ceil(u/7);l===5&&f===2&&d.push("Mother's Day"),l===6&&f===3&&d.push("Father's Day"),l===8&&f===1&&d.push("Friendship Day")}return d}const Ys=i=>({adjustment:i.hijriAdjustment,rule:i.hijriRule,place:i.userLocation}),mt=(i,o)=>m3(i,Ys(o)),Pt=(i,o)=>vf(i,o.monthSystem,o.userLocation,o.panchangAdjustment),te=i=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;function vn(i){const[o,l,u]=i.split("-").map(Number);return new Date(o,l-1,u)}const bf=(i,o)=>ta(i)===ta(o);function eh(i,o,l){const u=vn(i.date);if(bf(u,o))return!0;if(i.recurring==="none"||ta(o)<ta(u))return!1;if(i.recurring==="weekly")return u.getDay()===o.getDay();const h=i.recurring==="yearly";if(i.calendarType==="hijri"){const f=mt(u,l),g=mt(o,l);return h&&f.month!==g.month?!1:g.day===f.day||f.day===30&&g.day===29&&yf(g.year,g.month,Ys(l))===29}if(i.calendarType==="panchang"){const f=Pt(u,l),g=Pt(o,l);return h&&(f.masa.month!==g.masa.month||g.masa.isAdhik)?!1:[g.repeated?null:g.tithi,g.skipped].some(y=>y?.number===f.tithi.number&&y.paksha===f.tithi.paksha)}if(h&&u.getMonth()!==o.getMonth())return!1;const d=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();return o.getDate()===Math.min(u.getDate(),d)}function bn(i,o,l,u=!0){return{date:i,gregorian:{day:i.getDate(),month:i.getMonth(),year:i.getFullYear()},hijri:mt(i,l),panchang:Pt(i,l),events:o.filter(h=>eh(h,i,l)).sort((h,d)=>(h.time??"").localeCompare(d.time??"")),isToday:bf(i,new Date),isCurrentMonth:u,dayOfWeek:i.getDay()}}function jn(i,o,l){const u=[];if(o.includes("gregorian"))for(const d of k3(i.date,l.userLocation))u.push({calendar:"gregorian",name:d});const h=o.includes("hijri")&&p3(i.hijri);if(h&&u.push({calendar:"hijri",name:h}),o.includes("panchang")){const d=A3(i.date,l.userLocation),f=b3(i.panchang,i.date,l.userLocation,l.monthSystem);f&&(!d.length||!zc.has(f))&&d.push(f);for(const g of d)u.push({calendar:"panchang",name:g})}return u}const zc=new Set(["Ekadashi","Purnima","Amavasya"]);function th(i,o){if(i.hijri.day>3&&i.hijri.day<27)return null;const l=Cc(i.date,o.userLocation);if(!l||l.ageHours<-12||l.ageHours>72)return null;const u=Cc(Ma(i.date,-1),o.userLocation);return u&&u.ageHours>0&&(u.band==="eye"||u.band==="likely")?null:l}const Ps={none:{short:"No moon",long:"The new crescent cannot be seen this evening, even with a telescope."},optical:{short:"Telescope",long:"The new crescent may be found with binoculars or a telescope, not by eye."},likely:{short:"Faint moon",long:"The new crescent may be seen by eye if the sky is very clear."},eye:{short:"Crescent",long:"The new crescent should be easy to see by eye in a clear sky."}},Jn=(i,o,l)=>{if(o==="gregorian")return`${i.getFullYear()}-${i.getMonth()}`;if(o==="hijri"){const h=mt(i,l);return`${h.year}-${h.month}`}const u=Pt(i,l);return`${u.masa.month}-${u.masa.isAdhik}`};function Vl(i,o,l){if(o==="gregorian")return{first:new Date(i.getFullYear(),i.getMonth(),1),last:new Date(i.getFullYear(),i.getMonth()+1,0)};if(o==="hijri"){const f=mt(i,l),g=Ma(i,1-f.day);return{first:g,last:Ma(g,yf(f.year,f.month,Ys(l))-1)}}const u=Jn(i,o,l);let h=Ma(i,0),d=h;for(;Jn(Ma(h,-1),o,l)===u;)h=Ma(h,-1);for(;Jn(Ma(d,1),o,l)===u;)d=Ma(d,1);return{first:h,last:d}}function C3(i,o,l,u){const{first:h,last:d}=Vl(i,o,u);return l>0?Ma(d,1):Vl(Ma(h,-1),o,u).first}function Ec(i,o,l){return o==="gregorian"?i.getFullYear():o==="hijri"?mt(i,l).year:Pt(i,l).samvat}function D3(i,o,l,u){if(i==="gregorian")return new Date(o,l-1,1);if(i==="hijri")return wc(o,l,1,Ys(u));let h=new Date(o-57,2+l-1,1);for(let d=0;d<80;d++,h=Ma(h,1)){const f=Pt(h,u);if(f.masa.month===l&&!f.masa.isAdhik&&f.samvat===o)return Vl(h,i,u).first}return new Date(o-57,2+l-1,15)}function B3(i,o,l,u,h){const{first:d,last:f}=Vl(i,o,h),g=(d.getDay()-l+7)%7,p=ta(f)-ta(d)+1,y=Math.ceil((g+p)/7)*7,b=Array.from({length:y},(j,M)=>bn(Ma(d,M-g),u,h,M>=g&&M<g+p));return{first:d,last:f,days:b}}function Zn(i,o,l){const u=o==="gregorian"?i.gregorian.day:o==="hijri"?i.hijri.day:i.panchang.tithi.number;return Et(u,Vn(l))}const qn=(i,o)=>o==="hindi"?i==="shukla"?"शुक्ल":"कृष्ण":i==="shukla"?"Shukla":"Krishna";function gn(i,o,l){if(o==="gregorian")return ws(o,i.gregorian.month+1,l);if(o==="hijri")return ws(o,i.hijri.month,l);const{month:u,isAdhik:h}=i.panchang.masa;return`${h?l==="hindi"?"अधिक ":"Adhik ":""}${ws(o,u,l)}`}const nr=(i,o,l)=>Jn(i.date,o,l)!==Jn(Ma(i.date,-1),o,l);function Fi(i,o,l,u,h){const d=[];for(let j=i.first;ta(j)<=ta(i.last);j=Ma(j,1))(!d.length||Jn(j,o,h)!==Jn(d[d.length-1].date,o,h))&&d.push(bn(j,[],h));const f=Vn(l),g=j=>{if(u==="numeric"){const k=o==="gregorian"?j.gregorian.month+1:o==="hijri"?j.hijri.month:j.panchang.masa.month;return Et(k,f).padStart(2,Et(0,f))}const M=gn(j,o,l);return o==="gregorian"&&l==="english"&&(u.startsWith("short")||d.length>1)?M.slice(0,3):M},p=j=>{const M=Ec(j,o,h);return Et(u==="short-year"?M%100:M,f)},y=p(i.first),b=p(i.last);return{months:[...new Set(d.map(g))].join(" – "),year:u==="month-only"?"":y===b?b:`${y} – ${b}`}}const w3=(i,o)=>tt(i.date,o.userLocation),Qi=4,K7=3;function K3(i){const o=i.length;return{above:o*Qi,below:i.some(l=>l>0)?o*Qi+1:0}}function z3(i,o,l,u,h,d,f){const g=(u-(h-1)/2)*Qi,p=l.tops[i]+(f?-K7-(h-1-u)*Qi:g),y=l.bottoms[i]+(f?K7+u*Qi:g),b=o*l.width/7+d;return o===0?[[0,p],[l.width,p]]:[[0,y],[b,y],[b,p],[l.width,p]]}function E3(i,o,l){const u=i.flatMap((h,d)=>h.map(f=>({calendar:d,start:f})));return u.map(({calendar:h,start:d})=>{const f=Math.floor(d/7),g=u.filter(j=>Math.floor(j.start/7)===f).sort((j,M)=>j.start-M.start||j.calendar-M.calendar),p=g.findIndex(j=>j.calendar===h&&j.start===d),y=g.filter(j=>j.start===d),b=y.length>1?(y.findIndex(j=>j.calendar===h)-(y.length-1)/2)*3:0;return{calendar:h,start:d,points:z3(f,d%7,o,p,g.length,b,l)}})}function Rc(i,o,l=!1){const u=i.filter((g,p)=>p===0||Math.hypot(g[0]-i[p-1][0],g[1]-i[p-1][1])>.01),h=g=>String(Math.round(g*100)/100);let d=`M${h(u[0][0])} ${h(u[0][1])}`;for(let g=1;g<u.length-1;g++){const[p,y,b]=[u[g-1],u[g],u[g+1]],j=Math.hypot(y[0]-p[0],y[1]-p[1]),M=Math.hypot(b[0]-y[0],b[1]-y[1]),k=Math.min(o,j/2,M/2);d+=`L${h(y[0]+(p[0]-y[0])/j*k)} ${h(y[1]+(p[1]-y[1])/j*k)}Q${h(y[0])} ${h(y[1])} ${h(y[0]+(b[0]-y[0])/M*k)} ${h(y[1]+(b[1]-y[1])/M*k)}`}const f=u[u.length-1];return`${d}L${h(f[0])} ${h(f[1])}${l?"Z":""}`}function R3(i,o,l){let u="";for(let h=0;h<i.length;h+=2){const d=i[h+1],f=d===void 0?[[o.width,o.height],[0,o.height]]:[...d].reverse(),g=Rc(i[h],l),p=Rc(f,l);u+=`${g}${p.replace("M","L")}Z`}return u}const z7=10;function jf({days:i,others:o,basis:l,firsts:u,vertical:h=!1,roomy:d=!1}){const f=w.useRef(null),g=w.useRef(u),[p,y]=w.useState(null);w.useLayoutEffect(()=>{const M=f.current?.parentElement;if(!M)return;const k=g.current(M),D=()=>{const R=M.getBoundingClientRect(),[A,J]=h?[R.height,R.width]:[R.width,R.height],O=[],I=[];for(const B of k){const C=B.getBoundingClientRect(),X=getComputedStyle(B),$=B.tagName!=="BUTTON",va=$?parseFloat(X.paddingTop):0,ga=$?parseFloat(X.paddingBottom):0;O.push(h?C.left-R.left:C.top-R.top+va),I.push(h?C.right-R.left:C.bottom-R.top-ga)}y(B=>B&&B.width===A&&B.height===J&&B.tops.every((C,X)=>C===O[X])&&B.bottoms.every((C,X)=>C===I[X])?B:{width:A,height:J,tops:O,bottoms:I})};D();const G=new ResizeObserver(D);return G.observe(M),k.forEach(R=>G.observe(R)),()=>G.disconnect()},[i,h]);const b=w.useMemo(()=>o.map(M=>({calendar:M,at:i.flatMap((k,D)=>D>0&&nr(k,M,l)?[D]:[])})),[i,o,l]),j=p&&p.tops.length*7===i.length?E3(b.map(M=>M.at),p,d):[];return s.jsx("svg",{ref:f,className:"month-lines","aria-hidden":!0,viewBox:p?h?`0 0 ${p.height} ${p.width}`:`0 0 ${p.width} ${p.height}`:void 0,preserveAspectRatio:"none",children:p&&p.tops.length*7===i.length&&s.jsx("g",{transform:h?"matrix(0 1 1 0 0 0)":void 0,children:b.map(({calendar:M},k)=>{const D=j.filter(G=>G.calendar===k);return s.jsxs("g",{className:M,children:[k===0&&s.jsx("path",{className:"shade",d:R3(D.map(G=>G.points),p,z7)}),D.filter(G=>p.bottoms[Math.floor(G.start/7)]-p.tops[Math.floor(G.start/7)]>8).map(G=>s.jsx("path",{className:"line",d:Rc(G.points,z7)},G.start))]},M)})})})}const at={gregorian:"Gregorian",hijri:"Hijri",panchang:"Panchang"};function Wa({options:i,value:o,onChange:l,labels:u}){return s.jsx("div",{className:"choices",role:"radiogroup",children:i.map(h=>s.jsx("button",{type:"button",role:"radio","aria-checked":o===h,onClick:()=>l(h),children:u?.[h]??h},h))})}function _a({label:i,hint:o,children:l}){return s.jsxs("div",{className:"form-row",children:[s.jsx("p",{className:"form-label",children:i}),o&&s.jsx("p",{className:"form-hint",children:o}),l]})}function Xi({label:i,value:o,onChange:l}){return s.jsxs("div",{className:"color-row",children:[s.jsxs("label",{children:[s.jsx("input",{type:"color",value:o||"#8795aa",onChange:u=>l(u.target.value)}),s.jsx("span",{children:i})]}),o?s.jsx("button",{type:"button",onClick:()=>l(""),children:"Reset"}):s.jsx("small",{children:"Follows the theme"})]})}function pn({checked:i,onChange:o,label:l,description:u}){return s.jsxs("label",{className:"toggle",children:[s.jsxs("span",{className:"min-w-0 flex-1",children:[s.jsx("span",{className:"form-label",children:l}),u&&s.jsx("span",{className:"form-hint",children:u})]}),s.jsx("input",{type:"checkbox",role:"switch",checked:i,onChange:h=>o(h.target.checked)}),s.jsx("i",{"aria-hidden":!0})]})}function U3({value:i,onChange:o,options:l,labels:u,label:h}){return s.jsx("select",{className:"field","aria-label":h,value:i,onChange:d=>o(d.target.value),children:l.map(d=>s.jsx("option",{value:d,children:u?.[d]??d},d))})}function Uc({value:i,onChange:o,min:l,max:u,label:h}){const[d,f]=w.useState(null);return s.jsxs("span",{className:"flex items-center gap-2",children:[s.jsx("input",{className:"field !w-24",type:"number","aria-label":h,min:l,max:u,value:d??i,onChange:g=>f(g.target.value),onBlur:()=>{d!==null&&o(Math.max(l,Math.min(u,parseInt(d)||i))),f(null)},onKeyDown:g=>g.key==="Enter"&&g.currentTarget.blur()}),s.jsxs("span",{className:"form-hint",children:["pixels, ",l," to ",u]})]})}const P3={month:"M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z",day:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",events:"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",settings:"M4 7h9m5 0h2M4 17h2m5 0h9M15.5 9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8.5 19.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",calendars:"M8 4h10a2 2 0 012 2v10M6 8h8a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2z",look:"M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1.300-1-1.500-1-2.700 0-.9.8-1.500 1.800-1.500H17a4 4 0 004-4c0-4.400-4-8-9-8zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01",week:"M4 5h16v14H4zM9.300 5v14M14.700 5v14",title:"M5 6h14M12 6v13M9 19h6",picture:"M4 5h16v14H4zM4 16l4.500-4.500 4 4L15 13l5 5M15.500 9h.01",place:"M12 21s7-6.100 7-11.500a7 7 0 10-14 0C5 14.900 12 21 12 21zM12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z",save:"M12 4v11m0 0l-4-4m4 4l4-4M5 19h14",back:"M15 19l-7-7 7-7",next:"M9 5l7 7-7 7",add:"M12 5v14M5 12h14",close:"M6 18L18 6M6 6l12 12",light:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",dark:"M20.400 15.400A9 9 0 018.600 3.600 9 9 0 1020.400 15.400z",bell:"M6 16.500V11a6 6 0 1112 0v5.500l1.500 2h-15zM10 21h4M12 5V3.500",tick:"M5 12.500l4.500 4.500L19 7.500",all:"M5 5h5.500v5.500H5zM13.500 5H19v5.500h-5.500zM5 13.500h5.500V19H5zM13.500 13.500H19V19h-5.500z",star:"M12 3.800l2.500 5.200 5.700.800-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.800z",crescent:"M17.500 16.800A8 8 0 1114 4.300a6.600 6.600 0 103.500 12.500z",lamp:"M3.500 13h17c-.600 4-3.900 6-8.500 6s-7.900-2-8.500-6zM12 10.500c-1.600 0-2.600-1-2.600-2.400C9.400 6.300 12 3.500 12 3.500s2.600 2.800 2.600 4.600c0 1.400-1 2.400-2.600 2.400z",moon:"M12 20.500a8.500 8.500 0 100-17 8.500 8.500 0 000 17zM9.500 10a1.800 1.800 0 100-3.600 1.800 1.800 0 000 3.600zM14.800 15.600a2.200 2.200 0 100-4.400 2.200 2.200 0 000 4.400zM9 15.500h.01"};function Ua({name:i,size:o=22}){return s.jsx("svg",{width:o,height:o,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:"shrink-0",children:s.jsx("path",{d:P3[i]})})}function Ii(){const{settings:i,toggleTheme:o}=ue(),l=i.theme==="dark";return s.jsx("button",{type:"button",className:"round theme-button",onClick:o,"aria-label":l?"Use the light theme":"Use the dark theme",children:s.jsx(Ua,{name:l?"light":"dark",size:20})})}const O3={gregorian:"CE",hijri:"AH",panchang:"Vikram Samvat"};function Mf({settings:i,basis:o,span:l,onPick:u,onClose:h}){const d=i.primaryCalendar,f=i[`${d}Settings`].language,g=R=>d==="gregorian"?R.getMonth()+1:d==="hijri"?mt(R,o).month:Pt(R,o).masa.month,p={year:Ec(l.last,d,o),month:g(l.last)},y=new Date,b={year:Ec(y,d,o),month:g(y)},[j,M]=w.useState(p.year),k=Number.isInteger(j)&&j>=1&&j<=9999,D=w.useMemo(()=>k?Array.from({length:12},(R,A)=>D3(d,j,A+1,o)):[],[k,d,j,o]),G=R=>{u(R),h()};return s.jsx("div",{className:"modal-overlay",onClick:h,onKeyDown:R=>R.key==="Escape"&&h(),children:s.jsxs("div",{className:"month-picker",role:"dialog","aria-label":"Choose a month",onClick:R=>R.stopPropagation(),children:[s.jsxs("div",{className:"picker-head",children:[s.jsx("h3",{children:"Choose a month"}),s.jsx("button",{type:"button",className:"round",onClick:h,"aria-label":"Close",children:s.jsx(Ua,{name:"close",size:20})})]}),s.jsxs("div",{className:"picker-year",children:[s.jsx("button",{type:"button",className:"round",onClick:()=>M(j-1),"aria-label":"Previous year",children:s.jsx(Ua,{name:"back"})}),s.jsxs("label",{children:[s.jsx("input",{type:"number",inputMode:"numeric",value:j,"aria-label":"Year",onChange:R=>M(Number(R.target.value)),className:"year-input"}),s.jsxs("small",{children:[at[d],", ",O3[d]]})]}),s.jsx("button",{type:"button",className:"round",onClick:()=>M(j+1),"aria-label":"Next year",children:s.jsx(Ua,{name:"next"})})]}),s.jsx("div",{className:"picker-grid",children:Array.from({length:12},(R,A)=>A+1).map(R=>{const A=j===p.year&&R===p.month,J=j===b.year&&R===b.month;return s.jsxs("button",{type:"button",disabled:!k,"aria-pressed":A,className:`month-choice ${A?"on":""} ${J?"now":""}`,onClick:()=>G(D[R-1]),children:[s.jsxs("small",{children:[Et(R,Vn(f)),J&&s.jsx("em",{children:"Now"})]}),s.jsx("span",{className:f,children:ws(d,R,f)}),d!=="gregorian"&&s.jsx("small",{children:D[R-1]?.toLocaleDateString("en-US",{day:"numeric",month:"short",year:"2-digit"})})]},R)})}),s.jsx("button",{type:"button",className:"main-button w-full mt-3",onClick:()=>G(y),children:"Go to this month"})]})})}function E7({back:i=!1}){return s.jsx("svg",{className:"w-5 h-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,"aria-hidden":!0,children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:i?"M15 19l-7-7 7-7":"M9 5l7 7-7 7"})})}function G3({settings:i,basis:o,span:l,hasToday:u,onGo:h,onJump:d,onToday:f,onLead:g,onCalendars:p}){const[y,b]=w.useState(!1),j=i.primaryCalendar,M=i[`${j}Settings`],k=Fi(l,j,M.language,M.headerFormat,o),D=i.enabledCalendars.filter(G=>G!==j);return s.jsxs("div",{className:"month-header",children:[s.jsx("button",{onClick:()=>h(-1),className:"nav-button","aria-label":"Previous month",children:s.jsx(E7,{back:!0})}),s.jsxs("div",{className:"min-w-0 flex-1 text-center",children:[s.jsxs("button",{className:`month-title ${M.language}`,onClick:()=>b(!0),title:"Choose a month",style:{fontSize:i.headerTypography.fontSize,fontWeight:Gs[i.headerTypography.fontWeight]},children:[k.months," ",s.jsx("span",{className:"month-year",children:k.year})]}),s.jsxs("div",{className:"flex flex-wrap justify-center gap-2 mt-2",children:[D.map(G=>{const R=i[`${G}Settings`],A=Fi(l,G,R.language,R.headerFormat,o);return s.jsxs("button",{onClick:()=>g(G),className:`calendar-tag ${G}`,title:`Make ${at[G]} the main calendar`,children:[s.jsxs("span",{className:R.language,children:[A.months," ",A.year]}),s.jsx("svg",{className:"w-3 h-3 opacity-60",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,"aria-hidden":!0,children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M7 16V5m0 0L3.5 8.5M7 5l3.5 3.5M17 8v11m0 0l3.5-3.5M17 19l-3.5-3.5"})})]},G)}),s.jsxs("button",{type:"button",onClick:p,className:"calendars-button no-print",children:[s.jsx(Ua,{name:"calendars",size:16}),"Calendars"]})]})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("button",{onClick:f,className:`today-button ${u?"here":""}`,children:"Today"}),s.jsx("button",{onClick:()=>h(1),className:"nav-button","aria-label":"Next month",children:s.jsx(E7,{})})]}),y&&s.jsx(Mf,{settings:i,basis:o,span:l,onPick:d,onClose:()=>b(!1)})]})}function Sf(i,o){return i===5&&o.friday||i===6&&o.saturday||i===0&&o.sunday||o.default}const Af=i=>Array.from({length:7},(o,l)=>(i+l)%7);function H3(i,o,l){const u=l.startsWith("full")?o:i;return l.endsWith("upper")?u.toUpperCase():u}function L3({firstDayOfWeek:i,vertical:o,weekdayHeader:l,language:u}){const h=uf[u];return s.jsx("div",{className:o?"weekday-header vertical":"weekday-header",children:Af(i).map(d=>s.jsx("div",{className:`weekday-cell ${u}`,style:{fontSize:l.fontSize,fontWeight:Gs[l.fontWeight]},children:H3(h.short[d],h.full[d],l.format)},d))})}const _3={new:"New Moon","waxing-crescent":"Waxing Crescent","first-quarter":"First Quarter","waxing-gibbous":"Waxing Gibbous",full:"Full Moon","waning-gibbous":"Waning Gibbous","last-quarter":"Last Quarter","waning-crescent":"Waning Crescent"};function lr(i){const o=Rt(i),l=Rt(i-432e5),u=(Rt(i+432e5)-l+360)%360,h=f=>(f-l+360)%360<u,d=h(0)?"new":h(90)?"first-quarter":h(180)?"full":h(270)?"last-quarter":o<90?"waxing-crescent":o<180?"waxing-gibbous":o<270?"waning-gibbous":"waning-crescent";return{phase:d,name:_3[d],angle:o,waxing:o<180,illumination:Math.round((1-Math.cos(o*Math.PI/180))*50)}}const Y3=Xn(1500);function Js(i,o){return Y3(`${er(i)}|${Qn(o)}`,()=>{const{start:l,sunset:u}=tt(i,o);return lr(u??l+18*36e5)})}const R7=.145,J3=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4;function qs(i,o){if(!/^#[0-9a-f]{6}$/i.test(i))return i;const[l,u,h]=[1,3,5].map(D=>J3(parseInt(i.slice(D,D+2),16)/255)),d=Math.cbrt(.4122214708*l+.5363325363*u+.0514459929*h),f=Math.cbrt(.2119034982*l+.6806995451*u+.1073969566*h),g=Math.cbrt(.0883024619*l+.2817188376*u+.6299787005*h),p=.2104542553*d+.793617785*f-.0040720468*g,y=1.9779984951*d-2.428592205*f+.4505937099*g,b=.0259040371*d+.7827717662*f-.808675766*g;if(Math.hypot(y,b)<=R7)return i;const[j,M]=o==="dark"?[.72,.82]:[.46,.54],k=(Math.atan2(b,y)*180/Math.PI+360)%360;return`oklch(${Math.min(M,Math.max(j,p)).toFixed(3)} ${R7} ${k.toFixed(1)})`}const q3="data:image/webp;base64,UklGRt4gAABXRUJQVlA4WAoAAAAQAAAAxwAAxwAAQUxQSHcFAAABziCbtEn+/7tk7BgRyRL5wE73KShr+2dGlJJqjW376ArG1srm2sZdGGvbM8vji9DYtqf7dFLP06lWOvmPZ37/+lf9ExEQJMmN22ABg1gvgNyhvuA4km1VyfN7hg5k9KLAnVWz/P4jQm3AtI39RAoCZlQJaautcLDz7hdGRbXbb+GSiwOewrbfqn69cPeQOGhrTEEQ2GgEgM7uZ9381Oovv7I/7Fc+IJ61eycB0FLDtDBRAWDH4259dvMP1kF2fNrzuxnWp4U4iP7ZW5sdnTWtlBSmt+TmF7+wBYZbguYsPyyzhqBSAC/GJT0qCOMwx9+1qV98aULIWEoCIwQWkf4mPd4hTM317DJ2hDDMpXSwBhnBJdLI9T0BWHrzJmduxrIgMJyxm+LSBGildZ3dPWVl32FkwXCI/krfreNoicC21xf6cWbxRCFXnyCaus054q7Xi18slopg7FN4/a6mTmO4DTT3/WRlmEnFABXh0IzG1OMQgf3DT87sCgKhOOyfINZgicBf/8HolEtFwaOD121hpPpdl74+fqry4XWteFMEVqwaP1X9sApVblJsc/PPNoPUAID4uE2ilZ154gYrQ6kJVCQGGKmm7K5pXXVo0gqqUoPla6Z01aRJlyeGqyUDrvQ2SO0QxEfAVGvbI1Nn1mhkrNIyxcEbJMullmBIbCrjLVz84SRZHVUfXoxYkTv1lRNlNVXFKty9TcTDVjOpNaASFv84JMCjk2R1VjWL3ijY+jE7sARgYLmBWfTKICQgOBsXGe8UQYW/szg3Y0GJL+hNkUOcIMXZyEJCXy+CFn9dF+BpC48VQY1z+f+IWd3/V/R4Ay3ZO8nDMrAEYWADOiUvvKoImryBlhrnj56caTIOcj60zIWfZbBEAYhspLTpndftUMiCyuuIXBb38OTpFA1/uCQqoimCNm8QS7nNLRkMc9qMdbAEpoR/vHH9uIgyzfrY5vlFd7kcdZTOrYk4bhhy+oyDNohz7tpqs2RCICA+zreqjZtdjkIqzkUZXvLLpInUDQxLUjPP+2utCpFQQRLniIuKoNN5Zk/jth/mGZ0GDn7WljauHu+hsgUzthjZ96MMlBqg0chs+aEi05oemikZPuinSSuo3PBTTM3Mmf5k+JCfs5xaY/hDUlPK/Zri+zabbd7JM3oNHLYx6bR8TZEpTjwtme7bNqPYIL47+Y0WTsiGlmQoTkjiRDNrLdUmMJNMcGjf4Uim2Cdm7sdPgh9I095blu4XeavHE9RHu2qqxT6JM90hiL5LTKlJLyfXxJcTa+LLiTX9pcGhv+WWdHDjYYr6tqKmvfRFqeY1+u01o0ix3WeW+kJiQNrCkVuGQjw0NIht3FnU1JcNVPHc74Ep2rzNZsmoN4jfhpM9fi6U1At9AM7MRjX5JXyCm+X3wCQCT/8+GKO7yg7pN5VVfudvCyX9QoTdv/x9ML/7haz2dwDKiCbDTFGumK1UzHJQzLhXzFApZgvTWTDDFCbG5r8f8bc5/roa5DgPOc6njvuC4/7muE873jcc702O9z/He6zjfdzxX8H4P3L850H+Vx3/3Q79gUMP4tDnOPRSDv0aQ0/o0Hc69LYM/bNDj+7gAxi8hoOfcfBMDL7Mwfs5+EsGD+vgkxm8uIPfd/gpMPwtHH4jDP8Xhx8Pwx/J4VfF8A9z+Lkx/PUYfocO/0mGH6jDn5Xhl8vwL3b4STP8vRl+6wz/e0ceASMfgpHXwchPYeTZOPKFGHlPjPwtRh4aI5+OkRfIyG9k5Gky8k0ZebOM/F9FHjMjH5uRV87Ij2fk+Sv6FTD6Lij6RzD6YDD6eSj6kij6qzD6xCj63Sj69ij6Dyn6KCn6QSH6Win6cyH6jP0X/dIYfd8AAFZQOCBAGwAAEHEAnQEqyADIAD5dJo5FI6IhGUo2+DgFxLOTgN+U1MYisZMdHdIW3Q53znZusN9AD9Zusg/cv0Yc0r/mf4V/pn8S/F7FN0x4VeVxEvsS8rmAjiz2ZoBt23xAOIaoCfqT1cO/l+weoP+s3ph9RZ+pjCFIGYeAcPRoztdfnyuZiVsMhFduLE+tqIIuLg9Pqxq0qyAv8KBBLtjxKJ7b7+5TG0TkcrSpiG4qXQG93Z0C5IvtbnxCX+IMwqrH073vX5JMrjVtUE0S+cMWAms1N/35ixc++nsnSiNnptcpCBp9gqErQYNx+eCw3Vkk7VGFZKBQOlBghHhRFb/UtbJCn/jis7AvIA1KMGILoA03G8y9AmzNbRcnImR4cwzwEJdpPppih+4Aj8vylYwnIrKJNNgaAouel3Y/RW2eLG+cqIKPOuZKDXDXfLvAnVXWEiWoBgq0w5wUZVWAam0G1AMqeP8TkX49+1c0SsePH3w0UQw82+TGJKn0BZQB3Xii/E6G/l3eAlSZbx7M6EoIZwy9PoByQXZ+8Gw7+YANQGGpsRSuCHJ/BgJ3MUeX/STxkaTuIgsHsVzxOCZTkw1P0gKfm82Y5/M1adZTupr3WhpAEuVwTpPLfQXyS+k3MfVmZXuK0SebiFaRnYtLQqPHb4vkgMvnFuXWkUfPR1dNEN9HQAThn2IAHqo8xS28ndGZw5AahGG5q7QLD/xbsSek51zV7BtrdQwKXOBg0qJmdc9LQeUkOIsCJOiB2jATBufywXPJBdayBHEuWhlVIuAgOzD5VFy6cC932mVJhvpqydzkyZpWCxrdN2RSn7OUZ0uuu2NN3XBYYu9heRlQJTi3sMscQkNp9f51WYZCEwAFPhjRKp5vGKZmbLyt9y6XZmai8pdkhTUidiI7lWU73vvFHeqbFkj+F3a5PMpcSPPnDHuhdkKxjcBKz0ydHsr+1J+EQnOWKOt0tYtbKXamMfYpL5xcGBqbtihKivKqRpAHSznuPRwKHgBjCfO9Ez4ukDfkZsEZyZxo1ottTTb+K18Ou5obyNcw0ZMN/bV+PuRA0vxVYkI4qn5RmpgP8/au/QbQWeraJ1Fl1elrs6dArTl9Mf5aySxb9Q7QUg8zyTQW83y8tTJBekYQhj5ILeGhuTc11SGSL6+c367AvjmVOINvv3p4AqZ43yZyEP6AH9vfumZEJZkUvl2YKcC6RFKwSwc+6FxkUuYwAAD+6C+NllU1D/ZwP+IFISfEmPbKN2UHdSTqvc8XcivWsf0/2J+0d185M+y+7pvuNytvZB//x5E/dD4gI8e6LUXVlPhd6+B3s6rHYTXjgSC5J0GFoUMx0eO5oVnqMJbI2ZFST+IMzKgFnr7tL0RiAnj7tK4V9QkgnurRe5hzsGFmTVej0S17u7yXpMIPy/23BITxZMW5YwjeQPf3wIQE8O/ta5nOHNvdITPvb0Cg58CLon8d4ynfHLAUI8IwvEtKKjQSXLbxI0wFXt7kx9TzCF9dC1Gpvcx59F74QtQSS39NT1wZpK7HXKOE39b7lrRutRmasrBWzQLqH4HC85AuZVduYnjxHB5ykmyfmFTCrXkHI6m1SZZhUGoGekoYlx+UjFQhR4OVMHH9cTgTVkkSFmvu2GorzjL/6oPEJ1pOuaBk7AGti1lBkgeDp/+m2e32J36vkifKUKF+xFZIHch1o4qsBHyI5lrDBgiQMwk974ZjFXmHNmDR1uf93K6NxeQhROrPtQjnzckUpcdpcSA0XAgM5dMwp3CHM/eB+ufBicJ4e5S7+3ShiSQpxalEudPMJilxySZSrN+zi/XVdlFfcAJA946mov7KzXLDeavn/8KMAIRHmPDm9Sm0PNquWk+ONsWX+OJhV7+CtP55WZcL4OqN2LANSV34fABaN17BKLwkYiWRWy8LcvMDS8VW31SdzmlSb+um2XanZ1uq2xwYMgLRGq2mYJlmQFp/NCPtYYPC2x6OBu9YwQvwfUinUbjsNKjYQZZcQHQZ4oB1YFtnvJ4GsS5yT3d0q8o+MHsu+AS48emkqi8CdVZFJYYmorcYbeNAOyKTFevuLvcNmR8PJMvf+H9vZrxuyWLsYICKrLIpVieWgW40CgYbx9AMvi4VbwFUnboI6NTP1akerlhkULbWoU+r52DG2fZ34GfH3SkLuFkYcTbUS1GUQ/FVIipryqn8bap1+YnrCrqyU9LixVtsKYpWsezVdN6StFwL/FBfFIMVjGGN71F+a/ccj3xSa1VD3AFDpjN78C6CHmNqSFXx9Cs7umP2pu/iQ0Gbk0wkLTzvB4/RQvRPo2EE0djqrgseizQGLbkRwf//k4asfMzgmvIMIkCI8R5md0/0N+e6RN7v+KZTJs77l5rHBEJQ+UBisrUoT1gz49kT8GOY8P/i+LnFFYjX6oKEdnKBWF0fy+MLQi5Pgj6QwMPNIgffAkHac0lUyWuqWdisMrNx4XJod9yMsteHx7EpfQ+vhchgNiyN4QxL0jIXSQhBuxegXCs7JiqEni2EyLWVNReKXN6k5zad+IqiP358siN5p4XWxVEyk9q6uzFI6/RYqqtrptdYn6NaFiKkPOAmP4HZzaheQ4EMnnuA82MjE4ZyUPm4XlvnOU83izaFpHaY6DJiybjxdM//kYo1Tpoh9vfr7CQulR6M88Xj+6sRfiS6fJwKo+9UtcwG6VCJRN9qD586DC+knSaecI0EgiLicgOuQDsN1p5WXX8E3OQNstn4pAZ4fowPOv7IglOYG3axGDRiESbmYEgLnx7Dgbex6JD9B8UBuqhlgcl1hUT0EXXbEx+HWwNYAhzvEn/PTL/jaY+pPv07Ohcb6xYAo+kyoG1XFhurNzKKP14v29ts+u2SG8+KPLG6Iryt/9PMYWfssg7y+3mucTFOp/9isPotXPBWAUrguZJXXZ4yweFNH+Rlm1azZZXBzPN7EvAHK2Y0gt4xxnxNzUqbjTVgUetT1hxXRPTkFD24t/9e3CmfvSp7hW2vt+33sqChOeUJ9msWM5R+npYoKknVEA1TV3GSsuAllccb9pw5oyguP7HFJdQLIr1b7cl/0MtSMLcsfiRHyynGqFcyaOhitwAiEwcFIbjtOb1LfjmaGlL5zs/pNmxjnS1TUYdRmLe8C8vAg6W7Dw/F/WS/MUe2AAZe2MAxIDM18KZT3pWWGgS3jZCo09zxGPSaATYn2VYrrLmJHNjdt8ZqWYjWyukLkGDLdj3E9tMBBEAQVAlkdU8277IbLVBRSFZCUhxdWOOxucYFXDflb6GFIlmUXFSS0Go4IiWnBKuneFRN0KQuz1GzFwexfuAF595Ojl3fu04ySfwP2eR5VoiSqoy2wz+JSqCldBQplJiJ/yRJRuLO23BkcqbsLIflpQBKLO1kIq2RohvIMuUg7tRhki9bnmjvI0o5CRnIlrJWgs9uEeTIoSzk2HjGsFto/fWKE8AGFHxSZjFFdTnFJpRBvapJ4dIQF5YdyZdaiJdTICeYgaC2uH0wBYbl89U4URUxRK05qfqigD7Su8uemT0B7hUU8TonyqZhx94LXCfO551uys+Yi3cIkGiqv4ccGR37OMRqc4a/lDT63nFmL2V+WRf/TjBfYkKl1iMAwWrIW1ofK259gKdNQ2NV/VuThMScV1xwv2KXwYNXq5dL2wnFnagns/sFN5rOzQ8ZsIdhdyXiL+ytTKEhz+U1ChLgo5jVgNUCJ311Hq7l0xQqFRtkhV3D4as4IErCE1HwBFtXyVqofNdbqLecfdBW+6Y/0fSBh/lLN5SdiaZEdjq2LdjJHCUYVQyWFh2VSSKD2URIuUcYHAdCg516c7Pjc9iUeMgHqydxty34OdhvfXqzAvyjGdE1h1D5i5u/o5y4FAZveBlNBhcj5yOmZu9EghvUAsCP+dfsS0/ptn12lU9lmPtDr5Qg5q3teRbokpiHtVLRbJAJrcah89RfWzaymd2XHcS4DDOQ6DKTyBM4/6ZWaZb7InuvPiJVvsfJ7KRwqtY5e2obyRFYOJy+7ITSxL5PgB17WYGH8MswlzzAJyxxlxRostDtaRhHDhcLUKClbp6aiJ4UfaZdOcvDP3OfxFXja8crJtdkEtiP7ApvuW154e9v0ehd4YY9RfaOUj/dC+3P8gx0bKEYFKA9S6YaRlh+nTUyZO33odUuJ8Q4aHfeMYAHty/Y8zPHimeuAEi5//CeBc6TUYEG1tNazwUXnWjBhhA+d1++rJzhIZBN8hjpSK6uw2OakyLKZBgqQ37w169k/tkrfBC18LJk4WeDS+vHznoD1ZCGE6MHwYVskV3shYkEpTFeB7/7hfLErfSem2f3KRV/cxI+Tlv3prZ69UccSu/HMRLjr/gSYLrBM+YbZ5HK1LHjWX3snRee4BLbww7Mi0i9smRCTqazb557kSXyEN2gF6JSkNMa373/XzQRSJzr7Gddu1aexcmI7uMJyIjx9uF394FfKUZrnIi9WFfN6mRlRIzB0M0jBsXET7ykRCX381eqlR+IbmpABlQb2wx3TbhRVlXEqCQushpDXC4etSGKIW7WxAFV/zLbxtAOhCOjxNAKP7/mJS8wtzb5KU7wap72/3ovTozEIV9X4zvOR9M82LWx0D1x/5ziSuIV13sORBHVCNumH6TksP6ns4Lf7exUY2h+ASwpnVUWdAnpF8aBYHMcpi2kBvNG4OL4AEirsGhCwLYi4415k1jy/dkw8Kw8BCRn5feWY+73mc/UZ5Q5TuUY4+ItMRdZ9p+++TjAGDvkmErN6o0zXzfhb4kzqHC9njJPrppLLcAjeblJz8xi4Zk+S174ch7Zvk2lDnyzAmzFcbULYrQV+YQcpWqD3LRsdCFi8gFGlUHqcBrZ0Y5UdTyhTo/DK8yKYY8T3kCwAJZNfRqLuXd/EZVt+uOZRHDs+SsoDK1QB7NGQqYQvvB9W6gerxmw7aE/wRhGdkL/uR3SCIsmXVMPncuDbT6qIzFfEbz3hiN7VZb0waXu9rEwKfJ3mV+BfTnbJxn8/qy22Xs02ID2zzmwsWHwjq8j8I52yx/IfXVu6or/srcCCbi3Zwe9+hAK6EH/JDi7fxxRyq+vMhBBLtFaYAcslj9KZE0YeQ62QGVMtoo2htOZiJx42kYRNN0YJLsgJq4KK1GQZeDDP0G0F3QzVP1iCsvjbxVQhB7UQFOwvwaDxb5YVTW8A0ijlB0FLI7/eMgzB7gLcGbBELBVBZFwXUuhD0cU7XfSYjm7svgMJ/NuOpSf7gfhi8Zfsnv+44GLBrciabfUU6vkbY/o8vH65CkRcX1qdB0IOBTVDp3UArS2vSOmDr5LgmbH6XEsQzzOpAcxRfSgUOsl/Dp44oW5VBd+YSMWAjsUqzqagwolBXl0QB39+dLHrl/3DyvbImQgc66nizY0e5x7VUwu75ISJMhTXSf8Ijbo+KFoenDOjr5I3WrsF9z+EQkkLhIRKHYgET76nov8jSD1yLylPa2It2s0iUTJ+QUWWDoVV6zlazGb85mVpOx7V85LAFuCd9b1sHk4JQcol+bsPzRP+bYifGXr2liu+ZbEwVHDGzljeHreY8VVWFzmCOH8sD8j1uUcs5Sqq0Cays/geaL0uDlhog06xuSUH0xQ2pHrbHi35i/1HxQNsw5kYUKzvc2tFM0osh/9GOovJ6Jyg+jUBO+WNprPpO2K4OGBCD2fDNgGwTwb5JN2O0+PdXH1y1gCLKtN4wzyMUVA0uUD4vp2TbKPWLiYOFVvR7NfwXdxbcdjEURprwjoGeWhQmU166CicZTX1+PyOfRc5Ndw50nTLU2Zwbj1Ap769bhDz6e2EjtbkTmTAMfv8YFXOsrlYPSz+QWp4p1fj7fauJqDmc5J/AxDYf5ZMwlDGHx0vG2Pc43T9YXofuxRAAvxhz9frXQvq6BDAV3+BEq6qSGDcvZDEIp8teUXiKfB8up+V1FJb2r1n3PJ8hnlsRENi7XqN5mFwx3L8nMklTyJG0P/gjpOFiTUA9hun3lJIaDIMz9eYkViFD4DnbdpxS9ZHU6nTK+PucPj0pIWTlu5IG6ziESTYLac7vtBsZX1NuhGMgJOyhVhA9RFp60dlEu+dYyFGCz+8l4YvmB8sG72++1lbdYqggdw7Ub8sKio4CYpryq9Uj0PizPl+iDCxYwHsEYXDPCAh1LzmOCb3j7gEtFF7LTDyTfKh9Sc0zAcHyF/19McPhAyqNjwKb1X8/u3l4cEl6iWBFPEvrZpL1YDY5gaSwqv+rhxoLW8A1xWMJkijVk1Ig3e4y6DqU+ZBgdJ30UxcUoILR9sB+J9AvuQf0Gu6C1gSPBLtIqNVJ6uUAOy9EpEJNxtxaBZYRwwoOwg2UFJ8BsjasAdJ0LHZ9MzIJ2RqnzhhyGtB7VsFV0vLKDRdrMkYB0PEYrjLXy8gmMkZWnj1X9Bl3HCfA6ClzaeNjOKM5TzOX+i7jyQtcPvQiUpe5enxrEPOOim/i2HEusRNWu9sLBtBeIKPXqMvGGNUxNyOjtK+goxohRBQNXEwVhSA04FJoDKJsFIwlHI2p7bjUh0QDPEyp3K8Ig2gfVulQJTSsYU/0YiGGd9ANTMY3mqhyfeTc/ilbjfu7M0dKDkmv6WYPuRPvoWQ+kPtIMABiFmlGqNusLToO6hZtl/gYzp39K1IVf8Q1EbhBrmtR8nMZ3o6uPrtKmoGcPL7rzzMbW8F+73lt2N7+Jwng26ddEqizYvGBRvMhIUfJX9NgWROkQXBBFSOxfvwFMwHDfFDjSPy+ooVgvRPcj4KxM/a2NiEaFsy7QtGWEsuvzRZ+dKQngH/trStMlF7xSNj8GUkdL/PnnmOkCv3k2owYSQG61FnFV15nTfWoBe7sPu+VZf2ZopKa09g2NUIHVXQ3oJQ0liiDCD6Grwxe1mg7iS7wJWhvnx9Umsimx8Jnd5+l4vXl/GLoKODOtmcVTwgiJc80y8a18jsOVXVSh7NJpjMyivXrGQMEIjWGsdDsbXQPw6Wbqa9wp90W+5Mii0lgMOZ2Z4Mo7vUyywufxOQyX/llcGHaKft3hnmINFG/QHXs1sYUXL3rm5MjeZ4//0Q150eesRkS6DYMHsX+ldjzpHKDEWab1MWDkHT1wwG+wpu7qbYRknSduc1slmeMVTOKuKeia6H+EUPW13FuYOLOnFwH7pW73nQboEG6BgsJtyZyN1yryXKC5YkrqhwZTkIzje302fBexPO5/jbUSHGAjrUjBO5kIrY6Mo8yD17gPvhIfCiGTfwN2T0WPERzhMll5/FaW8ZuBp5ZvNmxG+wZ8yF7UBLmC84Httl/fWTUtu/zAP5FCt8JQMqgsKF8O+TAfgp355x1IK/N+ySWpOYozr1jsopLVzKvg6VqwPSpT2PI3OPkyb49HAsnGMLn3pJqtiPo0+Wrb/HL1IQ8XH7C2d6pwQiHKekVwd0iPWNWXo4OxXJFfN3ddE67LvKjAykTy82RYJgoMOtz49CnHiBgpE26rLJ1LQWjJqPbuRqGKYSbGEu3unWej/rmtt/kkTgWROwpAnLWZ4gEE3VBPlOX1UUyklP5N3cCXpbWymgqY/ykGBldUsxkShRE7/ZMaDGmcKKXgTznhKZ5hGG38h2f5iiXOowwOC+3UpsYrzSj13WTyycN4CR3WmJyRfGbtUcfZ1zNAUanNyOe37DKCqbPQJ6h5AZ3F0HmpkPXJ652/S4pF9SEVBAsaIOGLVu1dPXt0anobPSGB3JbDXCPiTtuB8kl/RxxxbJ1jjkIm8KdZPn/GDnfCl0Tfie4v4oMvHYfLPVuIXeikPbR6hN7LlMP7C0GxdeEsWqODIWiV4d/C5VFOabfJ7NyP6olqfPXjDL3yhguCjIH+n7ODHi2yJxMqStO51MQIL9nW9R+W2E1ic96Bn0YfAMfKYFmdvYHuWWF1MiOZuPwUj1YyQuj9QClL9SnbSz5Ssn1HOc5IOnPoMOAjKtfO+5SiV2jaLFPFzqS9RrS8dL/fW7HCyYqwUvXtYt7vWQoHvnPC8Mg4dzeMdfU4xlsjZOhGApIhjcJpbcz6Ahy+NzoZOVmqRI4ztwNapJv6eFqQz4sS/UpFBf+vyY251hjhnA/cWdAMk8s5guBNuuLcgiwq3zzFLUnN4FwYuYRbQaxIAgsSOGy/PpUouBAkJFj7zCblRtan9Txf/k2JyMyJDFDuSqoe4DjObCewC/f+t7BZqnP4Q7/qI/6HLNrwf0+hB/iglCQYxl7903ru2r3kv0U2TARDPyEVijcgEskSvJ9SRyKdE6VlgFafXnGb3Pzu4+Z/m2URwGu/YWh6SjSMxWcutT5V0AkXocJYvC4hSZ47lhMsCMw5aXnHt8xFMI7EM4e7LS9iRW2tIeWkm2hJfRFlaKPVs8gLIgCsMSAyvWQM6tk7Z/nMNxsht5NmaSadz57idzF95kN7RmQ7yI/jL5sr0FwDGbc10oP/L/cLiZln8z8fS3wJ+nxhZRO2p9ABVxCgdxMMjbbKxTg/gDeaS+jbJU1etiKiBK4J1rVJ5SejHfSjGjnCcMUmx7LJTW5sM0ZPRmIlalqYtUOBjzoup/xxjSgtLCnRvxS+NWBX9mEp3OdjDPhnmBIEkOgBa8INL1Fz5CbvRENyxf2gf1zNQeUgLqWPMPzP3pS9yQqBKgmGh8SuV6arxnwHU4oCKdFV+tu8Xw05qsfVK4xdIp/KFQJSXbUC9u1L3q7RZlS5ZGRBVjsRBy0aVX+BkLDH/2BKzsJe2yvjisRqUZG9oc1XhZz+H43YAbQ8Rb4XsJD8CRJBuj+DwLG6PyUZ+XBh2+FuFqKzTX2pC0Vivkq4egL/1hSPrB0LFDsa0TPN+xiu8jeCX8B+oGumkZWmZ3ETq+6GCYzsgEeHM+9BScR1jLuPSy2K4b7iYgwZFDgABupGznCKx8sDPojx2JXAXPhiTAh0rLx7784dIOV+IesC7PD2QGslH0wAAxheiQ4haieenl7078aO72353djcTxz/Xo0LAROVVvQMDyhRsXGa7aESo25o4iYuqpk06M/u+cEd7FU97VCRO+fQCZ6Wh2yrLrP5pI1+wu8RZzyGfiMh7ih/tXuF+//+WB7/DKlUaOEyS9Z3jnOIL0E1jxAXnQMw//QgvvfWDAAaaiHXSPRim4aTQHA+EUfR31M2W/RQfPndldcT0fTzg8S0LNI6Sh1hCkAeYSDsfCEI2aRqzEBIZO+YjKLfQp5ZfsJA840/hx+DuDkZtyQcAK8dlIFj3SkW8yky+RIyKGJtkVsoDjwVNlpjryJ/1UMwzlCQl/7IApeRqMQGMaH1aWy06+Al9b4xRP4J9Pd/OOacV3h0axv/D1L+3RYb/7sIbO1MwAAAAAA==",V3="data:image/webp;base64,UklGRvoEAABXRUJQVlA4WAoAAAAQAAAANwAANwAAQUxQSH0BAAABgFxbe9rol+VdmNdDJaSHpIHhXoJdDBQQaIRqGGbexrK+hSGJvikgIhi4baRoOrPMdL0vyDooX0TyreFo9gdr8TcbDVt5EfGVpGOjUO58fIM1uBmf57YMaJFG9xGANSa0AGBDYyyAx25DRG+c6km9+wpEI1wDawzw2q2Lt1miJ3L8BAQWG8EGwNOxiLdRsfxFMrR54CIvegM7mCVCWwVmB2tVS/MLAbZGgK+m6HX2DQMHMPhOV092YuZId1IaUzozj8yVzjNaJdOuEcAZAlyLTtghVnCIFQ5jqrzKWxi6lDB8q3gq8rvxNJdJXdGiVPXTWrdi7WdVKV96MHAMg574KvMe+a6994yS08h3752KTBG4lwBTKd7DuheL+2I7Moa2OzAMMeiMWTJeImRIiOUfK/kPNFia8QQ08IrwGuKdN9755t0n3v3lvRe894n2HhLfX957T/u+8L5ntO8n7XvN4wc0PkLjPzS+ReN3ND5J4680vszi5//jf4D2/yEAVlA4IFYDAABwEACdASo4ADgAPmkskUWkIqGYDAZ8QAaEs4BmNP/7Jcn0fQGFAWJP4XQyurvR1Bv1f3xT9ay2889OSvnZfnTMRg9SrMhf9f2QbCU3ufuqO/dsjQit6mbzH/sRL0wq20aSVks8AkqaQovdu/y+MmHN6EZA6HZFbsnlwxCxoH5ZtSJSvko8YDiaGZhQAAD+6ntuewKilFSd+7fBk4L2mVm/6Z3lWgAkm6KT8lRI1cx24d2Ur0kx2wwc1PhTbD8jnWUQRJboEQ5h9GOGtb9+lD6lzrl3XiLVAGp9guHK5w0wQY8QO4moBdhRqIBsfV3yXNUUkHXsXSnULbnAeBzeLXzRvXEzFpogyd6PLQIczeqDyVMNDLsbuJXdpRPXfh6fd+hUnexGmSbVCci4dzmP1FSp/wDvD+fD0Hm2bb+YBIXbhk+78HJbwss25hCU5Q87HJeWJJbdh/7dKuP0eLzW91YxsgU3e0Vwm6P4Tre0aon65gaA/r7yWc5jprquyOLEJwHZxB6laPNVu1EX2v0OB55oExRJslobd31hEg8iJnnDWN28n828auG/Ly72e6wccVmR/ziNNP3lgpqI0oYgitGHOembC29z9eJajBtaKPorIvXaAxlZO7CIuRTsHuUGVKnWXbVpa9bsgAa5SFs8KjRqkUei9DwveFrV28+iOD01aWarKM0VdZD+0n0lc3JJxAGfPUO6cgqVrhFR6vZpmKrytYWXm4gEIw51HjtYNIgk4G/NER4qJYuf/lDcSd4dd4BOfwcP50TsLGuz7JYz9P6ZDNBrbMVLeQlvccFVgeZMmg4Wd2XlpJ0qDhS87GbR0/g28nIxCbug7VTyuKld4uOHDqxLxW3jvR8RIB/VPfAIipxhA76AXdYkPWuu8JTtq6x5MHf9Le/EYryv/uEkxTfgy5CEzs8aHAZopSnA+oiReI8z2d5RCVDXhyOfLcKAcyNHn43sQk4/whT4enlqa4mCFVWnHdrDmp4Vku01uILzUUi7bmH4JmVCTd/M26BkeiVW/EGh0VIZmgD8n2h7d4RcmeIK/2bntYJ2EkR86KyeH7dIBTewY1CyAmxUAhyZAALAu8TOB7aA0Q9TIBZiPxLgMtWWtv8IDsgWsDo9/N29CaRyXrgAAA==",Z3={new:"🌑","waxing-crescent":"🌒","first-quarter":"🌓","waxing-gibbous":"🌔",full:"🌕","waning-gibbous":"🌖","last-quarter":"🌗","waning-crescent":"🌘"},Ot=w.memo(function({phase:o,angle:l,style:u,size:h=16,south:d=!1}){if(u==="emoji")return s.jsx("span",{"aria-hidden":!0,style:{fontSize:h*.9,lineHeight:1},children:Z3[o]});const f=u==="realistic"?48:46,g=(l%360+360)%360,p=g<180,y=Math.abs(Math.cos(g*Math.PI/180))*f,b=g<90||g>270,j=`M50 ${50-f}A${f} ${f} 0 0 1 50 ${50+f}A${y} ${f} 0 0 ${b?0:1} 50 ${50-f}Z`,M=d?{transform:"rotate(180deg)"}:void 0,k=p?void 0:"matrix(-1 0 0 1 100 0)";if(u!=="realistic")return s.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:M,children:[s.jsx("circle",{cx:"50",cy:"50",r:f,fill:"none",stroke:"var(--moon-rim)",strokeWidth:5}),s.jsx("path",{d:j,transform:k,fill:"currentColor"})]});const D=h>=24,G=`moon-${Math.round(g*10)}-${D?"l":"s"}`,R=D?q3:V3;return s.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:M,children:[s.jsxs("defs",{children:[s.jsx("clipPath",{id:`${G}-disc`,children:s.jsx("circle",{cx:"50",cy:"50",r:f})}),D&&s.jsx("filter",{id:`${G}-soft`,x:"-20%",y:"-20%",width:"140%",height:"140%",children:s.jsx("feGaussianBlur",{stdDeviation:b?1.1:2.4})}),s.jsx("mask",{id:`${G}-lit`,children:s.jsx("path",{d:j,transform:k,fill:"#fff",stroke:"#fff",strokeWidth:D?1:3,filter:D?`url(#${G}-soft)`:void 0})})]}),s.jsx("circle",{cx:"50",cy:"50",r:f,fill:"#10151f"}),s.jsxs("g",{clipPath:`url(#${G}-disc)`,children:[s.jsx("image",{href:R,width:"100",height:"100",opacity:D?.2:.3}),s.jsx("image",{href:R,width:"100",height:"100",mask:`url(#${G}-lit)`})]}),s.jsx("circle",{cx:"50",cy:"50",r:f,fill:"none",stroke:"var(--moon-rim)",strokeWidth:D?.8:3})]})}),X3=(i,o)=>({fontWeight:Gs[i.fontWeight],color:qs(i.textColor,o)||void 0});function Q3({day:i,calendar:o,settings:l,first:u}){const h=l[`${o}Settings`],d=nr(i,o,l),f=gn(i,o,h.language),g=o==="panchang"&&!d&&!u?qn(i.panchang.tithi.paksha,h.language):f;return s.jsxs("div",{className:`other-date ${o} ${d?"opens":""}`,style:{color:qs(h.textColor,l.theme)||void 0},children:[s.jsx("span",{className:`other-day ${h.language}`,style:{fontWeight:Gs[h.fontWeight]},children:Zn(i,o,h.language)}),s.jsx("span",{className:`other-word ${h.language}`,children:g})]})}const W3=w.memo(function({day:o,settings:l,isSelected:u,first:h,tabIndex:d,onSelect:f}){const{primaryCalendar:g,userLocation:p}=l,y=l.enabledCalendars,b=l[`${g}Settings`],j=Js(o.date,p),M=y.includes("hijri")?th(o,l):null,k=jn(o,y,l),{sunrise:D,sunset:G}=w3(o,l),R=qs(Sf(o.dayOfWeek,l.weekdayColors),l.theme),A=o.events.some(O=>O.holiday),J=o.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});return s.jsxs("button",{type:"button",onClick:()=>f(o),tabIndex:d,"data-day":o.date.getTime(),"aria-label":[J,...o.events.filter(O=>O.holiday).map(O=>O.title),...k.map(O=>O.name)].join(", "),"aria-current":o.isToday?"date":void 0,"aria-pressed":u,className:`day-cell ${o.isToday?"today":""} ${u?"selected":""} ${o.isCurrentMonth?"":"other-month"}`,style:R&&l.weekdayColorMode==="grid"?{background:`color-mix(in srgb, ${R} 16%, var(--bg-surface))`}:void 0,children:[s.jsxs("span",{className:"day-top",children:[s.jsx("span",{className:`day-main ${b.language}`,style:{...X3(b,l.theme),fontSize:Math.min(b.fontSize,64),...R&&l.weekdayColorMode==="text"?{color:R}:null,...A?{color:"var(--holiday)"}:null},children:Zn(o,g,b.language)}),g==="panchang"&&s.jsx("span",{className:"day-half",children:qn(o.panchang.tithi.paksha,b.language)}),s.jsx("span",{className:"day-moon",title:`${j.name}, ${j.illumination}% lit at sunset`,children:s.jsx(Ot,{phase:j.phase,angle:j.angle,style:l.moonIconStyle,size:18,south:p.latitude<0})})]}),s.jsxs("span",{className:"day-notes",children:[k.map(O=>s.jsx("span",{className:`key-day ${O.calendar}`,children:O.name},O.name)),M&&s.jsx("span",{className:`sighting ${M.band}`,title:Ps[M.band].long,children:Ps[M.band].short}),o.events.slice(0,2).map(O=>s.jsxs("span",{className:`event-badge ${O.holiday?"holiday":""}`,style:{"--own":O.color||"var(--gold-primary)"},children:[O.emoji&&s.jsx("span",{children:O.emoji}),O.imageUrl&&s.jsx("img",{src:O.imageUrl,alt:"",className:"w-3 h-3 rounded-full object-cover"}),s.jsx("span",{className:"truncate",children:O.title})]},O.id)),o.events.length>2&&s.jsxs("span",{className:"more",children:["+",o.events.length-2," more"]})]}),s.jsxs("span",{className:"day-others",children:[y.filter(O=>O!==g).map(O=>s.jsx(Q3,{day:o,calendar:O,settings:l,first:h},O)),l.showSunTimes&&s.jsxs("span",{className:"day-sun",title:"Sunrise and sunset",children:[s.jsxs("span",{children:["↑",Ya(D,p,!0)]}),s.jsxs("span",{children:["↓",Ya(G,p,!0)]})]})]})]})});function $3({pictureHeader:i}){if(!i.enabled||!i.imageData)return null;const o=C8[i.height],l=D8[i.borderRadius],u={width:"100%",height:o,objectFit:i.fit,objectPosition:i.position,borderRadius:i.borderRadius!=="none"?`${l} ${l} 0 0`:void 0},h={position:"relative",overflow:"hidden"},d={textAlign:"center",padding:"0.5rem 1rem",fontSize:"0.875rem",fontWeight:500},f={...d,position:"absolute",bottom:0,left:0,right:0,backgroundColor:"rgba(0, 0, 0, 0.6)",color:"white"},g={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"},p={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"};return s.jsxs("div",{style:h,children:[i.showCaption&&i.caption&&i.captionPosition==="above"&&s.jsx("div",{style:p,children:i.caption}),s.jsxs("div",{style:{position:"relative"},children:[s.jsx("img",{src:i.imageData,alt:i.caption||"Calendar header",style:u}),i.showCaption&&i.caption&&i.captionPosition==="overlay"&&s.jsx("div",{style:f,children:i.caption})]}),i.showCaption&&i.caption&&i.captionPosition==="below"&&s.jsx("div",{style:g,children:i.caption})]})}function xf(){const[i,o]=w.useState(()=>new Date);return w.useEffect(()=>{const l=()=>o(h=>ta(h)===ta(new Date)?h:new Date),u=setInterval(l,3e4);return document.addEventListener("visibilitychange",l),()=>{clearInterval(u),document.removeEventListener("visibilitychange",l)}},[]),i}function Nf(){const{settings:i,setMain:o}=ue(),{events:l}=st(),u=xf(),[h,d]=w.useState(u),[f,g]=w.useState(1),{primaryCalendar:p,firstDayOfWeek:y,hijriAdjustment:b,hijriRule:j,monthSystem:M,panchangAdjustment:k,userLocation:D}=i,G=w.useMemo(()=>({hijriAdjustment:b,hijriRule:j,monthSystem:M,panchangAdjustment:k,userLocation:D}),[b,j,M,k,D]),R=w.useMemo(()=>B3(h,p,y,l,G),[h,p,y,l,G,u]),A=w.useCallback(B=>{g(B),d(C=>C3(C,p,B,G))},[p,G]),J=w.useCallback(B=>{d(C=>(g(B<C?-1:1),B))},[]),O=ta(u)>=ta(R.first)&&ta(u)<=ta(R.last),I=w.useCallback(B=>{O&&d(new Date),o(B)},[O,o]);return{...R,basis:G,today:u,hasToday:O,direction:f,go:A,jump:J,lead:I,anchor:h}}function F3({onDaySelect:i,selectedDate:o,onCalendars:l}){const{settings:u}=ue(),h=Nf(),{days:d,basis:f,first:g,last:p,go:y,jump:b}=h,j=w.useRef(null),M=w.useRef(null),k=u.layout==="vertical",D=d.length/7,G=w.useCallback(C=>{i(C.date),C.isCurrentMonth||b(C.date)},[i,b]);w.useEffect(()=>{M.current!==null&&(j.current?.querySelector(`[data-day="${M.current}"]`)?.focus(),M.current=null)},[d]);const R=C=>{const X=Number(C.target.dataset.day);if(!X)return;const $=k?{ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}:{ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};if(C.key==="PageUp"||C.key==="PageDown"){C.preventDefault(),y(C.key==="PageUp"?-1:1);return}const va=$[C.key];if(!va)return;C.preventDefault();const ga=Ma(new Date(X),va),q=j.current?.querySelector(`[data-day="${ga.getTime()}"]:not(.other-month)`);q?q.focus():(M.current=ga.getTime(),b(ga))},A=o?ta(o):null,J=d.filter(C=>C.isCurrentMonth),O=(J.find(C=>ta(C.date)===A)??J.find(C=>C.isToday)??J[0]).date,I=u.enabledCalendars.filter(C=>C!==u.primaryCalendar),B=k?Array.from({length:d.length},(C,X)=>d[X%D*7+Math.floor(X/D)]):d;return s.jsxs("div",{className:"calendar-container","data-export-name":I3(g,p),children:[s.jsx($3,{pictureHeader:u.pictureHeader}),s.jsx(G3,{settings:u,basis:f,span:{first:g,last:p},hasToday:h.hasToday,onGo:y,onJump:b,onToday:()=>{const C=new Date;i(C),b(C)},onLead:h.lead,onCalendars:l}),s.jsxs("div",{className:`month-well ${k?"flex gap-1":""}`,children:[s.jsx(L3,{firstDayOfWeek:u.firstDayOfWeek,vertical:k,weekdayHeader:u.weekdayHeader,language:u.enabledCalendars.length===1?u[`${u.primaryCalendar}Settings`].language:"english"}),s.jsxs("div",{ref:j,onKeyDown:R,className:`day-grid ${u.cellShape} ${h.direction>0?"from-right":"from-left"}`,style:{gridTemplateColumns:`repeat(${k?D:7}, minmax(0, 1fr))`},children:[s.jsx(jf,{days:d,others:I,basis:f,vertical:k,firsts:C=>{const X=[...C.querySelectorAll(":scope > button")];return k?X.slice(0,D):X.filter(($,va)=>va%7===0)}}),B.map(C=>s.jsx(W3,{day:C,settings:u,first:C===d[0],isSelected:ta(C.date)===A,tabIndex:C.date===O?0:-1,onSelect:G},te(C.date)))]},g.getTime())]})]})}function I3(i,o){return i.getDate()===1&&o.getMonth()===i.getMonth()?te(i).slice(0,7):`${te(i)}-to-${te(o)}`}const a5={gregorian:"Always at midnight.",hijri:"The Islamic day starts at sunset, so this time follows the sun.",panchang:"The Hindu date follows the moon. Every hour the moon moves a little further from the sun in the sky. Each time the gap grows by one thirtieth of a circle, a new date starts. That takes 19 to 26 hours, so the time is different every day."};function kf({day:i,settings:o,basis:l,calendars:u}){const h=l.userLocation,d=u.includes(o.primaryCalendar)?o.primaryCalendar:u[0],f=A=>zs(Ma(i.date,A),h),g=A=>tt(Ma(i.date,A),h).sunset??f(A+1),p=A=>tt(Ma(i.date,A),h).sunrise??f(A),[y,b]=d==="hijri"?[g(-1),g(0)]:d==="panchang"?[p(0),p(1)]:[f(0),f(1)],j=A=>Math.min(100,Math.max(0,(A-y)/(b-y)*100)),M=(A,J)=>Et(J,Vn(o[`${A}Settings`].language)),k=A=>new Date(A+ql(h,A)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",weekday:"short",day:"numeric",month:"short"}),D=[d,...u.filter(A=>A!==d)].map(A=>{const J=A==="panchang"?Ic(y,b+1).map($=>({from:$.from,to:$.to,number:M(A,$.number)})):[-1,0,1,2].map($=>A==="hijri"?{from:g($-1),to:g($),number:M(A,mt(Ma(i.date,$),l).day)}:{from:f($),to:f($+1),number:M(A,Ma(i.date,$).getDate())}),O=J.filter($=>$.to>y+6e4&&$.from<b-6e4),I=O.slice(1).map($=>$.from),B=O[O.length-1],C=I[0]??B.to,X=J.find($=>Math.abs($.from-C)<6e4);return{calendar:A,pieces:O,turns:I,next:C,was:O[0].number,will:X?.number}}),G=D.flatMap(A=>A.turns.map(J=>({ms:J,calendar:A.calendar}))).sort((A,J)=>A.ms-J.ms),R=d==="hijri"?["Sunset","Next sunset"]:d==="panchang"?["Sunrise","Next sunrise"]:["Midnight","Midnight"];return s.jsxs("section",{className:"details-card",children:[s.jsx("h4",{children:"When does the date change?"}),s.jsxs("p",{className:"quiet",children:["The bars show one ",at[d]," day. Each line marks the moment another calendar moves to its next date."]}),s.jsxs("div",{className:"turns",children:[s.jsxs("div",{className:"turns-scale",children:[s.jsxs("span",{children:[R[0],s.jsx("b",{children:Ya(y,h)}),s.jsx("small",{children:k(y)})]}),s.jsxs("span",{children:[R[1],s.jsx("b",{children:Ya(b,h)}),s.jsx("small",{children:k(b)})]})]}),s.jsxs("div",{className:"turns-stage",style:{paddingTop:G.length*28+4},children:[D.map(A=>{const{language:J}=o[`${A.calendar}Settings`];return s.jsxs(w.Fragment,{children:[s.jsx("span",{className:`turn-name ${A.calendar}`,children:at[A.calendar]}),s.jsx("div",{className:`turn-bar ${A.calendar}`,children:A.pieces.map((O,I)=>s.jsx("span",{className:I%2?"next":"",style:{left:`${j(O.from)}%`,width:`${j(O.to)-j(O.from)}%`},children:j(O.to)-j(O.from)>7&&s.jsx("b",{className:J,children:O.number})},O.from))})]},A.calendar)}),G.map(({ms:A,calendar:J},O)=>{const I=j(A);return s.jsx("div",{className:`turn-line ${J}`,style:{left:`${I}%`,top:O*28},children:s.jsx("b",{style:{transform:`translateX(-${I<18?8:I>82?92:50}%)`},children:Ya(A,h)})},`${J}${A}`)})]}),s.jsx("ul",{className:"turn-list",children:D.map(A=>{const{language:J}=o[`${A.calendar}Settings`];return s.jsxs("li",{className:A.calendar,children:[s.jsxs("p",{children:[s.jsx("b",{children:at[A.calendar]})," ",s.jsxs("span",{className:J,children:[gn(i,A.calendar,J),A.calendar==="panchang"&&` ${qn(i.panchang.tithi.paksha,J)}`]})]}),s.jsxs("p",{className:"turn-when",children:[s.jsx("span",{className:J,children:A.was}),A.will&&s.jsxs(s.Fragment,{children:[" to ",s.jsx("span",{className:J,children:A.will})]})," at ",Ya(A.next,h),", ",k(A.next)]}),A.turns[1]!==void 0&&s.jsxs("p",{className:"turn-when",children:["and again at ",Ya(A.turns[1],h),", ",k(A.turns[1])]}),s.jsx("small",{children:a5[A.calendar]})]},A.calendar)})})]})]})}const Wi=1440,e5="09:00",Tf=[{minutes:0,timed:"At the time",allDay:"On the day"},{minutes:10,timed:"10 min before"},{minutes:60,timed:"1 hour before"},{minutes:Wi,timed:"1 day before",allDay:"1 day before"},{minutes:2*Wi,timed:"2 days before",allDay:"2 days before"},{minutes:7*Wi,timed:"1 week before",allDay:"1 week before"}],Gt=i=>{const[o,l]=i.split(":").map(Number);return`${o%12||12}:${String(l).padStart(2,"0")} ${o<12?"AM":"PM"}`},U7=i=>String(i).padStart(2,"0"),t5=i=>`${te(i)}T${U7(i.getHours())}:${U7(i.getMinutes())}`;function n5(i,o,l){const u=ta(o)-ta(l),h=i.time?Gt(i.time):"",d=u===0?"Today":u===1?"Tomorrow":o.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"});if(!h)return u>1?`${d}, in ${u} days`:d;const[f,g]=i.time.split(":").map(Number),p=(new Date(o.getFullYear(),o.getMonth(),o.getDate(),f,g).getTime()-l.getTime())/6e4;return p===0?`Now, ${h}`:p<=60?`In ${p===60?"1 hour":`${p} minutes`}, at ${h}`:`${d} at ${h}`}function l5(i,o,l,u=400,h=300){const d=i.filter(g=>g.alerts?.length),f=[];if(!d.length)return f;for(let g=0;g<=u;g++){const p=Ma(new Date(o.getFullYear(),o.getMonth(),o.getDate()),g);for(const y of d){if(y.recurring==="none"?y.date!==te(p):!eh(y,p,l))continue;const[b,j]=(y.time??e5).split(":").map(Number);for(const M of new Set(y.alerts)){const k=Ma(p,-Math.floor(M/Wi)),D=new Date(k.getFullYear(),k.getMonth(),k.getDate(),b,j-M%Wi);D<=o||f.push({id:`${y.id}/${te(p)}/${M}`,at:t5(D),title:y.title,text:n5(y,p,D),note:y.description??"",emoji:y.emoji??"",date:te(p),ring:!!y.ring})}}}return f.sort((g,p)=>g.at.localeCompare(p.at)).slice(0,h)}function i5(i,o,l,u=370){if(!i.length)return null;const h=ta(o)+u,d=i.filter(f=>f.recurring!=="none"||vn(f.date)>=o&&ta(vn(f.date))<=h);if(!d.length)return null;for(let f=0;f<=u;f++){const g=Ma(o,f),p=d.filter(y=>eh(y,g,l)).sort(r5)[0];if(p)return{event:p,date:g,days:f}}return null}const r5=(i,o)=>(i.time??"").localeCompare(o.time??""),s5=i=>i===0?"Today":i===1?"Tomorrow":`In ${i} days`;function nh({sun:i,moon:o,moonTimes:l,settings:u}){const h=u.userLocation,d=s.jsx(Ot,{phase:o.phase,angle:o.angle,style:u.moonIconStyle,size:34,south:h.latitude<0});return s.jsxs("div",{className:"rise-set",children:[s.jsx(Cs,{kind:"sun up",name:"Sunrise",at:i.sunrise,none:"No sunrise",settings:u,children:s.jsx("i",{className:"sun-disc"})}),s.jsx(Cs,{kind:"sun down",name:"Sunset",at:i.sunset,none:"No sunset",settings:u,children:s.jsx("i",{className:"sun-disc"})}),s.jsx(Cs,{kind:"moon up",name:"Moonrise",at:l.rise,none:"Not on this day",settings:u,children:d}),s.jsx(Cs,{kind:"moon down",name:"Moonset",at:l.set,none:"Not on this day",settings:u,children:d})]})}function Cs({kind:i,name:o,at:l,none:u,settings:h,children:d}){return s.jsxs("div",{className:`rise-scene ${i} ${l===null?"none":""}`,children:[s.jsx("span",{className:"rise-glow","aria-hidden":!0}),s.jsx("span",{className:"rise-disc","aria-hidden":!0,children:d}),s.jsxs("svg",{className:"rise-land",viewBox:"0 0 170 26",preserveAspectRatio:"none","aria-hidden":!0,children:[s.jsx("path",{d:"M0 12C22 4 40 6 62 11S104 17 124 10 156 5 170 9V26H0Z"}),s.jsx("path",{d:"M0 19C30 12 58 20 88 18S140 13 170 18V26H0Z"})]}),s.jsxs("span",{className:"rise-text",children:[s.jsx("small",{children:o}),s.jsx("b",{children:l===null?u:Ya(l,h.userLocation)})]})]})}const Pl=[[-18,12,19,38],[-12,24,36,76],[-7,53,67,120],[-3,137,99,131],[0,216,138,99],[4,232,184,125],[10,137,182,215],[35,88,150,206]];function P7(i){const o=Pl.findIndex(d=>d[0]>=i);if(o===0)return`rgb(${Pl[0].slice(1).join(",")})`;if(o<0)return`rgb(${Pl[Pl.length-1].slice(1).join(",")})`;const l=Pl[o-1],u=Pl[o],h=(i-l[0])/(u[0]-l[0]);return`rgb(${[1,2,3].map(d=>Math.round(l[d]+(u[d]-l[d])*h)).join(",")})`}const _l={day:{name:"Daylight",looks:"Full, clear light",scene:["#5694ce","#c1def0"],land:"#447153",stars:0,sun:11},golden:{name:"Golden hour",looks:"Low sun, long shadows",scene:["#84afd0","#f7cd8e"],land:"#695a37",stars:0,sun:27},civil:{name:"Civil twilight",looks:"Sun is down, still easy to see",scene:["#5265a0","#e59970"],land:"#34344e",stars:1,sun:null},nautical:{name:"Nautical twilight",looks:"Only outlines are left",scene:["#223063","#86648c"],land:"#161b33",stars:4,sun:null},astronomical:{name:"Astronomical twilight",looks:"A last trace of glow",scene:["#121c3c","#2e3a6a"],land:"#0c1124",stars:6,sun:null},night:{name:"Night",looks:"Fully dark, all stars out",scene:["#080d1c","#131b35"],land:"#05080e",stars:8,sun:null}},Pc=i=>i>=6?"day":i>=-.833?"golden":i>=-6?"civil":i>=-12?"nautical":i>=-18?"astronomical":"night",Ol=[[-18,[6,11,25],[17,27,54]],[-12,[11,20,46],[38,52,98]],[-6,[27,42,88],[142,96,124]],[-1,[44,70,124],[226,140,92]],[4,[48,90,148],[243,190,128]],[12,[38,98,164],[176,208,228]],[40,[26,92,164],[132,182,222]]];function u5(i){const o=Ol[Ol.length-1],l=Math.min(o[0],Math.max(Ol[0][0],i)),u=Math.max(1,Ol.findIndex(p=>p[0]>=l)),h=Ol[u-1],d=Ol[u],f=(l-h[0])/(d[0]-h[0]),g=(p,y)=>`rgb(${p.map((b,j)=>Math.round(b+(y[j]-b)*f)).join(",")})`;return[g(h[1],d[1]),g(h[2],d[2])]}const rt=360,dn=190,O7=22,G7=24,Gl=36e5;function o5({sun:i,place:o,isToday:l}){const u=w.useId().replace(/:/g,""),[h]=w.useState(()=>Date.now()),[d,f]=w.useState(null),g=i.start+24*Gl,p=d??(l&&h>=i.start&&h<g?h:i.noon),{path:y,stops:b,ground:j,y:M}=w.useMemo(()=>{const B=Array.from({length:97},(q,ea)=>{const Ha=i.start+ea*Gl/4;return{t:Ha,alt:Rs(Ha,o)}}),C=q=>Math.sin(q*Math.PI/180),X=Math.max(...B.map(q=>C(q.alt)),.12),$=Math.min(...B.map(q=>C(q.alt)),-.12),va=q=>O7+(X-C(q))/(X-$)*(dn-O7-G7-12),ga=q=>(q-i.start)/(24*Gl)*rt;return{y:va,ground:va(0),path:B.map((q,ea)=>`${ea?"L":"M"}${ga(q.t).toFixed(1)} ${va(q.alt).toFixed(1)}`).join(""),stops:B.filter((q,ea)=>ea%2===0).map(q=>({at:(q.t-i.start)/(24*Gl),color:P7(q.alt)}))}},[i,o]),k=B=>(B-i.start)/(24*Gl)*rt,D=Rs(p,o),G=Pc(D),R=B=>{const C=B.currentTarget.getBoundingClientRect();f(i.start+Math.min(.9999,Math.max(0,(B.clientX-C.left)/C.width))*24*Gl)},A=[["↑",i.sunrise],["↓",i.sunset]].filter(B=>B[1]!==null),J=(B,C)=>B===null||C===null?"—":`${Ya(B,o,!0)} – ${Ya(C,o,!0)}`,O={night:`until ${Ya(i.astronomical[0],o,!0)}`,astronomical:J(i.astronomical[0],i.nautical[0]),nautical:J(i.nautical[0],i.civil[0]),civil:J(i.civil[0],i.sunrise),golden:J(i.sunrise,i.golden[0]),day:`from ${Ya(i.golden[0],o,!0)}`},I={night:`from ${Ya(i.astronomical[1],o,!0)}`,astronomical:J(i.nautical[1],i.astronomical[1]),nautical:J(i.civil[1],i.nautical[1]),civil:J(i.sunset,i.civil[1]),golden:J(i.golden[1],i.sunset),day:`until ${Ya(i.golden[1],o,!0)}`};return s.jsxs(s.Fragment,{children:[s.jsxs("p",{className:"sun-now","aria-live":"polite",children:[s.jsx("i",{style:{background:P7(D)}}),s.jsxs("span",{children:[s.jsx("b",{children:Ya(p,o)})," ",_l[G].name]}),s.jsxs("small",{children:["Sun ",Math.abs(D).toFixed(0),"° ",D>=0?"up":"below horizon"]})]}),s.jsxs("svg",{className:"sun-chart",viewBox:`0 0 ${rt} ${dn}`,role:"img","aria-label":`The sun from midnight to midnight. Sunrise ${Ya(i.sunrise,o)}, sunset ${Ya(i.sunset,o)}.`,onPointerDown:B=>{B.currentTarget.setPointerCapture(B.pointerId),R(B)},onPointerMove:B=>B.buttons>0&&R(B),children:[s.jsxs("defs",{children:[s.jsx("linearGradient",{id:`${u}s`,children:b.map(B=>s.jsx("stop",{offset:B.at,stopColor:B.color},B.at))}),s.jsxs("radialGradient",{id:`${u}g`,children:[s.jsx("stop",{offset:"0",stopColor:"#f9d791",stopOpacity:"0.75"}),s.jsx("stop",{offset:"1",stopColor:"#f2b053",stopOpacity:"0"})]}),s.jsx("clipPath",{id:`${u}a`,children:s.jsx("rect",{width:rt,height:j})}),s.jsx("clipPath",{id:`${u}b`,children:s.jsx("rect",{y:j,width:rt,height:dn-j})})]}),s.jsx("rect",{width:rt,height:dn,fill:`url(#${u}s)`}),s.jsx("path",{d:`M0 ${j}C50 ${j-9} 90 ${j-2} 140 ${j-6}S230 ${j-11} 280 ${j-4}S340 ${j-8} ${rt} ${j-3}V${dn}H0Z`,fill:"#0c1320",opacity:"0.42"}),s.jsx("rect",{y:j,width:rt,height:dn-j,fill:"#0c1320",opacity:"0.5"}),s.jsx("path",{d:y,clipPath:`url(#${u}b)`,fill:"none",stroke:"#fff",strokeOpacity:"0.45",strokeWidth:"1.5",strokeDasharray:"3 4"}),s.jsx("path",{d:y,clipPath:`url(#${u}a)`,fill:"none",stroke:"#fff",strokeOpacity:"0.95",strokeWidth:"2.2"}),s.jsx("line",{x2:rt,y1:j,y2:j,stroke:"#fff",strokeOpacity:"0.5"}),A.map(([B,C])=>s.jsxs("g",{children:[s.jsx("circle",{cx:k(C),cy:j,r:"3.4",fill:"#fff"}),s.jsxs("text",{x:k(C),y:j+15,textAnchor:"middle",className:"sun-mark",children:[B," ",Ya(C,o)]})]},B)),s.jsx("line",{x1:k(p),x2:k(p),y1:0,y2:dn-G7+6,stroke:"#fff",strokeOpacity:"0.55"}),D>-1&&s.jsx("circle",{cx:k(p),cy:M(D),r:"26",fill:`url(#${u}g)`}),s.jsx("circle",{cx:k(p),cy:M(D),r:"8",fill:D>-1?"#fae1a6":"none",stroke:D>-1?"#fff":"#fae1a6",strokeWidth:"1.6",strokeDasharray:D>-1?void 0:"3 2.4"}),["12 AM","6 AM","12 PM","6 PM","12 AM"].map((B,C)=>s.jsx("text",{x:C===0?8:C===4?rt-8:C*rt/4,y:dn-8,textAnchor:C===0?"start":C===4?"end":"middle",className:"sun-hour",children:B},C))]}),s.jsx("p",{className:"quiet sun-hint",children:"Drag across the picture to see any moment of the day."}),s.jsxs("div",{className:"stages",children:[s.jsxs("div",{className:"stages-head",children:[s.jsx("span",{}),s.jsx("b",{children:"Morning"}),s.jsx("b",{children:"Evening"})]}),["day","golden","civil","nautical","astronomical","night"].map(B=>s.jsxs("div",{className:`stage ${B===G?"on":""}`,children:[s.jsx(c5,{stage:B}),s.jsxs("p",{children:[s.jsx("b",{children:_l[B].name}),s.jsx("small",{children:_l[B].looks})]}),s.jsx("span",{children:O[B]}),s.jsx("span",{children:I[B]})]},B))]})]})}function c5({stage:i}){const{scene:[o,l],land:u,stars:h,sun:d}=_l[i],f=`scene-${i}`;return s.jsxs("svg",{viewBox:"0 0 56 44",className:"scene","aria-hidden":!0,children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:f,x2:"0",y2:"1",children:[s.jsx("stop",{stopColor:o}),s.jsx("stop",{offset:"0.85",stopColor:l})]})}),s.jsx("rect",{width:"56",height:"44",fill:`url(#${f})`}),[[9,7],[31,5],[46,12],[20,14],[39,19],[5,20],[27,23],[50,25]].slice(0,h).map(([g,p])=>s.jsx("circle",{cx:g,cy:p,r:"0.9",fill:"#fff"},g)),d!==null&&s.jsx("circle",{cx:"38",cy:d,r:"5",fill:"#fcf1d1"}),s.jsx("path",{d:"M0 35Q14 29 28 34T56 32V44H0Z",fill:u}),s.jsx("path",{d:"M12 36V27M12 28c-5 0-5-7 0-8 5 1 5 8 0 8Z",fill:u,stroke:u,strokeWidth:"1.6"})]})}function fn({label:i,children:o}){return s.jsxs("div",{className:"details-row",children:[s.jsx("span",{children:i}),s.jsx("span",{children:o})]})}function Cf({date:i,onAddEvent:o,onEditEvent:l}){const{settings:u}=ue(),{events:h}=st(),d=u.userLocation,f=u.enabledCalendars,g=u.panchangSettings.language==="hindi",p=w.useMemo(()=>bn(i,h,u),[i,h,u]),y=w.useMemo(()=>{const B=Ls(i,d),C=B.sunset??B.start+18*36e5;return{sun:B,moon:lr(C),rise:tr(B.start,d),nextNew:Ut(C,0),nextFull:Ut(C,180),tithi:Ic(B.sunrise??C,(B.sunrise??C)+1)[0]}},[i,d]),{sun:b,moon:j}=y,{hijri:M,panchang:k}=p,D=B=>Ya(B,d),G=B=>new Date(B+ql(d,B)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",day:"numeric",month:"short"}),R=B=>g?B.nameHindi:B.name,A=f.includes("hijri")?th(p,u):null,J=jn(p,f,u),O=b.sunrise&&b.sunset?Math.round((b.sunset-b.sunrise)/6e4):null,I=b.sunrise&&b.sunset?x3(i.getDay(),b.sunrise,b.sunset):null;return s.jsxs("div",{className:"day-details",children:[s.jsxs("header",{children:[s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsxs("p",{children:[i.toLocaleDateString("en-US",{weekday:"long"}),p.isToday&&s.jsx("span",{className:"today-pill",children:"Today"})]}),s.jsx("h3",{children:i.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}),f.includes("hijri")&&s.jsxs("div",{className:"also hijri",children:[M.day," ",M.monthName," ",M.year," ",!u.englishOnly&&s.jsx("span",{dir:"rtl",className:"arabic",children:M.monthNameArabic})]}),f.includes("panchang")&&s.jsxs("div",{className:"also panchang",children:[k.masa.isAdhik&&"Adhik ",k.masa.name," ",k.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",k.tithi.name,", ",k.samvat," ",!u.englishOnly&&s.jsx("span",{className:"hindi",children:k.masa.nameHindi})]}),J.length>0&&s.jsx("div",{className:"flex flex-wrap gap-1.5 mt-3",children:J.map(B=>s.jsx("span",{className:`key-day big ${B.calendar}`,children:B.name},B.name))})]}),s.jsxs("figure",{children:[s.jsx(Ot,{phase:j.phase,angle:j.angle,style:u.moonIconStyle,size:72,south:d.latitude<0}),s.jsxs("figcaption",{children:[j.illumination,"% lit"]})]})]}),s.jsxs("section",{className:"details-card",children:[s.jsxs("div",{className:"card-head",children:[s.jsx("h4",{children:"Events"}),s.jsx("button",{onClick:o,className:"add-event",children:"+ Add"})]}),p.events.length===0?s.jsx("p",{className:"quiet",children:"Nothing planned"}):p.events.map(B=>s.jsxs("button",{onClick:()=>l(B),className:`event-row ${B.holiday?"holiday":""}`,style:{"--own":B.color||"var(--gold-primary)"},children:[B.emoji&&s.jsx("span",{className:"text-lg",children:B.emoji}),B.imageUrl&&s.jsx("img",{src:B.imageUrl,alt:"",className:"w-7 h-7 rounded-full object-cover"}),s.jsxs("span",{className:"min-w-0 flex-1",children:[s.jsx("span",{className:"block truncate",children:B.title}),(B.time||B.alerts||B.holiday||B.recurring!=="none"||B.description)&&s.jsx("small",{className:"block truncate",children:[B.time&&Gt(B.time),B.alerts&&(B.ring?"Alarm set":"Alert set"),B.holiday&&"Holiday",B.recurring!=="none"&&`Repeats ${B.recurring}`,B.description].filter(Boolean).join(", ")})]})]},B.id))]}),s.jsxs("section",{className:"details-card",children:[s.jsx("h4",{children:"Rise and set"}),s.jsx(nh,{sun:b,moon:j,moonTimes:y.rise,settings:u})]}),f.length>1&&s.jsx(kf,{day:p,settings:u,basis:u,calendars:f}),s.jsxs("section",{className:"details-card",children:[s.jsxs("div",{className:"card-head",children:[s.jsx("h4",{children:j.name}),s.jsx("span",{className:"quiet",children:j.waxing?"Growing":"Shrinking"})]}),A&&s.jsxs("div",{className:`sighting-box ${A.band}`,children:[s.jsx("strong",{children:Ps[A.band].long}),A.band!=="none"&&s.jsxs("span",{children:["Best at ",D(A.bestTime),", ",A.altitude.toFixed(1),"° up at sunset, ",Math.round(A.ageHours)," hours old."]}),s.jsxs("span",{children:["Calculated for ",d.name,". The local announcement decides the month."]})]}),s.jsxs("div",{className:"tiles",children:[s.jsxs("span",{children:[s.jsx("small",{children:"Next full moon"}),G(y.nextFull),s.jsx("em",{children:D(y.nextFull)})]}),s.jsxs("span",{children:[s.jsx("small",{children:"Next new moon"}),G(y.nextNew),s.jsx("em",{children:D(y.nextNew)})]})]})]}),s.jsxs("section",{className:"details-card",children:[s.jsxs("div",{className:"card-head",children:[s.jsxs("h4",{children:["Sun in ",d.name]}),O!==null&&s.jsxs("span",{className:"quiet",children:[Math.floor(O/60)," h ",O%60," min of daylight"]})]}),s.jsx(o5,{sun:b,place:d,isToday:p.isToday},b.start)]}),f.includes("panchang")&&s.jsxs("section",{className:"details-card",children:[s.jsx("h4",{children:"Panchang at sunrise"}),s.jsx(fn,{label:"Tithi",children:R(k.tithi)}),u.panchangAdjustment===0&&s.jsxs(fn,{label:"Tithi ends",children:[G(y.tithi.to),", ",D(y.tithi.to)]}),k.skipped&&s.jsx(fn,{label:"Skipped today",children:R(k.skipped)}),s.jsx(fn,{label:"Nakshatra",children:R(k.nakshatra)}),s.jsx(fn,{label:"Yoga",children:R(k.yoga)}),s.jsx(fn,{label:"Karana",children:R(k.karana)}),I&&s.jsxs(fn,{label:"Rahu Kaal",children:[D(I[0])," – ",D(I[1])]}),s.jsxs(fn,{label:"Samvat",children:["Vikram ",k.samvat,", Shaka ",k.samvat-135]})]})]})}var Oc=function(i,o){return Oc=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(l,u){l.__proto__=u}||function(l,u){for(var h in u)Object.prototype.hasOwnProperty.call(u,h)&&(l[h]=u[h])},Oc(i,o)};function h5(i,o){if(typeof o!="function"&&o!==null)throw new TypeError("Class extends value "+String(o)+" is not a constructor or null");Oc(i,o);function l(){this.constructor=i}i.prototype=o===null?Object.create(o):(l.prototype=o.prototype,new l)}var fe=function(){return fe=Object.assign||function(o){for(var l,u=1,h=arguments.length;u<h;u++){l=arguments[u];for(var d in l)Object.prototype.hasOwnProperty.call(l,d)&&(o[d]=l[d])}return o},fe.apply(this,arguments)};var pc,H7;function d5(){if(H7)return pc;H7=1;var i=!1,o,l,u,h,d,f,g,p,y,b,j,M,k,D,G;function R(){if(!i){i=!0;var J=navigator.userAgent,O=/(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:Opera(?:.+Version.|.)(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(J),I=/(Mac OS X)|(Windows)|(Linux)/.exec(J);if(M=/\b(iPhone|iP[ao]d)/.exec(J),k=/\b(iP[ao]d)/.exec(J),b=/Android/i.exec(J),D=/FBAN\/\w+;/i.exec(J),G=/Mobile/i.exec(J),j=!!/Win64/.exec(J),O){o=O[1]?parseFloat(O[1]):O[5]?parseFloat(O[5]):NaN,o&&document&&document.documentMode&&(o=document.documentMode);var B=/(?:Trident\/(\d+.\d+))/.exec(J);f=B?parseFloat(B[1])+4:o,l=O[2]?parseFloat(O[2]):NaN,u=O[3]?parseFloat(O[3]):NaN,h=O[4]?parseFloat(O[4]):NaN,h?(O=/(?:Chrome\/(\d+\.\d+))/.exec(J),d=O&&O[1]?parseFloat(O[1]):NaN):d=NaN}else o=l=u=d=h=NaN;if(I){if(I[1]){var C=/(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(J);g=C?parseFloat(C[1].replace("_",".")):!0}else g=!1;p=!!I[2],y=!!I[3]}else g=p=y=!1}}var A={ie:function(){return R()||o},ieCompatibilityMode:function(){return R()||f>o},ie64:function(){return A.ie()&&j},firefox:function(){return R()||l},opera:function(){return R()||u},webkit:function(){return R()||h},safari:function(){return A.webkit()},chrome:function(){return R()||d},windows:function(){return R()||p},osx:function(){return R()||g},linux:function(){return R()||y},iphone:function(){return R()||M},mobile:function(){return R()||M||k||b||G},nativeApp:function(){return R()||D},android:function(){return R()||b},ipad:function(){return R()||k}};return pc=A,pc}var yc,L7;function f5(){if(L7)return yc;L7=1;var i=!!(typeof window<"u"&&window.document&&window.document.createElement),o={canUseDOM:i,canUseWorkers:typeof Worker<"u",canUseEventListeners:i&&!!(window.addEventListener||window.attachEvent),canUseViewport:i&&!!window.screen,isInWorker:!i};return yc=o,yc}var vc,_7;function m5(){if(_7)return vc;_7=1;var i=f5(),o;i.canUseDOM&&(o=document.implementation&&document.implementation.hasFeature&&document.implementation.hasFeature("","")!==!0);function l(u,h){if(!i.canUseDOM||h&&!("addEventListener"in document))return!1;var d="on"+u,f=d in document;if(!f){var g=document.createElement("div");g.setAttribute(d,"return;"),f=typeof g[d]=="function"}return!f&&o&&u==="wheel"&&(f=document.implementation.hasFeature("Events.wheel","3.0")),f}return vc=l,vc}var bc,Y7;function g5(){if(Y7)return bc;Y7=1;var i=d5(),o=m5(),l=10,u=40,h=800;function d(f){var g=0,p=0,y=0,b=0;return"detail"in f&&(p=f.detail),"wheelDelta"in f&&(p=-f.wheelDelta/120),"wheelDeltaY"in f&&(p=-f.wheelDeltaY/120),"wheelDeltaX"in f&&(g=-f.wheelDeltaX/120),"axis"in f&&f.axis===f.HORIZONTAL_AXIS&&(g=p,p=0),y=g*l,b=p*l,"deltaY"in f&&(b=f.deltaY),"deltaX"in f&&(y=f.deltaX),(y||b)&&f.deltaMode&&(f.deltaMode==1?(y*=u,b*=u):(y*=h,b*=h)),y&&!g&&(g=y<1?-1:1),b&&!p&&(p=b<1?-1:1),{spinX:g,spinY:p,pixelX:y,pixelY:b}}return d.getEventType=function(){return i.firefox()?"DOMMouseScroll":o("wheel")?"wheel":"mousewheel"},bc=d,bc}var jc,J7;function p5(){return J7||(J7=1,jc=g5()),jc}var y5=p5();const v5=I0(y5);function b5(i,o,l,u,h,d){d===void 0&&(d=0);var f=Zl(i,o,d),g=f.width,p=f.height,y=Math.min(g,l),b=Math.min(p,u);return y>b*h?{width:b*h,height:b}:{width:y,height:y/h}}function j5(i){return i.width>i.height?i.width/i.naturalWidth:i.height/i.naturalHeight}function Vi(i,o,l,u,h){h===void 0&&(h=0);var d=Zl(o.width,o.height,h),f=d.width,g=d.height;return{x:q7(i.x,f,l.width,u),y:q7(i.y,g,l.height,u)}}function q7(i,o,l,u){var h=o*u/2-l/2;return Vs(i,-h,h)}function V7(i,o){return Math.sqrt(Math.pow(i.y-o.y,2)+Math.pow(i.x-o.x,2))}function Z7(i,o){return Math.atan2(o.y-i.y,o.x-i.x)*180/Math.PI}function M5(i,o,l,u,h,d,f){d===void 0&&(d=0),f===void 0&&(f=!0);var g=f?S5:A5,p=Zl(o.width,o.height,d),y=Zl(o.naturalWidth,o.naturalHeight,d),b={x:g(100,((p.width-l.width/h)/2-i.x/h)/p.width*100),y:g(100,((p.height-l.height/h)/2-i.y/h)/p.height*100),width:g(100,l.width/p.width*100/h),height:g(100,l.height/p.height*100/h)},j=Math.round(g(y.width,b.width*y.width/100)),M=Math.round(g(y.height,b.height*y.height/100)),k=y.width>=y.height*u,D=k?{width:Math.round(M*u),height:M}:{width:j,height:Math.round(j/u)},G=fe(fe({},D),{x:Math.round(g(y.width-D.width,b.x*y.width/100)),y:Math.round(g(y.height-D.height,b.y*y.height/100))});return{croppedAreaPercentages:b,croppedAreaPixels:G}}function S5(i,o){return Math.min(i,Math.max(0,o))}function A5(i,o){return o}function x5(i,o,l,u,h,d){var f=Zl(o.width,o.height,l),g=Vs(u.width/f.width*(100/i.width),h,d),p={x:g*f.width/2-u.width/2-f.width*g*(i.x/100),y:g*f.height/2-u.height/2-f.height*g*(i.y/100)};return{crop:p,zoom:g}}function N5(i,o,l){var u=j5(o);return l.height>l.width?l.height/(i.height*u):l.width/(i.width*u)}function k5(i,o,l,u,h,d){l===void 0&&(l=0);var f=Zl(o.naturalWidth,o.naturalHeight,l),g=Vs(N5(i,o,u),h,d),p=u.height>u.width?u.height/i.height:u.width/i.width,y={x:((f.width-i.width)/2-i.x)*p,y:((f.height-i.height)/2-i.y)*p};return{crop:y,zoom:g}}function X7(i,o){return{x:(o.x+i.x)/2,y:(o.y+i.y)/2}}function T5(i){return i*Math.PI/180}function Zl(i,o,l){var u=T5(l);return{width:Math.abs(Math.cos(u)*i)+Math.abs(Math.sin(u)*o),height:Math.abs(Math.sin(u)*i)+Math.abs(Math.cos(u)*o)}}function Vs(i,o,l){return Math.min(Math.max(i,o),l)}function Ds(){for(var i=[],o=0;o<arguments.length;o++)i[o]=arguments[o];return i.filter(function(l){return typeof l=="string"&&l.length>0}).join(" ").trim()}var C5=`.reactEasyCrop_Container {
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
`,D5=1,B5=3,w5=1,K5=(function(i){h5(o,i);function o(){var l=i!==null&&i.apply(this,arguments)||this;return l.cropperRef=w.createRef(),l.imageRef=w.createRef(),l.videoRef=w.createRef(),l.containerPosition={x:0,y:0},l.containerRef=null,l.styleRef=null,l.containerRect=null,l.mediaSize={width:0,height:0,naturalWidth:0,naturalHeight:0},l.dragStartPosition={x:0,y:0},l.dragStartCrop={x:0,y:0},l.gestureZoomStart=0,l.gestureRotationStart=0,l.isTouching=!1,l.lastPinchDistance=0,l.lastPinchRotation=0,l.rafDragTimeout=null,l.rafPinchTimeout=null,l.wheelTimer=null,l.currentDoc=typeof document<"u"?document:null,l.currentWindow=typeof window<"u"?window:null,l.resizeObserver=null,l.previousCropSize=null,l.isInitialized=!1,l.state={cropSize:null,hasWheelJustStarted:!1,mediaObjectFit:void 0},l.initResizeObserver=function(){if(!(typeof window.ResizeObserver>"u"||!l.containerRef)){var u=!0;l.resizeObserver=new window.ResizeObserver(function(h){if(u){u=!1;return}l.computeSizes()}),l.resizeObserver.observe(l.containerRef)}},l.preventZoomSafari=function(u){return u.preventDefault()},l.cleanEvents=function(){l.currentDoc&&(l.currentDoc.removeEventListener("mousemove",l.onMouseMove),l.currentDoc.removeEventListener("mouseup",l.onDragStopped),l.currentDoc.removeEventListener("touchmove",l.onTouchMove),l.currentDoc.removeEventListener("touchend",l.onDragStopped),l.currentDoc.removeEventListener("gesturechange",l.onGestureChange),l.currentDoc.removeEventListener("gestureend",l.onGestureEnd),l.currentDoc.removeEventListener("scroll",l.onScroll))},l.clearScrollEvent=function(){l.containerRef&&l.containerRef.removeEventListener("wheel",l.onWheel),l.wheelTimer&&clearTimeout(l.wheelTimer)},l.onMediaLoad=function(){var u=l.computeSizes();u&&(l.previousCropSize=u,l.emitCropData(),l.setInitialCrop(u),l.isInitialized=!0),l.props.onMediaLoaded&&l.props.onMediaLoaded(l.mediaSize)},l.setInitialCrop=function(u){if(l.props.initialCroppedAreaPercentages){var h=x5(l.props.initialCroppedAreaPercentages,l.mediaSize,l.props.rotation,u,l.props.minZoom,l.props.maxZoom),d=h.crop,f=h.zoom;l.props.onCropChange(d),l.props.onZoomChange&&l.props.onZoomChange(f)}else if(l.props.initialCroppedAreaPixels){var g=k5(l.props.initialCroppedAreaPixels,l.mediaSize,l.props.rotation,u,l.props.minZoom,l.props.maxZoom),d=g.crop,f=g.zoom;l.props.onCropChange(d),l.props.onZoomChange&&l.props.onZoomChange(f)}},l.computeSizes=function(){var u,h,d,f,g,p,y=l.imageRef.current||l.videoRef.current;if(y&&l.containerRef){l.containerRect=l.containerRef.getBoundingClientRect(),l.saveContainerPosition();var b=l.containerRect.width/l.containerRect.height,j=((u=l.imageRef.current)===null||u===void 0?void 0:u.naturalWidth)||((h=l.videoRef.current)===null||h===void 0?void 0:h.videoWidth)||0,M=((d=l.imageRef.current)===null||d===void 0?void 0:d.naturalHeight)||((f=l.videoRef.current)===null||f===void 0?void 0:f.videoHeight)||0,k=y.offsetWidth<j||y.offsetHeight<M,D=j/M,G=void 0;if(k)switch(l.state.mediaObjectFit){default:case"contain":G=b>D?{width:l.containerRect.height*D,height:l.containerRect.height}:{width:l.containerRect.width,height:l.containerRect.width/D};break;case"horizontal-cover":G={width:l.containerRect.width,height:l.containerRect.width/D};break;case"vertical-cover":G={width:l.containerRect.height*D,height:l.containerRect.height};break}else G={width:y.offsetWidth,height:y.offsetHeight};l.mediaSize=fe(fe({},G),{naturalWidth:j,naturalHeight:M}),l.props.setMediaSize&&l.props.setMediaSize(l.mediaSize);var R=l.props.cropSize?l.props.cropSize:b5(l.mediaSize.width,l.mediaSize.height,l.containerRect.width,l.containerRect.height,l.props.aspect,l.props.rotation);return(((g=l.state.cropSize)===null||g===void 0?void 0:g.height)!==R.height||((p=l.state.cropSize)===null||p===void 0?void 0:p.width)!==R.width)&&l.props.onCropSizeChange&&l.props.onCropSizeChange(R),l.setState({cropSize:R},l.recomputeCropPosition),l.props.setCropSize&&l.props.setCropSize(R),R}},l.saveContainerPosition=function(){if(l.containerRef){var u=l.containerRef.getBoundingClientRect();l.containerPosition={x:u.left,y:u.top}}},l.onMouseDown=function(u){l.currentDoc&&(u.preventDefault(),l.currentDoc.addEventListener("mousemove",l.onMouseMove),l.currentDoc.addEventListener("mouseup",l.onDragStopped),l.saveContainerPosition(),l.onDragStart(o.getMousePoint(u)))},l.onMouseMove=function(u){return l.onDrag(o.getMousePoint(u))},l.onScroll=function(u){l.currentDoc&&(u.preventDefault(),l.saveContainerPosition())},l.onTouchStart=function(u){l.currentDoc&&(l.isTouching=!0,!(l.props.onTouchRequest&&!l.props.onTouchRequest(u))&&(l.currentDoc.addEventListener("touchmove",l.onTouchMove,{passive:!1}),l.currentDoc.addEventListener("touchend",l.onDragStopped),l.saveContainerPosition(),u.touches.length===2?l.onPinchStart(u):u.touches.length===1&&l.onDragStart(o.getTouchPoint(u.touches[0]))))},l.onTouchMove=function(u){u.preventDefault(),u.touches.length===2?l.onPinchMove(u):u.touches.length===1&&l.onDrag(o.getTouchPoint(u.touches[0]))},l.onGestureStart=function(u){l.currentDoc&&(u.preventDefault(),l.currentDoc.addEventListener("gesturechange",l.onGestureChange),l.currentDoc.addEventListener("gestureend",l.onGestureEnd),l.gestureZoomStart=l.props.zoom,l.gestureRotationStart=l.props.rotation)},l.onGestureChange=function(u){if(u.preventDefault(),!l.isTouching){var h=o.getMousePoint(u),d=l.gestureZoomStart-1+u.scale;if(l.setNewZoom(d,h,{shouldUpdatePosition:!0}),l.props.onRotationChange){var f=l.gestureRotationStart+u.rotation;l.props.onRotationChange(f)}}},l.onGestureEnd=function(u){l.cleanEvents()},l.onDragStart=function(u){var h,d,f=u.x,g=u.y;l.dragStartPosition={x:f,y:g},l.dragStartCrop=fe({},l.props.crop),(d=(h=l.props).onInteractionStart)===null||d===void 0||d.call(h)},l.onDrag=function(u){var h=u.x,d=u.y;l.currentWindow&&(l.rafDragTimeout&&l.currentWindow.cancelAnimationFrame(l.rafDragTimeout),l.rafDragTimeout=l.currentWindow.requestAnimationFrame(function(){if(l.state.cropSize&&!(h===void 0||d===void 0)){var f=h-l.dragStartPosition.x,g=d-l.dragStartPosition.y,p={x:l.dragStartCrop.x+f,y:l.dragStartCrop.y+g},y=l.props.restrictPosition?Vi(p,l.mediaSize,l.state.cropSize,l.props.zoom,l.props.rotation):p;l.props.onCropChange(y)}}))},l.onDragStopped=function(){var u,h;l.isTouching=!1,l.cleanEvents(),l.emitCropData(),(h=(u=l.props).onInteractionEnd)===null||h===void 0||h.call(u)},l.onWheel=function(u){if(l.currentWindow&&!(l.props.onWheelRequest&&!l.props.onWheelRequest(u))){u.preventDefault();var h=o.getMousePoint(u),d=v5(u).pixelY,f=l.props.zoom-d*l.props.zoomSpeed/200;l.setNewZoom(f,h,{shouldUpdatePosition:!0}),l.state.hasWheelJustStarted||l.setState({hasWheelJustStarted:!0},function(){var g,p;return(p=(g=l.props).onInteractionStart)===null||p===void 0?void 0:p.call(g)}),l.wheelTimer&&clearTimeout(l.wheelTimer),l.wheelTimer=l.currentWindow.setTimeout(function(){return l.setState({hasWheelJustStarted:!1},function(){var g,p;return(p=(g=l.props).onInteractionEnd)===null||p===void 0?void 0:p.call(g)})},250)}},l.getPointOnContainer=function(u,h){var d=u.x,f=u.y;if(!l.containerRect)throw new Error("The Cropper is not mounted");return{x:l.containerRect.width/2-(d-h.x),y:l.containerRect.height/2-(f-h.y)}},l.getPointOnMedia=function(u){var h=u.x,d=u.y,f=l.props,g=f.crop,p=f.zoom;return{x:(h+g.x)/p,y:(d+g.y)/p}},l.setNewZoom=function(u,h,d){var f=d===void 0?{}:d,g=f.shouldUpdatePosition,p=g===void 0?!0:g;if(!(!l.state.cropSize||!l.props.onZoomChange)){var y=Vs(u,l.props.minZoom,l.props.maxZoom);if(p){var b=l.getPointOnContainer(h,l.containerPosition),j=l.getPointOnMedia(b),M={x:j.x*y-b.x,y:j.y*y-b.y},k=l.props.restrictPosition?Vi(M,l.mediaSize,l.state.cropSize,y,l.props.rotation):M;l.props.onCropChange(k)}l.props.onZoomChange(y)}},l.getCropData=function(){if(!l.state.cropSize)return null;var u=l.props.restrictPosition?Vi(l.props.crop,l.mediaSize,l.state.cropSize,l.props.zoom,l.props.rotation):l.props.crop;return M5(u,l.mediaSize,l.state.cropSize,l.getAspect(),l.props.zoom,l.props.rotation,l.props.restrictPosition)},l.emitCropData=function(){var u=l.getCropData();if(u){var h=u.croppedAreaPercentages,d=u.croppedAreaPixels;l.props.onCropComplete&&l.props.onCropComplete(h,d),l.props.onCropAreaChange&&l.props.onCropAreaChange(h,d)}},l.emitCropAreaChange=function(){var u=l.getCropData();if(u){var h=u.croppedAreaPercentages,d=u.croppedAreaPixels;l.props.onCropAreaChange&&l.props.onCropAreaChange(h,d)}},l.recomputeCropPosition=function(){var u,h;if(l.state.cropSize){var d=l.props.crop;if(l.isInitialized&&(!((u=l.previousCropSize)===null||u===void 0)&&u.width)&&(!((h=l.previousCropSize)===null||h===void 0)&&h.height)){var f=Math.abs(l.previousCropSize.width-l.state.cropSize.width)>1e-6||Math.abs(l.previousCropSize.height-l.state.cropSize.height)>1e-6;if(f){var g=l.state.cropSize.width/l.previousCropSize.width,p=l.state.cropSize.height/l.previousCropSize.height;d={x:l.props.crop.x*g,y:l.props.crop.y*p}}}var y=l.props.restrictPosition?Vi(d,l.mediaSize,l.state.cropSize,l.props.zoom,l.props.rotation):d;l.previousCropSize=l.state.cropSize,l.props.onCropChange(y),l.emitCropData()}},l.onKeyDown=function(u){var h,d,f=l.props,g=f.crop,p=f.onCropChange,y=f.keyboardStep,b=f.zoom,j=f.rotation,M=y;if(l.state.cropSize){u.shiftKey&&(M*=.2);var k=fe({},g);switch(u.key){case"ArrowUp":k.y-=M,u.preventDefault();break;case"ArrowDown":k.y+=M,u.preventDefault();break;case"ArrowLeft":k.x-=M,u.preventDefault();break;case"ArrowRight":k.x+=M,u.preventDefault();break;default:return}l.props.restrictPosition&&(k=Vi(k,l.mediaSize,l.state.cropSize,b,j)),u.repeat||(d=(h=l.props).onInteractionStart)===null||d===void 0||d.call(h),p(k)}},l.onKeyUp=function(u){var h,d;switch(u.key){case"ArrowUp":case"ArrowDown":case"ArrowLeft":case"ArrowRight":u.preventDefault();break;default:return}l.emitCropData(),(d=(h=l.props).onInteractionEnd)===null||d===void 0||d.call(h)},l}return o.prototype.componentDidMount=function(){!this.currentDoc||!this.currentWindow||(this.containerRef&&(this.containerRef.ownerDocument&&(this.currentDoc=this.containerRef.ownerDocument),this.currentDoc.defaultView&&(this.currentWindow=this.currentDoc.defaultView),this.initResizeObserver(),typeof window.ResizeObserver>"u"&&this.currentWindow.addEventListener("resize",this.computeSizes),this.props.zoomWithScroll&&this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}),this.containerRef.addEventListener("gesturestart",this.onGestureStart)),this.currentDoc.addEventListener("scroll",this.onScroll),this.props.disableAutomaticStylesInjection||(this.styleRef=this.currentDoc.createElement("style"),this.styleRef.setAttribute("type","text/css"),this.props.nonce&&this.styleRef.setAttribute("nonce",this.props.nonce),this.styleRef.innerHTML=C5,this.currentDoc.head.appendChild(this.styleRef)),this.imageRef.current&&this.imageRef.current.complete&&this.onMediaLoad(),this.props.setImageRef&&this.props.setImageRef(this.imageRef),this.props.setVideoRef&&this.props.setVideoRef(this.videoRef),this.props.setCropperRef&&this.props.setCropperRef(this.cropperRef))},o.prototype.componentWillUnmount=function(){var l,u;!this.currentDoc||!this.currentWindow||(typeof window.ResizeObserver>"u"&&this.currentWindow.removeEventListener("resize",this.computeSizes),(l=this.resizeObserver)===null||l===void 0||l.disconnect(),this.containerRef&&this.containerRef.removeEventListener("gesturestart",this.preventZoomSafari),this.styleRef&&((u=this.styleRef.parentNode)===null||u===void 0||u.removeChild(this.styleRef)),this.cleanEvents(),this.props.zoomWithScroll&&this.clearScrollEvent())},o.prototype.componentDidUpdate=function(l){var u,h,d,f,g,p,y,b,j;l.rotation!==this.props.rotation?(this.computeSizes(),this.recomputeCropPosition()):l.aspect!==this.props.aspect?this.computeSizes():l.objectFit!==this.props.objectFit?this.computeSizes():l.zoom!==this.props.zoom?this.recomputeCropPosition():((u=l.cropSize)===null||u===void 0?void 0:u.height)!==((h=this.props.cropSize)===null||h===void 0?void 0:h.height)||((d=l.cropSize)===null||d===void 0?void 0:d.width)!==((f=this.props.cropSize)===null||f===void 0?void 0:f.width)?this.computeSizes():(((g=l.crop)===null||g===void 0?void 0:g.x)!==((p=this.props.crop)===null||p===void 0?void 0:p.x)||((y=l.crop)===null||y===void 0?void 0:y.y)!==((b=this.props.crop)===null||b===void 0?void 0:b.y))&&this.emitCropAreaChange(),l.zoomWithScroll!==this.props.zoomWithScroll&&this.containerRef&&(this.props.zoomWithScroll?this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}):this.clearScrollEvent()),l.video!==this.props.video&&((j=this.videoRef.current)===null||j===void 0||j.load());var M=this.getObjectFit();M!==this.state.mediaObjectFit&&this.setState({mediaObjectFit:M},this.computeSizes)},o.prototype.getAspect=function(){var l=this.props,u=l.cropSize,h=l.aspect;return u?u.width/u.height:h},o.prototype.getObjectFit=function(){var l,u,h,d;if(this.props.objectFit==="cover"){var f=this.imageRef.current||this.videoRef.current;if(f&&this.containerRef){this.containerRect=this.containerRef.getBoundingClientRect();var g=this.containerRect.width/this.containerRect.height,p=((l=this.imageRef.current)===null||l===void 0?void 0:l.naturalWidth)||((u=this.videoRef.current)===null||u===void 0?void 0:u.videoWidth)||0,y=((h=this.imageRef.current)===null||h===void 0?void 0:h.naturalHeight)||((d=this.videoRef.current)===null||d===void 0?void 0:d.videoHeight)||0,b=p/y;return b<g?"horizontal-cover":"vertical-cover"}return"horizontal-cover"}return this.props.objectFit},o.prototype.onPinchStart=function(l){var u=o.getTouchPoint(l.touches[0]),h=o.getTouchPoint(l.touches[1]);this.lastPinchDistance=V7(u,h),this.lastPinchRotation=Z7(u,h),this.onDragStart(X7(u,h))},o.prototype.onPinchMove=function(l){var u=this;if(!(!this.currentDoc||!this.currentWindow)){var h=o.getTouchPoint(l.touches[0]),d=o.getTouchPoint(l.touches[1]),f=X7(h,d);this.onDrag(f),this.rafPinchTimeout&&this.currentWindow.cancelAnimationFrame(this.rafPinchTimeout),this.rafPinchTimeout=this.currentWindow.requestAnimationFrame(function(){var g=V7(h,d),p=u.props.zoom*(g/u.lastPinchDistance);u.setNewZoom(p,f,{shouldUpdatePosition:!1}),u.lastPinchDistance=g;var y=Z7(h,d),b=u.props.rotation+(y-u.lastPinchRotation);u.props.onRotationChange&&u.props.onRotationChange(b),u.lastPinchRotation=y})}},o.prototype.render=function(){var l=this,u,h=this.props,d=h.image,f=h.video,g=h.mediaProps,p=h.cropperProps,y=h.transform,b=h.crop,j=b.x,M=b.y,k=h.rotation,D=h.zoom,G=h.cropShape,R=h.showGrid,A=h.roundCropAreaPixels,J=h.style,O=J.containerStyle,I=J.cropAreaStyle,B=J.mediaStyle,C=h.classes,X=C.containerClassName,$=C.cropAreaClassName,va=C.mediaClassName,ga=(u=this.state.mediaObjectFit)!==null&&u!==void 0?u:this.getObjectFit();return w.createElement("div",{onMouseDown:this.onMouseDown,onTouchStart:this.onTouchStart,ref:function(ea){return l.containerRef=ea},"data-testid":"container",style:O,className:Ds("reactEasyCrop_Container",X)},d?w.createElement("img",fe({alt:"",className:Ds("reactEasyCrop_Image",ga==="contain"&&"reactEasyCrop_Contain",ga==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",ga==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",va)},g,{src:d,ref:this.imageRef,style:fe(fe({},B),{transform:y||"translate(".concat(j,"px, ").concat(M,"px) rotate(").concat(k,"deg) scale(").concat(D,")")}),onLoad:this.onMediaLoad})):f&&w.createElement("video",fe({autoPlay:!0,playsInline:!0,loop:!0,muted:!0,className:Ds("reactEasyCrop_Video",ga==="contain"&&"reactEasyCrop_Contain",ga==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",ga==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",va)},g,{ref:this.videoRef,onLoadedMetadata:this.onMediaLoad,style:fe(fe({},B),{transform:y||"translate(".concat(j,"px, ").concat(M,"px) rotate(").concat(k,"deg) scale(").concat(D,")")}),controls:!1}),(Array.isArray(f)?f:[{src:f}]).map(function(q){return w.createElement("source",fe({key:q.src},q))})),this.state.cropSize&&w.createElement("div",fe({ref:this.cropperRef,style:fe(fe({},I),{width:A?Math.round(this.state.cropSize.width):this.state.cropSize.width,height:A?Math.round(this.state.cropSize.height):this.state.cropSize.height}),tabIndex:0,onKeyDown:this.onKeyDown,onKeyUp:this.onKeyUp,"data-testid":"cropper",className:Ds("reactEasyCrop_CropArea",G==="round"&&"reactEasyCrop_CropAreaRound",R&&"reactEasyCrop_CropAreaGrid",$)},p)))},o.defaultProps={zoom:1,rotation:0,aspect:4/3,maxZoom:B5,minZoom:D5,cropShape:"rect",objectFit:"contain",showGrid:!0,style:{},classes:{},mediaProps:{},cropperProps:{},zoomSpeed:1,restrictPosition:!0,zoomWithScroll:!0,keyboardStep:w5},o.getMousePoint=function(l){return{x:Number(l.clientX),y:Number(l.clientY)}},o.getTouchPoint=function(l){return{x:Number(l.clientX),y:Number(l.clientY)}},o})(w.Component);async function z5(i,o,l=0){const u=await E5(i),h=document.createElement("canvas"),d=h.getContext("2d");if(!d)throw new Error("Could not get canvas context");const f=Df(l),{width:g,height:p}=R5(u.width,u.height,l);h.width=g,h.height=p,d.translate(g/2,p/2),d.rotate(f),d.translate(-u.width/2,-u.height/2),d.drawImage(u,0,0);const y=document.createElement("canvas"),b=y.getContext("2d");if(!b)throw new Error("Could not get cropped canvas context");return y.width=o.width,y.height=o.height,b.drawImage(h,o.x,o.y,o.width,o.height,0,0,o.width,o.height),y.toDataURL("image/jpeg",.9)}function E5(i){return new Promise((o,l)=>{const u=new Image;u.addEventListener("load",()=>o(u)),u.addEventListener("error",h=>l(h)),u.setAttribute("crossOrigin","anonymous"),u.src=i})}function Df(i){return i*Math.PI/180}function R5(i,o,l){const u=Df(l);return{width:Math.abs(Math.cos(u)*i)+Math.abs(Math.sin(u)*o),height:Math.abs(Math.sin(u)*i)+Math.abs(Math.cos(u)*o)}}function Bf({isOpen:i,imageSource:o,onComplete:l,onCancel:u,aspectRatio:h}){const[d,f]=w.useState({x:0,y:0}),[g,p]=w.useState(1),[y,b]=w.useState(0),[j,M]=w.useState(null),[k,D]=w.useState(!1),G=w.useCallback((O,I)=>{M(I)},[]),R=async()=>{if(j){D(!0);try{const O=await z5(o,j,y);l(O)}catch(O){console.error("Error cropping image:",O)}finally{D(!1)}}},A=()=>{f({x:0,y:0}),p(1),b(0)},J=O=>{switch(O){case"top":f({x:0,y:-50});break;case"center":f({x:0,y:0});break;case"bottom":f({x:0,y:50});break}};return i?s.jsx("div",{className:"fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4",children:s.jsxs("div",{className:"bg-[var(--bg-surface)] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col",children:[s.jsxs("div",{className:"flex items-center justify-between p-4 border-b",children:[s.jsx("h2",{className:"text-lg font-semibold text-[var(--text-primary)]",children:"Edit Image"}),s.jsx("button",{onClick:u,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:s.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),s.jsx("div",{className:"relative h-80 bg-gray-900",children:s.jsx(K5,{image:o,crop:d,zoom:g,rotation:y,aspect:h,onCropChange:f,onCropComplete:G,onZoomChange:p,onRotationChange:b})}),s.jsxs("div",{className:"p-4 space-y-4 overflow-y-auto",children:[s.jsxs("div",{className:"space-y-2",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Zoom"}),s.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[g.toFixed(1),"x"]})]}),s.jsx("input",{type:"range",min:1,max:3,step:.1,value:g,onChange:O=>p(Number(O.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),s.jsxs("div",{className:"space-y-2",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Rotation"}),s.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[y,"°"]})]}),s.jsx("input",{type:"range",min:0,max:360,step:1,value:y,onChange:O=>b(Number(O.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),s.jsxs("div",{className:"space-y-2",children:[s.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Position Presets"}),s.jsxs("div",{className:"flex gap-2",children:[s.jsx("button",{onClick:()=>J("top"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Top"}),s.jsx("button",{onClick:()=>J("center"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Center"}),s.jsx("button",{onClick:()=>J("bottom"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Bottom"})]})]}),s.jsxs("div",{className:"space-y-2",children:[s.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Quick Rotate"}),s.jsxs("div",{className:"flex gap-2",children:[s.jsxs("button",{onClick:()=>b(O=>(O-90+360)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[s.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"-90°"]}),s.jsxs("button",{onClick:()=>b(O=>(O+90)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[s.jsx("svg",{className:"w-4 h-4 transform scale-x-[-1]",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"+90°"]}),s.jsx("button",{onClick:A,className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Reset"})]})]})]}),s.jsxs("div",{className:"flex gap-3 p-4 border-t bg-gray-50",children:[s.jsx("button",{onClick:u,className:"flex-1 px-4 py-2 text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-accent)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors",children:"Cancel"}),s.jsx("button",{onClick:R,disabled:k,className:"flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-[var(--gold-light)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed",children:k?"Processing...":"Apply"})]})]})}):null}function lh(){return typeof window<"u"&&!!window.AndroidBridge}const wf=i=>window.AndroidBridge?.setStatusIcons?.(i),U5=()=>window.AndroidBridge?.holdFeedback?.(),P5=()=>window.AndroidBridge?.tick?.(),O5=i=>window.AndroidBridge?.setAlerts?.(i),G5=()=>window.AndroidBridge?.alertStatus?.(),Os=i=>window.AndroidBridge?.allowAlerts?.(i),H5=i=>window.AndroidBridge?.tryAlert?.(i),L5=()=>window.AndroidBridge?.startDate?.()||null;function _5(i){const o=i.indexOf(",");return o===-1?i:i.slice(o+1)}function Q7(i,o,l){if(lh())return window.AndroidBridge.saveFile(i,o,_5(l));const u=document.createElement("a");return u.href=l,u.download=i,document.body.appendChild(u),u.click(),u.remove(),"your downloads folder"}function Y5(){const{events:i}=st(),{settings:o}=ue(),[l,u]=w.useState(0);w.useEffect(()=>{const h=()=>u(d=>d+1);return window.addEventListener("app-shown",h),()=>window.removeEventListener("app-shown",h)},[]),w.useEffect(()=>{if(!lh())return;const h=setTimeout(()=>O5(JSON.stringify(l5(i,new Date,o))),250);return()=>clearTimeout(h)},[i,o,l])}const J5=i=>(window.addEventListener("app-shown",i),()=>window.removeEventListener("app-shown",i)),q5='{"notify":true,"exact":true,"full":true}';function Kf(){const i=w.useSyncExternalStore(J5,()=>G5()??q5);return lh()?JSON.parse(i):null}function zf(i){const o=w.useRef(i);w.useEffect(()=>{o.current=i}),w.useEffect(()=>{const l=()=>{const u=L5();u&&o.current(vn(u))};return l(),window.addEventListener("app-shown",l),()=>window.removeEventListener("app-shown",l)},[])}function V5({time:i,alerts:o,ring:l,onTime:u,onAlerts:h,onRing:d}){const f=Kf(),g=Tf.filter(b=>i||b.allDay),p=o.filter(b=>g.some(j=>j.minutes===b)),y=b=>{h(p.includes(b)?p.filter(j=>j!==b):[...p,b]),!p.includes(b)&&f&&!f.notify&&Os("notify")};return s.jsxs("div",{className:"alert-fields",children:[s.jsxs("div",{children:[s.jsx("label",{className:"form-label",htmlFor:"event-time",children:"Time"}),s.jsxs("div",{className:"time-row",children:[s.jsx("input",{id:"event-time",type:"time",className:"field",value:i,onChange:b=>u(b.target.value)}),i?s.jsx("button",{type:"button",className:"soft-button",onClick:()=>u(""),children:"All day"}):s.jsx("span",{children:"All day"})]})]}),s.jsxs("div",{role:"group","aria-label":"Alert me",children:[s.jsx("p",{className:"form-label",children:"Alert me"}),s.jsx("div",{className:"lead-choices",children:g.map(b=>s.jsxs("button",{type:"button","aria-pressed":p.includes(b.minutes),onClick:()=>y(b.minutes),children:[p.includes(b.minutes)&&s.jsx(Ua,{name:"tick",size:14}),i?b.timed:b.allDay]},b.minutes))})]}),p.length>0&&s.jsxs(s.Fragment,{children:[s.jsx(Wa,{options:["notice","alarm"],value:l?"alarm":"notice",onChange:b=>d(b==="alarm"),labels:{notice:"Notification",alarm:"Alarm"}}),s.jsxs("p",{className:"form-hint",children:[l?"Rings with a full screen until you stop it.":"One sound and a notification.",!i&&` Comes at ${Gt("09:00")}.`]}),f&&(!f.notify||!f.exact||l&&!f.full)&&s.jsx("button",{type:"button",className:"allow-note",onClick:()=>Os(f.notify?f.exact?"full":"exact":"notify"),children:f.notify?f.exact?"Tap to let alarms fill the locked screen.":"Alerts can come late. Tap to allow exact times.":"Notifications are off for this app. Tap to allow them."})]})]})}const Z5=["🎂","🎉","🎊","🎁","💝","❤️","💕","🌹","🌸","🌺","⭐","🌟","✨","🔔","📅","📌","🏠","🏢","✈️","🚗","🎓","📚","💼","💰","🏆","🎖️","🎯","🎪","🎭","🎬","🍰","🎂","🥂","🍾","🎈","🪅","🎇","🎆","🕯️","💐","👶","👧","👦","👨","👩","👴","👵","👪","💑","💏","🌙","☀️","🕌","🕉️","☪️","✝️","☸️","🛕","⛪","🕍","🤲","📿","🪔","🎑","🏮","🧧","🎋","🎍","🎎","🎏"];function Ef(i){return i.isOpen?s.jsx(X5,{...i},i.editEvent?.id??"new"):null}function X5({onClose:i,selectedDate:o,editEvent:l}){const{settings:u}=ue(),{addEvent:h,updateEvent:d,deleteEvent:f}=st(),g=w.useRef(null),[p,y]=w.useState(l?.title??""),[b,j]=w.useState(l?.date??te(o??new Date)),[M,k]=w.useState(l?.holiday??!1),[D,G]=w.useState(l?.time??""),[R,A]=w.useState(l?.alerts??[]),[J,O]=w.useState(l?.ring??!1),[I,B]=w.useState(l?.emoji),[C,X]=w.useState(l?.imageUrl),[$,va]=w.useState(l?.color||"#dcae58"),[ga,q]=w.useState(l?.recurring??"none"),[ea,Ha]=w.useState(l?.calendarType??u.primaryCalendar),[Sa,ca]=w.useState(l?.description??""),[U,W]=w.useState(!1),[la,ua]=w.useState(!1),[pa,x]=w.useState(""),L=da=>{if(da.preventDefault(),!p.trim()||!b)return;const Da=R.filter(Z=>D||Tf.find(fa=>fa.minutes===Z)?.allDay),ce={time:D||void 0,alerts:Da.length?Da:void 0,ring:Da.length>0&&J||void 0,title:p.trim(),date:b,holiday:M||void 0,emoji:I,imageUrl:C,color:$,recurring:ga,calendarType:ea,description:Sa.trim()||void 0};l?d(l.id,ce):h(ce),i()},Q=()=>{l&&window.confirm("Delete this event?")&&(f(l.id),i())},F=da=>{const Da=da.target.files?.[0];if(Da){const ce=new FileReader;ce.onloadend=()=>{x(ce.result),ua(!0)},ce.readAsDataURL(Da)}da.target.value=""},ha=da=>{X(da),B(void 0),ua(!1),x("")},oa=()=>{C&&(x(C),ua(!0))},Aa=da=>{B(da),X(void 0),W(!1)};return s.jsxs("div",{className:"fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-4",children:[s.jsxs("div",{className:"event-form bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto",children:[s.jsxs("div",{className:"sticky top-0 z-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-4 flex items-center justify-between",children:[s.jsx("h2",{className:"text-lg font-bold text-[var(--text-primary)]",children:l?"Edit Event":"Add Event"}),s.jsx("button",{onClick:i,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors","aria-label":"Close",children:s.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:s.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),s.jsxs("form",{onSubmit:L,className:"p-4 space-y-4",children:[s.jsxs("label",{className:"block",children:[s.jsx("span",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:l&&l.recurring!=="none"?"First date":"Date"}),s.jsx("input",{type:"date",className:"field",value:b,onChange:da=>j(da.target.value),required:!0})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Title *"}),s.jsx("input",{type:"text",value:p,onChange:da=>y(da.target.value),className:"field",placeholder:"Enter event title",required:!0})]}),s.jsx(V5,{time:D,alerts:R,ring:J,onTime:G,onAlerts:A,onRing:O}),s.jsx(pn,{checked:M,onChange:k,label:"Holiday",description:"Shows the date in red"}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Icon (Emoji or Image)"}),s.jsxs("div",{className:"flex gap-2 items-center",children:[s.jsxs("div",{className:"icon-well",children:[I&&s.jsx("span",{className:"text-2xl",children:I}),C&&s.jsx("img",{src:C,alt:"Event icon",className:"w-10 h-10 object-cover rounded"}),!I&&!C&&s.jsx("span",{className:"text-[var(--text-muted)] text-xs",children:"No icon"})]}),s.jsx("button",{type:"button",onClick:()=>W(!U),className:"soft-button",children:"Pick Emoji"}),s.jsx("button",{type:"button",onClick:()=>g.current?.click(),className:"soft-button",children:"Upload Image"}),s.jsx("input",{ref:g,type:"file",accept:"image/*",onChange:F,className:"hidden"}),C&&s.jsx("button",{type:"button",onClick:oa,className:"soft-button",children:"Edit"}),(I||C)&&s.jsx("button",{type:"button",onClick:()=>{B(void 0),X(void 0)},className:"text-red-500 text-sm hover:underline",children:"Clear"})]}),U&&s.jsx("div",{className:"mt-2 p-2 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-surface)] shadow-lg max-h-48 overflow-y-auto",children:s.jsx("div",{className:"grid grid-cols-10 gap-1",children:Z5.map(da=>s.jsx("button",{type:"button",onClick:()=>Aa(da),className:"text-xl p-1 hover:bg-[var(--bg-elevated)] rounded transition-colors",children:da},da))})})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Color"}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("input",{type:"color",value:$,onChange:da=>va(da.target.value),className:"w-10 h-10 rounded cursor-pointer"}),s.jsxs("div",{className:"event-preview",style:{"--own":$},children:["Preview: ",p||"Event Title"]})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeat"}),s.jsxs("select",{value:ga,onChange:da=>q(da.target.value),className:"field",children:[s.jsx("option",{value:"none",children:"Does not repeat"}),s.jsx("option",{value:"weekly",children:"Every week"}),s.jsx("option",{value:"monthly",children:"Every month"}),s.jsx("option",{value:"yearly",children:"Every year"})]})]}),ga!=="none"&&s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeats by"}),s.jsxs("select",{value:ea,onChange:da=>Ha(da.target.value),className:"field",children:[s.jsx("option",{value:"gregorian",children:"Gregorian"}),s.jsx("option",{value:"hijri",children:"Hijri (Islamic)"}),s.jsx("option",{value:"panchang",children:"Panchang (Hindu)"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Description (Optional)"}),s.jsx("textarea",{value:Sa,onChange:da=>ca(da.target.value),className:"field",rows:3,placeholder:"Add notes or details..."})]}),s.jsxs("div",{className:"flex gap-2 pt-2",children:[l&&s.jsx("button",{type:"button",onClick:Q,className:"px-4 py-2 text-red-400 border border-red-400/40 rounded-lg hover:bg-red-500/10 transition-colors",children:"Delete"}),s.jsx("button",{type:"button",onClick:i,className:"soft-button flex-1",children:"Cancel"}),s.jsx("button",{type:"submit",className:"save-button flex-1",children:l?"Update":"Add Event"})]})]})]}),s.jsx(Bf,{isOpen:la,imageSource:pa,onComplete:ha,onCancel:()=>{ua(!1),x("")},aspectRatio:1})]})}const Gc=(i,o)=>new Date(o,i.getMonth(),Math.min(i.getDate(),new Date(o,i.getMonth()+1,0).getDate()));function Q5(i,o){const l=Gc(i,o.getFullYear());return ta(l)>=ta(o)?l:Gc(i,o.getFullYear()+1)}function W5(i,o){let l=(o.getFullYear()-i.getFullYear())*12+o.getMonth()-i.getMonth();const u=h=>{const d=i.getFullYear(),f=i.getMonth()+h;return new Date(d,f,Math.min(i.getDate(),new Date(d,f+1,0).getDate()))};return ta(u(l))>ta(o)&&l--,{years:Math.floor(l/12),months:l%12,days:ta(o)-ta(u(l))}}const Ln=(i,o)=>`${i.toLocaleString("en-IN")} ${o}${i===1?"":"s"}`,$5=i=>i===0?"today":i===1?"tomorrow":`in ${Ln(i,"day")}`;function F5(i,o){const l=vn(i.date),u=ta(l)-ta(o),h=Q5(l,o),d=ta(h)-ta(o),f=Gc(l,h.getFullYear()-1),g=1-d/Math.max(1,ta(h)-ta(f));if(i.kind==="up"&&u<=0){const{years:k,months:D,days:G}=W5(l,o),R=[k&&Ln(k,"year"),D&&Ln(D,"month"),(G||!k&&!D)&&Ln(G,"day")].filter(Boolean).join(", "),[A,J]=k?[k,"year"]:D?[D,"month"]:[G,"day"];return{value:String(A),unit:A===1?J:`${J}s`,line:R,note:`${Ln(-u,"day")} in all. Next anniversary ${$5(d)}`,part:g}}const p=i.yearly?d:u,b=(i.yearly?h:l).toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});if(p===0)return{value:"Today",unit:"",line:b,note:"",part:1};const j=Math.floor(Math.abs(p)/7),M=Math.abs(p)%7;return{value:Math.abs(p).toLocaleString("en-IN"),unit:`${Math.abs(p)===1?"day":"days"} ${p>0?"left":"ago"}`,line:b,note:j?`${Ln(j,"week")}${M?` and ${Ln(M,"day")}`:""}`:"",part:i.yearly?g:null}}const I5=["🎂","💍","🎓","💼","🏠","✈️","👶","🕌","🛕","⭐"];function Rf({today:i}){const{trackers:o}=st(),[l,u]=w.useState(null);return l?s.jsx(a6,{tracker:l==="new"?null:l,today:i,onClose:()=>u(null)},l==="new"?"new":l.id):s.jsxs("div",{className:"trackers",children:[o.length===0&&s.jsx("p",{className:"quiet",children:"Keep the dates that matter to you here: your age, an anniversary, or the days left until a trip."}),o.map(h=>{const d=F5(h,i);return s.jsxs("button",{type:"button",className:"tracker",onClick:()=>u(h),children:[s.jsxs("span",{className:"tracker-count",children:[s.jsx("b",{children:d.value}),s.jsx("small",{children:d.unit})]}),s.jsxs("span",{className:"min-w-0 flex-1",children:[s.jsxs("strong",{children:[h.emoji," ",h.title]}),s.jsx("span",{children:d.line}),d.note&&s.jsx("small",{children:d.note}),d.part!==null&&s.jsx("i",{className:"tracker-bar","aria-hidden":!0,children:s.jsx("i",{style:{width:`${Math.round(d.part*100)}%`}})})]})]},h.id)}),s.jsx("button",{type:"button",className:"main-button w-full",onClick:()=>u("new"),children:"Add a tracker"})]})}function a6({tracker:i,today:o,onClose:l}){const{saveTracker:u,deleteTracker:h}=st(),[d,f]=w.useState(i?.title??""),[g,p]=w.useState(i?.date??te(o)),[y,b]=w.useState(i?.kind??"up"),[j,M]=w.useState(i?.yearly??!1),[k,D]=w.useState(i?.emoji??""),G=y==="up"&&g>te(o),R=A=>{A.preventDefault(),!(!d.trim()||!g||G)&&(u({id:i?.id,title:d.trim(),date:g,kind:y,yearly:y==="down"&&j,emoji:k||void 0}),l())};return s.jsxs("form",{className:"tracker-form",onSubmit:R,children:[s.jsxs("div",{className:"card-head",children:[s.jsx("h4",{children:i?"Change tracker":"New tracker"}),s.jsx("button",{type:"button",className:"round",onClick:l,"aria-label":"Close","data-back":!0,children:s.jsx(Ua,{name:"close",size:20})})]}),s.jsx(Wa,{options:["up","down"],value:y,onChange:b,labels:{up:"Time since",down:"Days until"}}),s.jsxs("label",{children:[s.jsx("span",{className:"form-label",children:"Name"}),s.jsx("input",{className:"field",value:d,onChange:A=>f(A.target.value),placeholder:y==="up"?"My age":"Trip to Goa",required:!0,maxLength:60})]}),s.jsxs("label",{children:[s.jsx("span",{className:"form-label",children:y==="up"?"Date it began":"Date"}),s.jsx("input",{className:"field",type:"date",value:g,onChange:A=>p(A.target.value),required:!0})]}),G&&s.jsx("p",{className:"form-hint",children:"That date has not come yet. Choose “Days until” to count down to it."}),y==="down"&&s.jsx(pn,{checked:j,onChange:M,label:"Comes round every year",description:"Starts again after each one"}),s.jsx("div",{className:"emoji-row",role:"group","aria-label":"Icon",children:I5.map(A=>s.jsx("button",{type:"button","aria-pressed":k===A,onClick:()=>D(k===A?"":A),children:A},A))}),s.jsxs("div",{className:"flex gap-2",children:[i&&s.jsx("button",{type:"button",className:"plain-button",onClick:()=>{window.confirm(`Delete “${i.title}”?`)&&(h(i.id),l())},children:"Delete"}),s.jsx("button",{type:"submit",className:"main-button flex-1",disabled:G,children:"Save"})]})]})}const e6=[[0,"March equinox","Day and night are about equal"],[90,"June solstice","Longest day in the north"],[180,"September equinox","Day and night are about equal"],[270,"December solstice","Shortest day in the north"]];function t6(i,o,l){const u=l.userLocation,h=zs(i,u),d=zs(o,u),f=[],g=(p,y,b,j)=>f.push({date:gf(p,u),name:y,family:"sky",regular:b,note:j??Ya(p,u)});for(const[p,y]of[[0,"sun"],[180,"moon"]])for(let b=Ut(h,p);b<d;b=Ut(b+20*864e5,p)){if(b<h)continue;g(b,y==="sun"?"New moon":"Full moon",!0);const j=o3(b,y,u);j&&g(j.at,`${y==="sun"?"Solar":"Lunar"} eclipse`,!1,j.seen?`${j.total?"Total":"Partial"}, visible from ${u.name}`:`Not visible from ${u.name}`)}for(const[p,y,b]of e6){const j=u3(h,p);j<d&&g(j,y,!1,`${b}, ${Ya(j,u)}`)}return f}function n6(i,o,l,u){const h=t6(i,o,u),d=u.enabledCalendars,f=["gregorian",...d.filter(g=>g!=="gregorian")];for(let g=i;ta(g)<ta(o);g=Ma(g,1)){const p=bn(g,l,u);for(const y of p.events)h.push({date:g,name:y.title,family:"yours",color:y.color,event:y,regular:y.recurring==="weekly",note:[y.time&&Gt(y.time),y.description].filter(Boolean).join(", ")||void 0});for(const y of jn(p,f,u))y.name==="New Year's Day"&&p.events.some(b=>b.title.startsWith("New Year"))||zc.has(y.name)&&p.panchang.repeated||h.push({date:g,name:y.name,family:y.calendar,regular:zc.has(y.name)});for(const y of T3(g,u.userLocation))h.push({date:g,name:y,family:"gregorian",regular:!0});d.includes("hijri")&&(nr(p,"hijri",u)&&![1,9,10,12].includes(p.hijri.month)&&h.push({date:g,name:`${p.hijri.monthName} begins`,family:"hijri",regular:!0}),p.hijri.day===13&&p.hijri.month!==9&&p.hijri.month!==12&&h.push({date:g,name:"White days (13–15)",family:"hijri",regular:!0}))}return h.sort((g,p)=>ta(g.date)-ta(p.date)||Number(g.regular)-Number(p.regular))}const Mc=12,l6={none:"Once",weekly:"Every week",monthly:"Every month",yearly:"Every year"},W7={all:"All",yours:"Yours",hijri:"Islamic",panchang:"Hindu",gregorian:"General",sky:"Moon"},i6={all:"all",yours:"star",hijri:"crescent",panchang:"lamp",gregorian:"month",sky:"moon"},Sc=i=>i.color||(i.family==="yours"?"var(--gold-primary)":`var(--${i.family})`);function Uf(i){const{settings:o}=ue();return s.jsx(r6,{...i},o.primaryCalendar)}function r6({today:i,onDay:o,onAdd:l,onEdit:u,onHolidays:h,phone:d=!1}){const{settings:f}=ue(),{events:g}=st(),p=f.primaryCalendar,{language:y}=f[`${p}Settings`],[b,j]=w.useState("main"),[M,k]=w.useState(2);w.useEffect(()=>{if(M>=Mc)return;const q=setTimeout(()=>k(M+1),30);return()=>clearTimeout(q)},[M]);const D=w.useMemo(()=>{const q=[Vl(i,p,f)];for(;q.length<Mc;)q.push(Vl(Ma(q[q.length-1].last,1),p,f));return q},[i,p,f]),G=w.useCallback(q=>n6(D[q].first,Ma(D[q].last,1),g,f),[D,g,f]),R=q=>{const ea=ta(q)-ta(i);return ea<0?ea===-1?"Yesterday":`${-ea} days ago`:ea===0?"Today":ea===1?"Tomorrow":ea<60?`In ${ea} days`:`In ${Math.round(ea/30.4)} months`},A=q=>Et(q,Vn(y)),J=q=>p==="gregorian"?s.jsxs(s.Fragment,{children:[s.jsx("b",{className:y,children:A(q.getDate())}),q.toLocaleDateString("en-US",{weekday:"short"})]}):s.jsxs(s.Fragment,{children:[s.jsx("b",{className:y,children:A(p==="hijri"?mt(q,f).day:Pt(q,f).tithi.number)}),q.toLocaleDateString("en-US",{day:"numeric",month:"short"})]}),O=q=>{if(q.family===p)return p==="gregorian"?null:q.date.toLocaleDateString("en-US",{weekday:"long"});if(q.family==="hijri"){const Ha=mt(q.date,f);return`${Ha.day} ${Ha.monthName} ${Ha.year}`}if(q.family!=="panchang")return null;const ea=Pt(q.date,f);return`${ea.masa.name} ${ea.tithi.paksha==="shukla"?"Shukla":"Krishna"} ${ea.tithi.name}`},I=["yours",...f.enabledCalendars.filter(q=>q!==p),...f.enabledCalendars.includes("gregorian")?[]:["gregorian"],"sky"],B=b==="all"||b==="main"||I.includes(b)?b:"main",C=["main","all",...I],X=q=>B==="all"?q.name!=="Purnima"&&q.name!=="Amavasya":B==="main"?q.family===p||q.family==="yours"||p==="gregorian"&&q.family==="sky"&&!q.regular:q.family===B,va=w.useMemo(()=>Array.from({length:M},(q,ea)=>ea).map(G),[M,G]).map((q,ea)=>({span:D[ea],list:q.filter(X)})),ga=va.flatMap(q=>q.list).find(q=>!q.regular&&ta(q.date)>=ta(i));return s.jsxs("div",{className:"events",children:[s.jsxs("div",{className:"page-head",children:[s.jsx("h2",{children:"Events"}),s.jsx("button",{type:"button",className:"main-button",onClick:l,children:"Add event"}),d&&s.jsx(Ii,{})]}),s.jsx("div",{className:"family-picker",role:"radiogroup","aria-label":"Show",style:{"--of":C.length,"--at":C.indexOf(B)},children:C.map(q=>{const ea=q==="main"?p:q;return s.jsxs("button",{type:"button",role:"radio","aria-checked":B===q,"aria-label":q==="all"?"All events":ea==="sky"?"Moon and sky":W7[ea],className:ea,onClick:()=>j(q),children:[s.jsx(Ua,{name:i6[ea],size:22}),s.jsx("span",{children:W7[ea]})]},q)})}),ga&&s.jsxs("button",{type:"button",className:"next-up",style:{"--own":Sc(ga)},onClick:()=>o(ga.date),children:[s.jsxs("span",{className:"min-w-0 flex-1",children:[s.jsx("small",{children:"Next up"}),s.jsxs("strong",{children:[ga.event?.emoji," ",ga.name]}),s.jsx("span",{children:ga.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"})})]}),s.jsxs("span",{className:"next-moon",children:[s.jsx($7,{date:ga.date,settings:f,size:60}),s.jsx("b",{children:R(ga.date)})]})]}),va.map(({span:q,list:ea})=>{const Ha=ea.filter(ca=>!ca.regular),Sa=ea.filter(ca=>ca.regular);return ea.length?s.jsxs("section",{children:[s.jsx(s6,{span:q,settings:f}),Ha.length>0&&s.jsx("div",{className:"settings-list",children:Ha.map(ca=>{const U=[ca.note,O(ca)].filter(Boolean).join(" · ");return s.jsxs("button",{type:"button",className:`occasion ${ta(ca.date)<ta(i)?"past":""}`,style:{"--own":Sc(ca)},onClick:()=>o(ca.date),children:[s.jsx("span",{className:"date-block",children:J(ca.date)}),s.jsx($7,{date:ca.date,settings:f,size:26}),s.jsxs("span",{className:"min-w-0 flex-1",children:[s.jsxs("span",{children:[ca.event?.emoji," ",ca.name]}),U&&s.jsx("small",{children:U})]}),s.jsx("small",{className:"away",children:R(ca.date)})]},`${te(ca.date)}${ca.family}${ca.event?.id??ca.name}`)})}),Sa.length>0&&s.jsxs("div",{className:"lesser-days",children:[Ha.length>0&&s.jsx("h4",{children:"Also this month"}),s.jsx("ul",{children:Sa.map(ca=>{const U=ta(ca.date)-ta(i);return s.jsx("li",{children:s.jsxs("button",{type:"button",className:U<0?"past":"",style:{"--own":Sc(ca)},onClick:()=>o(ca.date),children:[s.jsx("b",{children:ca.date.toLocaleDateString("en-US",{day:"numeric",month:p==="gregorian"?void 0:"short"})}),s.jsxs("span",{children:[ca.name.replace("–","⁠–⁠"),U===0&&s.jsx("em",{children:"Today"})]})]})},`${te(ca.date)}${ca.event?.id??ca.name}`)})})]})]},q.first.getTime()):null}),B==="yours"&&M>=Mc&&!ga&&s.jsx("p",{className:"quiet p-1",children:"Nothing of yours in the next 12 months."}),s.jsxs("p",{className:"quiet px-1 mt-4",children:["Islamic dates are calculated for ",f.userLocation.name,"; your local announcement decides. Festival dates can differ by a day between regions."]}),s.jsxs("section",{children:[s.jsx("h3",{children:"My trackers"}),s.jsx("div",{className:"settings-card",children:s.jsx(Rf,{today:i})})]}),s.jsxs("section",{children:[s.jsxs("div",{className:"card-head",children:[s.jsx("h3",{children:"All your events"}),s.jsx("button",{type:"button",className:"add-event",onClick:h,children:"My holidays"})]}),g.length===0?s.jsx("p",{className:"quiet px-1",children:"You have not added any yet"}):s.jsx("div",{className:"settings-list",children:[...g].sort((q,ea)=>q.date.localeCompare(ea.date)).map(q=>s.jsxs("button",{type:"button",onClick:()=>u(q),children:[s.jsx("i",{className:"mark",style:{background:q.color||"var(--gold-primary)"}}),s.jsxs("span",{className:"min-w-0 flex-1",children:[s.jsxs("span",{children:[q.emoji," ",q.title]}),s.jsxs("small",{children:[q.holiday&&"Holiday. ",l6[q.recurring],", from ",vn(q.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})]})]}),s.jsx("small",{children:"Edit"})]},q.id))})]})]})}const $7=w.memo(function({date:o,settings:l,size:u}){const h=Js(o,l.userLocation);return s.jsx("span",{title:`${h.name}, ${h.illumination}% lit`,children:s.jsx(Ot,{phase:h.phase,angle:h.angle,style:l.moonIconStyle,size:u,south:l.userLocation.latitude<0})})});function s6({span:i,settings:o}){const l=o.primaryCalendar,{language:u}=o[`${l}Settings`],h=Fi(i,l,u,"full",o),d=f=>f.toLocaleDateString("en-US",{day:"numeric",month:"short"});return s.jsxs("h3",{children:[s.jsx("b",{className:u,children:h.months})," ",s.jsx("span",{className:u,children:h.year}),l!=="gregorian"&&s.jsxs("small",{children:[d(i.first)," to ",d(i.last)]})]})}const Hc=36e5,Zi=24*Hc,Ac=i=>Math.sin(i*Math.PI/180),u6=Array.from({length:46},(i,o)=>({x:(o*61.8+7)%100,y:(o*37.7+11)%83,r:o%7===0?2:o%3===0?1.5:1})),o6=()=>{const i=new Date;return i.getHours()+i.getMinutes()/60};function Lc({date:i,settings:o,short:l=!1,arc:u,children:h}){const d=u??(l?60:108),f=d<70?26:40,g=o.userLocation,p=o.primaryCalendar,[y,b]=w.useState(null),j=w.useRef(null),{sun:M,moonUp:k,sunPath:D,moonPath:G,top:R}=w.useMemo(()=>{const Z=Ls(i,g),fa=Array.from({length:97},(Le,gt)=>Z.start+gt*Zi/96),ne=fa.map(Le=>Ac(Rs(Le,g))),Ba=fa.map(Le=>Ac(Yn(Le,g))),xe=Math.max(.2,...ne,...Ba),He=Le=>Le.map((gt,Ht)=>`${Ht?"L":"M"}${(Ht/96*100).toFixed(2)} ${((1-gt/xe)*d).toFixed(1)}`).join("");return{sun:Z,moonUp:tr(Z.start,g),sunPath:He(ne),moonPath:He(Ba),top:xe}},[i,g,d]),A=bn(i,[],o),J=w.useMemo(()=>bn(Ma(i,1),[],o),[i,o]),O=w.useMemo(()=>Ic(M.start,M.start+Zi),[M]),I=M.sunset??M.start+Zi,B=y??o6(),C=M.start+B*Hc,X=B/24*100,$=Rs(C,g),va=Yn(C,g),ga=Z=>(1-Ac(Z)/R)*d,[q,ea]=u5($),Ha=Math.min(1,Math.max(0,(-$-3)/11)),Sa=lr(C),ca=Z=>{const{language:fa}=o[`${Z}Settings`];if(Z==="panchang"&&o.panchangAdjustment===0){const Ba=O.find(He=>C>=He.from&&C<He.to)??O[0],xe=Ba.name===J.panchang.tithi.name&&Ba.paksha===J.panchang.tithi.paksha?J:A;return{number:Et(Ba.number,Vn(fa)),month:`${qn(Ba.paksha,fa)} ${gn(xe,Z,fa)}`}}const ne=Z==="hijri"&&C>=I?J:A;return{number:Zn(ne,Z,fa),month:`${Z==="panchang"?`${qn(ne.panchang.tithi.paksha,fa)} `:""}${gn(ne,Z,fa)}`}},U=[p,...o.enabledCalendars.filter(Z=>Z!==p)],W=o[`${p}Settings`].language,la=[...M.sunrise?[{ms:M.sunrise}]:[],...M.sunset?[o.enabledCalendars.includes("hijri")?{ms:M.sunset,calendar:"hijri",text:`${Zn(J,"hijri",o.hijriSettings.language)} ${gn(J,"hijri",o.hijriSettings.language)}`,language:o.hijriSettings.language}:{ms:M.sunset}]:[],...o.enabledCalendars.includes("panchang")&&o.panchangAdjustment===0?O.slice(1).filter(Z=>Z.from<M.start+Zi).map(Z=>({ms:Z.from,calendar:"panchang",language:o.panchangSettings.language,text:`${qn(Z.paksha,o.panchangSettings.language)} ${Et(Z.number,Vn(o.panchangSettings.language))}`})):[]].sort((Z,fa)=>Z.ms-fa.ms),ua=21,pa=la.map(Z=>Math.min(89,Math.max(11,(Z.ms-M.start)/Zi*100)));for(let Z=1;Z<pa.length;Z++)pa[Z]=Math.max(pa[Z],pa[Z-1]+ua);for(let Z=pa.length-1;Z>=0;Z--)pa[Z]=Math.min(pa[Z],89-ua*(pa.length-1-Z));const x=w.useRef(null),[L,Q]=w.useState(!1),F=Z=>{const fa=Math.min(23.916666666666668,Math.max(0,Math.round(Z*12)/12));la.some(ne=>{const Ba=(ne.ms-M.start)/Hc;return Ba>B!=Ba>fa})&&P5(),b(fa)},ha=()=>j.current.getBoundingClientRect(),oa=Z=>{x.current=Z.target.closest("button")||Z.button?null:{x:Z.clientX,y:Z.clientY,hour:B,moved:!1}},Aa=Z=>{const fa=x.current;if(fa){if(!fa.moved){if(Math.abs(Z.clientX-fa.x)<5)return;fa.moved=!0,Q(!0),Z.currentTarget.setPointerCapture(Z.pointerId)}F(fa.hour+(Z.clientX-fa.x)/ha().width*24)}},da=Z=>{const fa=x.current,ne=ha();fa&&!fa.moved&&Z.type==="pointerup"&&Z.clientY>ne.top-12&&Math.abs(Z.clientY-fa.y)<8&&F((Z.clientX-ne.left)/ne.width*24),x.current=null,Q(!1)},Da=Z=>{const fa={ArrowLeft:-.25,ArrowRight:.25,PageDown:-1,PageUp:1}[Z.key];fa&&(Z.preventDefault(),F(B+fa))},ce=ta(i)===ta(new Date);return s.jsxs("div",{className:`sky ${u===void 0?"":"trim"} ${L?"dragging":""}`,onTouchStart:Z=>Z.stopPropagation(),onTouchEnd:Z=>Z.stopPropagation(),onPointerDown:oa,onPointerMove:Aa,onPointerUp:da,onPointerCancel:da,children:[s.jsxs("div",{className:"sky-air",style:{"--high":q,"--low":ea},children:[s.jsx("div",{className:"sky-stars","aria-hidden":!0,style:{opacity:Ha},children:u6.map((Z,fa)=>s.jsx("i",{style:{left:`${Z.x}%`,top:`${Z.y}%`,width:Z.r,height:Z.r}},fa))}),h,s.jsxs("div",{className:"sky-date","aria-live":"polite",children:[s.jsx("span",{className:`sky-day ${W}`,children:ca(p).number}),s.jsxs("div",{className:"sky-reads",children:[s.jsx("strong",{children:i.toLocaleDateString("en-US",{weekday:"long"})}),U.map((Z,fa)=>{const ne=ca(Z),{language:Ba}=o[`${Z}Settings`];return s.jsxs("span",{className:Ba,children:[fa>0&&`${ne.number} `,ne.month,fa===0&&` ${Z==="gregorian"?i.getFullYear():""}`]},Z)})]}),s.jsxs("div",{className:"sky-when",children:[s.jsx("b",{children:Ya(C,g)}),s.jsx("span",{children:_l[Pc($)].name}),s.jsx("span",{children:va>-.6?"Moon is up":"Moon is down"}),y!==null?s.jsx("button",{type:"button",onClick:()=>b(null),children:ce?"Back to now":"Reset"}):s.jsx("small",{children:"Drag to change"})]})]}),s.jsxs("div",{ref:j,className:"sky-arc",style:{height:d},role:"slider",tabIndex:0,"aria-label":"Time of day","aria-valuemin":0,"aria-valuemax":24,"aria-valuenow":Math.round(B*4)/4,"aria-valuetext":`${Ya(C,g)}, ${_l[Pc($)].name}. ${U.map(Z=>`${at[Z]} ${ca(Z).number} ${ca(Z).month}`).join(", ")}`,onKeyDown:Da,children:[s.jsxs("svg",{viewBox:`0 0 100 ${d}`,preserveAspectRatio:"none","aria-hidden":!0,children:[s.jsx("path",{d:G,className:"moon-path"}),s.jsx("path",{d:D})]}),s.jsx("i",{className:"sky-now",style:{left:`${X}%`}}),s.jsx("span",{className:"sky-moon",style:{left:`${X}%`,top:ga(va),opacity:.55+Ha*.45},children:s.jsx(Ot,{phase:Sa.phase,angle:Sa.angle,style:o.moonIconStyle==="emoji"?"emoji":"realistic",size:f,south:g.latitude<0})}),s.jsx("span",{className:"sky-sun",style:{width:f*.85,height:f*.85,left:`${X}%`,top:ga($),background:$<7?"#ffd08a":"#fff6da"}})]})]}),s.jsxs("i",{className:"sky-grip","aria-hidden":!0,style:{left:`clamp(20px, ${X}%, calc(100% - 20px))`},children:[s.jsx(Ua,{name:"back",size:12}),s.jsx(Ua,{name:"next",size:12})]}),s.jsx("div",{className:"sky-marks",children:la.map((Z,fa)=>s.jsxs("span",{className:Z.calendar,style:{left:`${pa[fa]}%`},children:[s.jsx("i",{className:Z.ms===M.sunrise?"up":Z.ms===M.sunset?"down":"turn"}),Ya(Z.ms,g),Z.text&&s.jsx("b",{className:Z.language,children:Z.text})]},Z.ms))}),s.jsxs("p",{className:"sr-only",children:["Moonrise ",Ya(k.rise,g),", moonset ",Ya(k.set,g),"."]})]})}function c6(){const i=Kf(),[o,l]=w.useState("none");if(!i)return s.jsx("div",{className:"settings-card",children:s.jsx("p",{className:"form-hint",children:"Alerts work in the Android app. Here you can still set them, and they stay with your events."})});const u=[{key:"notify",ok:i.notify,name:"Notifications",off:"Off, so no event can alert you"},{key:"exact",ok:i.exact,name:"On the exact minute",off:"Off, so alerts can come some minutes late"},{key:"full",ok:i.full,name:"Alarms fill the locked screen",off:"Off, so an alarm rings with a small banner only"}],h=d=>{if(!i.notify){Os("notify");return}H5(JSON.stringify({id:d?"try-alarm":"try-notice",at:"",title:d?"This is an alarm":"This is a notification",text:"Your events will look like this",note:"",emoji:"",date:"",ring:d})),l(d?"alarm":"notice")};return s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"settings-card",children:[s.jsx("p",{className:"form-hint",children:"Set alerts on each event, when you add or edit it. An event without a time alerts you at 9:00 AM."}),s.jsx("ul",{className:"allow-list",children:u.map(d=>s.jsxs("li",{children:[s.jsxs("span",{children:[s.jsx("b",{children:d.name}),s.jsx("small",{children:d.ok?"Allowed":d.off})]}),!d.ok&&s.jsx("button",{type:"button",className:"soft-button",onClick:()=>Os(d.key),children:"Allow"})]},d.key))})]}),s.jsxs("div",{className:"settings-card",children:[s.jsx("p",{className:"form-label",children:"Try one"}),s.jsxs("div",{className:"try-alerts",children:[s.jsx("button",{type:"button",className:"soft-button",onClick:()=>h(!1),children:"Notification"}),s.jsx("button",{type:"button",className:"soft-button",onClick:()=>h(!0),children:"Alarm"})]}),o!=="none"&&s.jsx("p",{className:"form-hint",role:"status",children:o==="alarm"?"Lock your phone now. It rings in 5 seconds.":"It arrives in 5 seconds."})]})]})}const F7=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],I7="(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?",h6=[[/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/,i=>[+i[1],+i[2],+i[3]]],[/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})\b/,i=>[i[3].length===2?2e3+ +i[3]:+i[3],+i[2],+i[1]]],[new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s,-]+${I7}(?:[\\s,-]+(\\d{4}))?`,"i"),i=>[i[3]?+i[3]:null,F7.indexOf(i[2].toLowerCase())+1,+i[1]]],[new RegExp(`\\b${I7}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:[\\s,-]+(\\d{4}))?`,"i"),i=>[i[3]?+i[3]:null,F7.indexOf(i[1].toLowerCase())+1,+i[2]]]],d6=/\(?\b(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?\b\.?\)?/gi;function f6(i,o){const l=[],u=[];for(const h of i.split(`
`)){const d=h.replace(/^\s*\d{1,3}(?:[.)]\s+|\t+)/,"").trim();if(!d)continue;const f=h6.map(([M,k])=>{const D=d.match(M);return D&&{text:D[0],date:k(D)}}).find(Boolean),g=f?d.replace(f.text," ").replace(d6," ").replace(/[\s,:;|–—-]+/g,M=>/[-–—]/.test(M)&&!/\s/.test(M)?M:" ").trim().replace(/^[-–—*•\s]+|[-–—\s]+$/g,""):"",[p,y,b]=f?f.date:[null,0,0],j=new Date(p??o,y-1,b);if(!g||j.getMonth()!==y-1||j.getDate()!==b){u.push(h.trim());continue}l.push({title:g,date:`${j.getFullYear()}-${String(y).padStart(2,"0")}-${String(b).padStart(2,"0")}`})}return{found:l,missed:u}}function m6(){const{events:i,addEvents:o,deleteEvent:l}=st(),u=new Date,[h,d]=w.useState(""),[f,g]=w.useState(te(u)),[p,y]=w.useState(!1),[b,j]=w.useState(""),[M,k]=w.useState(u.getMonth()>9?u.getFullYear()+1:u.getFullYear()),[D,G]=w.useState(""),R=i.filter(B=>B.holiday).sort((B,C)=>B.date.localeCompare(C.date)),{found:A,missed:J}=f6(b,M),O=B=>{const C=new Set(R.map($=>`${$.date}|${$.title.toLowerCase()}`)),X=B.filter($=>{const va=`${$.date}|${$.title.toLowerCase()}`;return!C.has(va)&&!!C.add(va)});o(X.map($=>({...$,holiday:!0,color:"#d9545c",recurring:p?"yearly":"none",calendarType:"gregorian"}))),G(`${X.length} added${X.length<B.length?`, ${B.length-X.length} already there`:""}`)},I=B=>{B.preventDefault(),!(!h.trim()||!f)&&(O([{title:h.trim(),date:f}]),d(""))};return s.jsxs(s.Fragment,{children:[s.jsxs("form",{className:"settings-card holiday-form",onSubmit:I,children:[s.jsx("p",{className:"form-label",children:"Add one holiday"}),s.jsx("input",{className:"field",value:h,onChange:B=>d(B.target.value),placeholder:"Goa Liberation Day","aria-label":"Name of the holiday",maxLength:80}),s.jsx("input",{className:"field",type:"date",value:f,onChange:B=>g(B.target.value),"aria-label":"Date of the holiday"}),s.jsx(pn,{checked:p,onChange:y,label:"Same date every year",description:"Leave off for Eid, Diwali and others that move"}),s.jsx("button",{type:"submit",className:"main-button",disabled:!h.trim()||!f,children:"Add holiday"})]}),s.jsxs("div",{className:"settings-card holiday-form",children:[s.jsx("p",{className:"form-label",children:"Paste a whole list"}),s.jsx("p",{className:"form-hint",children:"One holiday to a line, with its date, such as “26 Jan Republic Day” or “19/12/2027 Goa Liberation Day”."}),s.jsx("textarea",{className:"field",rows:5,value:b,onChange:B=>{j(B.target.value),G("")},"aria-label":"List of holidays",placeholder:`26 Jan Republic Day
19 Dec Goa Liberation Day`}),s.jsxs("label",{className:"flex items-center gap-3",children:[s.jsx("span",{className:"form-hint flex-1",children:"Year, for lines that leave it out"}),s.jsx("input",{className:"field !w-24",type:"number",value:M,min:1900,max:2200,onChange:B=>k(Number(B.target.value))})]}),A.length>0&&s.jsx("ul",{className:"holiday-found",children:A.map((B,C)=>s.jsxs("li",{children:[s.jsx("b",{children:vn(B.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})})," ",B.title]},C))}),J.length>0&&s.jsxs("p",{className:"form-hint",children:["No date and name found in: ",J.join("; ")]}),s.jsx("button",{type:"button",className:"main-button",disabled:!A.length,onClick:()=>{O(A),j("")},children:A.length?`Add ${A.length} holiday${A.length===1?"":"s"}`:"Add holidays"}),D&&s.jsx("p",{className:"form-hint",role:"status",children:D})]}),R.length>0&&s.jsx("div",{className:"settings-list",children:R.map(B=>s.jsxs("div",{className:"holiday-row",children:[s.jsxs("span",{className:"min-w-0 flex-1",children:[s.jsx("b",{children:B.title}),s.jsxs("small",{children:[vn(B.date).toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),B.recurring==="yearly"&&", every year"]})]}),s.jsx("button",{type:"button",className:"round","aria-label":`Remove ${B.title}`,onClick:()=>{window.confirm(`Remove ${B.title}?`)&&l(B.id)},children:s.jsx(Ua,{name:"close",size:18})})]},B.id))})]})}const xc={calendars:{title:"Calendars to show",icon:"calendars"},gregorian:{title:"Gregorian",icon:"month"},hijri:{title:"Hijri",icon:"month"},panchang:{title:"Panchang",icon:"month"},look:{title:"Appearance",icon:"look"},week:{title:"Week and weekday colours",icon:"week"},title:{title:"Month title",icon:"title"},picture:{title:"Picture above the month",icon:"picture"},place:{title:"Location",icon:"place"},holidays:{title:"My holidays",icon:"events"},alerts:{title:"Event alerts",icon:"bell"},save:{title:"Save as picture or PDF",icon:"save"}},g6="modulepreload",p6=function(i){return"/"+i},af={},Pf=function(o,l,u){let h=Promise.resolve();if(l&&l.length>0){let p=function(y){return Promise.all(y.map(b=>Promise.resolve(b).then(j=>({status:"fulfilled",value:j}),j=>({status:"rejected",reason:j}))))};document.getElementsByTagName("link");const f=document.querySelector("meta[property=csp-nonce]"),g=f?.nonce||f?.getAttribute("nonce");h=p(l.map(y=>{if(y=p6(y),y in af)return;af[y]=!0;const b=y.endsWith(".css"),j=b?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${j}`))return;const M=document.createElement("link");if(M.rel=b?"stylesheet":g6,b||(M.as="script"),M.crossOrigin="",M.href=y,g&&M.setAttribute("nonce",g),document.head.appendChild(M),b)return new Promise((k,D)=>{M.addEventListener("load",k),M.addEventListener("error",()=>D(new Error(`Unable to preload CSS for ${y}`)))})}))}function d(f){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=f,window.dispatchEvent(g),!g.defaultPrevented)throw f}return h.then(f=>{for(const g of f||[])g.status==="rejected"&&d(g.reason);return o().catch(d)})},y6="calendar-export-root",v6=()=>`celestial-calendar-${document.querySelector("[data-export-name]")?.dataset.exportName??"month"}`;async function b6(i){const o=document.getElementById(y6);if(!o)throw new Error("Calendar not found");const l=document.documentElement,u=l.getAttribute("data-theme")??"dark";l.setAttribute("data-theme",i);try{await new Promise(d=>requestAnimationFrame(()=>requestAnimationFrame(d))),await document.fonts?.ready;const{default:h}=await Pf(async()=>{const{default:d}=await import("./html2canvas-pro.esm-DK5AoSyl.js");return{default:d}},[]);return await h(o,{scale:2,backgroundColor:i==="dark"?"#22262e":"#e3e7ee",useCORS:!1,logging:!1,windowWidth:o.scrollWidth,windowHeight:o.scrollHeight,onclone:d=>{const f=d.createElement("style");f.textContent="*, *::before, *::after { animation: none !important; transition: none !important; } .other-word { text-overflow: clip !important; } .today-button, .nav-button, .calendars-button { visibility: hidden; } .export-title { display: block !important; } .puck { display: none !important; } .track-week { height: calc(var(--row) + var(--caps) * 17px) !important; padding-top: calc(var(--caps) * 17px) !important; opacity: 1 !important; overflow: visible !important; } .track-days.week .phone-other small, .track-days.week .month-lines { display: none; }",d.head.append(f)}})}finally{l.setAttribute("data-theme",u)}}function j6(i,o){const l=i.width/2*.75,u=i.height/2*.75,h=new o({orientation:l>=u?"landscape":"portrait",unit:"pt",format:[l,u],compress:!0});return h.addImage(i.toDataURL("image/png"),"PNG",0,0,l,u),h.output("datauristring")}function M6(){const{settings:i}=ue(),[o,l]=w.useState(i.theme),[u,h]=w.useState("png"),[d,f]=w.useState(!1),[g,p]=w.useState([]),y=async()=>{f(!0),p([]);const b=[];try{const j=await b6(o),M=v6();for(const k of u==="both"?["png","pdf"]:[u]){const D=`${M}.${k}`;try{const G=k==="png"?Q7(D,"image/png",j.toDataURL("image/png")):Q7(D,"application/pdf",j6(j,(await Pf(async()=>{const{jsPDF:R}=await import("./jspdf.es.min-BRz9tEp8.js").then(A=>A.j);return{jsPDF:R}},[])).jsPDF));b.push({success:!0,message:`${D} saved to ${G}`})}catch(G){b.push({success:!1,message:`${D} was not saved: ${G.message}`})}}}catch(j){b.push({success:!1,message:`Nothing was saved: ${j.message}`})}p(b),f(!1)};return s.jsxs("div",{className:"settings-card",children:[s.jsx("p",{className:"form-hint",children:"Saves the month that is open in the calendar, just as it looks there. To save another month, open it first."}),s.jsx(_a,{label:"Save as",children:s.jsx(Wa,{options:["png","pdf","both"],value:u,onChange:h,labels:{png:"Picture",pdf:"PDF",both:"Both"}})}),s.jsx(_a,{label:"Colours",children:s.jsx(Wa,{options:["light","dark"],value:o,onChange:l,labels:{light:"Light",dark:"Dark"}})}),s.jsx("button",{type:"button",className:"main-button w-full",onClick:y,disabled:d,children:d?"Saving…":"Save this month"}),s.jsx("div",{role:"status",children:g.map(b=>s.jsx("p",{className:`save-result ${b.success?"":"failed"}`,children:b.message},b.message))})]})}const _c=["light","normal","semibold","bold"],Yc={light:"Light",normal:"Regular",semibold:"Semi-bold",bold:"Bold"},Ks={english:"English",arabic:"العربية",urdu:"اردو",hindi:"हिन्दी"},S6={gregorian:["english","urdu","hindi"],hijri:["english","arabic","urdu"],panchang:["english","hindi"]},ef={gregorian:"Changes at midnight",hijri:"Changes at sunset, months by the moon",panchang:"Changes with the lunar day"},A6=["full","short","short-year","month-only","numeric"],x6={gregorian:{full:"January 2026",short:"Jan 2026","short-year":"Jan 26","month-only":"January",numeric:"01 2026"},hijri:{full:"Muharram 1448",short:"Muharram 1448","short-year":"Muharram 48","month-only":"Muharram",numeric:"01 1448"},panchang:{full:"Pausha 2083",short:"Pausha 2083","short-year":"Pausha 83","month-only":"Pausha",numeric:"10 2083"}},N6=i=>i>0?`+${i}`:String(i);function Of({page:i,onPage:o,phone:l=!1}){const{settings:u,updateSettings:h,resetSettings:d}=ue();if(i)return s.jsxs("div",{className:"settings",children:[s.jsxs("div",{className:"page-head",children:[s.jsx("button",{type:"button",className:"round",onClick:()=>o(null),"aria-label":"Back to settings",children:s.jsx(Ua,{name:"back"})}),s.jsx("h2",{children:xc[i].title}),l&&s.jsx(Ii,{})]}),s.jsx(k6,{page:i,phone:l})]});const f=u.enabledCalendars.filter(y=>y!==u.primaryCalendar).map(y=>at[y]),g={calendars:`${at[u.primaryCalendar]}${f.length?` with ${f.join(" and ")}`:" only"}`,gregorian:Ks[u.gregorianSettings.language],hijri:`${Ks[u.hijriSettings.language]}, ${u.hijriRule==="local"?"local moon":"Umm al-Qura"}${u.hijriAdjustment?`, ${N6(u.hijriAdjustment)} days`:""}`,panchang:`${Ks[u.panchangSettings.language]}, ${u.monthSystem==="amanta"?"Amanta":"Purnimanta"}`,look:`${u.cellShape==="square"?"Square":"Tall"} days`,week:`Starts on ${{0:"Sunday",1:"Monday",6:"Saturday"}[u.firstDayOfWeek]}`,place:u.userLocation.name},p=[{name:"Calendars",pages:["calendars","gregorian","hijri","panchang"]},{name:"Look",pages:l?["look","week"]:["look","week","title","picture"]},{name:"Place and days",pages:["place","holidays","alerts"]},{name:"Share",pages:["save"]}];return s.jsxs("div",{className:"settings",children:[l&&s.jsxs("div",{className:"page-head",children:[s.jsx("h2",{children:"Settings"}),s.jsx(Ii,{})]}),s.jsx(Wa,{options:["light","dark"],value:u.theme,onChange:y=>h({theme:y}),labels:{light:"Light",dark:"Dark"}}),p.map(y=>s.jsxs("section",{children:[s.jsx("h3",{children:y.name}),s.jsx("div",{className:"settings-list",children:y.pages.map(b=>s.jsxs("button",{type:"button",onClick:()=>o(b),children:[s.jsx(Ua,{name:xc[b].icon,size:20}),s.jsxs("span",{className:"min-w-0 flex-1",children:[s.jsx("span",{children:xc[b].title}),g[b]&&s.jsx("small",{children:g[b]})]}),s.jsx(Ua,{name:"next",size:16})]},b))})]},y.name)),s.jsx("button",{type:"button",className:"reset",onClick:()=>{window.confirm("Put every setting back to how it came? Your events stay.")&&d()},children:"Reset all settings"})]})}function k6({page:i,phone:o}){const{settings:l,updateSettings:u,updateWeekdayColors:h,updateWeekdayHeader:d,updateHeaderTypography:f}=ue();switch(i){case"calendars":return s.jsx(T6,{phone:o});case"gregorian":case"hijri":case"panchang":return s.jsx(C6,{calendar:i,phone:o});case"place":return s.jsx(D6,{});case"alerts":return s.jsx(c6,{});case"holidays":return s.jsx(m6,{});case"picture":return s.jsx(B6,{});case"save":return s.jsx(M6,{});case"look":return s.jsxs("div",{className:"settings-card",children:[s.jsx(_a,{label:"Theme",children:s.jsx(Wa,{options:["light","dark"],value:l.theme,onChange:g=>u({theme:g}),labels:{light:"Light",dark:"Dark"}})}),s.jsx(_a,{label:"Shape of each day",hint:o?"Square leaves room below for the day you tap. Tall fills the screen with the month.":void 0,children:s.jsx(Wa,{options:["tall","square"],value:l.cellShape,onChange:g=>u({cellShape:g}),labels:{tall:"Tall",square:"Square"}})}),!o&&s.jsx(_a,{label:"Weeks run",children:s.jsx(Wa,{options:["horizontal","vertical"],value:l.layout,onChange:g=>u({layout:g}),labels:{horizontal:"Across",vertical:"Down"}})}),s.jsx(_a,{label:"Moon",children:s.jsx(Wa,{options:["realistic","bw","emoji"],value:l.moonIconStyle,onChange:g=>u({moonIconStyle:g}),labels:{realistic:"Realistic",bw:"Outline",emoji:"Emoji"}})}),!o&&s.jsx(pn,{checked:l.showSunTimes,onChange:g=>u({showSunTimes:g}),label:"Sunrise and sunset in each day"})]});case"week":return s.jsxs("div",{className:"settings-card",children:[s.jsx(_a,{label:"Week starts on",children:s.jsx(Wa,{options:["0","1","6"],value:String(l.firstDayOfWeek),onChange:g=>u({firstDayOfWeek:Number(g)}),labels:{0:"Sunday",1:"Monday",6:"Saturday"}})}),s.jsxs(_a,{label:"Colours",hint:"For the date numbers in that column. Holidays of your own stay red. Strong colours are softened to suit the theme.",children:[s.jsx(Xi,{label:"Every day",value:l.weekdayColors.default,onChange:g=>h({default:g})}),s.jsx(Xi,{label:"Friday",value:l.weekdayColors.friday,onChange:g=>h({friday:g})}),s.jsx(Xi,{label:"Saturday",value:l.weekdayColors.saturday,onChange:g=>h({saturday:g})}),s.jsx(Xi,{label:"Sunday",value:l.weekdayColors.sunday,onChange:g=>h({sunday:g})})]}),!o&&s.jsxs(s.Fragment,{children:[s.jsx(_a,{label:"Colour how",children:s.jsx(Wa,{options:["text","grid"],value:l.weekdayColorMode,onChange:g=>u({weekdayColorMode:g}),labels:{text:"The numbers",grid:"The background"}})}),s.jsx(_a,{label:"Weekday names",children:s.jsx(Wa,{options:["short-cap","short-upper","full-cap","full-upper"],value:l.weekdayHeader.format,onChange:g=>d({format:g}),labels:{"short-cap":"Sun","short-upper":"SUN","full-cap":"Sunday","full-upper":"SUNDAY"}})}),s.jsx(_a,{label:"Size of the names",children:s.jsx(Uc,{label:"Size of the weekday names",value:l.weekdayHeader.fontSize,onChange:g=>d({fontSize:g}),min:10,max:72})}),s.jsx(_a,{label:"Weight of the names",children:s.jsx(Wa,{options:_c,value:l.weekdayHeader.fontWeight,onChange:g=>d({fontWeight:g}),labels:Yc})})]})]});case"title":return s.jsxs("div",{className:"settings-card",children:[s.jsx(_a,{label:"Size",children:s.jsx(Uc,{label:"Size of the month title",value:l.headerTypography.fontSize,onChange:g=>f({fontSize:g}),min:14,max:48})}),s.jsx(_a,{label:"Weight",children:s.jsx(Wa,{options:_c,value:l.headerTypography.fontWeight,onChange:g=>f({fontWeight:g}),labels:Yc})})]})}}function T6({phone:i}){const{settings:o,updateSettings:l,setMain:u,setBeside:h}=ue(),d=o.primaryCalendar;return s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"settings-card",children:s.jsx(_a,{label:"Main calendar",hint:"Its months make the grid, and its dates are the large ones",children:s.jsx("div",{className:"calendar-choices",role:"radiogroup","aria-label":"Main calendar",children:mn.map(f=>s.jsxs("button",{type:"button",role:"radio","aria-checked":f===d,className:f,onClick:()=>u(f),children:[s.jsx("span",{children:at[f]}),s.jsx("small",{children:ef[f]})]},f))})})}),s.jsxs("div",{className:"settings-card",children:[s.jsx("p",{className:"form-label",children:"Shown alongside"}),s.jsx("p",{className:"form-hint",children:"Turn on one, both or neither"}),mn.filter(f=>f!==d).map(f=>s.jsx(pn,{checked:o.enabledCalendars.includes(f),onChange:g=>h(f,g),label:s.jsx("span",{className:`dot ${f}`,children:at[f]}),description:ef[f]},f))]}),i&&s.jsxs("div",{className:"settings-card",children:[s.jsx("p",{className:"form-label",children:"Buttons on the month page"}),s.jsx("p",{className:"form-hint",children:"Turn off the ones you never switch to. With all three off, the row goes and the month gets its space."}),mn.map(f=>s.jsx(pn,{checked:o.quickCalendars.includes(f),label:s.jsx("span",{className:`dot ${f}`,children:at[f]}),onChange:g=>l({quickCalendars:mn.filter(p=>p===f?g:o.quickCalendars.includes(p))})},f))]}),s.jsx("div",{className:"settings-card",children:s.jsx(pn,{checked:o.englishOnly,onChange:f=>l({englishOnly:f}),label:"Everything in English",description:"Month names and numbers in English letters and 0 to 9, for every calendar"})})]})}function C6({calendar:i,phone:o}){const{settings:l,updateSettings:u,updateCalendarSettings:h}=ue(),d=l[`${i}Settings`];return s.jsxs("div",{className:"settings-card",children:[l.englishOnly?s.jsx(_a,{label:"Language",hint:"“Everything in English” is on. Turn it off under Calendars to show to pick another.",children:s.jsx("span",{})}):s.jsx(_a,{label:"Language",children:s.jsx(Wa,{options:S6[i],value:d.language,onChange:f=>h(i,{language:f}),labels:Ks})}),i==="hijri"&&s.jsxs(s.Fragment,{children:[s.jsx(_a,{label:"A month begins",hint:l.hijriRule==="local"?`When the new moon can be seen by eye from ${l.userLocation.name}`:"By the printed Saudi calendar",children:s.jsx(Wa,{options:["local","umalqura"],value:l.hijriRule,onChange:f=>u({hijriRule:f}),labels:{local:"Local moon",umalqura:"Umm al-Qura"}})}),s.jsx(_a,{label:"Move the dates",hint:"In days, if your area announced a different one",children:s.jsx(Wa,{options:["-3","-2","-1","0","1","2","3"],value:String(l.hijriAdjustment),onChange:f=>u({hijriAdjustment:Number(f)}),labels:{"-3":"-3","-2":"-2","-1":"-1",0:"0",1:"+1",2:"+2",3:"+3"}})})]}),i==="panchang"&&s.jsxs(s.Fragment,{children:[s.jsx(_a,{label:"A month ends at",hint:l.monthSystem==="purnimanta"?"Purnimanta, used in the north":"Amanta, used in the south and west",children:s.jsx(Wa,{options:["purnimanta","amanta"],value:l.monthSystem,onChange:f=>u({monthSystem:f}),labels:{purnimanta:"Full moon",amanta:"New moon"}})}),s.jsx(_a,{label:"Move the lunar day",hint:"If your printed panchang differs",children:s.jsx(Wa,{options:["-2","-1","0","1","2"],value:String(l.panchangAdjustment),onChange:f=>u({panchangAdjustment:Number(f)}),labels:{"-2":"-2","-1":"-1",0:"0",1:"+1",2:"+2"}})})]}),s.jsx(_a,{label:"Month title",children:s.jsx(U3,{label:"Month title",value:d.headerFormat,onChange:f=>h(i,{headerFormat:f}),options:A6,labels:x6[i]})}),!o&&s.jsxs(s.Fragment,{children:[s.jsx(_a,{label:"Size of the dates",hint:"When this is the main calendar",children:s.jsx(Uc,{label:"Size of the dates",value:d.fontSize,onChange:f=>h(i,{fontSize:f}),min:16,max:64})}),s.jsx(_a,{label:"Weight",children:s.jsx(Wa,{options:_c,value:d.fontWeight,onChange:f=>h(i,{fontWeight:f}),labels:Yc})})]}),s.jsx(_a,{label:"Colour",children:s.jsx(Xi,{label:"Dates",value:d.textColor,onChange:f=>h(i,{textColor:f})})})]})}function D6(){const{settings:i,updateLocation:o}=ue(),[l,u]=w.useState(""),h=l.trim().length>=2?[y8(l)??[],p8(l)].flat():[],{name:d,latitude:f,longitude:g}=i.userLocation;return s.jsxs("div",{className:"settings-card",children:[s.jsx("p",{className:"form-label",children:d}),s.jsxs("p",{className:"form-hint",children:[b8(f,g),". Sun, moon, Hijri and Panchang are all worked out for here."]}),s.jsx("input",{className:"field mt-3",type:"search",value:l,onChange:p=>u(p.target.value),placeholder:"Find your city or town","aria-label":"Find your city or town"}),l.trim().length>=2&&h.length===0&&s.jsx("p",{className:"form-hint mt-3",children:"No place by that name. Try the nearest town, or type its latitude and longitude, such as 15.49, 73.83."}),h.length>0&&s.jsx("div",{className:"settings-list mt-3",children:h.map(p=>s.jsxs("button",{type:"button",onClick:()=>{o({name:p.name,latitude:p.latitude,longitude:p.longitude,timezone:p.timezone,timezoneOffset:p.timezoneOffset}),u("")},children:[s.jsx("span",{className:"flex-1",children:p.name}),s.jsx("small",{children:p.country})]},p.id))}),d!==Yl.name&&!l&&s.jsx("button",{type:"button",className:"plain-button !px-0",onClick:()=>o(Yl),children:"Back to New Delhi"}),s.jsx("p",{className:"form-hint mt-3",children:"2,500 Indian towns and the main cities of every country, all kept in the app. Indian places from GeoNames, CC BY 4.0."})]})}function B6(){const{settings:{pictureHeader:i},updatePictureHeader:o}=ue(),l=w.useRef(null),[u,h]=w.useState(""),d=f=>{const g=f.target.files?.[0];if(f.target.value="",!g)return;const p=new FileReader;p.onloadend=()=>h(p.result),p.readAsDataURL(g)};return s.jsxs("div",{className:"settings-card",children:[s.jsx(pn,{checked:i.enabled,onChange:f=>o({enabled:f}),label:"Show a picture"}),i.enabled&&s.jsxs(s.Fragment,{children:[s.jsxs(_a,{label:"Picture",children:[s.jsxs("div",{className:"flex gap-2",children:[s.jsx("button",{type:"button",className:"main-button",onClick:()=>l.current?.click(),children:i.imageData?"Change":"Choose"}),i.imageData&&s.jsx("button",{type:"button",className:"plain-button",onClick:()=>o({imageData:"",enabled:!1}),children:"Remove"})]}),s.jsx("input",{ref:l,type:"file",accept:"image/*",onChange:d,className:"hidden"})]}),s.jsx(_a,{label:"Height",children:s.jsx(Wa,{options:["small","medium","large","xlarge"],value:i.height,onChange:f=>o({height:f}),labels:{small:"Small",medium:"Medium",large:"Large",xlarge:"Extra large"}})})]}),s.jsx(Bf,{isOpen:u!=="",imageSource:u,aspectRatio:16/9,onCancel:()=>h(""),onComplete:f=>{o({imageData:f,enabled:!0}),h("")}})]})}const Jc=49,tf=64,w6=34,K6=108;function z6(i,o,l){const u=l?1/0:tf+22,h=Math.round(Math.min(K6,Math.max(w6,i-tf*o)));return{arc:h,week:Math.max(Jc,Math.min(u,Math.floor((i-h)/o)))}}function E6(){const{settings:i,setMain:o,setBeside:l}=ue(),u=mn.filter(h=>i.quickCalendars.includes(h));return u.length?s.jsx("div",{style:{"--of":u.length},className:"calendar-switch no-print",role:"group","aria-label":"Calendars",children:u.map(h=>{const d=h===i.primaryCalendar,f=i.enabledCalendars.includes(h),g=at[h];return s.jsxs("div",{className:`${h} ${d?"main":f?"on":""}`,children:[s.jsxs("button",{type:"button","aria-pressed":d,"aria-label":d?`${g} is the main calendar`:`Make ${g} the main calendar`,onClick:()=>o(h),children:[s.jsx("b",{children:g}),s.jsx("small",{children:d?"Main":f?"Alongside":"Hidden"})]}),!d&&s.jsx("button",{type:"button",role:"checkbox","aria-checked":f,"aria-label":`Show ${g} alongside`,onClick:()=>l(h,!f),children:s.jsx("i",{children:f&&s.jsx(Ua,{name:"tick",size:14})})})]},h)})}):null}function R6({date:i,onClose:o,onOpen:l,onAdd:u,onEdit:h}){const{settings:d}=ue(),{events:f}=st(),g=d.userLocation,p=d.primaryCalendar,y=[p,...d.enabledCalendars.filter(A=>A!==p)],b=w.useMemo(()=>bn(i,f,d),[i,f,d]),{sun:j,moon:M,moonTimes:k}=w.useMemo(()=>{const A=Ls(i,g);return{sun:A,moonTimes:tr(A.start,g),moon:lr(A.sunset??A.start+18*36e5)}},[i,g]),D=jn(b,y,d),G=i.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),R=w.useRef(null);return w.useEffect(()=>{const A=document.activeElement;R.current?.focus();const J=O=>{O.key==="Escape"&&o()};return window.addEventListener("keydown",J),()=>{window.removeEventListener("keydown",J),A?.focus?.({preventScroll:!0})}},[o]),s.jsx("div",{className:"modal-overlay day-card-overlay",onClick:o,children:s.jsxs("div",{ref:R,className:"day-card",role:"dialog","aria-modal":"true","aria-label":G,tabIndex:-1,onClick:A=>A.stopPropagation(),children:[s.jsxs("header",{className:"day-card-sky",children:[s.jsx("button",{type:"button",onClick:o,"aria-label":"Close",children:s.jsx(Ua,{name:"close",size:20})}),s.jsx("span",{className:"day-card-moon",children:s.jsx(Ot,{phase:M.phase,angle:M.angle,style:d.moonIconStyle==="emoji"?"emoji":"realistic",size:76,south:g.latitude<0})}),s.jsx("h3",{children:i.toLocaleDateString("en-US",{weekday:"long"})}),s.jsx("p",{className:"day-card-dates",children:y.map(A=>{const{language:J}=d[`${A}Settings`];return s.jsxs("span",{className:J,children:[Zn(b,A,J)," ",gn(b,A,J)]},A)})}),s.jsxs("small",{children:[M.name,", ",M.illumination,"% lit"]})]}),s.jsxs("div",{className:"day-card-body",children:[s.jsx(nh,{sun:j,moon:M,moonTimes:k,settings:d}),(b.events.length>0||D.length>0)&&s.jsxs("ul",{className:"day-card-list",children:[b.events.map(A=>s.jsx("li",{children:s.jsxs("button",{type:"button",onClick:()=>h(A),style:{"--own":A.holiday?"var(--holiday)":A.color||"var(--gold-primary)"},children:[s.jsx("i",{}),s.jsxs("b",{children:[A.emoji&&`${A.emoji} `,A.title]}),A.time&&s.jsx("span",{children:Gt(A.time)}),A.alerts&&s.jsx(Ua,{name:"bell",size:16}),A.holiday&&s.jsx("small",{children:"Holiday"}),s.jsx(Ua,{name:"next",size:16})]})},A.id)),D.map(A=>s.jsxs("li",{style:{"--own":`var(--${A.calendar})`},children:[s.jsx("i",{}),s.jsx("b",{children:A.name})]},A.name))]}),s.jsxs("div",{className:"day-card-do",children:[s.jsxs("button",{type:"button",className:"main-button",onClick:u,children:[s.jsx(Ua,{name:"add",size:18}),"Add event"]}),s.jsx("button",{type:"button",className:"day-card-full",onClick:l,children:"Full day"})]})]})]})})}const U6=new Set(["new","first-quarter","full","last-quarter"]);function P6({today:i,date:o,days:l,calendars:u,onOpen:h,onPick:d,onAdd:f,onEdit:g}){const{settings:p,updateSettings:y}=ue(),{events:b}=st(),j=p.userLocation,M=w.useMemo(()=>bn(o,b,p),[o,b,p]),{sun:k,moon:D,moonTimes:G}=w.useMemo(()=>{const C=Ls(o,j);return{sun:C,moonTimes:tr(C.start,j),moon:lr(C.sunset??C.start+18*36e5)}},[o,j]),{hijri:R,panchang:A}=M,J=u.includes("hijri")?th(M,p):null,O=jn(M,u,p),I=w.useMemo(()=>l.filter(C=>C.isCurrentMonth&&te(C.date)!==te(o)).flatMap(C=>[...jn(C,[p.primaryCalendar],p).map(X=>({date:C.date,name:X.name,mark:X.calendar,color:void 0})),...C.events.map(X=>({date:C.date,name:X.title,mark:"event",color:X.color||"var(--gold-primary)"}))]),[l,o,p]),B=w.useMemo(()=>l.filter(C=>C.isCurrentMonth).map(C=>({date:C.date,moon:Js(C.date,j)})).filter(C=>U6.has(C.moon.phase)),[l,j]);return s.jsxs("section",{className:"glance","aria-label":"Chosen day",children:[s.jsx(Wa,{options:["day","trackers"],value:p.glance,onChange:C=>y({glance:C}),labels:{day:"Day",trackers:"My trackers"}}),p.glance==="trackers"?s.jsx(Rf,{today:i}):s.jsxs(s.Fragment,{children:[s.jsxs("button",{className:"glance-day",onClick:h,children:[s.jsx(Ot,{phase:D.phase,angle:D.angle,style:p.moonIconStyle,size:44,south:j.latitude<0}),s.jsxs("span",{className:"min-w-0 flex-1",children:[s.jsxs("strong",{children:[o.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"short"}),M.isToday&&s.jsx("span",{className:"today-pill",children:"Today"})]}),u.includes("hijri")&&s.jsxs("span",{className:"also hijri",children:[R.day," ",R.monthName," ",R.year]}),u.includes("panchang")&&s.jsxs("span",{className:"also panchang",children:[A.masa.isAdhik&&"Adhik ",A.masa.name," ",A.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",A.tithi.name]}),s.jsxs("small",{children:[D.name,", ",D.illumination,"% lit"]})]}),s.jsxs("span",{className:"glance-more",children:["Full day ",s.jsx(Ua,{name:"next",size:16})]})]}),s.jsx(nh,{sun:k,moon:D,moonTimes:G,settings:p}),J&&s.jsx("p",{className:`sighting ${J.band}`,children:Ps[J.band].long}),s.jsxs("div",{className:"glance-list",children:[O.map(C=>s.jsx("span",{className:`key-day big ${C.calendar}`,children:C.name},C.name)),M.events.map(C=>s.jsxs("button",{onClick:()=>g(C),className:`glance-event ${C.holiday?"holiday":""}`,style:{"--own":C.color||"var(--gold-primary)"},children:[C.emoji," ",C.title,C.time&&`, ${Gt(C.time)}`]},C.id)),s.jsxs("button",{onClick:f,className:"add-event big",children:[s.jsx(Ua,{name:"add",size:20}),"Add event on ",o.toLocaleDateString("en-US",{day:"numeric",month:"short"})]})]}),s.jsx("div",{className:"glance-moons",children:B.map(C=>s.jsxs("button",{onClick:()=>d(C.date),children:[s.jsx(Ot,{phase:C.moon.phase,angle:C.moon.angle,style:p.moonIconStyle,size:26,south:j.latitude<0}),s.jsx("span",{children:C.moon.name}),s.jsx("small",{children:C.date.toLocaleDateString("en-US",{day:"numeric",month:"short"})})]},te(C.date)))}),I.length>0&&s.jsxs("div",{className:"glance-ahead",children:[s.jsx("h4",{children:"Also this month"}),I.map(C=>s.jsxs("button",{onClick:()=>d(C.date),children:[s.jsx("i",{className:C.mark,style:{background:C.color}}),s.jsx("span",{className:"flex-1 truncate",children:C.name}),s.jsx("small",{children:C.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"})})]},`${te(C.date)}-${C.name}`))]}),u.length>1&&s.jsx("div",{className:"glance-line",children:s.jsx(kf,{day:M,settings:p,basis:p,calendars:u})})]})]})}const nf={month:"Month",day:"Day",events:"Events",settings:"Settings"};function O6(){const{settings:i,updateSettings:o}=ue(),l=Nf(),{days:u,basis:h,first:d,last:f,go:g,jump:p,hasToday:y,today:b}=l,[j,M]=w.useState("month"),[k,D]=w.useState(null),[G,R]=w.useState(b),[A,J]=w.useState(!1),[O,I]=w.useState(null),[B,C]=w.useState(0),[X,$]=w.useState(null),va=i.primaryCalendar,ga=i[`${va}Settings`],q=i.enabledCalendars.filter(V=>V!==va),ea=Fi({first:d,last:f},va,ga.language,ga.headerFormat,h),Ha=u.filter(V=>V.isCurrentMonth),Sa=Ha.find(V=>ta(V.date)===ta(G))??Ha.find(V=>V.isToday)??Ha[0],ca=u.indexOf(Sa),U=Math.floor(ca/7),W=ca%7,la=Array.from({length:u.length/7},(V,ra)=>u.slice(ra*7,ra*7+7)),ua=i.monthView==="week",pa=la.map(V=>q.flatMap(ra=>V.flatMap((ba,Fa)=>nr(ba,ra,i)?[{calendar:ra,column:Fa,name:gn(ba,ra,i[`${ra}Settings`].language)}]:[]))),x=pa.map(V=>V.length>1&&Math.abs(V[0].column-V[1].column)<3?2:Math.min(1,V.length)),L=pa.map(V=>K3(V.map(ra=>ra.column))),Q=x.map((V,ra)=>V*17+L[ra].above),F=Q.map((V,ra)=>V+L[ra].below),ha=F.slice(0,U).reduce((V,ra)=>V+ra,0)+Q[U],oa=!ua&&i.cellShape==="tall",Aa=w.useRef(null),[da,Da]=w.useState({week:66,arc:60}),[ce,Z]=w.useState(!1),fa=F.reduce((V,ra)=>V+ra,0);w.useLayoutEffect(()=>{const V=Aa.current;if(!V)return;const ra=()=>{const Fa=Sn=>V.querySelector(Sn)?.offsetHeight??0,Se=Fa("header")-Fa(".sky-arc")+Fa(".track-names")+(ce&&!oa?0:Fa(".planned")+8)+fa+10;Z(V.clientHeight<413+55*la.length);const $l=z6(V.clientHeight-Se,la.length,oa);Da(Sn=>Sn.week===$l.week&&Sn.arc===$l.arc?Sn:$l)};ra();const ba=new ResizeObserver(ra);return[V,...V.querySelectorAll("header, .planned")].forEach(Fa=>ba.observe(Fa)),()=>ba.disconnect()},[oa,ce,fa,la.length]);const ne=oa&&da.week>=58+21*q.length+(va==="panchang"?16:0)?"tall":"square",Ba=w.useCallback(V=>{R(V),(ta(V)<ta(d)||ta(V)>ta(f))&&p(V)},[d,f,p]),xe=V=>{Ba(V),M("day")};zf(xe);const He=()=>{Ba(new Date),C(V=>V+1)},Le=V=>ua?Ba(Ma(Sa.date,7*V)):g(V),gt=w.useRef(0);w.useEffect(()=>{gt.current=ta(Sa.date)},[Sa]);const Ht=w.useCallback(V=>{oa||ta(V)===gt.current?(Ba(V),M("day")):Ba(V)},[Ba,oa]),Xl=w.useCallback(V=>{U5(),I(V)},[]),Ql=w.useCallback(()=>I(null),[]),{events:ir}=st(),_e=w.useMemo(()=>i5(ir,b,i),[ir,b,i]),$a=[...Sa.events.map(V=>({when:V.time?Gt(V.time):V.holiday?"Holiday":"All day",name:`${V.emoji?`${V.emoji} `:""}${V.title}`,color:V.holiday?"var(--holiday)":V.color||"var(--gold-primary)"})),...jn(Sa,[va,...q],i).map(V=>({when:"",name:V.name,color:`var(--${V.calendar})`}))],Mn=w.useRef(null),Wl=V=>({onTouchStart:ra=>{Mn.current={x:ra.touches[0].clientX,y:ra.touches[0].clientY}},onTouchEnd:ra=>{if(!Mn.current)return;const ba=ra.changedTouches[0].clientX-Mn.current.x,Fa=ra.changedTouches[0].clientY-Mn.current.y;Mn.current=null,Math.abs(ba)>56&&Math.abs(ba)>Math.abs(Fa)*1.8&&V(ba<0?1:-1)}});w.useEffect(()=>{const V=window;return V.__closeTopLayer=()=>{const ra=document.querySelector("[data-back]");if(X)$(null);else if(O)I(null);else if(A)J(!1);else if(ra)ra.click();else if(j==="settings"&&k)D(null);else if(j!=="month")M("month");else return!1;return!0},()=>{delete V.__closeTopLayer}},[X,O,A,k,j]);const[Wn,$n]=w.useState(!1),rr=w.useRef(null),Fn=w.useCallback(V=>{if(!V)return;const ra=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--status-bar"))||0,ba=V.querySelector(".sky-air");$n(V.scrollTop>(ba?ba.clientHeight-ra:4))},[]);w.useEffect(()=>{const V=requestAnimationFrame(()=>Fn(rr.current?.querySelector(j==="month"?".month-page":".phone-page")));return()=>cancelAnimationFrame(V)},[Fn,j,k]),w.useEffect(()=>wf(i.theme==="light"&&(Wn||j!=="month"&&j!=="day")),[j,i.theme,Wn]);const Zs=ta(G)===ta(b);return s.jsxs("div",{className:"phone-app",children:[s.jsxs("div",{ref:rr,className:"phone-stage",onScrollCapture:V=>{const ra=V.target;ra.matches(".month-page, .phone-page")&&Fn(ra)},children:[s.jsx("div",{className:`under-clock ${Wn?"on":""}`,"aria-hidden":"true"}),s.jsxs("div",{ref:Aa,className:`month-page ${oa?"roomy":""} ${ce&&!ua?"tight":""}`,inert:j!=="month",children:[s.jsxs("header",{children:[s.jsx(Lc,{date:Sa.date,settings:i,arc:ua?96:da.arc,children:s.jsxs("div",{className:"sky-bar",children:[s.jsx("div",{className:`view-switch ${ua?"":"second"}`,role:"radiogroup","aria-label":"Show",children:["week","month"].map(V=>s.jsx("button",{type:"button",role:"radio","aria-checked":i.monthView===V,onClick:()=>{R(Sa.date),o({monthView:V})},children:V==="week"?"Week":"Month"},V))}),s.jsx("button",{type:"button",onClick:He,className:`today-button ${y?"here":""}`,children:"Today"}),s.jsx(Ii,{})]})},B),s.jsx(E6,{}),s.jsxs("div",{className:"month-line",children:[s.jsx("button",{type:"button",onClick:()=>Le(-1),"aria-label":ua?"Previous week":"Previous month",children:s.jsx(Ua,{name:"back",size:20})}),s.jsxs("button",{type:"button",onClick:()=>J(!0),className:ga.language,"aria-label":`${ea.months} ${ea.year}, choose a month`,children:[ea.months," ",ea.year]}),s.jsx("button",{type:"button",onClick:()=>Le(1),"aria-label":ua?"Next week":"Next month",children:s.jsx(Ua,{name:"next",size:20})})]}),q.length>0&&s.jsx("p",{className:"month-spans",children:q.map(V=>{const ra=i[`${V}Settings`],ba=Fi({first:d,last:f},V,ra.language,ra.headerFormat,h);return s.jsxs("span",{className:`${V} ${ra.language}`,children:[ba.months," ",ba.year]},V)})})]}),s.jsxs("main",{className:"track",id:"calendar-export-root","data-export-name":te(d).slice(0,7),style:{"--fit":`${da.week}px`},...Wl(Le),children:[s.jsxs("h2",{className:`export-title ${ga.language}`,children:[ea.months," ",ea.year]}),s.jsx("div",{className:"track-names",children:Af(i.firstDayOfWeek).map(V=>s.jsx("span",{children:uf.english.short[V]},V))}),s.jsxs("div",{className:`track-days ${ua?"week":ne} ${ua||da.week>=Jc+21?"":da.week<Jc+8?"snug least":"snug"}`,children:[s.jsx("i",{className:"puck","aria-hidden":!0,style:{transform:`translate(${W*100}%, calc(${ua?0:U*100}% + ${ua?Q[U]:ha}px))`}}),s.jsxs("div",{className:`track-weeks ${l.direction>0?"from-right":"from-left"}`,children:[s.jsx(jf,{days:u,others:q,basis:h,firsts:G6,roomy:!0}),la.map((V,ra)=>s.jsxs("div",{style:{"--head":`${Q[ra]}px`,"--foot":`${L[ra].below}px`},className:`track-week ${ua&&ra!==U?"folded":""}`,inert:ua&&ra!==U,children:[pa[ra].map((ba,Fa)=>s.jsx("span",{className:`opening ${ba.calendar} ${i[`${ba.calendar}Settings`].language} ${ba.column>3?"left":""}`,style:{"--at":ba.column,top:x[ra]===2?Fa*17:0},children:ba.name},ba.calendar+ba.column)),V.map(ba=>s.jsx(Y6,{day:ba,settings:i,others:q,onSelect:Ht,onHold:Xl,chosen:ba===Sa},te(ba.date)))]},te(V[0].date)))]},d.getTime())]})]}),s.jsxs("div",{className:"planned",children:[$a.length>0||!_e?s.jsxs("button",{type:"button",className:`planned-text ${$a.length?"":"none"}`,style:{"--own":$a[0]?.color},onClick:()=>xe(Sa.date),children:[s.jsx("b",{children:$a[0]?.name??"Nothing planned"}),s.jsx("small",{children:[Sa.isToday?"Today":Sa.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"}),$a[0]?.when,$a.length>1&&`${$a.length-1} more`].filter(Boolean).join(", ")})]}):s.jsxs("button",{type:"button",className:"planned-text",style:{"--own":_e.event.holiday?"var(--holiday)":_e.event.color||"var(--gold-primary)"},onClick:()=>Ba(_e.date),children:[s.jsxs("b",{children:[_e.event.emoji," ",_e.event.title]}),s.jsx("small",{children:`${s5(_e.days)}${_e.event.time?` at ${Gt(_e.event.time)}`:""}, ${_e.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"})}`})]}),s.jsxs("button",{type:"button",className:"planned-add","aria-label":`Add an event on ${Sa.date.toLocaleDateString("en-US",{day:"numeric",month:"long"})}`,onClick:()=>{R(Sa.date),$("new")},children:[s.jsx(Ua,{name:"add",size:18}),"Add event"]})]}),!oa&&s.jsx(P6,{date:Sa.date,days:u,calendars:i.enabledCalendars,today:b,onOpen:()=>xe(Sa.date),onPick:Ba,onAdd:()=>{R(Sa.date),$("new")},onEdit:$})]}),j!=="month"&&s.jsxs("div",{className:"phone-page",children:[j==="day"&&s.jsxs("div",{...Wl(V=>Ba(Ma(G,V))),className:"day-page min-h-full",children:[s.jsx(Lc,{date:G,settings:i,children:s.jsxs("div",{className:"sky-bar",children:[s.jsx("button",{type:"button",onClick:He,className:`today-button ${Zs?"here":""}`,children:"Today"}),s.jsx("button",{type:"button",onClick:()=>Ba(Ma(G,-1)),"aria-label":"Previous day",className:"round",children:s.jsx(Ua,{name:"back"})}),s.jsx("button",{type:"button",onClick:()=>Ba(Ma(G,1)),"aria-label":"Next day",className:"round",children:s.jsx(Ua,{name:"next"})}),s.jsx(Ii,{})]})},B),s.jsx(Cf,{date:G,onAddEvent:()=>$("new"),onEditEvent:$})]}),j==="events"&&s.jsx(Uf,{phone:!0,today:b,onDay:xe,onAdd:()=>$("new"),onEdit:$,onHolidays:()=>{D("holidays"),M("settings")}}),j==="settings"&&s.jsx(Of,{phone:!0,page:k,onPage:D})]},j==="settings"?`settings-${k}`:j)]}),s.jsx("nav",{className:"tab-bar","aria-label":"Main",children:Object.keys(nf).map(V=>s.jsxs("button",{type:"button","aria-current":j===V?"page":void 0,onClick:()=>{D(null),V==="day"&&j==="month"&&R(Sa.date),M(V)},children:[s.jsx("span",{children:s.jsx(Ua,{name:V})}),nf[V]]},V))}),O&&s.jsx(R6,{date:O,onClose:Ql,onOpen:()=>{I(null),xe(O)},onAdd:()=>{I(null),R(O),$("new")},onEdit:V=>{I(null),R(O),$(V)}}),A&&s.jsx(Mf,{settings:i,basis:h,span:{first:d,last:f},onPick:p,onClose:()=>J(!1)}),s.jsx(Ef,{isOpen:X!==null,onClose:()=>$(null),selectedDate:G,editEvent:X==="new"?null:X})]})}const G6=i=>[...i.querySelectorAll(".track-week")],H6=new Set(["new","first-quarter","full","last-quarter"]),L6=(i,o)=>o==="hindi"?i==="shukla"?"शु":"कृ":i==="shukla"?"S":"K";function _6(i,o){const l=w.useRef(null),u=w.useRef(!1),h=()=>{l.current&&clearTimeout(l.current.timer),l.current=null},d=()=>{h(),u.current||(u.current=!0,o())};return w.useEffect(()=>h,[]),{onPointerDown:f=>{h(),u.current=!1,f.button===0&&(l.current={x:f.clientX,y:f.clientY,timer:window.setTimeout(d,420)})},onPointerMove:f=>{l.current&&Math.hypot(f.clientX-l.current.x,f.clientY-l.current.y)>10&&h()},onPointerUp:h,onPointerCancel:h,onPointerLeave:h,onContextMenu:f=>{f.preventDefault(),d()},onClick:()=>{h(),u.current?u.current=!1:i()}}}const Y6=w.memo(function({day:o,settings:l,others:u,onSelect:h,onHold:d,chosen:f}){const g=l.primaryCalendar,p=l[`${g}Settings`],y=l.userLocation,b=Js(o.date,y),j=_6(()=>h(o.date),()=>d(o.date)),M=jn(o,[g,...u],l),D=o.events.filter(A=>A.holiday).length?"var(--holiday)":qs(Sf(o.dayOfWeek,l.weekdayColors)||p.textColor,l.theme)||void 0,G=o.events.slice(0,3),R=o.events.find(A=>A.emoji||A.imageUrl);return s.jsxs("button",{...j,"aria-current":o.isToday?"date":void 0,"aria-label":[o.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),...o.events.map(A=>A.time?`${A.title}, ${Gt(A.time)}`:A.title),...M.map(A=>A.name)].join(", "),className:`phone-day ${f?"chosen":""} ${o.isToday?"today":""} ${o.isCurrentMonth?"":"other-month"} ${G.length?"marked":""}`,style:G.length?{"--own":G[0].holiday?"var(--holiday)":G[0].color||"var(--gold-primary)"}:void 0,children:[G.length>0&&s.jsx("span",{className:"phone-bars","aria-hidden":!0,children:G.map(A=>s.jsx("i",{style:{background:A.holiday?"var(--holiday)":A.color||"var(--gold-primary)"}},A.id))}),R&&s.jsx("span",{className:"phone-icon","aria-hidden":!0,children:R.emoji??s.jsx("img",{src:R.imageUrl,alt:""})}),s.jsx("span",{className:`phone-moon ${H6.has(b.phase)?"main":""}`,children:s.jsx(Ot,{phase:b.phase,angle:b.angle,style:l.moonIconStyle,size:18,south:y.latitude<0})}),s.jsx("span",{className:`phone-main ${p.language}`,style:{color:D},children:Zn(o,g,p.language)}),g==="panchang"&&s.jsx("span",{className:"phone-half",children:qn(o.panchang.tithi.paksha,p.language)}),s.jsx("span",{className:"phone-others",children:u.map(A=>{const J=l[`${A}Settings`],O=nr(o,A,l);return s.jsxs("span",{className:`phone-other ${A} ${J.language} ${O?"opens":""}`,children:[Zn(o,A,J.language),A==="panchang"&&s.jsxs("small",{children:[" ",L6(o.panchang.tithi.paksha,J.language)]})]},A)})}),s.jsx("span",{className:"phone-dots",children:M.map(A=>s.jsx("i",{className:A.calendar},A.name))})]})}),Nc={day:"Day",events:"Events",settings:"Settings"};function J6(){const{settings:i,toggleTheme:o}=ue(),l=xf(),[u,h]=w.useState("day"),[d,f]=w.useState(null),[g,p]=w.useState(l),[y,b]=w.useState(null);w.useEffect(()=>wf(i.theme==="light"),[i.theme]),zf(M=>{p(M),h("day")});const j=M=>{p(new Date(M)),h("day")};return s.jsxs("div",{className:"h-screen flex flex-col relative z-10",children:[s.jsxs("header",{className:"top-bar no-print",children:[s.jsx("h1",{children:"Celestial Calendar"}),s.jsx("nav",{"aria-label":"Panels",children:Object.keys(Nc).map(M=>s.jsxs("button",{type:"button","aria-pressed":u===M,onClick:()=>{f(null),h(u===M&&!(M==="settings"&&d)?null:M)},children:[s.jsx(Ua,{name:M,size:18}),Nc[M]]},M))}),s.jsx("button",{type:"button",className:"round",onClick:o,"aria-label":i.theme==="dark"?"Use the light theme":"Use the dark theme",children:s.jsx(Ua,{name:i.theme==="dark"?"light":"dark",size:20})})]}),s.jsxs("main",{className:"flex flex-1 min-h-0",children:[u&&s.jsxs("aside",{className:"side-panel no-print","aria-label":Nc[u],children:[u==="day"&&s.jsx(Cf,{date:g,onAddEvent:()=>b("new"),onEditEvent:b}),u==="events"&&s.jsx(Uf,{today:l,onDay:j,onAdd:()=>b("new"),onEdit:b,onHolidays:()=>{h("settings"),f("holidays")}}),u==="settings"&&s.jsx(Of,{page:d,onPage:f})]}),s.jsxs("div",{className:"flex-1 min-w-0 overflow-y-auto p-5",children:[s.jsx("div",{className:"max-w-6xl mx-auto no-print wide-sky",children:s.jsx(Lc,{date:g,settings:i,short:!0})}),s.jsx("div",{className:"max-w-6xl mx-auto",id:"calendar-export-root",children:s.jsx(F3,{onDaySelect:j,selectedDate:g,onCalendars:()=>{h("settings"),f("calendars")}})})]})]}),s.jsx(Ef,{isOpen:y!==null,onClose:()=>b(null),selectedDate:g,editEvent:y==="new"?null:y})]})}function q6(){const i="(max-width: 1023px)",[o,l]=w.useState(()=>window.matchMedia(i).matches);return w.useEffect(()=>{const u=window.matchMedia(i),h=d=>l(d.matches);return u.addEventListener("change",h),()=>u.removeEventListener("change",h)},[]),o}function V6(){return Y5(),q6()?s.jsx(O6,{}):s.jsx(J6,{})}function Z6(){return s.jsx(N8,{children:s.jsx(T8,{children:s.jsx(V6,{})})})}o8.createRoot(document.getElementById("root")).render(s.jsx(w.StrictMode,{children:s.jsx(Z6,{})}));export{Pf as _,X6 as c,I0 as g};
